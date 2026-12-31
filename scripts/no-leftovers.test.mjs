// CI refuses a TODO or FIXME comment that names no issue (.github/scripts/no-leftovers.sh).
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const SCRIPT = new URL('../.github/scripts/no-leftovers.sh', import.meta.url);
const MARK = 'TO' + 'DO'; // spelled apart so this file does not trip the check it tests

// Runs the check in a repository that holds one tracked file.
function check(name, text) {
  const dir = mkdtempSync(join(tmpdir(), 'leftovers-'));
  try {
    mkdirSync(join(dir, '.github/scripts'), { recursive: true });
    copyFileSync(SCRIPT, join(dir, '.github/scripts/no-leftovers.sh'));
    writeFileSync(join(dir, name), text);
    execFileSync('git', ['init', '-q'], { cwd: dir });
    execFileSync('git', ['add', '-A'], { cwd: dir });
    return spawnSync('sh', ['.github/scripts/no-leftovers.sh'], { cwd: dir, encoding: 'utf8' });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('a marker without an issue number fails', () => {
  for (const [name, text] of [
    ['a.ts', `// ${MARK}: later\n`],
    ['a.astro', `<!-- ${MARK} later -->\n`],
    ['a.js', ` * ${MARK}: later\n`],
    ['a.css', '/* FIXME later */\n'],
    ['a.yml', `# ${MARK}: later\n`],
  ]) {
    const result = check(name, text);
    assert.equal(result.status, 1, `${name}: ${result.stderr}`);
    assert.match(result.stderr, new RegExp(`${name.replace('.', '\\.')}:1:`));
  }
});

test('an issue number or plain code passes', () => {
  for (const [name, text] of [
    ['a.ts', `// ${MARK}(#12): later\n`],
    ['a.ts', `// ${MARK}: https://github.com/o/r/issues/12\n`],
    ['a.ts', `const status = '${MARK}';\n`],
    ['notes.md', `// ${MARK}: later\n`],
  ]) {
    const result = check(name, text);
    assert.equal(result.status, 0, `${name}: ${result.stderr}`);
  }
});
