// What every event item is, for the click-to-inspect panel (client, 2026-12-04: «اجعل المستخدم قادر على الضغط على
// عنصر معين ورؤية المقاسات الكاملة لهذا المنتج مع مجموعة صور… وكم العدد من هذا العنصر»).
// The overall size comes from the model itself (event3d.js measures every item before its parts are joined); the
// part sizes below are the ones the builders use, so the panel, the pictures and the model always agree.
//   name(it, ev)     the product's Arabic name
//   unit             [one, many] for the count line
//   about            one line: what it is, what it is made of
//   en               the same in English, for the image AI that makes the pictures real later
//   parts(it, ev)    [label, value] rows of part sizes
//   more(items, ev)  extra counts across the event: [number, what]
//   path             a line item (fence, lamps): its length counts, not a box
//   spec             the build specification for the contractor and workshops: specs.js (attached below)

import { SPEC, ARCH_PARTS } from './specs.js?v=3';

// the gateway's part sizes (event3d.js zoneArch builds from the same ARCH_PARTS)
const archParts = (w, post, spring, depth, extra = []) => {
  const P = ARCH_PARTS, Rt = w / 2 + post + P.mould;
  return [['فتحة المرور', `${m(w)} × ${m(spring + w / 2)} في المنتصف`], ['العرض الكلي', m(w + 2 * (post + P.mould))], ['الارتفاع الكلي مع النجمة', m(spring + Rt + P.star * 1.95)],
    ['العمود', `${m(post)} × ${m(depth)}`], ['القاعدة الحجرية', `${m(post + 2 * P.plinth1)} × ${m(depth + 2 * P.plinth1)} × ${m(P.plinthH1 + P.plinthH2)}`], ['بداية التقوّس (أعلى التاج)', m(spring)],
    ['الشرفات النجدية', `${Math.round(P.crenelW * 100)} × ${Math.round(P.crenelW * 81)} سم`], ['النجمة الثمانية', `Ø ${m(P.star * 2)}`], ...extra];
};
const ARCH_ABOUT = 'بوابة قوس كامل بروح نجدية: عمودان على قاعدتين حجريتين بتاج حجري، عليهما نقش السدو بين خطين ذهبيين، قوس أخضر داكن بإطارين كريميين وحبيبات ذهبية وصف مثلثات نجدية ذهبية، فانوس نحاسي معلق في القمة، الاسم مكتوب على انحناء القوس (بلا لوحة فوقه)، شرفات نجدية مدرجة على الحافة، نجمة ثمانية ذهبية في القمة، ولمبات دافئة على الإطار.';
const ARCH_EN = 'an elegant full semicircular festival gateway in Najdi style: two deep-green pillars on stepped cream stone plinths with cream stone capitals, a woven Sadu pattern panel (green, cream and gold diamonds and zigzags) between thin gold lines on each pillar face, the deep-green arch band framed by cream mouldings and gold beading with a row of small gold Najdi triangles, a brass lantern hanging at the crown, the name in white letters following the curve (no board on top), cream stepped Najdi crenellations along the outer edge, a gold eight-pointed star crowning the top, warm bulbs along the outer moulding';

const m = (v) => `${(+v).toFixed(2)} م`;
const box = (w, d, h) => `${(+w).toFixed(2)} × ${(+d).toFixed(2)} × ${(+h).toFixed(2)} م`;
const flat = (w, d) => `${(+w).toFixed(2)} × ${(+d).toFixed(2)} م`;
export const pathLength = (pts, closed = false) => {
  let L = 0; for (let k = 1; k < pts.length; k++) L += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
  if (closed && pts.length > 2) L += Math.hypot(pts[0][0] - pts.at(-1)[0], pts[0][1] - pts.at(-1)[1]);
  return L;
};
const sum = (items, f) => items.reduce((a, it) => a + f(it), 0);
const TRUCK = { burger: 'برجر', coffee: 'قهوة مختصة', tacos: 'تاكو', icecream: 'آيس كريم', pizza: 'بيتزا', juice: 'عصائر طازجة', hotchoc: 'شوكولاتة ساخنة', soup: 'شوربة', crepe: 'كريب', karak: 'شاي كرك' };
const KIOSK = { ruh: 'كشك السوق والرعاة', winter: 'كشك المشروبات الساخنة', retail: 'كشك بوتيك', coffee: 'كشك القهوة والحلويات' };

export const CATALOG = {
  gate: {
    name: () => 'بوابة الدخول الرئيسية', unit: ['بوابة', 'بوابات'],
    about: ARCH_ABOUT + ' يمر تحتها سجاد أخضر.',
    en: ARCH_EN + ', a green carpet running through it',
    parts: (it) => archParts(it.w, 0.75, 2.4, it.d || 1.0, [['السجاد الأخضر', flat(26, it.w - 0.5)]]),
  },
  wall: {
    name: (it) => (it.label ? `جدار ${it.label.replace('إغلاق ', 'إغلاق ')}` : 'جدار البوابة المطبوع'), unit: ['جدار', 'جدران'],
    about: 'جدار جانبي مطبوع بهوية الفعالية على الوجهين، بإطار أخضر داكن وشريط إضاءة في أعلاه.',
    en: 'a free-standing printed branding wall panel, dark green frame, event artwork on both faces, LED strip along the top',
    parts: (it) => [['الطول', m(it.len)], ['الارتفاع', m(it.h)], ['السماكة', m(0.25)]],
    more: (items) => [[`${sum(items, (it) => it.len).toFixed(0)} م`, 'طول الجدران كلها']],
  },
  desk: {
    name: () => 'مكتب الاستقبال', unit: ['مكتب', 'مكاتب'],
    about: 'مكتب استقبال بواجهة مطبوعة وسطح أبيض، لموظف واحد بجانب البوابة.',
    en: 'a reception counter with a printed front panel and a white top, for one host',
    parts: (it) => [['جسم المكتب', box(it.w, it.d, it.h)], ['السطح', box(it.w + 0.1, it.d + 0.1, 0.05)]],
  },
  flag: {
    name: () => 'علم ريشي مطبوع', unit: ['علم', 'أعلام'],
    about: 'علم ريشي (فِذر فلاغ) على سارية من الألياف تنحني في أعلاها، بقاعدة ثقل دائرية.',
    en: 'a printed feather flag on a bending fibreglass pole with a round weighted base',
    parts: (it) => [['ارتفاع السارية', m(Math.max(3.2, it.h * 0.9))], ['عرض القماش', m(0.8)], ['قطر القاعدة', m(0.5)]],
  },
  vipSign: {
    name: () => 'لوحة مواقف كبار الزوار', unit: ['لوحة', 'لوحات'],
    about: 'لوحة سوداء بكتابة ذهبية على عمود، تدل على مواقف كبار الزوار.',
    en: 'a black sign with gold lettering "VIP" on a black post, marking VIP parking',
    parts: () => [['ارتفاع العمود', m(2.0)], ['اللوحة', flat(0.7, 0.95)], ['سماكة اللوحة', m(0.05)]],
  },
  foodTruck: {
    name: (it) => `عربة طعام (فود ترك) — ${TRUCK[it.style] || 'مأكولات'}`, unit: ['عربة', 'عربات'],
    about: 'عربة طعام بمقصورة مستديرة ونافذة خدمة مضاءة ومظلة مخططة ولوحات اسم وقائمة طباشير.',
    en: 'a modern food truck with a rounded cab, a lit serving hatch on the side, a striped awning, name signs and a chalkboard menu',
    parts: (it) => [['جسم العربة', box(it.w, it.d, it.h)], ['نافذة الخدمة', m(1.85)]],
  },
  bistro: {
    name: () => 'طاولة مقهى مع مظلة', unit: ['طاولة', 'طاولات'],
    about: 'طاولة دائرية بيضاء بأربعة كراسي خشبية ومظلة، أمام عربات الطعام.',
    en: 'a round white café table with four dark wooden chairs and a fabric parasol',
    parts: () => [['الطاولة (قطر × ارتفاع)', `${m(0.8)} × ${m(0.74)}`], ['المظلة (قطر × ارتفاع)', `${m(2.4)} × ${m(2.58)}`], ['الكرسي', box(0.42, 0.42, 0.91)], ['ارتفاع المقعد', m(0.49)], ['بعد الكرسي عن المركز', m(0.8)]],
    more: (items) => [[items.length * 4, 'كرسي'], [items.length, 'مظلة']],
  },
  backdrop: {
    name: () => 'لوحة خلفية للتصوير', unit: ['لوحة', 'لوحات'],
    about: 'لوحة مطبوعة قائمة على قاعدتين، للتصوير واسم المكان.',
    en: 'a printed photo backdrop board standing on two black feet',
    parts: (it) => [['اللوحة', flat(it.w, it.h)], ['الرفع عن الأرض', m(0.3)], ['السماكة', m(0.15)]],
  },
  fence: {
    name: () => 'سياج منطقة الأطفال الخشبي الملوّن', unit: ['سياج', 'أسوار'], path: true,
    about: 'سياج خشبي بألواح ملونة (وردي، أزرق، أخضر، بنفسجي، أصفر، برتقالي) حول منطقة الأطفال، بفتحة للقوس.',
    en: 'a low wooden picket fence with pastel-coloured slats (pink, blue, green, lilac, yellow, orange) around a kids area',
    length: (it) => pathLength(it.pts, true) - (it.gap?.[2] || 0),
    parts: (it) => [['ارتفاع الألواح', m(it.h || 1.2)], ['الطول', m(pathLength(it.pts, true) - (it.gap?.[2] || 0))], ['فتحة الدخول', m(it.gap?.[2] || 0)]],
  },
  arch: {
    name: (it) => `قوس ${it.label || 'المنطقة'}`, unit: ['قوس', 'أقواس'],
    about: ARCH_ABOUT,
    en: ARCH_EN,
    parts: (it) => archParts(it.w, it.post || 0.5, it.spring || 2.05, it.depth || 0.4),
  },
  zoneArch: {
    name: (it) => `قوس ${it.label || 'المنطقة'}`, unit: ['قوس', 'أقواس'],
    about: ARCH_ABOUT,
    en: ARCH_EN,
    parts: (it) => archParts(it.w, it.post || 0.5, it.spring || 2.05, it.depth || 0.4),
  },
  roundTable: {
    name: () => 'طاولة أطفال دائرية مع كراسي', unit: ['طاولة', 'طاولات'],
    about: 'طاولة بيضاء على قاعدة زرقاء بارتفاع طفل، وكراسي بلاستيكية للأطفال بألوان هادئة.',
    en: 'a round white kids activity table on a blue pedestal with moulded plastic children\'s chairs in soft colours',
    parts: (it) => [['الطاولة (قطر × ارتفاع)', `${m(1.5)} × ${m(0.62)}`], ['كرسي الطفل', box(0.35, 0.32, 0.62)], ['ارتفاع المقعد', m(0.39)], ['كراسي الطاولة', `${it.seats}`]],
    more: (items) => [[sum(items, (it) => it.seats || 0), 'كرسي أطفال']],
  },
  accuracy: {
    name: () => 'لعبة قوة الدقة', unit: ['لعبة', 'ألعاب'],
    about: 'جدار تصويب أخضر فيه ست فتحات دائرية، على قاعدة.',
    en: 'a green throwing wall with six round target holes on a low base',
    parts: () => [['الجدار', box(3.0, 0.25, 2.0)], ['القاعدة', box(3.2, 0.8, 0.1)], ['الأهداف', '6']],
  },
  speed: {
    name: () => 'لعبة قوة السرعة', unit: ['لعبة', 'ألعاب'],
    about: 'خمس قوائم عليها أشكال ملونة على بساط أخضر، يلمسها الطفل بأسرع ما يمكن.',
    en: 'five upright stands with coloured shapes on a green mat, a reaction-speed game for kids',
    parts: () => [['البساط', flat(2.5, 1.5)], ['القائمة', box(0.36, 0.06, 1.2)], ['القوائم', '5']],
  },
  kiosk: {
    name: (it) => KIOSK[it.style] || 'كشك', unit: ['كشك', 'أكشاك'],
    about: 'كشك بسقف مسطح فحمي وسقف داخلي خشبي وإضاءة، جدار خلفي خشبي بشعار الإسكان، جدران خضراء حية، وكاونتر مضاء.',
    en: 'a 2 x 2 m sponsor booth: charcoal flat roof with wood soffit and downlights, light-wood back wall with the logo, living green side walls, a lit wooden counter with products and plants',
    parts: (it) => [['الكشك', box(it.w, it.d, it.h)], ['الكاونتر (ارتفاع)', m(1.0)]],
  },
  courtWrap: {
    name: (it) => (it.l > 25 ? 'تغليف ملعب كرة القدم الخماسية' : 'تغليف ملعب البادل'), unit: ['ملعب', 'ملاعب'],
    about: 'قماش مطبوع بهوية الفعالية حول سياج الملعب بارتفاع متر، من 0.20 إلى 1.20 م.',
    en: 'printed windscreen banners wrapped around a sports court fence, 1 m tall, from 0.2 to 1.2 m',
    parts: (it) => [['الملعب', flat(it.w, it.l)], ['ارتفاع القماش', m(it.h || 1)], ['محيط التغليف', m(2 * (it.w + it.l))]],
    more: (items) => [[`${sum(items, (it) => 2 * (it.w + it.l)).toFixed(0)} م`, 'قماش مطبوع']],
  },
  bleacher: {
    name: () => 'مدرج جمهور', unit: ['مدرج', 'مدرجات'],
    about: 'مدرج من ثلاث درجات للجمهور بجانب الملعب.',
    en: 'a three-tier spectator bleacher in dark and mid green',
    parts: (it) => [['العرض', m(it.w)], ['العمق (3 درجات)', m(2.4)], ['ارتفاع الدرجات', '0.42 / 0.84 / 1.26 م']],
  },
  bench: {
    name: () => 'دكة البدلاء بمظلة', unit: ['دكة', 'دكك'],
    about: 'مقعد للاعبين بظهر ومظلة شفافة على عمودين.',
    en: 'a team bench with a backrest under a translucent canopy on two posts',
    parts: (it) => [['المقعد', box(it.w, 0.5, 0.45)], ['المظلة', flat(it.w + 0.2, 1.0)], ['ارتفاع المظلة', m(2.1)]],
  },
  tournament: {
    name: (it) => (it.game === 'jackaroo' ? 'طاولات بطولة الجاكارو' : 'طاولات بطولة البلوت'), unit: ['بطولة', 'بطولات'],
    about: 'منطقة البطولة كلها: طاولات لعب في صفين بينهما ممر، أربعة كراسي حديقة خشبية قابلة للطي لكل طاولة، داخل سياج خشبي بقوس للدخول.',
    en: 'a card tournament on a lawn: light card tables in two rows with an aisle, four folding acacia garden chairs at each, inside a low wooden fence with an entrance arch',
    parts: (it) => [['الطاولات', `${it.tables?.length || 0}`], ['الكراسي', `${(it.tables?.length || 0) * 4}`], ['الطاولة', box(0.95, 0.95, 0.75)], ['الكرسي القابل للطي', box(0.44, 0.5, 0.9)]],
    more: (items) => [[sum(items, (it) => it.tables?.length || 0), 'طاولة'], [sum(items, (it) => (it.tables?.length || 0) * 4), 'كرسي']],
  },
  cardTable: {
    name: (it) => `طاولة ${it.game === 'jackaroo' ? 'الجاكارو' : 'البلوت'} رقم ${it.n} مع أربعة كراسي`, unit: ['طاولة', 'طاولات'],
    about: 'طاولة لعب مربعة 95 سم بإطار أخضر وسطح لعب، وأربعة كراسي حديقة من خشب الأكاسيا تُطوى وتُخزن بسهولة.',
    en: 'a square 95 cm card table with a green rim and a felt (or Jackaroo board) top on slim silver legs with wide foot pads, four folding acacia-wood slatted garden chairs with X side frames around it',
    parts: (it) => [['الطاولة', box(0.95, 0.95, 0.75)], ['الكرسي القابل للطي', box(0.44, 0.5, 0.9)], ['ارتفاع المقعد', m(0.49)], ['سماكة الكرسي مطويًا', m(0.09)], ['اللاعبون', it.game === 'jackaroo' ? '4 لاعبات' : '4 لاعبين']],
    more: (items) => [[items.length * 4, 'كرسي قابل للطي']],
  },
  barrier: {
    name: () => 'سياج خشبي للمنطقة', unit: ['سياج', 'أسوار'], path: true,
    about: 'سياج خشبي منخفض يحيط بالمنطقة بفتحات للدخول.',
    en: 'a low natural-wood fence enclosing an area, with entrance gaps',
    length: (it) => pathLength(it.pts, true) - sum(it.gaps || [], (g) => g[2]),
    parts: (it) => [['ارتفاع الألواح', m(1.0)], ['الطول', m(pathLength(it.pts, true) - sum(it.gaps || [], (g) => g[2]))], ['فتحات الدخول', `${(it.gaps || []).length}`]],
    more: (items) => [[`${sum(items, (it) => pathLength(it.pts, true) - sum(it.gaps || [], (g) => g[2])).toFixed(0)} م`, 'سياج']],
  },
  stage: {
    name: () => 'المسرح مع الشاشة', unit: ['مسرح', 'مسارح'],
    about: 'مسرح أسود بدرج في الوسط، إطار أسود بصف من الكشافات، سماعات على الجانبين، وشاشة LED كبيرة.',
    en: 'a black event stage with central steps, a black truss frame with a row of spotlights, speaker stacks on both sides and a large LED screen',
    parts: (it) => [['أرضية المسرح', box(it.w, it.d, it.h)], ['الشاشة', flat(it.w - 1.2, it.screen)], ['الدرج', `3 × ${m(3.2)}`], ['السماعة', box(1.0, 0.9, 2.4)]],
  },
  vipEntrance: {
    name: () => 'ممر كبار الزوار', unit: ['ممر', 'ممرات'], path: true,
    about: 'خمسة أقواس سوداء بحواف ذهبية على طول الممر، الترحيب مكتوب على القوس الأول نفسه وفوقه تاج ذهبي، شظايا مائلة، وسجاد أحمر.',
    en: 'a VIP walkway: five black arches with glowing gold edges, the welcome written in gold along the first arch with a gold crown above it, leaning black shards, a red carpet',
    length: (it) => pathLength(it.path),
    parts: (it) => [['طول الممر', m(pathLength(it.path))], ['القوس (قطر خارجي)', m(4.6)], ['بداية التقوّس', m(1.95)], ['عرض السجاد', m(2.2)]],
    more: () => [[5, 'قوس']],
  },
  majlis: {
    name: () => 'جلسة مجلس', unit: ['جلسة', 'جلسات'],
    about: 'سجادة سدو، طاولة خشبية منخفضة عليها فانوس، وأربع جلسات أرضية حولها.',
    en: 'a floor majlis: a sadu-patterned rug, a low dark-wood table with a lantern, four round floor cushions',
    parts: () => [['السجادة', flat(2.8, 2.8)], ['الطاولة', box(1.0, 0.6, 0.32)], ['الجلسة (قطر × ارتفاع)', `${m(0.64)} × ${m(0.38)}`]],
    more: (items) => [[items.length * 4, 'جلسة أرضية'], [items.length, 'سجادة']],
  },
  lampRing: {
    name: () => 'أعمدة إنارة وحبال أنوار', unit: ['حلقة', 'حلقات'], path: true,
    about: 'أعمدة سوداء بكرات مضيئة دافئة، وحبال أنوار معلّقة بينها.',
    en: 'slim black lamp posts with warm glowing globes and festoon strings of bulbs hung between them',
    length: (it) => pathLength(it.pts, it.closed !== false),
    parts: (it) => [['ارتفاع العمود', m(it.h || 2.7)], ['الأعمدة', `${it.pts.length}`], ['طول حبال الأنوار', m(pathLength(it.pts, it.closed !== false))]],
    more: (items) => [[sum(items, (it) => it.pts.length), 'عمود'], [`${sum(items, (it) => pathLength(it.pts, it.closed !== false)).toFixed(0)} م`, 'حبال أنوار']],
  },
  regDesk: {
    name: (it) => `مكتب تسجيل ${it.sport || ''}`.trim(), unit: ['مكتب', 'مكاتب'],
    about: 'مكتب صغير لموظف واحد بواجهة مطبوعة «التسجيل»، بجانب قوس المنطقة.',
    en: 'a small one-person registration desk with a printed front, beside a zone arch',
    parts: () => [['المكتب', box(1.1, 0.55, 0.74)], ['السطح', box(1.18, 0.63, 0.04)]],
  },
  refTable: {
    name: (it) => (it.reg ? `طاولة التسجيل والتحكيم — ${it.sport}` : `طاولة التحكيم — ${it.sport}`), unit: ['طاولة', 'طاولات'],
    about: 'طاولة بارتفاع بار بواجهة وجانبين مطبوعة، حكمان جالسان على كراسي عالية، ولوحة نتيجة على قائمين لكل ملعب.',
    en: 'a bar-height officials\' table (1.10 m) with a printed green front and sides and a white top, two officials on high black stools with laptops, and a black scoreboard on two posts for each court',
    parts: (it) => [['الطاولة', box(2.4, 0.75, 1.1)], ['الكرسي العالي', `Ø0.40 × ${m(0.8)}`], ['الحكام', `${it.seats || 2}`], ['لوحة النتيجة', flat(1.3, 0.85)], ['عدد اللوحات', `${(it.boards || [1]).length}`]],
  },
  refStand: {
    name: () => 'كرسي حكم البادل', unit: ['كرسي', 'كراسي'],
    about: 'كرسي حكم مرتفع بسلّم ومسند للقدمين، عند الشبكة.',
    en: 'a tall umpire chair with a ladder and footrest, at the net of a padel court',
    parts: () => [['المقعد', flat(0.8, 0.8)], ['ارتفاع المقعد', m(1.29)], ['الارتفاع الكلي', m(1.91)]],
  },
  cart: {
    name: () => 'عربة بيع في المسرح', unit: ['عربة', 'عربات'],
    about: 'عربة خشبية بعجلتين ومظلة قماش، يبيع منها بائع القهوة والمشروبات والفشار.',
    en: 'a small wooden vendor cart on two wheels with a fabric canopy, selling coffee, drinks, popcorn',
    parts: () => [['الجسم', box(1.8, 0.66, 0.72)], ['السطح', box(1.94, 0.8, 0.05)], ['ارتفاع السطح', m(0.97)], ['قطر العجلة', m(0.52)]],
  },
  camp: {
    name: () => 'الجلسة العربية (المخيم)', unit: ['مخيم', 'مخيمات'],
    about: 'نار في طاولة حجرية، أربعة مجالس سدو بالمراكي، بيت شعر وخيمتان، ركن قهوة، وفوانيس وحبال أنوار حول المكان.',
    en: 'a calm Arabic camp: a fire pit in a stone table, four sadu-rug majlis with cushions, a black-hair tent and two canvas tents, a coffee corner, lanterns and string lights on wooden poles',
    parts: () => [['المجالس', '4'], ['بيت الشعر', '1'], ['الخيام', '2']],
  },
  miniTipi: {
    name: () => 'خيمة تيبي صغيرة للأطفال', unit: ['خيمة', 'خيام'],
    about: 'خيمة تيبي خشبية صغيرة للأطفال بفتحة أمامية.',
    en: 'a small wooden kids\' tipi with a front opening',
    parts: () => [['القطر', m(1.6)], ['الارتفاع', m(1.9)]],
  },
  tipi: {
    name: () => 'خيمة تيبي من الخيزران', unit: ['خيمة', 'خيام'],
    about: 'خيمة تيبي بأعمدة خيزران وقماش فاتح، مع وسائد بداخلها.',
    en: 'a bamboo-pole tipi tent with light canvas and cushions inside',
    parts: (it) => [['القطر', m(it.r * 2)], ['الارتفاع', m(it.h)]],
  },
  poufRug: {
    name: () => 'سجادة بربر مع مقاعد راتان', unit: ['جلسة', 'جلسات'],
    about: 'سجادة بربرية وأربعة مقاعد راتان منخفضة.',
    en: 'a berber rug with four low round rattan poufs',
    parts: () => [['السجادة', flat(2.3, 1.7)], ['المقعد (قطر × ارتفاع)', `${m(0.52)} × ${m(0.36)}`]],
    more: (items) => [[items.length * 4, 'مقعد راتان']],
  },
  snowman: {
    name: () => 'رجل الثلج', unit: ['مجسم', 'مجسمات'],
    about: 'مجسم رجل ثلج من ثلاث كرات بقبعة ووشاح أخضر.',
    en: 'a snowman figure of three white balls with a black hat and a green scarf',
    parts: () => [['قطر القاعدة', m(1.1)], ['الارتفاع', m(2.36)]],
  },
  heater: {
    name: () => 'دفاية خارجية', unit: ['دفاية', 'دفايات'],
    about: 'دفاية فطرية من الستانلس بلهب ظاهر.',
    en: 'a stainless-steel patio mushroom heater with a visible flame',
    parts: () => [['قطر العاكس', m(1.0)], ['قطر القاعدة', m(0.6)], ['الارتفاع', m(2.48)]],
  },
  dartboard: {
    name: () => 'لوحة سهام كبيرة', unit: ['لوحة', 'لوحات'],
    about: 'لوحة سهام عملاقة على قائمتين.',
    en: 'a giant dartboard on two black legs',
    parts: () => [['قطر اللوحة', m(2.4)], ['السماكة', m(0.2)], ['ارتفاع المركز', m(1.5)]],
  },
  airhockey: {
    name: () => 'طاولة هوكي الهواء', unit: ['طاولة', 'طاولات'],
    about: 'طاولة هوكي هوائي بسطح أبيض وحواف زرقاء.',
    en: 'an air hockey table with a white surface and blue rails',
    parts: () => [['الطاولة', box(2.2, 1.2, 0.8)]],
  },
  minigolf: {
    name: () => 'ملعب جولف مصغر', unit: ['ملعب', 'ملاعب'],
    about: 'مسار جولف مصغر بعشب صناعي وحواف خشبية وعَلمين.',
    en: 'a compact mini-golf course with artificial turf, timber edges and two flags',
    parts: (it) => (it.compact ? [['العشب', flat(5.4, 2.2)], ['القاعدة', flat(5.8, 2.5)], ['المسارات', '2']] : [['العشب', flat(6, 4)], ['القاعدة', flat(6.6, 4.6)]]),
  },
  firePit: {
    name: () => 'طاولة النار', unit: ['طاولة', 'طاولات'],
    about: 'طاولة نار حجرية بحوض غاز ستانلس وزجاج واقٍ، عليها صينية القهوة.',
    en: 'a square light-grey concrete fire-pit table with a round gas burner bowl, a low glass wind guard and a brass coffee pot tray',
    parts: () => [['الطاولة', box(1.5, 1.5, 0.42)], ['الحوض', `Ø${m(0.72)}`], ['الزجاج', `Ø${m(0.78)} × ${m(0.26)}`]],
  },
  campMajlis: {
    name: (it) => `مجلس المخيم ${it.n || ''}`.trim(), unit: ['مجلس', 'مجالس'],
    about: 'سجادة سدو ومراكٍ على ثلاثة أضلاع مفتوحة نحو النار، طاولة منخفضة بالقهوة والتمر، وفانوسان.',
    en: 'a floor majlis of sadu-woven floor cushions on three sides of a sadu rug, open toward the fire, a low dark wood table with a brass dallah, cups and dates, two brass lanterns',
    parts: () => [['السجادة', flat(3.9, 3.3)], ['المراكي', 'خلف 3.2 م + جانبان 1.7 م'], ['الطاولة', box(1.15, 0.7, 0.31)], ['الفوانيس', '2']],
  },
  lantern: {
    name: () => 'فانوس نحاسي', unit: ['فانوس', 'فوانيس'],
    about: 'فانوس نحاسي سداسي بزجاج مضيء دافئ.',
    en: 'a hexagonal brass floor lantern with warm glowing glass and a pointed top with a ring',
    parts: (it) => [['القطر', m(0.22 * it.big)], ['الارتفاع', m(0.04 + 0.42 * it.big)]],
  },
  hairTent: {
    name: () => 'بيت الشعر', unit: ['بيت', 'بيوت'],
    about: 'بيت شعر أسود بأشرطة سدو، مفتوح نحو النار، فيه سجاد ومراكٍ وفوانيس.',
    en: 'a traditional black goat-hair Bedouin tent with sadu stripes, open at the front toward the fire, wooden poles, sadu rug and floor cushions inside',
    parts: () => [['البيت', box(9.2, 4.4, 2.75)], ['الأعمدة', '8'], ['السجادة', flat(8.8, 3.9)]],
  },
  bellTent: {
    name: () => 'خيمة قماشية (خيمة الجرس)', unit: ['خيمة', 'خيام'],
    about: 'خيمة دائرية من قماش الكانفس الكريمي بعمود مركزي وباب مفتوح.',
    en: 'a round cream canvas bell tent with a central wooden pole and brass top, door open, sadu rug inside',
    parts: () => [['القطر', m(3.56)], ['الارتفاع', m(2.72)], ['الجدار', m(0.85)]],
  },
  coffeeBar: {
    name: () => 'ركن القهوة العربية', unit: ['ركن', 'أركان'],
    about: 'طاولة خشبية عليها الدلال والفناجين ولوحة «ركن القهوة العربية».',
    en: 'a wooden coffee counter with three brass dallahs and small cups, a carved wooden sign',
    parts: () => [['الطاولة', box(1.62, 0.72, 0.67)], ['اللوحة', flat(1.4, 0.4)]],
  },
  campSign: {
    name: () => 'لوحة مدخل المخيم', unit: ['لوحة', 'لوحات'],
    about: 'قائمان من جذوع الخشب وعارضة، معلقة بها لوحة خشبية «الجلسة العربية».',
    en: 'a rustic entrance sign: two wooden log posts with a crossbeam and a hanging carved wooden sign',
    parts: () => [['العرض', m(4.1)], ['الارتفاع', m(3.0)], ['اللوحة', flat(3.2, 0.72)]],
  },
  campPath: {
    name: () => 'ممر دخول المخيم', unit: ['ممر', 'ممرات'],
    about: 'ممر قماشي رملي بين صفين من الفوانيس.',
    en: 'a sand-coloured jute runner path lined with brass lanterns',
    parts: () => [['الممر', flat(1.7, 7.9)], ['الفوانيس', '10']],
  },
  lightPole: {
    name: () => 'عمود أنوار المخيم', unit: ['عمود', 'أعمدة'],
    about: 'عمود خشبي تتدلى منه حبال لمبات دافئة.',
    en: 'a rustic wooden pole carrying warm festoon string lights',
    parts: (it) => [['الارتفاع', m(3.4)], ['لمبات المخيم', `${it.lights?.bulbs || 0}`], ['طول الحبال', `${Math.round(it.lights?.length || 0)} م`]],
  },
  fitnessCourt: {
    name: () => 'ملعب اللياقة والألعاب', unit: ['ملعب', 'ملاعب'],
    about: 'ملعب مطاطي أزرق قائم في الحديقة: 3 طاولات تنس طاولة، 3 طاولات فوسبول، جدار تسلق، 3 هياكل تعلق، 4 صناديق قفز، متوازي، حواجز، و3 سلات كرة سلة.',
    en: 'an outdoor blue rubber fitness court with orange discs, three table tennis tables, three foosball tables, a climbing wall, overhead ladders, jump boxes, hurdles and three basketball hoops',
    parts: () => [['المساحة', '≈ 25.0 × 20.3 م'], ['طاولات تنس الطاولة', '3'], ['طاولات فوسبول', '3'], ['أجهزة اللياقة', '24'], ['سلات كرة السلة', '3']],
  },
  pingpong: {
    name: () => 'طاولة تنس الطاولة', unit: ['طاولة', 'طاولات'],
    about: 'طاولة تنس طاولة زرقاء قابلة للطي على عجلات، قائمة في ملعب اللياقة.',
    en: 'a blue folding outdoor table tennis table on wheels with a net',
    parts: () => [['الطاولة', box(2.74, 1.525, 0.76)], ['الشبكة', `${m(1.72)} × ${m(0.15)}`]],
  },
  foosball: {
    name: () => 'طاولة كرة القدم (فوسبول)', unit: ['طاولة', 'طاولات'],
    about: 'طاولة فوسبول خشبية بقضبان كروم، قائمة في ملعب اللياقة.',
    en: 'a mahogany foosball table with chrome rods and yellow and ivory players',
    parts: () => [['الطاولة', box(1.4, 0.76, 0.95)], ['القضبان', '8']],
  },
  climbWall: { name: () => 'جدار التسلق', unit: ['جدار', 'جدران'], about: 'جدار تسلق من لوحين بإطار برتقالي (قائم).', en: 'a two-panel climbing wall with coloured holds in an orange tube frame', parts: () => [['الجدار', box(1.2, 2.55, 2.62)]] },
  ladderFrame: { name: () => 'هيكل التعلق', unit: ['هيكل', 'هياكل'], about: 'سلم علوي على أنابيب ملونة (قائم).', en: 'an overhead ladder frame of coloured steel tubes', parts: (it) => [['طول السلم', m(it.len)], ['الارتفاع', m(2.42)]] },
  jumpBox: { name: () => 'صندوق القفز', unit: ['صندوق', 'صناديق'], about: 'صندوق قفز ملون بسطح مانع انزلاق (قائم).', en: 'a coloured plyo jump box with a grey grip top', parts: () => [['الصندوق', box(0.9, 0.58, 0.47)]] },
  parallelBars: { name: () => 'المتوازي', unit: ['جهاز', 'أجهزة'], about: 'قضيبان متوازيان (قائم).', en: 'outdoor parallel bars in green tube', parts: () => [['الطول', m(2.0)], ['الارتفاع', m(1.05)]] },
  lowRail: { name: () => 'الدرابزين المنخفض', unit: ['جهاز', 'أجهزة'], about: 'قضيب طويل على ثلاث قوائم (قائم).', en: 'a long low orange rail on three posts', parts: () => [['الطول', m(5.0)], ['الارتفاع', m(0.92)]] },
  hurdle: { name: () => 'حاجز منخفض', unit: ['حاجز', 'حواجز'], about: 'حاجز على شكل U (قائم).', en: 'a low orange U-shaped hurdle', parts: () => [['العرض', m(1.7)], ['الارتفاع', m(0.86)]] },
  lowBar: { name: () => 'عارضة منخفضة', unit: ['عارضة', 'عوارض'], about: 'عارضة منخفضة (قائمة).', en: 'a low orange bar', parts: () => [['العرض', m(1.8)], ['الارتفاع', m(0.95)]] },
  basketHoop: { name: (it) => `سلة كرة السلة (${it.rim} م)`, unit: ['سلة', 'سلال'], about: 'سلة كرة سلة على عمود بغلاف أزرق (قائمة).', en: 'a basketball hoop on a padded post with a white backboard', parts: (it) => [['ارتفاع الحلقة', m(it.rim)], ['اللوحة', flat(1.3, 1.05)]] },
  pergola: {
    name: (it) => `برجولة ${it.label || 'ورش العمل'}`, unit: ['برجولة', 'برجولات'],
    about: 'برجولة خشبية بلوحة اسم، تحتها طاولتا عمل ومقاعد أرضية وحبل أنوار.',
    en: 'a timber pergola with a wooden name board, two work tables with low poufs underneath and a string of lights',
    parts: (it) => [['البرجولة', box(it.w, it.d, 2.8)], ['الطاولة', box(1.8, 0.8, 0.75)], ['المقعد (قطر × ارتفاع)', `${m(0.48)} × ${m(0.42)}`], ['لوحة الاسم', flat(3.4, 0.6)]],
    more: (items) => [[items.length * 2, 'طاولة'], [items.length * 12, 'مقعد']],
  },
};

for (const [t, f] of Object.entries(SPEC)) if (CATALOG[t]) CATALOG[t].spec = f;

// one place for every inspectable record of an event: its type, how many, and the extra counts
export function countsOf(sheet, ev) {
  const by = new Map();
  for (const r of sheet) { if (!CATALOG[r.t]) continue; if (!by.has(r.t)) by.set(r.t, []); by.get(r.t).push(r); }
  const out = new Map();
  for (const [t, recs] of by) {
    const items = recs.map((r) => r.it);
    out.set(t, { n: recs.length, recs, more: CATALOG[t].more ? CATALOG[t].more(items, ev) : [] });
  }
  return out;
}
