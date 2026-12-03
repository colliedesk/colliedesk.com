// /changelog?area=<area> shows only that area's entries on the timeline. The date moves to the first entry
// still shown of each day, the newest one shown gets the filled dot and the line stops at the last one.
// The filter links work as plain links; without this script every entry shows.
document.addEventListener('DOMContentLoaded', () => {
  const area = new URLSearchParams(location.search).get('area') || '';
  for (const link of document.querySelectorAll('.changelog-filter a')) {
    if (link.dataset.area === area) link.setAttribute('aria-current', 'page');
  }
  const timeline = document.querySelector('.changelog-main .changelog-timeline');
  if (!area || !timeline) return;
  timeline.classList.add('is-filtered');
  const shown = [];
  for (const entry of timeline.querySelectorAll(':scope > .changelog-entry')) {
    entry.hidden = !(entry.dataset.areas || '').split(' ').includes(area);
    if (!entry.hidden) shown.push(entry);
  }
  let day = '';
  for (const entry of shown) {
    const date = entry.querySelector('.changelog-date');
    const first = entry.dataset.date !== day;
    day = entry.dataset.date;
    date.hidden = !first;
    if (first && !date.querySelector('time')) {
      const time = document.createElement('time');
      time.dateTime = day;
      time.textContent = new Date(`${day}T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'short', day: 'numeric' });
      date.append(time);
    }
  }
  shown[0]?.classList.add('is-newest');
  shown.at(-1)?.classList.add('is-last');
  const empty = document.querySelector('.changelog-empty');
  if (empty) empty.hidden = shown.length > 0;
});
