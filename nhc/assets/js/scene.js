// The park, in 3D. Positions come from assets/park/park.json (tools/extract.py + tools/park.py read them out of
// 'MOCK UP  AREA.pdf'); x = east, z = south (north is -z), y = up, metres, origin = centre of the sales center.
// The ground texture is painted from the drawing's own hatch layers, so every surface sits where it is drawn.
// Looks follow the site photos in images_of_the_place/. Heights are not in a 2D plan: see HEIGHTS.
import * as THREE from './vendor/three.module.min.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { mergeGeometries } from './vendor/BufferGeometryUtils.js';
import { surfaceArray, groundMaterial } from './surfaces.js?v=4';
import { makePeople } from './people.js?v=21';
import { buildVegetation } from './vegetation.js?v=5';
import { buildVillas } from './buildings.js?v=1';
import { buildSurroundings } from './context.js?v=27';
import { buildPlayground } from './playground.js?v=4';
import { fixGround } from './ground-fix.js?v=8';
import { buildTheatre } from './theatre.js?v=3';
import { buildFitnessCourt, nightLights } from './fitness-court.js?v=11';
import { makeCourtLight } from './court-light.js?v=3';
import { carMaterials, addCars } from './vehicles.js?v=4';

export const HEIGHTS = {
  curb: 0.15, salesCenter: 12, villa: 9, pole: 5.5, flood: 10, padelFlood: 6.5, bollard: 1.0, bench: 0.45, seatWall: 0.5,
  tier: 0.45, mosque: 7.5, minaret: 22, fence: 5, padelGlass: 3, padelMesh: 4, sail: 4.2, play: 3.2, fitness: 2.3, person: 1.75, eye: 1.65,
};

// builds the park in steps: before each heavy step it reports where it is and lets the browser paint, so the loading
// screen keeps moving instead of freezing until everything is ready
export async function createScene(canvas, park, { coarse, onProgress, onStage }) {
  const step = async (at, next, label) => {
    onStage?.(at, next, label);
    await new Promise((res) => { requestAnimationFrame(() => setTimeout(res, 0)); setTimeout(res, 150); });   // timer: hidden tabs get no frames
  };
  let markBuilt; const built = new Promise((res) => { markBuilt = res; });   // tiles may arrive while we are still building
  await step(0, 0.1, 'تجهيز المحرك ثلاثي الأبعاد');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !coarse, powerPreference: 'high-performance' });
  // resolution: capped, then adapted to the device's real speed in the render loop (see adaptRes)
  const DPR_MAX = Math.min(devicePixelRatio, coarse ? 1.5 : 1.75), DPR_MIN = Math.min(devicePixelRatio, 1);
  let dpr = DPR_MAX;
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#dfe7ec', 450, 1400);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.3, 3000);
  camera.position.set(0, 220, 260);

  const hemi = new THREE.HemisphereLight('#eef4ff', '#b7a684', 1.1);
  const sun = new THREE.DirectionalLight('#fff3df', 2.4);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(coarse ? 2048 : 4096);
  sun.shadow.normalBias = 0.04;
  scene.add(hemi, sun, sun.target);

  const layers = {};
  const group = (name) => { const g = new THREE.Group(); scene.add(g); layers[name] = g; return g; };
  const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...extra });
  const nightMats = [];   // materials whose emissive switches on at night: [material, nightIntensity]
  const glow = (m, k) => { nightMats.push([m, k]); m.emissiveIntensity = 0; return m; };
  const courtLight = makeCourtLight(THREE, nightLights());   // the night light round the fitness court (court-light.js)
  const rnd = mulberry(7);
  const carMats = carMaterials(THREE, glow);   // shared by the street cars and the events' vehicles
  const time = { value: 0 };   // animation clock (people, wind in the trees…)
  const tmp = new THREE.Object3D(), col = new THREE.Color();
  const R = park.region, RW = R.x1 - R.x0, RD = R.z1 - R.z0;
  // ground levels, as built: paving at 0, lawn / planting beds / road 15 cm lower (level map from tools/park.py, 4 px/m)
  const PV = park.paving, LM = PV?.levelMap, LOWY = LM ? -PV.low : 0;
  const mound = park.mound;   // the raised lawn in the kids' zone (mound.js)
  const yAt = (x, z) => groundAt0(x, z) + (mound ? mound.at(x, z) : 0);
  const groundAt0 = (x, z) => {
    if (!LM) return 0;
    const i = Math.floor((x - R.x0) * PV.level.pxPerMetre), j = Math.floor((z - R.z0) * PV.level.pxPerMetre);
    if (i < 0 || j < 0 || i >= LM.w || j >= LM.h) return LOWY;
    return LM.up[j * LM.w + i] ? 0 : LOWY;
  };
  // outlines arrive dense (round buffers); 2.5 cm Douglas-Peucker keeps the curves and drops most vertices
  const simplify = (r, tol = 0.025) => {
    const n = r.length / 2; if (n < 8) return r;
    const keep = new Uint8Array(n); keep[0] = keep[n - 1] = 1;
    const stack = [[0, n - 1]];
    while (stack.length) {
      const [a, b] = stack.pop(); const ax = r[a * 2], az = r[a * 2 + 1], bx = r[b * 2], bz = r[b * 2 + 1];
      const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz) || 1e-9; let best = -1, bi = -1;
      for (let k = a + 1; k < b; k++) { const d = Math.abs((r[k * 2] - ax) * dz - (r[k * 2 + 1] - az) * dx) / L; if (d > best) { best = d; bi = k; } }
      if (best > tol) { keep[bi] = 1; stack.push([a, bi], [bi, b]); }
    }
    const out = []; for (let k = 0; k < n; k++) if (keep[k]) out.push(r[k * 2], r[k * 2 + 1]);
    return out.length >= 6 ? out : r;
  };
  // empty land of the sheet (tools/void.py): the plan's ground is cut away there and the neighbourhood shows through
  const VM = park.voidMap;
  const isVoid = (x, z) => {
    if (!VM) return false;
    const i = Math.floor((x - R.x0) * VM.pxPerMetre), j = Math.floor((z - R.z0) * VM.pxPerMetre);
    return i >= 0 && j >= 0 && i < VM.w && j < VM.h && VM.on[j * VM.w + i] === 1;
  };
  const voidTex = VM ? new THREE.CanvasTexture((() => { const c = document.createElement('canvas'); c.width = VM.w; c.height = VM.h; c.getContext('2d').drawImage(VM.img, 0, 0); return c; })()) : null;
  if (voidTex) { voidTex.colorSpace = THREE.NoColorSpace; voidTex.flipY = false; }
  const cutVoid = (m) => {
    if (!voidTex) return m;
    const prev = m.onBeforeCompile;
    m.onBeforeCompile = (sh, r) => {
      prev?.call(m, sh, r);
      sh.uniforms.voidMap = { value: voidTex };
      sh.uniforms.voidBox = { value: new THREE.Vector4(R.x0, R.z0, RW, RD) };
      if (!sh.vertexShader.includes('varying vec3 vWPos')) {
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;');
      }
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D voidMap; uniform vec4 voidBox;')
        .replace('void main() {', 'void main() {\n  if (texture2D(voidMap, (vWPos.xz - voidBox.xy) / voidBox.zw).r > 0.5) discard;');
    };
    const key = 'void' + (prev ? prev.toString().length : 0);
    m.customProgramCacheKey = () => key;
    return m;
  };
  const ringPts = (r) => { r = simplify(r); const pts = []; for (let k = 0; k < r.length; k += 2) pts.push(new THREE.Vector2(r[k], -r[k + 1])); return pts; };
  const shapeOfRings = ([ext, ...holes]) => { const sh = new THREE.Shape(ringPts(ext)); holes.forEach((h) => sh.holes.push(new THREE.Path(ringPts(h)))); return sh; };

  await step(0.1, 0.28, 'رسم الأرضية والحي المحيط');
  /* ---------- ground: desert base + the painted park ---------- */
  const gGround = group('ground');
  // around the drawn region: the neighbourhood and the desert (context.js) instead of an empty beige plain
  const around = group('context');
  around.add(buildSurroundings(THREE, { R, lowY: LOWY, mergeGeometries, rnd, coarse, aniso: renderer.capabilities.getMaxAnisotropy(), glow, isVoid, voidTex, addCars, carMats, isNight: () => night }));
  // phones: one 6 px/m sheet; elsewhere four 16 px/m tiles (sharp at eye level)
  const tiles = coarse ? [[0, 0, 1, 'assets/park/ground_lo.jpg?v=6']] : [0, 1].flatMap((j) => [0, 1].map((i) => [i, j, 2, `assets/park/ground_hi_${i}_${j}.jpg?v=6`]));
  let loaded = 0;
  const loader = new THREE.TextureLoader();
  // real surface textures (pavers, stamped stone, pebbles, grass…) on the drawn surface types — not on phones
  const details = coarse ? null : surfaceArray(THREE, renderer);
  tiles.forEach(([i, j, n, url]) => {
    const w = RW / n, d = RD / n;
    const tile = new THREE.Mesh(new THREE.PlaneGeometry(w, d), std('#ffffff', { roughness: 0.95 }));
    tile.rotation.x = -Math.PI / 2; tile.position.set(R.x0 + w * (i + 0.5), LOWY, R.z0 + d * (j + 0.5)); tile.receiveShadow = true;
    tile.visible = false; gGround.add(tile);
    // the raised paving over this tile: slab tops in smooth outlines, carrying the same painted texture
    const slab = LM ? pavingTop(PV.tops.filter((t) => n === 1 || (t.i === i && t.j === j)), R.x0 + w * i, R.z0 + d * j, w, d) : null;
    const done = () => { const part = ++loaded / tiles.length; built.then(() => { api.dirty(); onProgress?.(part); }); };
    const colour = new Promise((res) => loader.load(url, res, undefined, () => res(null)));
    const kinds = details ? new Promise((res) => loader.load(`assets/park/ground_id_${i}_${j}.png?v=6`, res, undefined, () => res(null))) : Promise.resolve(null);
    Promise.all([colour, kinds]).then(([t, idt]) => {
      if (!t) { if (slab) slab.visible = true; return done(); }
      // the fitness court is smaller than drawn, with a lawn beside it (ground-fix.js): correct the pictures as they load
      const fixed = fixGround(t.image, idt?.image, R.x0 + w * i, R.z0 + d * j, w, d);
      if (fixed) { t.image = fixed.colour; t.needsUpdate = true; if (fixed.ids) { idt.image = fixed.ids; idt.needsUpdate = true; } }
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      if (idt) {
        idt.colorSpace = THREE.NoColorSpace; idt.generateMipmaps = false;
        idt.minFilter = idt.magFilter = THREE.NearestFilter;
        tile.material = cutVoid(groundMaterial(THREE, { map: t, idMap: idt, details }));
      } else { tile.material.map = t; cutVoid(tile.material); tile.material.needsUpdate = true; }
      courtLight.patch(tile.material);
      if (slab) { slab.material = tile.material; slab.visible = true; }
      tile.visible = true; done();
    });
  });

  function pavingTop(tops, x0, z0, w, d) {
    const shapes = tops.flatMap((t) => t.polys.map(shapeOfRings));
    if (!shapes.length) return null;
    const geo = new THREE.ShapeGeometry(shapes, 1).rotateX(-Math.PI / 2);
    const p = geo.attributes.position, uv = geo.attributes.uv;
    for (let k = 0; k < p.count; k++) uv.setXY(k, (p.getX(k) - x0) / w, 1 - (p.getZ(k) - z0) / d);
    const m = new THREE.Mesh(geo, std('#d9d2c4')); m.receiveShadow = true; m.visible = false; gGround.add(m); return m;
  }

  function buildTrack(lanes, hw, paved = false) {
    const g = new THREE.Group();
    // other lanes, for clipping an edge where it would cross the mouth of a junction
    const cell = 2, grid = new Map();
    lanes.forEach((L, li) => L.forEach(([x, z]) => { const k = `${Math.floor(x / cell)},${Math.floor(z / cell)}`; if (!grid.has(k)) grid.set(k, []); grid.get(k).push([x, z, li]); }));
    const insideOther = (x, z, li, r) => {
      const cx = Math.floor(x / cell), cz = Math.floor(z / cell);
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const [px, pz, lj] of grid.get(`${cx + a},${cz + b}`) || []) if (lj !== li && (px - x) ** 2 + (pz - z) ** 2 < r * r) return true;
      return false;
    };
    const surf = { p: [], i: [] }, edge = { p: [], i: [] }, dash = { p: [], i: [] };
    const quad = (o, a, b, c, d, y) => { const n = o.p.length / 3; o.p.push(a[0], y, a[1], b[0], y, b[1], c[0], y, c[1], d[0], y, d[1]); o.i.push(n, n + 2, n + 1, n, n + 3, n + 2, n, n + 1, n + 2, n, n + 2, n + 3); };   // both windings: always seen from above
    lanes.forEach((L, li) => {
      const n = L.length; if (n < 2) return;
      // unit normals, averaged over neighbouring segments (smooth offsets on curves)
      const N = L.map((_, k) => { const [ax, az] = L[Math.max(0, k - 2)], [bx, bz] = L[Math.min(n - 1, k + 2)], l = Math.hypot(bx - ax, bz - az) || 1; return [-(bz - az) / l, (bx - ax) / l]; });
      const off = (k, d) => [L[k][0] + N[k][0] * d, L[k][1] + N[k][1] * d];
      for (let k = 0; k + 1 < n; k++) {
        quad(surf, off(k, -hw), off(k, hw), off(k + 1, hw), off(k + 1, -hw), 0.008);
        for (const s of [-1, 1]) {   // 12 cm edge band straddling the edge, skipped across junction mouths
          const m = off(k, s * hw), m2 = off(k + 1, s * hw);
          if (insideOther((m[0] + m2[0]) / 2, (m[1] + m2[1]) / 2, li, hw - 0.04)) continue;
          quad(edge, off(k, s * (hw - 0.05)), off(k, s * (hw + 0.07)), off(k + 1, s * (hw + 0.07)), off(k + 1, s * (hw - 0.05)), 0.01);
        }
        const plain = L[k][0] > -74 && L[k][0] < 3 && L[k][1] < -60;   // round the fitness court the track is plain (photos)
        if (k % 6 < 2 && !plain) quad(dash, off(k, -0.03), off(k, 0.03), off(k + 1, 0.03), off(k + 1, -0.03), 0.011);   // 0.6 m marks every 1.8 m
      }
      // round ends, so branches meet the main loop without a step
      for (const [k, dir] of [[0, -1], [n - 1, 1]]) {
        const [cx, cz] = L[k], ang0 = Math.atan2(N[k][1], N[k][0]);
        const steps = 12, sgn = dir > 0 ? -1 : 1;
        for (let q = 0; q < steps; q++) {
          const a0 = ang0 + sgn * Math.PI * q / steps, a1 = ang0 + sgn * Math.PI * (q + 1) / steps;
          const P = (a, r) => [cx + Math.cos(a) * r, cz + Math.sin(a) * r];
          const b = surf.p.length / 3; surf.p.push(cx, 0.008, cz, ...[P(a0, hw), P(a1, hw)].flatMap(([x, z]) => [x, 0.008, z])); surf.i.push(b, b + 1, b + 2, b, b + 2, b + 1);
          const m = P((a0 + a1) / 2, hw);
          if (!insideOther(m[0], m[1], li, hw - 0.04)) { const e = edge.p.length / 3; edge.p.push(...[P(a0, hw - 0.05), P(a0, hw + 0.07), P(a1, hw + 0.07), P(a1, hw - 0.05)].flatMap(([x, z]) => [x, 0.01, z])); edge.i.push(e, e + 1, e + 2, e, e + 2, e + 3, e, e + 2, e + 1, e, e + 3, e + 2); }
        }
      }
    });
    const geo = (o, uvScale) => {
      const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3)); gg.setIndex(o.i);
      const uv = []; for (let k = 0; k < o.p.length; k += 3) uv.push(o.p[k] / uvScale, o.p[k + 2] / uvScale);   // world uv: overlaps match exactly
      gg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      gg.setAttribute('normal', new THREE.Float32BufferAttribute(o.p.map((_, k) => (k % 3 === 1 ? 1 : 0)), 3));
      return gg;
    };
    const flat = (o, mat) => { const m = new THREE.Mesh(geo(o, 1.6), mat); m.receiveShadow = true; g.add(m); return m; };
    flat(surf, paved ? std('#cdbfa6', { roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }) : std('#ffffff', { map: rubberTexture(renderer), roughness: 0.92, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    if (paved) return g;
    flat(edge, std('#9a968e', { roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
    flat(dash, std('#c9beb2', { roughness: 0.85, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
    return g;
  }

  /* ---------- helpers ---------- */
  const unitBox = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  function segBoxes(segs, { h, t, y = 0, material, cast = true }) {
    const im = new THREE.InstancedMesh(unitBox, material, segs.length);
    segs.forEach(([a, b, c, d], i) => {
      const len = Math.hypot(c - a, d - b);
      tmp.position.set((a + c) / 2, y, (b + d) / 2); tmp.rotation.set(0, -Math.atan2(d - b, c - a), 0); tmp.scale.set(len + t * 0.5, h, t);
      tmp.updateMatrix(); im.setMatrixAt(i, tmp.matrix);
    });
    im.castShadow = cast; im.receiveShadow = true; return im;
  }
  function instances(geo, material, list, place, { cast = true } = {}) {
    const im = new THREE.InstancedMesh(geo, material, list.length);
    list.forEach((it, i) => { tmp.position.set(0, 0, 0); tmp.rotation.set(0, 0, 0); tmp.scale.set(1, 1, 1); place(it, i); tmp.updateMatrix(); im.setMatrixAt(i, tmp.matrix); });
    im.castShadow = cast; im.receiveShadow = true; return im;
  }
  const shapeOf = (poly) => new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, -z)));
  function extrudeGeo(poly, y0, h) {
    const g = new THREE.ExtrudeGeometry(shapeOf(poly), { depth: h, bevelEnabled: false });
    g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); return g;
  }
  const rectPts = (c, dw = 0, dl = 0) => {
    const ca = Math.cos(c.angle), sa = Math.sin(c.angle), u = [ca, sa], v = [-sa, ca];
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz]) => { const a = sx * (c.w / 2 + dw), b = sz * (c.l / 2 + dl); return [c.x + u[0] * a + v[0] * b, c.z + u[1] * a + v[1] * b]; });
  };
  const loop4 = (p) => p.map((q, i) => [...q, ...p[(i + 1) % p.length]]);

  await step(0.28, 0.34, 'رفع البردورات والممرات');
  /* ---------- curbs ---------- */
  const gCurbs = group('curbs');
  if (LM) {
    // precast concrete kerb, 15 cm wide, around every paving outline: from the lawn / road up to 1 cm proud of the paving
    const kerbGeo = new THREE.ExtrudeGeometry(PV.kerbs.map(shapeOfRings), { depth: PV.low + 0.012, bevelEnabled: false, curveSegments: 1 });
    kerbGeo.rotateX(-Math.PI / 2).translate(0, LOWY, 0);
    const kerb = new THREE.Mesh(kerbGeo, std('#d3cdc0', { roughness: 0.9 }));
    kerb.castShadow = false; kerb.receiveShadow = true; gCurbs.add(kerb);   // 15 cm: its shadow is not worth a second pass
    // the red jogging track (site photos): one smooth rubber ribbon of constant width around its centre line, a thin
    // grey concrete edge on both sides, and a faint dashed lane line — vector geometry, so the edges stay true curves
    // The strip between the villa rows north of the park is hatched like the track in the drawing, but on the ground
    // (satellite view) it is a pale walking street: only the loop in the park is the red jogging track
    const northStreet = (L) => Math.max(...L.map((p) => p[1])) < -135;
    if (PV.lanes?.length) {
      const loop = buildTrack(PV.lanes.filter((L) => !northStreet(L)), (PV.trackW || 2.62) / 2);
      loop.position.y = 0.008;   // just over the drawing's kerb tops, which cross it where the track runs its real way
      gCurbs.add(loop);
      gCurbs.add(buildTrack(PV.lanes.filter(northStreet), (PV.trackW || 2.62) / 2 + 0.25, true));
    }
  } else {
    const curbMat = std('#d6d1c6');
    gCurbs.add(segBoxes(park.curbs, { h: HEIGHTS.curb, t: 0.15, material: curbMat, cast: false }));
    gCurbs.add(segBoxes(park.roadEdges, { h: HEIGHTS.curb + 0.01, t: 0.14, material: curbMat, cast: false }));
  }

  await step(0.34, 0.6, 'زراعة الأشجار والنخيل');
  /* ---------- trees, palms and planting (assets/js/vegetation.js): modelled on the site photos ---------- */
  buildVegetation(THREE, { park, yAt, rnd, mergeGeometries, group, glow, tmp, col, coarse, time, aniso: renderer.capabilities.getMaxAnisotropy() });

  await step(0.6, 0.66, 'تركيب الإنارة');
  /* ---------- lights: disc-top poles, bronze bollards, tree uplights (+ light pools at night) ---------- */
  const gLights = group('lights');
  const poleMat = std('#737c85', { metalness: 0.45, roughness: 0.45 });   // grey, as in the night photos
  const lampMat = glow(std('#f4f4f0', { emissive: '#fff6e0' }), 3);
  const P = HEIGHTS.pole;
  gLights.add(instances(mergeGeometries([new THREE.CylinderGeometry(0.07, 0.1, P, 10).translate(0, P / 2, 0), new THREE.CylinderGeometry(0.16, 0.2, 0.4, 10).translate(0, 0.2, 0)]), poleMat, park.poles, ([x, z]) => tmp.position.set(x, yAt(x, z), z)));
  gLights.add(instances(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 20).translate(0, P + 0.05, 0), lampMat, park.poles, ([x, z]) => tmp.position.set(x, yAt(x, z), z)));
  const bollardMat = std('#5b4635', { metalness: 0.3, roughness: 0.5 });
  const slotMat = glow(std('#2a2420', { emissive: '#ffc77a' }), 2.5);
  const bollardList = [...park.bollards, ...park.bollardsDrawn.map(([x, z]) => [x, z])];
  const bollardTurn = bollardList.map(() => rnd() * 3);   // the same turn for the post and its light slot
  gLights.add(instances(new THREE.BoxGeometry(0.16, HEIGHTS.bollard, 0.16).translate(0, HEIGHTS.bollard / 2, 0), bollardMat, bollardList, ([x, z], i) => { tmp.position.set(x, yAt(x, z), z); tmp.rotation.y = bollardTurn[i]; }));
  gLights.add(instances(new THREE.BoxGeometry(0.1, 0.35, 0.02).translate(0, 0.65, 0.085), slotMat, bollardList, ([x, z], i) => { tmp.position.set(x, yAt(x, z), z); tmp.rotation.y = bollardTurn[i]; }, { cast: false }));
  gLights.add(instances(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 10).translate(0, 0.03, 0), glow(std('#333', { emissive: '#ffd59a' }), 2), park.uplights, ([x, z]) => tmp.position.set(x + 0.4, yAt(x + 0.4, z), z), { cast: false }));

  /* ---------- light pools (night only): additive soft discs on the ground ---------- */
  const gPools = group('pools');
  const poolTex = radialTexture();
  const poolSets = [
    [park.poles, 10, '#ffe6bd', 0.22], [bollardList, 2.4, '#ffc888', 0.32], [park.uplights, 2.0, '#ffd9a0', 0.28],
  ];
  poolSets.forEach(([list, r, c, o]) => gPools.add(instances(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: poolTex, color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false }), list, ([x, z]) => { tmp.position.set(x, 0.03 + yAt(x, z), z); tmp.scale.set(r * 2, 1, r * 2); }, { cast: false })));
  // glowing lamp heads (the bright discs you see in the night photos)
  const halo = new THREE.Points(new THREE.BufferGeometry().setFromPoints(park.poles.map(([x, z]) => new THREE.Vector3(x, P + 0.02 + yAt(x, z), z))),
    new THREE.PointsMaterial({ map: poolTex, color: '#fff3dc', size: 2.6, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  gPools.add(halo);
  gPools.visible = false;

  await step(0.66, 0.72, 'وضع الجلسات والمدرج');
  /* ---------- seating: benches, stone seating walls with LED, amphitheatre tiers ---------- */
  const gFurn = group('furniture');
  const stoneTex = stoneTexture();
  const benchBase = [], benchTop = [], wallBody = [], wallCap = [], wallLed = [], tier = [];
  for (const s of park.seats) {
    // founded on the lowest ground under it, seat height from the highest (a wall between lawn and paving)
    const ys = s.poly.map(([x, z]) => yAt(x, z)), lo = Math.min(...ys), hi = Math.max(...ys);
    if (s.len > 12) { tier.push(extrudeGeo(s.poly, lo, hi + HEIGHTS.tier - lo)); continue; }
    if (s.len < 2.6) { benchBase.push(extrudeGeo(s.inner, lo, hi + HEIGHTS.bench - 0.06 - lo)); benchTop.push(extrudeGeo(s.poly, hi + HEIGHTS.bench - 0.06, 0.06)); continue; }
    wallBody.push(extrudeGeo(s.inner, lo, hi + HEIGHTS.seatWall - 0.07 - lo));
    wallLed.push(extrudeGeo(s.poly, hi + HEIGHTS.seatWall - 0.1, 0.025));
    wallCap.push(extrudeGeo(s.poly, hi + HEIGHTS.seatWall - 0.07, 0.07));
  }
  const addMerged = (list, m, cast = true) => { if (!list.length) return; const mesh = new THREE.Mesh(mergeGeometries(list), m); mesh.castShadow = cast; mesh.receiveShadow = true; gFurn.add(mesh); };
  addMerged(benchBase, std('#ebe7df'));
  addMerged(benchTop, std('#a8794c'));
  stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping; stoneTex.repeat.set(0.6, 1.6);
  addMerged(wallBody, std('#ffffff', { map: stoneTex, roughness: 0.95 }));
  addMerged(wallCap, std('#6b6e70', { roughness: 0.7 }));   // charcoal granite coping (photos)
  addMerged(wallLed, glow(std('#6b6e70', { emissive: '#ffcc80' }), 3), false);
  addMerged(tier, std('#d8ccb5'));
  // the Roman theatre (deck p. 39, the client's photo): rings of seats rising around the round lawn, built from the
  // drawn tier rings — each ring band where the drawing has tier lines becomes a step, 0.45 m higher than the last
  const amphi = buildAmphitheatre(park.tierSegs || []);
  if (amphi) buildTheatre({ THREE, g: gFurn, pools: gPools, poolTex, amphi, lowY: LOWY, std, glow, mergeGeometries, rnd, yAt, aniso: renderer.capabilities.getMaxAnisotropy() });
  gFurn.add(instances(new THREE.CylinderGeometry(0.25, 0.22, 0.9, 12).translate(0, 0.45, 0), std('#3d4247'), park.bins, ([x, z]) => tmp.position.set(x, yAt(x, z), z)));
  // wheel stops: the drawing gives each as a box round a slanted bar; each is drawn as the bar itself (1.8 m long, laid
  // along its row), and white bay lines run from between two stops out to the aisle
  {
    const stops = park.stoppers.filter(([x, z]) => z < R.z1 - 1.5 && x > R.x0 + 1.5), placed = [], lines = [];
    stops.forEach(([x, z], i) => {
      let nb = null, nd = 1e9;
      stops.forEach(([px, pz], j) => { const d = Math.hypot(px - x, pz - z); if (j !== i && d > 1.5 && d < 4 && d < nd) { nd = d; nb = [px, pz]; } });
      const a = nb ? Math.atan2(nb[1] - z, nb[0] - x) : 0;
      placed.push([x, z, a]);
      if (!nb) return;
      // the aisle side: where the facing row of stops is (11 – 20 m across), else where the ground drops to asphalt
      let nx = -Math.sin(a), nz = Math.cos(a);
      const across = (sx) => stops.filter(([px, pz]) => { const u = (px - x) * nx * sx + (pz - z) * nz * sx, v = Math.abs((px - x) * nz - (pz - z) * nx); return u > 11 && u < 20 && v < 8; }).length;
      const f = across(1), b = across(-1);
      if (f < b || (f === b && yAt(x + nx * 6.5, z + nz * 6.5) > yAt(x - nx * 6.5, z - nz * 6.5))) { nx = -nx; nz = -nz; }
      const mx = (x + nb[0]) / 2, mz = (z + nb[1]) / 2;
      if (nb[0] > x || (nb[0] === x && nb[1] > z)) lines.push([mx + nx * 0.3, mz + nz * 0.3, mx + nx * 5.2, mz + nz * 5.2]);
    });
    gFurn.add(instances(new THREE.BoxGeometry(1.8, 0.12, 0.16).translate(0, 0.06, 0), std('#e3b934', { roughness: 0.7 }), placed, ([x, z, a]) => { tmp.position.set(x, yAt(x, z), z); tmp.rotation.set(0, -a, 0); tmp.scale.set(1, 1, 1); }, { cast: false }));
    gFurn.add(instances(new THREE.PlaneGeometry(1, 0.1).rotateX(-Math.PI / 2), std('#f4f4f0', { roughness: 0.6 }), lines, ([ax, az, bx, bz]) => { tmp.position.set((ax + bx) / 2, yAt((ax + bx) / 2, (az + bz) / 2) + 0.014, (az + bz) / 2); tmp.rotation.set(0, -Math.atan2(bz - az, bx - ax), 0); tmp.scale.set(Math.hypot(bx - ax, bz - az), 1, 1); }, { cast: false }));
  }

  await step(0.72, 0.78, 'تجهيز الملاعب وألعاب الأطفال');
  /* ---------- sport: padel courts, 5-a-side pitch, fitness stations ---------- */
  const gSport = group('sport');
  const frameMat = std('#1f2326', { metalness: 0.5, roughness: 0.4 });
  const meshMat = std('#1f2a24', { transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#cfe6f2', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
  const floodHead = glow(std('#e9eef2', { emissive: '#eaf3ff' }), 3);
  const floods = [];
  park.padel.forEach((c) => {
    const g = new THREE.Group(); g.position.set(c.x, yAt(c.x, c.z), c.z); g.rotation.y = -c.angle;
    const W = c.w / 2, L = c.l / 2;
    [[[-W, -L, W, -L], HEIGHTS.padelGlass, glassMat, 0], [[-W, L, W, L], HEIGHTS.padelGlass, glassMat, 0],
      [[-W, -L, W, -L], 1, meshMat, HEIGHTS.padelGlass], [[-W, L, W, L], 1, meshMat, HEIGHTS.padelGlass],
      [[-W, -L, -W, -L + 2], HEIGHTS.padelGlass, glassMat, 0], [[W, -L, W, -L + 2], HEIGHTS.padelGlass, glassMat, 0],
      [[-W, L - 2, -W, L], HEIGHTS.padelGlass, glassMat, 0], [[W, L - 2, W, L], HEIGHTS.padelGlass, glassMat, 0],
      [[-W, -L + 2, -W, L - 2], 3, meshMat, 0], [[W, -L + 2, W, L - 2], 3, meshMat, 0],
    ].forEach(([seg, h, m, y]) => g.add(segBoxes([seg], { h, t: m === glassMat ? 0.012 : 0.03, y, material: m, cast: false })));
    const posts = []; for (let k = -L; k <= L + 0.01; k += 2) posts.push([-W, k], [W, k]);
    for (let k = -W + 2; k < W; k += 2) posts.push([k, -L], [k, L]);
    g.add(instances(unitBox, frameMat, posts, ([x, z]) => { tmp.position.set(x, 0, z); tmp.scale.set(0.08, HEIGHTS.padelMesh, 0.08); }));
    g.add(segBoxes([[-W, 0, W, 0]], { h: 0.9, t: 0.02, material: std('#151515', { transparent: true, opacity: 0.75 }) }));
    gSport.add(g);
    [[-W - 0.3, -L / 2], [W + 0.3, -L / 2], [-W - 0.3, L / 2], [W + 0.3, L / 2]].forEach(([a, b]) => {
      const ca = Math.cos(c.angle), sa = Math.sin(c.angle); floods.push([c.x + ca * a - sa * b, c.z + sa * a + ca * b, HEIGHTS.padelFlood]);
    });
  });
  const pitch = park.pitch;
  const pr = rectPts(pitch, 0.3, 0.3);
  gSport.add(segBoxes(loop4(pr), { h: HEIGHTS.fence, t: 0.03, material: meshMat, cast: false }));
  const fencePosts = [];
  loop4(pr).forEach(([a, b, c, d]) => { const n = Math.ceil(Math.hypot(c - a, d - b) / 2.5); for (let k = 0; k < n; k++) fencePosts.push([a + (c - a) * k / n, b + (d - b) * k / n]); });
  gSport.add(instances(unitBox, std('#2e4a36', { metalness: 0.4 }), fencePosts, ([x, z]) => { tmp.position.set(x, 0, z); tmp.scale.set(0.07, HEIGHTS.fence, 0.07); }));
  const goal = mergeGeometries([new THREE.BoxGeometry(0.08, 2, 0.08).translate(-1.5, 1, 0), new THREE.BoxGeometry(0.08, 2, 0.08).translate(1.5, 1, 0), new THREE.BoxGeometry(3.08, 0.08, 0.08).translate(0, 2, 0)]);
  [-1, 1].forEach((s) => {
    const ca = Math.cos(pitch.angle), sa = Math.sin(pitch.angle), b = s * (pitch.l / 2 - 1.2);
    const m = new THREE.Mesh(goal, std('#f4f4f4')); m.position.set(pitch.x - sa * b, 0, pitch.z + ca * b); m.rotation.y = -pitch.angle; m.castShadow = true; gSport.add(m);
  });
  rectPts(pitch, 1.2, 0.5).forEach(([x, z]) => floods.push([x, z, HEIGHTS.flood]));
  gSport.add(instances(new THREE.CylinderGeometry(0.1, 0.14, 1, 8).translate(0, 0.5, 0), poleMat, floods, ([x, z, h]) => { tmp.position.set(x, yAt(x, z), z); tmp.scale.set(1, h, 1); }));
  gSport.add(instances(new THREE.BoxGeometry(0.9, 0.15, 0.5), floodHead, floods, ([x, z, h]) => { tmp.position.set(x, h + yAt(x, z), z); tmp.rotation.set(0.5, Math.atan2(pitch.x - x, pitch.z - z), 0); }, { cast: false }));
  gPools.add(instances(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: poolTex, color: '#8796ad', transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false }),
    [[pitch.x, pitch.z, 26], ...park.padel.map((c) => [c.x, c.z, 20])], ([x, z, r]) => { tmp.position.set(x, 0.035, z); tmp.scale.set(r * 1.6, 1, r * 1.6); }, { cast: false }));
  // the fitness court as built, the ground south of it and its equipment (satellite, the client's photos and videos)
  buildFitnessCourt({ THREE, g: gSport, std, glow, mergeGeometries, rnd, yAt, lowY: LOWY, aniso: renderer.capabilities.getMaxAnisotropy(), coarse, details, addCars, carMats });

  /* ---------- kids' play: the existing playground (playground.js, modelled on the site photo) ---------- */
  const gPlay = group('play');
  buildPlayground(THREE, { park, yAt, std, glow, mergeGeometries, group: gPlay });
  // the small shade sail by the sales center keeps the plain tensile shape
  const sailMat = std('#fbfaf6', { side: THREE.DoubleSide, roughness: 0.7 });
  park.shadeSails.slice(2).forEach((poly) => {
    // tensile sail: corners alternate high / low (hypar), pulled to the centre
    const cx = poly.reduce((s, p) => s + p[0], 0) / poly.length, cz = poly.reduce((s, p) => s + p[1], 0) / poly.length;
    const pts = poly.map(([x, z], i) => new THREE.Vector3(x, HEIGHTS.sail + (i % 2 ? 1.2 : -0.6), z));
    const centre = new THREE.Vector3(cx, HEIGHTS.sail + 0.2, cz);
    const pos = [];
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; pos.push(centre.x, centre.y, centre.z, p.x, p.y, p.z, q.x, q.y, q.z); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, sailMat); m.castShadow = true; gPlay.add(m);
    gPlay.add(instances(new THREE.CylinderGeometry(0.08, 0.1, 1, 8).translate(0, 0.5, 0), std('#cfd3d6', { metalness: 0.6 }), pts.map((p) => [p.x, p.z, p.y]), ([x, z, h]) => { const y = yAt(x, z); tmp.position.set(x, y, z); tmp.scale.set(1, h + 0.2 - y, 1); }));
  });

  await step(0.78, 0.9, 'بناء مركز المبيعات والفلل');
  /* ---------- buildings: NHC sales center (bronze triangle facade), villas around the park ---------- */
  const gBuild = group('buildings');
  const sc = orientedRect(park.salesCenter.outline.flatMap(([a, b, c, d]) => [[a, b], [c, d]]));

  const reflective = [];   // materials that mirror the sky (env map set with the sky below)
  const H = HEIGHTS.salesCenter;
  const box = new THREE.Group(); box.position.set(sc.x, 0, sc.z); box.rotation.y = -sc.a;
  // one picture per face, panel by panel, so the pale triangles can gather where they do on the real building
  const faceMat = (len, i) => {
    const f = facadeTextures(len, H, 11 + i * 7, i);
    const m = new THREE.MeshStandardMaterial({ map: f.map, emissiveMap: f.glow, normalMap: f.normal, normalScale: new THREE.Vector2(0.9, 0.9), emissive: '#ffb96b', roughness: 0.5, metalness: 0.35 });
    reflective.push(m);
    [m.map, m.emissiveMap, m.normalMap].forEach((t) => { t.anisotropy = renderer.capabilities.getMaxAnisotropy(); t.needsUpdate = true; });
    return glow(m, 0.35);
  };
  // which face looks at the park (the entrance with the glass portal faces the event lawn)
  const toPark = new THREE.Vector2(30 - sc.x, -60 - sc.z).normalize();
  const faces = [[0, -sc.l / 2, sc.w, 0], [0, sc.l / 2, sc.w, Math.PI], [-sc.w / 2, 0, sc.l, Math.PI / 2], [sc.w / 2, 0, sc.l, -Math.PI / 2]];
  const ca = Math.cos(sc.a), sa = Math.sin(sc.a);
  const best = faces.map(([fx, fz], i) => { const n = new THREE.Vector2(fx, fz).normalize(); const wn = new THREE.Vector2(ca * n.x - sa * n.y, sa * n.x + ca * n.y); return [wn.dot(toPark), i]; }).sort((a, b) => b[0] - a[0])[0][1];
  faces.forEach(([fx, fz, len, rot], i) => {
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(len, H).translate(0, H / 2, 0), faceMat(len, i === best ? 0 : i + 1));
    panel.position.set(fx, 0, fz); panel.rotation.y = rot + Math.PI; panel.castShadow = true; panel.receiveShadow = true;
    box.add(panel);
    if (i === best) {
      // the entrance (photo 5): a deep frame of warm wood-coloured cladding round a two-storey glass wall, a floor slab
      // with a glass balustrade across it, doors below; the green NHC logo high on the copper to one side
      const portalW = Math.min(18, len * 0.42), portalH = 8.6, depth = 1.6;
      const o = new THREE.Group(); o.position.set(fx, 0, fz); o.rotation.y = rot + Math.PI; box.add(o);   // local +z looks out of the building
      const wood = std('#2b5c48', { roughness: 0.5, metalness: 0.25 }), slab = std('#e2d6c4', { roughness: 0.8 });
      const part = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; o.add(m); return m; };
      for (const sx of [-1, 1]) part(new THREE.BoxGeometry(0.9, portalH + 1, depth).translate(sx * (portalW / 2 + 0.45), (portalH + 1) / 2, depth / 2 - 0.2), wood);
      part(new THREE.BoxGeometry(portalW + 1.8, 1.0, depth).translate(0, portalH + 0.5, depth / 2 - 0.2), wood);
      part(new THREE.BoxGeometry(portalW, 0.12, depth).translate(0, portalH - 0.06, depth / 2 - 0.2), std('#8a542f', { roughness: 0.6 }));   // soffit
      const cw = curtainWall(portalW, portalH);
      const glassM = glow(new THREE.MeshStandardMaterial({ map: cw.map, emissiveMap: cw.glow, emissive: '#ffd9a8', roughness: 0.08, metalness: 0.55 }), 0.9);
      reflective.push(glassM);
      part(new THREE.PlaneGeometry(portalW, portalH).translate(0, portalH / 2, 0.06), glassM).castShadow = false;   // over the copper: the frame stands out 1.4 m round it
      part(new THREE.BoxGeometry(portalW, 0.38, 1.3).translate(0, 4.15, 0.45), slab);                                   // the first-floor slab
      const rail = new THREE.Mesh(new THREE.PlaneGeometry(portalW - 0.2, 1.0).translate(0, 4.53 + 0.5, 1.08), new THREE.MeshStandardMaterial({ color: '#cfe3ea', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide }));
      o.add(rail);
      part(new THREE.BoxGeometry(portalW - 0.2, 0.05, 0.06).translate(0, 5.53, 1.08), std('#d9dde0', { metalness: 0.7, roughness: 0.3 }));
      // a low planter of shrubs in front, as in the photo
      part(new THREE.BoxGeometry(portalW * 0.5, 0.45, 1.2).translate(0, 0.22, depth + 3.2), std('#d8cbb6', { roughness: 0.9 }));
      // the logo on the copper, upper corner of this face
      const logoTex = new THREE.TextureLoader().load('assets/Logo/NHC.png'); logoTex.colorSpace = THREE.SRGBColorSpace; logoTex.anisotropy = 8;
      const logo = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 3.2), glow(new THREE.MeshStandardMaterial({ map: logoTex, transparent: true, alphaTest: 0.25, roughness: 0.6, emissive: '#2fa86a', emissiveMap: logoTex }), 0.9));
      logo.position.set(len / 2 - 5.2, H - 2.6, 0.06); o.add(logo);
      box.userData.entrance = new THREE.Vector3(fx * 1.4, 0, fz * 1.4);
    }
  });
  // the roof, as on a real commercial building: deck 0.9 m below the parapet, light-grey waterproofing membrane with
  // seams, a parapet with a bronze coping, AC units with fans, a stair / lift penthouse, skylights and ducts
  const deckY = H - 0.9, rw = sc.w - 0.6, rl = sc.l - 0.6;
  const bodyFill = new THREE.Mesh(new THREE.BoxGeometry(sc.w - 0.3, deckY - 0.3, sc.l - 0.3).translate(0, (deckY - 0.3) / 2, 0), std('#2a2420'));   // stops under the deck (no shared face)
  box.add(bodyFill);
  const membrane = roofTexture(); membrane.repeat.set(rw / 8, rl / 8);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(rw, 0.2, rl).translate(0, deckY - 0.1, 0), std('#ffffff', { map: membrane, roughness: 0.85 }));
  deck.receiveShadow = true; box.add(deck);
  const roofParts = { parapet: [], coping: [], unit: [], fan: [], glass: [], duct: [], pent: [] };
  const rb = (k, w, h, d, x, y, z) => roofParts[k].push(new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z));
  // parapet (inner face) and coping all round
  [[-1, 0], [1, 0]].forEach(([sx]) => { rb('parapet', 0.3, H - deckY, sc.l - 0.1, sx * (sc.w / 2 - 0.2), deckY, 0); rb('coping', 0.5, 0.12, sc.l + 0.2, sx * (sc.w / 2 - 0.1), H, 0); });
  [[0, -1], [0, 1]].forEach(([, sz]) => { rb('parapet', sc.w - 0.1, H - deckY, 0.3, 0, deckY, sz * (sc.l / 2 - 0.2)); rb('coping', sc.w + 0.2, 0.12, 0.5, 0, H, sz * (sc.l / 2 - 0.1)); });
  // stair and lift penthouse toward one end
  const px = -sc.w / 2 + 6, pz = -sc.l / 2 + 7;
  rb('pent', 6.5, 3.4, 5.5, px, deckY, pz); rb('coping', 6.8, 0.15, 5.8, px, deckY + 3.4, pz);
  rb('duct', 1.0, 2.1, 0.08, px + 3.26, deckY, pz + 1.2);   // door
  // AC units in two rows (condensers with two fans on top), each on a curb
  const nx = Math.max(2, Math.floor((sc.w - 16) / 6)), cols = 2;
  for (let i = 0; i < nx; i++) for (let j = 0; j < cols; j++) {
    const ux = -sc.w / 2 + 14 + i * 6, uz = (j ? 1 : -1) * sc.l * 0.18;
    if (ux > sc.w / 2 - 4) continue;
    rb('duct', 3.2, 0.25, 2.2, ux, deckY, uz);
    rb('unit', 3.0, 1.5, 2.0, ux, deckY + 0.25, uz);
    [-0.7, 0.7].forEach((o) => roofParts.fan.push(new THREE.CylinderGeometry(0.55, 0.55, 0.06, 20).translate(ux + o, deckY + 1.78, uz)));
    rb('duct', 0.5, 0.5, Math.abs(uz) - 1.2, ux, deckY + 0.4, uz / 2);   // duct from the unit to the centre spine
  }
  rb('duct', sc.w - 24, 0.6, 0.7, 4, deckY + 0.3, 0);                    // main duct spine
  // skylights over the hall: glass strips on low curbs
  [-1, 1].forEach((s) => { rb('duct', 8.4, 0.35, 2.4, sc.w * 0.18, deckY, s * sc.l * 0.36); rb('glass', 8, 0.25, 2, sc.w * 0.18, deckY + 0.35, s * sc.l * 0.36); });
  const roofMats = {
    parapet: std('#bfb8ab', { roughness: 0.9 }), coping: std('#5b4636', { metalness: 0.5, roughness: 0.45 }), unit: std('#d9dbd8', { metalness: 0.35, roughness: 0.5 }),
    fan: std('#2a2c2e', { metalness: 0.4, roughness: 0.5 }), glass: std('#5f7684', { metalness: 0.6, roughness: 0.1 }), duct: std('#a9adad', { metalness: 0.55, roughness: 0.4 }),
    pent: std('#cbc3b5', { roughness: 0.9 }),
  };
  reflective.push(roofMats.glass, roofMats.unit, roofMats.duct);
  for (const [k, list] of Object.entries(roofParts)) {
    if (!list.length) continue;
    const m = new THREE.Mesh(mergeGeometries(list), roofMats[k]); m.castShadow = k !== 'fan' && k !== 'glass'; m.receiveShadow = true; box.add(m);
  }
  if (LM) box.add(new THREE.Mesh(new THREE.BoxGeometry(sc.w + 0.4, PV.low, sc.l + 0.4).translate(0, -PV.low / 2 - 0.035, 0), std('#9a8f80')));   // top under the paving, never level with it   // plinth down to the low ground
  gBuild.add(box);
  // villas (assets/js/buildings.js): modern Najdi townhouses on the drawn footprints, plot walls and gates
  const villas = buildVillas(THREE, { park, rnd, mergeGeometries, glow, orientedRect, lowY: LOWY, aniso: renderer.capabilities.getMaxAnisotropy() });
  gBuild.add(villas.group);

  /* ---------- the mosque (image 2): Najdi mud style, on the footprint drawn in the PDF ---------- */
  if (park.mosque?.length > 3) {
    const mq = park.mosque, HM = HEIGHTS.mosque, najdi = najdiTextures();
    [najdi.wall, najdi.glow].forEach((t) => { t.repeat.set(1 / 4, -1 / HM); t.offset.set(0, 1 / HM); });
    const wallMat = glow(new THREE.MeshStandardMaterial({ map: najdi.wall, emissiveMap: najdi.glow, emissive: '#ffcf8f', roughness: 0.95 }), 1.0);
    const mud = std('#c89c64', { roughness: 0.95 });
    const hall = new THREE.Mesh(extrudeGeo(mq, LOWY - 0.05, HM - LOWY + 0.05), [std('#d4c09c', { roughness: 0.95 }), wallMat]);   // a pale roof, as on the satellite
    hall.castShadow = hall.receiveShadow = true; gBuild.add(hall);
    // on the roof, as the satellite shows it: long white skylights in a row of four, and two raised parts of the building
    {
      const white = std('#efece2', { roughness: 0.6 }), raised = std('#c3a67c', { roughness: 0.95 }), frame = std('#a98c63', { roughness: 0.9 });
      const bar = (a, b, w, h, y, mat) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = new THREE.Mesh(new THREE.BoxGeometry(L, h, w), mat); m.position.set((a[0] + b[0]) / 2, HM + y + h / 2, (a[1] + b[1]) / 2); m.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); m.castShadow = m.receiveShadow = true; gBuild.add(m); };
      for (const [a, b, w] of [[[-93.5, 79.3], [-80, 75.3], 2.1], [[-91, 82.9], [-83.1, 80.5], 2.1], [[-88.8, 92.7], [-73.1, 87], 2.8], [[-86.5, 98.5], [-70.8, 93.1], 2.4]]) {
        bar(a, b, w + 0.5, 0.35, 0, frame); bar(a, b, w, 0.7, 0.05, white);
        const n = Math.floor(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.9);
        for (let k = 1; k < n; k++) { const t = k / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, l = Math.hypot(b[0] - a[0], b[1] - a[1]); bar([x - (b[0] - a[0]) / l * 0.12, z - (b[1] - a[1]) / l * 0.12], [x + (b[0] - a[0]) / l * 0.12, z + (b[1] - a[1]) / l * 0.12], w + 0.1, 0.1, 0.75, frame); }
      }
      bar([-84.5, 106.5], [-74, 102.6], 6.5, 1.5, 0, raised); bar([-101.5, 88.5], [-96.5, 100.5], 5, 1.0, 0, raised);
    }
    // triangular Najdi crenellations along every edge of the roof line
    const merlons = [];
    mq.forEach(([ax, az], i) => {
      const [bx, bz] = mq[(i + 1) % mq.length], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.floor(L / 0.9));
      for (let k = 0; k < n; k++) merlons.push([ax + (bx - ax) * (k + 0.5) / n, az + (bz - az) * (k + 0.5) / n, Math.atan2(bz - az, bx - ax)]);
    });
    gBuild.add(instances(new THREE.ConeGeometry(0.42, 0.75, 4).rotateY(Math.PI / 4).scale(1, 1, 0.35).translate(0, HM + 0.37, 0), mud, merlons, ([x, z, a]) => { tmp.position.set(x, 0, z); tmp.rotation.set(0, -a, 0); }));
    // minaret: square, tapering, at the corner of the plan nearest the road (south-east), lattice in its upper part
    const cx = mq.reduce((t, p) => t + p[0], 0) / mq.length, cz = mq.reduce((t, p) => t + p[1], 0) / mq.length;
    const corner = mq.reduce((b, p) => (p[0] + p[1] > b[0] + b[1] ? p : b), mq[0]);
    const k = 3.2 / Math.hypot(cx - corner[0], cz - corner[1]);
    const mx = corner[0] + (cx - corner[0]) * k, mz = corner[1] + (cz - corner[1]) * k;
    const MH = HEIGHTS.minaret;
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 2.25, MH, 4, 1).rotateY(Math.PI / 4).translate(0, MH / 2, 0),
      glow(new THREE.MeshStandardMaterial({ map: najdi.minaret, emissiveMap: najdi.minaretGlow, emissive: '#ffd59a', roughness: 0.95 }), 1.2));
    const cap = new THREE.Mesh(mergeGeometries([new THREE.BoxGeometry(3.4, 0.5, 3.4).translate(0, MH + 0.25, 0), ...[-1, 1].flatMap((a) => [-1, 0, 1].map((b) => new THREE.ConeGeometry(0.35, 0.7, 4).rotateY(Math.PI / 4).translate(a * 1.5, MH + 0.85, b * 1.2))), ...[-1, 1].flatMap((b) => [0].map(() => new THREE.ConeGeometry(0.35, 0.7, 4).rotateY(Math.PI / 4).translate(0, MH + 0.85, b * 1.5)))]), mud);
    [tower, cap].forEach((m) => { m.position.set(mx, yAt(mx, mz), mz); m.rotation.y = -Math.atan2(mq[1][1] - mq[0][1], mq[1][0] - mq[0][0]); m.castShadow = true; gBuild.add(m); });
  }

  await step(0.9, 0.94, 'إضافة الزوار');
  /* ---------- people for scale (1.75 m), beside some benches: thobes, abayas, children (people.js) ---------- */
  const gPeople = group('people');
  const spots = park.seats.filter((s, i) => s.len < 2.6 && i % 3 === 0).map((s) => { const [x, z] = s.poly[0]; return [x + 0.7, z + 0.7, ['thobe', 'abaya', 'thobe', 'kid', 'abaya'][Math.floor(rnd() * 5)], rnd() * 6.28]; });
  gPeople.add(makePeople(THREE, { mergeGeometries, rnd, tmp, ground: yAt, lite: coarse }, spots));

  /* ---------- measuring geometry ---------- */
  const gMeasure = group('measure');
  const markGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.12, 16).translate(0, 0.06, 0);
  const markMat = new THREE.MeshBasicMaterial({ color: '#e4572e', depthTest: false });
  const lineMat = new THREE.LineBasicMaterial({ color: '#e4572e', depthTest: false });
  const measure = {
    mark(p) { const m = new THREE.Mesh(markGeo, markMat); m.position.copy(p).setY(0); m.renderOrder = 10; gMeasure.add(m); api.dirty(); },
    line(a, b) { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([a.clone().setY(0.2), b.clone().setY(0.2)]), lineMat); l.renderOrder = 10; gMeasure.add(l); api.dirty(); },
    clear() { [...gMeasure.children].forEach((c) => gMeasure.remove(c)); api.dirty(); },
  };

  /* ---------- controls ---------- */
  const controls = new OrbitControls(camera, canvas);
  // smooth, map-like: damped, gentle rotate, zoom toward the pointer, never under the ground
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.1, rotateSpeed: coarse ? 0.55 : 0.6, zoomSpeed: coarse ? 1.0 : 1.4, panSpeed: 1.0, maxPolarAngle: Math.PI * 0.48, minDistance: 1.5, maxDistance: 700, screenSpacePanning: false, zoomToCursor: true });
  controls.addEventListener('change', () => api.dirty());

  await step(0.94, 1, 'ضبط السماء والإضاءة');
  /* ---------- sun (real solar position at 24.9° N) and night ---------- */
  const LAT = 24.95 * Math.PI / 180;
  let night = false, sunDir = new THREE.Vector3(0.3, 0.8, 0.4);
  const MOON = new THREE.Vector3(0.25, 0.94, 0.22).normalize();
  function setSun(hour, month) {
    const day = [17, 47, 75, 105, 135, 162, 198, 228, 258, 288, 318, 344][month];
    const decl = 23.44 * Math.PI / 180 * Math.sin(2 * Math.PI * (284 + day) / 365);
    const Hh = (hour - 12) * 15 * Math.PI / 180;
    const el = Math.asin(Math.sin(LAT) * Math.sin(decl) + Math.cos(LAT) * Math.cos(decl) * Math.cos(Hh));
    let az = Math.acos(THREE.MathUtils.clamp((Math.sin(decl) - Math.sin(el) * Math.sin(LAT)) / (Math.cos(el) * Math.cos(LAT)), -1, 1));
    if (Hh > 0) az = 2 * Math.PI - az;
    sunDir = new THREE.Vector3(Math.sin(az) * Math.cos(Math.max(el, 0.05)), Math.sin(Math.max(el, 0.05)), -Math.cos(az) * Math.cos(Math.max(el, 0.05)));
    setNight(el < 0.02 || hour < 6 || hour > 18.2, el);
    return { elevation: el * 180 / Math.PI, azimuth: az * 180 / Math.PI };
  }
  // sky: a dome (equirectangular) with a blue gradient and fair-weather clouds, as in the photos; fog = horizon haze
  const skyDome = (top, mid, horizon, ground, clouds) => {
    const W = coarse ? 1024 : 1536, H = W / 2, c = document.createElement('canvas'); c.width = W; c.height = H;
    const wraps = (cx, r) => [0, ...(cx - r < 0 ? [W] : []), ...(cx + r > W ? [-W] : [])];   // copies only where a shape crosses the seam
    const x = c.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, top); gr.addColorStop(0.42, mid); gr.addColorStop(0.497, horizon); gr.addColorStop(0.52, horizon); gr.addColorStop(0.6, ground); gr.addColorStop(1, ground);
    x.fillStyle = gr; x.fillRect(0, 0, W, H);
    const r = mulberry(31);
    if (clouds === 'stars') {
      for (let i = 0; i < 900; i++) { const v = Math.pow(r(), 1.6) * 0.46; x.fillStyle = `rgba(255,255,255,${0.25 + r() * 0.6})`; x.fillRect(r() * W, v * H, r() < 0.1 ? 2 : 1, r() < 0.1 ? 2 : 1); }
    } else if (clouds) {
      const [lit, shade] = clouds;
      const puff = (cx, cy, rx, ry, a) => { for (const dx of wraps(cx, rx)) { const g = x.createRadialGradient(cx + dx, cy, 0, cx + dx, cy, rx); g.addColorStop(0, `rgba(${lit},${a})`); g.addColorStop(0.55, `rgba(${lit},${a * 0.7})`); g.addColorStop(1, `rgba(${lit},0)`); x.save(); x.translate(cx + dx, cy); x.scale(1, ry / rx); x.translate(-(cx + dx), -cy); x.fillStyle = g; x.beginPath(); x.arc(cx + dx, cy, rx, 0, 7); x.fill(); x.restore(); } };
      // high wisps (cirrus)
      for (let i = 0; i < 26; i++) { const cx = r() * W, cy = H * (0.08 + r() * 0.22), rx = W * (0.03 + r() * 0.06); for (let k = 0; k < 7; k++) puff(cx + k * rx * 0.5, cy + (r() - 0.5) * rx * 0.08, rx * (0.6 + r() * 0.5), rx * 0.07, 0.1 + r() * 0.08); }
      // cumulus: a grey-shaded underside first, then bright puffs on top (lit from above), flatter towards the horizon
      const ball = (cx, cy, rad, rgb, a) => { for (const dx of wraps(cx, rad)) { const g = x.createRadialGradient(cx + dx, cy, 0, cx + dx, cy, rad); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(0.7, `rgba(${rgb},${a * 0.92})`); g.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = g; x.beginPath(); x.arc(cx + dx, cy, rad, 0, 7); x.fill(); } };
      for (let i = 0; i < 30; i++) {
        const cy = H * (0.33 + Math.pow(r(), 0.8) * 0.15), dist = (cy / H - 0.33) / 0.15, cx = r() * W, size = W * (0.016 - dist * 0.009) * (0.7 + r() * 0.9);
        const flat = 0.55 - dist * 0.25, balls = [];
        for (let k = 0; k < 18; k++) { const ox = (r() - 0.5) * size * 4, edge = 1 - Math.min(1, Math.abs(ox) / (size * 2.2)); balls.push([cx + ox, cy - r() * size * 1.3 * edge * flat * 2, size * (0.45 + r() * 0.45) * (0.5 + edge * 0.6)]); }
        x.save(); x.translate(cx, cy); x.scale(1, 0.75 + flat * 0.3); x.translate(-cx, -cy);
        balls.forEach(([bx, by, br]) => ball(bx, by + br * 0.35, br, shade, 0.9));
        balls.forEach(([bx, by, br]) => ball(bx, by - br * 0.12, br * 0.92, lit, 0.95));
        x.restore();
      }
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.mapping = THREE.EquirectangularReflectionMapping; return t;
  };
  // skies are painted on first use (only the daytime one at start)
  const SKY = { day: ['#2a62b4', '#6a9fd8', '#d3e2ec', '#cdbb98', ['255,255,255', '178,186,200']], dusk: ['#3e5f93', '#c99a7c', '#f0cfa8', '#9c8466', ['255,226,200', '120,100,110']], night: ['#03070f', '#0a1222', '#1b2740', '#141820', 'stars'] };
  const skyCache = {}, envCache = {};
  const skyOf = (k) => (skyCache[k] ??= skyDome(...SKY[k]));
  const envOf = (k) => (envCache[k] ??= pmrem.fromEquirectangular(skyOf(k)).texture);
  const sky = {
    dayFog: new THREE.Color('#dfe8ee'), duskFog: new THREE.Color('#f0cfa8'), nightFog: new THREE.Color('#1b2740'),
  };
  // reflections: glass, metal and the bronze facade mirror the sky dome (pre-filtered for roughness)
  const pmrem = new THREE.PMREMGenerator(renderer);
  reflective.push(...villas.reflective);
  reflective.push(carMats.paint, carMats.glass, carMats.rim);
  let lastEl = 0.6;
  function setNight(on, el = 0.6) {
    night = on; lastEl = el;
    const low = THREE.MathUtils.clamp(el / 0.35, 0, 1);
    const sk = on ? 'night' : (low < 0.5 ? 'dusk' : 'day');
    scene.background = skyOf(sk);
    const e = envOf(sk);
    reflective.forEach((m) => { if (!m.envMap) m.needsUpdate = true; m.envMap = e; m.envMapIntensity = on ? 0.5 : 1; });   // swapping skies needs no new shader
    scene.fog.color.copy(on ? sky.nightFog : sky.duskFog.clone().lerp(sky.dayFog, low));
    renderer.toneMappingExposure = on ? 1.6 : 1.05;
    // daylight as in the photos: strong desert sun, crisp shadows, blue-ish sky fill and warm bounce from the ground
    hemi.color.set(on ? '#93a3cf' : '#dfeaff'); hemi.groundColor.set(on ? '#4d4232' : '#c2ab84');
    hemi.intensity = on ? 1.5 : 0.7 + 0.25 * low;   // generous sky light: no place in the park left murky
    sun.color.set(on ? '#9fb4e0' : '#ffc68f').lerp(new THREE.Color(on ? '#9fb4e0' : '#fff3e0'), low);
    sun.intensity = on ? 0.35 : 0.7 + 2.8 * low;
    // the shadow stays on at night too: switching it off changes every shader, and rebuilding them freezes the page
    sunMoved = true;
    nightMats.forEach(([m, k]) => { m.emissiveIntensity = on ? k : 0; });
    gPools.visible = on;
    courtLight.setNight(on);
    placeSun(); api.dirty();
  }
  let shadowSpan = 0, shadowAt = null, sunMoved = true;
  function placeSun() {
    const t = controls.target, dist = camera.position.distanceTo(t);
    const span = THREE.MathUtils.clamp(dist * 0.9, 30, 260);
    // the shadow camera moves in steps (not with every pixel of camera motion): the shadow map is redrawn only when
    // it actually moves, and texels stay put (no shimmering)
    const step = Math.max(2, shadowSpan * 0.12 || span * 0.12);
    const snap = new THREE.Vector3(Math.round(t.x / step) * step, 0, Math.round(t.z / step) * step);
    let moved = sunMoved;
    if (Math.abs(span - shadowSpan) > span * 0.15 || !shadowAt) {
      Object.assign(sun.shadow.camera, { left: -span, right: span, top: span, bottom: -span, near: 1, far: 1100 });
      sun.shadow.camera.updateProjectionMatrix(); shadowSpan = span;
      sun.shadow.bias = -0.0002 - span * 0.000002; moved = true;
    }
    if (!shadowAt || shadowAt.distanceToSquared(snap) > 0.01) { shadowAt = snap; moved = true; }
    sun.target.position.copy(shadowAt); sun.position.copy(shadowAt).addScaledVector(night ? MOON : sunDir, 500);   // moon high up: short, soft shadows
    if (moved) renderer.shadowMap.needsUpdate = true;
    sunMoved = false;
  }

  /* ---------- view offset, tween, loop ---------- */
  let offset = { x: 0, y: 0 }, needs = true;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.setViewOffset(w, h, -offset.x, offset.y, w, h); camera.updateProjectionMatrix(); needs = true;
  }
  // a resized canvas is cleared: draw it again in the same task, so a blank (white) frame never shows
  new ResizeObserver(() => { resize(); renderer.render(scene, camera); }).observe(canvas);
  const tween = { t: 1 };
  let flightCount = 0;
  function flyTo(target, position, ms = 1600) {
    // the flight is an orbit about a moving target: it glides to the new place while the camera swings round, rises a
    // little over long distances and settles, so one place leads into the next (no straight cut through trees)
    if (![target.x, target.y, target.z, position.x, position.y, position.z].every(Number.isFinite)) return;   // never fly to nowhere
    flightCount++;
    if (!Number.isFinite(camera.position.x)) camera.position.set(target.x + 30, target.y + 30, target.z + 30);
    const t0 = controls.target.clone(), t1 = target.clone(), o0 = camera.position.clone().sub(t0), o1 = position.clone().sub(t1);
    const sph = (o) => { const r = Math.max(0.5, o.length()); return [r, Math.atan2(o.x, o.z), Math.asin(THREE.MathUtils.clamp(o.y / r, -1, 1))]; };
    const [r0, a0, e0] = sph(o0), [r1, a1, e1] = sph(o1), travel = t0.distanceTo(t1);
    Object.assign(tween, { t: 0, ms, start: performance.now(), t0, t1, r0, r1, a0, da: Math.atan2(Math.sin(a1 - a0), Math.cos(a1 - a0)), e0, e1,
      lift: Math.min(travel * 0.1, 24), tilt: 0.08 * Math.min(1, travel / 140) });   // a slight rise only: no hop up and down
    needs = true;
  }
  const hooks = [], pre = [];
  let lastT = null;
  // animation: tickers run every frame while motion is on (people, flags, fires…); otherwise render on demand
  const tickers = [];
  let motion = !matchMedia("(prefers-reduced-motion: reduce)").matches, lastNow = 0, tick = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, lastNow ? (now - lastNow) / 1000 : 0); lastNow = now;
    if (motion && tickers.length) {
      time.value += dt;
      for (const f of tickers) f(dt, time.value);
      needs = true;
    }
    for (const f of pre) f(dt, now);   // camera moves for this frame (the tour's drone), before it is drawn
    if (tween.t < 1) {
      tween.t = Math.min(1, (now - tween.start) / tween.ms);
      const u = tween.t, k = u * u * u * (u * (u * 6 - 15) + 10), hop = Math.sin(Math.PI * k);   // smootherstep: no jolt at either end
      controls.target.lerpVectors(tween.t0, tween.t1, k);
      const r = Math.exp(Math.log(tween.r0) + (Math.log(tween.r1) - Math.log(tween.r0)) * k) + hop * tween.lift;
      const az = tween.a0 + tween.da * k, el = Math.min(1.5, tween.e0 + (tween.e1 - tween.e0) * k + hop * tween.tilt);
      camera.position.set(controls.target.x + r * Math.cos(el) * Math.sin(az), controls.target.y + r * Math.sin(el), controls.target.z + r * Math.cos(el) * Math.cos(az));
      needs = true;
    }
    if (controls.update()) needs = true;
    if (!needs) return;
    needs = false;
    const dist = camera.position.distanceTo(controls.target);
    camera.near = THREE.MathUtils.clamp(dist * 0.008, 0.12, 1.5);   // people a few metres from the drone are never clipped away (client, 2026-11-29) camera.far = Math.max(1600, dist * 6); camera.updateProjectionMatrix();
    scene.fog.near = Math.max(night ? 90 : 300, dist * (night ? 1.6 : 2.2)); scene.fog.far = scene.fog.near * (night ? 3.5 : 4);
    if (!lastT || lastT.distanceTo(controls.target) > 0.5 || tween.t < 1) { placeSun(); lastT = controls.target.clone(); }
    if (pendingDpr) { dpr = pendingDpr; pendingDpr = 0; renderer.setPixelRatio(dpr); resize(); }   // before drawing, never after
    const r0 = performance.now();
    renderer.render(scene, camera);
    adaptRes(now, performance.now() - r0);
    hooks.forEach((f) => f());
  }
  requestAnimationFrame(loop);
  // keep it fluid: when frames get slow, render fewer pixels; when there is headroom, sharpen again
  let fAvg = 16.7, lastAdapt = 0, lastFrame = 0, lastDrop = -1e9, pendingDpr = 0, raisedAt = -1e9, settled = false;
  const born = performance.now();
  function adaptRes(now, cpu) {
    const gap = lastFrame ? now - lastFrame : 16.7; lastFrame = now;
    if (gap > 100 || now - born < 5000) return;              // idle pauses and the loading burst don't count
    fAvg = fAvg * 0.92 + Math.max(gap, cpu) * 0.08;
    if (now - lastAdapt < 1500) return;
    let next = dpr;
    if (fAvg > 30 && dpr > DPR_MIN) {
      next = Math.max(DPR_MIN, dpr - 0.25); lastDrop = now;
      if (now - raisedAt < 20000) settled = true;           // sharpening made it slow again: stay at this level for good
    } else if (!settled && fAvg < 18.5 && dpr < DPR_MAX && now - lastDrop > 15000) { next = Math.min(DPR_MAX, dpr + 0.25); raisedAt = now; }
    if (next !== dpr) { pendingDpr = next; lastAdapt = now; fAvg = 16.7; }
  }

  // build the other look (night, or day) ahead of time — shaders, sky, reflections, night-only meshes — so the first
  // switch is instant. Everything happens in one task and ends on the current look: nothing flashes on screen.
  function warmUp() {
    const was = night, el = lastEl;
    for (const [on, at] of [[!was, was ? 0.6 : -0.2], [was, el]]) {
      setNight(on, at);
      renderer.compile(scene, camera);
      renderer.shadowMap.needsUpdate = true;
      renderer.render(scene, camera);
    }
  }
  // a still of the current picture, for cross-fading into the new one
  function snapshot(into) {
    renderer.render(scene, camera);   // same task as the copy: the drawing buffer is still there
    into.width = canvas.width; into.height = canvas.height;
    into.getContext('2d').drawImage(canvas, 0, 0);
  }

  // a still of the current view at print size: render big, copy, and put the screen back in the same task (no flash)
  function photo(long = 3840) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const k = Math.min(long, renderer.capabilities.maxTextureSize) / Math.max(w, h);
    const W = Math.round(w * k), H = Math.round(h * k);
    renderer.setPixelRatio(1); renderer.setSize(W, H, false);
    camera.setViewOffset(W, H, -offset.x * k, offset.y * k, W, H); camera.updateProjectionMatrix();
    renderer.shadowMap.needsUpdate = true; renderer.render(scene, camera);
    const out = document.createElement('canvas'); out.width = W; out.height = H;
    out.getContext('2d').drawImage(canvas, 0, 0);
    renderer.setPixelRatio(dpr); resize(); renderer.render(scene, camera);
    return out;
  }

  const api = {
    coarse, carMaterials: carMats, photo, warmUp, snapshot, renderNow() { renderer.shadowMap.needsUpdate = true; renderer.render(scene, camera); },
    THREE, scene, camera, renderer, controls, layers, measure, salesCenter: sc, park, time, amphi, yAt, lowY: LOWY,
    addTicker(f) { tickers.push(f); return () => tickers.splice(tickers.indexOf(f), 1); },
    tickAll(dt) { time.value += dt; for (const f of tickers) f(dt, time.value); needs = true; },   // for testing: run the animation without frames
    setMotion(on) { motion = on; needs = true; }, motionOn: () => motion,
    // building kit for extra layers (the event): same materials, night switching and instancing as the park
    kit: { group, std, glow, instances, segBoxes, rnd, mergeGeometries, poolTex, tmp, refreshNight: () => setNight(night, lastEl) },
    dirty() { needs = true; renderer.shadowMap.needsUpdate = true; },
    setOffset(x, y) { offset = { x, y }; resize(); },
    flyTo, beforeFrame: (f) => pre.push(f), flights: () => flightCount, stopFly() { tween.t = 1; }, flying: () => tween.t < 1, setSun, setNight, isNight: () => night, onFrame: (f) => hooks.push(f),
    show(name, on) { if (layers[name]) { layers[name].visible = name === 'pools' ? on && night : on; api.dirty(); } },
    groundAt(cx, cy) {
      const r = canvas.getBoundingClientRect();
      const ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), camera);
      const p = new THREE.Vector3(); return ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), p) ? p : null;
    },
    project(v) { const p = v.clone().project(camera); return { x: (p.x + 1) / 2 * canvas.clientWidth, y: (1 - p.y) / 2 * canvas.clientHeight, behind: p.z > 1 }; },
  };
  resize();
  courtLight.patchTree(scene);   // everything near the fitness court takes its night light (only inside the light map)
  markBuilt();
  return api;
}

/* ---------- procedural textures (canvas) ---------- */
function facadeTextures(len, H, seed, face) {
  // NHC sales center (photos 5 and 6; green, client 2026-11-29): 1.15 m green metal panels, each folded into a shallow pyramid of four triangles that
  // take the light differently; some triangles pale cream, thick in a sweep across the upper facade, scattered elsewhere;
  // a few perforated ones glow warm at night
  const P = 1.15, cols = Math.max(1, Math.round(len / P)), rows = Math.max(1, Math.round(H / P)), s = 36;
  const W = cols * s, Hp = rows * s;
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = Hp; return [c, c.getContext('2d')]; };
  const [c, x] = mk(), [g, y] = mk(), [nc, nx] = mk();
  y.fillStyle = '#000'; y.fillRect(0, 0, W, Hp);
  const copper = ['#1d4a3a', '#245a47', '#2c6852', '#173f31', '#33735b', '#28604c', '#3a7c62'];   // the panels: NHC greens (no longer copper)
  const pale = ['#efe6da', '#e4d6c4', '#d9c6ad', '#f4ede3'];
  const r = mulberry(seed), t = 0.45, enc = (vx, vy) => { const l = Math.hypot(vx, vy, 1); return `rgb(${Math.round((vx / l * 0.5 + 0.5) * 255)},${Math.round((vy / l * 0.5 + 0.5) * 255)},${Math.round((1 / l * 0.5 + 0.5) * 255)})`; };
  const facets = [[[0, 0], [1, 0], 0, t], [[1, 0], [1, 1], t, 0], [[1, 1], [0, 1], 0, -t], [[0, 1], [0, 0], -t, 0]];
  // where the pale triangles gather: a sweep from the middle up to one corner (the entrance face most of all)
  const band = (u, v) => { const d = (u - 0.18 - (1 - v) * 0.55); return Math.exp(-(d * d) / 0.035) * (0.35 + 0.65 * (1 - v)); };
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const u = (i + 0.5) / cols, v = (j + 0.5) / rows, pPale = 0.05 + (face === 0 ? 0.6 : 0.35) * band(u, v);
    const perf = r() < 0.12;
    facets.forEach(([[a0, b0], [a1, b1], vx, vy], k) => {
      const isPale = r() < pPale;
      const base = isPale ? pale[Math.floor(r() * pale.length)] : copper[Math.floor(r() * copper.length)];
      const path = (ctx) => { ctx.beginPath(); ctx.moveTo((i + a0) * s, (j + b0) * s); ctx.lineTo((i + a1) * s, (j + b1) * s); ctx.lineTo((i + 0.5) * s, (j + 0.5) * s); ctx.closePath(); };
      path(x); x.fillStyle = base; x.fill();
      x.fillStyle = `rgba(${k < 2 ? '230,255,240' : '4,18,10'},${0.06 + r() * 0.06})`; x.fill();   // two facets catch the light
      path(nx); nx.fillStyle = enc(vx, vy); nx.fill();
      if (perf && !isPale) { path(y); y.fillStyle = `rgba(255,${170 + Math.floor(r() * 60)},120,${0.25 + r() * 0.3})`; y.fill(); }
    });
    x.strokeStyle = 'rgba(8,26,18,.8)'; x.lineWidth = 1.6; x.strokeRect(i * s, j * s, s, s);
    nx.strokeStyle = 'rgb(128,128,255)'; nx.lineWidth = 1.6; nx.strokeRect(i * s, j * s, s, s);
  }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const glowT = new THREE.CanvasTexture(g); glowT.colorSpace = THREE.SRGBColorSpace;
  const normal = new THREE.CanvasTexture(nc);
  return { map, glow: glowT, normal };
}
// the entrance's glass wall: aluminium mullions every 1.5 m, the floor line, dark glass mirroring the sky above and the
// lit lobby seen through it below (doors in the middle)
function curtainWall(w, h) {
  const s = 64, W = Math.round(w * s), Hp = Math.round(h * s);
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = Hp; return [c, c.getContext('2d')]; };
  const [c, x] = mk(), [g, y] = mk();
  const sky = x.createLinearGradient(0, 0, 0, Hp);
  sky.addColorStop(0, '#9fb8c8'); sky.addColorStop(0.45, '#5f7685'); sky.addColorStop(0.5, '#3c4a52'); sky.addColorStop(1, '#5e5a52');
  x.fillStyle = sky; x.fillRect(0, 0, W, Hp);
  // the lobby behind the lower glass: warm light, a reception desk, columns
  const lobby = x.createLinearGradient(0, Hp * 0.52, 0, Hp);
  lobby.addColorStop(0, 'rgba(232,210,178,.55)'); lobby.addColorStop(1, 'rgba(150,120,90,.7)');
  x.fillStyle = lobby; x.fillRect(0, Hp * 0.52, W, Hp * 0.48);
  x.fillStyle = 'rgba(70,50,35,.55)'; x.fillRect(W * 0.3, Hp * 0.82, W * 0.4, Hp * 0.08);
  for (let k = 1; k < 5; k++) { x.fillStyle = 'rgba(210,200,185,.45)'; x.fillRect(W * k / 5 - 6, Hp * 0.52, 12, Hp * 0.48); }
  y.fillStyle = '#000'; y.fillRect(0, 0, W, Hp);
  y.fillStyle = 'rgba(255,214,160,.85)'; y.fillRect(0, Hp * 0.52, W, Hp * 0.48);
  y.fillStyle = 'rgba(255,214,160,.45)'; y.fillRect(0, 0, W, Hp * 0.47);
  // sky reflections in the upper glass
  for (let k = 0; k < 7; k++) { x.fillStyle = `rgba(255,255,255,${0.05 + Math.random() * 0.08})`; x.beginPath(); const x0 = Math.random() * W; x.moveTo(x0, 0); x.lineTo(x0 + 80, 0); x.lineTo(x0 - 60, Hp * 0.47); x.lineTo(x0 - 140, Hp * 0.47); x.fill(); }
  // mullions, the floor line, the doors
  x.fillStyle = '#c9ced1';
  for (let u = 0; u <= W; u += s * 1.5) x.fillRect(u - 3, 0, 6, Hp);
  x.fillRect(0, Hp * 0.485, W, 10); x.fillRect(0, 0, W, 6); x.fillRect(0, Hp - 6, W, 6);
  x.fillRect(W / 2 - s * 1.6, Hp * 0.73, s * 3.2, 5); x.fillRect(W / 2 - 3, Hp * 0.73, 6, Hp * 0.27);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const glowT = new THREE.CanvasTexture(g); glowT.colorSpace = THREE.SRGBColorSpace;
  return { map, glow: glowT };
}
function najdiTextures() {
  // mud plaster, a band of triangular vents under the parapet, narrow windows (they glow at night)
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const r = mulberry(17);
  const plaster = (x, w, h, base) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { const v = 150 + Math.floor(r() * 60); x.fillStyle = `rgba(${v + 40},${v + 10},${v - 40},.18)`; x.fillRect(r() * w, r() * h, 3 + r() * 10, 2 + r() * 6); }
  };
  // wall: one bay = 4 m wide, full hall height (texture v runs 0 at the ground to 1 at the top)
  const [wc, w] = mk(256, 480), [gc, gl] = mk(256, 480);
  plaster(w, 256, 480, '#c99d65');
  gl.fillStyle = '#000'; gl.fillRect(0, 0, 256, 480);
  w.fillStyle = '#d4ab74'; w.fillRect(0, 0, 256, 46);                                    // top band
  for (let i = 0; i < 5; i++) {                                                          // triangular vents
    const cx = 26 + i * 51; w.fillStyle = '#3b2a1b'; w.beginPath(); w.moveTo(cx - 9, 72); w.lineTo(cx + 9, 72); w.lineTo(cx, 56); w.closePath(); w.fill();
    gl.fillStyle = 'rgba(255,200,130,.7)'; gl.beginPath(); gl.moveTo(cx - 9, 72); gl.lineTo(cx + 9, 72); gl.lineTo(cx, 56); gl.closePath(); gl.fill();
  }
  [[64, 230], [192, 230]].forEach(([cx, y]) => { w.fillStyle = '#4a3523'; w.fillRect(cx - 12, y, 24, 90); w.fillStyle = '#2a1e14'; w.fillRect(cx - 9, y + 4, 18, 82); gl.fillStyle = 'rgba(255,205,140,.9)'; gl.fillRect(cx - 9, y + 4, 18, 82); });
  // minaret (4 faces around u): slits low down, a lattice of small openings near the top (image 7)
  const [mc, m] = mk(256, 1024), [mgc, mg] = mk(256, 1024);
  plaster(m, 256, 1024, '#cba06a');
  mg.fillStyle = '#000'; mg.fillRect(0, 0, 256, 1024);
  for (let f = 0; f < 4; f++) {
    const x0 = f * 64;
    for (let y = 60; y < 300; y += 18) for (let x = x0 + 10; x < x0 + 56; x += 12) { m.fillStyle = '#3a2a1b'; m.fillRect(x, y, 6, 10); mg.fillStyle = 'rgba(255,210,150,.85)'; mg.fillRect(x, y, 6, 10); }
    for (let y = 420; y < 900; y += 140) { m.fillStyle = '#3a2a1b'; m.fillRect(x0 + 28, y, 8, 50); mg.fillStyle = 'rgba(255,210,150,.8)'; mg.fillRect(x0 + 28, y, 8, 50); }
  }
  const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  return { wall: tex(wc), glow: tex(gc), minaret: tex(mc), minaretGlow: tex(mgc) };
}

function stoneTexture() {
  // rough golden stone cladding of the seating walls
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N;
  const x = c.getContext('2d'), r = mulberry(3);
  x.fillStyle = '#b8955f'; x.fillRect(0, 0, N, N);
  for (let k = 0; k < 140; k++) {
    const cx = r() * N, cy = r() * N, s = 14 + r() * 26; x.beginPath();
    for (let a = 0; a < 6; a++) { const ang = a / 6 * Math.PI * 2 + r() * 0.5, d = s * (0.6 + r() * 0.4); x.lineTo(cx + Math.cos(ang) * d, cy + Math.sin(ang) * d * 0.6); }
    x.closePath(); const l = 150 + Math.floor(r() * 70); x.fillStyle = `rgb(${l + 40},${l + 10},${l - 40})`; x.fill(); x.strokeStyle = 'rgba(70,50,30,.45)'; x.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function rubberTexture(renderer) {
  // red EPDM rubber of the jogging track: fine granules, slightly worn
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N;
  const x = c.getContext('2d'), r = mulberry(17);
  x.fillStyle = '#8e3a2f'; x.fillRect(0, 0, N, N);
  for (let i = 0; i < 9000; i++) { const k = r(); x.fillStyle = k < 0.45 ? 'rgba(120,40,32,.7)' : k < 0.8 ? 'rgba(160,72,58,.6)' : k < 0.95 ? 'rgba(90,30,24,.7)' : 'rgba(200,120,100,.4)'; x.fillRect(r() * N, r() * N, 1 + r() * 1.6, 1 + r() * 1.6); }
  for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '170,90,75' : '80,28,22'},0.06)`; x.beginPath(); x.ellipse(r() * N, r() * N, 20 + r() * 50, 10 + r() * 25, r() * 3, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}

function roofTexture() {
  // light-grey roofing membrane: 2 m wide sheets with welded seams, faint water stains and dust
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N;
  const x = c.getContext('2d'), r = mulberry(23);
  x.fillStyle = '#d4d4cf'; x.fillRect(0, 0, N, N);
  for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '120,118,110'},0.12)`; x.fillRect(r() * N, r() * N, 2, 2); }
  for (let i = 0; i < 14; i++) { x.fillStyle = 'rgba(150,140,120,0.08)'; x.beginPath(); x.ellipse(r() * N, r() * N, 20 + r() * 40, 10 + r() * 25, r() * 3, 0, 7); x.fill(); }
  for (let k = 0; k < 4; k++) { x.fillStyle = 'rgba(110,110,104,0.45)'; x.fillRect(k * N / 4, 0, 2, N); x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(k * N / 4 + 2, 0, 1, N); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
}

function radialTexture() {
  const N = 128, c = document.createElement('canvas'); c.width = c.height = N;
  const x = c.getContext('2d'), gr = x.createRadialGradient(N / 2, N / 2, 0, N / 2, N / 2, N / 2);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = gr; x.fillRect(0, 0, N, N);
  return new THREE.CanvasTexture(c);
}

// rings of the amphitheatre from its drawn tier lines: centre by a least-squares circle fit, then five bands of
// ~1.6 m; in each band the angles that have tier lines become arcs (gaps up to 10° closed)
function buildAmphitheatre(ts) {
  if (ts.length < 20) return null;
  const P = ts.map(([a, b, c, d]) => [(a + c) / 2, (b + d) / 2]);
  let sxx = 0, sxz = 0, szz = 0, sx = 0, sz = 0, n = P.length, bx = 0, bz = 0, b1 = 0;
  for (const [x, z] of P) { const r2 = x * x + z * z; sxx += x * x; sxz += x * z; szz += z * z; sx += x; sz += z; bx += x * r2; bz += z * r2; b1 += r2; }
  // solve [2sxx 2sxz sx; 2sxz 2szz sz; 2sx 2sz n] [cx cz c] = [bx bz b1]
  const A = [[2 * sxx, 2 * sxz, sx], [2 * sxz, 2 * szz, sz], [2 * sx, 2 * sz, n]], B = [bx, bz, b1];
  const det = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  const D = det(A), col = (k) => A.map((row, i) => row.map((v, j) => (j === k ? B[i] : v)));
  const cx = det(col(0)) / D, cz = det(col(1)) / D;
  const EDGES = [13.4, 15.0, 16.6, 18.2, 19.8, 22.4], BINS = 120;
  const rings = [];
  for (let k = 0; k < EDGES.length - 1; k++) {
    const occ = new Uint8Array(BINS);
    for (const [a, b, c, d] of ts) {
      const r = Math.hypot((a + c) / 2 - cx, (b + d) / 2 - cz);
      if (r < EDGES[k] - 0.3 || r >= EDGES[k + 1] + 0.3) continue;
      const t1 = Math.atan2(b - cz, a - cx), t2 = Math.atan2(d - cz, c - cx);
      let i1 = Math.floor(((t1 + Math.PI) / (2 * Math.PI)) * BINS) % BINS, i2 = Math.floor(((t2 + Math.PI) / (2 * Math.PI)) * BINS) % BINS;
      if (Math.abs(i2 - i1) > BINS / 2) [i1, i2] = [i2, i1 + BINS];
      for (let i = Math.min(i1, i2); i <= Math.max(i1, i2); i++) occ[i % BINS] = 1;
    }
    for (let pass = 0; pass < 2; pass++) for (let i = 0; i < BINS; i++) if (!occ[i]) {   // close gaps of up to 3 bins (9°)
      let l = 1, r = 1; while (l < 4 && !occ[(i - l + BINS) % BINS]) l++; while (r < 4 && !occ[(i + r) % BINS]) r++;
      if (l + r - 1 <= 3 && l < 4 && r < 4) occ[i] = 2;
    }
    const arcs = []; let start = -1;
    const first = occ.indexOf(0);
    if (first < 0) arcs.push([-Math.PI, Math.PI]);
    else for (let s = 0; s <= BINS; s++) {
      const i = (first + s) % BINS, on = occ[i] && s < BINS;
      if (on && start < 0) start = first + s;
      if (!on && start >= 0) { if (first + s - start >= 3) arcs.push([(start / BINS) * 2 * Math.PI - Math.PI, ((first + s) / BINS) * 2 * Math.PI - Math.PI]); start = -1; }
    }
    rings.push({ r0: EDGES[k], r1: EDGES[k + 1], h: 0.45 * (k + 1), arcs });
  }
  const heightAt = (x, z) => {
    const r = Math.hypot(x - cx, z - cz); let a = Math.atan2(z - cz, x - cx);
    for (const ring of rings) if (r >= ring.r0 && r < ring.r1) for (const [a0, a1] of ring.arcs) { if ((a >= a0 && a <= a1) || (a + 2 * Math.PI >= a0 && a + 2 * Math.PI <= a1)) return ring.h; }
    return 0;
  };
  return { cx, cz, rings, heightAt };
}

export function orientedRect(pts) {
  let best = null;
  for (let k = 0; k < 900; k++) {
    const a = (k / 10) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
    let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    for (const [x, z] of pts) { const u = x * ca + z * sa, v = -x * sa + z * ca; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    const ar = (u1 - u0) * (v1 - v0);
    if (!best || ar < best.ar) { const cu = (u0 + u1) / 2, cv = (v0 + v1) / 2; best = { ar, w: u1 - u0, l: v1 - v0, a, x: cu * ca - cv * sa, z: cu * sa + cv * ca }; }
  }
  return best;
}
function mulberry(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
