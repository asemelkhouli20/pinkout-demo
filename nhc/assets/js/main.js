// Page logic: the scroll tour of the park (one card per stop, the camera flies there), the explorer (free camera,
// measuring, sun / night, layers, minimap, survey coordinates) and the HTML labels over the model.
import { createScene, HEIGHTS } from './scene.js?v=45';
import { buildEvent } from './event3d.js?v=14';
import { startLife } from './life.js?v=4';

const $ = (s, el = document) => el.querySelector(s);
const coarse = matchMedia('(pointer: coarse)').matches;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = (n, d = 2) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

const park = await fetch('assets/park/park.json', { cache: 'no-cache' }).then((r) => r.json());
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
  img.src = `assets/park/${park.paving.level.file}?v=${Date.now() % 1e7}`;
});
// empty land inside the sheet (tools/void.py): no plan there, the surrounding neighbourhood continues instead
park.voidMap = await new Promise((res) => {
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, img.width, img.height).data, on = new Uint8Array(img.width * img.height);
    for (let k = 0; k < on.length; k++) on[k] = d[k * 4] > 127 ? 1 : 0;
    res({ w: img.width, h: img.height, on, img, pxPerMetre: 2 });
  };
  img.onerror = () => res(null);
  img.src = `assets/park/void.png?v=${Date.now() % 1e7}`;
});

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
  { id: 'fitness', kicker: '05 · رياضة', title: 'منطقة اللياقة الخارجية', at: [-50, -84], size: 42, az: 165, el: 32,
    text: 'أرضية مطاطية رمادية مزرقّة بدوائر برتقالية، وأجهزة تمارين باللونين البرتقالي والأخضر. الأرضية مطابقة للمخطط، أما مواقع الأجهزة فتقريبية.',
    facts: () => [[`${n('1,089.68')} م²`, 'مساحة منطقة اللياقة (من المخطط)'], [n(park.fitness.length), 'أجهزة (مواقع تقريبية)']] },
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
    res({ w: img.width, h: img.height, px: EVJ.walk.pxPerMetre, x0: park.region.x0, z0: park.region.z0, cost });
  };
  img.onerror = () => res(null);
  img.src = `assets/park/${EVJ.walk.file}`;
}) : Promise.resolve(null);
// what each zone is, in the deck's words and numbers
const ZONE_TEXT = {
  ruh: {
    entrance: ['بوابة كبار الزوار VIP: بوابة بعرض 6 م وارتفاع 3 م، وممر استقبال بسجادة حمراء بين جداريتين بارتفاع 3 م، وكاونتر استقبال بطول 3 م — على الممشى الغربي في الفتحة بين قسمي المواقف، تُفتح البوابة على المواقف، مع لوحات «مواقف كبار الزوار» في القسم الجنوبي.', [[M('6 × 3'), 'البوابة'], [M('3 × 0.7 × 1.1'), 'كاونتر الاستقبال'], ['VIP', 'مواقف كبار الزوار']]],
    foodtrucks: ['ساحة الفود ترك: القسم الشمالي من مواقف الممشى الغربي (جهة مضمار الجري) مخصص لعربات الطعام، كل عربة في المواقف ونافذة البيع على الممشى، وأمامها طاولات بمظلات وحبال إضاءة.', null],
    parking: ['المواقف: القسم الجنوبي من مواقف الممشى الغربي (جهة مركز المبيعات) يبقى مواقف للزوار، وأقرب صفوفه إلى البوابة لكبار الزوار.', null],
    kids: ['منطقة الأطفال 25 × 20 م حول منطقة الألعاب، بسياج مطبوع وبوابة «منطقة الأطفال». بداخلها: «قوة السرعة» و«قوة الدقة» ومتاهة «قوة الحركة». للأعمار 4 – 11 سنة.', [[M('25 × 20'), 'المنطقة'], [M('8 × 6'), 'المتاهة'], [M('3 × 2'), 'جدار الدقة'], [n('4 – 11'), 'سنة']]],
    market: ['صف من الأكشاك مقاس 2 × 2 × 2.5 م على طول الممشى المؤدي إلى مركز المبيعات: منتجات محلية، أزياء، حرف يدوية، أطعمة ومشروبات، ومساحات للرعاة (الصفحة 16).', null],
    padel: ['بطولة البادل على الملعبين بهوية روح الفرسان: أكثر من 190 لاعبًا من الرجال على 9 أيام، مع أعلام ومدرج صغير للجمهور.', [[n('190+'), 'لاعبًا'], [n('2'), 'ملعبان'], [n('9'), 'أيام']]],
    football: ['بطولة كرة القدم السداسية على الملعب الخماسي: 48 فريقًا و96 لاعبًا على 9 أيام، ويوم التتويج في اليوم التاسع.', [[n('48'), 'فريقًا'], [n('96'), 'لاعبًا'], [n('6×6'), 'كرة قدم سداسية']]],
    baloot: ['بطولة البلوت: 4 طاولات لعب بكراسٍ رمادية وخلفية مطبوعة، على المسطح الأخضر شمال مركز المبيعات. 31 مباراة على 9 أيام.', [[n('4'), 'طاولات'], [n('31'), 'مباراة']]],
    stage: ['المسرح الروماني: مسرح بعرض 14 م وعمق 4 م وشاشة بارتفاع 4 م، مواجه لمدرج الجلوس. برنامج يومي من 5 مساءً حتى منتصف الليل، و9 ليالٍ عالمية للعروض الثقافية.', [[M('14 × 4'), 'المسرح'], [M('4'), 'ارتفاع الشاشة'], [n('9'), 'ليالٍ عالمية']]],
  },
  winter: {
    entrance: ['بوابة كبار الزوار VIP على الممشى الغربي بين قسمي المواقف، بنفس الهياكل المعاد استخدامها من روح الفرسان (الصفحتان 44، 48)، والدخول مجاني لجميع الزوار.', [[M('6 × 3'), 'البوابة'], ['VIP', 'مواقف كبار الزوار']]],
    kids: ['منطقة الأطفال الشتوية داخل نفس السياج 25 × 20 م: ورش الرسم والتلوين و«إبداعات صغيرة»، بطاولات أنشطة وخيام خشبية صغيرة (الصفحة 58).', [[M('25 × 20'), 'المنطقة']]],
    market: ['أكشاك 2 × 2 × 2.5 م بكسوة شتوية: المأكولات العالمية، وأكواخ خشبية بأسقف مكسوة بالثلج للمشروبات الساخنة، وبوتيكات، وحبال إضاءة فوق الممشى، وركن تصوير مع رجل الثلج (الصفحات 60، 61، 67).', null],
    stage: ['المسرح بكسوة شتوية، وأمامه جلسات مجالس على المسطح: سجاد وطاولات منخفضة ومساند وفوانيس ومدافئ، مع عازف عود وفرقة سامري ودوسري وحائلي (الصفحات 59، 68، 69).', [[M('14 × 4'), 'المسرح']]],
    tents: ['خيام الجلسات العائلية: خيمتان مخروطيتان بقماش أبيض طبيعي وهيكل خشبي، بداخلهما سجادة وطاولة منخفضة ومخدات وإضاءة دافئة، على المسطح البيضاوي (الصفحة 70).', [[n('2'), 'خيمتان']]],
    cinema: ['السينما المفتوحة «SNOW SCREEN»: شاشة 8 × 4.5 م ومقاعد بين باغ على المسطح الأخضر (الصفحة 65).', [[M('8 × 4.5'), 'الشاشة']]],
    games: ['الألعاب الحركية: لوح سهام عملاق، وطاولات هوكي هوائي، وسلال كرة السلة، وملعب جولف مصغّر (الصفحة 62).', null],
    foodtrucks: ['ساحة الفود ترك الشتوية في القسم الشمالي من مواقف الممشى الغربي: شوكولاتة ساخنة وشاي كرك وشوربات وكريب، بطاولات ومظلات وحبال إضاءة.', null],
    parking: ['المواقف: القسم الجنوبي من مواقف الممشى الغربي يبقى مواقف للزوار، وأقربه إلى البوابة لكبار الزوار.', null],
    workshops: ['ورش العمل تحت برجولة خشبية: حياكة الأيس كاب وصناعة الأساور (الصفحة 63).', [[M('6 × 4'), 'البرجولة']]],
  },
};
const EVENT_INTRO = {
  ruh: { text: 'تجربة مجتمعية شبابية تنبض بالحماس والمنافسة، تجمع سكان وزوار وجهة الفرسان عبر البطولات الرياضية وتحديات المشاهير والجمهور. سبع مناطق، كلٌّ في موقعها من مخطط الفعالية (الصفحة 40).', facts: (e) => [[n(e.zones.length), 'مناطق'], [n(e.items.filter((i) => i.t === 'kiosk').length), 'كشكًا'], [n('3'), 'بطولات'], [n(e.people.length), 'زائرًا في النموذج']] },
  winter: { text: 'تجربة شتوية تنبض بالدفء والمرح لإحياء المساحات المجتمعية في وجهات NHC. أُعيد استخدام البوابة والكاونتر والمسرح والأكشاك من روح الفرسان بكسوة جديدة، لخفض التكلفة والهدر (الصفحة 48).', facts: (e) => [[n(e.dates), 'المدة'], [n('75,000'), 'زائر'], [n(e.items.filter((i) => i.t === 'kiosk').length), 'كشكًا'], [n(e.zones.length), 'مناطق']] },
};
const EVENT_STOPS = {};
for (const e of EVENTS) {
  const T = ZONE_TEXT[e.id] || {};
  const azTo = (from, to) => Math.atan2(to[0] - from[0], to[1] - from[1]) * 180 / Math.PI;
  const stops = [{ id: `${e.id}-overview`, ev: true, noTag: true, kicker: `فعالية · ${e.dates}`, title: e.name, h1: true, at: [8, -40], size: 175, az: -20, el: 50, text: EVENT_INTRO[e.id].text, facts: () => EVENT_INTRO[e.id].facts(e), hint: true }];
  for (const z of e.zones) {
    const [text, facts] = T[z.id] || ['', null];
    const view = z.id === 'stage' ? { az: azTo(z.stage, z.faceTo) + 20, el: 22 } : z.id === 'market' ? { az: 60, el: 30 } : z.id === 'entrance' ? { az: azTo(z.centre, [0, -20]), el: 28 } : z.id === 'foodtrucks' ? { az: azTo(z.centre, [0, -20]) - 25, el: 30 } : { az: 30, el: 34 };
    stops.push({ id: `${e.id}-${z.id}`, ev: true, kicker: `${z.n ? z.n + ' · ' : ''}${e.name}`, title: z.name, at: z.centre, size: z.size, ...view, text,
      facts: () => facts || (z.id === 'market' ? [[n(z.kiosks), 'كشكًا'], [M('2 × 2 × 2.5'), 'الكشك'], [M(fmt(z.width, 1)), 'عرض الممشى']] : z.id === 'foodtrucks' ? [[n(z.trucks), 'عربة طعام'], [M('6.4 × 2.4'), 'العربة']] : z.id === 'parking' ? [[n(e.items.filter((i) => i.t === 'car').length), 'سيارة في النموذج']] : []) });
  }
  stops.push({ id: `${e.id}-plan`, ev: true, noTag: true, noJump: true, kicker: 'الخطة', title: 'مقترح قابل للتعديل', at: [8, -40], size: 150, az: 0, el: 89,
    text: 'المواقع من خرائط العرض، والمقاسات من رسوماته. كل عنصر وُضع آليًا على الأرض المناسبة وبعيدًا عن الأشجار والأعمدة والمقاعد والأحواض. للتعديل: غيّر المقاسات أو الأعداد في <code dir="ltr">tools/events.py</code> وأعد التشغيل. وفي وضع الاستكشاف يمكنك قياس أي مسافة.',
    facts: () => [], cta: true });
  EVENT_STOPS[e.id] = stops;
}
let STOPS = PARK_STOPS;
let scRect = null; const sc = () => scRect;

/* ---------- build the tour cards ---------- */
const tour = $('[data-tour]');
function renderCards() {
  tour.innerHTML = '';
  STOPS.forEach((s, i) => {
    const sec = document.createElement('section');
    sec.className = 'stop'; sec.id = s.id; sec.dataset.i = i;
    const facts = s.facts().map(([b, t], k, all) => `<li class="${all.length % 2 && k === all.length - 1 ? 'wide' : ''}"><b>${b}</b><span>${t}</span></li>`).join('');
    const heights = s.heights ? `<table class="heights">${[
      ['البردورات', HEIGHTS.curb], ['مركز المبيعات (من الصور)', HEIGHTS.salesCenter], ['الفلل', HEIGHTS.villa], ['المسجد / المئذنة', `${HEIGHTS.mosque} / ${HEIGHTS.minaret}`], ['أعمدة إنارة الحديقة', HEIGHTS.pole],
      ['الكشافات', HEIGHTS.flood], ['الإنارة الأرضية', HEIGHTS.bollard], ['الجلسات الحجرية / المقاعد', `${HEIGHTS.seatWall} / ${HEIGHTS.bench}`], ['سياج الملعب', HEIGHTS.fence],
      ['مظلات الظل', HEIGHTS.sail], ['الأشجار', '≈ 3.5 – 6'], ['الأشخاص (للمقارنة)', HEIGHTS.person]].map(([a, b]) => `<tr><td>${a}</td><td>${M(b)}</td></tr>`).join('')}</table>
      <p>يمكن تعديل أيّ منها في <code dir="ltr">assets/js/scene.js</code> (HEIGHTS) عند توفر المناسيب الحقيقية.</p>` : '';
    sec.innerHTML = `<article class="card">
        <div class="card__head">
          <div><p class="card__kicker">${s.kicker}</p>
          ${s.h1 ? `<h1>${s.title}</h1>` : `<h2>${s.title}</h2>`}</div>
          <button type="button" class="card__toggle" data-card-toggle aria-expanded="false">التفاصيل</button>
        </div>
        <div class="card__body">
        <p>${s.text}</p>
        ${facts ? `<ul class="facts">${facts}</ul>` : ''}
        ${heights}
        ${['overview', 'accuracy', 'explore'].includes(s.id) || s.ev ? '' : '<p class="inview" data-inview></p>'}
        ${s.cta ? '<p><button type="button" class="btn btn--primary" data-mode-go="explore">افتح وضع الاستكشاف ←</button></p>' : ''}
        ${s.hint ? '<p class="scroll-hint">مرّر للتجول في الحديقة، أو افتح وضع الاستكشاف</p>' : ''}
        </div>
        <div class="card__nav">
          <button type="button" class="btn" data-step="-1" ${i === 0 ? 'disabled' : ''}>→ السابق</button>
          <span class="count" dir="ltr">${String(i + 1).padStart(2, '0')} / ${STOPS.length}</span>
          <button type="button" class="btn" data-step="1" ${i === STOPS.length - 1 ? 'disabled' : ''}>التالي ←</button>
        </div>
      </article>`;
    tour.append(sec);
  });
}

/* ---------- the scene ---------- */
const canvas = $('[data-canvas]');
let api;
try {
  api = createScene(canvas, park, {
    coarse,
    onProgress: (p) => {
      $('[data-loader-bar]').style.width = `${Math.round(p * 100)}%`;
      $('[data-loader-pct]').textContent = `${Math.round(p * 100)}%`;
      if (p >= 0.999) $('[data-loader]').classList.add('is-done');
    },
  });
} catch (err) {
  console.error(err);
  $('[data-loader]').innerHTML = '<p>العرض ثلاثي الأبعاد غير متاح على هذا الجهاز.<br><a href="assets/park/ground_lo.jpg">افتح مخطط الحديقة</a></p>';
  throw err;
}
setTimeout(() => $('[data-loader]').classList.add('is-done'), 9000);
const { THREE, camera, controls } = api;
scRect = api.salesCenter;
renderCards();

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
  return innerWidth > 900 ? { x: sideShift(r), y: 0 } : { x: 0, y: Math.min(r.height, innerHeight * 0.5) / 2 };
}
function shot(s) {
  if (s.eye) {
    const [[ax, az], [bx, bz]] = s.eye, d = new THREE.Vector3(bx - ax, 0, bz - az).normalize();
    return { pos: new THREE.Vector3(ax, HEIGHTS.eye, az), target: new THREE.Vector3(ax, 1.45, az).addScaledVector(d, 6) };
  }
  const target = new THREE.Vector3(s.at[0], 0, s.at[1]);
  const inset = cardInset();
  const availW = innerWidth - Math.abs(inset.x) * 2, availH = innerHeight - inset.y * 2 - 70;
  const fitH = (s.size / 2) / Math.tan(camera.fov / 2 * DEG);
  const dist = fitH * Math.max(1, availH / availW) * (innerHeight / availH) * 0.95;
  const el = Math.min(s.el, 88.5) * DEG, az = s.az * DEG;
  const pos = target.clone().add(new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(dist));
  return { target, pos };
}

let current = -1;
function goStop(i, { instant = false } = {}) {
  const s = STOPS[i]; if (!s) return;
  current = i;
  document.querySelectorAll('.stop').forEach((el) => el.classList.toggle('is-active', +el.dataset.i === i));
  const inset = cardInset(); api.setOffset(inset.x, inset.y);
  const { target, pos } = shot(s);
  api.flyTo(target, pos, instant || reduced ? 1 : 1700);
  tags.forEach((t) => t.el.classList.toggle('is-on', t.stop === i));
  const iv = document.querySelector(`.stop[data-i="${i}"] [data-inview]`);
  if (iv) iv.innerHTML = inView(s);
  if (!isExplore()) history.replaceState(null, '', `#${s.id}`);
}
function inView(s) {
  const r = s.size / 2, [cx, cz] = s.at;
  const cnt = (list) => list.filter((p) => (p[0] - cx) ** 2 + (p[1] - cz) ** 2 <= r * r).length;
  const nSeat = (list) => list.filter((q) => (q.poly[0][0] - cx) ** 2 + (q.poly[0][1] - cz) ** 2 <= r * r).length;
  const parts = [[cnt(park.trees) + cnt(park.palms), 'أشجار'], [cnt(park.shrubs), 'شجيرات'], [cnt(park.poles), 'أعمدة إنارة'], [cnt(park.bollards), 'إنارة أرضية'], [nSeat(benches), 'مقاعد'], [nSeat(walls), 'جلسات حجرية'], [cnt(park.bins), 'حاويات']].filter(([v]) => v > 0);
  return parts.length ? `ضمن ${M(fmt(r, 0))} من هذه النقطة: ${parts.map(([v, t]) => `${t} <b>${n(v)}</b>`).join(' · ')}` : '';
}

/* ---------- labels over the model (hidden where they would overlap) ---------- */
const labelsEl = $('[data-labels]');
let tags = [];
function makeTags() {
  tags.forEach((t) => t.el.remove());
  tags = STOPS.map((s, i) => ({ s, i })).filter(({ s }) => !s.noTag && !['overview', 'accuracy', 'explore', 'walk'].includes(s.id)).map(({ s, i }) => {
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'tag'; el.innerHTML = s.title;
    el.addEventListener('click', () => (isExplore() ? goStop(i) : $(`#${s.id}`).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })));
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
    const w = t.w ??= t.el.offsetWidth || 120, h = 26;
    const box = [p.x - w / 2, p.y - h, p.x + w / 2, p.y];
    if (!off && placed.some((b) => box[0] < b[2] && b[0] < box[2] && box[1] < b[3] && b[1] < box[3])) off = !t.el.classList.contains('is-on');
    t.el.hidden = off;
    if (!off) { placed.push(box); t.el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -100%)`; }
  }
  measures.forEach((m) => { const p = api.project(m.mid); m.el.hidden = p.behind; m.el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -140%)`; });
  hud();
});

/* ---------- tour scrolling ---------- */
const io = new IntersectionObserver((entries) => {
  if (isExplore()) return;
  const best = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (best) { const i = +best.target.dataset.i; if (i !== current) goStop(i); }
}, { threshold: [0.55, 0.8] });
const observeCards = () => { io.disconnect(); document.querySelectorAll('.stop').forEach((el) => io.observe(el)); };
observeCards();
// phones: the card is a slim bar (title + previous / next); «التفاصيل» opens the text and the figures, for every stop
tour.addEventListener('click', (e) => {
  const t = e.target.closest('[data-card-toggle]'); if (!t) return;
  const open = document.body.classList.toggle('cards-open');
  document.querySelectorAll('[data-card-toggle]').forEach((b) => { b.setAttribute('aria-expanded', String(open)); b.textContent = open ? 'إخفاء' : 'التفاصيل'; });
  if (current >= 0) goStop(current);
});
tour.addEventListener('click', (e) => {
  const b = e.target.closest('[data-step]'); if (!b) return;
  document.querySelector(`.stop[data-i="${current + +b.dataset.step}"]`)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
});
$('[data-go="0"]').addEventListener('click', (e) => { e.preventDefault(); setMode('tour'); $('#overview').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); });

/* ---------- modes ---------- */
function setMode(m) {
  const explore = m === 'explore';
  document.body.classList.toggle('explore', explore);
  document.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('is-on', b.dataset.mode === m));
  controls.enableZoom = explore || coarse; controls.enablePan = explore;
  touchMode(explore);
  if (!explore) { stopMeasure(); if (current >= 0) goStop(current); }
  else { const inset = cardInset(); api.setOffset(inset.x, inset.y); }
  api.dirty();
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-mode], [data-mode-go]'); if (!b) return;
  setMode(b.dataset.mode || b.dataset.modeGo);
});
controls.enableZoom = coarse; controls.enablePan = false;   // phones: pinch to zoom in the tour too (the cards scroll the tour)
// touch like a map: in explore one finger moves around, two fingers turn, tilt and zoom; in the tour one finger turns
function touchMode(explore) { controls.touches = { ONE: explore ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE }; }
touchMode(false);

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
function applySun() {
  const h = +tIn.value; $('[data-time-out]').textContent = `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
  api.setSun(h, +mIn.value);
  const night = api.isNight();
  document.querySelectorAll('[data-daynight]').forEach((b) => b.classList.toggle('is-on', (b.dataset.daynight === 'night') === night));
  document.documentElement.dataset.scene = night ? 'night' : 'day';
}
tIn.addEventListener('input', applySun); mIn.addEventListener('change', applySun);
document.querySelectorAll('[data-daynight]').forEach((b) => b.addEventListener('click', () => { tIn.value = b.dataset.daynight === 'night' ? 20 : 15.5; applySun(); }));
tIn.value = 15.5; applySun();   // daytime is the default view (night is one tap away)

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
const keys = new Set();
const MOVE_KEYS = new Set(['w', 'a', 's', 'd', 'q', 'e', 'shift', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright']);
addEventListener('keydown', (e) => {
  if (e.target?.closest?.('input, select, textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (!MOVE_KEYS.has(k)) return;
  keys.add(k);
  if ('wasdqe'.includes(k) && k.length === 1) e.preventDefault();
});
addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
addEventListener('blur', () => keys.clear());
let lastT = performance.now();
(function walk(now) {
  requestAnimationFrame(walk);
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
  if (!keys.size) return;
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
    const d = THREE.MathUtils.clamp(off.length() * Math.exp(zoom * dt * (keys.has('shift') ? 2.4 : 1.2)), controls.minDistance, controls.maxDistance);
    camera.position.copy(controls.target).add(off.setLength(d));
  }
  api.dirty();
})(performance.now());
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
  ['place', 'أسماء الأماكن'], ['road', 'أسماء الطرق'], ['event', 'الفعالية'], ['motion', 'الحركة']];
const layerState = Object.fromEntries(LAYERS.map(([k]) => [k, k === 'motion' ? api.motionOn() : k !== 'road']));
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
let activeEvent = null;
async function setScene(which, { stop = 0 } = {}) {
  const e = EVENTS.find((x) => x.id === which);
  activeEvent = e ? e.id : null;
  document.querySelectorAll('[data-scene-set]').forEach((b) => b.classList.toggle('is-on', b.dataset.sceneSet === (e ? e.id : 'park')));
  STOPS = e ? EVENT_STOPS[e.id] : PARK_STOPS;
  if (e && !eventLayers[e.id]) {
    const built = await buildEvent(api, e);
    eventLayers[e.id] = built.group;
    const walk = await walkMap;
    if (walk) lives[e.id] = startLife(api, built, e, walk);
  }
  showVisitors();
  for (const id in eventLayers) api.show(`event-${id}`, Boolean(e) && id === e.id && layerState.event !== false);
  const isEvent = Boolean(e);
  renderCards(); observeCards(); makeTags(); fillJump();
  current = -1;
  scrollTo({ top: 0, behavior: 'auto' });
  if (stop > 0) $(`#${STOPS[stop].id}`)?.scrollIntoView();
  goStop(stop, { instant: !isEvent });
}
document.querySelectorAll('[data-scene-set]').forEach((b) => b.addEventListener('click', () => { if (isExplore()) setMode('tour'); setScene(b.dataset.sceneSet); }));

if (new URLSearchParams(location.search).has('debug')) window.__park = { api, lives, eventLayers, setScene };   // for testing
const hash = location.hash.slice(1);
const evHit = EVENTS.find((e) => hash === e.id || EVENT_STOPS[e.id].some((s) => s.id === hash));
if (evHit) await setScene(evHit.id, { stop: Math.max(0, EVENT_STOPS[evHit.id].findIndex((s) => s.id === hash)) });
else {
  const start = Math.max(0, STOPS.findIndex((s) => s.id === hash));
  if (start > 0) $(`#${STOPS[start].id}`).scrollIntoView();
  goStop(start, { instant: true });
}
