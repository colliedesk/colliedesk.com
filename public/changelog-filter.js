// /changelog?area=<area> shows only that area's entries: the other entries and any day left empty hide, the
// newest day still shown gets the ink dot, and the checked area links back to /changelog to clear it.
// On every changelog timeline the day being read lights up (data-on) as on claude.com/changelog, the hollow
// dot of an entry scrolled under the sticky date hides (data-passed) and the date fades as its day ends
// (data-leaving). The filter links work as plain links; without this script every entry shows, unlit.
document.addEventListener('DOMContentLoaded', () => {
  const area = new URLSearchParams(location.search).get('area') || '';
  const filter = document.querySelector('.changelog-filter');
  for (const link of document.querySelectorAll('.changelog-checks a')) {
    if (link.dataset.area !== area) continue;
    link.setAttribute('aria-current', 'page');
    link.href = '/changelog';
    filter.open = true;
  }
  const list = document.querySelector('.changelog-main .changelog-feed');
  if (area && list) {
    let latest = null;
    for (const day of list.querySelectorAll('.changelog-day')) {
      let shown = 0;
      for (const entry of day.querySelectorAll('.changelog-entry')) {
        entry.hidden = !(entry.dataset.areas || '').split(' ').includes(area);
        if (!entry.hidden) shown++;
      }
      day.hidden = !shown;
      day.classList.remove('is-latest');
      if (shown && !latest) latest = day;
    }
    latest?.classList.add('is-latest');
    const empty = document.querySelector('.changelog-empty');
    if (empty) empty.hidden = Boolean(latest);
  }

  const feeds = [...document.querySelectorAll('.changelog-feed')];
  if (!feeds.length) return;
  const mark = (el, name, on) => (on ? el.setAttribute(name, '') : el.removeAttribute(name));
  let queued = false;
  const update = () => {
    queued = false;
    for (const feed of feeds) {
      const days = [...feed.querySelectorAll('.changelog-day:not([hidden])')];
      if (!days.length) continue;
      const line = parseFloat(getComputedStyle(days[0].querySelector('.changelog-when')).top) + 24;
      const reached = days.filter((d) => d.getBoundingClientRect().top <= line);
      const on = reached.at(-1) || (feed.getBoundingClientRect().top < innerHeight ? days[0] : null);
      for (const day of days) {
        mark(day, 'data-on', day === on);
        const bottom = day.getBoundingClientRect().bottom;
        mark(day.querySelector('.changelog-when'), 'data-leaving', day === on && bottom < line + 24);
        for (const entry of day.querySelectorAll('.changelog-entry')) mark(entry, 'data-passed', entry.getBoundingClientRect().top < line - 8);
      }
    }
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
});
