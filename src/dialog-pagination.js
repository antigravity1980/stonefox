export function setupDialogPagination(dialog, body, includeVideos) {
  const source = body.cloneNode(true);
  const walker = document.createTreeWalker(source, NodeFilter.SHOW_TEXT);
  const points = []; let node;
  while ((node = walker.nextNode())) {
    const value = node.nodeValue;
    for (let i = 1; i <= value.length; i++) {
      if (/\s/.test(value[i - 1]) || i === value.length) points.push([node, i]);
    }
  }
  const videos = dialog.querySelector('.dialog-videos');
  const nav = dialog.querySelector('.dialog-pagination');
  const previous = nav.querySelector('[data-page-prev]');
  const next = nav.querySelector('[data-page-next]');
  const status = nav.querySelector('[data-page-status]');
  let pages = [], current = 0;
  function fragment(start, end) {
    const range = document.createRange();
    if (start === 0) range.setStart(source, 0);
    else range.setStart(points[start - 1][0], points[start - 1][1]);
    range.setEnd(points[end - 1][0], points[end - 1][1]);
    const result = range.cloneContents();
    // A split at the end of a list must not leave an empty bullet on the next page.
    [...result.querySelectorAll('li, ul, ol, p, h3, b, strong')].reverse().forEach(element => {
      if (!element.textContent.trim() && !element.querySelector('img')) element.remove();
    });
    return result;
  }
  function display(index) {
    current = index; body.replaceChildren();
    const page = pages[index];
    if (page && !page.video && page.end > page.start) body.appendChild(fragment(page.start, page.end));
    if (videos) videos.hidden = !(page && page.video);
    body.hidden = !!(page && page.video);
    previous.disabled = index === 0;
    next.disabled = index >= pages.length - 1;
    status.textContent = pages.length > 1 ? `Страница ${index + 1} из ${pages.length}` : '';
    nav.hidden = pages.length <= 1;
  }
  function paginate() {
    if (!dialog.open) return;
    current = 0; pages = []; body.hidden = false; nav.hidden = false;
    if (videos) videos.hidden = true;
    let start = 0;
    while (start < points.length) {
      let low = start + 1, high = points.length, fit = start;
      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        body.replaceChildren(fragment(start, mid));
        if (body.scrollHeight <= body.clientHeight + 1) { fit = mid; low = mid + 1; }
        else high = mid - 1;
      }
      if (fit === start) fit = start + 1;
      pages.push({ start, end: fit }); start = fit;
    }
    if (!pages.length) pages.push({ start: 0, end: 0 });
    if (includeVideos && videos) pages.push({ video: true });
    display(0);
  }
  previous.onclick = () => display(Math.max(0, current - 1));
  next.onclick = () => display(Math.min(pages.length - 1, current + 1));
  dialog._repaginate = paginate;
  paginate();
}
