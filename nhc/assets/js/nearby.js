// «في هذا المكان» (client, 2026-12-04): at the foot of the screen on the left, a deck of cards — the place the viewer is
// looking at on top, then every item in it, each with its realistic picture. With a mouse the deck fans out into a row
// when the pointer is on it; on a phone (no hover) a tap opens the place's panel, which shows all of them. A click on an item opens its panel (inspect.js); a click on the place opens
// the place's own panel: ChatGPT's photos by day, from above and at night, its text and figures, and all its items.
// On the overview slide the list holds every place of the event. In explore it follows the camera: the place it is over,
// else what is around it. A hover on an item outlines its copies in the model.
import { CATALOG } from './catalog.js?v=5';
import { createViewer, viewerHTML } from './viewer.js?v=27';

const PLACE_VIEW = { day: ['نهارًا', 'نهار'], above: ['من الأعلى', 'من الأعلى'], night: ['ليلًا', 'ليل'] };

export function setupNearby({ api, inspect, current, stops, stopIndex, isExplore, goStop }) {
  const $ = (s, el = document) => el.querySelector(s);
  const root = $('[data-here]'), row = $('[data-here-row]', root), deck = $('[data-here-deck]', root);
  const canHover = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 901px)');   // a narrow window is laid out as a phone, so it acts like one: a tap opens the panel
  const pdlg = $('[data-place-dialog]');
  const pview = (() => { const f = $('[data-place-viewer]', pdlg); f.innerHTML = viewerHTML; return createViewer(f); })();
  const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const strip = (h) => String(h ?? '').replace(/<[^>]+>/g, '');
  let data = null;
  Promise.all([inspect.loadManifest(), inspect.loadReal()]).then(([man, rl]) => { data = { man, rl }; update(true); });

  /* ---------- which items are in which place ---------- */
  // a record belongs to the one place whose circle (zone centre, half its size) it is deepest in, measured from its
  // footprint; a line item (a fence) by the middle of its line. What no place holds (the signs and flags on the roads) is «الوصول والمواقف».
  const homes = new WeakMap();   // sheet → Map(zone id → records)
  const homeOf = new WeakMap();  // record → the one place it is nearest to
  const ptsOf = (it) => it.pts || it.path || null;
  const OWNER = { foodTruck: 'foodtrucks', bistro: 'foodtrucks', pergola: 'workshops', camp: 'camp' };   // by the record's type or the piece it was built from (the camp's light poles reach the fitness court)
  function placesOf(ev, sheet) {
    if (homes.has(sheet)) return homes.get(sheet);
    const zones = ev.zones.filter((z) => z.id !== 'parking'), out = new Map(zones.map((z) => [z.id, []])); out.set('arrival', []);
    for (const r of sheet) {
      if (!CATALOG[r.t]) continue;
      const pts = CATALOG[r.t].path && ptsOf(r.it);
      const [cx, cz] = pts ? [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length] : r.c;
      const reach = pts ? 0 : Math.min(Math.max(r.w, r.d) / 2, 8);
      // an arch carries its place's name, and some things are part of one place wherever they stand (the food-truck row reaches the gate)
      const lab = r.it?.label, own = OWNER[r.t] || OWNER[r.it?.of?.t];
      let best = (lab && zones.find((z) => z.name.startsWith(lab) || lab.startsWith(z.name))?.id) || (own && zones.some((z) => z.id === own) ? own : null), bn = best ? -1 : Infinity;
      for (const z of best ? [] : zones) {
        const d = Math.hypot(cx - z.centre[0], cz - z.centre[1]), R = z.size / 2;
        if ((d - reach) / R > 1.15) continue;   // not near this place at all
        if (d / R < bn) { bn = d / R; best = z.id; }   // the place it is most inside, by its centre
      }
      homeOf.set(r, best || 'arrival');
      if (!best) out.get('arrival').push(r);
      else out.get(best).push(r);   // each item in the one place it belongs to, never a neighbour's (client, 2026-12-04)
    }
    homes.set(sheet, out);
    return out;
  }
  // the records grouped by look (one card per distinct item, as in the item panel), the biggest groups first
  function groupsOf(recs, sheet, ev, near, zone = null) {
    const by = new Map();
    for (const r of recs) {
      const key = inspect.keyIn(r, sheet, ev);
      if (!by.has(key)) by.set(key, { key, t: r.t, name: CATALOG[r.t].name(r.it, ev), recs: [] });
      by.get(key).recs.push(r);
    }
    const list = [...by.values()];
    if (near) { const d = (g) => Math.min(...g.recs.map((r) => Math.hypot(r.c[0] - near[0], r.c[1] - near[1]))); list.sort((a, b) => d(a) - d(b)); }
    else {   // this place's own items first (a neighbour's food truck after them), the biggest first
      const own = (g) => (zone && g.recs.some((r) => homeOf.get(r) === zone) ? 0 : 1), vol = (g) => g.recs[0].w * g.recs[0].d * Math.max(g.recs[0].h, 0.3);
      list.sort((a, b) => own(a) - own(b) || vol(b) - vol(a));
    }
    return list;
  }
  const thumbOf = (ev, g) => {
    const { shots } = inspect.shotsOf(ev.id, g.key, g.name, data.man, data.rl);
    return { src: shots[0]?.thumb || '', real: shots[0]?.kind === 'real', code: data.rl.items?.[ev.id]?.[g.key]?.code || '' };
  };
  const placeOf = (stopId) => data?.rl.places?.[stopId] || null;
  const placeThumb = (stopId) => { const P = placeOf(stopId); return P ? `assets/real/places/${stopId}/${P.views[0]}-t.webp?v=${data.rl.v || 1}` : ''; };

  /* ---------- what to list now ---------- */
  function scope() {
    const { ev, group } = current(); if (!ev || !group || !data) return null;
    const sheet = group.userData.sheet || [], S = stops(), places = placesOf(ev, sheet);
    const zoneStop = (id) => S.find((s) => s.zone === id);
    if (isExplore()) {
      const t = api.controls.target, dist = api.camera.position.distanceTo(t);
      if (dist > 140) return { kind: 'places', ev, sheet, S };
      // the place the camera is over, else what is around it
      let z = null, zn = 1;
      for (const zz of ev.zones) { if (zz.id === 'parking') continue; const nn = Math.hypot(t.x - zz.centre[0], t.z - zz.centre[1]) / (zz.size / 2); if (nn < zn) { zn = nn; z = zz; } }
      if (z) { const s = zoneStop(z.id); return { kind: 'place', ev, sheet, stop: s, zone: z.id, title: z.name, recs: places.get(z.id), near: [t.x, t.z] }; }
      const R = THREE_clamp(dist * 0.45, 12, 45);
      const recs = sheet.filter((r) => CATALOG[r.t] && Math.hypot(r.c[0] - t.x, r.c[1] - t.z) <= R + Math.min(Math.max(r.w, r.d) / 2, 8));
      return { kind: 'around', ev, sheet, title: 'حول الكاميرا', recs, near: [t.x, t.z] };
    }
    const s = S[stopIndex()]; if (!s) return null;
    if (s.zone) return { kind: 'place', ev, sheet, stop: s, zone: s.zone, title: strip(s.title), recs: places.get(s.zone) || [] };
    if (/-arrival$/.test(s.id)) return { kind: 'place', ev, sheet, stop: s, zone: 'arrival', title: strip(s.title), recs: places.get('arrival') };
    return { kind: 'places', ev, sheet, S };
  }
  const THREE_clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- the list ---------- */
  let shown = '', sc = null;
  function update(force = false) {
    sc = scope();
    root.hidden = !sc;
    document.body.classList.toggle('has-here', Boolean(sc));
    if (!sc) return;
    const sig = sc.kind === 'places' ? `places|${sc.ev.id}` : `${sc.kind}|${sc.ev.id}|${sc.stop?.id || ''}|${sc.recs.length}|${sc.kind === 'around' ? sc.near.map((v) => Math.round(v / 6)).join() : ''}`;
    if (!force && sig === shown) return;
    const same = shown.split('|').slice(0, 3).join('|') === sig.split('|').slice(0, 3).join('|');
    shown = sig;
    const prevScroll = row.scrollLeft;
    let html = '', n = 0;
    if (sc.kind === 'places') {
      const list = sc.S.map((s, i) => ({ s, i })).filter(({ s }) => (s.zone || /-(arrival|overview)$/.test(s.id)) && placeOf(s.id));
      for (const { s, i } of list) {
        html += `<button type="button" class="here__card here__card--place" data-here-place="${i}">
          <img src="${placeThumb(s.id)}" alt="" loading="lazy" decoding="async">
          <span class="here__name">${esc(strip(s.title))}</span></button>`;
        n++;
      }
    } else {
      const groups = groupsOf(sc.recs, sc.sheet, sc.ev, sc.kind === 'around' ? sc.near : null, sc.zone);
      sc.groups = groups;
      if (sc.stop && placeOf(sc.stop.id)) {
        html += `<button type="button" class="here__card here__card--place" data-here-place="${stops().indexOf(sc.stop)}">
          <img src="${placeThumb(sc.stop.id)}" alt="" decoding="async">
          <span class="here__name">${esc(strip(sc.stop.title))}</span></button>`;
      }
      groups.forEach((g, k) => {
        const th = thumbOf(sc.ev, g);
        html += `<button type="button" class="here__card" data-here-item="${k}" title="${esc(g.name)}">
          ${th.src ? `<img src="${th.src}" alt="" loading="lazy" decoding="async">` : '<i class="here__noimg"></i>'}
          ${g.recs.length > 1 ? `<span class="here__qty" dir="ltr">×${g.recs.length}</span>` : ''}
          <span class="here__name">${esc(g.name)}</span></button>`;
      });
      n = groups.length;
    }
    deck.setAttribute('aria-label', sc.kind === 'places' ? 'أماكن الفعالية' : sc.title || '');
    row.innerHTML = html;
    root.hidden = !html;   // nothing here: no deck
    const cards = row.querySelectorAll('.here__card');
    cards.forEach((c, k) => { c.style.setProperty('--i', k); c.style.zIndex = cards.length - k; if (k > 3) c.classList.add('is-deep'); });
    root.style.setProperty('--n', Math.min(cards.length, 4));
    row.scrollLeft = same ? prevScroll : 0;
    if (!same) root.classList.remove('is-pulse'), void root.offsetWidth, root.classList.add('is-pulse');
    arrows();
  }
  const arrows = () => root.classList.toggle('is-scrolls', row.scrollWidth - row.clientWidth > 4);
  row.addEventListener('scroll', arrows, { passive: true });
  addEventListener('resize', arrows);
  // a mouse wheel scrolls the row sideways
  row.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); row.scrollBy({ left: e.deltaY }); } }, { passive: false });

  // fanned out while the pointer is on it (a short wait before folding, so a slip off the edge does not snap it shut)
  let foldT = 0;
  deck.addEventListener('mouseenter', () => { if (!canHover.matches) return; clearTimeout(foldT); root.classList.add('is-open'); requestAnimationFrame(arrows); });
  deck.addEventListener('mouseleave', () => { foldT = setTimeout(() => { root.classList.remove('is-open'); row.scrollTo({ left: 0, behavior: 'smooth' }); }, 260); });
  deck.addEventListener('focusin', () => { root.classList.add('is-open'); arrows(); });
  deck.addEventListener('focusout', (e) => { if (!deck.contains(e.relatedTarget)) root.classList.remove('is-open'); });
  // a phone has no hover: a tap anywhere on the deck opens the panel with everything in it
  deck.addEventListener('click', (e) => {
    if (canHover.matches || !sc) return;
    e.preventDefault(); e.stopPropagation(); openPanel();
  }, true);
  deck.addEventListener('click', (e) => { if (canHover.matches && sc && !e.target.closest('.here__card, button')) openPanel(); });
  function openPanel() {
    if (sc.stop) return openPlace(stops().indexOf(sc.stop));
    if (sc.kind === 'places') return openPlace(stops().findIndex((s) => /-overview$/.test(s.id)));
    if (sc.groups?.length) openItem(sc.groups[0], sc.near, null);
  }
  row.addEventListener('click', (e) => {
    const p = e.target.closest('[data-here-place]'), it = e.target.closest('[data-here-item]');
    if (p) openPlace(+p.dataset.herePlace);
    else if (it && sc?.groups) openItem(sc.groups[+it.dataset.hereItem], sc.near || sc.stop?.at, null);
  });
  let lit = null;
  row.addEventListener('mouseover', (e) => { const it = e.target.closest('[data-here-item]'); if (!it || it === lit || !sc?.groups) return; lit = it; inspect.highlight(sc.groups[+it.dataset.hereItem].recs); });
  row.addEventListener('mouseleave', () => { lit = null; });
  row.addEventListener('mouseleave', () => { if (!inspect.isOpen()) inspect.highlight(null); });
  function openItem(g, near, from) {
    const r = near ? g.recs.reduce((a, b) => (Math.hypot(b.c[0] - near[0], b.c[1] - near[1]) < Math.hypot(a.c[0] - near[0], a.c[1] - near[1]) ? b : a)) : g.recs[0];
    inspect.show(r, { from });
  }

  /* ---------- the place's panel ---------- */
  let placeOpen = -1;
  function openPlace(i) {
    const S = stops(), s = S[i], { ev, group } = current(); if (!s || !ev || !data) return;
    placeOpen = i;
    const P = placeOf(s.id), sheet = group.userData.sheet || [];
    $('[data-place-kicker]', pdlg).textContent = strip(s.kicker || ev.name);
    $('[data-place-code]', pdlg).textContent = P?.code || '';
    $('[data-place-title]', pdlg).textContent = strip(s.title);
    const facts = (typeof s.facts === 'function' ? s.facts() : s.facts || []).filter((f) => Array.isArray(f));
    $('[data-place-facts]', pdlg).innerHTML = facts.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('');
    $('[data-place-facts]', pdlg).hidden = !facts.length;
    // the whole description, open: its line breaks become paragraphs
    const text = s.text || s.lead || '';
    $('[data-place-text]', pdlg).innerHTML = text.split(/<br\s*\/?>/i).filter((x) => strip(x).trim()).map((x) => `<p>${x}</p>`).join('');
    const here = stopIndex() === i && !isExplore();
    $('[data-place-go]', pdlg).hidden = here;
    pview.set(P ? P.views.map((v) => ({ kind: 'real', label: `${strip(s.title)} — ${PLACE_VIEW[v][0]}`, short: PLACE_VIEW[v][1], tag: 'صورة واقعية',
      src: `assets/real/places/${s.id}/${v}.webp?v=${data.rl.v || 1}`, thumb: `assets/real/places/${s.id}/${v}-t.webp?v=${data.rl.v || 1}` })) : []);
    if (!P) pview.message('لا توجد صور لهذا المكان بعد.');
    // its items
    const recs = s.zone ? placesOf(ev, sheet).get(s.zone) : /-arrival$/.test(s.id) ? placesOf(ev, sheet).get('arrival') : [];
    const groups = groupsOf(recs || [], sheet, ev, null, s.zone || 'arrival');
    pdlg._groups = groups;
    $('[data-place-n]', pdlg).textContent = groups.length ? `(${groups.length})` : '';
    $('[data-place-items]', pdlg).innerHTML = groups.map((g, k) => {
      const th = thumbOf(ev, g), C = CATALOG[g.t], r = g.recs[0];
      const size = C.path ? `<bdi dir="ltr">${C.length(r.it).toFixed(1)}</bdi> م طولًا` : `<bdi dir="ltr">${r.w.toFixed(2)} × ${r.d.toFixed(2)} × ${r.h.toFixed(2)}</bdi> م`;
      return `<button type="button" class="place__card" data-place-item="${k}">
        <span class="place__img">${th.src ? `<img src="${th.src}" alt="" loading="lazy" decoding="async">` : ''}${th.real ? '<i>واقعية</i>' : ''}${th.code ? `<em dir="ltr">${th.code}</em>` : ''}</span>
        <b>${esc(g.name)}</b><small>${size} · <bdi dir="ltr">×${g.recs.length}</bdi> هنا</small></button>`;
    }).join('') || '<p class="place__hint">لا عناصر مسجلة في هذا المكان.</p>';
    $('#place-items-title', pdlg).firstChild.textContent = 'العناصر في هذا المكان ';
    $('.place__hint', pdlg).textContent = 'اضغط أي عنصر لترى صوره الواقعية ومقاساته ومواصفات تنفيذه.';
    if (/-overview$/.test(s.id)) {   // the whole event: its places, each opens its own panel
      const list = S.map((x, j) => ({ x, j })).filter(({ x }) => (x.zone || /-arrival$/.test(x.id)) && placeOf(x.id));
      $('#place-items-title', pdlg).firstChild.textContent = 'أماكن الفعالية ';
      $('.place__hint', pdlg).textContent = 'اضغط أي مكان لترى صوره وعناصره.';
      $('[data-place-n]', pdlg).textContent = `(${list.length})`;
      $('[data-place-items]', pdlg).innerHTML = list.map(({ x, j }) => `<button type="button" class="place__card" data-place-goto="${j}">
        <span class="place__img"><img src="${placeThumb(x.id)}" alt="" loading="lazy" decoding="async"><i>صور المكان</i><em dir="ltr">${placeOf(x.id).code}</em></span>
        <b>${esc(strip(x.title))}</b><small>${esc(strip(x.kicker || ''))}</small></button>`).join('');
      $('[data-place-items]', pdlg).closest('section').hidden = false;
    } else $('[data-place-items]', pdlg).closest('section').hidden = !groups.length;
    pdlg.querySelector('.item__body').scrollTop = 0;
    if (!pdlg.open) pdlg.showModal();
  }
  $('[data-place-items]', pdlg).addEventListener('click', (e) => {
    const to = e.target.closest('[data-place-goto]'); if (to) return openPlace(+to.dataset.placeGoto);
    const b = e.target.closest('[data-place-item]'); if (!b) return;
    const g = pdlg._groups[+b.dataset.placeItem], i = placeOpen, s = stops()[i];
    pdlg.close();
    openItem(g, s?.at, { label: strip(s?.title || 'المكان'), go: () => openPlace(i) });
  });
  $('[data-place-close]', pdlg).addEventListener('click', () => pdlg.close());
  pdlg.addEventListener('click', (e) => { if (e.target === pdlg) pdlg.close(); });
  $('[data-place-go]', pdlg).addEventListener('click', () => { const i = placeOpen; pdlg.close(); goStop(i); });

  /* ---------- follow the camera in explore ---------- */
  let last = 0;
  api.onFrame(() => {
    if (!isExplore() || root.hidden && !current().ev) return;
    const now = performance.now(); if (now - last < 450) return; last = now;
    update();
  });

  return { update: () => update(), openPlace, isOpen: () => pdlg.open };
}
