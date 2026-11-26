// The neighbourhood around the park, so the model does not float in an empty beige plain: Al Fursan is villa
// districts on a street grid with the desert beyond (site photos 1, 3, 4). Outside the drawn region only, as
// lightweight context: streets with sidewalks and street lights, villa rows (same palette as buildings.js), boundary
// walls, street trees, parked cars, a far skyline, and a sand texture on the open ground. Not from the drawing:
// it is atmosphere, never measured. A few merged meshes and instanced sets, no shadows.
export function buildSurroundings(THREE, ctx) {
  const { R, lowY, mergeGeometries, rnd, coarse, aniso, glow } = ctx;
  const g = new THREE.Group();
  const ANG = -0.07, ca = Math.cos(ANG), sa = Math.sin(ANG);   // the grid follows the villa rows north of the park
  const W = (u, v) => [u * ca - v * sa, u * sa + v * ca];       // grid (u along the rows, v across) -> world x, z
  const MARGIN = 1.5;
  const isVoid = ctx.isVoid || (() => false);
  // the drawn plan, minus its empty land (tools/void.py): context never goes there
  const real = (x, z) => x > R.x0 && x < R.x1 && z > R.z0 && z < R.z1 && !isVoid(x, z);
  const inRegion = (x, z, m = MARGIN) => real(x, z) || real(x + m, z) || real(x - m, z) || real(x, z + m) || real(x, z - m);
  const EXT = coarse ? 520 : 760, BU = 132, BV = 84, ROAD = 20;   // block pitch along / across, road width
  const y0 = lowY - 0.05;

  /* ---------- textures ---------- */
  const canvasTex = (n, draw, rep = 1) => {
    const c = document.createElement('canvas'); c.width = c.height = n; draw(c.getContext('2d'), n);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; t.repeat.set(rep, rep); return t;
  };
  // facade: one 4 m x 3.5 m bay, wall white (tinted per building by vertex colour), a dark window; top-right corner plain
  const facade = canvasTex(128, (x, n) => {
    x.fillStyle = '#f4f2ee'; x.fillRect(0, 0, n, n);
    x.fillStyle = '#2b3136'; x.fillRect(n * 0.3, n * 0.2, n * 0.4, n * 0.5);
    x.fillStyle = '#5a6670'; x.fillRect(n * 0.32, n * 0.22, n * 0.36, n * 0.12);
    x.fillStyle = '#d8d2c6'; x.fillRect(0, n * 0.92, n, n * 0.08);
  });
  // night: lit windows only
  const facadeGlow = canvasTex(128, (x, n) => {
    x.fillStyle = '#000'; x.fillRect(0, 0, n, n);
    x.fillStyle = '#ffd59a'; x.fillRect(n * 0.3, n * 0.2, n * 0.4, n * 0.5);
  });
  const sand = canvasTex(512, (x, n) => {
    x.fillStyle = '#cdb994'; x.fillRect(0, 0, n, n);
    const r = mulberry(91);
    for (let i = 0; i < 160; i++) { const c = r() < 0.5 ? '214,196,160' : '188,168,130'; x.fillStyle = `rgba(${c},0.18)`; x.beginPath(); x.ellipse(r() * n, r() * n, 20 + r() * 90, 8 + r() * 40, r() * 3, 0, 7); x.fill(); }
    for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '120,100,72' : '240,228,200'},0.25)`; x.fillRect(r() * n, r() * n, 1.2, 1.2); }
    x.strokeStyle = 'rgba(150,128,96,0.18)'; x.lineWidth = 2;
    for (let k = 0; k < 4; k++) { x.beginPath(); const y = r() * n; x.moveTo(0, y); for (let px = 0; px <= n; px += 32) x.lineTo(px, y + Math.sin(px / 60 + k) * 18); x.stroke(); }
  }, 1);
  const asphalt = canvasTex(256, (x, n) => {
    x.fillStyle = '#4a4d51'; x.fillRect(0, 0, n, n);
    const r = mulberry(5); for (let i = 0; i < 5000; i++) { x.fillStyle = r() < 0.5 ? 'rgba(140,140,140,.3)' : 'rgba(20,20,20,.3)'; x.fillRect(r() * n, r() * n, 1.5, 1.5); }
  });

  /* ---------- the open ground: sand beyond the park (replaces the flat beige) ---------- */
  const groundM = new THREE.MeshStandardMaterial({ map: sand, roughness: 1 });
  sand.repeat.set(5000 / 36, 5000 / 36);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(5000, 5000).rotateX(-Math.PI / 2).translate(0, y0 - 0.01, 0), groundM);
  ground.receiveShadow = true; g.add(ground);

  /* ---------- geometry collectors ---------- */
  const parts = { wall: [], road: [], walk: [], plot: [], mark: [] };
  const tint = new THREE.Color();
  // an axis-aligned (grid-space) box, uv in metres for the facade bays; tops sample the plain corner
  function box(kind, u0, u1, v0, v1, h0, h1, color) {
    const geo = new THREE.BoxGeometry(u1 - u0, h1 - h0, v1 - v0).translate((u0 + u1) / 2, (h0 + h1) / 2, (v0 + v1) / 2);
    const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      if (Math.abs(n.getY(i)) > 0.5) { uv.setXY(i, 0.95, 0.05); continue; }
      const along = Math.abs(n.getX(i)) > 0.5 ? p.getZ(i) : p.getX(i);
      uv.setXY(i, along / 4, (p.getY(i) - y0) / 3.5);
    }
    tint.set(color);
    const c = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const k = n.getY(i) > 0.5 ? 0.92 : 1; c[i * 3] = tint.r * k; c[i * 3 + 1] = tint.g * k; c[i * 3 + 2] = tint.b * k; }
    geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
    geo.rotateY(-ANG);
    parts[kind].push(geo);
  }
  // a flat quad in grid space at height y
  function flat(kind, u0, u1, v0, v1, y) {
    const geo = new THREE.PlaneGeometry(u1 - u0, v1 - v0).rotateX(-Math.PI / 2).translate((u0 + u1) / 2, y, (v0 + v1) / 2);
    const p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 8, p.getZ(i) / 8);
    geo.rotateY(-ANG); parts[kind].push(geo);
  }
  // a grid-space rectangle is clear of the plan when sample points every ~4 m over it all are
  const rectOut = (u0, u1, v0, v1, m = 1) => {
    const nu = Math.max(1, Math.ceil((u1 - u0) / 4)), nv = Math.max(1, Math.ceil((v1 - v0) / 4));
    for (let a = 0; a <= nu; a++) for (let b = 0; b <= nv; b++) if (inRegion(...W(u0 + (u1 - u0) * a / nu, v0 + (v1 - v0) * b / nv), m)) return false;
    return true;
  };
  // a strip cut into pieces of ~10 m, each kept only where it is clear (so streets run right up to the plan's edge)
  const strip = (kind, u0, u1, v0, v1, y, alongU = true) => {
    const L = alongU ? u1 - u0 : v1 - v0, n = Math.max(1, Math.ceil(L / 10));
    for (let k = 0; k < n; k++) {
      const a = k / n, b = (k + 1) / n;
      const r = alongU ? [u0 + (u1 - u0) * a, u0 + (u1 - u0) * b, v0, v1] : [u0, u1, v0 + (v1 - v0) * a, v0 + (v1 - v0) * b];
      if (rectOut(...r, 0.5)) flat(kind, ...r, y);
    }
  };

  const PALETTE = [['#e2d6c2', '#c99a48'], ['#e8e2d6', '#a99479'], ['#d9c7a8', '#e9e3d8'], ['#e4dccd', '#7d6f62'], ['#ece6da', '#b98d56']];
  const trees = [], lamps = [], cars = [];
  const nU = Math.ceil(EXT / BU), nV = Math.ceil(EXT / BV);
  for (let i = -nU; i <= nU; i++) for (let j = -nV; j <= nV; j++) {
    const u0 = i * BU + ROAD / 2, u1 = (i + 1) * BU - ROAD / 2, v0 = j * BV + ROAD / 2, v1 = (j + 1) * BV - ROAD / 2;
    const cx = (u0 + u1) / 2, cv = (v0 + v1) / 2;
    if (Math.hypot(cx, cv) > EXT) continue;
    // roads along the south and east of each cell (the neighbours draw the rest), with a centre line
    strip('road', u0 - ROAD / 2, u1 + ROAD / 2, v1, v1 + ROAD, y0 + 0.01, true);
    strip('mark', u0 - ROAD / 2, u1 + ROAD / 2, v1 + ROAD / 2 - 0.08, v1 + ROAD / 2 + 0.08, y0 + 0.02, true);
    strip('road', u1, u1 + ROAD, v0 - ROAD / 2, v1 + ROAD / 2, y0 + 0.01, false);
    strip('mark', u1 + ROAD / 2 - 0.08, u1 + ROAD / 2 + 0.08, v0 - ROAD / 2, v1 + ROAD / 2, y0 + 0.02, false);
    // block ends: sidewalk
    strip('walk', u0, u0 + 3, v0, v1, y0 + 0.02, false); strip('walk', u1 - 3, u1, v0, v1, y0 + 0.02, false);
    // two rows of villas back to back, facing the streets; every plot on its own (fills up to the plan's edge)
    const plotW = 15, n = Math.floor((u1 - u0 - 6) / plotW), rowD = (v1 - v0) / 2 - 3;
    for (const side of [-1, 1]) {
      const vStreet = side < 0 ? v0 + 3 : v1 - 3, dir = side < 0 ? 1 : -1;   // dir: from the street into the block
      const vs = [vStreet - dir * 3, vStreet + dir * rowD].sort((a, b) => a - b);  // sidewalk + plot depth
      for (let k = 0; k <= n; k++) {
        const pu0 = u0 + 3 + k * plotW, pu1 = k === n ? u1 - 3 : pu0 + plotW;
        if (pu1 - pu0 < 1) continue;
        if (!rectOut(pu0, pu1, vs[0], vs[1], 1.5)) continue;
        const sw = [vStreet - dir * 3, vStreet].sort((a, b) => a - b), pg = [vStreet, vStreet + dir * rowD].sort((a, b) => a - b);
        flat('walk', pu0, pu1, sw[0], sw[1], y0 + 0.02);
        flat('plot', pu0, pu1, pg[0], pg[1], y0 + 0.03);
        if (k === n || rnd() < 0.06) continue;                              // the leftover strip, an empty plot here and there
        const [base, acc] = PALETTE[Math.floor(rnd() * PALETTE.length)];
        const fv0 = vStreet + dir * 3.2, fv1 = vStreet + dir * (3.2 + 16);   // villa footprint, 3.2 m front setback
        const vv = [fv0, fv1].sort((a, b) => a - b);
        const hu0 = pu0 + 2, hu1 = pu1 - 2, G = 3.7, F1 = 3.4;
        box('wall', hu0, hu1, vv[0], vv[1], y0, y0 + G, base);
        const back = [fv0 + dir * 2.2, fv1].sort((a, b) => a - b);
        box('wall', hu0, hu1, back[0], back[1], y0 + G, y0 + G + F1, base);
        const au = rnd() < 0.5 ? [hu0, hu0 + 5.5] : [hu1 - 5.5, hu1];
        const front = [fv0 - dir * 0.8, fv0 + dir * 4].sort((a, b) => a - b);
        box('wall', au[0], au[1], front[0], front[1], y0 + G - 0.2, y0 + G + F1 + 0.2, acc);
        const ann = [fv1 - dir * 5, fv1].sort((a, b) => a - b);
        if (rnd() < 0.8) box('wall', hu0 + 1, hu0 + 6, ann[0], ann[1], y0 + G + F1, y0 + G + F1 + 3, base);
        box('wall', hu0 - 0.05, hu1 + 0.05, back[0] - 0.05, back[1] + 0.05, y0 + G + F1, y0 + G + F1 + 0.9, base);   // parapet band
        box('wall', pu0, pu0 + 0.2, pg[0], pg[1], y0, y0 + 2.0, '#ddd2bf');                                          // boundary walls
        box('wall', pu0 + 4.5, pu1, vStreet - 0.1, vStreet + 0.1, y0, y0 + 1.6, '#ddd2bf');
        if (rnd() < 0.45) { const [x, z] = W((pu0 + pu1) / 2 + (rnd() - 0.5) * 6, vStreet - dir * 4.5); if (!inRegion(x, z, 3)) cars.push([x, z, -ANG + (rnd() < 0.5 ? 0 : Math.PI), rnd()]); }
      }
      // street trees and lights along this side of the block
      const vt = side < 0 ? v0 + 1.2 : v1 - 1.2;
      for (let u = u0 + 6; u < u1 - 3; u += 12) {
        const [x, z] = W(u, vt); if (!inRegion(x, z, 2.5)) trees.push([x, z, 0.8 + rnd() * 0.5]);
        if (Math.round((u - u0) / 12) % 3 === 0) { const [lx, lz] = W(u + 6, vt); if (!inRegion(lx, lz, 2)) lamps.push([lx, lz]); }
      }
    }
  }

  /* ---------- merged meshes ---------- */
  const add = (list, mat) => {
    if (!list.length) return;
    const m = new THREE.Mesh(mergeGeometries(list), mat); m.receiveShadow = true; m.castShadow = false; g.add(m); return m;
  };
  add(parts.road, new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
  add(parts.mark, new THREE.MeshStandardMaterial({ color: '#e9e5dc', roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
  add(parts.walk, new THREE.MeshStandardMaterial({ color: '#cfc6b4', roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  add(parts.plot, new THREE.MeshStandardMaterial({ color: '#d9cfbd', roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
  const wallMat = glow(new THREE.MeshStandardMaterial({ map: facade, vertexColors: true, roughness: 0.9, emissive: '#ffffff', emissiveMap: facadeGlow }), 0.55);
  add(parts.wall, wallMat);

  // street trees: trunk + two leafy lobes (flat-shaded low poly, they are seen from afar)
  const treeGeo = mergeGeometries([
    new THREE.CylinderGeometry(0.1, 0.14, 2.4, 5).translate(0, 1.2, 0),
    new THREE.IcosahedronGeometry(1.7, 0).scale(1, 0.8, 1).translate(0, 3.4, 0),
    new THREE.IcosahedronGeometry(1.2, 0).translate(0.7, 3.9, 0.3),
  ].map((q) => q.deleteAttribute('uv').toNonIndexed()));
  const tc = new Float32Array(treeGeo.attributes.position.count * 3), tp = treeGeo.attributes.position;
  for (let i = 0; i < tp.count; i++) { const trunk = tp.getY(i) < 2.0; tc.set(trunk ? [0.55, 0.47, 0.38] : [0.3, 0.45, 0.2], i * 3); }
  treeGeo.setAttribute('color', new THREE.BufferAttribute(tc, 3));
  const tim = new THREE.InstancedMesh(treeGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true }), trees.length);
  const o = new THREE.Object3D(), col = new THREE.Color();
  trees.forEach(([x, z, s], i) => { o.position.set(x, y0, z); o.rotation.set(0, rnd() * 6.3, 0); o.scale.setScalar(s); o.updateMatrix(); tim.setMatrixAt(i, o.matrix); tim.setColorAt(i, col.setHSL(0.24 + rnd() * 0.06, 0.25 + rnd() * 0.15, 0.85 + rnd() * 0.25)); });
  tim.boundingSphere = null; tim.computeBoundingSphere(); g.add(tim);
  // street lights: pole + glowing head
  const lampGeo = mergeGeometries([new THREE.CylinderGeometry(0.07, 0.1, 8, 6).translate(0, 4, 0), new THREE.BoxGeometry(1.4, 0.12, 0.3).translate(0.6, 8, 0)].map((q) => q.deleteAttribute('uv')));
  const lim = new THREE.InstancedMesh(lampGeo, new THREE.MeshStandardMaterial({ color: '#5a5f64', roughness: 0.5, metalness: 0.5 }), lamps.length);
  const headGeo = new THREE.BoxGeometry(0.9, 0.06, 0.24).translate(0.8, 7.92, 0);
  const him = new THREE.InstancedMesh(headGeo, glow(new THREE.MeshStandardMaterial({ color: '#f4f1e8', emissive: '#fff0cc' }), 4), lamps.length);
  lamps.forEach(([x, z], i) => { o.position.set(x, y0, z); o.rotation.set(0, -ANG + Math.PI / 2, 0); o.scale.setScalar(1); o.updateMatrix(); lim.setMatrixAt(i, o.matrix); him.setMatrixAt(i, o.matrix); });
  [lim, him].forEach((m) => { m.boundingSphere = null; m.computeBoundingSphere(); g.add(m); });
  // parked cars by the villas
  const carGeo = mergeGeometries([new THREE.BoxGeometry(4.6, 0.75, 1.8).translate(0, 0.65, 0), new THREE.BoxGeometry(2.5, 0.6, 1.6).translate(-0.2, 1.3, 0)].map((q) => q.deleteAttribute('uv')));
  const cim = new THREE.InstancedMesh(carGeo, new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.5 }), cars.length);
  const CC = ['#f2f2f0', '#c9ccd0', '#1c1d20', '#8d9196', '#e8e4da', '#24324a'];
  cars.forEach(([x, z, a], i) => { o.position.set(x, y0, z); o.rotation.set(0, a, 0); o.scale.setScalar(1); o.updateMatrix(); cim.setMatrixAt(i, o.matrix); cim.setColorAt(i, col.set(CC[i % CC.length])); });
  cim.boundingSphere = null; cim.computeBoundingSphere(); g.add(cim);

  // a far skyline in the haze (mid-rise blocks 1-2 km out), so the horizon is not empty
  const far = [];
  for (let k = 0; k < (coarse ? 40 : 90); k++) {
    const a = rnd() * Math.PI * 2, d = 1000 + rnd() * 900, w = 20 + rnd() * 40, h = 12 + Math.pow(rnd(), 2) * 50;
    far.push(new THREE.BoxGeometry(w, h, 20 + rnd() * 30).translate(Math.cos(a) * d, y0 + h / 2, Math.sin(a) * d).deleteAttribute('uv'));
  }
  const farM = new THREE.Mesh(mergeGeometries(far), new THREE.MeshStandardMaterial({ color: '#d8cfbf', roughness: 1 }));
  g.add(farM);
  return g;
}

function mulberry(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
