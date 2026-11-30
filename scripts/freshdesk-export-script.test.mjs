// The export script on /migrate/freshdesk/export, taken from the built Markdown twin and run with bash,
// curl and jq against a local stand-in for the Freshdesk API v2. The stand-in follows Freshdesk's API
// docs (developers.freshdesk.com/api, read 30 November 2026): basic auth with "key:X", only tickets
// with updated_since, at most a fixed number of pages per query, a Link header for the next page,
// archived tickets only by id, spam and deleted tickets left out of the list, a filter total that
// leaves out archived tickets, and 429 with Retry-After. Attachments come from another host that must
// never see the API key. Reads _site/, so it runs after `pnpm build` (CI builds first).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:https';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const twin = new URL('../_site/migrate/freshdesk/export.md', import.meta.url);
const built = existsSync(twin);
if (!built && process.env.CI) throw new Error('_site/ is missing: run `pnpm build` before `pnpm test`');
const opts = { skip: built ? false : 'no _site/: run `pnpm build` first' };

const KEY = 'test-api-key';
const PAGE_SIZE = 2; // the stand-in ignores per_page so a handful of tickets spans several pages
const PAGE_CAP = 2; // ticket list pages per query; Freshdesk's is 300, the test lowers the script's constant to match
const PROBE_AHEAD = 5; // ids past the highest found one that must all be missing before the script stops

// The account, written out by hand. Live tickets sorted by updated_at; 6 and 7 share one time.
const LIVE = { 1: '01:00', 2: '02:00', 4: '03:00', 6: '04:00', 7: '04:00', 10: '05:00', 12: '06:00' };
const ARCHIVED = [3, 8, 14]; // 14 is above the highest listed id
const SPAM = 5;
const DELETED = 9;
// 11 and 13 do not exist. Ticket 1 has 13 replies and notes (more than the 10 include=conversations embeds).
const CONVERSATIONS = { 1: 13, 2: 1, 3: 3, 4: 1, 6: 1, 7: 1, 8: 0, 10: 1, 12: 1, 14: 1 };
// Files: 901 on ticket 1, 902 on ticket 1's first reply, 903 on archived ticket 3's first reply.
// 903 is reported as 4 bytes but serves 3. 901 is served through a redirect.
const FILES = { 901: 'hello', 902: 'quarter', 903: 'abc' };

function fail(message) {
  throw new Error(message);
}

function scriptFromPage() {
  const md = readFileSync(twin, 'utf8');
  const script = md.match(/<summary>Show the script[^<]*<\/summary>\s*```bash\n([\s\S]*?)\n```/)?.[1] ?? fail('no bash script in a <details> block on the page');
  assert.match(script, /^PAGES_PER_WINDOW=300\b/m, 'the script names the 300-page cap in one constant');
  assert.match(script, /^PROBE_AHEAD=200\b/m, 'the script names how far it looks past the highest id in one constant');
  return script.replace(/^PAGES_PER_WINDOW=300\b/m, `PAGES_PER_WINDOW=${PAGE_CAP}`)
    .replace(/^PROBE_AHEAD=200\b/m, `PROBE_AHEAD=${PROBE_AHEAD}`);
}

function certificate(dir) {
  execFileSync('openssl', ['req', '-x509', '-newkey', 'ec', '-pkeyopt', 'ec_paramgen_curve:prime256v1', '-nodes',
    '-keyout', join(dir, 'key.pem'), '-out', join(dir, 'cert.pem'), '-days', '1', '-subj', '/CN=localhost',
    '-addext', 'subjectAltName=DNS:localhost'], { stdio: 'ignore' });
  return { key: readFileSync(join(dir, 'key.pem')), cert: readFileSync(join(dir, 'cert.pem')) };
}

const ticketTime = (id) => `2026-01-01T${LIVE[id] ?? '00:00'}:00Z`;

function stand_in({ tls, filesOrigin, exclusiveSince = false, archiveRefused = false, idle = false, archivedDuringRun = false }) {
  // archivedDuringRun: ticket 2 is in the list, then Freshdesk archives it before the script reads it.
  const archived = archivedDuringRun ? [...ARCHIVED, 2] : ARCHIVED;
  // idle: every ticket is archived or gone, so the ticket list is empty.
  const live = idle ? {} : LIVE;
  const seen = { throttled: false, failedOnce: false, keyOnFileHost: false };
  const file = (id, ticket) => ({
    id: Number(id), name: id === '902' ? 'report final.pdf' : `file-${id}.txt`,
    size: id === '903' ? 4 : FILES[id].length, attachment_url: `${filesOrigin}/files/${id}?ticket=${ticket}&part=[1]`, // brackets as in some signed URLs
  });
  const ticket = (id, extra = {}) => ({ id, subject: `Ticket ${id}`, updated_at: ticketTime(id),
    attachments: id === 1 ? [file('901', id)] : [], ...extra });
  const conversations = (id) => Array.from({ length: CONVERSATIONS[id] ?? 0 }, (_, i) => ({
    id: id * 100 + i, ticket_id: id, body_text: `message ${i}`,
    attachments: i === 0 && id === 1 ? [file('902', id)] : i === 0 && id === 3 ? [file('903', id)] : [],
  }));
  const page = (res, url, items, cap = Infinity) => {
    const n = Number(url.searchParams.get('page') ?? 1);
    if (n > cap) return send(res, 400, { message: `page ${n} is past the cap of ${cap}` });
    if (n * PAGE_SIZE < items.length) {
      url.searchParams.set('page', String(n + 1));
      res.setHeader('Link', `< ${url.href}>;rel="next"`);
    }
    send(res, 200, items.slice((n - 1) * PAGE_SIZE, n * PAGE_SIZE));
  };
  const send = (res, code, body) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(body)); };
  const api = createServer(tls, (req, res) => {
    const url = new URL(req.url, `https://${req.headers.host}`);
    if (req.headers.authorization !== `Basic ${Buffer.from(`${KEY}:X`).toString('base64')}`) return send(res, 401, {});
    const parts = url.pathname.replace(/^\/api\/v2\//, '').split('/');
    if (url.pathname === '/api/v2/tickets') {
      if (!seen.throttled) { seen.throttled = true; res.setHeader('Retry-After', '1'); return send(res, 429, {}); }
      const since = url.searchParams.get('updated_since') ?? fail('tickets listed without updated_since');
      const items = Object.keys(live).map(Number).map((id) => ticket(id))
        .filter((t) => (exclusiveSince ? t.updated_at > since : t.updated_at >= since))
        .sort((a, b) => a.updated_at.localeCompare(b.updated_at) || a.id - b.id)
        .map(({ attachments, ...rest }) => rest); // the list has no attachments
      return page(res, url, items, PAGE_CAP);
    }
    if (url.pathname === '/api/v2/search/tickets') {
      assert.equal(url.searchParams.get('query'), `"created_at:>'2000-01-01'"`);
      return send(res, 200, { total: Object.keys(live).length, results: [] });
    }
    if (parts[0] === 'tickets' && parts[1] === 'archived') {
      const id = Number(parts[2]);
      if (archiveRefused) return send(res, 403, { message: 'archive not enabled' });
      if (!archived.includes(id)) return send(res, 404, {});
      return parts[3] === 'conversations' ? page(res, url, conversations(id)) : send(res, 200, ticket(id, { archived: true }));
    }
    if (parts[0] === 'tickets') {
      const id = Number(parts[1]);
      if (id === 4 && !seen.failedOnce) { seen.failedOnce = true; return send(res, 503, {}); }
      if (parts[2] === 'conversations') return live[id] && !archived.includes(id) ? page(res, url, conversations(id)) : send(res, 404, {});
      if (live[id] && !archived.includes(id)) return send(res, 200, ticket(id));
      if (id === SPAM) return send(res, 200, ticket(id, { spam: true }));
      if (id === DELETED) return send(res, 200, ticket(id, { deleted: true }));
      return send(res, 404, {});
    }
    send(res, 404, {});
  });
  const files = createServer(tls, (req, res) => {
    if (req.headers.authorization) { seen.keyOnFileHost = true; res.writeHead(400); return res.end(); }
    const path = new URL(req.url, 'https://x').pathname;
    if (path === '/files/901') { res.writeHead(302, { Location: '/stored/901' }); return res.end(); }
    const id = path.split('/').pop();
    res.writeHead(FILES[id] ? 200 : 404);
    res.end(FILES[id] ?? '');
  });
  return { api, files, seen };
}

const listen = (server) => new Promise((resolve) => server.listen(0, 'localhost', () => resolve(server.address().port)));

async function runExport({ dirty = false, finder = false, ...variant } = {}) {
  const script = scriptFromPage();
  const dir = mkdtempSync(join(tmpdir(), 'freshdesk-export-'));
  const tls = certificate(dir);
  const probe = createServer(tls);
  const filesPort = await listen(probe);
  await new Promise((resolve) => probe.close(resolve));
  const fake = stand_in({ tls, filesOrigin: `https://localhost:${filesPort}`, ...variant });
  const work = join(dir, 'export');
  let code;
  let out = '';
  try {
    const apiPort = await listen(fake.api);
    await new Promise((resolve) => fake.files.listen(filesPort, 'localhost', resolve));
    execFileSync('mkdir', [work]);
    if (dirty) writeFileSync(join(work, 'tickets.ndjson'), '{"id":1}\n');
    if (finder) { writeFileSync(join(work, '.DS_Store'), ''); writeFileSync(join(work, 'freshdesk-export.sh'), '# saved copy\n'); }
    writeFileSync(join(dir, 'export.sh'), script);
    const child = spawn('bash', [join(dir, 'export.sh')], {
      cwd: work,
      env: { PATH: process.env.PATH, HOME: dir, FRESHDESK_DOMAIN: `localhost:${apiPort}`, FRESHDESK_API_KEY: KEY,
        CURL_CA_BUNDLE: join(dir, 'cert.pem') },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { out += d; });
    const timer = setTimeout(() => child.kill('SIGKILL'), 60_000);
    code = await new Promise((resolve) => child.on('close', resolve));
    clearTimeout(timer);
  } finally {
    fake.api.closeAllConnections?.();
    fake.files.closeAllConnections?.();
    fake.api.close();
    fake.files.close();
  }
  const read = (name) => (existsSync(join(work, name)) ? readFileSync(join(work, name), 'utf8') : '');
  const lines = (name) => read(name).split('\n').filter(Boolean);
  return { code, out, work, read, lines, seen: fake.seen };
}

for (const exclusiveSince of [false, true]) {
  test(`exports every ticket, reply and file, and prints the counts (updated_since ${exclusiveSince ? 'exclusive' : 'inclusive'})`, opts, async () => {
    const run = await runExport({ exclusiveSince });
    assert.equal(run.code, 0, run.out);
    assert.match(run.out, /^Freshdesk filter total \(archived not counted\): 7$/m);
    assert.match(run.out, /^Tickets exported: 7 live, 3 archived$/m);
    assert.match(run.out, /^Not exported: 1 spam, 1 deleted, 2 ids with no ticket$/m);
    assert.match(run.out, /^Conversations exported: 23$/m);
    assert.match(run.out, /^Attachments: 3 files, 15 bytes; size or download problems: 1$/m);
    const ids = run.lines('tickets.ndjson').map((l) => JSON.parse(l).id).sort((a, b) => a - b);
    assert.deepEqual(ids, [1, 2, 3, 4, 6, 7, 8, 10, 12, 14]);
    assert.equal(run.lines('conversations.ndjson').length, 23);
    assert.deepEqual(readdirSync(join(run.work, 'attachments')).sort(), ['901-file-901.txt', '902-report_final.pdf', '903-file-903.txt']);
    assert.match(run.read('attachment-errors.txt'), /^903\b/m);
    assert.deepEqual(run.lines('ids-spam.txt'), ['5']);
    assert.deepEqual(run.lines('ids-deleted.txt'), ['9']);
    assert.deepEqual(run.lines('ids-absent.txt'), ['11', '13'], 'the missing ids after the last ticket are not listed');
    assert.ok(!readdirSync(run.work).some((f) => f.endsWith('.partial') || f === 'auth.conf'), 'no partial files or key file left');
    assert.equal(run.seen.keyOnFileHost, false, 'the API key never goes to the attachment host');
  });
}

test('when Freshdesk refuses the archive endpoint, the run says archived tickets were not checked', opts, async () => {
  const run = await runExport({ archiveRefused: true });
  assert.equal(run.code, 0, run.out);
  assert.match(run.out, /^Archived tickets: not checked/m);
  assert.match(run.out, /^Tickets exported: 7 live, 0 archived$/m);
});

test('an account with every ticket archived still exports them all', opts, async () => {
  const run = await runExport({ idle: true });
  assert.equal(run.code, 0, run.out);
  assert.match(run.out, /^Freshdesk filter total \(archived not counted\): 0$/m);
  assert.match(run.out, /^Tickets exported: 0 live, 3 archived$/m);
  assert.match(run.out, /^Conversations exported: 4$/m);
});

test('the script refuses a folder that already holds files, so a new run never mixes with an old one', opts, async () => {
  const run = await runExport({ dirty: true });
  assert.notEqual(run.code, 0);
  assert.match(run.out, /empty folder/);
  assert.equal(run.read('tickets.ndjson'), '{"id":1}\n', 'the old export is left as it was');
});

test('a listed ticket that Freshdesk archives during the run is read from the archive', opts, async () => {
  const run = await runExport({ archivedDuringRun: true });
  assert.equal(run.code, 0, run.out);
  assert.match(run.out, /^Tickets exported: 6 live, 4 archived$/m);
  assert.match(run.out, /^Not exported: 1 spam, 1 deleted, 2 ids with no ticket$/m);
});

test('a folder holding only the script and a Finder .DS_Store file counts as empty', opts, async () => {
  const run = await runExport({ finder: true });
  assert.equal(run.code, 0, run.out);
});
