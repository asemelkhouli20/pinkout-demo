// A picture viewer for the item and place panels: one big picture, arrows and thumbnails under it, ← → keys,
// and a click on the picture opens it over the whole screen (Esc or a click closes it). Shared by inspect.js and nearby.js.
export function createViewer(fig) {
  const $ = (s) => fig.querySelector(s);
  const main = $('[data-v-main]'), cap = $('[data-v-cap]'), tag = $('[data-v-tag]'), thumbs = $('[data-v-thumbs]'), count = $('[data-v-count]');
  let shots = [], at = 0;
  const pick = (k) => {
    if (!shots.length) return;
    at = (k + shots.length) % shots.length;
    const s = shots[at];
    fig.classList.add('is-loading');
    const img = new Image(); img.decoding = 'async'; img.src = s.src;
    const done = () => { if (shots[at] !== s) return; main.src = s.src; main.alt = s.alt || s.label; fig.classList.remove('is-loading'); };
    (img.decode ? img.decode() : Promise.resolve()).then(done, done);
    cap.textContent = s.label;
    tag.textContent = s.tag || ''; tag.hidden = !s.tag; tag.dataset.kind = s.kind || '';
    count.textContent = `${at + 1} / ${shots.length}`;
    thumbs.querySelectorAll('button').forEach((b, i) => { b.setAttribute('aria-pressed', String(i === at)); if (i === at) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
    const next = shots[(at + 1) % shots.length]; if (next) { const n = new Image(); n.src = next.src; }   // the next one is ready when asked for
  };
  function set(list, start = 0) {
    shots = list; thumbs.innerHTML = '';
    fig.classList.toggle('is-empty', !list.length); fig.classList.toggle('is-single', list.length < 2);
    main.removeAttribute('src');
    if (!list.length) { cap.textContent = 'لا توجد صور لهذا العنصر بعد.'; tag.hidden = true; count.textContent = ''; return; }
    list.forEach((s, k) => {
      const b = document.createElement('button'); b.type = 'button'; b.title = s.label; b.dataset.kind = s.kind || '';
      b.innerHTML = `<img src="${s.thumb || s.src}" alt="" loading="lazy" decoding="async"><span>${s.short || s.label}</span>`;
      b.addEventListener('click', () => pick(k));
      thumbs.append(b);
    });
    pick(start);
  }
  function message(text) { shots = []; thumbs.innerHTML = ''; main.removeAttribute('src'); cap.textContent = text; tag.hidden = true; count.textContent = ''; fig.classList.add('is-empty'); }
  const full = (on) => { fig.classList.toggle('is-full', on); fig.closest('dialog')?.classList.toggle('has-full', on); };
  $('[data-v-prev]').addEventListener('click', (e) => { e.stopPropagation(); pick(at - 1); });
  $('[data-v-next]').addEventListener('click', (e) => { e.stopPropagation(); pick(at + 1); });
  $('[data-v-zoom]').addEventListener('click', (e) => { e.stopPropagation(); full(!fig.classList.contains('is-full')); });
  main.addEventListener('click', () => { if (shots.length) full(!fig.classList.contains('is-full')); });
  // swipe on a phone
  let sx = null;
  main.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  main.addEventListener('touchend', (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) pick(at + (dx > 0 ? 1 : -1)); });
  // keys while its panel is open (the page reads right to left: ← is the next picture)
  const dlg = fig.closest('dialog');
  dlg?.addEventListener('keydown', (e) => {
    if (e.target.closest('input, select, textarea')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); pick(at + 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); pick(at - 1); }
    else if (e.key === 'Escape' && fig.classList.contains('is-full')) { e.preventDefault(); full(false); }
  });
  dlg?.addEventListener('close', () => full(false));
  return { set, message, pick, full };
}

// the markup of a viewer, so both panels look the same
export const viewerHTML = `
  <div class="pv__stage">
    <img data-v-main alt="">
    <span class="pv__tag" data-v-tag hidden></span>
    <span class="pv__count" data-v-count dir="ltr"></span>
    <button type="button" class="pv__arrow pv__arrow--prev" data-v-prev aria-label="الصورة السابقة"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
    <button type="button" class="pv__arrow pv__arrow--next" data-v-next aria-label="الصورة التالية"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
    <button type="button" class="pv__zoom" data-v-zoom aria-label="ملء الشاشة" title="ملء الشاشة"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
    <span class="pv__spin" aria-hidden="true"></span>
  </div>
  <figcaption data-v-cap></figcaption>
  <div class="pv__thumbs" data-v-thumbs></div>`;
