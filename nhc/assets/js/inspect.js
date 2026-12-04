// Click an event item to see what it is: its pictures, its full size, its part sizes and how many of it the event
// has (client, 2026-12-04). Every copy of it is outlined in the model; «عرض الكل في الموقع» frames them all.
// The pictures: ChatGPT's realistic photos first (assets/real/<event>/<key>/{front,side}.webp, listed in real.json, brought in
// by _bake/import-real-photos.py), then the model's own shots (assets/catalog/<event>/<key>/…jpg, made by _bake/catalog-shots.js):
// the one with the sizes drawn on, the front, the side and from above.
import { CATALOG, countsOf } from './catalog.js?v=5';
import { createViewer, viewerHTML } from './viewer.js?v=27';
const SPEC_COLS = ['البند', 'العدد في القطعة', 'المقاس', 'المادة والتشطيب', 'طريقة التنفيذ والتثبيت'];   // the spec table's columns, repeated on each line when a phone stacks it

const VIEWS = { hero: 'منظر أمامي', side: 'منظر جانبي', top: 'من أعلى', dims: 'المقاسات والعدد' };
const REAL = { front: ['صورة واقعية · من الأمام', 'واقعية · أمام'], side: ['صورة واقعية · من الجانب', 'واقعية · جانب'] };
const MODEL_ORDER = ['dims', 'hero', 'side', 'top'];

export function setupInspect({ api, canvas, current, busy }) {
  const { THREE } = api;
  const $ = (s, el = document) => el.querySelector(s);
  const dlg = $('[data-item-dialog]');
  const nb = (v) => `<bdi dir="ltr">${v}</bdi>`;
  const fx = (v) => (+v).toFixed(2);
  const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  let manifest = null, real = null;
  const loadManifest = () => (manifest ||= fetch('assets/catalog/manifest.json?v=2').then((r) => (r.ok ? r.json() : {})).catch(() => ({})));
  const loadReal = () => (real ||= fetch('assets/real/real.json?v=1').then((r) => (r.ok ? r.json() : {})).catch(() => ({})));
  // every picture of an item, realistic first; `thumb` gives the small one for lists (nearby.js)
  function shotsOf(evId, key, name, man, rl) {
    const out = [], R = rl.items?.[evId]?.[key], v = rl.v || 1;
    for (const view of R ? R.views : []) out.push({ kind: 'real', label: REAL[view][0], short: REAL[view][1], tag: 'صورة واقعية', alt: `${name} — ${REAL[view][0]}`,
      src: `assets/real/${evId}/${key}/${view}.webp?v=${v}`, thumb: `assets/real/${evId}/${key}/${view}-t.webp?v=${v}` });
    const m = man[evId]?.[key];
    const model = m ? [...m.images].sort((a, b) => MODEL_ORDER.indexOf(a.view) - MODEL_ORDER.indexOf(b.view)) : [];
    for (const s of model) out.push({ kind: 'model', label: `${VIEWS[s.view] || s.view} · من النموذج ثلاثي الأبعاد`, short: VIEWS[s.view] || s.view, tag: s.view === 'dims' ? 'بالمقاسات' : 'من النموذج', alt: `${name} — ${VIEWS[s.view] || s.view}`,
      src: `assets/catalog/${s.file}?v=${man.v || 1}`, thumb: `assets/catalog/${s.file}?v=${man.v || 1}` });
    return { shots: out, code: R?.code || '' };
  }
  const viewer = (() => { const f = dlg.querySelector('[data-item-viewer]'); f.innerHTML = viewerHTML; return createViewer(f); })();

  /* ---------- picking ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const solidsOf = new WeakMap();
  const solids = (g) => {
    if (!solidsOf.has(g)) {
      const list = [];
      const walk = (o) => { if (o.userData.people || !o.visible) return; if (o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh) list.push(o); o.children.forEach(walk); };
      walk(g); solidsOf.set(g, list);
    }
    return solidsOf.get(g);
  };
  const ptsOf = (it) => it.pts || it.path || null;
  const segDist = (x, z, pts, closed) => {
    let best = Infinity;
    const n = closed ? pts.length : pts.length - 1;
    for (let k = 0; k < n; k++) {
      const [ax, az] = pts[k], [bx, bz] = pts[(k + 1) % pts.length], dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2));
      best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t));
    }
    return best;
  };
  // the record a world point falls in: the smallest box holding it, else the nearest line item (fences, lamps)
  function recordAt(sheet, p) {
    let hit = null, vol = Infinity, line = null, ld = 0.9;
    for (const r of sheet) {
      if (!CATALOG[r.t]) continue;
      const pts = CATALOG[r.t].path && ptsOf(r.it);
      if (pts) { const d = segDist(p.x, p.z, pts, r.t !== 'vipEntrance'); if (d < ld && p.y < r.y0 + r.h + 0.6) { ld = d; line = r; } continue; }
      const dx = p.x - r.c[0], dz = p.z - r.c[1], c = Math.cos(r.rot), s = Math.sin(r.rot);
      const lx = dx * c - dz * s, lz = dx * s + dz * c;   // into the item's frame (rotation.y = rot)
      if (Math.abs(lx) > r.w / 2 + 0.2 || Math.abs(lz) > r.d / 2 + 0.2 || p.y > r.y0 + r.h + 0.4) continue;
      const v = r.w * r.d * Math.max(r.h, 0.3);
      if (v < vol) { vol = v; hit = r; }
    }
    return hit || line;
  }
  function pick(cx, cy) {
    const { group } = current(); if (!group) return null;
    const rect = canvas.getBoundingClientRect();
    ndc.set(((cx - rect.left) / rect.width) * 2 - 1, -((cy - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(ndc, api.camera);
    const sheet = group.userData.sheet || [];
    const h = ray.intersectObjects(solids(group), false)[0];
    if (h) { const r = recordAt(sheet, h.point); if (r) return r; }
    // through an opening (an arch), between merged parts, or onto a flat item: the first item box the pointer's ray enters
    let best = null, bd = Infinity;
    const local = new THREE.Ray(), q = new THREE.Vector3(), bx = new THREE.Box3();
    for (const r of sheet) {
      if (!CATALOG[r.t] || CATALOG[r.t].path) continue;
      const c = Math.cos(-r.rot), sn = Math.sin(-r.rot), o = ray.ray.origin, d = ray.ray.direction;
      const rx = (x, z) => [x * c + z * sn, -x * sn + z * c];   // rotation.y by -rot
      const [ox, oz] = rx(o.x - r.c[0], o.z - r.c[1]), [dx, dz] = rx(d.x, d.z);
      local.origin.set(ox, o.y - r.y0, oz); local.direction.set(dx, d.y, dz);
      bx.min.set(-r.w / 2, 0, -r.d / 2); bx.max.set(r.w / 2, Math.max(r.h, 0.3), r.d / 2);
      if (local.intersectBox(bx, q)) { const t = q.distanceTo(local.origin) + (r.w * r.d > 150 ? 1e3 : 0); if (t < bd) { bd = t; best = r; } }   // a whole camp only when nothing in it is hit
    }
    if (best && (!h || bd < h.distance + 0.5)) return best;
    const p = new THREE.Vector3();   // a fence or lamp line: the ground under the pointer
    if (ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), p)) { p.y = api.yAt ? api.yAt(p.x, p.z) + 0.05 : 0.05; return recordAt(sheet, p); }
    return null;
  }

  /* ---------- outlines in the model ---------- */
  const marks = new THREE.Group(); marks.name = 'inspect-marks'; api.scene.add(marks);
  const edgeMat = new THREE.LineBasicMaterial({ color: '#ffd23f', depthTest: false, transparent: true, opacity: 0.95, toneMapped: false });
  const otherMat = new THREE.LineBasicMaterial({ color: '#ffd23f', depthTest: false, transparent: true, opacity: 0.85, toneMapped: false });
  const fillMat = new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: 0.22, depthWrite: false, toneMapped: false });
  const otherFill = new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: 0.12, depthWrite: false, toneMapped: false });
  const unitBox = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), unitEdges = new THREE.EdgesGeometry(unitBox);
  function outline(r, main) {
    const pts = CATALOG[r.t].path && ptsOf(r.it);
    if (pts) {
      const y = (x, z) => (api.yAt ? api.yAt(x, z) : 0) + 0.15, list = pts.map(([x, z]) => new THREE.Vector3(x, y(x, z), z));
      if (r.t !== 'vipEntrance') list.push(list[0]);
      const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(list), main ? edgeMat : otherMat); l.renderOrder = 20; marks.add(l);
      return;
    }
    const o = new THREE.Group(); o.position.set(r.c[0], r.y0, r.c[1]); o.rotation.y = r.rot; o.scale.set(r.w + 0.1, r.h + 0.05, r.d + 0.1);
    const e = new THREE.LineSegments(unitEdges, main ? edgeMat : otherMat); e.renderOrder = 20; o.add(e);
    const f = new THREE.Mesh(unitBox, main ? fillMat : otherFill); f.renderOrder = 19; o.add(f);
    marks.add(o);
  }
  function clearMarks() { for (const c of [...marks.children]) { if (c.isLine && c.geometry !== unitEdges) c.geometry.dispose(); marks.remove(c); } api.redraw(); }
  function mark(r, all) { clearMarks(); for (const q of all) outline(q, q === r); api.redraw(); }

  /* ---------- the dialog ---------- */
  const keyOf = (r, recs) => {   // a variant per distinct name of the same item (five food trucks, five arches …)
    const names = [...new Set(recs.map((q) => CATALOG[q.t].name(q.it)))];
    return `${r.t}-${names.indexOf(CATALOG[r.t].name(r.it))}`;
  };
  // the key of a record among all of its type in the event (the same key names its pictures)
  const keyIn = (r, sheet, ev) => keyOf(r, countsOf(sheet, ev).get(r.t).recs);
  let open = null, back = null;
  async function show(r, { from = null } = {}) {
    const { ev, group } = current(); if (!ev) return;
    const C = CATALOG[r.t], counts = countsOf(group.userData.sheet, ev), info = counts.get(r.t);
    const name = C.name(r.it, ev), same = info.recs.filter((q) => C.name(q.it, ev) === name).length;
    const key = keyOf(r, info.recs);
    open = { r, recs: info.recs }; back = from;
    mark(r, info.recs);
    const bk = $('[data-item-back]', dlg); bk.hidden = !from; if (from) $('[data-item-back-name]', dlg).textContent = from.label;
    $('[data-item-title]', dlg).textContent = name;
    $('[data-item-event]', dlg).textContent = ev.name;
    $('[data-item-code]', dlg).textContent = '';
    $('[data-item-about]', dlg).textContent = C.about;
    const unit = info.n === 1 ? C.unit[0] : C.unit[1];
    $('[data-item-count]', dlg).innerHTML = `<b>${nb(info.n)}</b><span>${unit} في ${ev.name}</span>`
      + (same !== info.n ? `<small>منها ${nb(same)} بهذا الشكل</small>` : '')
      + (info.more.length ? `<small>${info.more.map(([k, w]) => `${nb(k)} ${w}`).join(' · ')}</small>` : '');
    const pts = C.path && ptsOf(r.it);
    const overall = pts
      ? [['الطول الكلي', `${nb(fx(C.length(r.it)))} م`], ['الارتفاع', `${nb(fx(r.h))} م`]]
      : [['العرض', `${nb(fx(r.w))} م`], ['العمق', `${nb(fx(r.d))} م`], ['الارتفاع', `${nb(fx(r.h))} م`]];
    $('[data-item-overall]', dlg).innerHTML = overall.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('[data-item-parts]', dlg).innerHTML = C.parts(r.it, ev).map(([k, v]) => `<tr><th>${k}</th><td>${v.replace(/[\d.]+( × [\d.]+)*/g, (s) => nb(s))}</td></tr>`).join('');
    // the build specification, every part on its own row, for the contractor and the workshops (specs.js)
    const sp = C.spec ? C.spec(r.it, ev) : { rows: [], notes: [] };
    $('[data-item-spec]', dlg).innerHTML = sp.rows.map((row) => `<tr>${row.map((c, k) => `<td data-l="${SPEC_COLS[k] || ''}">${esc(c)}</td>`).join('')}</tr>`).join('') || '<tr><td colspan="5">—</td></tr>';
    $('[data-item-notes]', dlg).innerHTML = sp.notes.map((n) => `<li>${esc(n)}</li>`).join('');
    // pictures
    viewer.message('جاري تحميل الصور…');
    $('[data-item-note]', dlg).textContent = '';
    dlg.querySelector('.item__body').scrollTop = 0;
    if (!dlg.open) dlg.showModal();
    const [man, rl] = await Promise.all([loadManifest(), loadReal()]);
    if (open?.r !== r) return;
    const { shots, code } = shotsOf(ev.id, key, name, man, rl);
    $('[data-item-code]', dlg).textContent = code;
    $('[data-item-note]', dlg).textContent = shots.some((x) => x.kind === 'real')
      ? 'الصور الواقعية تصوّر توضيحي مبني على النموذج؛ المقاسات المعتمدة للتنفيذ هي المكتوبة هنا وفي صورة «المقاسات والعدد».'
      : 'الصور لقطات من النموذج ثلاثي الأبعاد بالمقاس الحقيقي.';
    viewer.set(shots);
  }
  $('[data-item-back]', dlg).addEventListener('click', () => { const f = back; back = null; close(); f?.go(); });
  function close() { if (dlg.open) dlg.close(); }
  $('[data-item-boq]', dlg).addEventListener('click', () => { const { ev, group } = current(); if (ev && group) openBoq(ev, group.userData.sheet); });
  let keepMarks = false;   // «عرض الكل في الموقع» closes the panel but keeps the outlines
  dlg.addEventListener('close', () => { open = null; if (!keepMarks) clearMarks(); keepMarks = false; });
  $('[data-item-close]', dlg).addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  // every copy of it, framed from above; the outlines stay until the next click on the model
  $('[data-item-all]', dlg).addEventListener('click', () => {
    if (!open) return;
    const { r, recs } = open, b = new THREE.Box3();
    for (const q of recs) { const half = Math.max(q.w, q.d) / 2; b.expandByPoint(new THREE.Vector3(q.c[0] - half, q.y0, q.c[1] - half)); b.expandByPoint(new THREE.Vector3(q.c[0] + half, q.y0 + q.h, q.c[1] + half)); }
    open = null; keepMarks = true; dlg.close(); mark(r, recs);
    const c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()), size = Math.max(s.x, s.z, 12);
    const dist = (size / 2) / Math.tan(api.camera.fov / 2 * Math.PI / 180) * 1.25;
    const off = api.camera.position.clone().sub(api.controls.target).setY(0); if (off.lengthSq() < 1e-6) off.set(0, 0, 1);
    off.setLength(dist * Math.cos(0.95)).setY(dist * Math.sin(0.95));
    canvas.dispatchEvent(new Event('viewer-took-over'));
    api.flyTo(c, c.clone().add(off), 1300);
  });

  /* ---------- clicks on the model ---------- */
  let down = null;
  canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  canvas.addEventListener('pointerup', (e) => {
    if (!down || busy() || e.button > 0) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), held = performance.now() - down.t; down = null;
    if (moved > 6 || held > 600) return;   // a drag or a long press moves the camera
    const r = pick(e.clientX, e.clientY);
    if (r) show(r); else clearMarks();
  });
  // a pointer over an item says it can be clicked (checked a few times a second, mouse only)
  let lastHover = 0;
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || e.buttons || busy()) return;
    const now = performance.now(); if (now - lastHover < 150) return; lastHover = now;
    canvas.classList.toggle('is-pickable', Boolean(pick(e.clientX, e.clientY)));
  });

  /* ---------- the bill of quantities: every item of the event, every part, its total ---------- */
  function openBoq(ev, sheet) {
    const counts = countsOf(sheet, ev), csv = [['القسم', 'العنصر', 'عدد القطع', 'البند', 'العدد في القطعة', 'الإجمالي', 'المقاس', 'المادة والتشطيب', 'طريقة التنفيذ والتثبيت']];
    const num = (q) => { const k = String(q).match(/^\s*(\d+(?:\.\d+)?)/); return k ? +k[1] : null; };
    const groups = [];
    for (const [t, info] of counts) {
      const C = CATALOG[t]; if (!C.spec) continue;
      const by = new Map();   // one block per distinct look (same name): five food trucks, five arches …
      for (const q of info.recs) { const nm = C.name(q.it, ev); if (!by.has(nm)) by.set(nm, []); by.get(nm).push(q); }
      for (const [nm, recs] of by) groups.push({ t, C, nm, recs, sp: C.spec(recs[0].it, ev) });
    }
    let html = '';
    groups.forEach(({ C, nm, recs, sp }, gi) => {
      const k = recs.length, r = recs[0];
      const size = C.path ? `${fx(C.length(r.it))} م طولًا` : `${fx(r.w)} × ${fx(r.d)} × ${fx(r.h)} م`;
      html += `<section><h2><span>${gi + 1}</span>${esc(nm)}</h2><p class="meta"><b>${k}</b> ${k === 1 ? C.unit[0] : C.unit[1]} · المقاس الكلي ${size}</p><p class="about">${esc(C.about)}</p>`;
      html += '<table><thead><tr><th>البند</th><th>في القطعة</th><th>الإجمالي</th><th>المقاس</th><th>المادة والتشطيب</th><th>طريقة التنفيذ والتثبيت</th></tr></thead><tbody>';
      for (const [part, q, sz, mat, how] of sp.rows) {
        const n = num(q), total = n != null && !/للمخيم كله/.test(q) ? String(+(n * k).toFixed(2)) : '—';
        html += `<tr><td>${esc(part)}</td><td>${esc(q)}</td><td><b>${total}</b></td><td>${esc(sz)}</td><td>${esc(mat)}</td><td>${esc(how)}</td></tr>`;
        csv.push([gi + 1, nm, k, part, q, total, sz, mat, how]);
      }
      html += '</tbody></table>' + (sp.notes.length ? `<ul>${sp.notes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '') + '</section>';
    });
    const csvText = '\ufeff' + csv.map((row) => row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const csvUrl = URL.createObjectURL(new Blob([csvText], { type: 'text/csv;charset=utf-8' }));
    const date = new Date().toLocaleDateString('ar-SA-u-nu-latn', { year: 'numeric', month: 'long', day: 'numeric' });
    const doc = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>جدول الكميات والمواصفات — ${esc(ev.name)}</title>
<style>
body{font:14px/1.65 "IBM Plex Sans Arabic",Tahoma,sans-serif;color:#1d2520;margin:0;padding:28px 34px;background:#fff}
header{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;border-bottom:3px solid #0e3b2b;padding-bottom:12px;margin-bottom:18px}
h1{margin:0;font-size:24px;color:#0e3b2b}header p{margin:4px 0 0;color:#5b6660}
.tools{display:flex;gap:8px}.tools a,.tools button{font:inherit;font-size:13px;padding:8px 14px;border-radius:8px;border:1px solid #0e3b2b;background:#0e3b2b;color:#fff;text-decoration:none;cursor:pointer}.tools a{background:#fff;color:#0e3b2b}
section{margin:0 0 26px;break-inside:avoid-page}h2{font-size:17px;margin:0 0 2px;display:flex;gap:10px;align-items:center}h2 span{display:inline-grid;place-items:center;min-width:26px;height:26px;border-radius:13px;background:#0e3b2b;color:#fff;font-size:13px}
.meta{margin:0;color:#0f5c37}.about{margin:2px 0 8px;color:#5b6660;font-size:13px}
table{width:100%;border-collapse:collapse;font-size:12.5px}th{background:#eef2ef;text-align:start;padding:6px 7px;border:1px solid #d6ddd8;font-weight:600}td{padding:6px 7px;border:1px solid #d6ddd8;vertical-align:top}td:first-child{font-weight:600;white-space:nowrap}td:nth-child(2),td:nth-child(3){white-space:nowrap;text-align:center}
ul{margin:6px 0 0;padding-inline-start:18px;font-size:12.5px;color:#46514b}
.intro{background:#f4f7f5;border-radius:10px;padding:10px 14px;font-size:13px;color:#3c4741;margin-bottom:20px}
@media print{body{padding:0}.tools{display:none}th{background:#eef2ef!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}h2 span{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body>
<header><div><h1>جدول الكميات والمواصفات — ${esc(ev.name)}</h1><p>${esc(ev.dates || '')} · من النموذج ثلاثي الأبعاد بالمقياس الحقيقي · ${date}</p></div>
<div class="tools"><button onclick="print()">طباعة / PDF</button><a href="${csvUrl}" download="BOQ-${esc(ev.id)}.csv">تنزيل Excel (CSV)</a></div></header>
<p class="intro">كل عنصر مذكور بمفرده، وكل جزء منه في سطر: العدد في القطعة الواحدة، والإجمالي لكل الفعالية، والمقاس، والمادة والتشطيب، وطريقة التنفيذ والتثبيت. المقاسات من النموذج نفسه وتُراجع في الموقع قبل التصنيع. عدد الأقسام: ${groups.length}.</p>
${html}</body></html>`;
    const w = window.open(URL.createObjectURL(new Blob([doc], { type: 'text/html;charset=utf-8' })), '_blank');
    if (!w) alert('اسمح بفتح النوافذ المنبثقة لعرض جدول الكميات.');
  }
  // outline some copies in the model (a hover in the «في هذا المكان» list), without opening anything
  const highlight = (recs) => { if (dlg.open || keepMarks) return; if (recs?.length) mark(recs[0], recs); else clearMarks(); };
  return { pick, show, close, isOpen: () => dlg.open, clear: clearMarks, highlight, VIEWS, keyOf, keyIn, shotsOf, loadManifest, loadReal };
}
