// The two NHC events in 3D, from assets/park/events.json (tools/events.py places every item of the deck
// event/(روح الفرسان - شتاء الفرسان ).pdf at real size, clear of trees, poles, benches and hedges).
//   روح الفرسان  — green branding with white shards (deck p. 2), gate, walls, desk, kids' zone games, 2x2x2.5 m kiosks,
//                  padel / football branding, baloot tables, 14 m stage.
//   شتاء الفرسان — the same gate, desk, stage and kiosk frames re-skinned for winter (deck p. 48), plus workshops,
//                  cuisine / winter / retail booths, majlis seating, tipis, open-air cinema, games, pergola, fire camp.
// Signs carry Arabic text drawn into canvases with the page's Arabic font (the browser shapes the letters).
import { makePeople } from './people.js?v=44';
import { buildConcessions } from './concessions.js?v=4';
import { buildHosts } from './hosts.js?v=3';
import { buildCamp } from './camp.js?v=7';
import { ARCH_PARTS } from './specs.js?v=3';
import { FITNESS_PIECES, OUTLINE as COURT, DISCS } from './fitness-court.js?v=32';
import { buildSportsDesks, BIBS } from './sports.js?v=12';
import { buildCourtGames } from './court-games.js?v=25';
import { buildAudience } from './audience.js?v=6';
import { buildTournament } from './tournament.js?v=8';
import { makeBoothKit } from './booth.js?v=5';
import { addCars, buildFoodTruck } from './vehicles.js?v=5';
import { dressMaterial } from './surfaces.js?v=20';

const KID_SEAT = 0.39;   // the children's chair seat top; people-real.js KID_SEAT seats the children on it (keep the two equal)
let ART_P = null, LOGO_P = null;   // the event artwork and the logo, shared by both events
let kidChairGeo = null; const kidChairMats = new Map(); let poufGeo = null;   // module scope: roundTable builds chairs before this point in buildEvent
export async function buildEvent(api, ev) {
  const { THREE, kit } = api;
  const { std, glow, mergeGeometries, rnd, tmp, poolTex } = kit;
  const g = kit.group(`event-${ev.id}`);
  await document.fonts.load('700 64px "IBM Plex Sans Arabic"').catch(() => {});
  const winter = ev.id === 'winter';
  // printed artwork for the branded surfaces (image-brief/طلب-تصاميم-البوابات-والأعلام.md): backgrounds only; the exact
  // Arabic text and the official logo are laid over them here. Missing files fall back to the drawn designs.
  const SKIN = winter ? 'winter' : 'ruh', RES = api.coarse ? 256 : 512;
  const loadImg = (src) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  // loaded once for both events (they were fetched and decoded again for the second one)
  ART_P ||= (async () => {
    const out = {}, list = await fetch('assets/event-art/manifest.json?v=2').then((r) => (r.ok ? r.json() : [])).catch(() => []);
    await Promise.all(list.map(async (f) => { const im = await loadImg(`assets/event-art/${f}`); if (im) out[f.replace(/\.(jpe?g|png|webp)$/i, '')] = im; }));
    return out;
  })();
  LOGO_P ||= loadImg('assets/Logo/NHC.png');
  const ART = await ART_P, LOGO = await LOGO_P;
  const artOf = (key) => (key ? ART[`${key}-${SKIN}`] || ART[key] || null : null);

  /* ---------- materials ---------- */
  const tex = makeTextures(THREE);
  let rattanM = null, berberM = null;   // rattan and rug materials, made on first use (per build, like the textures)
  const M = {
    black: std('#17191a', { metalness: 0.5, roughness: 0.45 }),
    green: std('#0f5c37'), deep: std('#0e3b2b'),
    wood: std('#ffffff', { map: tex.wood, roughness: 0.8 }), fence: std('#ffffff', { map: tex.wood, roughness: 0.85 }), woodDark: std('#7a5636', { roughness: 0.8 }),
    cream: std('#efe7d8'), white: std('#f4f2ec'), grey: std('#9a9a96', { roughness: 0.95 }),
    snow: std('#f7f9fb', { roughness: 0.9 }), metal: std('#c9ccd0', { metalness: 0.7, roughness: 0.35 }),
    warm: glow(std('#f6e7c8', { emissive: '#ffd79a' }), 2.6),
    vipBlack: std('#121212', { metalness: 0.4, roughness: 0.4 }), gold: std('#c9a24c', { metalness: 0.8, roughness: 0.3 }),
  };
  // real timber on kiosks, pergolas, counters and stools (a photographed plank, matched to each wood's colour); phones keep the drawn grain
  if (!api.coarse) { dressMaterial(THREE, M.wood, 'wood', '#b48a5c', { contrast: 0.9 }); dressMaterial(THREE, M.woodDark, 'wood', '#6b4a30', { contrast: 0.9 }); dressMaterial(THREE, M.fence, 'wood', '#a9835a', { contrast: 0.85 }); }
  // VIP signs: black with gold lettering (VIP gate and parking, deck p. 44)
  const vipSign = (text, sub, aspect, art = aspect < 1.5 ? 'vip-sign' : 'vip-board') => sign(text, { sub, aspect, vip: true, glow: 0.7, art, logo: aspect >= 1.5 });
  const sign = (text, opts = {}) => {
    const t = signTexture(THREE, text, { skin: winter ? 'winter' : 'ruh', H: RES, logoImg: LOGO, ...opts, bg: artOf(opts.art) });
    return glow(new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#ffffff', roughness: 0.6, side: THREE.DoubleSide }), opts.glow ?? 0.55);
  };
  const EVENT = winter ? 'شتاء الفرسان' : 'روح الفرسان';
  const panel = (sub = '', aspect = 4, art = null, logo = false) => sign(EVENT, { sub, aspect, shards: true, art, logo });
  const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z);
  const made = []; let madeBy = null;   // the meshes the item loop makes, with the item type that made them (for mergeStatic)
  // what each item is and how big it is (the click-to-inspect panel, catalog.js): measured from the meshes the item
  // made, in the item's own frame, before the still parts are joined (after that a mesh no longer belongs to one item)
  const sheet = [], aside = new WeakSet();   // aside: laid by an item but not part of it (the entrance's green carpet)
  function measure(it, objs) {
    g.updateMatrixWorld(true);
    const own = objs.find((o) => !o.isMesh && it.x != null && Math.hypot(o.position.x - it.x, o.position.z - it.z) < 0.05);
    const rot = own ? own.rotation.y : -(it.a || 0);
    const inv = new THREE.Matrix4().makeRotationY(-rot), m4 = new THREE.Matrix4(), b = new THREE.Box3(), bb = new THREE.Box3();
    const walk = (m) => {
      if (m.userData.people || aside.has(m)) return;   // the people at it and the green carpet are not part of it
      if (m.isMesh && !m.isInstancedMesh && !m.isSkinnedMesh && m.geometry) {   // light pools and bulbs are instanced
        if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
        bb.copy(m.geometry.boundingBox).applyMatrix4(m4.multiplyMatrices(inv, m.matrixWorld));
        // a moving piece (a tray, a coffee pot) waits at the origin until its first tick: not part of the item's size
        const k = bb.getCenter(new THREE.Vector3()).applyAxisAngle(new THREE.Vector3(0, 1, 0), rot);
        if (it.x == null || Math.hypot(k.x - it.x, k.z - it.z) < 40) b.union(bb);
      }
      m.children.forEach(walk);
    };
    objs.forEach(walk);
    let w, d, h, c, y0;
    if (!b.isEmpty()) {
      const k = b.getCenter(new THREE.Vector3()).applyAxisAngle(new THREE.Vector3(0, 1, 0), rot);
      w = b.max.x - b.min.x; d = b.max.z - b.min.z; c = [k.x, k.z]; y0 = b.min.y;
      h = b.max.y - Math.max(b.min.y, api.yAt ? api.yAt(k.x, k.z) - 0.2 : b.min.y);
    } else if (it.w) {   // drawn into a shared kit (the sponsor booths): the item's own size
      w = it.w; d = it.d || it.w; h = it.h || 2.5; c = [it.x, it.z]; y0 = api.yAt ? api.yAt(it.x, it.z) : 0;
    } else return;
    sheet.push({ it, t: it.t, rot, c, w, d, h, y0 });
  }
  const mesh = (geo, mat, parent = g, cast = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; parent.add(m); if (madeBy) made.push([m, madeBy]); return m; };
  // Performance (client, 2026-12-04: «حسن سرعة واداء الموقع»): an event was some 3,800 separate meshes, 4,500 draw calls
  // a frame. The pieces of items that never move (walls, gates, booths, tables, chairs, tents, fences, signs…) are
  // joined per material within 24 m squares: a few hundred draw calls, and each square is still culled and ray-tested
  // on its own. Anything that moves, is looked up later (userData), is see-through or mirrored stays as it was.
  const STILL = new Set(['gate', 'wall', 'desk', 'carpet', 'stanchion', 'vipSign', 'fence', 'arch', 'kiosk', 'bistro', 'speed', 'accuracy',
    'maze', 'courtWrap', 'bleacher', 'bench', 'barrier', 'lampRing', 'zoneArch', 'backdrop', 'roundTable', 'miniTipi', 'tipi', 'poufRug',
    'snowman', 'majlis', 'heater', 'beanbag', 'dartboard', 'airhockey', 'hoop', 'minigolf', 'pergola', 'foodTruck', 'vipEntrance']);
  // most pieces get a material of their own made with the same settings: they are joined when everything that shows
  // (colour, maps, glow at night, shader patches, a photo still to come) is the same
  const sigs = new WeakMap();
  const matSig = (m) => {
    if (sigs.has(m)) return sigs.get(m);
    const t = (x) => (x ? x.uuid : '');
    const sig = [m.type, m.color?.getHexString(), m.emissive?.getHexString(), m.emissiveIntensity, m.roughness, m.metalness, m.opacity, m.side,
      m.vertexColors, m.flatShading, m.alphaTest, m.depthWrite, m.depthTest, m.polygonOffset, m.polygonOffsetFactor, m.polygonOffsetUnits,
      t(m.map), t(m.normalMap), t(m.roughnessMap), t(m.metalnessMap), t(m.emissiveMap), t(m.alphaMap), t(m.aoMap), t(m.bumpMap), m.bumpScale,
      m.normalScale?.x, m.envMapIntensity, m.toneMapped, m.fog, m.wireframe, m.transparent, m.blending, JSON.stringify(m.userData),
      m.onBeforeCompile.toString(), m.customProgramCacheKey()].join('|');
    sigs.set(m, sig); return sig;
  };
  function mergeStatic(list) {
    g.updateMatrixWorld(true);
    const inv = g.matrixWorld.clone().invert(), rel = new THREE.Matrix4(), c = new THREE.Vector3(), buckets = new Map();
    const shownIn = (o) => { for (let p = o; p && p !== g; p = p.parent) if (!p.visible) return false; return true; };
    const plainRender = THREE.Object3D.prototype.onBeforeRender;
    const why = {}, skip = (r) => { why[r] = (why[r] || 0) + 1; };
    for (const [m, t] of list) {
      if (t !== 'still' && !STILL.has(t)) { skip('moves:' + t); continue; }
      if (!m.parent || m.isInstancedMesh || m.isSkinnedMesh || m.children.length || !shownIn(m)) { skip('kind'); continue; }
      if (Array.isArray(m.material) || m.material.transparent || !m.frustumCulled || m.onBeforeRender !== plainRender) { skip('material'); continue; }
      if (Object.keys(m.userData).length || m.geometry.morphAttributes?.position) { skip('data'); continue; }   // a box's six face groups do not matter with one material
      rel.multiplyMatrices(inv, m.matrixWorld);
      if (rel.determinant() <= 0) { skip('mirrored'); continue; }   // mirrored: its faces would turn inside out
      const geo = m.geometry, sig = Object.keys(geo.attributes).sort().map((k) => `${k}${geo.attributes[k].itemSize}${geo.attributes[k].normalized ? 'n' : ''}`).join(',') + (geo.index ? '|i' : '|n');
      if (!geo.boundingSphere) geo.computeBoundingSphere();
      c.copy(geo.boundingSphere.center).applyMatrix4(rel);
      const key = `${matSig(m.material)}|${m.castShadow ? 1 : 0}${m.receiveShadow ? 1 : 0}|${Math.floor(c.x / 24)},${Math.floor(c.z / 24)}|${sig}`;
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push([m, rel.clone()]);
    }
    const info = g.userData.merge = { made: list.length, byType: {}, joined: 0, into: 0, why, single: 0 };
    for (const [m, t] of list) info.byType[t] = (info.byType[t] || 0) + 1;
    for (const group of buckets.values()) {
      if (group.length < 2) { info.single++; continue; }
      info.joined += group.length; info.into++;
      const geos = group.map(([m, r]) => { const q = m.geometry.clone(); q.applyMatrix4(r); q.clearGroups(); return q; });
      const merged = mergeGeometries(geos, false);
      geos.forEach((q) => q.dispose());
      if (!merged) continue;
      const [first] = group[0], one = new THREE.Mesh(merged, first.material);
      one.castShadow = first.castShadow; one.receiveShadow = first.receiveShadow; one.renderOrder = first.renderOrder;
      g.add(one);
      for (const [m] of group) m.parent.remove(m);
    }
  }
  const at = (x, z, rotY, y = api.yAt ? api.yAt(x, z) : 0) => { const o = new THREE.Group(); o.position.set(x, y, z); o.rotation.y = rotY; g.add(o); return o; };
  const faceRot = (a) => -a;                          // local +x along the item's direction a (plan angle)
  const world = (o, lx, lz) => new THREE.Vector3(lx, 0, lz).applyAxisAngle(new THREE.Vector3(0, 1, 0), o.rotation.y).add(o.position);

  // the kids' lawn is a mound: how far the ground at a local point of o sits above or below o, and a mat laid over it
  const dropAt = (o, lx, lz) => { const p = world(o, lx, lz); return (api.yAt ? api.yAt(p.x, p.z) : 0) - o.position.y; };
  const drape = (o, w, d, material) => {
    const geo = new THREE.PlaneGeometry(w, d, Math.ceil(w * 3), Math.ceil(d * 3)).rotateX(-Math.PI / 2), p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) p.setY(k, dropAt(o, p.getX(k), p.getZ(k)) + 0.03);
    geo.computeVertexNormals();
    return mesh(geo, material, o, false);
  };

  const carMats = api.carMaterials;
  // a seamless artwork texture (rugs, carpets), repeated every 'metres'
  function artTex(key, metres) {
    const im = artOf(key); if (!im) return null;
    const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.needsUpdate = true;
    t.repeat.set(metres, metres); return t;
  }

  /* ---------- items ---------- */
  const booths = ev.items.some((i) => i.style === 'ruh') ? await makeBoothKit(api, g, winter ? 'شتاء الفرسان' : 'روح الفرسان') : null;
  const cars = [];
  // warm festoon bulbs (shared by every string of lights): small frosted globes, glowing at night
  const bulbGeo = new THREE.IcosahedronGeometry(0.045, 2), bulbMat = glow(std('#b9b3a6', { emissive: '#ffcf80', roughness: 0.12, metalness: 0.1 }), 6);   // clear glass by day, warm at night
  // the theatre's audience sits (audience.js): nobody is left standing about in its arena or on its steps
  const outsideTheatre = ([x, z]) => !api.amphi || Math.hypot(x - api.amphi.cx, z - api.amphi.cz) > 22.6;
  const visitors = ev.people.filter(outsideTheatre);
  const flags = [], people = visitors.map(([x, z, who, r]) => [x, z, who, r]);
  // the organizing team (deck p. 41): its own group, so the visitor count never hides them and they stay at their posts
  const staff = (ev.staff || []).map(([x, z, who, r]) => [x, z, who, r]);
  // things that move (see life.js): flames, stage beams, screens, balls, twinkling bulbs, waving flags
  const fx = { flames: [], beams: [], screens: [], points: [], flagMats: [], players: [], balls: [], keepOut: [] };
  // the sellers behind every counter: [item, x, z, who, facing]
  const vendors = [];
  const sell = (it, p, r, n, y = 0) => vendors.push([it, p.x, p.z, n % 2 ? 'abaya' : 'thobe', r, y]);
  // the entrance floor (client, 2026-11-29): a green carpet from the street edge, through the gate, past the reception
  // counter; laid on the ground under it (paving, kerb and road), with darker edges
  const CARPET_UP = 0.05;   // the carpet's top over the highest paving under it
  const carpets = [];       // [x, z, ax, az, cx, cz, W] of each green carpet, so the people walking on it stand on it
  const carpetTop = (C, s) => Math.max(...[-C[6] / 2, 0, C[6] / 2].map((e) => (api.yAt ? api.yAt(C[0] + C[2] * s + C[4] * e, C[1] + C[3] * s + C[5] * e) : 0))) + CARPET_UP;
  // the ground people stand on: the ground, or the carpet's top where they are on it (client, 2026-12-04: their feet sank in)
  const groundY = (x, z) => {
    const y = api.yAt ? api.yAt(x, z) : 0;
    for (const C of carpets) {
      const dx = x - C[0], dz = z - C[1], s = dx * C[2] + dz * C[3], e = dx * C[4] + dz * C[5];
      if (s >= -12.2 && s <= 13.8 && Math.abs(e) <= C[6] / 2 + 0.05) return Math.max(y, carpetTop(C, s));
    }
    return y;
  };
  function greenCarpet(it) {
    const th = -it.a - Math.PI / 2, ax = Math.sin(th), az = Math.cos(th), cx = Math.cos(th), cz = -Math.sin(th);
    const W = it.w - 0.5, pos = [], index = [];
    const C = [it.x, it.z, ax, az, cx, cz, W]; carpets.push(C);
    const n = Math.ceil(26 / 0.4);
    for (let i = 0; i <= n; i++) {
      const s = -12.2 + (i / n) * 26;
      const yc = carpetTop(C, s);   // over the highest paving across
      for (const e of [-W / 2, -W / 2 + 0.25, W / 2 - 0.25, W / 2]) { const x = it.x + ax * s + cx * e, z = it.z + az * s + cz * e; pos.push(x, yc, z); }
      if (i < n) for (let c = 0; c < 3; c++) { const a = i * 4 + c; index.push(a, a + 4, a + 1, a + 1, a + 4, a + 5); }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(index); geo.computeVertexNormals();
    // one colour per strip: edges darker
    const col = []; for (let i = 0; i <= n; i++) for (const k of [0, 1, 1, 0]) col.push(...(k ? [0.035, 0.2, 0.06] : [0.012, 0.075, 0.025]));   // linear colour: a deep grass green, darker edges
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    aside.add(mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }), g, false));
  }
  const partsOf = new Map();   // the objects each item added to g
  const moving = new Set();   // what the items that move added to g (the stage with its live screen, the tournaments)
  for (const it of ev.items) {
    madeBy = it.t;
    const before = g.children.length;
    switch (it.t) {
      case 'gate': {
        // every gate is an arch (client, 2026-12-04 «اجعل جميع البوابات تكون على شكل arch»): the way in across the walled
        // corridor, a broad arch with deep posts, its name on the crown, the green carpet through it
        zoneArch({ x: it.x, z: it.z, a: -it.a - Math.PI / 2, w: it.w, label: it.skin === 'vip' ? 'بوابة كبار الزوار · VIP' : `${EVENT} · بوابة الدخول`, lane: false, post: 0.75, depth: it.d, spring: 2.4 });
        if (it.skin !== 'vip') greenCarpet(it);
        break;
      }
      case 'wall': {
        const o = at(it.x, it.z, faceRot(it.a));
        const wm = it.skin === 'vip' ? vipSign('كبار الزوار', `VIP · ${EVENT}`, it.len / it.h) : panel(winter ? 'دفء يجمعنا في كل مكان' : 'أكثر من مجرد مباراة', 4, 'wall', true);
        mesh(box(it.len, it.h, 0.25), [it.skin === 'vip' ? M.vipBlack : M.deep, M.deep, M.deep, M.deep, wm, wm], o);
        if (it.skirt) mesh(box(it.len, it.skirt, 0.25, 0, -it.skirt, 0), it.skin === 'vip' ? M.vipBlack : M.deep, o);   // down to the road surface where it crosses the aisle
        lightStrip(o, it.len, it.h + 0.02, 0.3);
        break;
      }
      case 'desk': {
        const o = at(it.x, it.z, faceRot(it.a));
        const dm = it.skin === 'vip' ? vipSign('استقبال كبار الزوار', 'VIP', 3) : panel('الاستقبال', 2.7, 'desk', true);
        const side = it.skin === 'vip' ? M.vipBlack : M.deep;
        mesh(box(it.w, it.h, it.d), [side, side, side, side, dm, dm], o);
        mesh(box(it.w + 0.1, 0.05, it.d + 0.1, 0, it.h, 0), M.white, o);
        // one receptionist, beside the gate, between the desk and the wall, facing the people coming in (client, 2026-12-04)
        const p1 = world(o, 0, -0.75);
        staff.push([p1.x, p1.z, 'orgM', o.rotation.y]);
        break;
      }
      case 'flag': flags.push(it); break;
      case 'carpet': {
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(new THREE.PlaneGeometry(it.len, it.w).rotateX(-Math.PI / 2).translate(0, 0.025, 0), std('#8e1520', { roughness: 1 }), o, false);
        break;
      }
      case 'stanchion': {
        const o = at(it.x, it.z, 0);
        mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.05, 16), M.gold, o);
        mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.95, 8).translate(0, 0.5, 0), M.gold, o);
        mesh(new THREE.SphereGeometry(0.05, 10, 8).translate(0, 0.98, 0), M.gold, o);
        break;
      }
      case 'vipSign': {
        const o = at(it.x, it.z, it.a);
        mesh(new THREE.CylinderGeometry(0.04, 0.05, 2.0, 8).translate(0, 1.0, 0), M.vipBlack, o);
        mesh(box(0.7, 0.95, 0.05, 0, 1.6, 0), [M.vipBlack, M.vipBlack, M.vipBlack, M.vipBlack, vipSign('VIP', 'مواقف كبار الزوار', 0.74), vipSign('VIP', 'مواقف كبار الزوار', 0.74)], o);
        break;
      }
      case 'fence': fence(it); break;
      case 'arch': zoneArch({ x: it.x, z: it.z, a: faceRot(it.a), w: it.w, label: it.label, lane: false }); break;   // an arch like every gate
      case 'kiosk': kiosk(it); break;
      case 'foodTruck': foodTruck(it); break;
      case 'car': cars.push(it); break;
      case 'bistro': {
        // café table with four chairs and a parasol, on the walkway in front of the trucks
        const o = at(it.x, it.z, -it.a + rnd());
        mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.04, 20).translate(0, 0.74, 0), M.white, o);
        mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.74, 8).translate(0, 0.37, 0), M.black, o);
        mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.4, 8).translate(0, 1.2, 0), M.black, o);
        mesh(new THREE.ConeGeometry(1.2, 0.45, 8, 1, true).translate(0, 2.35, 0), std(winter ? '#f1ebe0' : '#0f6b3e', { side: THREE.DoubleSide, roughness: 0.9 }), o);
        // chairs out at 0.80 m so knees clear the Ø0.8 top; the seat top at 0.49 m like the tournament chairs, which the
        // seated pose fits; a guest sits on the chair (sitM / sitF, 6 cm in front of its centre) facing the table
        for (let k = 0; k < 4; k++) {
          const a = k * Math.PI / 2 + Math.PI / 4, cx = Math.sin(a) * 0.8, cz = Math.cos(a) * 0.8;
          const ch = new THREE.Group(); ch.position.set(cx, 0, cz); ch.rotation.y = a; o.add(ch);
          mesh(box(0.42, 0.04, 0.42, 0, 0.45, 0), M.woodDark, ch); mesh(box(0.42, 0.42, 0.04, 0, 0.49, 0.2), M.woodDark, ch);
          [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([u, v]) => mesh(box(0.03, 0.45, 0.03, u * 0.18, 0, v * 0.18), M.black, ch, false));
          if (rnd() < 0.45) { const p = world(o, Math.sin(a) * 0.74, Math.cos(a) * 0.74); people.push([p.x, p.z, rnd() < 0.5 ? 'sitM' : 'sitF', o.rotation.y + a + Math.PI, -0.32]); }
        }
        break;
      }
      case 'speed': {
        // «قوة السرعة»: five 1.2 m stands with shapes on a 2.5 x 1.5 m mat (deck p. 12)
        const o = at(it.x, it.z, faceRot(it.a));
        drape(o, 2.5, 1.5, std('#1f7a4a'));
        const stand = panel('', 0.33);
        ['#e23b3b', '#2f6fe0', '#27c2c9', '#7b3fd1', '#e0479a'].forEach((c, i) => {
          const x = -1.0 + i * 0.5, y = dropAt(o, x, -0.55);
          mesh(box(0.4, 0.1, 0.3, x, y, -0.55), M.green, o);
          mesh(box(0.36, 1.1, 0.06, x, y + 0.1, -0.55), [M.green, M.green, M.green, M.green, stand, M.white], o);
          mesh(new THREE.CircleGeometry(0.12, [24, 4, 3, 5, 6][i]).translate(x, y + 0.85, -0.515), std(c), o, false);
        });
        break;
      }
      case 'accuracy': {
        // «قوة الدقة»: 3 x 2 m wall with six round targets (deck p. 13)
        const o = at(it.x, it.z, faceRot(it.a));
        const y = Math.min(...[-1.6, 0, 1.6].map((x) => dropAt(o, x, -0.9)));   // sits on its lowest point: never floats
        mesh(box(3.0, 2.0, 0.25, 0, y + 0.1, -0.9), [M.green, M.green, M.green, M.green, sign('قوة الدقة', { aspect: 1.5, holes: true }), M.green], o);
        mesh(box(3.2, 0.1, 0.8, 0, y, -0.9), M.green, o);
        break;
      }
      case 'vipEntrance': vipEntrance(it); break;
      case 'regDesk': case 'refTable': case 'refStand': case 'courtGames': case 'theatreVendors': case 'hosts': case 'camp': case 'pitchGate': break;   // built together below
      case 'maze': maze(it); break;
      case 'courtWrap': courtWrap(it); break;
      case 'bleacher': {
        const o = at(it.x, it.z, Math.atan2(it.faceX - it.x, it.faceZ - it.z));
        [0, 1, 2].forEach((k) => mesh(box(it.w, 0.42 * (k + 1), 0.8, 0, 0, 0.8 - k * 0.8), k % 2 ? M.green : M.deep, o));
        for (let k = 0; k < 3; k++) for (let s = -3; s <= 3; s += 1.2) if (rnd() < 0.6) { const p = world(o, s, 0.8 - k * 0.8); people.push([p.x, p.z, rnd() < 0.6 ? 'thobe' : 'abaya', o.rotation.y, 0.42 * (k + 1) - 0.35]); }
        break;
      }
      case 'bench': {
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(box(it.w, 0.45, 0.5), M.green, o); mesh(box(it.w, 0.5, 0.08, 0, 0.45, -0.22), M.green, o);
        mesh(box(it.w + 0.2, 0.06, 1.0, 0, 2.1, 0), std('#cfe6dc', { transparent: true, opacity: 0.7 }), o);
        [-1, 1].forEach((s) => mesh(box(0.06, 2.1, 0.06, s * it.w / 2, 0, -0.4), M.black, o));
        break;
      }
      case 'barrier': barrier(it); break;
      case 'lampRing': {
        // warm lamp posts round the lawn, festoons between them, light pooled on the grass (client: light the zones)
        const y = (x, z) => (api.yAt ? api.yAt(x, z) : 0), H = it.h || 2.7, post = new THREE.CylinderGeometry(0.035, 0.05, H, 8).translate(0, H / 2, 0);
        const head = glow(std('#fff2d6', { emissive: '#ffc878' }), 3);
        it.pts.forEach(([x, z]) => { const o = at(x, z, 0); mesh(post, M.black, o); mesh(new THREE.SphereGeometry(0.11, 12, 8).translate(0, H + 0.05, 0), head, o, false); });
        stringLights(it.pts.map(([x, z], k) => { const [x2, z2] = it.pts[(k + 1) % it.pts.length]; return [x, z, y(x, z) + H - 0.05, x2, z2, y(x2, z2) + H - 0.05]; }).filter((l, k) => it.closed !== false || k < it.pts.length - 1), 0.35);
        pools(it.pts.map(([x, z]) => [x, z, 2.4]), '#ffd39a', 0.38);
        break;
      }
      case 'zoneArch': zoneArch(it); break;
      case 'tournament': (fx.tickers ||= []).push(buildTournament({ THREE, g, at, mesh, box, std, makePeople, mergeGeometries, rnd, tmp, ground: groundY, lite: api.coarse }, it)); break;
      case 'backdrop': {
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(box(it.w, it.h, 0.15, 0, 0.3, 0), [M.deep, M.deep, M.deep, M.deep, sign(it.label, { sub: EVENT, aspect: it.w / it.h, shards: true, art: 'backdrop', logo: 'top' }), M.deep], o);
        [-1, 1].forEach((s) => mesh(box(0.1, 0.3, 0.6, s * (it.w / 2 - 0.3), 0, 0), M.black, o));
        break;
      }
      case 'stage': stage(it); break;
      case 'roundTable': {
        // workshops for children: a round table at a child's height and moulded plastic children's chairs in soft colours,
        // the children sitting on them (client, 2026-12-04, with a photo of the chairs; they used to float over cubes)
        const o = at(it.x, it.z, rnd() * 6);
        // sized for children of about 1.4 m (school size 5: seat 38–39 cm, table 62 cm)
        mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.04, 28).translate(0, 0.62, 0), M.white, o);
        mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.62, 10).translate(0, 0.31, 0), std('#2f5fc4', { roughness: 0.45 }), o);
        mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.03, 18).translate(0, 0.015, 0), std('#2f5fc4', { roughness: 0.45 }), o);
        for (let k = 0; k < it.seats; k++) {
          const a = k / it.seats * Math.PI * 2, cx = Math.sin(a) * 0.98, cz = Math.cos(a) * 0.98;
          const ch = new THREE.Group(); ch.position.set(cx, dropAt(o, cx, cz), cz); ch.rotation.y = a + Math.PI; o.add(ch);   // its front to the table
          kidChair(ch, k + Math.floor(Math.abs(it.x)));
          if (k % 2 === 0) { const p = world(o, cx, cz); people.push([p.x, p.z, 'kidSit', o.rotation.y + a + Math.PI, 0, undefined, undefined, 'chair']); }
        }
        break;
      }
      case 'miniTipi': tipi(it.x, it.z, 0.8, 1.7, rnd() * 6, true); break;
      case 'tipi': tipi(it.x, it.z, it.r, it.h, it.a, false); break;
      case 'poufRug': poufRug(it); break;
      case 'snowman': {
        const o = at(it.x, it.z, faceRot(it.a));
        [[0.55, 0.5], [0.4, 1.25], [0.28, 1.8]].forEach(([r, y]) => mesh(new THREE.SphereGeometry(r, 18, 12).translate(0, y, 0), M.snow, o));
        mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.32, 16).translate(0, 2.2, 0), M.black, o);
        mesh(new THREE.ConeGeometry(0.05, 0.3, 8).rotateX(Math.PI / 2).translate(0, 1.8, 0.4), std('#e8742c'), o);
        mesh(new THREE.TorusGeometry(0.3, 0.06, 8, 18).rotateX(Math.PI / 2).translate(0, 1.55, 0), std('#0f5c37'), o);
        break;
      }
      case 'majlis': {
        // winter majlis at the stage (deck p. 68-69): patterned rug, low table, poufs, lantern
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(new THREE.PlaneGeometry(2.8, 2.8).rotateX(-Math.PI / 2).translate(0, 0.02, 0), std('#ffffff', { map: artTex('tex-sadu', 2) || tex.rug, roughness: 1 }), o, false);
        mesh(box(1.0, 0.32, 0.6), M.woodDark, o);
        mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.28, 8).translate(0, 0.32, 0), M.warm, o);
        [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([a, b], i) => mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.38, 12).translate(a * 1.05, 0.19, b * 0.85), std(['#b2342e', '#d9b37a', '#8a1f22', '#c9a46a'][i]), o));
        // the guests sit on the cushions, turned to their table and the stage (the cushion behind the stage's view stays free)
        const stg = ev.items.find((i) => i.t === 'stage');
        const places = [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([a, b]) => world(o, a * 1.05, b * 0.85)).sort((a, b) => Math.hypot(b.x - stg.x, b.z - stg.z) - Math.hypot(a.x - stg.x, a.z - stg.z)).slice(0, 3);
        places.forEach((p, k) => {
          if (k === 2 && rnd() < 0.35) return;
          const tx = it.x - p.x, tz = it.z - p.z, sx = stg.x - p.x, sz = stg.z - p.z, t1 = Math.hypot(tx, tz), t2 = Math.hypot(sx, sz);
          people.push([p.x, p.z, rnd() < 0.5 ? 'sitM' : 'sitF', Math.atan2(tx / t1 + sx / t2, tz / t1 + sz / t2), -0.42]);
        });
        break;
      }
      case 'heater': {
        const o = at(it.x, it.z, 0);
        mesh(new THREE.CylinderGeometry(0.25, 0.3, 0.1, 16), M.metal, o);
        mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.1, 8).translate(0, 1.05, 0), M.metal, o);
        mesh(new THREE.ConeGeometry(0.5, 0.35, 16).rotateX(Math.PI).translate(0, 2.3, 0), M.metal, o);
        fx.flames.push(mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.5, 10), glow(std('#ff9a4a', { emissive: '#ff7a2a' }), 3), o));
        fx.flames.at(-1).position.y = 1.7;
        break;
      }
      case 'screen': {
        // open-air cinema «SNOW SCREEN» (deck p. 65)
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(box(it.w + 0.4, it.h + 0.4, 0.3, 0, 1.2, 0), M.black, o);
        mesh(new THREE.PlaneGeometry(it.w, it.h).translate(0, 1.4 + it.h / 2, 0.16), glow(new THREE.MeshStandardMaterial({ map: tex.snowScene, emissiveMap: tex.snowScene, emissive: '#ffffff' }), 0.9), o, false);
        tex.snowScene.repeat.set(0.5, 1); fx.screens.push(tex.snowScene);
        [-1, 1].forEach((s) => mesh(box(0.2, 1.4, 1.2, s * it.w / 2, 0, -0.3), M.black, o));
        break;
      }
      case 'beanbag': {
        const o = at(it.x, it.z, it.a + (rnd() - 0.5) * 0.4);
        mesh(new THREE.SphereGeometry(0.55, 14, 10).scale(1, 0.55, 1.1).translate(0, 0.3, 0), std(['#e9e1d2', '#c9b79a', '#1f5c3f', '#efe9df'][Math.floor(rnd() * 4)], { roughness: 1 }), o);
        mesh(box(0.7, 0.06, 0.5, 0, 0.5, -0.25), std('#2f6b4d', { roughness: 1 }), o);
        if (rnd() < 0.75) people.push([it.x, it.z, ['thobe', 'abaya', 'kid'][Math.floor(rnd() * 3)], o.rotation.y, -0.45]);
        break;
      }
      case 'dartboard': {
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.2, 40).rotateX(Math.PI / 2).translate(0, 1.5, 0), new THREE.MeshStandardMaterial({ map: tex.dart }), o);
        mesh(box(0.15, 1.0, 0.15, -0.5, 0, -0.2), M.black, o); mesh(box(0.15, 1.0, 0.15, 0.5, 0, -0.2), M.black, o);
        [[-0.4, 3.2, 'thobe'], [0.6, 3.6, 'kid']].forEach(([x, z, who]) => { const p = world(o, x, z); people.push([p.x, p.z, who, o.rotation.y + Math.PI]); });
        break;
      }
      case 'airhockey': {
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(box(2.2, 0.8, 1.2), M.black, o); mesh(box(2.1, 0.03, 1.1, 0, 0.8, 0), std('#e9eef2'), o);
        mesh(box(2.2, 0.08, 0.06, 0, 0.8, 0.57), std('#2f6fe0'), o); mesh(box(2.2, 0.08, 0.06, 0, 0.8, -0.57), std('#2f6fe0'), o);
        const p1 = world(o, 1.5, 0), p2 = world(o, -1.5, 0);
        people.push([p1.x, p1.z, 'kid', o.rotation.y - Math.PI / 2], [p2.x, p2.z, 'thobe', o.rotation.y + Math.PI / 2]);
        break;
      }
      case 'hoop': {
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(box(0.12, 3.0, 0.12, 0, 0, -1.2), M.black, o);
        mesh(box(1.2, 0.8, 0.05, 0, 2.6, -1.1), M.white, o);
        mesh(new THREE.TorusGeometry(0.23, 0.02, 6, 20).rotateX(Math.PI / 2).translate(0, 2.65, -0.85), std('#e8742c'), o);
        { const p = world(o, 0.3, 1.6); people.push([p.x, p.z, 'kid', o.rotation.y + Math.PI]); }
        break;
      }
      case 'minigolf': {
        const o = at(it.x, it.z, faceRot(it.a));
        if (it.compact) {   // the fitness court's free strip: a 5.4 x 2.2 m course of two lanes
          mesh(box(5.8, 0.05, 2.5, 0, 0, 0), std('#d9cdb4'), o, false);
          mesh(new THREE.PlaneGeometry(5.4, 2.2).rotateX(-Math.PI / 2).translate(0, 0.06, 0), std('#3cb868'), o, false);
          [[-2.7, 0, 0.1, 2.2], [2.7, 0, 0.1, 2.2], [0, -1.1, 5.4, 0.1], [0, 1.1, 5.4, 0.1], [-0.6, 0, 4.2, 0.08]].forEach(([x, z, w, d]) => mesh(box(w, 0.12, d, x, 0, z), M.woodDark, o));
          [[2.2, -0.55], [-2.2, 0.55]].forEach(([x, z]) => { mesh(box(0.02, 0.5, 0.02, x, 0, z), M.white, o); mesh(new THREE.PlaneGeometry(0.18, 0.12).translate(x + 0.09, 0.45, z), std('#e23b3b', { side: THREE.DoubleSide }), o, false); });
          [[-2.3, -1.6, 'kid'], [-1.2, 1.7, 'thobe']].forEach(([x, z, who]) => { const p = world(o, x, z); people.push([p.x, p.z, who, o.rotation.y + (z < 0 ? 0 : Math.PI)]); });
          break;
        }
        mesh(box(6.6, 0.04, 4.6, 0, 0, 0), std('#d9cdb4'), o, false);      // a pale deck under the course, so it reads on the pitch
        mesh(new THREE.PlaneGeometry(6, 4).rotateX(-Math.PI / 2).translate(0, 0.05, 0), std('#3cb868'), o, false);
        [[-1.6, -1.6, 'kid'], [-2.3, 1.5, 'thobe']].forEach(([x, z, who]) => { const p = world(o, x, z); people.push([p.x, p.z, who, o.rotation.y + Math.PI / 2]); });
        [[-3, 0, 0.1, 4], [3, 0, 0.1, 4], [0, -2, 6, 0.1], [0, 2, 6, 0.1], [0, 0.6, 3, 0.1]].forEach(([x, z, w, d]) => mesh(box(w, 0.12, d, x, 0, z), M.woodDark, o));
        [[-2, -1.2], [2, 1.2]].forEach(([x, z]) => { mesh(box(0.02, 0.6, 0.02, x, 0, z), M.white, o); mesh(new THREE.PlaneGeometry(0.2, 0.14).translate(x + 0.1, 0.55, z), std('#e23b3b', { side: THREE.DoubleSide }), o, false); });
        break;
      }
      case 'pergola': {
        // «ورش العمل» wooden pergola with tables and poufs (deck p. 63)
        const o = at(it.x, it.z, faceRot(it.a));
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(box(0.15, 2.8, 0.15, sx * (it.w / 2 - 0.1), 0, sz * (it.d / 2 - 0.1)), M.wood, o);
        for (let k = -2; k <= 2; k++) mesh(box(0.1, 0.12, it.d + 0.4, k * it.w / 5, 2.8, 0), M.wood, o);
        mesh(box(it.w + 0.4, 0.15, 0.15, 0, 2.8, it.d / 2), M.wood, o); mesh(box(it.w + 0.4, 0.15, 0.15, 0, 2.8, -it.d / 2), M.wood, o);
        mesh(box(3.4, 0.6, 0.08, 0, 2.95, it.d / 2 + 0.1), sign(it.label || 'ورش العمل', { aspect: 5.6, wood: true }), o);
        // the people at the workshop: on the poufs, turned to their table
        [-1.4, 1.4].forEach((x) => [-0.6, 0, 0.6].forEach((dx) => [-0.7, 0.7].forEach((dz, k) => { if (rnd() < 0.6) { const p = world(o, x + dx, dz); people.push([p.x, p.z, rnd() < 0.3 ? 'kidSit' : rnd() < 0.55 ? 'sitF' : 'sitM', o.rotation.y + (dz > 0 ? Math.PI : 0), -0.36]); } })));
        [-1.4, 1.4].forEach((x) => { mesh(box(1.8, 0.75, 0.8, x, 0, 0), M.wood, o); [-0.6, 0, 0.6].forEach((dx) => [-0.7, 0.7].forEach((dz) => mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.42, 12).translate(x + dx, 0.21, dz), std('#e6dccb'), o))); });
        const a = world(o, -it.w / 2, 0), b = world(o, it.w / 2, 0);
        stringLights([[a.x, a.z, 2.75, b.x, b.z, 2.75]], 0.25);
        break;
      }
      case 'firecamp': {
        // fire pit with sofas around it (deck p. 49)
        const o = at(it.x, it.z, it.a);
        mesh(new THREE.CylinderGeometry(0.7, 0.8, 0.4, 20), std('#6b6660'), o);
        fx.flames.push(mesh(new THREE.ConeGeometry(0.45, 0.8, 10).translate(0, 0.35, 0), glow(std('#ff8a3a', { emissive: '#ff6a1a', transparent: true, opacity: 0.9 }), 3.5), o, false));
        fx.flames.at(-1).position.y = 0.4;
        for (let k = 0; k < 4; k++) {
          const s = new THREE.Group(); s.rotation.y = k * Math.PI / 2; o.add(s);
          const sofa = new THREE.Group(); sofa.position.z = 2.3; s.add(sofa);
          mesh(box(2.0, 0.42, 0.8), std('#d8ccb8'), sofa); mesh(box(2.0, 0.4, 0.2, 0, 0.42, 0.3), std('#cbbda6'), sofa);
          mesh(box(0.7, 0.04, 0.5, -0.5, 0.43, -0.1), std('#8a2e28'), sofa);
          const p = world(o, Math.sin(k * Math.PI / 2) * 2.2, Math.cos(k * Math.PI / 2) * 2.2);
          people.push([p.x, p.z, rnd() < 0.5 ? 'thobe' : 'abaya', o.rotation.y + k * Math.PI / 2 + Math.PI, -0.35]);
        }
        pools([[it.x, it.z, 4]], '#ff9a4a', 0.7);
        break;
      }
      default: break;
    }
    if (!STILL.has(it.t)) for (let k = before; k < g.children.length; k++) moving.add(g.children[k]);
    partsOf.set(it, g.children.slice(before));
  }

  booths?.finish();
  madeBy = null;

  /* ---------- flags (vertical branded banners, deck p. 8, 53) ---------- */
  // feather flags, as at real events (the approved images): a fibreglass pole that bends over at the top, the printed
  // sail hanging from it — straight along the pole, curving round the top, with its free edge a gentle convex line
  const feather = (Hf) => {
    const W = 0.8, base = 0.35, top = Hf, nx = 8, ny = 24, pos = [], uv = [], idx = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
      const v = j / ny, u = i / nx, y = base + (top - base) * v;
      const t = Math.max(0, (v - 0.72) / 0.28), edge = W * (1 - 0.55 * t * t) * (0.96 + 0.04 * Math.sin(v * Math.PI));   // the sail narrows into the curved top
      const bend = 0.16 * t * t;   // the pole bows forward at the top
      pos.push(0.04 + u * edge + bend * u, y - 0.55 * t * t * u * 0.4, 0); uv.push(u * edge / W, v);
    }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    return geo;
  };
  const poleGeo = (Hf) => { const pts = []; for (let k = 0; k <= 12; k++) { const v = k / 12, t = Math.max(0, (v - 0.75) / 0.25); pts.push(new THREE.Vector3(0.16 * t * t * 0.6, v * Hf, 0)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.018, 6); };
  const flagSail = () => sign(EVENT, { aspect: 768 / 2816, vertical: true, shards: true, art: 'flag', logo: 'top', H: api.coarse ? 512 : 1408 });
  const sailMat = flags.length ? flagSail() : null;
  if (sailMat) { sailMat.side = THREE.DoubleSide; fx.flagMats.push(sailMat); }
  for (const f of flags) {
    const o = at(f.x, f.z, rnd() * 6), Hf = Math.max(3.2, f.h * 0.9);
    mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.06, 16).translate(0, 0.03, 0), M.black, o);   // the cross base, under a weight disc
    mesh(poleGeo(Hf), M.metal, o);
    mesh(feather(Hf), sailMat, o).castShadow = true;
    partsOf.set(f, [o]);
  }
  stringLights(ev.lights);
  eventLights();
  parkedCars(cars);
  for (const [it, objs] of partsOf) if (!['car', 'hosts', 'courtGames'].includes(it.t)) measure(it, objs);
  // each tournament table is a piece of its own (client 2026-12-04: «تعامل مع كل طاولة انها قطعة»): the table, its four
  // folding chairs, the cloth or board; the tournament record stays for the whole zone
  for (const [it, objs] of partsOf) if (it.t === 'tournament') it.tables.forEach(([x, z], n) => {
    const o = objs.find((q) => !q.isMesh && Math.hypot(q.position.x - x, q.position.z - z) < 0.05);
    if (o) measure({ t: 'cardTable', game: it.game, x, z, a: it.axis, n: n + 1, of: it }, [o]);
  });
  // everything built so far stands still, but for what the moving items made; the players, balls, linesmen's flags,
  // crowds and actors come after this point and are left alone
  {
    const list = [], under = (o) => { for (let p = o; p && p !== g; p = p.parent) if (moving.has(p)) return true; return false; };
    g.traverse((o) => { if (o.isMesh && !under(o)) list.push([o, 'still']); });
    for (const [m, t] of made) if (STILL.has(t) ? !under(m) : t === 'tournament') list.push([m, 'still']);   // a tournament's tables and chairs stand still; its cards and marbles are not made by mesh()
    mergeStatic([...new Map(list.map((e) => [e[0], e])).values()]);
  }
  // the tournaments are being played (روح الفرسان): 5-a-side on the pitch, padel on both courts
  const park = api.park;
  if (park) {   // football on the pitch in both events (a tournament in روح الفرسان, friendly games in winter)
    const P = park.pitch, ca = Math.cos(P.angle), sa = Math.sin(P.angle);
    const onPitch = (u, v) => [P.x + ca * u - sa * v, P.z + sa * u + ca * v];   // u across, v along the pitch
    const team = [BIBS.orange, BIBS.blue];
    // 5-a-side (client 2026-12-04: «انها مباراة خماسية ليست سداسية»): a keeper and four, two at the back and two up
    for (let t = 0; t < 2; t++) for (let k = 0; k < 5; k++) {
      const home = k === 0 ? [0, (t ? 1 : -1) * (P.l / 2 - 1.6)] : [(k % 2 ? -1 : 1) * P.w * 0.22, (t ? 1 : -1) * (k < 3 ? P.l * 0.3 : P.l * 0.12)];
      const [x, z] = onPitch(...home);
      fx.players.push({ i: people.length, kind: 'football', team: t, keeper: k === 0, home, u: home[0], v: home[1] });
      people.push([x, z, 'player', 0, 0, team[t], k + 1]);
    }
    // the referee runs with play, a few steps off the ball
    fx.players.push({ i: people.length, kind: 'ref', u: 3, v: 0, home: [3, 0] });
    people.push([...onPitch(3, 0), 'ref', 0, 0]);
    // no assistant referees: 5-a-side has no offside, one referee runs the game (the scoring table keeps time and score)
    fx.pitch = { ...P, onPitch };
    fx.balls.push(mesh(new THREE.SphereGeometry(0.11, 12, 8), std('#ffffff'), g));
    if (!winter) park.padel.forEach((c, ci) => {
      const cc = Math.cos(c.angle), cs = Math.sin(c.angle);
      for (let side = -1; side <= 1; side += 2) for (let k = -1; k <= 1; k += 2) {
        const u = k * 2.4, v = side * 6.5;
        fx.players.push({ i: people.length, kind: 'padel', court: ci, side, u, v, home: [u, v] });
        // four teams, two on each court, each pair in its own colour, numbered 1 and 2
        people.push([c.x + cc * u - cs * v, c.z + cs * u + cc * v, 'player', 0, 0, [[BIBS.orange, BIBS.yellow], [BIBS.red, BIBS.purple]][ci % 2][side < 0 ? 0 : 1], k < 0 ? 1 : 2]);
      }
      fx.balls.push(mesh(new THREE.SphereGeometry(0.05, 10, 8), std('#e6ff3a', { emissive: '#7a8a10', emissiveIntensity: 0.3 }), g));
    });
  }
  const list = people.filter((p) => isFinite(p[0]) && isFinite(p[1]));
  // a reserve of visitors the «عدد الزوار» control brings in (they start hidden)
  const POOL = 1500, poolStart = list.length;
  for (let k = 0; k < POOL; k++) { const r = rnd(); list.push([0, 0, r < 0.15 ? 'kid' : r < 0.6 ? 'thobe' : 'abaya', 0, -200]); }
  const desks = ev.items.filter((i) => ['regDesk', 'refTable', 'refStand'].includes(i.t));
  // a registration desk always stands beside its zone's arch (outside it, or just inside where the outside is planted),
  // facing the people arriving (client, 2026-12-04); side and lz were chosen where the ground is paved
  for (const d of desks) {
    if (d.t !== 'regDesk') continue;
    const arch = ev.items.find((q) => q.t === 'zoneArch' && q.label === d.sport); if (!arch) continue;
    // no desk (Baloot, Jackaroo: client, 2026-12-04): the organizer stands at the arch's post, turned to the lane
    const side = d.side || 1, lx = side * (arch.w / 2 + 0.42 + (d.noDesk ? 0.4 : 1.0)), lz = d.noDesk ? 0.85 : d.lz ?? 1.15, c = Math.cos(arch.a), s = Math.sin(arch.a);
    d.x = arch.x + c * lx + s * lz; d.z = arch.z - s * lx + c * lz; d.a = arch.a + (d.noDesk ? -side * 0.7 : 0);
  }
  const share = (list, from) => {   // what one builder made for several items goes to the nearest of them
    const objs = g.children.slice(from), by = new Map(list.map((it) => [it, []])), v = new THREE.Vector3();
    for (const o of objs) {
      new THREE.Box3().setFromObject(o).getCenter(v);
      let best = null, bd = Infinity; for (const it of list) { const dd = Math.hypot(v.x - it.x, v.z - it.z); if (dd < bd) { bd = dd; best = it; } }
      if (best && bd < 4) by.get(best).push(o);
    }
    for (const [it, o] of by) if (o.length) measure(it, o);
  };
  let from = g.children.length;
  if (desks.length) { const run = buildSportsDesks({ THREE, g, items: desks, at, mesh, box, std, sign, M, makePeople, mergeGeometries, rnd, tmp, ground: groundY, lite: api.coarse, keepOut: fx.keepOut }); if (run) (fx.tickers ||= []).push(run); }
  share(desks, from);
  const games = ev.items.find((i) => i.t === 'courtGames');
  if (games) (fx.tickers ||= []).push(buildCourtGames({ THREE, g, makePeople, mergeGeometries, rnd, tmp, ground: groundY, lite: api.coarse, std, keepOut: fx.keepOut }));
  const stageIt = ev.items.find((i) => i.t === 'stage');
  const audience = buildAudience({ THREE, g, makePeople, mergeGeometries, rnd, tmp, yAt: api.yAt, lite: api.coarse, focus: () => api.focus }, api.amphi, stageIt);
  if (audience) (fx.tickers ||= []).push(audience.tick);
  const crew = { THREE, g, at, mesh, box, std, sign, M, glow, pools, makePeople, mergeGeometries, rnd, tmp, ground: groundY, lite: api.coarse, keepOut: fx.keepOut };
  from = g.children.length;
  if (ev.items.some((i) => i.t === 'theatreVendors')) { const run = buildConcessions({ ...crew, amphi: api.amphi, stage: stageIt, winter }); if (run) (fx.tickers ||= []).push(run); }
  const tv = ev.items.find((i) => i.t === 'theatreVendors');
  // each cart is one turned group; the trays the roaming sellers carry move about and are left out
  if (tv) g.children.slice(from).filter((o) => o.isGroup && o.children.some((c) => c.isMesh)).forEach((o) => { const n = sheet.length; measure({ t: 'cart', x: o.position.x, z: o.position.z }, [o]); if (sheet[n] && sheet[n].w < 0.8) sheet.splice(n, 1); });
  const posts = ev.items.filter((i) => i.t === 'hosts');
  if (posts.length) { const run = buildHosts({ ...crew, items: posts, tables: ev.items.filter((i) => i.t === 'roundTable') }); if (run) (fx.tickers ||= []).push(run); }
  for (const camp of ev.items.filter((i) => i.t === 'camp')) { from = g.children.length; (fx.tickers ||= []).push(buildCamp({ ...crew, fx, bulbGeo, bulbMat }, camp)); measure(camp, g.children.slice(from)); }
  // a sheet record of known size (pieces drawn into shared meshes, or permanent ones the event uses)
  const record = (it, x, z, rot, w, d, h) => sheet.push({ it, t: it.t, rot, c: [x, z], w, d, h, y0: api.yAt ? api.yAt(x, z) : 0 });
  for (const camp of ev.items.filter((i) => i.t === 'camp')) for (const p of camp.pieces || []) record({ ...p, of: camp, lights: camp.lights }, p.x, p.z, p.rot, p.w, p.d, p.h);
  // the fitness court the event plays on (court games): the court and each piece on it, from fitness-court.js
  if (games) {
    const cx = COURT.reduce((n, p) => n + p[0], 0) / 4, cz = COURT.reduce((n, p) => n + p[1], 0) / 4, rot = -Math.atan2(COURT[1][1] - COURT[0][1], COURT[1][0] - COURT[0][0]);
    const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
    record({ t: 'fitnessCourt', x: cx, z: cz, discs: DISCS.length }, cx, cz, rot, (len(COURT[0], COURT[1]) + len(COURT[3], COURT[2])) / 2, (len(COURT[1], COURT[2]) + len(COURT[0], COURT[3])) / 2, 3.95);
    for (const [t, x, z, w, d, h, extra] of FITNESS_PIECES) record({ t, x, z, ...extra }, x, z, 0, w, d, h);
  }
  const crowd = makePeople(THREE, { mergeGeometries, rnd, tmp, ground: groundY, lite: api.coarse }, list);
  crowd.userData.limit(poolStart);   // the extra visitors are drawn only once they are brought in
  g.add(crowd);
  let sellers = null;
  if (vendors.length) {
    const aprons = makePeople(THREE, { mergeGeometries, rnd, tmp, ground: groundY, lite: api.coarse }, vendors.map(([, x, z, who, r, y]) => [x, z, who, r, y, winter ? '#7a2e28' : '#0f6b3e']));
    g.add(aprons);
    const all = vendors.map(([it, x, z, , r, y], i) => ({ it, i, x, z, y, r, heading: r, beat: i * 2.3, line: null }));
    sellers = { crowd: aprons, list: all, of: new Map(all.map((s) => [s.it, s])) };
  }
  const staffCrowd = makePeople(THREE, { mergeGeometries, rnd, tmp, ground: groundY, lite: api.coarse }, staff);
  g.add(staffCrowd);
  // what each person does: the crowd walks or browses, kids run about, the troupe dances, players play
  const nCrowd = visitors.length;
  const actors = list.map(([x, z, who, r, y0 = 0], i) => ({
    i, x, z, who, r, y0,
    role: i >= poolStart ? 'pool' : i < nCrowd ? (who === 'kid' ? 'kid' : y0 > 0.1 ? 'idle' : rnd() < 0.5 ? 'walk' : 'idle') : who === 'heritage' ? 'dance' : who === 'player' ? 'player' : 'still',
  }));
  kit.refreshNight(); api.dirty();
  g.userData.sheet = sheet;
  return { group: g, crowd, actors, fx, winter, poolStart, staffCrowd, staff, sellers, audience: audience?.seated || 0, sheet };

  /* ================= helpers ================= */
  function kiosk(it) {
    // 2 x 2 x 2.5 m kiosk (deck p. 16); winter re-skins the same frame (p. 48, 60, 61, 67)
    const rot = -it.a + (it.face < 0 ? Math.PI : 0);
    const o = at(it.x, it.z, rot);
    const W = it.w, D = it.d, H = it.h, style = it.style;
    if (style === 'ruh') {   // «السوق والرعاة»: the sponsor booth of the client's reference (booth.js)
      booths.add(o, it.n, W, D, H);
      const lp = world(o, 0, 1.5);
      sell(it, world(o, it.n % 3 === 0 ? 0.27 : 0, -0.14), rot, it.n);   // standing inside, behind the counter
      pools([[lp.x, lp.z, 2.0]], '#ffc27a', 0.8);
      return;
    }
    const cuisine = style.startsWith('cuisine'), cabin = style === 'winter', retail = style === 'retail', coffee = style === 'coffee';
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => mesh(box(0.08, H, 0.08, a * (W / 2 - 0.04), 0, b * (D / 2 - 0.04)), M.black, o));
    mesh(box(W, 0.06, D, 0, H - 0.06, 0), M.black, o);
    mesh(box(W - 0.1, H - 0.1, 0.05, 0, 0, -D / 2 + 0.06), M.wood, o);
    [0.9, 1.4].forEach((y) => mesh(box(W - 0.3, 0.04, 0.28, 0, y, -D / 2 + 0.2), M.wood, o));
    mesh(box(W - 0.3, 0.03, D - 0.3, 0, H - 0.12, 0), M.warm, o, false);
    const sideMat = winter ? M.wood : panel('', 0.8);
    [-1, 1].forEach((s) => mesh(box(0.05, H - 0.1, D - 0.1, s * (W / 2 - 0.03), 0, 0), sideMat, o));
    mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.0, 16).translate(-W / 2 + 0.45, 0.5, D / 2 - 0.4), M.wood, o);
    if (cuisine || coffee || cabin) { const front = sign(EVENT, { aspect: 3.5, wood: true }); mesh(box(W - 0.3, 1.0, 0.45, 0, 0, D / 2 - 0.3), [M.wood, M.wood, M.wood, M.wood, front, M.wood], o); }
    const name = cuisine ? CUISINE[style] || 'مأكولات عالمية' : coffee ? 'قهوة وحلويات' : retail ? 'بوتيك' : cabin ? 'مشروبات ساخنة' : 'اسم المتجر';
    const head = sign(name, { sub: winter ? '' : 'STORE NAME', aspect: 4.5, light: !winter });
    mesh(box(W + 0.1, 0.45, 0.06, 0, H - 0.5, D / 2 + 0.02), [M.black, M.black, M.black, M.black, head, M.black], o);
    if (cabin || retail || coffee) {
      mesh(new THREE.CylinderGeometry(0.02, 1.0, 0.7, 4, 1).rotateY(Math.PI / 4).scale(1.15, 1, 1.15).translate(0, H + 0.35, 0), M.woodDark, o);
      if (cabin || coffee) mesh(new THREE.CylinderGeometry(0.02, 1.02, 0.4, 4, 1).rotateY(Math.PI / 4).scale(1.17, 1, 1.17).translate(0, H + 0.52, 0), M.snow, o);
    }
    const lp = world(o, 0, 1.6);
    sell(it, world(o, 0.1, 0.02), rot, vendors.length);
    pools([[lp.x, lp.z, 2.0]], '#ffcf8a', 0.7);
  }
  function foodTruck(it) {
    // a food truck (vehicles.js): rounded cab, serving body with a lit hatch to the walkway (local -z), striped awning,
    // name signs, chalkboard menu; the vendor stands at the hatch
    const st = TRUCKS[it.style] || TRUCKS.burger;
    const o = at(it.x, it.z, -it.a);
    const hx = -it.w / 2 + (it.w - 1.85) / 2 + 0.14;
    buildFoodTruck(THREE, { o, it, style: st, materials: carMats, mergeGeometries, std, glow, mesh, box, bulbGeo, bulbMat,
      label: sign(st.n, { sub: winter ? 'شتاء الفرسان' : 'روح الفرسان', aspect: 4.2, light: true }), sideLabel: sign(st.n, { aspect: 4.5, light: true }) });
    const lp = world(o, hx, -it.d / 2 - 1.6);
    sell(it, world(o, hx, -it.d / 2 + 0.55), o.rotation.y + Math.PI, vendors.length, 0.6);   // on the truck's floor, at the hatch
    pools([[lp.x, lp.z, 2.6]], '#ffcf8a', 0.75);
  }
  function parkedCars(list) {
    // parked cars (vehicles.js): sedans, SUVs and crossovers in the drawn bays, nose toward the aisle
    if (list.length) addCars(THREE, { parent: g, list, materials: carMats, mergeGeometries, yAt: api.yAt, tmp });
  }
  function eventLights() {
    // the event dressing of the old «ليالي الفرسان» nights: every park light pole carries a glowing motif (crescent and
    // lantern; winter: star and lantern), festoons of bulbs hang between neighbouring poles over the walks, fairy lights
    // sit in the tree crowns, and floor lanterns line the promenade
    const park = api.park; if (!park) return;
    const yAt = api.yAt || (() => 0), poles = park.poles || [];
    const warm = glow(std('#fff1d2', { emissive: '#ffc870', roughness: 0.4 }), 3.2), gold = glow(std('#d8b25a', { emissive: '#ffb84a', metalness: 0.6, roughness: 0.35 }), 2.2);
    // 1) motifs on the poles (instanced): a crescent or star at 4.1 m, a lantern hanging below it
    const motif = winter
      ? mergeGeometries([new THREE.OctahedronGeometry(0.42, 0).scale(1, 1, 0.18), new THREE.OctahedronGeometry(0.3, 0).scale(1, 1, 0.18).rotateZ(Math.PI / 4)].map((q) => q.deleteAttribute('uv')))
      : new THREE.TorusGeometry(0.38, 0.06, 8, 24, Math.PI * 1.35).rotateZ(Math.PI * 0.85);
    const lantern = mergeGeometries([new THREE.CylinderGeometry(0.15, 0.15, 0.36, 8), new THREE.ConeGeometry(0.19, 0.18, 8).translate(0, 0.27, 0), new THREE.CylinderGeometry(0.01, 0.01, 0.35, 4).translate(0, 0.53, 0)].map((q) => q.deleteAttribute('uv')));
    const arm = new THREE.BoxGeometry(0.7, 0.04, 0.04).translate(0.35, 0, 0);
    const mm = new THREE.InstancedMesh(motif, gold, poles.length), lm = new THREE.InstancedMesh(lantern, warm, poles.length), am = new THREE.InstancedMesh(arm, M.black, poles.length);
    poles.forEach(([x, z], i) => {
      const y = yAt(x, z), a = (x * 7.3 + z * 3.1) % 6.283;
      tmp.rotation.set(0, a, 0); tmp.scale.setScalar(1);
      tmp.position.set(x, y + 4.25, z); tmp.updateMatrix(); am.setMatrixAt(i, tmp.matrix);
      tmp.position.set(x + Math.cos(a) * 0.62, y + 4.75, z - Math.sin(a) * 0.62); tmp.updateMatrix(); mm.setMatrixAt(i, tmp.matrix);
      tmp.position.set(x + Math.cos(a) * 0.62, y + 3.55, z - Math.sin(a) * 0.62); tmp.updateMatrix(); lm.setMatrixAt(i, tmp.matrix);
    });
    [mm, lm, am].forEach((m) => { m.boundingSphere = null; m.computeBoundingSphere(); m.castShadow = false; g.add(m); });
    // 1b) a pair of hanging banners on every pole, on the side away from the motif: the NHC logo over the event's name
    {
      const c = document.createElement('canvas'); c.width = 256; c.height = 640;
      const x = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
      const paint = (logo) => {
        x.fillStyle = winter ? '#6b1f1b' : '#0d5c38'; x.fillRect(0, 0, 256, 640);
        x.fillStyle = '#f7f3ea'; x.beginPath(); x.roundRect(22, 40, 212, 250, 18); x.fill();
        if (logo) { const w = 190, h = w * logo.height / logo.width; x.drawImage(logo, 33, 165 - h / 2, w, h); }
        x.fillStyle = winter ? '#e9c27a' : '#7ee0a8'; x.fillRect(0, 330, 256, 6);
        x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.direction = 'rtl'; x.font = '700 50px "IBM Plex Sans Arabic", sans-serif';
        const [a, b] = EVENT.split(' '); x.fillText(a, 128, 420); x.fillText(b || '', 128, 485);
        x.font = '500 26px "IBM Plex Sans Arabic", sans-serif'; x.fillStyle = 'rgba(255,255,255,.8)'; x.fillText(ev.dates || '', 128, 560);
        tex.needsUpdate = true;
      };
      paint(null);
      const img = new Image(); img.onload = () => { paint(img); api.dirty(); }; img.src = 'assets/Logo/NHC.png';
      const bannerMat = new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.8, emissive: '#ffffff', emissiveMap: tex });
      glow(bannerMat, 0.35);
      const banner = mergeGeometries([new THREE.PlaneGeometry(0.62, 1.55).translate(0.42, 0, 0), new THREE.BoxGeometry(0.7, 0.035, 0.035).translate(0.38, 0.8, 0), new THREE.BoxGeometry(0.7, 0.035, 0.035).translate(0.38, -0.8, 0)].map((q) => { q.deleteAttribute('normal'); const n = q.index ? q.toNonIndexed() : q; n.computeVertexNormals(); return n; }));
      const bm = new THREE.InstancedMesh(banner, bannerMat, poles.length * 2);
      poles.forEach(([px, pz], i) => {
        const y = yAt(px, pz), a = (px * 7.3 + pz * 3.1) % 6.283;
        [a + Math.PI * 0.75, a - Math.PI * 0.75].forEach((b, k) => { tmp.rotation.set(0, b, 0); tmp.scale.setScalar(1); tmp.position.set(px, y + 2.6, pz); tmp.updateMatrix(); bm.setMatrixAt(i * 2 + k, tmp.matrix); });
      });
      bm.computeBoundingSphere(); bm.castShadow = false; g.add(bm);
    }
    // 2) festoons between neighbouring poles (8-26 m apart, each pole to its two nearest), sagging over the walks
    const lines = [], seen = new Set();
    poles.forEach(([x, z], i) => {
      poles.map(([px, pz], j) => [Math.hypot(px - x, pz - z), j]).filter(([d, j]) => j !== i && d > 8 && d < 26).sort((p, q) => p[0] - q[0]).slice(0, 2).forEach(([, j]) => {
        const k = i < j ? `${i}-${j}` : `${j}-${i}`; if (seen.has(k)) return; seen.add(k);
        const [px, pz] = poles[j];
        lines.push([x, z, yAt(x, z) + 4.6, px, pz, yAt(px, pz) + 4.6]);
      });
    });
    // zig-zag festoons across the whole promenade (deck p. 60: lights over the walk), both events
    const mz = ev.zones.find((z) => z.id === 'market');
    if (mz?.axis) {
      const [[ax, az], [bx, bz]] = mz.axis, L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, nx = -uz, nz = ux, h = mz.width / 2 - 0.3;
      for (let t = 1; t < L - 2; t += 3) {
        const s1 = (Math.round(t / 3) % 2) ? 1 : -1;
        lines.push([ax + ux * t + nx * h * s1, az + uz * t + nz * h * s1, yAt(ax, az) + 4.2, ax + ux * (t + 3) - nx * h * s1, az + uz * (t + 3) - nz * h * s1, yAt(ax, az) + 4.2]);
      }
    }
    stringLights(lines, 0.9);
    // 3) fairy lights in the tree crowns (crown shape as built in vegetation.js)
    const fairy = [];
    for (const [x, z, d] of park.trees || []) {
      const R = Math.min(3.7, Math.max(1.75, d * 0.36)), cy = yAt(x, z) + R * 1.43;
      for (let k = 0; k < 44; k++) {
        const u = rnd() * 6.283, v = rnd() * 2 - 1, rr = Math.sqrt(1 - v * v) * 0.95;
        fairy.push([x + Math.cos(u) * rr * R, cy + v * R * 0.55, z + Math.sin(u) * rr * R]);
      }
    }
    const fm = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.025, 0), glow(std('#5d5a4a', { emissive: winter ? '#cfe6ff' : '#ffd890', roughness: 0.4 }), 14), fairy.length);
    fairy.forEach(([x, y, z], i) => { tmp.position.set(x, y, z); tmp.rotation.set(0, 0, 0); tmp.scale.setScalar(1); tmp.updateMatrix(); fm.setMatrixAt(i, tmp.matrix); });
    fm.boundingSphere = null; fm.computeBoundingSphere(); fm.castShadow = false; g.add(fm);
    {   // their glow at night (twinkling, like the festoon bulbs)
      const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(fairy.flat(), 3));
      geo.setAttribute('aPhase', new THREE.Float32BufferAttribute(fairy.map(() => rnd() * 6.28), 1));
      const pm = new THREE.PointsMaterial({ map: poolTex, color: winter ? '#d8ecff' : '#ffd99a', size: 0.42, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
      fx.points.push(pm);
      const pts = new THREE.Points(geo, pm); pts.onBeforeRender = () => { pm.opacity = api.isNight() ? 1 : 0; }; g.add(pts);
    }
    // 4) floor lanterns along the promenade (the side without kiosks), every 2.5 m
    const mk = ev.zones.find((z) => z.id === 'market');
    if (mk?.axis) {
      const [[ax, az], [bx, bz]] = mk.axis, L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, nx = -uz, nz = ux, off = -(mk.width / 2 - 0.25);
      const pts = []; for (let t = 1.5; t < L - 1; t += 2.5) pts.push([ax + ux * t + nx * off, az + uz * t + nz * off]);
      const fl = mergeGeometries([new THREE.CylinderGeometry(0.16, 0.18, 0.5, 8).translate(0, 0.25, 0), new THREE.ConeGeometry(0.22, 0.2, 8).translate(0, 0.6, 0)].map((q) => q.deleteAttribute('uv')));
      const flm = new THREE.InstancedMesh(fl, warm, pts.length);
      pts.forEach(([x, z], i) => { tmp.position.set(x, yAt(x, z), z); tmp.rotation.set(0, 0, 0); tmp.scale.setScalar(1); tmp.updateMatrix(); flm.setMatrixAt(i, tmp.matrix); });
      flm.boundingSphere = null; flm.computeBoundingSphere(); g.add(flm);
      pools(pts.map(([x, z]) => [x, z, 1.4]), '#ffcf8a', 0.6);
    }
  }
  function stage(it) {
    // the stage as in the client's picture (2026-12-04): a black stage with steps in the middle, a black frame with a
    // row of small spotlights, black speaker stacks either side, and a big LED screen showing the troupe live (a
    // camera on the performers, framed in the event's green). The troupe: an ardah line in brown bishts and white
    // shmaghs, canes raised (deck p. 36). Desk p. 34-35, 59 for the sizes.
    const o = at(it.x, it.z, Math.atan2(it.faceX - it.x, it.faceZ - it.z));
    const { w, d, h, screen } = it;
    const matte = std('#141414', { roughness: 0.85 }), deck = std('#22201e', { roughness: 0.35, metalness: 0.1 }), frameM = std('#0c0c0c', { roughness: 0.5, metalness: 0.3 });
    mesh(box(w, h - 0.04, d), matte, o);
    mesh(box(w, 0.04, d, 0, h - 0.04, 0), deck, o);
    for (let k = 0; k < 3; k++) mesh(box(3.2, h * (3 - k) / 3, 0.38, 0, 0, d / 2 + 0.19 + k * 0.38), matte, o);   // three steps up the middle
    // the screen: the troupe live, framed
    const SW = w - 1.2, SH = screen, rt = api.coarse ? null : new THREE.WebGLRenderTarget(896, Math.round(896 * SH / SW), { samples: 0 });
    const frameTex = screenFrame(SW / SH);
    const scrMat = rt ? new THREE.MeshBasicMaterial({ map: rt.texture, toneMapped: false })
      : glow(new THREE.MeshStandardMaterial({ map: frameTex, emissiveMap: frameTex, emissive: '#ffffff' }), 1.0);
    const scr = mesh(new THREE.PlaneGeometry(SW, SH).translate(0, h + 0.35 + SH / 2, -d / 2 + 0.2), scrMat, o, false);
    const over = rt ? mesh(new THREE.PlaneGeometry(SW, SH).translate(0, h + 0.35 + SH / 2, -d / 2 + 0.205), new THREE.MeshBasicMaterial({ map: frameTex, transparent: true, toneMapped: false }), o, false) : null;
    mesh(box(SW + 0.3, SH + 0.3, 0.3, 0, h + 0.2, -d / 2 + 0.02), frameM, o);
    // the frame: two black posts and a beam, the spotlights hanging under it
    const top = h + 0.35 + SH + 0.7;
    [-1, 1].forEach((sx) => {
      mesh(box(0.45, top + 0.4, 0.45, sx * (w / 2 + 0.3), 0, -d / 2 + 0.1), frameM, o);
      mesh(box(1.0, 2.4, 0.9, sx * (w / 2 + 1.5), 0, d / 2 - 0.9), matte, o);                       // speaker stack
      mesh(box(0.8, 0.02, 0.01, sx * (w / 2 + 1.5), 1.6, d / 2 - 0.44), std('#2a2a2a', { roughness: 0.9 }), o, false);
    });
    mesh(box(w + 1.05, 0.45, 0.45, 0, top, -d / 2 + 0.1), frameM, o);
    const lampHead = glow(std('#1a1a1a', { emissive: '#fff1d6', roughness: 0.4 }), 4);
    const cans = [], N = 10;
    for (let k = 0; k < N; k++) {
      const x = (k - (N - 1) / 2) * (w / N);
      cans.push(new THREE.CylinderGeometry(0.11, 0.13, 0.26, 10).rotateX(-0.9).translate(x, top - 0.25, -d / 2 + 0.45));
    }
    mesh(mergeGeometries(cans), lampHead, o, false);
    // the light on the stage and in front of it (lightmap.js on desktop)
    pools([-4.5, -1.5, 1.5, 4.5].map((x) => { const p = world(o, x, 0.4); return [p.x, p.z, 3.4]; }), '#fff0d8', 0.7);
    pools([-3, 3].map((x) => { const p = world(o, x, d / 2 + 2.5); return [p.x, p.z, 5]; }), '#bfe8cf', 0.25);
    // performers: an ardah line (روح الفرسان) / the band (winter, p. 68-69), facing the audience
    const n = 7;
    for (let k = 0; k < n; k++) { const p = world(o, (k - (n - 1) / 2) * 1.15, 0.5); people.push([p.x, p.z, 'heritage', o.rotation.y, h]); }
    // no light cones: the client's picture shows the spotlights, not beams in the air
    // the live picture: a camera a few metres out, at the performers' faces; drawn every third frame while the event
    // is shown and the stage is near enough to be seen
    if (rt) {
      const cam = new THREE.PerspectiveCamera(10, SW / SH, 0.3, 40);   // a close-up: three performers, head to waist
      const eye = world(o, 0.8, d / 2 + 5.2), look = world(o, -0.4, 0.5);
      const gy = api.yAt ? api.yAt(it.x, it.z) : 0;
      cam.position.set(eye.x, gy + h + 1.6, eye.z); cam.lookAt(look.x, gy + h + 1.35, look.z);
      let tick = 0;
      api.onFrame(() => {
        if (!g.visible || ++tick % 3) return;
        if (api.camera.position.distanceTo(o.position) > 160) return;
        const r = api.renderer, was = r.getRenderTarget(), sv = scr.visible, ov = over.visible;
        scr.visible = over.visible = false;
        r.setRenderTarget(rt); r.render(api.scene, cam); r.setRenderTarget(was);
        scr.visible = sv; over.visible = ov;
      });
    }
  }
  // the green swooshes round the live picture and the event's name in the corner (the client's picture)
  function screenFrame(aspect) {
    const H = 512, W = Math.round(H * aspect), c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d');
    for (const [a, wd, col] of [[0, 26, 'rgba(25,170,90,.95)'], [1, 10, 'rgba(120,240,170,.9)']]) {
      x.strokeStyle = col; x.lineWidth = wd;
      x.beginPath(); x.moveTo(-20, H * (0.18 + a * 0.05)); x.bezierCurveTo(W * 0.12, H * 0.05, W * 0.2, -10, W * 0.32, -20); x.stroke();
      x.beginPath(); x.moveTo(W + 20, H * (0.82 - a * 0.05)); x.bezierCurveTo(W * 0.88, H * 0.95, W * 0.8, H + 10, W * 0.66, H + 20); x.stroke();
    }
    const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(0,0,0,.25)'); gr.addColorStop(0.25, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.2)');
    x.fillStyle = gr; x.fillRect(0, 0, W, H);
    x.fillStyle = '#ffffff'; x.font = `700 ${Math.round(H * 0.075)}px "IBM Plex Sans Arabic", sans-serif`; x.textAlign = 'right'; x.direction = 'rtl';
    x.fillText(EVENT, W - H * 0.06, H * 0.13);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }

  // the children's zone: a picket fence painted in the soft colours of the children's chairs (client, 2026-12-04: «اجعل السياج ملون»)
  function fence(it) { woodFence(openRuns(it.pts, [it.gap]), it.h || 1.2, ['#e9a3b6', '#a9c1dc', '#7cc49a', '#b9a0dc', '#f2c94c', '#f3a477']); }
  function maze(it) {
    // «قوة الحركة»: 8 x 6 m maze, 1.2 m printed walls (deck p. 14), entry and exit on the long side
    const o = at(it.x, it.z, faceRot(it.a));
    const walls = [[-4, -3, 4, -3], [-4, 3, -2.8, 3], [-1.6, 3, 2.6, 3], [-4, -3, -4, 3], [4, -3, 4, 3],
      [-2.6, -3, -2.6, 1.2], [-1.2, -1.6, -1.2, 3], [0.2, -3, 0.2, 1.4], [1.6, -1.4, 1.6, 3], [2.8, -3, 2.8, 1.6], [-2.6, 1.2, -1.8, 1.2], [0.2, 1.4, 1.0, 1.4]];
    const mat = panel('', 4);
    for (const [x1, z1, x2, z2] of walls) {
      const L = Math.hypot(x2 - x1, z2 - z1), n = Math.max(1, Math.ceil(L / 1.1));
      for (let k = 0; k < n; k++) {
        const t = (k + 0.5) / n, x = x1 + (x2 - x1) * t, z = z1 + (z2 - z1) * t;
        const m = mesh(box(L / n + 0.04, 1.2, 0.1), [M.green, M.green, M.green, M.green, mat, mat], o);
        m.position.set(x, dropAt(o, x, z), z); m.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
      }
    }
    drape(o, 8, 6, std('#cfd8d2'));
  }
  function vipEntrance(it) {
    // the VIP entrance (client, 2026-11-28): not a single gate but a procession of shapes along the passage beside the
    // sales center: faceted portals in black with gold edges, leaning shards, a crown over the first, a red carpet
    const curve = new THREE.CatmullRomCurve3(it.path.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
    const L = curve.getLength(), gy = (x, z) => (api.yAt ? api.yAt(x, z) : 0);
    const frameAt = (s) => { const u = Math.min(1, Math.max(0, s / L)), p = curve.getPointAt(u), t = curve.getTangentAt(u); return { p, t, rot: Math.atan2(t.x, t.z) }; };
    const goldGlow = glow(std('#d9b45a', { emissive: '#ffcf6a', metalness: 0.5, roughness: 0.35 }), 1.1);
    // gold light lines along the edges of a flat shape, on both of its faces
    const edges = (pts, depth, parent, t = 0.055) => {
      for (const z of [-depth / 2 - 0.012, depth / 2 + 0.012]) for (let i = 0; i < pts.length; i++) {
        const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length]; if (ay < 0.01 && by < 0.01) continue;
        const m = mesh(new THREE.BoxGeometry(Math.hypot(bx - ax, by - ay) + t * 0.6, t, 0.025), goldGlow, parent, false);
        m.position.set((ax + bx) / 2, (ay + by) / 2, z); m.rotation.z = Math.atan2(by - ay, bx - ax);
      }
    };
    const slab = (pts, depth, parent) => {
      const geo = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth, bevelEnabled: false }).translate(0, 0, -depth / 2);
      mesh(geo, M.vipBlack, parent); edges(pts, depth, parent);
    };
    // the portals are arches, like every gate (client, 2026-12-04): outer radius 2.3 m springing at 1.95 m, 0.42 m thick
    const PORTAL = (() => {
      const R = 2.3, r = 1.88, S = 1.95, out = [[-R, 0]], n = 16;
      for (let i = 0; i <= n; i++) { const t = Math.PI - Math.PI * i / n; out.push([Math.cos(t) * R, S + Math.sin(t) * R]); }
      out.push([R, 0], [r, 0]);
      for (let i = 0; i <= n; i++) { const t = Math.PI * i / n; out.push([Math.cos(t) * r, S + Math.sin(t) * r]); }
      out.push([-r, 0]);
      return out;
    })();
    [0.9, 4.7, 8.5, 12.3, 16.0].forEach((s) => {
      const f = frameAt(s), o = at(f.p.x, f.p.z, f.rot);
      slab(PORTAL, 0.28, o);
    });
    // the welcome: the name in gold along the first portal's arch (no board on top), a crown of gold diamonds over it
    const first = frameAt(0.9), head = at(first.p.x, first.p.z, first.rot + Math.PI);
    for (const side of [1, -1]) arcText(head, 'بوابة كبار الزوار · VIP', 1.95, 2.24, 1.95, side * 0.156, side, '#f2d27a');
    [[0, 4.62, 0.3], [-0.6, 4.45, 0.18], [0.6, 4.45, 0.18]].forEach(([x, y, r]) => mesh(new THREE.OctahedronGeometry(r).scale(0.8, 1.15, 0.8).translate(x, y, 0), goldGlow, head, false));
    // clusters of shards either side of the welcome, and low ones along the way
    const shard = (s, side, off, h, w, lean) => {
      const f = frameAt(s), nx = f.t.z, nz = -f.t.x, x = f.p.x + nx * side * off, z = f.p.z + nz * side * off, o = at(x, z, f.rot);
      slab([[-w / 2, 0], [w / 2, 0], [side * lean, h]], 0.16, o);
    };
    for (const side of [-1, 1]) { shard(0.35, side, 3.15, 3.7, 0.85, 0.55); shard(0.05, side, 3.85, 2.55, 0.75, 0.65); shard(-0.2, side, 4.45, 1.55, 0.6, 0.55); }
    [[2.8, -1], [6.6, 1], [10.4, -1], [14.2, 1]].forEach(([s, side]) => { shard(s, side, 2.25, 1.35, 0.55, 0.3); shard(s + 0.55, side, 2.35, 0.85, 0.4, 0.22); });
    // red carpet along the passage
    const pos = [], index = [], uvs = [], n = Math.ceil(L / 0.4);
    for (let i = 0; i <= n; i++) {
      const f = frameAt(i / n * L), nx = f.t.z, nz = -f.t.x;
      for (const e of [-1.1, 1.1]) { const x = f.p.x + nx * e, z = f.p.z + nz * e; pos.push(x, Math.max(0, gy(x, z)) + 0.035, z); uvs.push(e + 1.1, i / n * L); }   // laid level with the paving, even over a strip of lawn
      if (i < n) { const a = i * 2; index.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    }
    const carpet = new THREE.BufferGeometry(); carpet.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); carpet.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); carpet.setIndex(index); carpet.computeVertexNormals();
    const red = artTex('tex-red-carpet', 1); mesh(carpet, red ? std('#ffffff', { map: red, roughness: 1, side: THREE.DoubleSide }) : std('#8e1520', { roughness: 1, side: THREE.DoubleSide }), g, false);
    for (const s of [0.2, 1.9, 3.6]) for (const side of [-1, 1]) {
      const f = frameAt(s), x = f.p.x + f.t.z * side * 1.35, z = f.p.z - f.t.x * side * 1.35, o = at(x, z, 0);
      mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.05, 16), M.gold, o);
      mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.95, 8).translate(0, 0.5, 0), M.gold, o);
      mesh(new THREE.SphereGeometry(0.05, 10, 8).translate(0, 0.98, 0), M.gold, o);
    }
    pools(it.path.filter((_, i) => i % 2 === 0).map(([x, z]) => [x, z, 2.6]), '#ffd27a', 0.4);
  }
  // a barrier round a zone: the same wooden fence, a little lower, open only at its gaps (the way in and the way out)
  function barrier(it) { woodFence(openRuns(it.pts, it.gaps), 1.0); }
  // a closed outline cut at its openings into open runs of points every 0.1 m; the outline's own corners are marked
  function openRuns(pts, gaps) {
    const steps = [];
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 0.1));
      for (let k = 0; k < n; k++) steps.push({ p: [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n], corner: k === 0 });
    });
    const open = (s) => gaps.some(([x, z, w]) => Math.hypot(s.p[0] - x, s.p[1] - z) < w / 2);
    const first = steps.findIndex(open), ring = first < 0 ? [...steps, steps[0]] : [...steps.slice(first), ...steps.slice(0, first)];
    const runs = [[]];
    for (const s of ring) { if (open(s)) { if (runs.at(-1).length) runs.push([]); } else runs.at(-1).push(s); }
    return runs.filter((r) => r.length >= 4);
  }
  // a natural pine picket fence (client, 2026-12-04: «لن نستعمل لتقسيم الاماكن هذه اللوحات انما سنستعمل سيج خشبي»):
  // square posts with a capped top at every corner and at most 2 m apart, two rails, pointed pickets 13 cm apart.
  // Every piece takes one plank of the timber photo along its own length, and all of it is one merged mesh.
  function woodFence(runs, h, paint) {   // paint: a list of colours for the pickets (posts and rails white), or none for bare pine
    const PLANK = 0.85, ROWS = 8.5, parts = [], lines = [], WHITE = '#f6f3ec';
    let pc = 0;
    const grainUV = (geo, along) => {   // u along the grain (the piece's length), v across one plank of the photo
      geo = geo.index ? geo.toNonIndexed() : geo;
      const pos = geo.attributes.position, nor = geo.attributes.normal, uv = new Float32Array(pos.count * 2);
      const u0 = rnd() * 3, v0 = (Math.floor(rnd() * ROWS) + 0.5) / ROWS, ax = ['x', 'y', 'z'];
      for (let i = 0; i < pos.count; i++) {
        const n = [Math.abs(nor.getX(i)), Math.abs(nor.getY(i)), Math.abs(nor.getZ(i))], face = n.indexOf(Math.max(...n));
        const g = along === face ? (face + 1) % 3 : along, c = [0, 1, 2].find((k) => k !== face && k !== g);
        uv[i * 2] = u0 + pos['get' + ax[g].toUpperCase()](i) / PLANK; uv[i * 2 + 1] = v0 + pos['get' + ax[c].toUpperCase()](i) / PLANK;
      }
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      return geo;
    };
    // the picket: a pointed board, its face to local +z
    const pk = new THREE.Shape(), PW = 0.085, PT = 0.018, PL = h - 0.05, tip = PW * 0.55;
    pk.moveTo(-PW / 2, 0); pk.lineTo(PW / 2, 0); pk.lineTo(PW / 2, PL - tip); pk.lineTo(0, PL); pk.lineTo(-PW / 2, PL - tip); pk.closePath();
    const board = new THREE.ExtrudeGeometry(pk, { depth: PT, bevelEnabled: false }).translate(0, 0, 0.045);   // on the rails' face
    board.computeVertexNormals();
    const m4 = new THREE.Matrix4(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3();
    const gy = (x, z) => (api.yAt ? api.yAt(x, z) : 0);
    const put = (geo, along, x, y, z, dx, dz, dy = 0, col = WHITE) => {
      geo = grainUV(geo, along);
      if (paint) { const c = new THREE.Color(col), n = geo.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
      const L = Math.hypot(dx, dz) || 1; Z.set(-dz / L, 0, dx / L); X.set(dx, dy, dz).normalize(); Y.crossVectors(Z, X).normalize();
      parts.push(geo.applyMatrix4(m4.makeBasis(X, Y, Z).setPosition(x, y, z)));
    };
    for (const run of runs) {
      // posts: the run's two ends, the outline's corners that turn, and evenly between them at most 2 m apart
      const keys = [0];
      for (let i = 1; i < run.length - 1; i++) {
        if (!run[i].corner) continue;
        const [a, b, c] = [run[i - 1].p, run[i].p, run[i + 1].p];
        const turn = Math.abs(Math.atan2((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]), (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1])));
        if (turn > 0.06 && i - keys.at(-1) > 4) keys.push(i);
      }
      if (run.length - 1 - keys.at(-1) > 4) keys.push(run.length - 1); else keys[keys.length - 1] = run.length - 1;
      const posts = [];
      for (let k = 1; k < keys.length; k++) {
        const a = run[keys[k - 1]].p, b = run[keys[k]].p, L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / 2.0));
        for (let j = 0; j < n; j++) posts.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]);
      }
      posts.push(run.at(-1).p);
      posts.forEach(([x, z], i) => {
        const nb = posts[i + 1] || posts[i - 1], dx = (nb[0] - x) * (posts[i + 1] ? 1 : -1), dz = (nb[1] - z) * (posts[i + 1] ? 1 : -1), y = gy(x, z);
        put(new THREE.BoxGeometry(0.09, h + 0.2, 0.09).translate(0, (h + 0.2) / 2 - 0.12, 0), 1, x, y, z, dx, dz);
        put(new THREE.ConeGeometry(0.068, 0.07, 4, 1).rotateY(Math.PI / 4).translate(0, h + 0.115, 0), 1, x, y, z, dx, dz);
      });
      for (let i = 1; i < posts.length; i++) {
        const [ax, az] = posts[i - 1], [bx, bz] = posts[i], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz); if (L < 0.2) continue;
        const ya = gy(ax, az), yb = gy(bx, bz), L3 = Math.hypot(L, yb - ya); lines.push([ax, az, bx, bz]);
        for (const rh of [0.24, h - 0.24]) put(new THREE.BoxGeometry(L3, 0.07, 0.035).translate(L3 / 2, rh, 0.0275), 0, ax, ya, az, dx, dz, yb - ya);
        const n = Math.max(1, Math.round((L - 0.12) / 0.13));
        for (let j = 0; j < n; j++) {
          const t = (0.06 + (L - 0.12) * (j + 0.5) / n) / L, x = ax + dx * t, z = az + dz * t;
          put(board.clone(), 1, x, gy(x, z) + 0.05, z, dx, dz, 0, paint ? paint[pc++ % paint.length] : WHITE);
        }
      }
    }
    if (!parts.length) return;
    const geo = mergeGeometries(parts); parts.forEach((q) => q.dispose()); board.dispose();
    mesh(geo, paint ? std('#ffffff', { vertexColors: true, roughness: 0.55 }) : M.fence, g).userData.blockLines = lines;   // its slats are too thin for the walking map's view from above
  }
  // the arch over a zone's way in, with its name — one piece for any zone that needs it
  // text along an arch, on the face at z (side +1 read from +z, -1 from -z), in the band r0..r1 around (0, spring);
  // cut letters in white acrylic, 15 mm proud, lit from behind (the build note in catalog.js)
  function arcText(o, text, r0, r1, spring, z, side, colour = '#ffffff') {
    if (!text) return;
    const band = r1 - r0, rm = (r0 + r1) / 2, span = Math.PI * 0.78, arc = rm * span;
    const H = 160, W = Math.min(4096, Math.round(H * arc / band / 2) * 2);
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'); x.fillStyle = colour; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl';
    let fs = H * 0.66; x.font = `700 ${fs}px "IBM Plex Sans Arabic", sans-serif`;
    const tw = x.measureText(text).width; if (tw > W * 0.92) { fs *= W * 0.92 / tw; x.font = `700 ${fs}px "IBM Plex Sans Arabic", sans-serif`; }
    x.fillText(text, W / 2, H * 0.54);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const n = 40, pos = [], uv = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, ang = side > 0 ? Math.PI - (Math.PI - span) / 2 - span * u : (Math.PI - span) / 2 + span * u;
      for (const [r, v] of [[r0, 0], [r1, 1]]) { pos.push(Math.cos(ang) * r, spring + Math.sin(ang) * r, z); uv.push(u, v); }
      if (i < n) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }   // the angle runs the other way on the back, so one order faces both outwards
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    mesh(geo, new THREE.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: 0.5, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.35, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), o, false);
  }
  // a woven Sadu band (the Bedouin weave): stacked diamonds and zigzags, drawn once and repeated to the panel's height
  var saduTex = null, goldDS = null;   // var: the items are built before this line is reached
  function saduMat(aspect) {
    if (!saduTex) {
      const c = document.createElement('canvas'); c.width = 128; c.height = 256;
      const x = c.getContext('2d'); x.fillStyle = '#0e3b2b'; x.fillRect(0, 0, 128, 256);
      const tri = (pts, col) => { x.fillStyle = col; x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fill(); };
      x.fillStyle = '#c9a24c'; x.fillRect(0, 0, 128, 10); x.fillRect(0, 128, 128, 10);
      for (let i = 0; i < 4; i++) { tri([[i * 32, 10], [i * 32 + 32, 10], [i * 32 + 16, 34]], '#efe7d8'); tri([[i * 32, 128], [i * 32 + 32, 128], [i * 32 + 16, 104]], '#efe7d8'); }
      tri([[64, 44], [100, 70], [64, 96], [28, 70]], '#efe7d8'); tri([[64, 56], [82, 70], [64, 84], [46, 70]], '#0f5c37'); tri([[64, 64], [70, 70], [64, 76], [58, 70]], '#c9a24c');
      for (let i = 0; i < 8; i++) tri([[i * 16, 160 + (i % 2) * 16], [i * 16 + 16, 160 + ((i + 1) % 2) * 16], [i * 16 + 16, 168 + ((i + 1) % 2) * 16], [i * 16, 168 + (i % 2) * 16]], '#c9a24c');
      for (let i = 0; i < 4; i++) { tri([[i * 32 + 4, 200], [i * 32 + 28, 200], [i * 32 + 16, 224]], '#efe7d8'); tri([[i * 32 + 10, 206], [i * 32 + 22, 206], [i * 32 + 16, 216]], '#0f5c37'); }
      saduTex = new THREE.CanvasTexture(c); saduTex.colorSpace = THREE.SRGBColorSpace; saduTex.wrapT = THREE.RepeatWrapping; saduTex.anisotropy = 8;
    }
    const t = saduTex.clone(); t.repeat.set(1, Math.max(1, Math.round(aspect / 2))); t.needsUpdate = true;
    return std('#ffffff', { map: t, roughness: 0.7 });
  }
  // a festival gateway in the Najdi manner (client, 2026-12-04: «حسن شكل القوس … يجب ان يبدو رائع كبوابة جميلة»):
  // two pillars on stepped stone plinths with stone capitals, the green arch framed by cream mouldings and gold beads,
  // the name on the curve, Najdi stepped crenellations (شرفات) along the crown, a gold eight-pointed star on top, and
  // warm bulbs along the outer edge. Sizes in ARCH_PARTS (specs.js reads the same numbers)
  function zoneArch(it) {
    const o = at(it.x, it.z, it.a);   // local +z faces the people arriving
    const half = it.w / 2, spring = it.spring || 2.05, post = it.post || 0.5, depth = it.depth || 0.4;
    const R0 = half, R1 = half + post, cx = half + post / 2, P = ARCH_PARTS;
    const stone = M.cream, gold = M.gold;
    for (const s of [-1, 1]) {
      const x = s * cx;
      mesh(box(post + 2 * P.plinth1, P.plinthH1, depth + 2 * P.plinth1, x, 0, 0), stone, o);
      mesh(box(post + 2 * P.plinth2, P.plinthH2, depth + 2 * P.plinth2, x, P.plinthH1, 0), stone, o);
      const y0 = P.plinthH1 + P.plinthH2, yc = spring - P.capH;
      mesh(box(post, yc - y0, depth, x, y0, 0), M.deep, o);
      mesh(box(post + 0.05, 0.05, depth + 0.05, x, yc - 0.05, 0), gold, o, false);        // gold collar under the capital
      mesh(box(post + 2 * P.cap, P.capH, depth + 2 * P.cap, x, yc, 0), stone, o);           // the capital
      // gold inlay lines framing each face of the shaft, and a small gold diamond at eye level
      for (const f of [-1, 1]) {
        const z = f * (depth / 2 + 0.006), y1 = y0 + 0.25, y2 = yc - 0.25;
        for (const dx of [-1, 1]) mesh(box(0.03, y2 - y1, 0.012, x + dx * (post / 2 - 0.08), y1, z), gold, o, false);
        // a woven Sadu band between the gold lines (diamonds and zigzags, in the event's green, cream and gold)
        const pw = post - 0.22, ph = y2 - y1 - 0.1, st = saduMat(ph / pw);
        const pg = new THREE.PlaneGeometry(pw, ph); if (f < 0) pg.rotateY(Math.PI);
        pg.translate(x, y1 + 0.05 + ph / 2, z + f * 0.004);
        mesh(pg, st, o, false);
      }
    }
    // the arch: green band between two cream mouldings, gold beads on both faces
    const ring = (r0, r1, d, mat) => {
      const sh = new THREE.Shape(); sh.absarc(0, 0, r1, 0, Math.PI, false); sh.absarc(0, 0, r0, Math.PI, 0, true); sh.closePath();
      mesh(new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 48 }).translate(0, spring, -d / 2), mat, o);
    };
    ring(R0, R1, depth, M.deep);
    ring(R1, R1 + P.mould, depth + 2 * P.mouldOut, stone);
    ring(R0 - P.mould, R0, depth + 2 * P.mouldOut, stone);
    for (const f of [-1, 1]) for (const r of [R0 + 0.04, R1 - 0.04]) mesh(new THREE.TorusGeometry(r, 0.016, 6, 64, Math.PI).translate(0, spring, f * (depth / 2 + 0.008)), gold, o, false);
    // the name on the curve, both faces (no board on top: client 2026-12-04)
    for (const side of [1, -1]) arcText(o, it.label, R0 + 0.07, R1 - 0.07, spring, side * (depth / 2 + 0.016), side);
    // a row of small gold Najdi triangles inside each bead, pointing to the name, on both faces
    const tri = [], tS = P.tri, nT = Math.round(Math.PI * R1 / (tS * 1.6));
    for (const f of [-1, 1]) for (const [r, dir] of [[R1 - 0.07, -1], [R0 + 0.07, 1]]) for (let i = 0; i <= nT; i++) {
      const th = Math.PI * i / nT, ux = Math.cos(th), uy = Math.sin(th), tx = -uy, ty = ux, cx2 = ux * r, cy2 = spring + uy * r, zz = f * (depth / 2 + 0.01);
      const pts = [[cx2 + tx * tS / 2, cy2 + ty * tS / 2], [cx2 - tx * tS / 2, cy2 - ty * tS / 2], [cx2 + ux * dir * tS * 0.8, cy2 + uy * dir * tS * 0.8]];
      for (const [a, b] of (f > 0) === (dir > 0) ? [pts[0], pts[1], pts[2]] : [pts[1], pts[0], pts[2]]) tri.push(a, b, zz);
    }
    { const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute(tri, 3)); tg.computeVertexNormals(); mesh(tg, goldDS ||= Object.assign(M.gold.clone(), { side: THREE.DoubleSide }), o, false); }
    // a brass lantern hanging at the crown, inside the opening (its foot stays above 2.6 m)
    const drop = Math.min(0.5, spring + R0 - 3.15);
    if (drop > 0.05) {
      const top = spring + R0, ly = top - drop - P.lantern;
      mesh(new THREE.CylinderGeometry(0.008, 0.008, drop, 6).translate(0, top - drop / 2, 0), gold, o, false);
      mesh(new THREE.ConeGeometry(P.lantern * 0.32, P.lantern * 0.3, 8).translate(0, ly + P.lantern * 0.85, 0), gold, o, false);
      mesh(new THREE.CylinderGeometry(P.lantern * 0.24, P.lantern * 0.24, P.lantern * 0.62, 8).translate(0, ly + P.lantern * 0.39, 0), M.warm, o, false);
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; mesh(new THREE.BoxGeometry(0.012, P.lantern * 0.66, 0.012).translate(Math.cos(a) * P.lantern * 0.25, ly + P.lantern * 0.39, Math.sin(a) * P.lantern * 0.25), gold, o, false); }
      mesh(new THREE.CylinderGeometry(P.lantern * 0.27, P.lantern * 0.2, 0.06, 8).translate(0, ly + 0.05, 0), gold, o, false);
      mesh(new THREE.SphereGeometry(0.025, 8, 6).translate(0, ly, 0), gold, o, false);
    }
    // Najdi stepped crenellations along the outer moulding, the crown left for the star
    const Rt = R1 + P.mould, cs = P.crenelW / 0.26, step = new THREE.Shape([[-0.13, 0], [0.13, 0], [0.13, 0.07], [0.085, 0.07], [0.085, 0.14], [0.04, 0.14], [0.04, 0.21], [-0.04, 0.21], [-0.04, 0.14], [-0.085, 0.14], [-0.085, 0.07], [-0.13, 0.07]].map(([a, b]) => new THREE.Vector2(a * cs, b * cs)));
    const crenel = new THREE.ExtrudeGeometry(step, { depth: P.crenelD, bevelEnabled: false }).translate(0, -0.01, -P.crenelD / 2);
    const nC = Math.max(5, Math.round(Math.PI * Rt / P.crenelEvery)), cg = [];
    for (let i = 0; i <= nC; i++) {
      const th = Math.PI * i / nC; if (Math.abs(th - Math.PI / 2) < 0.2) continue;
      cg.push(crenel.clone().rotateZ(th - Math.PI / 2).translate(Math.cos(th) * Rt, spring + Math.sin(th) * Rt, 0));
    }
    mesh(mergeGeometries(cg, false), stone, o);
    // the crown: a gold eight-pointed star on a small cream disc
    const yS = spring + Rt + P.star * 0.95, star = new THREE.Shape();
    for (let i = 0; i < 16; i++) { const r = i % 2 ? P.star * 0.72 : P.star, a = Math.PI / 2 + i * Math.PI / 8; i ? star.lineTo(Math.cos(a) * r, Math.sin(a) * r) : star.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    mesh(new THREE.ExtrudeGeometry(star, { depth: 0.08, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 1 }).translate(0, yS, -0.04), gold, o);
    mesh(new THREE.CylinderGeometry(P.star * 0.42, P.star * 0.42, 0.13, 32).rotateX(Math.PI / 2).translate(0, yS, 0), stone, o, false);
    mesh(box(0.12, yS - P.star * 0.9 - (spring + Rt) + 0.02, 0.12, 0, spring + Rt - 0.02, 0), gold, o, false);
    // warm bulbs along the outer moulding, both faces
    const nB = Math.round(Math.PI * Rt / P.bulbEvery), bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 10, 8), M.warm, 2 * (nB + 1)), q = new THREE.Object3D();
    let k = 0;
    for (const f of [-1, 1]) for (let i = 0; i <= nB; i++) { const th = Math.PI * i / nB; q.position.set(Math.cos(th) * (Rt - P.mould / 2), spring + Math.sin(th) * (Rt - P.mould / 2), f * (depth / 2 + P.mouldOut + 0.03)); q.updateMatrix(); bulbs.setMatrixAt(k++, q.matrix); }
    bulbs.castShadow = false; o.add(bulbs);
  }
  function courtWrap(it) {
    // branded windscreens around the court, 0.2 – 1.2 m (deck p. 17, 25)
    const ca = Math.cos(it.a), sa = Math.sin(it.a);
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz]) => [it.x + ca * sx * (it.w / 2 + 0.05) - sa * sz * (it.l / 2 + 0.05), it.z + sa * sx * (it.w / 2 + 0.05) + ca * sz * (it.l / 2 + 0.05)]);
    for (let i = 0; i < 4; i++) {
      const a = c[i], b = c[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const o = at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -Math.atan2(b[1] - a[1], b[0] - a[0]));
      const m = panel('', L / it.h);
      mesh(box(L, it.h, 0.03, 0, 0.2, 0), [M.deep, M.deep, M.deep, M.deep, m, m], o, false);
    }
  }
  // a moulded plastic children's chair (seat 30 cm high): four splayed legs, a dished seat, a curved back
  // (made on first use: the items are built before this point of the function is reached)
  function kidChair(parent, k) {
    const colour = ['#e9a3b6', '#a9c1dc', '#36b36a', '#8f6cc4', '#2f62c9', '#f2c94c'][k % 6];
    if (!kidChairGeo) {
      const parts = [];
      const S = KID_SEAT - 0.0125, d = S - 0.3;   // the seat's top at KID_SEAT (people-real.js sets the children on it)
      parts.push(new THREE.BoxGeometry(0.34, 0.025, 0.32).translate(0, S, 0.01));                                   // the seat
      parts.push(new THREE.BoxGeometry(0.35, 0.04, 0.02).translate(0, S - 0.01, 0.17));                             // its rolled front lip
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const leg = new THREE.CylinderGeometry(0.016, 0.02, S + 0.01, 8).translate(0, -(S + 0.01) / 2, 0);
        leg.rotateZ(sx * 0.1).rotateX(-sz * 0.1).translate(sx * 0.14, S, sz * 0.13); parts.push(leg);
      }
      const back = new THREE.CylinderGeometry(0.42, 0.42, 0.26, 20, 1, true, Math.PI - 0.42, 0.84).translate(0, 0.13, 0.27);
      back.rotateX(-0.12).translate(0, 0.32 + d, -0.02); parts.push(back);
      for (const sx of [-1, 1]) parts.push(new THREE.BoxGeometry(0.025, 0.26, 0.02).rotateX(-0.12).translate(sx * 0.16, 0.44 + d, -0.16));
      kidChairGeo = mergeGeometries(parts.map((q) => q.index ? q.toNonIndexed() : q));
    }
    if (!kidChairMats.has(colour)) kidChairMats.set(colour, std(colour, { roughness: 0.42, side: THREE.DoubleSide }));
    mesh(kidChairGeo, kidChairMats.get(colour), parent);
  }
  function tipi(x, z, r, h, rot, small) {
    const o = at(x, z, rot);
    if (small) {   // the children's little wooden tipi
      mesh(new THREE.ConeGeometry(r, h * 0.85, 14, 1, true, 0.35, Math.PI * 2 - 0.7).translate(0, h * 0.425, 0), M.wood, o);
      mesh(mergeGeometries([0, 1, 2, 3, 4].map((k) => new THREE.CylinderGeometry(0.025, 0.03, h * 0.35, 5).translate(0, h * 0.95, 0).rotateY(k * 1.25))), M.woodDark, o, false);
      return;
    }
    // the family tipi as at the client's events (photo, 2026-12-04): four bamboo poles crossing at the top with black
    // caps, white cloth draped over the back and the sides and tied open at the front, a rattan lantern hanging inside,
    // a rug, a low white sofa with patterned cushions, a brass table and rattan poufs. Small: 2.3 m across.
    const b = r * 0.82, apex = new THREE.Vector3(0, h, 0), bases = [[-b, -b], [b, -b], [b, b], [-b, b]].map(([u, v]) => new THREE.Vector3(u, 0, v));
    const bamboo = std('#c9a066', { roughness: 0.6 }), capM = std('#1d1d1f', { roughness: 0.5 });
    for (const p of bases) {
      const d = apex.clone().sub(p), L = d.length(), dir = d.clone().normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      const pole = new THREE.CylinderGeometry(0.028, 0.034, L + 0.05, 8).translate(0, (L + 0.05) / 2, 0).applyQuaternion(q).translate(p.x, 0, p.z);
      mesh(pole, bamboo, o);
      const cap = new THREE.CylinderGeometry(0.03, 0.03, 0.34, 8).translate(0, L + 0.05 + 0.17, 0).applyQuaternion(q).translate(p.x, 0, p.z);
      mesh(cap, capM, o, false);
      for (let k = 1; k < 5; k++) mesh(new THREE.TorusGeometry(0.031, 0.006, 4, 10).rotateX(Math.PI / 2).translate(0, L * k / 5, 0).applyQuaternion(q).translate(p.x, 0, p.z), std('#a98046'), o, false);   // the bamboo's knots
    }
    // the cloth: back and both sides from just under the crossing to the grass, sagging a little between the poles;
    // at the front two loose flaps tied back to the front poles
    const cloth = std('#f2eee6', { side: THREE.DoubleSide, roughness: 0.95 });   // the cloth does not glow (client, 2026-12-04); the lantern does
    const top = apex.clone().multiplyScalar(0.93);
    const sheet = (A, B, sag, cut = 1) => {   // a triangle top-A-B, cut short of B's side by 'cut' (1 = whole), bellied
      const pos = [], N = 8, M2 = 6;
      for (let i = 0; i <= N; i++) for (let j = 0; j <= M2; j++) {
        const t = i / N, s = j / M2 * cut, e = A.clone().lerp(B, s), p = top.clone().lerp(e, t);
        const bell = Math.sin(Math.PI * Math.min(1, s / cut)) * t * sag, n = new THREE.Vector3(p.x, 0, p.z).normalize().multiplyScalar(-bell);
        pos.push(p.x + n.x, p.y + 0.02, p.z + n.z);
      }
      const idx = []; for (let i = 0; i < N; i++) for (let j = 0; j < M2; j++) { const a = i * (M2 + 1) + j; idx.push(a, a + M2 + 1, a + 1, a + 1, a + M2 + 1, a + M2 + 2); }
      const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g2.setIndex(idx); g2.computeVertexNormals();
      mesh(g2, cloth, o);
    };
    sheet(bases[0], bases[1], 0.12); sheet(bases[1], bases[2], 0.1); sheet(bases[3], bases[0], 0.1);
    sheet(bases[2], bases[3], 0.05, 0.22); sheet(bases[3], bases[2], 0.05, 0.22);   // the front, tied open
    // inside: rug, the low sofa against the back, cushions, the brass tray table, a lantern hanging from the crossing
    mesh(new THREE.PlaneGeometry(2.1, 1.6).rotateX(-Math.PI / 2).translate(0, 0.02, 0.3), berberMat(), o, false);
    const sofaM = std('#f3efe7', { roughness: 0.92 });
    mesh(box(1.45, 0.36, 0.6, 0, 0, -b + 0.5), sofaM, o);
    mesh(box(1.45, 0.3, 0.14, 0, 0.36, -b + 0.27), sofaM, o);
    [['#8a5a3c', -0.48], ['#3e5a74', 0], ['#a77a52', 0.48]].forEach(([c, dx]) => { const cu = mesh(box(0.4, 0.34, 0.11, dx, 0.38, -b + 0.4), std(c, { roughness: 0.95 }), o); cu.rotation.x = -0.22; });
    brassTray(o, 0, 0.35);
    [[-0.68, 0.48], [0.7, 0.5], [-0.3, 1.2]].forEach(([u, v]) => rattanPouf(o, u, v));   // clear of the leaning poles
    mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.75, 4).translate(0, h * 0.93 - 0.38, 0), M.black, o, false);
    const lantern = new THREE.LatheGeometry([[0.001, 0], [0.07, 0.02], [0.11, 0.09], [0.1, 0.18], [0.05, 0.24], [0.001, 0.25]].map(([a, c]) => new THREE.Vector2(a, c)), 14);
    mesh(lantern.translate(0, h * 0.93 - 1.0, 0), glow(std('#ffffff', { map: tex.rattan, emissive: '#ffb860', roughness: 0.9, side: THREE.DoubleSide }), 0.55), o, false);
    const p = world(o, 0.45, 1.0); people.push([p.x, p.z, 'kid', rot, -0.32]);
    pools([[x, z, r + 0.6]], '#ffd9a0', 0.3);
  }
  // a rug on the grass with rattan poufs round it (beside the tipis, as in the client's photo)
  function poufRug(it) {
    const o = at(it.x, it.z, it.a || 0);
    mesh(new THREE.PlaneGeometry(2.3, 1.7).rotateX(-Math.PI / 2).translate(0, 0.02, 0), berberMat(), o, false);
    [[-0.68, -0.42], [0.55, -0.48], [-0.45, 0.45], [0.72, 0.4]].forEach(([u, v]) => rattanPouf(o, u, v));
  }
  // a low round rattan pouf, a little bellied, its weave going round it (photo, 2026-12-04)
  function berberMat() { return berberM ||= std('#ffffff', { map: tex.berber, roughness: 1 }); }
  function rattanPouf(o, u, v) {
    if (!poufGeo) {
      poufGeo = new THREE.LatheGeometry([[0.2, 0], [0.24, 0.05], [0.26, 0.16], [0.245, 0.28], [0.2, 0.33], [0.1, 0.35], [0.001, 0.355]].map(([a, c]) => new THREE.Vector2(a, c)), 22);
      const uv = poufGeo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 9, uv.getY(i) * 2.2);
    }
    rattanM ||= std('#ffffff', { map: tex.rattan, roughness: 0.88 });
    mesh(poufGeo, rattanM, o).position.set(u, 0, v);
  }
  // a hammered brass tray on three thin legs
  function brassTray(o, u, v) {
    const brass = std('#c9a457', { metalness: 0.8, roughness: 0.32 });
    mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.025, 28).translate(u, 0.43, v), brass, o);
    mesh(new THREE.TorusGeometry(0.33, 0.014, 6, 28).rotateX(Math.PI / 2).translate(u, 0.448, v), brass, o, false);
    for (let k = 0; k < 3; k++) { const a = k * Math.PI * 2 / 3, leg = new THREE.CylinderGeometry(0.012, 0.012, 0.44, 6).translate(0, 0.21, 0); leg.rotateX(0.16).rotateY(a).translate(u + Math.sin(a) * 0.2, 0, v + Math.cos(a) * 0.2); mesh(leg, M.black, o, false); }
  }
  function lightStrip(o, w, y, d) { mesh(box(w, 0.05, d + 0.04, 0, y, 0), glow(std('#ffffff', { emissive: '#fff3d6' }), 1.6), o, false); }
  function stringLights(lines, sag = 0.5) {
    if (!lines?.length) return;
    const bulbs = [], wires = [];
    for (const [x1, z1, y1, x2, z2, y2] of lines) {
      const n = Math.max(4, Math.round(Math.hypot(x2 - x1, z2 - z1) / 0.6));
      let prev = null;
      for (let i = 0; i <= n; i++) {
        const t = i / n, p = new THREE.Vector3(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - sag * 4 * t * (1 - t), z1 + (z2 - z1) * t);
        bulbs.push(p); if (prev) wires.push(prev, p); prev = p;
      }
    }
    g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wires), new THREE.LineBasicMaterial({ color: '#222' })));
    const bm = new THREE.InstancedMesh(bulbGeo, bulbMat, bulbs.length);
    bulbs.forEach((p, i) => { tmp.position.copy(p); tmp.position.y -= 0.06; tmp.rotation.set(0, 0, 0); tmp.scale.setScalar(1); tmp.updateMatrix(); bm.setMatrixAt(i, tmp.matrix); });
    bm.boundingSphere = null; bm.computeBoundingSphere(); g.add(bm);
    const geo = new THREE.BufferGeometry().setFromPoints(bulbs);
    geo.setAttribute('aPhase', new THREE.Float32BufferAttribute(bulbs.map(() => rnd() * 6.28), 1));
    const pm = new THREE.PointsMaterial({ map: poolTex, color: '#ffe0a0', size: 0.5, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    fx.points.push(pm);
    const pts = new THREE.Points(geo, pm);
    pts.onBeforeRender = () => { pm.opacity = api.isNight() ? 1 : 0; };   // halos only at night; by day the bulbs show
    g.add(pts);
  }
  function pools(list, color, opacity) {
    if (kit.lightMap) { kit.lightMap.add(`event-${ev.id}`, list, color, opacity); return; }   // desktop: real light on the ground (lightmap.js)
    const mat = new THREE.MeshBasicMaterial({ map: poolTex, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
    const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), mat, list.length);
    list.forEach(([x, z, r], i) => { tmp.position.set(x, 0.04 + (api.yAt ? api.yAt(x, z) : 0), z); tmp.rotation.set(0, 0, 0); tmp.scale.set(r * 2, 1, r * 2); tmp.updateMatrix(); im.setMatrixAt(i, tmp.matrix); });
    im.onBeforeRender = () => { mat.opacity = api.isNight() ? opacity : 0; };
    g.add(im);
  }
}

const TRUCKS = {
  burger: { n: 'برجر', c: '#c8372d', a: '#f2c14e' }, coffee: { n: 'قهوة مختصة', c: '#5b4334', a: '#c9a46a' }, tacos: { n: 'تاكو', c: '#f0a432', a: '#2f7d4f' },
  icecream: { n: 'آيس كريم', c: '#f4c6d6', a: '#ffffff' }, pizza: { n: 'بيتزا', c: '#1f6b45', a: '#d8442f' }, juice: { n: 'عصائر طازجة', c: '#f6d24a', a: '#3aa357' },
  shawarma: { n: 'شاورما', c: '#7a3b22', a: '#e9d9b8' }, hotchoc: { n: 'شوكولاتة ساخنة', c: '#5a3524', a: '#efe2cc' }, soup: { n: 'شوربات', c: '#b9542f', a: '#f3ead5' },
  crepe: { n: 'كريب', c: '#e9e2d4', a: '#8a2c35' }, karak: { n: 'شاي كرك', c: '#9b6a3b', a: '#f3ead5' }, corn: { n: 'ذرة مشوية', c: '#e2b23a', a: '#2f5d3a' },
};
const CUISINE = { 'cuisine-tr': 'المأكولات التركية', 'cuisine-jp': 'المأكولات اليابانية', 'cuisine-cn': 'المأكولات الصينية', 'cuisine-sa': 'المأكولات السعودية', 'cuisine-in': 'المأكولات الهندية' };

/* ---------- textures ---------- */
function signTexture(THREE, text, { skin = 'ruh', sub = '', aspect = 4, shards = false, vertical = false, holes = false, wood = false, light = false, vip = false, H = 256, bg = null, logoImg = null, logo = false } = {}) {
  // روح الفرسان: deep → bright green with white / mint shards (deck p. 2); winter: dark green, pines and snow (p. 53-54)
  // bg: the printed artwork (assets/event-art), drawn to cover the board; then the text and the logo go over it
  let Wc = Math.round(H * aspect);
  if (Wc > 4096) { H = Math.max(96, Math.round(H * 4096 / Wc)); Wc = 4096; }
  if (Wc < 64) { Wc = 64; }
  const c = document.createElement('canvas'); c.width = Wc; c.height = H;
  const x = c.getContext('2d');
  const r = rand(Wc * 7 + text.length);
  const ink = vip ? '#e0bd62' : light ? '#0b5a34' : (skin === 'winter' ? '#f3ead5' : '#ffffff');
  if (bg) { const k = Math.max(Wc / bg.width, H / bg.height), w = bg.width * k, h = bg.height * k; x.drawImage(bg, (Wc - w) / 2, (H - h) / 2, w, h); }
  else if (vip) { const gr = x.createLinearGradient(0, 0, Wc, H); gr.addColorStop(0, '#0b0b0b'); gr.addColorStop(1, '#1f1b12'); x.fillStyle = gr; x.fillRect(0, 0, Wc, H); x.strokeStyle = '#c9a24c'; x.lineWidth = 6; x.strokeRect(8, 8, Wc - 16, H - 16); }
  else if (wood) { x.fillStyle = '#7a5636'; x.fillRect(0, 0, Wc, H); for (let i = 0; i < Wc; i += 18) { x.fillStyle = i % 36 ? '#6b4a2e' : '#8a6442'; x.fillRect(i, 0, 10, H); } }
  else if (light) { x.fillStyle = '#f5f6f3'; x.fillRect(0, 0, Wc, H); }
  else {
    const gr = x.createLinearGradient(0, 0, Wc, H);
    if (skin === 'winter') { gr.addColorStop(0, '#0b2e22'); gr.addColorStop(1, '#14523a'); } else { gr.addColorStop(0, '#063d24'); gr.addColorStop(0.6, '#0b6b3a'); gr.addColorStop(1, '#16a35a'); }
    x.fillStyle = gr; x.fillRect(0, 0, Wc, H);
    if (shards && skin !== 'winter') for (let i = 0; i < Math.max(3, Wc / 140); i++) {
      const cx = r() * Wc, cy = r() * H, s = 40 + r() * 120;
      x.fillStyle = ['rgba(255,255,255,.9)', 'rgba(120,240,170,.55)', 'rgba(10,40,25,.6)', 'rgba(40,200,110,.7)'][i % 4];
      x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + s * (r() - 0.2), cy - s * r()); x.lineTo(cx + s * r(), cy + s * (r() - 0.3)); x.closePath(); x.fill();
    }
    if (skin === 'winter') {
      for (let i = 0; i < Wc / 40; i++) {
        const px = r() * Wc, ph = 40 + r() * 90; x.fillStyle = 'rgba(220,240,230,.18)';
        x.beginPath(); x.moveTo(px, H); x.lineTo(px + ph * 0.35, H - ph); x.lineTo(px + ph * 0.7, H); x.closePath(); x.fill();
      }
      for (let i = 0; i < Wc / 6; i++) { x.fillStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.arc(r() * Wc, r() * H, 1 + r() * 2, 0, 7); x.fill(); }
    }
  }
  x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillStyle = vip ? '#e0bd62' : light ? '#0b5a34' : (skin === 'winter' ? '#f3ead5' : '#ffffff');
  if (holes) {
    x.font = '700 40px "IBM Plex Sans Arabic", sans-serif'; x.fillText(text, Wc / 2, 34);
    for (let i = 0; i < 6; i++) { const cx = Wc * (0.22 + (i % 3) * 0.28), cy = H * (i < 3 ? 0.45 : 0.78); x.fillStyle = ['#e23b3b', '#2fbf6a', '#e0479a'][i % 3]; x.beginPath(); x.arc(cx, cy, 34, 0, 7); x.fill(); x.fillStyle = '#0a1f15'; x.beginPath(); x.arc(cx, cy, 24, 0, 7); x.fill(); }
  } else if (vertical) {
    x.save(); x.translate(Wc / 2, H / 2); x.rotate(-Math.PI / 2); x.font = `700 ${Math.round(Math.min(Wc * 0.42, H * 0.12))}px "IBM Plex Sans Arabic", sans-serif`; x.fillText(text, 0, 0); x.restore();
  } else if (text) {
    // a wide board with the logo keeps the logo's strip on the right free: the words sit centred in the rest
    const reserve = logo === true && logoImg && aspect >= 1 ? H * 1.45 : 0, room = Wc - reserve, cx = room / 2;
    const fs = Math.min(H * (sub ? 0.36 : 0.46), (room * 0.82) / Math.max(4, text.length * 0.55));
    x.font = `700 ${Math.round(fs)}px "IBM Plex Sans Arabic", sans-serif`;
    x.fillText(text, cx, sub ? H * 0.4 : H / 2);
    if (sub) { x.font = `500 ${Math.round(Math.min(fs * 0.45, room * 0.8 / Math.max(4, sub.length * 0.5)))}px "IBM Plex Sans Arabic", sans-serif`; x.globalAlpha = 0.85; x.fillText(sub, cx, H * 0.76); x.globalAlpha = 1; }
  }
  // the official NHC logo, in the lettering's colour: on the right of a wide board (the start of an Arabic line), or
  // near the top of a tall one
  if (logo && logoImg) {
    const lc = document.createElement('canvas'); lc.width = logoImg.width; lc.height = logoImg.height;
    const lx = lc.getContext('2d'); lx.drawImage(logoImg, 0, 0); lx.globalCompositeOperation = 'source-in'; lx.fillStyle = ink; lx.fillRect(0, 0, lc.width, lc.height);
    const ar = logoImg.width / logoImg.height;
    if (logo === 'top' || aspect < 1) { const w = Wc * (aspect < 1 ? 0.78 : 0.3), h = w / ar; x.drawImage(lc, (Wc - w) / 2, H * 0.06, w, h); }
    else { const h = H * 0.42, w = h * ar; x.drawImage(lc, Wc - w - H * 0.28, (H - h) / 2, w, h); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function makeTextures(THREE) {
  const mk = (w, h, draw, rep = [1, 1]) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h, rand(w + h)); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); return t; };
  return {
    wood: mk(128, 128, (x, w, h, r) => { x.fillStyle = '#b98a5a'; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 16) { x.fillStyle = r() < 0.5 ? '#a8794c' : '#c99c6a'; x.fillRect(i, 0, 14, h); } }, [2, 2]),
    rug: mk(128, 128, (x, w, h) => { x.fillStyle = '#8a1f22'; x.fillRect(0, 0, w, h); x.strokeStyle = '#d9b37a'; x.lineWidth = 6; x.strokeRect(10, 10, w - 20, h - 20); x.fillStyle = '#1d2f5c'; x.fillRect(30, 30, w - 60, h - 60); x.strokeStyle = '#d9b37a'; x.lineWidth = 3; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(w / 2, 36 + i * 4); x.lineTo(w - 40, h / 2); x.lineTo(w / 2, h - 40); x.lineTo(40, h / 2); x.closePath(); x.stroke(); } }),
    rattan: mk(128, 128, (x, w, h, r) => {   // a tight basket weave: strands over and under, each with a dark edge
      x.fillStyle = '#8a6434'; x.fillRect(0, 0, w, h);
      for (let j = 0; j < h; j += 8) for (let i = 0; i < w; i += 8) {
        const over = ((i + j) >> 3) % 2, l = 0.86 + r() * 0.22, c = (v) => Math.min(255, Math.round(v * l));
        x.fillStyle = `rgb(${c(over ? 212 : 190)},${c(over ? 168 : 146)},${c(over ? 104 : 88)})`;
        if (over) x.fillRect(i + 1, j, 6, 8); else x.fillRect(i, j + 1, 8, 6);
      }
    }, [1, 1]),
    berber: mk(256, 192, (x, w, h, r) => {   // a cream wool rug with a black diamond lattice and a border
      x.fillStyle = '#eee6d6'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) { x.fillStyle = r() < 0.5 ? 'rgba(120,100,70,0.07)' : 'rgba(255,255,255,0.08)'; x.fillRect(r() * w, r() * h, 2, 2); }
      x.strokeStyle = '#2b2723'; x.lineWidth = 3;
      x.strokeRect(10, 10, w - 20, h - 20); x.lineWidth = 2; x.strokeRect(18, 18, w - 36, h - 36);
      x.lineWidth = 3; x.save(); x.beginPath(); x.rect(24, 24, w - 48, h - 48); x.clip();
      for (let k = -h; k < w + h; k += 36) { x.beginPath(); x.moveTo(k, 24); x.lineTo(k + h, h + 24); x.stroke(); x.beginPath(); x.moveTo(k, h - 24); x.lineTo(k + h, -24 - h + h); x.stroke(); }
      x.restore();
      x.fillStyle = '#2b2723'; for (let i = 14; i < w - 10; i += 9) { x.fillRect(i, 3, 3, 4); x.fillRect(i, h - 7, 3, 4); }
    }),
    snowScene: mk(512, 288, (x, w, h, r) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9cc6e6'); gr.addColorStop(1, '#eaf3fa'); x.fillStyle = gr; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { const px = r() * w, ph = 40 + r() * 90; x.fillStyle = '#2f5a48'; x.beginPath(); x.moveTo(px, h - 30); x.lineTo(px + ph * 0.3, h - 30 - ph); x.lineTo(px + ph * 0.6, h - 30); x.closePath(); x.fill(); } x.fillStyle = '#f6fafd'; x.fillRect(0, h - 34, w, 34); }),
    dart: mk(256, 256, (x, w) => { const cx = w / 2; for (let i = 10; i > 0; i--) { x.fillStyle = i % 2 ? '#e23b3b' : '#f4f2ec'; x.beginPath(); x.arc(cx, cx, i * 12, 0, 7); x.fill(); } x.fillStyle = '#2fbf6a'; x.beginPath(); x.arc(cx, cx, 12, 0, 7); x.fill(); }),
  };
}
function rand(seed) { let a = seed | 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
