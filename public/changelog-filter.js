// /changelog?area=<area> shows only that area's entries, and days with none left are hidden. The filter
// links work as plain links; without this script every entry shows.
document.addEventListener('DOMContentLoaded', () => {
  const area = new URLSearchParams(location.search).get('area') || '';
  for (const link of document.querySelectorAll('.changelog-filter a')) {
    if (link.dataset.area === area) link.setAttribute('aria-current', 'page');
  }
  if (!area) return;
  let shown = 0;
  for (const day of document.querySelectorAll('.changelog-page .changelog-day')) {
    let left = 0;
    for (const entry of day.querySelectorAll('.changelog-entry')) {
      const match = (entry.dataset.areas || '').split(' ').includes(area);
      entry.hidden = !match;
      if (match) left++;
    }
    day.hidden = left === 0;
    shown += left;
  }
  const empty = document.querySelector('.changelog-empty');
  if (empty) empty.hidden = shown > 0;
});
