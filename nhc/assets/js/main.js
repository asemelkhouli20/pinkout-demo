// Page logic: the scroll tour of the park (one card per stop, the camera flies there), the explorer (free camera,
// measuring, sun / night, layers, minimap, survey coordinates) and the HTML labels over the model.
import { createScene, HEIGHTS } from './scene.js?v=188';
import { buildEvent } from './event3d.js?v=135';
import { makeLawnMound } from './mound.js?v=5';
import { fixGround } from './ground-fix.js?v=28';
import { reshapeSite, paintMinimap, EQUIPMENT, LAWN as HILL } from './fitness-court.js?v=32';
import { trueTrack } from './track-true.js?v=1';
import { setupPhoto } from './photo.js?v=1';
import { startTraffic, buildRouteGuide } from './traffic.js?v=58';
import { mergeGeometries } from './vendor/BufferGeometryUtils.js';
import * as T3 from './vendor/three.module.min.js';
import { loadRealPeople } from './people-real.js?v=21';
import { loadLeafPhotos } from './leaf-photos.js?v=1';
import { startLife } from './life.js?v=46';
import { createSoundscape } from './sound.js?v=3';
import { setupInspect } from './inspect.js?v=35';
import { setupNearby } from './nearby.js?v=26';

const $ = (s, el = document) => el.querySelector(s);
const coarse = matchMedia('(pointer: coarse)').matches;
// real people (Rocketbox, motion capture) on computers: start fetching now, wait for them just before the park is built
const realLoad = coarse || /[?&]hq=0/.test(location.search) ? null : Promise.all([loadRealPeople(T3), loadLeafPhotos()]);   // and the photographed leaves for the planting
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = (n, d = 2) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

// loading progress (the counter itself lives inline in index.html, so it moves from the first paint)
const boot = window.__boot;
boot.to(8, 22, 'تحميل مخطط الموقع');

const park = await fetch('assets/park/park.json', { cache: 'no-cache' }).then((r) => r.json());
boot.to(22, 32, 'تحميل الممرات والمناسيب');
// raised paving (tools/park.py): slab outlines, kerbs, track lane line, and the level map (paving 0, lawn / road −15 cm)
park.paving = await fetch('assets/park/paving.json', { cache: 'no-cache' }).then((r) => r.json()).catch(() => null);
if (park.paving) park.paving.levelMap = await new Promise((res) => {
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, img.width, img.height).data, up = new Uint8Array(img.width * img.height);
    for (let k = 0; k < up.length; k++) up[k] = d[k * 4] > 127 ? 1 : 0;
    res({ w: img.width, h: img.height, up });
  };
  img.onerror = () => res(null);
  img.src = `assets/park/${park.paving.level.file}?v=2`;
});
boot.to(32, 36, 'تحميل الممرات والمناسيب');
// empty land inside the sheet (tools/void.py): no plan there, the surrounding neighbourhood continues instead
park.voidMap = await new Promise((res) => {
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
    // the blank strip along the sheet's western edge was painted as asphalt: on the ground it is open land (satellite)
    const WEST = [[-161, -151], [-152, -151], [-148.3, -116.7], [-135, -71.7], [-116.7, -28.3], [-95, 18.3], [-95.8, 24.2], [-133.3, 62], [-133.7, 80.8], [-113.3, 126], [-161, 126]];
    x.fillStyle = '#fff'; x.beginPath(); WEST.forEach(([wx, wz], k) => x[k ? 'lineTo' : 'moveTo']((wx - park.region.x0) * 2, (wz - park.region.z0) * 2)); x.closePath(); x.fill();
    const d = x.getImageData(0, 0, img.width, img.height).data, on = new Uint8Array(img.width * img.height);
    for (let k = 0; k < on.length; k++) on[k] = d[k * 4] > 127 ? 1 : 0;
    res({ w: img.width, h: img.height, on, img: c, pxPerMetre: 2 });
  };
  img.onerror = () => res(null);
  img.src = `assets/park/void.png?v=2`;
});

// one lamp pole per lamp: the drawing marks a pole as a small square, and its four corners had been read as four poles
// standing together (client, 3 Dec 2026: "what is with the poles gathered in one place")
park.poles = (() => {
  const out = [];
  for (const [x, z] of park.poles) {
    const g = out.find((q) => Math.hypot(q.x / q.n - x, q.z / q.n - z) < 1.2);
    if (g) { g.x += x; g.z += z; g.n++; } else out.push({ x, z, n: 1 });
  }
  return out.map((q) => [q.x / q.n, q.z / q.n]);
})();
reshapeSite(park);   // the fitness court, its south side and the track as they are built (fitness-court.js)
// the bench the drawing puts in the kids' zone way in is not there (client, 2026-12-04: «هذا الكرسي … غير موجود»)
park.seats = park.seats.filter((s) => { const cx = s.poly.reduce((a, p) => a + p[0], 0) / s.poly.length, cz = s.poly.reduce((a, p) => a + p[1], 0) / s.poly.length; return ![[-53.31, -59.55]].some(([x, z]) => Math.hypot(cx - x, cz - z) < 0.6); });
park.mound = makeLawnMound(HILL);
// the trees the drawing shows at the entrance gate are not there (client, 2026-11-29): the one in front of the walls on
// the street side, and the two on the axis where the walled way opens into the park
park.trees = park.trees.filter(([x, z]) => ![[-77.047, -5.003], [-54.298, -14.989], [-48.713, -15.983]].some(([a, b]) => Math.hypot(x - a, z - b) < 0.5));
// trees the drawing stands in the middle of footpaths, car-park bays and the parking aisle, or on the track (client,
// 2 Dec 2026: "no trees in silly places"): trunks on hard paving with no bed or pit round them
{
  const OFF = [[-74.21, -68.89], [-22.73, -46.24], [96.65, -47.41], [-21.94, -15.4], [-89.91, -26.52], [-86.08, -19.77], [-82.33, -12.99], [-26.84, 24.05], [63.31, -44.58], [103.21, -62.65], [42.07, -77.46]];
  const gone = ([x, z]) => OFF.some(([a, b]) => Math.hypot(x - a, z - b) < 0.5);
  const lost = park.trees.filter(gone);
  park.trees = park.trees.filter((t) => !gone(t));
  park.uplights = park.uplights?.filter(([x, z]) => !lost.some(([a, b]) => Math.hypot(x - a, z - b) < 1.6));   // their uplights go with them
}
// the red track: one smooth closed loop, everything beside it moved with it, nothing standing on it (track-true.js)
trueTrack(park, (x, z) => x > -74 && x < 3 && z < -60);
// nothing stands on a seat or seat wall (a bin was drawn on top of one): bins, bollards, poles and signs move off
{
  const inPoly = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, zi] = P[i], [xj, zj] = P[j]; if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c; } return c; };
  const near = (P, x, z, r) => P.some(([a, b], i) => { const [c, d] = P[(i + 1) % P.length], dx = c - a, dz = d - b, t = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(a + dx * t - x, b + dz * t - z) < r; });
  const onSeat = ([x, z]) => park.seats.some((st) => st.poly && (inPoly(st.poly, x, z) || near(st.poly, x, z, 0.3)));
  for (const key of ['bins', 'bollards', 'bollardsDrawn', 'poles', 'signs']) if (park[key]) park[key] = park[key].filter((p) => !onSeat(p));
}
// the street from the north-east runs into the plan's turning circle (client, 2026-11-29: streets must connect): the
// circle's kerb and edge line no longer cut across the mouth where the two meet
{
  const mouth = ([x1, z1, x2, z2]) => { const x = (x1 + x2) / 2, z = (z1 + z2) / 2; return x > 85 && x < 92 && z > -118.5 && z < -106.5; };
  park.curbs = park.curbs.filter((c) => !mouth(c));
  if (Array.isArray(park.roadEdges)) park.roadEdges = park.roadEdges.filter((c) => !mouth(c));
}
let soundAt = null, soundCue = null;                    // the soundscape follows the slide (set up below)
{ // the minimap shows the same corrected ground
  const el = $('[data-minimap] img'), R0 = park.region, img = new Image();
  img.onload = () => { const out = fixGround(img, null, R0.x0, R0.z0, R0.x1 - R0.x0, R0.z1 - R0.z0); if (!out) return; paintMinimap(out.colour.getContext('2d'), (a, b) => [(a - R0.x0) * out.colour.width / (R0.x1 - R0.x0), (b - R0.z0) * out.colour.height / (R0.z1 - R0.z0)]); el.src = out.colour.toDataURL('image/jpeg', 0.9); };
  img.src = 'assets/park/ground_lo.jpg';
}
boot.to(36, 40, 'تحميل بيانات الفعاليات');

/* ---------- survey coordinates (from the drawing's 30 m grid) ---------- */
const S = park.ptPerMetre, G = park.grid, O = park.origin;
const toEN = (x, z) => ({ E: G.e0 + (x * S + O.xPt - G.x0) / G.sx, N: G.n0 - (z * S + O.yPt - G.y0) / G.sy });

/* ---------- facts computed from the data ---------- */
const benches = park.seats.filter((s) => s.len < 2.6);
const walls = park.seats.filter((s) => s.len >= 2.6 && s.len <= 12);
const tiers = park.seats.filter((s) => s.len > 12);
const padel = park.padel[0], pitch = park.pitch;

// numbers with units stay left-to-right inside Arabic text: n() isolates them, M() adds the metre sign
const n = (v) => `<bdi dir="ltr">${v}</bdi>`;
const M = (v) => `${n(v)} م`;

const PARK_STOPS = [
  { id: 'overview', kicker: 'الحديقة · نموذج ثلاثي الأبعاد', title: 'الحديقة كما هي في المخطط تمامًا', h1: true,
    at: [5, -42], size: 210, az: -20, el: 50,
    text: 'مبنيّ من مخطط <bdi>Civil 3D</bdi> المسمّى «<bdi>MOCK UP AREA</bdi>» ومصمَّم ليطابق صور المكان: مضمار الجري الأحمر، والممرات الخرسانية المطبوعة، وشرائط الحصى، والمسطحات الخضراء، والأسيجة النباتية، وأحواض الزهور مرسومة في مواقعها كما في المخطط تمامًا.',
    facts: () => [[n(park.trees.length + park.palms.length), 'شجرة ونخلة'], [n(`${park.poles.length} + ${park.bollards.length}`), 'عمود إنارة + إنارة أرضية'], [n(walls.length), 'جلسة حجرية مضاءة'], [n(benches.length), 'مقعدًا']],
    hint: true },
  { id: 'sales', kicker: '01 · مبنى', title: 'مركز مبيعات <bdi>NHC</bdi>', at: [0, 0], size: 90, az: 150, el: 22,
    text: 'الكتلة البرونزية ذات الواجهة المثلثة، ومدخلها الزجاجي يطل على الحديقة. المسقط مأخوذ من المخطط المعماري، والارتفاع مقدَّر من الصور.',
    facts: () => [[M(`${fmt(sc().w, 1)} × ${fmt(sc().l, 1)}`), 'أبعاد المسقط (من المخطط)'], [M(`≈ ${HEIGHTS.salesCenter}`), 'الارتفاع (من الصور)'], [n('592.25'), 'منسوب الأرضية FFL (من المخطط)']] },
  { id: 'lawn', kicker: '02 · ساحة الفعاليات الرئيسية', title: 'المسطح الدائري والمدرج', at: [62, -64], size: 80, az: 200, el: 26,
    text: 'المسطح الأخضر الدائري الكبير يحيط به مدرج الجلوس الخرساني المنحني: مسرح طبيعي ومنطقة للجمهور في الفعاليات، ومركز المبيعات في الخلفية.',
    facts: () => { const xs = (park.tierSegs || []).flatMap((q) => [q[0], q[2]]), zs = (park.tierSegs || []).flatMap((q) => [q[1], q[3]]); return xs.length ? [[M(`${fmt(Math.max(...xs) - Math.min(...xs), 1)} × ${fmt(Math.max(...zs) - Math.min(...zs), 1)}`), 'أبعاد المدرج (من المخطط)'], ['قِس بنفسك', 'مواقع المسرح من وضع الاستكشاف']] : []; } },
  { id: 'walk', kicker: '03 · ممشى الحديقة', title: 'مضمار الجري الأحمر', at: [45.4, -21.8], size: 34, az: 115, el: 9, eye: [[45.4, -21.8], [38.0, -28.6]],
    text: 'بمستوى النظر على المضمار: المضمار الأحمر، والممرات الخرسانية البيج، وشرائط الحصى، والأسيجة النباتية المشذّبة، والجلسات الحجرية بإضاءتها الدافئة.',
    facts: () => [[n(walls.length), 'جلسة حجرية'], [M(fmt(walls.reduce((s, w) => s + w.len, 0), 0)), 'إجمالي طول الجلسات']] },
  { id: 'pitch', kicker: '04 · رياضة', title: 'ملعب كرة القدم الخماسي', at: [pitch.x, pitch.z], size: 46, az: 200, el: 30,
    text: 'عشب صناعي داخل سياج شبكي مرتفع مع كشافات إنارة. خط السياج مأخوذ من المخطط.',
    facts: () => [[M(`${fmt(pitch.w, 1)} × ${fmt(pitch.l, 1)}`), 'المساحة المسيّجة (من المخطط)'], [M(HEIGHTS.fence), 'ارتفاع السياج (تقديري)']] },
  { id: 'fitness', kicker: '05 · رياضة', title: 'ملعب اللياقة والمسطح المرتفع', at: [-35, -85], size: 46, az: 28, el: 44,
    text: 'ملعب بأرضية مطاطية زرقاء ودوائر برتقالية: هياكل تعلّق خضراء وبرتقالية، وجدار تسلق، وصناديق قفز، وقضبان متوازية وحواجز، و3 سلال كرة سلة بارتفاعات 2.05 و2.55 و3.05 م، و3 طاولات تنس طاولة، و3 طاولات فريرة، يلعب عليها الزوار أثناء الفعاليتين ومعهم منظمان. جنوبه حصى أبيض ثم ممر منقوش وحوض شجيرات بأعمدة إنارة قصيرة وجلسة حجرية مضيئة بجانب المضمار، وغربه المسطح الأخضر المرتفع. الشكل والحدود من صور الأقمار وصور الموقع وفيديوهاته، ومقاسات الأجهزة وارتفاع التلة تقريبية.',
    facts: () => [[`${n('≈ 26 × 21')} م`, 'ملعب اللياقة (من صور الأقمار)'], [n(EQUIPMENT), 'قطعة رياضية']] },
  { id: 'padel', kicker: '06 · رياضة', title: 'ملاعب البادل', at: [-91.4, -83.3], size: 44, az: 20, el: 32,
    text: 'ملعبان باللون الأزرق بجدران خلفية زجاجية وجوانب شبكية وكشافات. مقاساتهما في المخطط مطابقة تمامًا للمقاس القياسي.',
    facts: () => [[M(`${fmt(padel.w)} × ${fmt(padel.l)}`), 'كل ملعب (مقاس من المخطط)'], [`${n('885.404')} م²`, 'مساحة الملاعب (من المخطط)']] },
  { id: 'kids', kicker: '07 · ألعاب', title: 'منطقة ألعاب الأطفال', at: [-40, -31], size: 40, az: 60, el: 28,
    text: 'أبراج وزحاليق بنفسجية تحت مظلات شدّ بيضاء. المظلات تتبع حدود الظل المتقطعة في المخطط.',
    facts: () => [[n(park.shadeSails.length), 'مظلات'], [M(HEIGHTS.sail), 'ارتفاع المظلات (تقديري)']] },
  { id: 'promenade', kicker: '08 · الوصول', title: 'الممشى الغربي والمواقف', at: [-62, 0], size: 100, az: -60, el: 36,
    text: 'المواقف المرصوفة على امتداد الطريق المنحني، والممشى المؤدي إلى الحديقة: جهة الوصول الرئيسية لزوار الفعاليات.',
    facts: () => [[n('01 – 95'), 'أرقام المواقف (من المخطط)'], [n(park.stoppers.length), 'مصدّ عجلات']] },
  ...(park.mosque ? [{ id: 'mosque', kicker: '09 · مبنى', title: 'المسجد', at: [park.mosque.reduce((t, p) => t + p[0], 0) / park.mosque.length, park.mosque.reduce((t, p) => t + p[1], 0) / park.mosque.length], size: 80, az: 45, el: 16,
    text: 'المسجد بطابعه النجدي: جدران طينية اللون بشرفات مثلثة وفتحات تهوية، ومئذنة مربعة تتدرّج نحو الأعلى. المسقط مأخوذ من المخطط، والارتفاعات مقدّرة من الصور.',
    facts: () => [[M(HEIGHTS.mosque), 'ارتفاع قاعة الصلاة (من الصور)'], [M(HEIGHTS.minaret), 'ارتفاع المئذنة (من الصور)']] }] : []),
  { id: 'accuracy', kicker: 'ما مدى الدقة؟', title: 'مقاس حقيقي، لا تخمين', at: [-91.4, -83.3], size: 60, az: 0, el: 89,
    text: `المقياس والمواقع مأخوذة من شبكة الرفع المساحي في المخطط نفسه (كل ${M(30)}): ${n('3.2012')} نقطة لكل متر على المحورين، والشمال إلى الأعلى. في وضع الاستكشاف يعرض المؤشر الإحداثيات المساحية (E / N) ويمكنك قياس أي مسافة. الارتفاعات غير موجودة في المخطط ثنائي الأبعاد، لذلك هذه قيم تقديرية:`,
    facts: () => [], heights: true },
  { id: 'explore', kicker: 'دورك الآن', title: 'استكشف الحديقة', at: [5, -42], size: 200, az: 25, el: 45,
    text: 'تنقّل في أي مكان، وانزل إلى مستوى النظر، وقِس المسافات لتحديد مواقع المسرح والخيام والأكشاك، وبدّل بين النهار والليل، واضبط الشمس على أي ساعة وشهر، وأظهر الطبقات أو أخفها.',
    facts: () => [], cta: true },
];

/* ---------- the two events of the NHC deck (event/(روح الفرسان - شتاء الفرسان ).pdf), from assets/park/events.json ---------- */
const EVJ = await fetch('assets/park/events.json', { cache: 'no-cache' }).then((r) => r.json()).catch(() => ({ events: [] }));
const EVENTS = EVJ.events;
// the walkable map for the moving crowd (tools/events.py): one byte per 0.5 m cell, 0 = cannot walk
const walkMap = EVJ.walk ? new Promise((res) => {
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, img.width, img.height).data, cost = new Uint8Array(img.width * img.height);
    for (let k = 0; k < cost.length; k++) cost[k] = d[k * 4];
    // the walking map was made before the kids' fence moved: close the new fence line (the gate stays open)
    const px = EVJ.walk.pxPerMetre, fenceIt = EVENTS[0]?.items.find((i) => i.t === 'fence');
    if (fenceIt) fenceIt.pts.forEach((a, k) => {
      const b = fenceIt.pts[(k + 1) % fenceIt.pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), [gx, gz, gw] = fenceIt.gap;
      for (let t = 0; t <= L; t += 0.25) {
        const x = a[0] + (b[0] - a[0]) * t / L, z = a[1] + (b[1] - a[1]) * t / L;
        if (Math.hypot(x - gx, z - gz) < gw / 2) continue;
        const i = Math.floor((x - park.region.x0) * px), j = Math.floor((z - park.region.z0) * px);
        if (i >= 0 && j >= 0 && i < c.width && j < c.height) cost[j * c.width + i] = 0;
      }
    });
    res({ w: img.width, h: img.height, px: EVJ.walk.pxPerMetre, x0: park.region.x0, z0: park.region.z0, cost });
  };
  img.onerror = () => res(null);
  img.src = `assets/park/${EVJ.walk.file}`;
}) : Promise.resolve(null);
// what each zone is, in the deck's words and numbers
const ZONE_TEXT = {
  ruh: {
    entrance: ['بوابة الدخول: بوابة بعرض 6 م وارتفاع 3 م بين جداريتين بارتفاع 3 م — على الممشى الغربي في الفتحة بين قسمي المواقف، ويمتد الجداران نحو 12 م أمام البوابة فوق الرصيف حتى حافة الشارع، فيشكّلان حاجزًا يقسم المواقف قسمين (الصفحات 7 – 10).', [[M('6 × 3'), 'البوابة']]],
    vip: ['بوابة كبار الزوار VIP على الممر المحاذي لمركز المبيعات، من المواقف إلى الحديقة: ليست بوابة واحدة، بل تكوين من الأشكال — 5 أقواس هندسية متتابعة بالأسود وحواف ذهبية مضيئة، وشرائح مائلة على الجانبين، وتاج فوق المدخل، وسجادة حمراء. تصميم مقترح قابل للتعديل.', [[n('5'), 'أقواس'], ['VIP', 'كبار الزوار']]],
    foodtrucks: ['ساحة الفود ترك: القسم الشمالي من مواقف الممشى الغربي (جهة مضمار الجري) مخصص لعربات الطعام، كل عربة في المواقف ونافذة البيع على الممشى، وأمامها طاولات بمظلات وحبال إضاءة.', null],
    parking: ['مواقف كبار الزوار VIP: القسم الجنوبي من مواقف الممشى الغربي (جهة مركز المبيعات) مخصص لكبار الزوار فقط. يدخلونه من المسار الأحمر شمال الجزيرة المزروعة، ويخرجون من الفتحة التي في طرفها الجنوبي الغربي. الزوار العاديون يوقفون في مواقف المسجد.', [['VIP', 'مواقف مخصصة']]],
    kids: ['منطقة الأطفال: قسمان داخل سياج مطبوع واحد ببوابة «منطقة الأطفال» على ممشى السوق، هما ألعاب الحديقة القائمة تحت المظلة، والمسطح الأخضر المجاور. على المسطح الأخضر: «قوة السرعة» و«قوة الدقة»، وورش للأطفال على طاولات مستديرة بمقاعد صغيرة. للأعمار 4 – 11 سنة. ومنظمون عند البوابة وعلى طاولات الورش وعند الألعاب وبجانب ألعاب الحديقة.', [[`${n('≈ 920')} م²`, 'المنطقة'], [n('5'), 'طاولات ورش'], [M('3 × 2'), 'جدار الدقة'], [n('4 – 11'), 'سنة']]],
    market: ['صف من الأكشاك مقاس 2 × 2 × 2.5 م على طول الممشى المؤدي إلى مركز المبيعات: منتجات محلية، أزياء، حرف يدوية، أطعمة ومشروبات، ومساحات للرعاة (الصفحة 16). وفي كل كشك بائع بمريلة يقف خلف طاولته، يستقبل الزبون ويناوله، وينادي المارة إذا خلا الكشك.', null],
    padel: ['بطولة البادل على الملعبين بهوية روح الفرسان: أكثر من 190 لاعبًا من الرجال على 9 أيام، مع أعلام ومدرج صغير للجمهور. بوابة ترحيبية «بطولة البادل»، ومكتب التسجيل عند البوابة في بداية الممر بين الملعبين. الممر مغلق من طرفه البعيد بجدار بهوية الفعالية، فالدخول والخروج من البوابة نفسها، وأمام الجدار طاولة التحكيم بحكمين جالسين ولوحة نتيجة متجهة لكل ملعب، وحكم على كرسي عالٍ عند شبكة كل ملعب. لكل فريق لون، بقمصان تدريب مرقمة.', [[n('190+'), 'لاعبًا'], [n('2'), 'ملعبان'], [n('9'), 'أيام']]],
    football: ['بطولة كرة القدم الخماسية على الملعب الخماسي: 48 فريقًا على 9 أيام، ويوم التتويج في اليوم التاسع. بوابة ترحيبية «بطولة كرة القدم»، وطاولة واحدة للتسجيل والتحكيم بجانب خط التماس عند منتصف الملعب، بحكمين جالسين ولوحة النتيجة، وحكم ساحة يتابع اللعب. لكل فريق خمسة لاعبين بلون واحد وقمصان تدريب مرقمة.', [[n('48'), 'فريقًا'], [n('5×5'), 'كرة قدم خماسية'], [n('1'), 'طاولة تسجيل وتحكيم']]],
    baloot: ['بطولة البلوت: 4 طاولات خفيفة على المسطح الأخضر شمال مركز المبيعات، في صفين بينهما ممر، بكراسٍ خفيفة بقواعد مسطحة تحمي العشب. منظم يستقبل عند القوس، وآخر يتابع الطاولات. يحيط بالمسطح حاجز، والدخول والخروج من القوس نفسه. 31 مباراة على 9 أيام.', [[n('4'), 'طاولات'], [n('16'), 'لاعبًا'], [n('31'), 'مباراة']]],
    jackaroo: ['بطولة الجاكارو للسيدات: 4 طاولات خفيفة بلوحة الجاكارو على المسطح الأخضر المجاور للبلوت، في صفين بينهما ممر. اللاعبات والمنظمتان من السيدات: واحدة تستقبل عند القوس، وأخرى تتابع الطاولات. يحيط بالمسطح حاجز، والدخول والخروج من القوس نفسه. كراسٍ خفيفة بقواعد مسطحة تحمي العشب. عدد الطاولات مقترح، فملف الفعالية لا يذكر الجاكارو.', [[n('4'), 'طاولات'], [n('16'), 'لاعبة']]],
    stage: ['المسرح الروماني: مسرح بعرض 14 م وعمق 4 م وشاشة بارتفاع 4 م، مواجه لمدرج الجلوس. برنامج يومي من 5 مساءً حتى منتصف الليل، و9 ليالٍ عالمية للعروض الثقافية. وأمام المسرح سجادات الجلوس، وعلى جانبي الساحة 4 عربات للمشروبات والمأكولات ببائعيها، وبائعان متجولان بالصواني. لا يجلس أحد خلف المسرح ولا بمحاذاته.', [[M('14 × 4'), 'المسرح'], [M('4'), 'ارتفاع الشاشة'], [n('9'), 'ليالٍ عالمية']]],
    camp: ['الجلسة العربية على المسطح المرتفع بجانب ملعب اللياقة: نار في الوسط و4 مجالس بسجاد السدو والمراكي حولها، وبيت شعر في الخلف وخيمتان، وركن للقهوة العربية وقهوجي يدور بالدلة، وفوانيس وحبال أنوار تحيط بالمكان. مكان هادئ لا يمر فيه المشاة. تصميم مقترح قابل للتعديل.', [[n('4'), 'مجالس'], [n('1'), 'بيت شعر']]],
    fitness: ['ملعب اللياقة أثناء الفعالية: حاجز يحيط به، ومدخل واحد تحت قوس «ملعب اللياقة والألعاب»، ومنظمان عند المدخل، ومنظم يراقب أجهزة التعلق وآخر عند سلال السلة، ومنظمان عند طاولات التنس والفريرة.', [[n('6'), 'منظمين'], [n('6'), 'طاولات لعب']]],
  },
  winter: {
    entrance: ['بوابة الدخول بنفس الهياكل المعاد استخدامها من روح الفرسان بكسوة شتوية، ويمتد حاجزها أمامها حتى حافة الشارع، والدخول مجاني لجميع الزوار (الصفحتان 48، 53).', [[M('6 × 3'), 'البوابة']]],
    vip: ['بوابة كبار الزوار VIP على الممر المحاذي لمركز المبيعات: 5 أقواس هندسية متتابعة بالأسود وحواف ذهبية مضيئة، وشرائح مائلة، وتاج فوق المدخل، وسجادة حمراء. تصميم مقترح قابل للتعديل.', [[n('5'), 'أقواس'], ['VIP', 'كبار الزوار']]],
    kids: ['منطقة الأطفال الشتوية داخل نفس السياج حول القسمين، وعلى المسطح الأخضر: ورش الرسم والتلوين و«إبداعات صغيرة»، بطاولات أنشطة وخيام خشبية صغيرة (الصفحة 58). ومنظمون عند البوابة وعلى طاولات الورش وعند الألعاب وبجانب ألعاب الحديقة.', [[`${n('≈ 920')} م²`, 'المنطقة']]],
    market: ['أكشاك 2 × 2 × 2.5 م بكسوة شتوية: المأكولات العالمية، وأكواخ خشبية بأسقف مكسوة بالثلج للمشروبات الساخنة، وبوتيكات، وحبال إضاءة فوق الممشى، وركن تصوير مع رجل الثلج (الصفحات 60، 61، 67). وفي كل كشك بائع بمريلة يقف خلف طاولته، يستقبل الزبون ويناوله، وينادي المارة إذا خلا الكشك.', null],
    stage: ['المسرح بكسوة شتوية، وأمامه جلسات مجالس على المسطح: سجاد وطاولات منخفضة ومساند وفوانيس ومدافئ، مع عازف عود وفرقة سامري ودوسري وحائلي (الصفحات 59، 68، 69). وتُقام عروض السينما فعاليةً على المسرح نفسه. وعلى جانبي الساحة 4 عربات للمشروبات والمأكولات ببائعيها، وبائعان متجولان بالصواني. لا يجلس أحد خلف المسرح ولا بمحاذاته.', [[M('14 × 4'), 'المسرح']]],
    camp: ['الجلسة العربية على المسطح المرتفع بجانب ملعب اللياقة: نار في الوسط و4 مجالس بسجاد السدو والمراكي حولها، وبيت شعر في الخلف وخيمتان، وركن للقهوة العربية وقهوجي يدور بالدلة، وفوانيس وحبال أنوار تحيط بالمكان. مكان هادئ لا يمر فيه المشاة. تصميم مقترح قابل للتعديل.', [[n('4'), 'مجالس'], [n('1'), 'بيت شعر']]],
    fitness: ['ملعب اللياقة أثناء الفعالية: حاجز يحيط به، ومدخل واحد تحت قوس «ملعب اللياقة والألعاب»، ومنظمان عند المدخل، ومنظم يراقب أجهزة التعلق وآخر عند سلال السلة، ومنظمان عند طاولات التنس والفريرة.', [[n('6'), 'منظمين'], [n('6'), 'طاولات لعب']]],
    tents: ['خيام الجلسات العائلية: خمس خيام صغيرة بأعمدة خيزران وقماش أبيض مربوط عند المدخل، في كل خيمة سجادة وكنبة منخفضة بمخدات وطاولة نحاسية ومقاعد راتان وفانوس معلّق، على المسطح الأخضر الشرقي وأبوابها إلى وسطه، وفي الوسط سجادة بأربعة مقاعد راتان، وحول المسطح أعمدة إنارة وحبال أنوار (الصفحة 70).', [[n('5'), 'خيام']]],
    games: ['الألعاب الحركية كلها في ملعب اللياقة الأزرق بجانب الجلسة العربية: جولف مصغّر، وطاولتا هوكي هوائي، ولوح سهام، وسلال كرة السلة الثلاث في الملعب، مع تنس الطاولة والفريرة. والدخول من بوابة الملعب الوحيدة، ومعهم منظمون (الصفحة 62).', [[n('2'), 'هوكي هوائي'], [n('3'), 'سلال كرة السلة']]],
    football: ['الملعب الخماسي لكرة القدم: مباريات ودية بين فريقين بقمصان تدريب مرقمة، مع حكم ساحة وحكمَي راية.', [[n('6×6'), 'كرة قدم'], [M('16.5 × 29.6'), 'الملعب']]],
    foodtrucks: ['ساحة الفود ترك الشتوية في القسم الشمالي من مواقف الممشى الغربي: شوكولاتة ساخنة وشاي كرك وشوربات وكريب، بطاولات ومظلات وحبال إضاءة.', null],
    parking: ['مواقف كبار الزوار VIP في القسم الجنوبي من مواقف الممشى الغربي. دخولها من المسار الأحمر، وخروجها من الفتحة التي في طرف الجزيرة المزروعة. الزوار العاديون يوقفون في مواقف المسجد.', [['VIP', 'مواقف مخصصة']]],
    workshops: ['ورش العمل على المسطحين الأخضرين البيضاويين، تحت برجولة خشبية في كل منهما: «ورشة حياكة الآيس كاب» و«ورشة صناعة الأساور»، وحول كل مسطح أعمدة إنارة وحبال أنوار (الصفحة 63).', [[M('6 × 4'), 'البرجولة']]],
  },
};
const EVENT_INTRO = {
  ruh: { text: 'تجربة مجتمعية شبابية تنبض بالحماس والمنافسة، تجمع سكان وزوار وجهة الفرسان عبر البطولات الرياضية وتحديات المشاهير والجمهور. سبع مناطق، كلٌّ في موقعها من مخطط الفعالية (الصفحة 40).', facts: (e) => [[n(e.zones.length), 'مناطق'], [n(e.items.filter((i) => i.t === 'kiosk').length), 'كشكًا'], [n('3'), 'بطولات'], [n(e.people.length), 'زائرًا في النموذج']] },
  winter: { text: 'تجربة شتوية تنبض بالدفء والمرح لإحياء المساحات المجتمعية في وجهات NHC. أُعيد استخدام البوابة والمسرح والأكشاك من روح الفرسان بكسوة جديدة، لخفض التكلفة والهدر (الصفحة 48).', facts: (e) => [[n(e.dates), 'المدة'], [n('75,000'), 'زائر'], [n(e.items.filter((i) => i.t === 'kiosk').length), 'كشكًا'], [n(e.zones.length), 'مناطق']] },
};
const EVENT_STOPS = {};
// eye-level view along the sponsor booths: stand on the walk before the first ones and look down the row
function boothView(e) {
  const row = e.items.filter((i) => i.t === 'kiosk'), a = row[3], b = row[6];
  const rot = -a.a + (a.face < 0 ? Math.PI : 0), ux = Math.cos(a.a), uz = Math.sin(a.a);
  return [[a.x + Math.sin(rot) * 5.6 - ux * 2.6, a.z + Math.cos(rot) * 5.6 - uz * 2.6], [b.x, b.z]];
}
// one line per place, as on a presentation slide (the full description stays under «التفاصيل»)
const LEAD = {
  entrance: 'من هنا يدخل الزوار: بوابة بعرض 6 م، وجداران يقسمان المواقف قسمين.',
  vip: 'كبار الزوار يدخلون من ممر خاص: أقواس سوداء بحواف ذهبية وسجادة حمراء حتى الحديقة.',
  foodtrucks: 'خمس عربات طعام على الممشى، وأمامها طاولات بمظلات تحت حبال الإضاءة.',
  parking: 'مواقف كبار الزوار بجانب المدخل، أما الزوار فيوقفون في مواقف المسجد.',
  kids: { ruh: 'الأطفال بين ورش الرسم وتحدّيَي السرعة والدقة وألعاب الحديقة، والمنظمون معهم في كل ركن.', winter: 'ورش الرسم والتلوين على المسطح، وخيام صغيرة، وألعاب الحديقة تحت المظلة.' },
  market: 'أكشاك على الممشى، في كل كشك بائع يستقبل الزوار ويقدّم منتجه.',
  padel: 'مباريات البادل على الملعبين، والحكام على كراسيهم، والتسجيل عند البوابة وطاولة التحكيم في نهاية الممر المغلق.',
  football: { ruh: 'دوري خماسي: فريقان من خمسة لاعبين بقمصان مرقمة، وحكم ساحة، وطاولة واحدة للتسجيل والتحكيم.', winter: 'مباريات ودية خماسية: فريقان من خمسة لاعبين بقمصان مرقمة، وحكم ساحة.' },
  baloot: 'بطولة البلوت على المسطح: 4 طاولات، ومكتب يسجّل الفرق عند البوابة.',
  jackaroo: 'بطولة الجاكارو للسيدات: 4 طاولات، ومكتب تسجيل تديره منظمتان.',
  stage: { ruh: 'العرض على المسرح، والجمهور على المدرج، وعربات القهوة والفشار على الجانبين.', winter: 'عرض شتوي على المسرح، وجلسات سجاد أمامه، والجمهور على المدرج.' },
  fitness: 'ملعب اللياقة مفتوح للزوار: تنس طاولة وفريرة وسلال، ومنظمون عند المدخل.',
  camp: 'جلسة عربية هادئة: نار في طاولة حجرية، ومجالس سدو، وقهوة تدور على الضيوف.',
  games: 'الألعاب الحركية في ملعب اللياقة بجانب الجلسة العربية: جولف مصغّر، وهوكي هوائي، ولوح سهام، وسلال كرة السلة، مع تنس الطاولة والفريرة.',
  workshops: 'ورشتان على المسطحين البيضاويين: حياكة الآيس كاب، وصناعة الأساور.',
  tents: 'خمس خيام خيزران للعائلات على المسطح الشرقي، بسجاد وكنبة ومقاعد راتان وفانوس.',
};
// what is happening where: short tags pinned to the scene, shown one after another when the slide opens ([x, z, text])
const NOTES = {
  entrance: [[-63.5, -6, 'البوابة · 6 × 3 م'], [-70, 2, 'الحاجز يقسم المواقف']],
  vip: [[-36, 3, 'أقواس VIP'], [-30, -3, 'السجادة الحمراء'], [-40, 5, 'منظمان يستقبلان']],
  foodtrucks: [[-69.9, -27.6, 'عربة طعام'], [-74.3, -35.5, 'نافذة البيع على الممشى'], [-67, -33, 'طاولات بمظلات']],
  parking: [[-50, 12, 'مواقف VIP'], [-40, 18, 'المسار الأحمر للدخول']],
  kids: { ruh: [[-50.7, -50.3, 'ورش رسم للأطفال'], [-57, -52.3, 'تحدي السرعة'], [-53.5, -43.3, 'تحدي الدقة'], [-54.3, -55.2, 'المدخل ومنظمتان']],
          winter: [[-50.7, -50.3, 'طاولات ورش الأطفال'], [-42.6, -47.6, 'خيمة صغيرة'], [-54.3, -55.2, 'المدخل ومنظمتان']] },
  market: [[-37.4, -50.5, 'بائع داخل كل كشك'], [-31.4, -45.5, 'طابور أمام الكشك'], [-25.6, -40.5, 'منتجات محلية']],
  padel: [[-82.9, -84, 'مباراة جارية'], [-92.35, -91.33, 'طاولة التحكيم'], [-89, -84, 'حكم على الكرسي'], [-91.3, -72.4, 'بوابة البطولة']],
  football: { ruh: [[9.9, -77, 'مباراة خماسية'], [-0.39, -73.83, 'التسجيل والتحكيم']], winter: [[9.9, -77, 'مباراة ودية خماسية']] },
  baloot: [[-11.6, -47.4, '4 طاولات بلوت'], [-21.7, -45.8, 'تسجيل الفرق'], [-17.7, -47.3, 'المدخل والمخرج']],
  jackaroo: [[-23.3, -55.3, 'لاعبات الجاكارو'], [-13.1, -56.8, 'مكتب التسجيل'], [-18.1, -55.5, 'المدخل والمخرج']],
  stage: { ruh: [[71.5, -72.6, 'العرض'], [52, -58, 'الجمهور على المدرج'], [62.5, -65, 'جلسات السجاد'], [56, -76, 'عربات القهوة والفشار']],
           winter: [[71.5, -72.6, 'العرض'], [62.5, -65, 'جلسات المجالس'], [52, -58, 'الجمهور على المدرج'], [56, -76, 'عربات المشروبات الساخنة']] },
  fitness: [[-30, -89, 'تنس طاولة وفريرة'], [-15.3, -85.7, 'سلال بثلاثة ارتفاعات'], [-26, -77.9, 'المدخل الوحيد'], [-36, -95.4, 'مشرف سلامة']],
  camp: [[-54.6, -85.6, 'النار في طاولة حجرية'], [-54.6, -92.5, 'بيت الشعر'], [-50.6, -88.7, 'ركن القهوة'], [-62, -86, 'مجلس سدو']],
  games: [[-31, -79.6, 'جولف مصغّر'], [-20.6, -79.7, 'هوكي هوائي'], [-18.6, -97, 'لوح السهام'], [-15.3, -85.7, 'سلال كرة السلة'], [-29.8, -89, 'تنس طاولة وفريرة'], [-26, -77.9, 'المدخل']],
  workshops: [[-23.25, -55.25, 'حياكة الآيس كاب'], [-11.75, -47.25, 'صناعة الأساور']],
  tents: [[51, -32.5, 'خيمة عائلية'], [59, -22.5, 'خيمة عائلية'], [51.5, -28, 'سجادة ومقاعد راتان']],
};
const pickFor = (v, id) => (v && !Array.isArray(v) && typeof v === 'object' ? v[id] : v);
for (const e of EVENTS) {
  const T = ZONE_TEXT[e.id] || {};
  const azTo = (from, to) => Math.atan2(to[0] - from[0], to[1] - from[1]) * 180 / Math.PI;
  const stops = [{ id: `${e.id}-overview`, ev: true, noTag: true, kicker: `فعالية · ${e.dates}`, title: e.name, h1: true, at: [-12, -52], size: 175, az: 196, el: 50, far: [125, 27], text: EVENT_INTRO[e.id].text, facts: () => EVENT_INTRO[e.id].facts(e), hint: true }];
  for (const z of e.zones) {
    const [text, facts] = T[z.id] || ['', null];
    // the sponsor booths are seen from the walk, facing their fronts, as in the client's reference
    const view = z.id === 'stage' ? { az: azTo(z.stage, z.faceTo) + 20, el: 22 } : z.id === 'market' ? { eye: boothView(e), az: 150, el: 40 } : z.id === 'kids' ? { at: [-49.5, -46.5], size: 34, az: -42, el: 50 } : z.id === 'workshops' ? { at: [-17.5, -51.2], size: 38, az: -40, el: 30, dEl: 28 } : z.id === 'games' ? { at: [-26.5, -88], size: 34, az: 20, el: 42 } : z.id === 'entrance' ? { az: azTo(z.centre, [0, -20]) + 180, el: 28 } : z.id === 'vip' ? { az: -57, el: 24 } : z.id === 'baloot' ? { az: -28, el: 56 } : z.id === 'camp' ? { az: -8, el: 30 } : z.id === 'fitness' ? { az: 20, el: 40 } : z.id === 'jackaroo' ? { az: 78, el: 36 } : z.id === 'foodtrucks' ? { az: azTo(z.centre, [0, -20]) - 25, el: 30 } : { auto: true, el: 40 };
    stops.push({ zone: z.id, lead: pickFor(LEAD[z.id], e.id), notes: pickFor(NOTES[z.id], e.id), id: `${e.id}-${z.id}`, ev: true, kicker: `${z.n ? z.n + ' · ' : ''}${e.name}`, title: z.name, at: z.centre, size: z.size, ...view, text,
      facts: () => facts || (z.id === 'market' ? [[n(z.kiosks), 'كشكًا'], [M('2 × 2 × 2.5'), 'الكشك'], [M(fmt(z.width, 1)), 'عرض الممشى']] : z.id === 'foodtrucks' ? [[n(z.trucks), 'عربة طعام'], [M('6.4 × 2.4'), 'العربة']] : z.id === 'parking' ? [[n(e.items.filter((i) => i.t === 'car').length), 'سيارة في النموذج']] : []) });
  }
  // arrival, the VIP fork and the car parks (client, 2026-11-29): not the point of the show, so one short slide at the end
  const access = { id: `${e.id}-arrival`, ev: true, route: true, far: [120, 28], kicker: `معلومة جانبية · ${e.name}`, title: 'الوصول والمواقف', at: [8, 30], size: 150, az: 8, el: 50,
    lead: 'كبار الزوار من المسار الأحمر عبر قوس VIP إلى مواقفهم بجانب المدخل، والزوار من المسار الأبيض إلى مواقف المسجد.',
    notes: [[-50, 12, 'مواقف VIP'], [54.5, 3, 'التفرع وقوس VIP'], [21.1, 40.6, 'مخرج VIP']],
    text: '<b style="color:#ff5a5a">المسار الأحمر · كبار الزوار VIP فقط</b>: من الطريق السريع من الشمال الشرقي، ثم يمين التفرع من تحت قوس VIP إلى مواقفهم على الممشى الغربي، والخروج من الفتحة في طرف الجزيرة المزروعة.<br><b style="color:#dfe8ff">المسار الأبيض · الزوار</b>: يسار التفرع جنوب الجزيرة، ويستمرون على الطريق حتى الانعطاف يمينًا إلى مواقف المسجد. والقادم من الشمال يصل إليها من الطريق المجاور للمسجد.<br>على التفرع: لوحة اختيار المسار قبله، ولوحتا «مخرج VIP» و«ممنوع الدخول» عند الفتحة، وأعلام على طول الجزيرة، و4 منظمين للسير.<br>عند التفرع: قوس «مدخل كبار الزوار VIP» بحاجز مرفوع وقارئ تصاريح ومنظمَين، ومنظم يوجّه الزوار إلى المسار الأيسر. وعند طرف الجزيرة مخرج VIP: لوحة للخارجين، ولوحة «ممنوع الدخول» تواجه الزوار، وأقماع ومنظم.',
    facts: () => [[n('2'), 'مساران'], [n('4'), 'منظمو سير'], [n(e.items.filter((i) => i.t === 'car').length), 'سيارة في مواقف VIP']] };
  // the organizing team (deck p. 41), shown at the reception; winter has no tournaments, so those posts go to its own areas
  stops.push({ id: `${e.id}-team`, ev: true, lead: 'منظمون بزي أخضر في كل منطقة: يستقبلون الزوار ويرشدونهم ويتابعون الأنشطة، ومشرف سلامة بسترة حمراء.', kicker: `فريق التنظيم · ${e.name}`, title: e.id === 'ruh' ? '57 منظمًا ومنظمة' : '49 منظمًا ومنظمة', at: [-39, 1], size: 15, az: -57, el: 20,
    text: 'التوزيع: المدخل والاستقبال 4، منطقة الأطفال 3، السوق والرعاة 3، ' + (e.id === 'ruh' ? 'البادل 3، كرة القدم 3، البلوت 2، ' : 'خيام العائلات 2، الألعاب الحركية 4، ورش العمل 2، ') + 'المسرح 5، المسارات والحشود 4 (منهم 2 عند بوابة كبار الزوار)، ومشرف سلامة بسترة حمراء، ومشرفان عام وميداني. ويُضاف 4 منظمين للسير عند تفرع VIP، ومنظمان عند طاولات ملعب اللياقة، و4 عند حاجزه وأجهزته، ومنظمة تستقبل في الجلسة العربية، ويزيد منظمو منطقة الأطفال بمن يقفون داخلها، ويستوقف المنظمون بعض الزوار للترحيب بهم وإرشادهم.' + (e.id === 'ruh' ? ' ويُضاف 4 في مكتبي التسجيل للبادل وكرة القدم.' : '') + (e.id === 'ruh' ? ' وتُضاف منظمتان لبطولة الجاكارو للسيدات، فهي غير واردة في ملف الفعالية.' : '') + ' الزي: أخضر داكن وعلى الظهر «منظم ORGANIZER».' + (e.id === 'winter' ? ' توزيع الشتاء مقترح، فملف الفعالية يحدد توزيع روح الفرسان فقط.' : ' (الصفحة 41).'),
    facts: () => [[n(e.id === 'ruh' ? '57' : '49'), 'منظمًا ومنظمة'], [n('1'), 'مشرف سلامة'], [n('2'), 'مشرفان']] });
  stops.push({ id: `${e.id}-plan`, ev: true, noTag: true, noJump: true, kicker: 'الخطة', title: 'مقترح قابل للتعديل', at: [-12, -55], size: 150, az: 196, el: 30, far: [150, 28],
    text: 'المواقع من خرائط العرض، والمقاسات من رسوماته. كل عنصر وُضع آليًا على الأرض المناسبة وبعيدًا عن الأشجار والأعمدة والمقاعد والأحواض. للتعديل: غيّر المقاسات أو الأعداد في <code dir="ltr">tools/events.py</code> وأعد التشغيل. وفي وضع الاستكشاف يمكنك قياس أي مسافة.',
    facts: () => [], cta: true });
  // the zones in the order of a walk through the event, west to east, so each flight is short and goes on from the last
  const ROUTE = ['vip', 'entrance', 'foodtrucks', 'kids', 'market', 'jackaroo', 'baloot', 'workshops', 'fitness', 'games', 'camp', 'padel', 'football', 'stage', 'tents'];
  const zoneStops = stops.filter((s) => s.zone), rank = (s) => { const k = ROUTE.indexOf(s.zone); return k < 0 ? 99 : k; };
  zoneStops.sort((a, b) => rank(a) - rank(b));
  const first = stops.findIndex((s) => s.zone);
  for (let k = stops.length - 1; k >= 0; k--) if (stops[k].zone) stops.splice(k, 1);
  stops.splice(first, 0, ...zoneStops);
  zoneStops.forEach((s, k) => { if (s.auto) { const prev = k ? zoneStops[k - 1].at : [-62, 30]; s.az = azTo(s.at, prev); delete s.auto; } });
  // the order of the show: the places as a visitor meets them, then the side note (car parks and arrival), then the plan
  const take = (pred) => { const k = stops.findIndex(pred); return k < 0 ? null : stops.splice(k, 1)[0]; };
  take((s) => s.zone === 'parking');   // the car park is a line of «الوصول والمواقف», not a stop of its own
  const teamStop = take((s) => /-team$/.test(s.id)), planStop = take((s) => /-plan$/.test(s.id));
  stops.push(...[access, planStop].filter(Boolean));   // the organizers' slide is left out (client, 2026-11-29)
  // the drone's way through each place (client, 2026-11-29): in through the gates and along the walks, low and close.
  // Points are [x, z, height above the ground]; the camera looks ahead along the way unless `look` gives a point
  const byZone = (id) => stops.find((st) => st.zone === id);
  const unit = (x, z) => { const l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
  const go = (p, d, a, q, b, h) => [p[0] + d[0] * a + q[0] * b, p[1] + d[1] * a + q[1] * b, h];
  const deg = (v) => Math.atan2(v[0], v[1]) * 180 / Math.PI;
  // entrance: from the street, down the walled approach, through the gate and past the reception counter
  const gate = e.items.find((it) => it.t === 'gate'), entrance = byZone('entrance');
  if (gate && entrance) {
    const th = -gate.a - Math.PI / 2, G = [gate.x, gate.z];
    let d = [Math.sin(th), Math.cos(th)];
    if ((entrance.at[0] - G[0]) * d[0] + (entrance.at[1] - G[1]) * d[1] < 0) d = [-d[0], -d[1]];   // into the park
    const q = [-d[1], d[0]];
    entrance.flight = { focus: [G[0], G[1], 2.2], pass: [go(G, d, -26, q, 0, 3.6), go(G, d, -13, q, 0, 2.4), go(G, d, -3, q, 0, 2.2), go(G, d, 5, q, 0, 2.3), go(G, d, 12, q, 0, 3.4)],
      final: { pos: go(G, d, 15, q, -7, 10.5), target: go(G, d, 2, q, 0, 1.2) } };   // swings out to the side over the walk, looking back at the gate (an orbit, not a spin on the spot)
  }
  // VIP: in under the first portal and along the red carpet, through all five, then out over the end
  const vipWay = e.items.find((it) => it.t === 'vipEntrance'), vipStop = byZone('vip');
  if (vipWay && vipStop) {
    const P = vipWay.path, d = unit(P.at(-1)[0] - P[0][0], P.at(-1)[1] - P[0][1]), q = [-d[1], d[0]];
    // through the five portals on the carpet's centre line, then a crane up beyond the end, turning back on them
    // in under the first portal and settled between the first and the second, looking down the red carpet through the
    // rest (client, 2026-11-29: no turning back on itself; the portals frame the view)
    const inside = [P[0][0] + (P[1][0] - P[0][0]) * 0.53, P[0][1] + (P[1][1] - P[0][1]) * 0.53];
    vipStop.flight = { focus: [P[0][0], P[0][1], 2.4], ahead: 9, pass: [go(P[0], d, -13, q, 0, 6), go(P[0], d, -3.5, q, 0, 2.4), [P[0][0], P[0][1], 2.2]],
      final: { pos: [inside[0], inside[1], 2.3], target: [P[3][0], P[3][1], 1.5] } };
  }
  // food trucks: along the walk in front of their windows, looking at them
  const trucks = e.items.filter((it) => it.t === 'foodTruck'), ft = byZone('foodtrucks');
  if (trucks.length > 1 && ft) {
    const A = [trucks[0].x, trucks[0].z], B = [trucks.at(-1).x, trucks.at(-1).z], d = unit(B[0] - A[0], B[1] - A[1]);
    let q = [-d[1], d[0]]; if (q[0] < 0) q = [-q[0], -q[1]];   // the walk: the park's side of the trucks
    ft.flight = { focus: [trucks[0].x, trucks[0].z, 2], pass: [go(A, d, -14, q, 9, 5.4), go(A, d, -2, q, 7.4, 4.8), go(B, d, -10, q, 7.4, 4.8)], side: [-q[0] * 5, -q[1] * 5], ahead: 9,
      final: { pos: go(B, d, -4, q, 13, 6.5), target: go(B, d, -14, q, 1, 1.4) } };
  }
  // the children's area: in through its gate on the market walk
  const kidsFence = e.items.find((it) => it.t === 'fence' && it.gap), kz = byZone('kids');
  if (kidsFence && kz) {
    const A = kidsFence.gap.slice(0, 2), d = unit(kz.at[0] - A[0], kz.at[1] - A[1]), q = [-d[1], d[0]];
    kz.flight = { focus: [A[0], A[1], 1.6], pass: [go(A, d, -12, q, 0, 3.6), go(A, d, -4, q, 0, 2.3), go(A, d, 2, q, 0, 2.6)],
      final: { pos: go(A, d, 6, q, 0, 8), target: [kz.at[0], kz.at[1], 0.8] } };   // on in, and up over the workshop tables
  }
  // the market: low down the walk, just over the visitors' heads and under the trees, the booths alongside
  const mk = byZone('market'), mz = e.zones.find((z) => z.id === 'market');
  if (mk && mz?.axis) {
    const [A, B] = mz.axis, d = unit(B[0] - A[0], B[1] - A[1]), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    let q = [-d[1], d[0]]; const k0 = e.items.find((it) => it.t === 'kiosk');
    if (k0 && (k0.x - A[0]) * q[0] + (k0.z - A[1]) * q[1] < 0) q = [-q[0], -q[1]];   // q: towards the booths
    mk.flight = { focus: go(A, d, 8, q, 0, 1.6), pass: [go(A, d, -12, q, -1.6, 3.4), go(A, d, -1, q, -1.2, 2.2), go(A, d, L * 0.33, q, -1.2, 2.1), go(A, d, L * 0.66, q, -1.2, 2.1), go(A, d, L - 5, q, -1.2, 2.2)],
      side: [q[0] * 3, q[1] * 3], ahead: 8, final: { pos: go(A, d, L + 1, q, -1.4, 2.5), target: go(A, d, L - 14, q, 0.9, 1.4) } };
    delete mk.eye;
  }
  // padel: in under the tournament arch, down the aisle between the two courts, past the referees' and the registration desks
  const pz = byZone('padel'), parch = e.items.find((it) => it.t === 'zoneArch' && /البادل/.test(it.label));
  if (pz && parch) {
    const A = [parch.x, parch.z], d = unit(pz.at[0] - A[0], pz.at[1] - A[1]), q = [-d[1], d[0]];
    pz.flight = { focus: [A[0], A[1], 2.2], pass: [go(A, d, -15, q, 0, 3.8), go(A, d, -5, q, 0, 2.4), go(A, d, 3, q, 0, 2.6)],
      final: { pos: go(A, d, 7, q, 0, 7.5), target: go(A, d, 20, q, 0, 0.8) } };
    // close-up (client, 2026-11-29): up beside the umpire's chair, looking across the court at the rally
    const court = e.items.filter((it) => it.t === 'courtWrap' && it.w < 12).sort((a, b) => Math.hypot(a.x - A[0], a.z - A[1]) - Math.hypot(b.x - A[0], b.z - A[1]))[0];
    if (court) {
      const side = Math.sign(court.x - A[0]) || 1;
      pz.flight.final = { pos: [court.x - side * 10.5, court.z - 8.5, 8.6], target: [court.x + side * 0.5, court.z + 1.5, 0.3] };   // back over the aisle: the whole court at 30° down   // a corner view: the net, both pairs, the umpire
    }
  }
  // close-ups of the games (client, 2026-11-29): the drone comes down to a few metres from the play, at head height
  const closeTo = (stop, pos, target) => { if (stop) stop.flight = { ...(stop.flight || {}), final: { pos, target } }; };
  for (const tr of e.items.filter((it) => it.t === 'tournament')) {
    const baloot = tr.game === 'baloot', stop = byZone(baloot ? 'baloot' : 'jackaroo');
    const arch = e.items.find((it) => it.t === 'zoneArch' && (baloot ? /البلوت/ : /الجاكارو/).test(it.label));
    if (!stop || !arch) continue;
    // from the middle of the lawn between the tables (clear of the string lights round its edge), onto the table nearest the arch
    const T = tr.tables.reduce((b, t) => (Math.hypot(t[0] - arch.x, t[1] - arch.z) < Math.hypot(b[0] - arch.x, b[1] - arch.z) ? t : b));
    const mx = tr.tables.reduce((a, t) => a + t[0], 0) / tr.tables.length, mz = tr.tables.reduce((a, t) => a + t[1], 0) / tr.tables.length;
    const dd = unit(mx - T[0], mz - T[1]);
    closeTo(stop, [mx + dd[0] * 0.8, mz + dd[1] * 0.8, 2.3], [T[0], T[1], 0.7]);
  }
  // table tennis on the fitness court (the table at PINGPONG[0] in fitness-court.js), from the side, the other games behind
  if (e.items.some((it) => it.t === 'courtGames')) for (const id of ['fitness', 'games']) closeTo(byZone(id), [-29.6, -95.0, 3.3], [-33.1, -91.2, 0.6]);   // from the south-east corner, clear of the climbing frame
  // the Arabic camp: from beside the fire pit, onto a sadu majlis with its guests and coffee
  const campIt = e.items.find((it) => it.t === 'camp');
  if (campIt) { const F = [campIt.x, campIt.z + 0.8], Mj = [campIt.x - 7.1, campIt.z - 0.3], dd = unit(Mj[0] - F[0], Mj[1] - F[1]);
    closeTo(byZone('camp'), [F[0] + dd[0] * 1.4 - dd[1] * 1.4, F[1] + dd[1] * 1.4 + dd[0] * 1.4, 3.1], [Mj[0], Mj[1], 0.5]); }
  // football: along the touchline just over the fence, the camera on the game
  const fz = byZone('football'), pitch = e.items.find((it) => it.t === 'courtWrap' && it.w > 12);
  if (fz && pitch) {
    const C = [pitch.x, pitch.z], th = -pitch.a; let across = [Math.cos(th), -Math.sin(th)];
    const ref = e.items.find((it) => it.t === 'refTable' && /القدم/.test(it.sport)) || { x: C[0] - 10, z: C[1] };
    if ((ref.x - C[0]) * across[0] + (ref.z - C[1]) * across[1] > 0) across = [-across[0], -across[1]];   // across: away from the officials' side
    const along = [-across[1], across[0]], side = [-across[0], -across[1]];
    fz.flight = { pass: [go(C, along, 20, side, 14, 8), go(C, along, 9, side, 11, 6.8), go(C, along, -9, side, 11, 6.8)], look: [C[0], C[1], 0.4],
      final: { pos: go(C, along, -4, side, 15, 12), target: [C[0], C[1], 0.4] } };
  }
  // the theatre: in over the audience towards the stage
  const sz = e.zones.find((z) => z.id === 'stage'), stg = byZone('stage');
  if (sz?.stage && stg) {
    const S = sz.stage, d = unit(sz.faceTo[0] - S[0], sz.faceTo[1] - S[1]), q = [-d[1], d[0]];
    stg.flight = { pass: [go(S, d, 44, q, -6, 11), go(S, d, 34, q, -2, 8.5)], look: [S[0], S[1], 2.4],
      final: { pos: go(S, d, 26, q, 4, 7.2), target: go(S, d, 3, q, 0, 1.6) } };
  }
  EVENT_STOPS[e.id] = stops;
}
let STOPS = PARK_STOPS;
let scRect = null; const sc = () => scRect;

/* ---------- build the tour cards ---------- */
// the first sentence of a description, when a place has no line of its own
const leadOf = (s) => s.lead || (() => {
  const t = (s.text || '').replace(/<[^>]+>/g, ''), m = t.match(/^[^.؛]{20,170}[.؛]/);
  if (m) return m[0];
  if (t.length <= 170) return t;
  const cut = t.slice(0, 170), at = Math.max(cut.lastIndexOf('،'), cut.lastIndexOf(':'));
  return (at > 60 ? cut.slice(0, at) : cut.slice(0, cut.lastIndexOf(' '))) + '…';
})();
const tour = $('[data-tour]');
function renderCards() {
  tour.innerHTML = '';
  STOPS.forEach((s, i) => {
    const sec = document.createElement('section');
    sec.className = 'stop'; sec.id = s.id; sec.dataset.i = i;
    const facts = s.facts().slice(0, 3).map(([b, t], k, all) => `<li class="${all.length % 2 && k === all.length - 1 ? 'wide' : ''}"><b>${b}</b><span>${t}</span></li>`).join('');
    const heights = s.heights ? `<table class="heights">${[
      ['البردورات', HEIGHTS.curb], ['مركز المبيعات (من الصور)', HEIGHTS.salesCenter], ['الفلل', HEIGHTS.villa], ['المسجد / المئذنة', `${HEIGHTS.mosque} / ${HEIGHTS.minaret}`], ['أعمدة إنارة الحديقة', HEIGHTS.pole],
      ['الكشافات', HEIGHTS.flood], ['الإنارة الأرضية', HEIGHTS.bollard], ['الجلسات الحجرية / المقاعد', `${HEIGHTS.seatWall} / ${HEIGHTS.bench}`], ['سياج الملعب', HEIGHTS.fence],
      ['مظلات الظل', HEIGHTS.sail], ['الأشجار', '≈ 3.5 – 6'], ['الأشخاص (للمقارنة)', HEIGHTS.person]].map(([a, b]) => `<tr><td>${a}</td><td>${M(b)}</td></tr>`).join('')}</table>
      <p>يمكن تعديل أيّ منها في <code dir="ltr">assets/js/scene.js</code> (HEIGHTS) عند توفر المناسيب الحقيقية.</p>` : '';
    sec.innerHTML = `<article class="card">
        <div class="card__head">
          <div><p class="card__kicker"><span>${s.kicker}</span><span class="card__count" dir="ltr">${String(i + 1).padStart(2, '0')}/${STOPS.length}</span></p>
          ${s.h1 ? `<h1>${s.title}</h1>` : `<h2>${s.title}</h2>`}</div>
          <button type="button" class="card__toggle" data-card-toggle aria-expanded="false">التفاصيل</button>
        </div>
        <div class="card__body">
        <p class="lead">${leadOf(s)}</p>
        ${facts ? `<ul class="facts">${facts}</ul>` : ''}
        <div class="card__more">
        ${s.text && s.text !== leadOf(s) ? `<p>${s.text}</p>` : ''}
        ${heights}
        ${['overview', 'accuracy', 'explore'].includes(s.id) || s.ev ? '' : '<p class="inview" data-inview></p>'}
        </div>
        ${s.cta ? '<p><button type="button" class="btn btn--primary" data-mode-go="explore">افتح وضع الاستكشاف ←</button></p>' : ''}
        ${s.hint ? '<p class="scroll-hint">▶ لعرض متصل كطائرة درون · − / + للسرعة · المس المشهد لتتحكم بنفسك</p>' : ''}
        </div>
        <div class="card__nav">
          <button type="button" class="btn btn--icon" data-step="-1" aria-label="السابق" title="السابق" ${i === 0 ? 'disabled' : ''}>→</button>
          <div class="show" role="group" aria-label="العرض">
            <button type="button" class="btn btn--icon" data-speed="-1" aria-label="أبطأ" title="أبطأ">−</button>
            <button type="button" class="btn btn--icon btn--play" data-play aria-pressed="false">▶</button>
            <button type="button" class="btn btn--icon" data-speed="1" aria-label="أسرع" title="أسرع">+</button>
            <span class="speed" data-speed-out dir="ltr">1×</span>
          </div>
          <button type="button" class="btn btn--icon" data-step="1" aria-label="التالي" title="التالي" ${i === STOPS.length - 1 ? 'disabled' : ''}>←</button>
        </div>
        <div class="card__progress"><span style="width:${((i + 1) / STOPS.length) * 100}%"></span></div>
      </article>`;
    tour.append(sec);
  });
}

/* ---------- loading screen: opens the model by itself when ready; «؟» brings it back as the controls guide ---------- */
const guide = $('[data-loader]'), startBtn = $('[data-loader-start]');
let ready = false;
const guideOpen = () => document.body.classList.contains('guide-open');
function guideReady() {
  if (ready) return;
  ready = true;
  boot.done('المخطط جاهز');
  setTimeout(() => openGuide(false), 450);   // a short beat on 100 %, then straight in
}
function openGuide(on) {
  if (!on && !ready) return;
  document.body.classList.toggle('guide-open', on);
  guide.classList.toggle('is-done', !on);
  guide.inert = !on;
  if (on) { guide.classList.add('is-reopened'); startBtn.focus({ preventScroll: true }); }   // opened by «؟»: now it needs a way back
  else document.activeElement?.blur();
}
startBtn.addEventListener('click', () => openGuide(false));
$('[data-guide-open]').addEventListener('click', () => openGuide(true));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && guideOpen()) openGuide(false); });

/* ---------- the scene ---------- */
const canvas = $('[data-canvas]');
let api, tilesIn, sceneShown;
const tilesDone = new Promise((res) => { tilesIn = res; });
const firstView = new Promise((res) => { sceneShown = res; });   // resolved at the end of this file
try {
  if (realLoad) await realLoad;
  api = await createScene(canvas, park, {
    coarse,
    onStage: (at, next, label) => boot.to(40 + at * 48, 40 + next * 48, label),   // building the park: 40 → 88 %
    onProgress: (p) => { boot.to(88 + p * 9, 97, 'تحميل صور الأرضية'); if (p >= 0.999) tilesIn(); },
  });
} catch (err) {
  console.error(err);
  guide.innerHTML = '<p class="loader__fail">العرض ثلاثي الأبعاد غير متاح على هذا الجهاز.<br><a href="assets/park/ground_lo.jpg">افتح مخطط الحديقة</a></p>';
  throw err;
}
boot.to(88, 97, 'تحميل صور الأرضية');
// ready = ground pictures in, the opening view built, and two frames drawn (the first one compiles the shaders)
Promise.all([tilesDone, firstView]).then(() => {
  boot.to(97, 99, 'تجهيز الإضاءة الليلية');
  setTimeout(() => {   // the timer lets the label paint first
    api.warmUp();
    api.dirty();
    requestAnimationFrame(() => requestAnimationFrame(guideReady));
  }, 60);
});
firstView.then(() => setTimeout(() => guideReady(), 9000));
const { THREE, camera, controls } = api;
scRect = api.salesCenter;
const photoTool = setupPhoto(api, { coarse, sceneName: () => document.querySelector('[data-scene-set].is-on')?.dataset.sceneSet || 'park' });
addEventListener('keydown', (e) => { if (e.code === 'KeyP' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey && !guideOpen() && !document.querySelector('dialog[open]') && !e.target?.closest?.('textarea, input[type="text"]')) photoTool.take(); });
renderCards();
const soundscape = createSoundscape(api, $('[data-sound]'));
soundAt = (s) => soundscape.place(s, activeEvent);
soundCue = (s) => soundscape.cue(s, activeEvent);

/* ---------- cars on the roads, and the way in to the parking ---------- */
let seed = 11;
const trafficRnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const traffic = startTraffic(api, { mergeGeometries, rnd: trafficRnd });
const guideRoute = buildRouteGuide(api, traffic.routes, { mergeGeometries });
{ // bays of the mosque's car park that already hold a car stay taken
  const standing = api.layers.context.children[0]?.userData.occupied || [];
  for (const b of traffic.routes.lots.mosque.bays) b.occupied = standing.some(([x, z]) => Math.hypot(x - b.x, z - b.z) < 1.5);
}
traffic.reset();
api.show('route', false);
api.addTicker((dt, t) => { traffic.tick(dt); guideRoute.tick(dt, t); });

/* ---------- camera framing ---------- */
const DEG = Math.PI / 180;
const isExplore = () => document.body.classList.contains('explore');
// how far to shift the picture so the subject sits in the free space beside the card / tools panel.
// x is signed: a panel on the left pushes the subject right (+), on the right (RTL) pushes it left (-).
const sideShift = (r) => ((r.left + r.right) / 2 < innerWidth / 2 ? (r.right + 8) / 2 : -(innerWidth - r.left + 8) / 2);
function cardInset() {
  if (isExplore()) {
    const r = $('[data-tools]').getBoundingClientRect();
    return innerWidth > 900 ? { x: sideShift(r), y: 0 } : { x: 0, y: 0 };
  }
  const card = document.querySelector('.stop.is-active .card') || $('.card');
  const r = card.getBoundingClientRect();
  // the caption sits small at the foot of the screen: lift the subject a little above it, no sideways shift
  return innerWidth > 900 ? { x: 0, y: Math.min(r.height, innerHeight * 0.4) * 0.45 } : { x: 0, y: Math.min(r.height, innerHeight * 0.5) / 2 };
}
// views chosen by looking at each place in the model: where the planned angle was blocked by the sales center, the play
// canopy or tree crowns, or looked at the place from the wrong side ([azimuth, elevation] in degrees)
const VIEW = {
  'ruh-parking': [-60, 40], 'winter-parking': [-60, 40], 'ruh-foodtrucks': [135, 38], 'winter-foodtrucks': [135, 38],
  'winter-workshops': [150, 48], 'ruh-team': [-30, 55], 'winter-team': [-30, 55],
};
function shot(s, { overview = false } = {}) {
  if (s.eye && !overview) {
    const [[ax, az], [bx, bz]] = s.eye, d = new THREE.Vector3(bx - ax, 0, bz - az).normalize();
    return { pos: new THREE.Vector3(ax, HEIGHTS.eye, az), target: new THREE.Vector3(ax, 1.45, az).addScaledVector(d, 6) };
  }
  const target = new THREE.Vector3(s.at[0], 0, s.at[1]);
  const inset = cardInset();
  const availW = innerWidth - Math.abs(inset.x) * 2, availH = innerHeight - inset.y * 2 - 70;
  const fitH = (s.size / 2) / Math.tan(camera.fov / 2 * DEG);
  const dist = fitH * Math.max(1, availH / availW) * (innerHeight / availH) * 0.95;
  const [azDeg, elDeg] = VIEW[s.id] || [s.az, s.el];
  const el = Math.min(elDeg, 88.5) * DEG, az = azDeg * DEG;
  const pos = target.clone().add(new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(dist));
  return { target, pos };
}

/* ---------- the tour is a drone, flown like a pro (client, 2026-11-29): low and close, in through the gates and along
   the walks, the places seen from a few metres away. Between places it climbs only as much as the trees and buildings
   on the way need, and never flies into a tree. A soft throttle: it sets off gently, slows in turns and for the low
   passes, and settles over each place, where it hovers and circles slowly. Slower / faster / pause on the card; touch
   the model and the camera is the viewer's. ---------- */
const SPEEDS = [0.5, 0.75, 1, 1.5, 2];
let speedIx = 2, playing = false, frozen = false, drone = null;
const DWELL = 5;   // seconds over a place before the show moves on (at 1×)
const groundY = (x, z) => (api.yAt ? api.yAt(x, z) : 0);
const smooth = (u) => { u = THREE.MathUtils.clamp(u, 0, 1); return u * u * u * (u * (u * 6 - 15) + 10); };
const toSph = (o) => { const r = Math.max(0.5, o.length()); return { r, az: Math.atan2(o.x, o.z), el: Math.asin(THREE.MathUtils.clamp(o.y / r, -1, 1)) }; };
const fromSph = (r, az, el) => new THREE.Vector3(r * Math.cos(el) * Math.sin(az), r * Math.sin(el), r * Math.cos(el) * Math.cos(az));
// what the drone keeps clear of: tree crowns and palm heads (from the planting plan, sized as vegetation.js grows them),
// lamp poles, the sales center, and the event's own structures
const CROWNS = [
  ...park.trees.map(([x, z, dd]) => { const R = THREE.MathUtils.clamp(dd * 0.36, 1.75, 3.7), s = R / 2.6, y = groundY(x, z); return { x, z, r: R * 1.05 + 0.5, y0: y + 1.85 * s, y1: y + 6.2 * s }; }),
  ...park.palms.map(([x, z, h]) => { const y = groundY(x, z); return { x, z, r: 2.8, y0: y + h - 1.8, y1: y + h + 1.2 }; }),
];
const OBST_OF = { gate: [4.5, 4.3], wall: [6.4, 3.4], kiosk: [1.7, 3.2], foodTruck: [3.7, 3.7], stage: [9, 8.5], bleacher: [4.2, 3.2], zoneArch: [2.2, 4], arch: [2.6, 4], camp: [6, 5], majlis: [2.5, 2.4] };
let OBST = [];
function setObstacles(ev) {
  OBST = (park.poles || []).map(([x, z]) => [x, z, 0.7, HEIGHTS.pole + 0.6]);
  // the shade canopies over the playground (their peaks stand well above the sails' edge height)
  for (const poly of park.shadeSails || []) {
    const cx = poly.reduce((a, p) => a + p[0], 0) / poly.length, cz = poly.reduce((a, p) => a + p[1], 0) / poly.length;
    OBST.push([cx, cz, Math.max(...poly.map((p) => Math.hypot(p[0] - cx, p[1] - cz))) + 2, 9]);
  }
  const e = EVENTS.find((x) => x.id === ev); if (!e) return;
  for (const it of e.items) {
    if (OBST_OF[it.t]) OBST.push([it.x, it.z, ...OBST_OF[it.t]]);
    else if (it.t === 'car') OBST.push([it.x, it.z, 2.8, 2.4]);   // parked cars: never skim their roofs
    else if (it.t === 'courtWrap') OBST.push([it.x, it.z, Math.max(it.w, it.l) / 2 + 1, it.w > 12 ? HEIGHTS.fence + 0.6 : HEIGHTS.padelMesh + 0.6]);
    else if (it.t === 'vipEntrance') it.path.forEach(([x, z]) => OBST.push([x, z, 3.2, 6.4]));
  }
}
const inSales = (x, z, pad = 2) => { const r = scRect; if (!r) return false; const dx = x - r.x, dz = z - r.z, u = dx * Math.cos(r.a) + dz * Math.sin(r.a), v = -dx * Math.sin(r.a) + dz * Math.cos(r.a); return Math.abs(u) < r.w / 2 + pad && Math.abs(v) < r.l / 2 + pad; };
function obstacleTop(x, z) {
  let top = groundY(x, z);
  for (const c of CROWNS) if ((x - c.x) ** 2 + (z - c.z) ** 2 < c.r * c.r) top = Math.max(top, c.y1);
  for (const o of OBST) if ((x - o[0]) ** 2 + (z - o[1]) ** 2 < o[2] * o[2]) top = Math.max(top, groundY(o[0], o[1]) + o[3]);
  if (inSales(x, z)) top = Math.max(top, groundY(x, z) + HEIGHTS.salesCenter + 1);
  return top;
}
// sideways out of any crown the point is in (or too near to), keeping its height
function clearOfCrowns(p, margin = 0.9) {
  for (let pass = 0; pass < 3; pass++) {
    let mx = 0, mz = 0;
    for (const c of CROWNS) {
      if (p.y < c.y0 - margin || p.y > c.y1 + margin) continue;
      const dx = p.x - c.x, dz = p.z - c.z, dd = Math.hypot(dx, dz), need = c.r + margin;
      if (dd < need) { const k = (need - dd) / (dd || 1); mx += dd ? dx * k : need; mz += dz * k; }
    }
    if (!mx && !mz) break;
    p.x += mx; p.z += mz;
  }
  return p;
}
// how many crowns stand between the camera and what it looks at
function hidden(from, to) {
  let n = 0;
  const ax = to.x - from.x, az = to.z - from.z, L2 = ax * ax + az * az || 1;
  for (const c of CROWNS) {
    const t = THREE.MathUtils.clamp(((c.x - from.x) * ax + (c.z - from.z) * az) / L2, 0.04, 0.96);
    const x = from.x + ax * t, z = from.z + az * t, y = from.y + (to.y - from.y) * t;
    if ((x - c.x) ** 2 + (z - c.z) ** 2 < (c.r * 0.8) ** 2 && y > c.y0 && y < c.y1) n++;
  }
  if (inSales((from.x + to.x) / 2, (from.z + to.z) / 2, 0) && (from.y + to.y) / 2 < groundY(from.x, from.z) + HEIGHTS.salesCenter) n += 3;
  return n;
}
// a place close up, as a drone pilot frames it: 14–30 m away, about 28° down, from the side where nothing is in the way
function closeShot(s) {
  const T = new THREE.Vector3(s.at[0], groundY(s.at[0], s.at[1]) + 1, s.at[1]);
  const D = s.far ? s.far[0] : THREE.MathUtils.clamp(s.size * 0.62, 14, 30), el = (s.far ? s.far[1] : s.dEl || 28) * DEG;
  const pref = VIEW[s.id]?.[0] ?? s.az ?? 0;
  let best = null;
  for (let k = 0; k <= 16; k++) {
    const dAz = k === 0 ? 0 : (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 11;
    const p = T.clone().add(fromSph(D, (pref + dAz) * DEG, el));
    const moved = clearOfCrowns(p.clone()).distanceTo(p);
    const cost = hidden(p, T) * 10 + hidden(p, T.clone().setY(T.y + 2.5)) * 4 + Math.abs(dAz) / 30 + moved * 3 + (inSales(p.x, p.z) ? 50 : 0);
    if (!best || cost < best.cost) best = { cost, p };
  }
  return { pos: best.p, target: T };
}
const at3 = ([x, z, h]) => new THREE.Vector3(x, groundY(x, z) + h, z);
// where the drone settles over a place: its own framing, else close up (event places), else the slide's view (the park)
// never filming the ground (client, 2026-11-29): the camera looks at most 30° below the horizon, as a visitor's eye would.
// A steeper framing is brought down (no lower than 2.2 m) and, where that is not enough, drawn back from the place
const MAX_DOWN = 30 * DEG;
function tame(fin) {
  const { pos, target } = fin, flat = Math.hypot(pos.x - target.x, pos.z - target.z) || 0.01;
  if (pos.y - target.y <= flat * Math.tan(MAX_DOWN)) return fin;
  const floor = groundY(pos.x, pos.z) + 2.2;
  let y = Math.max(floor, target.y + flat * Math.tan(MAX_DOWN));
  const need = (y - target.y) / Math.tan(MAX_DOWN);
  if (need > flat) { const k = need / flat; pos.x = target.x + (pos.x - target.x) * k; pos.z = target.z + (pos.z - target.z) * k; y = Math.max(y, groundY(pos.x, pos.z) + 2.2); }
  pos.y = y; clearOfCrowns(pos);
  return fin;
}
// a clear view (client, 2026-11-29: no walls passed through, nothing standing in the way): if anything solid stands
// between the drone's final place and what it looks at, the drone moves round the place until the line is clear
const sight = new THREE.Raycaster();
const shown = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
function blocked(a, b) {
  const dir = b.clone().sub(a), L = dir.length(); if (L < 1.2) return false;
  sight.set(a, dir.normalize()); sight.near = 0.05; sight.far = L - 1.0;
  return sight.intersectObjects(api.scene.children, true).some((h) => h.object.isMesh && !h.object.material?.transparent && shown(h.object));
}
// the event's solid structures (gates, arches, walls, booths, poles, stands): the low parts of a flight are checked
// against them, so the drone never goes through one (people, trees and the ground are handled elsewhere)
const solidsOf = new Map();
function solids() {
  if (!activeEvent) return [];
  if (!solidsOf.has(activeEvent)) {
    const list = [];
    eventLayers[activeEvent]?.traverse((o) => { if (o.isMesh && !o.isInstancedMesh && !o.material?.transparent && o.geometry) list.push(o); });
    // and the park's own fixtures: the fitness court's equipment, the playground and its canopy, furniture, buildings
    for (const k of ['sport', 'play', 'furniture', 'buildings']) api.layers[k]?.traverse((o) => { if (o.isMesh && !o.material?.transparent && o.geometry) list.push(o); });
    solidsOf.set(activeEvent, list);
  }
  return solidsOf.get(activeEvent);
}
function segmentHits(a, b) {
  const dir = b.clone().sub(a), L = dir.length(); if (L < 0.01) return false;
  sight.set(a, dir.normalize()); sight.near = 0; sight.far = L + 0.6;
  return sight.intersectObjects(solids(), false).length > 0;
}
// too near a structure: something solid within 1.3 m of the camera, round it or under it
const DIRS = [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0.7, 0, 0.7], [-0.7, 0, 0.7], [0.7, 0, -0.7], [-0.7, 0, -0.7], [0, -1, 0]].map((d) => new THREE.Vector3(...d).normalize());
function crowded(p) {
  for (const d of DIRS) { sight.set(p, d); sight.near = 0; sight.far = d.y < 0 ? 0.9 : 1.3; if (sight.intersectObjects(solids(), false).length) return true; }
  return false;
}
function clearView(fin) {
  const { pos, target } = fin;
  if (!blocked(pos, target) && !crowded(pos)) return fin;
  const off = pos.clone().sub(target), base = Math.atan2(off.x, off.z), flat = Math.hypot(off.x, off.z);
  for (const lift of [0, 1.5]) for (let k = 1; k <= 12; k++) {
    const a = base + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 25 * DEG;
    const p = new THREE.Vector3(target.x + Math.sin(a) * flat, pos.y + lift, target.z + Math.cos(a) * flat);
    p.y = Math.max(p.y, groundY(p.x, p.z) + 2);
    if (!inSales(p.x, p.z, 1) && !crowded(p) && !blocked(p, target)) { pos.copy(p); return fin; }
  }
  return fin;
}
const finalOf = (s) => clearView(tame(s.flight?.final ? { pos: at3(s.flight.final.pos), target: at3(s.flight.final.target) } : (s.zone || /-team$/.test(s.id) || s.far) ? closeShot(s) : shot(s)));
// the way between two camera positions: straight, as high as it must be to clear what is under it, with gentle climbs
function transit(a, b) {
  const L = Math.hypot(b.x - a.x, b.z - a.z), n = Math.max(2, Math.ceil(L / 5)), step = L / n;
  const xs = [], need = [];
  for (let k = 0; k <= n; k++) {
    const u = k / n, x = a.x + (b.x - a.x) * u, z = a.z + (b.z - a.z) * u;
    xs.push([x, z, THREE.MathUtils.lerp(a.y, b.y, smooth(u))]);
    let top = obstacleTop(x, z);
    for (const [ox, oz] of [[2.5, 0], [-2.5, 0], [0, 2.5], [0, -2.5]]) top = Math.max(top, obstacleTop(x + ox, z + oz));
    need.push(k === 0 || k === n ? -Infinity : top + 2);
  }
  // as a pilot flies it: one climb to a level cruise high enough for everything on the way, then one descent at the
  // end (never up and down over each tree). Near the ends it still clears what stands there, on a gentle slope
  const cruise = Math.max(...need.filter(Number.isFinite), Math.min(a.y, b.y));
  const ramp = Math.min(0.35, 18 / Math.max(L, 1));
  const h = xs.map(([, , base], k) => {
    const u = k / n, plateau = cruise * smooth(u / ramp) * smooth((1 - u) / ramp) + base * (1 - smooth(u / ramp) * smooth((1 - u) / ramp));
    let m = Math.max(base, plateau);
    need.forEach((nd, j) => { m = Math.max(m, nd - Math.abs(k - j) * step * 0.5); });
    return m;
  });
  h[0] = a.y; h[n] = b.y;
  for (let pass = 0; pass < 6; pass++) for (let k = 1; k < n; k++) h[k] = Math.max(h[k], (h[k - 1] + h[k] + h[k + 1]) / 3);
  return xs.slice(1, -1).map(([x, z], k) => new THREE.Vector3(x, h[k + 1], z));
}
function flyDrone(i) {
  const s = STOPS[i]; if (!s) return;
  api.stopFly();
  const f = s.flight || {};
  const fin = finalOf(s);
  const C0 = camera.position.clone(), T0 = controls.target.clone();
  // the low pass through the place, and what the camera looks at along it
  const pass = (f.pass || []).map(at3), look = [];
  pass.forEach((p, k) => {
    if (Array.isArray(f.look)) return look.push(at3(f.look));
    const nx = pass[Math.min(k + 1, pass.length - 1)], pv = pass[Math.max(k - 1, 0)], dir = nx.clone().sub(pv).setY(0).normalize();
    const side = f.side ? new THREE.Vector3(f.side[0], 0, f.side[1]) : new THREE.Vector3();
    const t = p.clone().addScaledVector(dir, f.ahead || 16).add(side); t.y = groundY(t.x, t.z) + 1.5; look.push(t);
  });
  // without a pass: come in towards the place (a slow push in) rather than sliding sideways into the view
  if (!pass.length && !s.far) {
    const pre = clearOfCrowns(fin.pos.clone().add(fin.pos.clone().sub(fin.target).multiplyScalar(0.45)).add(new THREE.Vector3(0, 1.5, 0)));
    if (pre.distanceTo(C0) > 12) { pass.push(pre); look.push(fin.target.clone()); }
  }
  // lining up for a low pass as a pilot does: a lead-in on the pass's own line. Coming from the far side, a wide
  // teardrop turn round past the entrance (about 10 m across), the camera on the place all the way: never a U-turn
  const focus0 = f.focus ? at3(f.focus) : (look[0] || fin.target);
  const pre = [];
  if (pass.length > 1 && f.pass) {
    const dir = pass[1].clone().sub(pass[0]).setY(0).normalize(), come = pass[0].clone().sub(C0).setY(0);
    const aligned = come.length() > 1 ? come.clone().normalize().dot(dir) : 1;
    const lift = (p, h) => { clearOfCrowns(p); p.y = Math.max(pass[0].y + h, obstacleTop(p.x, p.z) + 2.2); return p; };
    if (aligned < 0.3) {
      let side = new THREE.Vector3(-dir.z, 0, dir.x); if (side.dot(C0.clone().sub(pass[0]).setY(0)) < 0) side.negate();
      const P0 = pass[0];
      pre.push(lift(P0.clone().addScaledVector(side, 13).addScaledVector(dir, -8), 7),
        lift(P0.clone().addScaledVector(side, 10).addScaledVector(dir, -24), 6),
        lift(P0.clone().addScaledVector(dir, -31), 5.5),
        lift(P0.clone().addScaledVector(side, -2).addScaledVector(dir, -20), 4.5));
    } else pre.push(lift(pass[0].clone().addScaledVector(dir, -10), 3));
  }
  const first = pre[0] || pass[0] || fin.pos;
  // on the way there the camera keeps the place itself in view (the gate, the arch, the first booth…)
  const focus = focus0;
  const mid = C0.distanceTo(first) > 8 ? transit(C0, first) : [];
  mid.push(...pre); pre.length = 0;
  const passFrom = 1 + mid.length, passTo = passFrom + pass.length - 1;   // control-point indices of the pass
  const cam = [C0, ...mid, ...pass, fin.pos], tgt = [T0, ...mid.map(() => focus.clone()), ...look, fin.target];
  for (let k = 1; k < cam.length - 1; k++) if (!f.pass || f.clear || k <= mid.length) clearOfCrowns(cam[k]);
  // drop points that sit on top of each other (a curve through them would kink)
  for (let k = cam.length - 2; k > 0; k--) if (cam[k].distanceTo(cam[k - 1]) < 1.2) { cam.splice(k, 1); tgt.splice(k, 1); }
  // through the points, then evened out every 1.5 m and smoothed again (corners become wide curves), both the camera's
  // way and where it looks, so there is never a kink or a jolt
  const c0 = new THREE.CatmullRomCurve3(cam, false, 'centripetal'), g0 = new THREE.CatmullRomCurve3(tgt, false, 'catmullrom', 0.5);
  const L0 = c0.getLength(); c0.arcLengthDivisions = Math.max(200, Math.ceil(L0 * 4)); c0.updateArcLengths();
  const N = Math.max(2, Math.ceil(L0 / 1.5));
  let cs = [], gs = [];
  const pin = [];   // how firmly each point keeps its place: the low passes (gates, aisles, portals) keep their line
  for (let j = 0; j <= N; j++) {
    const t = c0.getUtoTmapping(j / N), ix = t * (cam.length - 1);
    cs.push(c0.getPoint(t)); gs.push(g0.getPoint(t));
    const depth = pass.length > 1 ? Math.min(ix - passFrom, passTo - ix) : -1;   // how far inside the pass (in points)
    pin.push(depth <= 1 ? 1 : 1 - 0.94 * smooth((depth - 1) / 1.2));         // the lead-in turn stays free; firm from the pass proper, eased in
  }
  const relax = (pts, times, w) => { for (let r = 0; r < times; r++) { const q = pts.map((v) => v.clone()); for (let j = 1; j < pts.length - 1; j++) { const avg = pts[j - 1].clone().add(pts[j]).add(pts[j + 1]).multiplyScalar(1 / 3); q[j].lerp(avg, w ? w[j] : 1); } pts = q; } return pts; };
  cs = relax(cs, 90, pin); gs = relax(gs, 90);
  // smoothing can shave a crown's edge: nudge such points clear (only inside the crowns themselves, so the low passes
  // under the trees keep their line) and smooth the nudges in
  for (let pass = 0; pass < 2; pass++) { for (let j = 1; j < cs.length - 1; j++) clearOfCrowns(cs[j], 0.35); cs = relax(cs, 10, pin); }
  // never through a wall, an arch or a stand: low stretches that would cross one are lifted over it, smoothly
  for (let round = 0; round < 3; round++) {
    const lift = new Array(cs.length).fill(0); let any = false;
    for (let j = 0; j < cs.length - 1; j++) {
      if (cs[j].y - groundY(cs[j].x, cs[j].z) > 7 || pin[j] < 0.5) continue;   // high up, or a planned low pass (gates, portals)
      if (segmentHits(cs[j], cs[j + 1])) { any = true; for (let k = Math.max(1, j - 5); k <= Math.min(cs.length - 2, j + 6); k++) lift[k] = Math.max(lift[k], 2.4 * (1 - Math.abs(k - j) / 7)); }
    }
    if (!any) break;
    cs.forEach((v, j) => { v.y += lift[j]; });
    cs = relax(cs, 6, pin);
  }
  cs.forEach((v) => { v.y = Math.max(v.y, groundY(v.x, v.z) + 1.4); });
  const camCurve = new THREE.CatmullRomCurve3(cs, false, 'centripetal'), tgtCurve = new THREE.CatmullRomCurve3(gs, false, 'catmullrom', 0.5);
  const L = camCurve.getLength(); camCurve.arcLengthDivisions = Math.max(200, Math.ceil(L * 4)); camCurve.updateArcLengths();
  const v0 = drone ? camVel.clone() : new THREE.Vector3();
  drone = { kind: 'fly', i, camCurve, tgtCurve, L, s: 0, v: 0, vt: 3, tt: 0, v0, aim: T0.clone(), goal: fin.target.clone(), focus: focus.clone(), cap: f.speed || 0 };
  if (L < 0.5) return arrive(i);
  document.querySelector(`.stop[data-i="${i}"]`)?.classList.add('is-flying');
  showNotes(s, Infinity);   // the notes appear one by one as the drone comes to them
  showButtons();
}
function arrive(i) {
  const s = STOPS[i];
  const goal = drone?.goal || controls.target.clone(), at = controls.target.clone(), base = toSph(camera.position.clone().sub(at));
  drone = { kind: 'hover', i, t: 0, at, aim: at.clone(), goal, base, dir: i % 2 ? 1 : -1, low: camera.position.y - groundY(camera.position.x, camera.position.z) < 4, dwell: DWELL + Math.min(4, (s.notes?.length || 0) * 0.8) };
  document.querySelector(`.stop[data-i="${i}"]`)?.classList.remove('is-flying');
  if (notesStop !== s) showNotes(s, 200); else notes.forEach((nt, k) => { if (nt.at === Infinity) nt.at = performance.now() + 200 + k * 380; });
  api.focus = { zone: s.zone || s.id, until: performance.now() + 9000 };
  soundCue?.(s);
  showButtons();
}
// the camera's aim, as a gimbal turns it: smoothly towards what it should look at, and never faster than 35° a second
const MAX_TURN = 36 * DEG;
// (the aim is kept as a direction, so the camera moving past something near never swings the view by itself)
function steerAim(d, want, dt) {
  // a drone's gimbal (client, 2026-11-29): it turns left and right about its own vertical axis and tilts up and down,
  // each on its own and smoothly; it never rolls over or tumbles through the floor to look behind
  const c = camera.position, des = want.clone().sub(c), dLen = Math.max(0.01, des.length());
  if (d.yaw === undefined) { const a0 = d.aim.clone().sub(c), l0 = Math.max(0.01, a0.length()); d.yaw = Math.atan2(a0.x, a0.z); d.pitch = Math.asin(THREE.MathUtils.clamp(a0.y / l0, -1, 1)); d.dist = l0; }
  const wantPitch = THREE.MathUtils.clamp(Math.asin(THREE.MathUtils.clamp(des.y / dLen, -1, 1)), -MAX_DOWN, 8 * DEG);   // never down at the floor
  // the heading only means something while the target is not straight below
  if (Math.cos(wantPitch) > 0.12) {
    const wantYaw = Math.atan2(des.x, des.z), dy = Math.atan2(Math.sin(wantYaw - d.yaw), Math.cos(wantYaw - d.yaw));
    const rate = MAX_TURN + 14 * DEG * (1 - Math.min(1, (d.v || 0) / 5));   // turns quicker while nearly still, as a pilot yaws before flying off
    d.yaw += Math.sign(dy) * Math.min(Math.abs(dy), rate * dt, Math.abs(dy) * (1 - Math.exp(-dt / 0.4)));
  }
  const dp = wantPitch - d.pitch;
  d.pitch += Math.sign(dp) * Math.min(Math.abs(dp), 18 * DEG * dt, Math.abs(dp) * (1 - Math.exp(-dt / 0.6)));   // tilts slowly and evenly
  d.dist = THREE.MathUtils.lerp(d.dist, dLen, 1 - Math.exp(-dt / 0.4));
  d.dir3 = new THREE.Vector3(Math.cos(d.pitch) * Math.sin(d.yaw), Math.sin(d.pitch), Math.cos(d.pitch) * Math.cos(d.yaw));
  d.aim.copy(c).addScaledVector(d.dir3, Math.max(2, d.dist));
}
const camVel = new THREE.Vector3(), camLast = new THREE.Vector3();
function droneTick(dt) {
  if (!drone || frozen || isExplore() || guideOpen() || dt <= 0) return;
  dt *= SPEEDS[speedIx];
  camLast.copy(camera.position);
  droneMove(dt);
  if (drone) camVel.copy(camera.position).sub(camLast).divideScalar(dt);
}
function droneMove(dt) {
  const d = drone;
  if (d.kind === 'fly') {
    d.tt += dt;
    const u = d.s / d.L, t = d.camCurve.getUtoTmapping(u), p = d.camCurve.getPoint(t);
    // the throttle: quicker high up, slow and steady low down and through gates, easing off in turns and to a stop
    const h = p.y - groundY(p.x, p.z);
    // the throttle: a steady cruise (low through gates and aisles, fast in the open), changed smoothly, never pulsing
    let vmax = d.cap || THREE.MathUtils.clamp(3 + 1.8 * h, 5.5, Math.max(26, h * 0.6));   // faster between places (client, 2026-11-29)
    // over a long way in the open it opens up (fast), and the brakes below bring it in slowly to the place
    if (!d.cap && h > 3.5) vmax = Math.max(vmax, Math.min(34, 7 + 0.35 * (d.L - d.s)));
    const look2 = Math.max(10, d.v * 2.5), ahead = d.camCurve.getTangent(d.camCurve.getUtoTmapping(Math.min(1, (d.s + look2) / d.L))), now = d.camCurve.getTangent(t);
    vmax *= 0.35 + 0.65 * THREE.MathUtils.clamp((now.dot(ahead) - 0.5) / 0.5, 0, 1);   // eases off well before a bend
    // and never faster than the bends ahead allow (sideways pull ≤ 2.5 m/s², braking 1.5 m/s² to reach them)
    for (let k = 1; k <= 8; k++) {
      const dd = k * Math.max(2, d.v * 0.5), s1 = Math.min(d.L, d.s + dd), s2 = Math.min(d.L, s1 + 3);
      if (s2 - s1 < 1) break;
      const t1 = d.camCurve.getTangent(d.camCurve.getUtoTmapping(s1 / d.L)), t2 = d.camCurve.getTangent(d.camCurve.getUtoTmapping(s2 / d.L));
      const ang = Math.acos(THREE.MathUtils.clamp(t1.dot(t2), -1, 1)), R = (s2 - s1) / Math.max(ang, 1e-4);
      vmax = Math.min(vmax, Math.sqrt(4.5 * R + 2 * 2.6 * dd));
    }
    // at the start it first turns to where it is going, then sets off (a pilot yaws, then flies)
    if (d.s < d.L * 0.3 && d.dir3) {
      const want = d.focus.clone().sub(p).normalize();
      vmax *= THREE.MathUtils.clamp((d.dir3.dot(want) - 0.05) / 0.6, 0.3, 1);
    }
    d.vt += (vmax - d.vt) * (1 - Math.exp(-dt * 1.7));   // the wanted speed itself moves slowly
    d.v += (d.vt - d.v) * (1 - Math.exp(-dt * 2.2));
    d.v = Math.min(d.v, Math.sqrt(2 * 2.8 * Math.max(0, d.L - d.s)) + 0.04);   // a clear slowing down for the last 20–30 m   // brakes evenly (1.5 m/s²) to a stop on the spot
    d.s = Math.min(d.L, d.s + d.v * dt);
    const t2 = d.camCurve.getUtoTmapping(d.s / d.L), q = d.camCurve.getPoint(t2), look = d.tgtCurve.getPoint(t2);
    q.addScaledVector(d.v0, d.tt * Math.exp(-d.tt / 0.6) * (1 - d.s / d.L));   // whatever it was doing fades out, never stops dead
    q.y = Math.max(q.y, groundY(q.x, q.z) + 1.4);
    camera.position.copy(q); steerAim(d, look, dt); controls.target.copy(d.aim); api.redraw();
    // the notes come up as the drone reaches them
    for (const nt of notes) if (nt.at === Infinity && nt.pos.distanceTo(q) < 24) nt.at = performance.now();
    if (d.s >= d.L - 0.02) arrive(d.i);
  } else {
    // hovering: one slow, even orbit round the place in one direction (as a drone's orbit shot), easing in from still;
    // barely moving when it is low among things
    d.t += dt;
    // the orbit eases in from still, and eases out again before the show moves on (so the next flight starts from still)
    const leaving = playing ? 1 - smooth((d.t - (d.dwell - 1.6)) / 1.6) : 1;
    d.ang = (d.ang || 0) + (reduced ? 0 : (d.low ? 0.5 : 2.2) * DEG * (1 - Math.exp(-d.t / 1.2)) * leaving * dt);
    const ang = d.ang;
    camera.position.copy(d.at).add(fromSph(d.base.r, d.base.az + ang * d.dir, d.base.el));
    steerAim(d, d.goal, dt);   // finishes turning onto the place if the flight ended before the turn did
    controls.target.copy(d.aim);
    api.redraw();
    if (playing && d.t > d.dwell) { if (d.i + 1 < STOPS.length) goStop(d.i + 1); else setPlaying(false); }
  }
}
api.beforeFrame((dt) => droneTick(dt));
// the viewer touches the model (mouse, trackpad, finger, keys): the drone lets go at once and the camera is theirs
function takeOver() {
  if (!drone && !playing) return;
  drone = null; playing = false; frozen = false;
  document.querySelectorAll('.stop.is-flying').forEach((el) => el.classList.remove('is-flying'));
  notes.forEach((nt, k) => { if (nt.at === Infinity) nt.at = performance.now() + k * 200; });
  showButtons();
}
['pointerdown', 'wheel', 'viewer-took-over'].forEach((ev) => canvas.addEventListener(ev, takeOver, { passive: true }));
addEventListener('keydown', (e) => { if (/^Key[WASDQE]$/.test(e.code) && !document.querySelector('dialog[open]') && !e.target?.closest?.('input, textarea, select')) takeOver(); });
function setPlaying(on) { playing = on; if (on) frozen = false; showButtons(); }
function showButtons() {
  const run = playing && !frozen;   // ❚❚ while the show runs by itself; ▶ otherwise
  document.querySelectorAll('[data-play]').forEach((b) => { b.setAttribute('aria-pressed', String(run)); b.textContent = run ? '❚❚' : '▶'; b.title = run ? 'إيقاف مؤقت (مسافة)' : 'تشغيل العرض (مسافة)'; b.setAttribute('aria-label', b.title); });
  document.querySelectorAll('[data-speed-out]').forEach((el) => { el.textContent = `${SPEEDS[speedIx]}×`; });
  document.querySelectorAll('[data-speed]').forEach((b) => { b.disabled = +b.dataset.speed < 0 ? speedIx === 0 : speedIx === SPEEDS.length - 1; });
}
// ❚❚ holds everything still right where it is; ▶ carries on (and lets the show move on by itself); after the viewer has
// taken the camera, ▶ flies back into the show from wherever they are
function playToggle() {
  if (playing && !frozen) { frozen = true; playing = false; return showButtons(); }
  frozen = false; playing = true;
  if (!drone) { if (current < 0) goStop(0); else flyDrone(current); }
  else if (drone.kind === 'hover') drone.t = Math.max(drone.t, drone.dwell - 2);   // seen already: move on shortly
  showButtons();
}

let current = -1;
let nearby = null;   // «في هذا المكان» at the foot of the screen (nearby.js), set up once the events are ready
function goStop(i, { instant = false } = {}) {
  const s = STOPS[i]; if (!s) return;
  current = i;
  document.querySelectorAll('.stop').forEach((el) => { el.classList.toggle('is-active', +el.dataset.i === i); el.classList.remove('is-flying'); });
  const inset = cardInset(); api.setOffset(inset.x, inset.y);
  frozen = false;
  showNotes({}, 0);
  if (instant || reduced) {                    // straight there (a switch of scene, or reduced motion)
    const { target, pos } = isExplore() ? shot(s) : finalOf(s);
    api.stopFly(); controls.target.copy(target); camera.position.copy(pos); api.dirty();
    if (isExplore()) drone = null; else arrive(i);
  } else if (isExplore()) {                    // explore: a short glide, then the camera stays the viewer's
    drone = null;
    const { target, pos } = shot(s);
    api.flyTo(target, pos, THREE.MathUtils.clamp(1400 + controls.target.distanceTo(target) * 7, 1400, 3200));
    showButtons();
  } else flyDrone(i);
  tags.forEach((t) => t.el.classList.toggle('is-on', t.stop === i));
  const iv = document.querySelector(`.stop[data-i="${i}"] [data-inview]`);
  if (iv) iv.innerHTML = inView(s);
  if (!isExplore()) history.replaceState(null, '', `#${s.id}`);
  soundAt?.(s);
  api.show('route', Boolean(s.route) || layerState?.route === true);
  nearby?.update();
}
function inView(s) {
  const r = s.size / 2, [cx, cz] = s.at;
  const cnt = (list) => list.filter((p) => (p[0] - cx) ** 2 + (p[1] - cz) ** 2 <= r * r).length;
  const nSeat = (list) => list.filter((q) => (q.poly[0][0] - cx) ** 2 + (q.poly[0][1] - cz) ** 2 <= r * r).length;
  const parts = [[cnt(park.trees) + cnt(park.palms), 'أشجار'], [cnt(park.shrubs), 'شجيرات'], [cnt(park.poles), 'أعمدة إنارة'], [cnt(park.bollards), 'إنارة أرضية'], [nSeat(benches), 'مقاعد'], [nSeat(walls), 'جلسات حجرية'], [cnt(park.bins), 'حاويات']].filter(([v]) => v > 0);
  return parts.length ? `ضمن ${M(fmt(r, 0))} من هذه النقطة: ${parts.map(([v, t]) => `${t} <b>${n(v)}</b>`).join(' · ')}` : '';
}

/* ---------- notes: what is going on here ---------- */
let notes = [], notesStop = null;
function showNotes(s, delay) {
  notesStop = s;
  notes.forEach((nt) => { nt.el.classList.remove('is-in'); setTimeout(() => nt.el.remove(), 400); });
  notes = (s.notes || []).map(([x, z, text], k) => {
    const el = document.createElement('div'); el.className = 'note'; el.innerHTML = `<span>${text}</span>`; labelsEl.append(el);
    return { el, pos: new THREE.Vector3(x, (api.yAt ? api.yAt(x, z) : 0) + 2.4, z), at: performance.now() + delay + 350 + k * 450 };
  });
}
/* ---------- labels over the model (hidden where they would overlap) ---------- */
const labelsEl = $('[data-labels]');
let tags = [];
function makeTags() {
  tags.forEach((t) => t.el.remove());
  tags = STOPS.map((s, i) => ({ s, i })).filter(({ s }) => !s.noTag && !['overview', 'accuracy', 'explore', 'walk'].includes(s.id)).map(({ s, i }) => {
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'tag';
    el.innerHTML = `<span class="tag__name">${s.title}</span>`; el.setAttribute('aria-label', s.title.replace(/<[^>]+>/g, ''));
    el.addEventListener('click', () => { setPlaying(false); goStop(i); });
    labelsEl.append(el);
    return { el, stop: i, pos: new THREE.Vector3(s.at[0], s.id === 'sales' ? HEIGHTS.salesCenter + 2 : 6, s.at[1]), kind: 'place' };
  });
}
makeTags();
const seenRoad = new Set();
const roadTags = park.labels.filter(([t]) => /^(ROAD|EXTERNAL ROAD|R\.O\.W)/.test(t)).filter(([t, x, z]) => {
  const k = `${t}|${Math.round(x / 20)}|${Math.round(z / 20)}`; if (seenRoad.has(k)) return false; seenRoad.add(k); return true;
}).map(([t, x, z]) => {
  const el = document.createElement('span'); el.className = 'tag tag--road'; el.innerHTML = roadName(t); labelsEl.append(el);
  return { el, pos: new THREE.Vector3(x, 0.5, z), kind: 'road' };
});
// road names in the drawing are English: say them in Arabic, keep the numbers
function roadName(t) {
  let m;
  if ((m = t.match(/^ROAD\s*-?\s*(\d+)/))) return `طريق ${n(m[1])}`;
  if ((m = t.match(/^EXTERNAL ROAD\s*(\d+)/))) return `الطريق الخارجي ${n(m[1])}`;
  if ((m = t.match(/W=([\d.]+)/))) return `حرم الطريق ${M(parseFloat(m[1]))}`;
  return t;
}
const show = { place: true, road: false };
api.onFrame(() => {
  const placed = [];
  for (const t of [...tags, ...roadTags]) {
    if (!show[t.kind]) { t.el.hidden = true; continue; }
    const p = api.project(t.pos);
    let off = p.behind || p.x < -50 || p.y < 70 || p.x > innerWidth + 50 || p.y > innerHeight + 20;
    const w = t.kind === 'place' ? 18 : (t.w ??= t.el.offsetWidth || 120), h = t.kind === 'place' ? 18 : 26;
    const box = [p.x - w / 2, p.y - h, p.x + w / 2, p.y];
    if (!off && placed.some((b) => box[0] < b[2] && b[0] < box[2] && box[1] < b[3] && b[1] < box[3])) off = !t.el.classList.contains('is-on');
    t.el.hidden = off;
    if (!off) { placed.push(box); t.el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -100%)`; }
  }
  // the slide's notes: pinned to their place, one after another once the camera has arrived
  for (const nt of notes) {
    const p = api.project(nt.pos), off = isExplore() || p.behind || p.x < 0 || p.y < 60 || p.x > innerWidth || p.y > innerHeight;
    nt.el.classList.toggle('is-in', !off && performance.now() > nt.at);
    nt.el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -100%)`;
  }
  measures.forEach((m) => { const p = api.project(m.mid); m.el.hidden = p.behind; m.el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -140%)`; });
  hud();
});

/* ---------- tour scrolling ---------- */
// one slide at a time, like a presentation: «التالي» / «السابق», the arrow keys (← next, as the page reads right to left),
// or «تشغيل» to let it run by itself. The mouse wheel is free to zoom.
const observeCards = () => {};
addEventListener('keydown', (e) => {
  if (isExplore() || guideOpen() || document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey || e.target?.closest?.('input, select, textarea')) return;
  const step = { ArrowLeft: 1, PageDown: 1, ArrowRight: -1, PageUp: -1 }[e.code];
  if (e.code === 'Space' && !e.target?.closest?.('button')) { e.preventDefault(); return playToggle(); }
  if (e.code === 'Minus' || e.code === 'NumpadSubtract' || e.code === 'Equal' || e.code === 'NumpadAdd') { speedIx = THREE.MathUtils.clamp(speedIx + (/Minus|Subtract/.test(e.code) ? -1 : 1), 0, SPEEDS.length - 1); return showButtons(); }
  if (!step) return;
  e.preventDefault();
  const i = THREE.MathUtils.clamp(current + step, 0, STOPS.length - 1); if (i !== current) goStop(i);
});
tour.addEventListener('click', (e) => {
  if (e.target.closest('[data-play]')) return playToggle();
  const sp = e.target.closest('[data-speed]'); if (!sp) return;
  speedIx = THREE.MathUtils.clamp(speedIx + +sp.dataset.speed, 0, SPEEDS.length - 1); showButtons();
});
// phones: the card is a slim bar (title + previous / next); «التفاصيل» opens the text and the figures, for every stop
tour.addEventListener('click', (e) => {
  const t = e.target.closest('[data-card-toggle]'); if (!t) return;
  const open = document.body.classList.toggle('cards-open');
  document.querySelectorAll('[data-card-toggle]').forEach((b) => { b.setAttribute('aria-expanded', String(open)); b.textContent = open ? 'إخفاء' : 'التفاصيل'; });
  if (current >= 0) goStop(current);
});
tour.addEventListener('click', (e) => {
  const b = e.target.closest('[data-step]'); if (!b) return;
  goStop(THREE.MathUtils.clamp(current + +b.dataset.step, 0, STOPS.length - 1));
});
$('[data-go="0"]').addEventListener('click', (e) => { e.preventDefault(); setMode('tour'); goStop(0); });

/* ---------- modes ---------- */
// the visitor count floats over the tour; in explore it is one more section of the tools panel
function placeVisitors(explore) {
  const box = $('[data-visitors]'), panel = $('.tools__body');
  if (explore) panel.insertBefore(box, panel.children[1] || null);
  else $('.navpad').after(box);
}
function setMode(m) {
  const explore = m === 'explore';
  document.body.classList.toggle('explore', explore);
  document.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('is-on', b.dataset.mode === m));
  const tg = $('[data-mode-toggle]'); if (tg) { tg.innerHTML = explore ? '◂ الجولة' : '<span class="lbl-long">استكشاف حر ▸</span><span class="lbl-short">استكشاف</span>'; tg.setAttribute('aria-pressed', String(explore)); }
  if (explore) { setPlaying(false); drone = null; showNotes({}, 0); document.querySelectorAll('.stop.is-flying').forEach((el) => el.classList.remove('is-flying')); }
  placeVisitors(explore);
  controls.enableZoom = true; controls.enablePan = true;
  touchMode(explore);
  if (!explore) { stopMeasure(); if (current >= 0) goStop(current); }
  else { const inset = cardInset(); api.setOffset(inset.x, inset.y); }
  nearby?.update();
  api.dirty();
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-mode-toggle]')) return setMode(isExplore() ? 'tour' : 'explore');
  const b = e.target.closest('[data-mode], [data-mode-go]'); if (!b) return;
  setMode(b.dataset.mode || b.dataset.modeGo);
});
// the mouse works like a map in a game: drag with the left button to move over the ground, with the right button to
// turn round, the wheel to come closer or go back
controls.enableZoom = true; controls.enablePan = true; controls.screenSpacePanning = false;
controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
// touch like a map: in explore one finger moves around, two fingers turn, tilt and zoom; in the tour one finger turns
function touchMode() { controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE }; }
touchMode(false);
// a laptop's trackpad (client, 2026-11-29): two fingers sliding turn round and tilt the view (as in 3D apps on a Mac),
// a pinch comes closer or goes back, a click and drag moves over the ground, Shift + two fingers moves too. A mouse
// wheel still zooms. A trackpad is told by its fine, two-way scroll steps; once seen, it is remembered for a moment.
let padUntil = 0;
canvas.addEventListener('wheel', (e) => {
  if (e.ctrlKey) { e.preventDefault(); return; }                      // a pinch: the page itself must not zoom; the controls zoom the view
  const now = performance.now();
  const fine = e.deltaMode === 0 && (e.deltaX !== 0 || !Number.isInteger(e.deltaY) || Math.abs(e.deltaY) < 40);
  if (fine) padUntil = now + 400; else if (e.deltaMode !== 0 || Math.abs(e.deltaY) >= 100) padUntil = 0;
  if (now > padUntil) return;                                          // a mouse wheel: leave it to the controls (zoom)
  e.preventDefault(); e.stopImmediatePropagation();
  if (api.flying()) api.stopFly();
  // the scroll steps are only collected here; the frame loop below plays them out smoothly. Applied as they come, the
  // steps (one, two or none in a frame, at uneven times) made the whole view tremble while turning
  if (e.shiftKey) { pad.mx += e.deltaX; pad.my += e.deltaY; } else { pad.turn += e.deltaX; pad.tilt += e.deltaY; }
  api.redraw();
  canvas.dispatchEvent(new CustomEvent('viewer-took-over'));
}, { capture: true, passive: false });
const pad = { turn: 0, tilt: 0, mx: 0, my: 0 };
api.beforeFrame((dt) => {
  if (!pad.turn && !pad.tilt && !pad.mx && !pad.my) return;
  const k = 1 - Math.exp(-dt / 0.045), take = (key) => { let v = pad[key] * k; if (Math.abs(pad[key] - v) < 0.05) v = pad[key]; pad[key] -= v; return v; };
  const turn = take('turn'), tilt = take('tilt'), mx = take('mx'), my = take('my');
  const t = controls.target, off = camera.position.clone().sub(t);
  if (mx || my) {                                                      // move over the ground
    const f = t.clone().sub(camera.position).setY(0).normalize(), r = new THREE.Vector3(-f.z, 0, f.x);
    const kk = off.length() * 0.0016, mv = r.multiplyScalar(mx * kk).addScaledVector(f, -my * kk);
    camera.position.add(mv); t.add(mv);
  }
  if (turn || tilt) {                                                  // turn round (sideways) and tilt (up / down)
    const sph = new THREE.Spherical().setFromVector3(off);
    sph.theta += turn * 0.0042;
    sph.phi = THREE.MathUtils.clamp(sph.phi + tilt * 0.0032, 0.08, controls.maxPolarAngle);
    camera.position.copy(t).add(new THREE.Vector3().setFromSpherical(sph));
  }
  api.redraw();
});

/* ---------- camera pad: zoom, turn, top / tilted view, back to the scene (smooth, short flights) ---------- */
document.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => {
  const t = controls.target.clone(), off = camera.position.clone().sub(t), v = b.dataset.nav;
  if (v === 'home') {
    if (isExplore()) { const s = STOPS.findIndex((x) => /overview$/.test(x.id)); goStop(Math.max(0, s)); }
    else if (current >= 0) goStop(current);
    return;
  }
  if (v === 'in' || v === 'out') off.multiplyScalar(v === 'in' ? 0.62 : 1.6);
  if (v === 'left' || v === 'right') off.applyAxisAngle(new THREE.Vector3(0, 1, 0), (v === 'left' ? 1 : -1) * Math.PI / 6);
  if (v === 'tilt') {
    const d = off.length(), flat = Math.hypot(off.x, off.z) || 1, el = Math.asin(Math.min(1, off.y / d));
    const nel = el > 1.2 ? 0.55 : 1.45, dir = new THREE.Vector3(off.x / flat, 0, off.z / flat);
    off.copy(dir.multiplyScalar(Math.cos(nel) * d)).setY(Math.sin(nel) * d);
  }
  const d = off.length(); if (d < controls.minDistance || d > controls.maxDistance) off.setLength(THREE.MathUtils.clamp(d, controls.minDistance, controls.maxDistance));
  api.flyTo(t, t.clone().add(off), v === 'tilt' ? 900 : 450);
}));

/* ---------- day / night ---------- */
const tIn = $('[data-time]'), mIn = $('[data-month]');
let lightMode = 'day';
function applySun(mode) {
  const h = +tIn.value; $('[data-time-out]').textContent = `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
  const sunNow = api.setSun(h, +mIn.value);
  const night = api.isNight();
  // a button says which light it is; the time slider says it by the sun's height (afternoon = low sun after midday)
  if (typeof mode === 'string') lightMode = mode; else lightMode = night ? 'night' : h > 13 && sunNow.elevation < 26 ? 'afternoon' : 'day';
  mode = lightMode;
  document.querySelectorAll('[data-daynight]').forEach((b) => b.classList.toggle('is-on', b.dataset.daynight === mode));
  document.documentElement.dataset.scene = night ? 'night' : 'day';
}
// the afternoon: the hour when the sun stands 17° over the horizon in the chosen month (long shadows, golden light)
function afternoonHour() {
  const LAT = 24.95 * Math.PI / 180, day = [17, 47, 75, 105, 135, 162, 198, 228, 258, 288, 318, 344][+mIn.value];
  const decl = 23.44 * Math.PI / 180 * Math.sin(2 * Math.PI * (284 + day) / 365);
  const el = (h) => Math.asin(Math.sin(LAT) * Math.sin(decl) + Math.cos(LAT) * Math.cos(decl) * Math.cos((h - 12) * 15 * Math.PI / 180));
  let h = 15; while (h < 18.5 && el(h) > 17 * Math.PI / 180) h += 0.05;
  return Math.round(h * 4) / 4;
}
tIn.addEventListener('input', () => applySun()); mIn.addEventListener('change', () => { if (lightMode === 'afternoon') tIn.value = afternoonHour(); applySun(lightMode === 'night' ? undefined : lightMode); });
// day ⇄ night: hold a still of the old picture on top, change the scene underneath, then dissolve the still away. The
// button answers at once, and the dissolve is a CSS fade, so it stays smooth even if the new look takes a moment
const fade = $('[data-fade]');
let switching = 0, turn = 0;
// after the next paint; the timer covers background tabs, where frames come rarely or not at all
const painted = () => new Promise((res) => { requestAnimationFrame(() => setTimeout(res, 0)); setTimeout(res, 80); });
async function switchDayNight(which) {
  const toNight = which === 'night', mine = ++turn;
  if (which === lightMode && !fade.classList.contains('is-held')) return;
  document.querySelectorAll('[data-daynight]').forEach((b) => b.classList.toggle('is-on', b.dataset.daynight === which));
  clearTimeout(switching);
  api.snapshot(fade);
  fade.className = 'stage__fade is-held';
  await painted();                       // let the still and the button show first
  if (mine !== turn) return;             // tapped again meanwhile: the newer tap wins
  tIn.value = toNight ? 20 : which === 'afternoon' ? afternoonHour() : 14.25; applySun(which);
  api.renderNow();
  await painted();
  if (mine !== turn) return;
  fade.className = 'stage__fade is-fading';
  switching = setTimeout(() => { fade.className = 'stage__fade'; fade.width = fade.height = 0; }, 1100);
}
document.querySelectorAll('[data-daynight]').forEach((b) => b.addEventListener('click', () => switchDayNight(b.dataset.daynight)));
// phones: the top bar is one line, so only the current light shows; a tap on it moves on to the next (day → afternoon → night)
document.querySelector('.modes--dn')?.addEventListener('click', (e) => {
  const b = e.target.closest('[data-daynight]'); if (!b || !matchMedia('(max-width: 760px)').matches || !b.classList.contains('is-on')) return;
  e.stopPropagation();
  const all = [...document.querySelectorAll('[data-daynight]')];
  all[(all.indexOf(b) + 1) % all.length].click();
}, true);
tIn.value = 14.25; applySun('day');   // daytime is the default view, at the same hour as the Day button (early afternoon: clear sun, readable shadows)

/* ---------- explorer: go to, views ---------- */
const jump = $('[data-jump]');
const fillJump = () => { jump.innerHTML = '<option value="">اختر مكانًا…</option>' + STOPS.map((s, i) => (['accuracy', 'explore'].includes(s.id) || s.noJump ? '' : `<option value="${i}">${s.title.replace(/<[^>]+>/g, '')}</option>`)).join(''); };
fillJump();
jump.addEventListener('change', () => { if (jump.value !== '') goStop(+jump.value); });

let eye = false;
document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => {
  const t = controls.target.clone(); t.y = 0;
  const v = b.dataset.view;
  eye = v === 'eye';
  if (v === 'top') {
    const d = Math.max(90, camera.position.distanceTo(controls.target));
    api.flyTo(t, t.clone().add(new THREE.Vector3(0, d, 0.01)), 1200);
  } else if (v === '3d') {
    const d = Math.max(60, camera.position.distanceTo(controls.target));
    api.flyTo(t, t.clone().add(new THREE.Vector3(d * 0.35, d * 0.6, d * 0.7)), 1200);
  } else {
    const dir = t.clone().sub(camera.position).setY(0).normalize();
    if (dir.lengthSq() < 0.5) dir.set(0, 0, -1);
    const eyePos = t.clone().setY(HEIGHTS.eye);
    api.flyTo(eyePos.clone().addScaledVector(dir, 0.6), eyePos, 1500);
  }
}));

// keyboard camera (tour and explore): W A S D move over the ground, E / Q go in / out like the mouse wheel,
// arrows move too in explore (in the tour they scroll the cards), Shift = faster. Double-click walks to a point.
// Keys are read by their place on the keyboard (e.code), so they work on an Arabic layout too, where W types «ص».
// Only a field you type text into keeps them: after using a slider, list, checkbox or button they still move.
const keys = new Set();
const KEYMAP = { KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', KeyQ: 'q', KeyE: 'e', ShiftLeft: 'shift', ShiftRight: 'shift',
  ArrowUp: 'arrowup', ArrowDown: 'arrowdown', ArrowLeft: 'arrowleft', ArrowRight: 'arrowright' };
const TYPING = 'textarea, [contenteditable="true"], input:not([type]), input[type="text"], input[type="search"], input[type="number"]';
addEventListener('keydown', (e) => {
  const k = KEYMAP[e.code];
  if (!k || guideOpen() || document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey || e.target?.closest?.(TYPING)) return;
  if (k.startsWith('arrow') && e.target?.closest?.('input, select')) return;   // a focused slider or list keeps its arrows
  keys.add(k);
  if (k.length === 1) e.preventDefault();                                     // a focused list must not jump to a letter
});
addEventListener('keyup', (e) => keys.delete(KEYMAP[e.code]));
addEventListener('blur', () => keys.clear());
// once a choice is made in the panel, hand the keyboard back to the model (arrows included)
document.addEventListener('change', (e) => { if (e.target.matches('select, input[type="checkbox"]')) e.target.blur(); });
document.addEventListener('pointerup', (e) => { const el = e.target.closest?.('input[type="range"], [data-tools] button, .navpad button'); if (el) setTimeout(() => el.blur(), 0); });
// walking runs inside the model's own frame, before it is drawn: the move shows in the same frame, with the same time step
api.beforeFrame((dt) => {
  if (!keys.size || dt <= 0) return;
  const ex = isExplore();
  const f = controls.target.clone().sub(camera.position).setY(0).normalize();
  if (f.lengthSq() < 0.5) f.set(0, 0, -1);
  const r = new THREE.Vector3(-f.z, 0, f.x);
  const dist = camera.position.distanceTo(controls.target);
  const sp = (keys.has('shift') ? 3 : 1) * (camera.position.y < 4 ? 3.5 : Math.max(3.5, dist * 0.6));
  const mv = new THREE.Vector3();
  if (keys.has('w') || (ex && keys.has('arrowup'))) mv.add(f);
  if (keys.has('s') || (ex && keys.has('arrowdown'))) mv.sub(f);
  if (keys.has('d') || (ex && keys.has('arrowright'))) mv.add(r);
  if (keys.has('a') || (ex && keys.has('arrowleft'))) mv.sub(r);
  const zoom = (keys.has('q') ? 1 : 0) - (keys.has('e') ? 1 : 0);   // E in, Q out (like the wheel)
  if (!mv.lengthSq() && !zoom) return;
  if (api.flying()) api.stopFly();                                     // the keys take over from a camera flight
  if (mv.lengthSq()) { mv.normalize().multiplyScalar(sp * dt); camera.position.add(mv); controls.target.add(mv); }
  if (zoom) {
    const off = camera.position.clone().sub(controls.target);
    if (zoom < 0 && off.length() <= Math.max(controls.minDistance, 3)) {   // as close as zoom goes: E carries on forward
      const step = f.clone().multiplyScalar((keys.has('shift') ? 3 : 1) * 3.5 * dt);
      camera.position.add(step); controls.target.add(step);
    } else {
      const d = THREE.MathUtils.clamp(off.length() * Math.exp(zoom * dt * (keys.has('shift') ? 2.4 : 1.2)), controls.minDistance, controls.maxDistance);
      camera.position.copy(controls.target).add(off.setLength(d));
    }
  }
  api.redraw();
});
canvas.addEventListener('dblclick', (e) => {
  if (!isExplore() || measuring) return;
  const p = api.groundAt(e.clientX, e.clientY); if (!p) return;
  if (eye || camera.position.y < 4) {
    const dir = p.clone().sub(camera.position).setY(0).normalize();
    const eyePos = p.clone().setY(HEIGHTS.eye);
    api.flyTo(eyePos.clone().addScaledVector(dir, 0.6), eyePos, 1400);
  } else {
    const off = camera.position.clone().sub(controls.target);
    api.flyTo(p, p.clone().add(off.multiplyScalar(0.6)), 1000);
  }
});

/* ---------- measuring ---------- */
let measuring = false, pending = null;
const measures = [];
const mBtn = $('[data-measure]'), mHint = $('[data-measure-hint]');
const HINT = `اضغط على نقطتين على الأرض. جرّب ملعب البادل: ستقرأ ${M('10.02 × 20.00')}.`;
mHint.innerHTML = HINT;
function stopMeasure() { measuring = false; pending = null; mBtn.setAttribute('aria-pressed', 'false'); document.body.classList.remove('measuring'); mHint.innerHTML = HINT; }
mBtn.addEventListener('click', () => {
  if (measuring) return stopMeasure();
  measuring = true; pending = null; mBtn.setAttribute('aria-pressed', 'true'); document.body.classList.add('measuring');
  mHint.textContent = 'اضغط على النقطة الأولى…';
});
$('[data-measure-clear]').addEventListener('click', () => { api.measure.clear(); measures.splice(0).forEach((m) => m.el.remove()); pending = null; });
let down = null;
canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
canvas.addEventListener('pointerup', (e) => {
  if (!measuring || !down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) return;
  const p = api.groundAt(e.clientX, e.clientY); if (!p) return;
  api.measure.mark(p);
  if (!pending) { pending = p; mHint.textContent = 'والآن النقطة الثانية…'; return; }
  api.measure.line(pending, p);
  const d = pending.distanceTo(p.clone().setY(pending.y));
  const el = document.createElement('span'); el.className = 'measure-tag'; el.innerHTML = M(fmt(d));
  labelsEl.append(el);
  measures.push({ el, mid: pending.clone().lerp(p, 0.5).setY(0.3) });
  mHint.innerHTML = `آخر قياس: ${M(fmt(d))}. اضغط مجددًا لبدء قياس جديد.`;
  pending = null; api.dirty();
});

/* ---------- layers ---------- */
const LAYERS = [['ground', 'الأرضية'], ['buildings', 'المباني'], ['trees', 'الأشجار والنخيل'], ['shrubs', 'الشجيرات'], ['lights', 'الإنارة'],
  ['furniture', 'الجلسات والحاويات'], ['sport', 'الملاعب'], ['play', 'ألعاب الأطفال'], ['curbs', 'البردورات'], ['people', 'أشخاص (للمقارنة)'],
  ['place', 'أسماء الأماكن'], ['road', 'أسماء الطرق'], ['event', 'الفعالية'], ['motion', 'الحركة'], ['traffic', 'السيارات المتحركة'], ['route', 'مسار الوصول والمواقف']];
const layerState = Object.fromEntries(LAYERS.map(([k]) => [k, k === 'motion' ? api.motionOn() : k !== 'road' && k !== 'route']));
$('[data-layers]').innerHTML = LAYERS.map(([k, t]) => `<label><input type="checkbox" data-layer="${k}" ${layerState[k] ? 'checked' : ''}> ${t}</label>`).join('');
$('[data-layers]').addEventListener('change', (e) => {
  const k = e.target.dataset.layer; layerState[k] = e.target.checked;
  if (k === 'place' || k === 'road') show[k] = e.target.checked;
  else if (k === 'motion') api.setMotion(e.target.checked);
  else if (k === 'event') { const on = document.querySelector('[data-scene-set].is-on')?.dataset.sceneSet; for (const id in eventLayers) api.show(`event-${id}`, e.target.checked && id === on); }
  else { api.show(k, e.target.checked); if (k === 'lights') api.show('pools', e.target.checked); }
  api.dirty();
});
$('[data-fold]').addEventListener('click', (e) => {
  const t = $('[data-tools]'); t.classList.toggle('is-folded');
  e.currentTarget.setAttribute('aria-expanded', String(!t.classList.contains('is-folded')));
  const inset = cardInset(); api.setOffset(inset.x, inset.y);
});

/* ---------- HUD: coordinates, scale bar, minimap, compass ---------- */
const coordEl = $('[data-coord]');
canvas.addEventListener('pointermove', (e) => {
  if (!isExplore()) return;
  const p = api.groundAt(e.clientX, e.clientY); if (!p) return;
  const { E, N } = toEN(p.x, p.z);
  coordEl.textContent = `E ${fmt(E)} · N ${fmt(N)}`;
});
const R = park.region, RW = R.x1 - R.x0, RD = R.z1 - R.z0;
const mm = $('[data-minimap]'), mmc = $('[data-minimap-canvas]');
mm.style.aspectRatio = `${RW} / ${RD}`;
const mmXY = (x, z, w, h) => [((x - R.x0) / RW) * w, ((z - R.z0) / RD) * h];
mm.addEventListener('click', (e) => {
  const r = mm.getBoundingClientRect();
  const p = new THREE.Vector3(R.x0 + ((e.clientX - r.left) / r.width) * RW, controls.target.y, R.z0 + ((e.clientY - r.top) / r.height) * RD);
  api.flyTo(p, p.clone().add(camera.position.clone().sub(controls.target)), 1200);
});
let hudTick = 0;
function hud() {
  if (!isExplore() || hudTick++ % 2) return;
  const w = mm.clientWidth, h = mm.clientHeight, dpr = Math.min(2, devicePixelRatio);
  if (mmc.width !== Math.round(w * dpr)) { mmc.width = Math.round(w * dpr); mmc.height = Math.round(h * dpr); }
  const g = mmc.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
  const corners = [[0, 70], [innerWidth, 70], [innerWidth, innerHeight], [0, innerHeight]].map(([x, y]) => api.groundAt(x, y));
  if (corners.every(Boolean) && corners.every((p) => p.distanceTo(controls.target) < 2000)) {
    g.beginPath(); corners.forEach((p, i) => { const [x, y] = mmXY(p.x, p.z, w, h); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath();
    g.fillStyle = 'rgba(255,255,255,.18)'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.2; g.stroke();
  }
  const [cx, cy] = mmXY(camera.position.x, camera.position.z, w, h), [tx, ty] = mmXY(controls.target.x, controls.target.z, w, h);
  g.strokeStyle = '#e4572e'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(tx, ty); g.stroke();
  g.fillStyle = '#e4572e'; g.beginPath(); g.arc(cx, cy, 3.5, 0, 7); g.fill();
  const ins = cardInset().x;
  const a = api.groundAt(innerWidth / 2 + ins, innerHeight / 2), b = api.groundAt(innerWidth / 2 + ins + 100, innerHeight / 2);
  if (a && b) {
    const mPerPx = a.distanceTo(b) / 100, target = mPerPx * 70, pow = 10 ** Math.floor(Math.log10(target));
    const nice = [1, 2, 5, 10].map((k) => k * pow).find((v) => v >= target * 0.7) || pow * 10;
    $('[data-scalebar]').style.width = `${nice / mPerPx}px`;
    $('[data-scalebar-txt]').innerHTML = nice >= 1 ? M(nice) : `${n(Math.round(nice * 100))} سم`;
  }
  const f = controls.target.clone().sub(camera.position).setY(0);
  $('[data-compass]').style.transform = `rotate(${-Math.atan2(f.x, -f.z)}rad)`;
}
$('[data-compass]').addEventListener('click', () => {
  const t = controls.target.clone(), d = camera.position.distanceTo(t), y = camera.position.y - t.y;
  api.flyTo(t, t.clone().add(new THREE.Vector3(0, y, Math.sqrt(Math.max(1, d * d - y * y)))), 900);
});

/* ---------- start ---------- */
addEventListener('resize', () => { if (current >= 0 && !isExplore()) goStop(current, { instant: true }); });
/* ---------- park / event switch ---------- */
// how many visitors: the base crowd of the plan plus a reserve the client can bring in
const vBox = $('[data-visitors]'), vRange = $('[data-visitors-range]'), vOut = $('[data-visitors-out]');
const extraOf = {};
function showVisitors() {
  const life = activeEvent && lives[activeEvent];
  vBox.hidden = !life;
  if (!life) return;
  vRange.max = life.max - life.base; vRange.value = extraOf[activeEvent] || 0;
  vOut.innerHTML = `${n(fmt(life.setExtra(+vRange.value), 0))} زائر`;
}
vRange.addEventListener('input', () => {
  const life = activeEvent && lives[activeEvent]; if (!life) return;
  extraOf[activeEvent] = +vRange.value;
  vOut.innerHTML = `${n(fmt(life.setExtra(+vRange.value), 0))} زائر`;
});
let lifeErrors = 0;
api.addTicker((dt, t) => {
  if (!activeEvent || !lives[activeEvent] || layerState.event === false) return;
  try { lives[activeEvent].tick(dt, t); } catch (err) { if (lifeErrors++ < 3) console.error(err); }   // never let the animation stop the picture
});
const eventLayers = {}, lives = {};
// the walking crowd goes round this event's kids games (their places changed after the walking map was made)
function kidsClear(walk, e) {
  const cost = walk.cost.slice(), RADIUS = { maze: [4.1, 3.1], accuracy: [1.7, 1.2], speed: [1.35, 0.85], roundTable: [1.3, 1.3], miniTipi: [0.9, 0.9], tipi: [1.6, 1.6], poufRug: [1.4, 1.1] };
  for (const it of e.items) {
    const half = RADIUS[it.t]; if (!half) continue;
    const a = ['maze', 'accuracy', 'speed'].includes(it.t) ? it.a : 0, c = Math.cos(a), s = Math.sin(a);
    for (let u = -half[0]; u <= half[0]; u += 0.25) for (let v = -half[1]; v <= half[1]; v += 0.25) {
      const i = Math.floor((it.x + c * u - s * v - walk.x0) * walk.px), j = Math.floor((it.z + s * u + c * v - walk.z0) * walk.px);
      if (i >= 0 && j >= 0 && i < walk.w && j < walk.h) cost[j * walk.w + i] = 0;
    }
  }
  for (const it of e.items) {
    if (it.t !== 'barrier' || !it.open) continue;   // an open ground: its wooden fence closed all round but for its gaps
    it.pts.forEach((a, k) => {
      const b = it.pts[(k + 1) % it.pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for (let t = 0; t <= L; t += 0.25) {
        const x = a[0] + (b[0] - a[0]) * t / L, z = a[1] + (b[1] - a[1]) * t / L;
        if (it.gaps.some(([gx, gz, gw]) => Math.hypot(x - gx, z - gz) < gw / 2)) continue;
        const i = Math.floor((x - walk.x0) * walk.px), j = Math.floor((z - walk.z0) * walk.px);
        if (i >= 0 && j >= 0 && i < walk.w && j < walk.h) cost[j * walk.w + i] = 0;
      }
    });
  }
  for (const it of e.items) {
    if (it.t !== 'barrier' || it.open) continue;   // an open ground (the fitness court) is walked into by its gate
    const xs = it.pts.map((p) => p[0]), zs = it.pts.map((p) => p[1]);
    const inside = (x, z) => { let c = false; it.pts.forEach(([ax, az], i) => { const [bx, bz] = it.pts.at(i - 1); if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) c = !c; }); return c; };
    for (let z = Math.min(...zs) - 0.3; z <= Math.max(...zs) + 0.3; z += 0.25) for (let x = Math.min(...xs) - 0.3; x <= Math.max(...xs) + 0.3; x += 0.25) {
      if (![[0, 0], [0.3, 0], [-0.3, 0], [0, 0.3], [0, -0.3]].some(([u, v]) => inside(x + u, z + v))) continue;
      const i = Math.floor((x - walk.x0) * walk.px), j = Math.floor((z - walk.z0) * walk.px);
      if (i >= 0 && j >= 0 && i < walk.w && j < walk.h) cost[j * walk.w + i] = 0;
    }
  }
  return { ...walk, cost };
}
let activeEvent = null;
const preparing = {};   // one build per event: a second call while the first is still building waits for it (it built the event twice)
function prepareEvent(e) { return (preparing[e.id] ||= buildOnce(e)); }
async function buildOnce(e) {
  if (eventLayers[e.id]) return;
  const built = await buildEvent(api, e);
  eventLayers[e.id] = built.group;
  api.show(`event-${e.id}`, false);
  const walk = await walkMap;
  if (walk) lives[e.id] = startLife(api, built, e, kidsClear(walk, e));
}
let sceneTurn = 0;
async function setScene(which, { stop = 0, instant = false } = {}) {
  const e = EVENTS.find((x) => x.id === which), mine = ++sceneTurn;
  if (!instant) {   // hold the old picture, change underneath, dissolve (as for day and night)
    clearTimeout(switching); api.snapshot(fade); fade.className = 'stage__fade is-held'; await painted();
    if (mine !== sceneTurn) return;
  }
  activeEvent = e ? e.id : null;
  inspect?.clear();
  setObstacles(activeEvent);
  document.querySelectorAll('[data-scene-set]').forEach((b) => b.classList.toggle('is-on', b.dataset.sceneSet === (e ? e.id : 'park')));
  STOPS = e ? EVENT_STOPS[e.id] : PARK_STOPS;
  if (e && !eventLayers[e.id]) { await prepareEvent(e); api.warmUp(); }
  showVisitors();
  for (const id in eventLayers) api.show(`event-${id}`, Boolean(e) && id === e.id && layerState.event !== false);
  const isEvent = Boolean(e);
  // during an event the arrival route is drawn on the roads, and visitors keep out of the bays already filled
  // the arrival lanes stay off the picture unless asked for (layers panel)
  api.show('route', layerState.route === true);
  traffic.setFixed(e ? e.items.filter((i) => i.t === 'car') : []);
  traffic.reset();
  renderCards(); observeCards(); makeTags(); fillJump(); setPlaying(false);
  current = -1;
  goStop(stop, { instant: true });
  if (!instant) { api.renderNow(); await painted(); fade.className = 'stage__fade is-fading'; switching = setTimeout(() => { fade.className = 'stage__fade'; fade.width = fade.height = 0; }, 1100); }
}
document.querySelectorAll('[data-scene-set]').forEach((b) => b.addEventListener('click', () => { if (isExplore()) setMode('tour'); setScene(b.dataset.sceneSet); }));

// click an event item: its pictures, full size and how many (inspect.js, catalog.js)
const inspect = setupInspect({
  api, canvas,
  current: () => ({ ev: EVENTS.find((x) => x.id === activeEvent) || null, group: activeEvent && layerState.event !== false ? eventLayers[activeEvent] : null }),
  busy: () => measuring || photoTool.isOpen(),
});
nearby = setupNearby({ api, inspect, current: () => ({ ev: EVENTS.find((x) => x.id === activeEvent) || null, group: activeEvent && layerState.event !== false ? eventLayers[activeEvent] : null }),
  stops: () => STOPS, stopIndex: () => current, isExplore, goStop: (i) => { if (isExplore()) setMode('tour'); setPlaying(false); goStop(i); } });
if (new URLSearchParams(location.search).has('debug')) window.__park = { api, lives, eventLayers, setScene, traffic, VIEW, goStop, stops: () => STOPS, drone: () => drone, step: (dt) => droneTick(dt), playToggle, shot, inspect, nearby, EVENTS };   // for testing
const hash = location.hash.slice(1);
const evHit = EVENTS.find((e) => hash === e.id || EVENT_STOPS[e.id].some((s) => s.id === hash));
// both events are built while the page loads, so switching later is instant
for (const e of EVENTS) { boot.to(97, 99, `تجهيز ${e.name}`); await prepareEvent(e); }
{ // lines that stay straight at a slant (client, 2026-11-29: court lines, kerbs, road marks): full anisotropic filtering
  const top = api.renderer.capabilities.getMaxAnisotropy(), seen = new Set();
  api.scene.traverse((o) => { for (const m of [].concat(o.material || [])) for (const k of ['map', 'emissiveMap', 'normalMap', 'roughnessMap', 'alphaMap']) { const t = m[k]; if (t && !seen.has(t) && t.anisotropy < top) { seen.add(t); t.anisotropy = top; t.needsUpdate = true; } } });
}
api.warmUp();
// the site opens on «روح الفرسان» (client, 2026-11-29); the bare park only when a link asks for one of its slides
if (evHit) await setScene(evHit.id, { stop: Math.max(0, EVENT_STOPS[evHit.id].findIndex((s) => s.id === hash)), instant: true });
else if (hash && PARK_STOPS.some((s) => s.id === hash)) goStop(Math.max(0, STOPS.findIndex((s) => s.id === hash)), { instant: true });
else await setScene('ruh', { stop: 0, instant: true });
sceneShown();
