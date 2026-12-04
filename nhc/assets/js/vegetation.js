import { dressMaterial } from './surfaces.js?v=20';
import { leafPhotos } from './leaf-photos.js?v=1';
// Trees, palms and planting, modelled on the site photos (images_of_the_place/):
//  - shade trees (Conocarpus / Ziziphus / Ficus type): pale slender trunk, a fork at about 2 m, 3-5 curving limbs,
//    a wide umbrella crown built from leaf-cluster cards (alpha-tested leaves, normals bent to the crown shell so the
//    crown shades as one soft volume, darker inside and underneath)
//  - Washingtonia palms: tall ringed trunk, skirt of dry fronds, fan leaves on long petioles
//  - clipped shrubs, silver Leucophyllum, groundcover and flower beds: leafy mounds (opaque leafy core + fringe cards)
// Everything is instanced (one draw call per variant) and sways gently in the wind.
export function buildVegetation(THREE, ctx) {
  const { park, yAt, rnd, mergeGeometries, group, glow, tmp, col, coarse, time, aniso } = ctx;
  const V3 = THREE.Vector3;

  /* ---------- canvas textures ---------- */
  const tex = (w, h, draw, repeat = false) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
  const pick = ([a, b]) => a + rnd() * (b - a);
  // a photographed leaf painted in a colour (grey photo × colour, its own outline); colours are binned so each leaf
  // picture is painted a few dozen times, not once per leaf
  const tintCache = new Map();
  const paint = (spr, css, key) => {
    let t = tintCache.get(key); if (t) return t;
    t = document.createElement('canvas'); t.width = spr.width; t.height = spr.height;
    const g = t.getContext('2d'); g.drawImage(spr, 0, 0);
    g.globalCompositeOperation = 'multiply'; g.fillStyle = css; g.fillRect(0, 0, t.width, t.height);
    g.globalCompositeOperation = 'destination-in'; g.drawImage(spr, 0, 0);
    tintCache.set(key, t); return t;
  };
  const sprId = new WeakMap(); let sprN = 0;
  const idOf = (spr) => { let k = sprId.get(spr); if (k === undefined) { k = sprN++; sprId.set(spr, k); } return k; };
  // the grey photos average 0.78: lighten the colour to match, then bin hue / saturation / lightness
  const tinted = (spr, hh, ss, ll, lit) => {
    const hb = Math.round(hh / 6) * 6, sb = Math.round(ss / 6) * 6, span = Math.max(1, lit[1] - lit[0]), lb = lit[0] + Math.round(((ll - lit[0]) / span) * 6) / 6 * span;
    return paint(spr, hsl(hb, sb, Math.min(96, lb * 1.25)), `${idOf(spr)}|${hb}|${sb}|${lb.toFixed(1)}`);
  };
  // flower colours: lift by 1/0.78 too, or a red bed painted on the grey photo turns maroon
  const liftHex = (css) => '#' + [1, 3, 5].map((i) => Math.min(255, Math.round(parseInt(css.slice(i, i + 2), 16) * 1.28)).toString(16).padStart(2, '0')).join('');
  const tintedHex = (spr, css) => paint(spr, liftHex(css), `${idOf(spr)}|${css}`);
  const PHOTO_FLOWERS = () => (!coarse && leafPhotos() ? leafPhotos().glossy.flowers.concat(leafPhotos().lobed.flowers) : null);
  // a clump of leaves inside the box (x0,y0,w,h); leaves drawn dark → light, so the outer ones sit on top.
  // o.round = 0 fills the whole box (opaque core texture), otherwise an irregular clump of a few sub-clumps.
  function leaves(x, x0, y0, w, h, o) {
    const n = o.count, subs = Array.from({ length: o.subs || 6 }, () => [0.5 + (rnd() - 0.5) * 0.42, 0.5 + (rnd() - 0.5) * 0.42, 0.2 + rnd() * 0.12]);
    x.save(); x.beginPath(); x.rect(x0, y0, w, h); x.clip();
    x.lineCap = 'round';
    if (o.twigs) for (let i = 0; i < o.twigs; i++) {
      const a = rnd() * 6.283, r = 0.3 + rnd() * 0.15;
      x.strokeStyle = o.twig; x.lineWidth = w * 0.005 * (1 + rnd());
      x.beginPath(); x.moveTo(x0 + w * 0.5, y0 + h * 0.5);
      x.quadraticCurveTo(x0 + w * (0.5 + Math.cos(a + 0.4) * r * 0.5), y0 + h * (0.5 + Math.sin(a + 0.4) * r * 0.5), x0 + w * (0.5 + Math.cos(a) * r), y0 + h * (0.5 + Math.sin(a) * r));
      x.stroke();
    }
    // desktop: photographed leaves (leaf-photos.js), each painted in this plant's colour, in place of drawn ellipses
    const PH = !coarse && o.photo && leafPhotos() ? leafPhotos()[o.photo] : null;
    for (let i = 0; i < n; i++) {
      let u, v;
      if (o.round) {
        const s = subs[Math.floor(rnd() * subs.length)], a = rnd() * 6.283, r = Math.sqrt(rnd()) * s[2];
        u = s[0] + Math.cos(a) * r; v = s[1] + Math.sin(a) * r;
        if (Math.hypot(u - 0.5, v - 0.5) > 0.47) continue;
      } else { u = rnd(); v = rnd(); }
      const k = i / n, L = w * pick(o.len), W = L * pick(o.wid);
      const hh = pick(o.hue), ss = pick(o.sat), ll = o.lit[0] + (o.lit[1] - o.lit[0]) * (0.25 * rnd() + 0.75 * k);
      x.save(); x.translate(x0 + u * w, y0 + v * h); x.rotate(rnd() * 6.283);
      if (PH && PH.leaves.length) {
        const spr = PH.leaves[Math.floor(rnd() * PH.leaves.length)], t = tinted(spr, hh, ss, ll, o.lit), k = (L * 1.3) / Math.max(spr.width, spr.height);
        x.drawImage(t, -spr.width * k / 2, -spr.height * k / 2, spr.width * k, spr.height * k);
      } else {
        x.fillStyle = hsl(hh, ss, ll);
        x.beginPath(); x.ellipse(0, 0, W / 2, L / 2, 0, 0, 6.283); x.fill();
        if (L > 7) { x.strokeStyle = hsl(hh, ss, Math.min(95, ll + 10), 0.55); x.lineWidth = Math.max(0.8, W * 0.1); x.beginPath(); x.moveTo(0, -L * 0.45); x.lineTo(0, L * 0.45); x.stroke(); }
      }
      x.restore();
    }
    if (o.flowers) for (let i = 0; i < o.flowers.n; i++) {
      const a = rnd() * 6.283, r = o.round ? Math.sqrt(rnd()) * 0.42 : 0.5 * Math.sqrt(2) * rnd();
      const u = 0.5 + Math.cos(a) * r, v = 0.5 + Math.sin(a) * r;
      if (u < 0.02 || u > 0.98 || v < 0.02 || v > 0.98) continue;
      const c = o.flowers.cols[Math.floor(rnd() * o.flowers.cols.length)], R = w * pick(o.flowers.size);
      x.save(); x.translate(x0 + u * w, y0 + v * h); x.rotate(rnd() * 6.283);
      const FL = PH && PH.flowers.length ? PH.flowers : PHOTO_FLOWERS();
      if (FL && FL.length) {
        const spr = FL[Math.floor(rnd() * FL.length)], t = tintedHex(spr, c), k = (R * 2.2) / Math.max(spr.width, spr.height);
        x.drawImage(t, -spr.width * k / 2, -spr.height * k / 2, spr.width * k, spr.height * k);
      } else {
        for (let p = 0; p < 5; p++) { x.rotate(1.2566); x.fillStyle = c; x.beginPath(); x.ellipse(R * 0.55, 0, R * 0.55, R * 0.36, 0, 0, 6.283); x.fill(); }
        x.fillStyle = o.flowers.eye; x.beginPath(); x.arc(0, 0, R * 0.25, 0, 6.283); x.fill();
      }
      x.restore();
    }
    x.restore();
  }
  const S = coarse ? 256 : 512, LS = S / 512;   // texture size; leaf sizes are relative, counts scale with area
  const treeTex = [
    // broad: dense dark green (Ficus / Conocarpus)
    tex(S, S, (x) => leaves(x, 0, 0, S, S, { photo: 'broad', count: 3400, len: [0.026, 0.042], wid: [0.45, 0.6], hue: [88, 108], sat: [26, 40], lit: [13, 34], twigs: 10, twig: '#5d5243', round: 1, subs: 7 })),
    // fine: small olive leaflets, more open (Ziziphus / Prosopis)
    tex(S, S, (x) => leaves(x, 0, 0, S, S, { photo: 'narrow', count: 4200, len: [0.016, 0.028], wid: [0.4, 0.55], hue: [70, 90], sat: [24, 38], lit: [17, 40], twigs: 16, twig: '#6a5c48', round: 1, subs: 9 })),
  ];
  // shrub atlas (neutral, tinted per plant): left = opaque leafy core, right = fringe clump
  const shrubAtlas = (o) => tex(S * 2, S, (x) => {
    x.fillStyle = o.bg; x.fillRect(0, 0, S, S);
    leaves(x, 0, 0, S, S, { ...o, count: Math.round(o.count * 1.6), round: 0 });
    leaves(x, S, 0, S, S, { ...o, round: 1 });
  });
  const greyShrub = shrubAtlas({ photo: 'broad', bg: '#4a4a4a', count: 5200, len: [0.022, 0.036], wid: [0.4, 0.55], hue: [90, 100], sat: [4, 10], lit: [34, 84], subs: 8 });
  const LOWTEX = {
    5: shrubAtlas({ photo: 'glossy', bg: '#263f1e', count: 4600, len: [0.026, 0.044], wid: [0.35, 0.5], hue: [92, 110], sat: [28, 42], lit: [15, 36], subs: 8 }),
    6: shrubAtlas({ photo: 'glossy', bg: '#2c4a22', count: 3000, len: [0.03, 0.05], wid: [0.45, 0.6], hue: [95, 112], sat: [36, 50], lit: [18, 38], subs: 8, flowers: { n: 330, cols: ['#c41d33', '#d8293f', '#a8152a'], eye: '#f2d24a', size: [0.022, 0.034] } }),
    7: shrubAtlas({ photo: 'glossy', bg: '#2c4a22', count: 3000, len: [0.03, 0.05], wid: [0.45, 0.6], hue: [95, 112], sat: [36, 50], lit: [18, 38], subs: 8, flowers: { n: 330, cols: ['#f4f0f2', '#efe8ec', '#e98fb0', '#f2b5cb'], eye: '#e8c84a', size: [0.022, 0.034] } }),
    8: shrubAtlas({ photo: 'lobed', bg: '#2c4a22', count: 3000, len: [0.03, 0.05], wid: [0.45, 0.6], hue: [95, 112], sat: [36, 50], lit: [18, 38], subs: 8, flowers: { n: 330, cols: ['#f0c419', '#e8b10e', '#f5d34d'], eye: '#b9620d', size: [0.022, 0.034] } }),
  };
  // Washingtonia fan leaf (base at the bottom centre) and a dry one for the skirt
  const fan = (green) => tex(S, S, (x) => {
    const bx = S / 2, by = S * 0.97, n = 46;
    for (let i = 0; i < n; i++) {
      const a = -1.25 + (2.5 * i) / (n - 1) + (rnd() - 0.5) * 0.04, L = S * (0.8 + rnd() * 0.14) * (1 - Math.abs(a) * 0.18);
      const tx = bx + Math.sin(a) * L, ty = by - Math.cos(a) * L, mx = bx + Math.sin(a) * L * 0.55, my = by - Math.cos(a) * L * 0.55;
      const w = S * 0.022 * (1 - Math.abs(a) * 0.2);
      x.fillStyle = green ? hsl(88 + rnd() * 14, 30 + rnd() * 14, 26 + rnd() * 16) : hsl(30 + rnd() * 8, 28 + rnd() * 10, 34 + rnd() * 14);
      const px = Math.cos(a) * w, py = Math.sin(a) * w;
      x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(mx + px, my + py, tx, ty); x.quadraticCurveTo(mx - px, my - py, bx, by); x.fill();
      // split filament tips
      x.strokeStyle = x.fillStyle; x.lineWidth = 1.2 * LS + 0.4;
      x.beginPath(); x.moveTo(tx, ty); x.lineTo(tx + Math.sin(a + 0.25) * S * 0.05, ty - Math.cos(a + 0.25) * S * 0.05 + S * 0.03); x.stroke();
    }
    x.fillStyle = green ? '#55683a' : '#7a5d3c'; x.beginPath(); x.arc(bx, by, S * 0.04, 0, 6.283); x.fill();
  });
  const fanGreen = fan(true), fanDry = fan(false);
  const bark = tex(128, 256, (x, w, h) => {
    x.fillStyle = '#b3a58e'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { x.fillStyle = hsl(34, 10 + rnd() * 10, 48 + rnd() * 28, 0.35); x.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 6 + rnd() * 30); }
  }, true);
  const palmBark = tex(128, 256, (x, w, h) => {
    x.fillStyle = '#7d6c58'; x.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 10 + rnd() * 6) { x.fillStyle = hsl(30, 14, 30 + rnd() * 10, 0.85); x.fillRect(0, y, w, 2 + rnd() * 2); x.fillStyle = hsl(32, 16, 58 + rnd() * 10, 0.5); x.fillRect(0, y + 3, w, 1.5); }
    for (let i = 0; i < 300; i++) { x.fillStyle = hsl(30, 12, 30 + rnd() * 40, 0.3); x.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 6, 1 + rnd() * 2); }
  }, true);

  /* ---------- materials (wind sway in the vertex shader, more with height above the ground) ---------- */
  function sway(m, amount, from) {
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = time;
      sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        {
          float hgt = max(position.y - ${from.toFixed(2)}, 0.0);
          vec2 ip = vec2(instanceMatrix[3][0], instanceMatrix[3][2]);
          float ph = dot(ip, vec2(0.37, 0.23));
          float gust = 0.6 + 0.4 * sin(uTime * 0.31 + ph * 0.2);
          transformed.x += (sin(uTime * 1.25 + ph + position.y * 0.6) * 0.8 + sin(uTime * 3.1 + position.x * 2.3 + position.z * 1.7) * 0.25) * ${amount.toFixed(3)} * hgt * gust;
          transformed.z += (cos(uTime * 1.05 + ph * 1.3 + position.x * 0.5) * 0.6 + sin(uTime * 2.7 + position.z * 2.1) * 0.25) * ${amount.toFixed(3)} * hgt * gust;
        }`);
    };
    m.customProgramCacheKey = () => `sway${amount}${from}`;
    return m;
  }
  const leafMat = (map, extra = {}) => new THREE.MeshStandardMaterial({ map, alphaTest: 0.42, roughness: 0.8, metalness: 0, vertexColors: true, ...extra });

  /* ---------- geometry builder: cards and tapered tubes with per-vertex ambient occlusion ---------- */
  class Geo {
    constructor() { this.p = []; this.n = []; this.uv = []; this.c = []; this.i = []; }
    // a card: centre C, half axes U, V (Vector3), uv rect; normal(x,y,z) and ao(x,y,z) callbacks
    card(C, U, V, nrm, ao, [u0, v0, u1, v1] = [0, 0, 1, 1], both = true) {
      const b = this.p.length / 3, g = new V3().crossVectors(U, V), s = nrm(C.x, C.y, C.z);
      if (g.dot(s) < 0) U = U.clone().negate();
      const corners = [[-1, -1, u0, v0], [1, -1, u1, v0], [1, 1, u1, v1], [-1, 1, u0, v1]];
      for (const [a, c, uu, vv] of corners) {
        const x = C.x + U.x * a + V.x * c, y = C.y + U.y * a + V.y * c, z = C.z + U.z * a + V.z * c, nn = nrm(x, y, z), k = ao(x, y, z);
        this.p.push(x, y, z); this.n.push(nn.x, nn.y, nn.z); this.uv.push(uu, vv); this.c.push(k, k, k);
      }
      // both windings on the same vertices: each side renders front-facing with the crown-shell normal (no dark flip)
      this.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
      if (both) this.i.push(b, b + 2, b + 1, b, b + 3, b + 2);
    }
    // a tapered tube along points pts (Vector3), radii r0 → r1, uv v in metres / vScale
    tube(pts, r0, r1, seg = 6, vScale = 1, ao = () => 1) {
      const b0 = this.p.length / 3, n = pts.length; let len = 0;
      const up = new V3(0, 1, 0), side = new V3(1, 0, 0);
      for (let k = 0; k < n; k++) {
        if (k) len += pts[k].distanceTo(pts[k - 1]);
        const t = new V3().subVectors(pts[Math.min(n - 1, k + 1)], pts[Math.max(0, k - 1)]).normalize();
        const nn = new V3().crossVectors(t, Math.abs(t.y) < 0.95 ? up : side).normalize(), bb = new V3().crossVectors(t, nn);
        const r = r0 + (r1 - r0) * (k / (n - 1)), kk = ao(pts[k].x, pts[k].y, pts[k].z);
        for (let s = 0; s <= seg; s++) {
          const a = (s / seg) * Math.PI * 2, dx = nn.x * Math.cos(a) + bb.x * Math.sin(a), dy = nn.y * Math.cos(a) + bb.y * Math.sin(a), dz = nn.z * Math.cos(a) + bb.z * Math.sin(a);
          this.p.push(pts[k].x + dx * r, pts[k].y + dy * r, pts[k].z + dz * r); this.n.push(dx, dy, dz); this.uv.push(s / seg, len / vScale); this.c.push(kk, kk, kk);
        }
      }
      for (let k = 0; k < n - 1; k++) for (let s = 0; s < seg; s++) {
        const a = b0 + k * (seg + 1) + s, b = a + seg + 1;
        this.i.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
    build() {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
      g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
      g.setIndex(this.i); g.computeBoundingSphere(); return g;
    }
  }
  const curve = (a, b, bend, steps = 5) => {   // quadratic arc from a to b, mid point pushed by bend
    const m = new V3().lerpVectors(a, b, 0.5).add(bend), out = [];
    for (let k = 0; k <= steps; k++) { const t = k / steps; out.push(new V3().copy(a).multiplyScalar((1 - t) ** 2).addScaledVector(m, 2 * t * (1 - t)).addScaledVector(b, t * t)); }
    return out;
  };
  const randDir = () => { const a = rnd() * 6.283, y = rnd() * 2 - 1, r = Math.sqrt(1 - y * y); return new V3(Math.cos(a) * r, y, Math.sin(a) * r); };

  /* ---------- shade tree variants (nominal crown radius 2.6 m, scaled per tree) ---------- */
  const NR = 2.6;
  function makeTree(fine) {
    const wood = new Geo(), leaf = new Geo();
    const fork = 2.0 + rnd() * 0.6, la = rnd() * 6.283, lean = 0.15 + rnd() * 0.35;
    const F = new V3(Math.cos(la) * lean, fork, Math.sin(la) * lean);
    const C = new V3(F.x * 1.4, fork + NR * (fine ? 0.5 : 0.55), F.z * 1.4), AX = new V3(NR * (0.92 + rnd() * 0.16), NR * (fine ? 0.5 : 0.6), NR * (0.92 + rnd() * 0.16));
    const shellN = (x, y, z) => new V3((x - C.x) / (AX.x * AX.x), (y - C.y) / (AX.y * AX.y) + 0.12, (z - C.z) / (AX.z * AX.z)).normalize();
    const ao = (x, y, z) => { const d = Math.hypot((x - C.x) / AX.x, (y - C.y) / AX.y, (z - C.z) / AX.z), up = THREE.MathUtils.clamp((y - (C.y - AX.y)) / (2 * AX.y), 0, 1); return THREE.MathUtils.clamp(0.42 + 0.38 * d + 0.32 * up, 0.35, 1.08); };
    const woodAO = (x, y) => THREE.MathUtils.clamp(0.55 + 0.45 * (1 - (y - fork) / (AX.y * 2)), 0.5, 1);
    wood.tube(curve(new V3(0, -0.05, 0), F, new V3(-F.x * 0.4 + (rnd() - 0.5) * 0.15, 0, -F.z * 0.4 + (rnd() - 0.5) * 0.15), 6), 0.13, 0.08, 7, 1.2);
    const tips = [], nl = fine ? 4 + Math.floor(rnd() * 2) : 3 + Math.floor(rnd() * 2);
    for (let l = 0; l < nl; l++) {
      const a = la + (l / nl) * 6.283 + (rnd() - 0.5) * 0.8, e = 0.1 + rnd() * 0.45, rr = 0.62 + rnd() * 0.25;
      const T = new V3(C.x + Math.cos(a) * AX.x * rr * Math.cos(e), C.y + AX.y * Math.sin(e) * rr - 0.15, C.z + Math.sin(a) * AX.z * rr * Math.cos(e));
      const pts = curve(F, T, new V3(0, 0.35 + rnd() * 0.3, 0), 6);
      wood.tube(pts, 0.065, 0.02, 5, 1.2, woodAO); tips.push(T);
      // two side shoots off each limb
      for (let s = 0; s < 2; s++) {
        const P = pts[2 + s * 2], d = randDir(); d.y = Math.abs(d.y) * 0.6 + 0.3;
        const Q = P.clone().addScaledVector(d.normalize(), 0.9 + rnd() * 0.7);
        wood.tube(curve(P, Q, new V3(0, 0.15, 0), 3), 0.025, 0.01, 4, 1.2, woodAO); tips.push(Q);
      }
    }
    // foliage clusters: at the shoot tips and spread over the crown shell (more on top), 3 crossed cards each
    const centres = tips.slice();
    const extra = (coarse ? 12 : 22) + (fine ? 6 : 0);
    for (let k = 0; k < extra; k++) {
      const d = randDir(); d.y = d.y * 0.8 + 0.2; d.normalize();
      const rr = 0.55 + rnd() * 0.42;
      centres.push(new V3(C.x + d.x * AX.x * rr, C.y + d.y * AX.y * rr, C.z + d.z * AX.z * rr));
    }
    for (const P of centres) {
      const s = (fine ? 0.75 : 0.85) + rnd() * 0.45;
      const a = randDir(), b = new V3().crossVectors(a, randDir()).normalize(), c = new V3().crossVectors(a, b);
      const cards = coarse ? [[a, b]] : [[a, b], [b, c], [c, a]];
      for (const [U, V] of cards) leaf.card(P, U.clone().multiplyScalar(s), V.clone().multiplyScalar(s), shellN, ao);
    }
    return { wood: wood.build(), leaf: leaf.build() };
  }

  const gTrees = group('trees');
  const woodMat = new THREE.MeshStandardMaterial({ map: bark, color: '#ece2cf', roughness: 0.92, vertexColors: true });
  const treeMats = treeTex.map((t) => sway(glow(leafMat(t, { emissive: '#6f7d2a', emissiveMap: t }), 0.24), 0.018, 1.8));
  const NV = coarse ? 4 : 8;
  const variants = Array.from({ length: NV }, (_, k) => ({ fine: k % 2 === 1, ...makeTree(k % 2 === 1) }));
  const trees = park.trees.map(([x, z, d]) => {
    const R = THREE.MathUtils.clamp(d * 0.36, 1.75, 3.7), s = R / NR;
    return { x, z, y: yAt(x, z), s, v: Math.floor(rnd() * NV), rot: rnd() * 6.283, sy: 0.9 + rnd() * 0.22 };
  });
  const place = (im, list, i) => {
    const t = list[i];
    tmp.position.set(t.x, t.y, t.z); tmp.rotation.set(0, t.rot, 0); tmp.scale.set(t.s, t.s * t.sy, t.s); tmp.updateMatrix(); im.setMatrixAt(i, tmp.matrix);
  };
  variants.forEach((v, k) => {
    const mine = trees.filter((t) => t.v === k);
    if (!mine.length) return;
    const w = new THREE.InstancedMesh(v.wood, woodMat, mine.length), l = new THREE.InstancedMesh(v.leaf, treeMats[v.fine ? 1 : 0], mine.length);
    mine.forEach((t, i) => {
      place(w, mine, i); place(l, mine, i);
      // leaf tint: most trees deep green, some lighter / yellower, a few greyer (as in the photos)
      const r = rnd();
      if (r < 0.15) col.setRGB(1.12, 1.1, 0.78); else if (r < 0.3) col.setRGB(0.9, 0.95, 0.92); else col.setRGB(0.95 + rnd() * 0.15, 0.98 + rnd() * 0.14, 0.9 + rnd() * 0.1);
      l.setColorAt(i, col);
    });
    // leaves cast shadows on the ground but do not receive them (alpha cards self-shadow in hard streaks); depth comes from the baked crown AO
    w.castShadow = l.castShadow = true; w.receiveShadow = true; l.receiveShadow = false;
    gTrees.add(w, l);
  });
  // staking on the younger trees: two timber posts and a cross tie
  const stakeGeo = mergeGeometries([-0.32, 0.32].map((o) => new THREE.BoxGeometry(0.05, 1.9, 0.05).translate(o, 0.95, 0)).concat(new THREE.BoxGeometry(0.72, 0.035, 0.035).translate(0, 1.35, 0)));
  const young = trees.filter((t) => t.s < 0.82);
  const stakes = new THREE.InstancedMesh(stakeGeo, new THREE.MeshStandardMaterial({ color: '#8a6a45', roughness: 0.9 }), young.length);
  young.forEach((t, i) => { tmp.position.set(t.x, t.y, t.z); tmp.rotation.set(0, t.rot, 0); tmp.scale.set(1, 1, 1); tmp.updateMatrix(); stakes.setMatrixAt(i, tmp.matrix); });
  stakes.receiveShadow = true; gTrees.add(stakes);

  /* ---------- Washingtonia palms ---------- */
  function makePalm() {
    const trunk = new Geo(), crown = new Geo(), skirt = new Geo();
    const H = 9.2 + rnd() * 1.6, bx = (rnd() - 0.5) * 0.5, bz = (rnd() - 0.5) * 0.5;
    const top = new V3(bx, H, bz);
    trunk.tube(curve(new V3(0, -0.05, 0), top, new V3(-bx * 0.5, 0, -bz * 0.5), 10), 0.3, 0.2, 10, 1.6);
    // skirt of dry hanging fronds under the crown
    for (let k = 0; k < (coarse ? 10 : 18); k++) {
      const a = (k / 18) * 6.283 + rnd() * 0.3, d = new V3(Math.cos(a), 0, Math.sin(a));
      const P = top.clone().add(new V3(d.x * 0.35, -0.85 - rnd() * 0.3, d.z * 0.35));
      const V = new V3(d.x * 0.25, -0.95, d.z * 0.25).normalize().multiplyScalar(0.75), U = new V3(-d.z, 0, d.x).multiplyScalar(0.55);
      skirt.card(P.clone().add(V), U, V, () => d, () => 0.85);
    }
    // green crown: petiole arcs then fan blade, younger fronds up, older ones drooping
    const n = coarse ? 14 : 24;
    for (let k = 0; k < n; k++) {
      const a = k * 2.39996 + rnd() * 0.2, e = 1.15 - (k / n) * 1.6 + (rnd() - 0.5) * 0.2;
      const d = new V3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e));
      const len = 1.4 + rnd() * 0.4, end = top.clone().addScaledVector(d, len);
      end.y -= Math.max(0, Math.cos(e)) * 0.25;
      trunk.tube(curve(top.clone().add(new V3(0, -0.15, 0)), end, new V3(0, 0.2, 0), 3), 0.045, 0.025, 4, 1);
      // blade: two segments, the outer one bending down
      const side = new V3(-Math.sin(a), 0, Math.cos(a)), dd = d.clone(); dd.y -= 0.25; dd.normalize();
      const nrm = new V3().crossVectors(side, dd).normalize(); if (nrm.y < 0) nrm.negate();
      const W = side.multiplyScalar(0.85 + rnd() * 0.2), L1 = dd.clone().multiplyScalar(0.45), d2 = dd.clone(); d2.y -= 0.6; d2.normalize();
      const L2 = d2.multiplyScalar(0.45);
      const shade = (x, y) => THREE.MathUtils.clamp(0.75 + (y - H) * 0.15, 0.6, 1.05);
      crown.card(end.clone().add(L1), W, L1, () => nrm, shade, [0, 0, 1, 0.5]);
      crown.card(end.clone().addScaledVector(L1, 2).add(L2), W, L2, () => nrm, shade, [0, 0.5, 1, 1]);
    }
    return { trunk: trunk.build(), crown: crown.build(), skirt: skirt.build(), H };
  }
  const palms = park.palms || [];
  if (palms.length) {
    const pv = Array.from({ length: Math.min(3, palms.length) }, makePalm);
    const trunkM = new THREE.MeshStandardMaterial({ map: palmBark, roughness: 0.95, vertexColors: true });
    if (!coarse) dressMaterial(THREE, trunkM, 'palmbark', '#7d6c58', { repeat: [1, 0.8], normal: 1.4, weather: 0.6 });   // the real ringed trunk
    const crownM = sway(leafMat(fanGreen), 0.012, 8), skirtM = leafMat(fanDry, { roughness: 0.95 });
    pv.forEach((v, k) => {
      const mine = palms.filter((_, i) => i % pv.length === k);
      [[v.trunk, trunkM], [v.crown, crownM], [v.skirt, skirtM]].forEach(([g, m]) => {
        const im = new THREE.InstancedMesh(g, m, mine.length);
        mine.forEach(([x, z], i) => { tmp.position.set(x, yAt(x, z), z); tmp.rotation.set(0, (x * 13.1 + z * 7.7) % 6.283, 0); tmp.scale.set(1, 1, 1); tmp.updateMatrix(); im.setMatrixAt(i, tmp.matrix); });
        im.castShadow = true; im.receiveShadow = m === trunkM; gTrees.add(im);
      });
    });
  }

  /* ---------- planting: leafy mounds (opaque core + fringe cards), unit radius / height, scaled per plant ---------- */
  function mound(cards, tilt, flat = 0) {
    // core: a shrunken dome, dark inside, textured by a top-down projection (no wrap seams, no pole streaks);
    // shell: many leaf-clump cards over it at random tilts, so the outline and the top read as separate sprigs
    const g = new Geo(), seg = coarse ? 7 : 10, rows = coarse ? 2 : 4;
    const bump = (dx, dy, dz) => 1 + 0.08 * Math.sin(dx * 7.1 + dz * 3.3) * Math.cos(dz * 6.3 - dy * 4.1) + 0.06 * Math.sin(dy * 9.7 + dx * 5.1);
    const nrmOf = (x, y, z) => new V3(x, y * 1.6 + 0.15, z).normalize();
    const ao = (x, y) => THREE.MathUtils.clamp(0.42 + 0.62 * y, 0.42, 1.06);
    for (let r = 0; r <= rows; r++) {
      const el = (r / rows) * Math.PI / 2;
      for (let s = 0; s <= seg; s++) {
        const az = (s / seg) * Math.PI * 2, dx = Math.cos(el) * Math.cos(az), dy = Math.sin(el), dz = Math.cos(el) * Math.sin(az), k = 0.8 * bump(dx, dy, dz);
        const x = dx * k, y = Math.max(-0.05, dy * k - 0.04), z = dz * k, nn = nrmOf(dx, dy, dz);
        g.p.push(x, y, z); g.n.push(nn.x, nn.y, nn.z); const q = 1 / (1 + dy); g.uv.push(0.25 + dx * q * 0.23, 0.5 + dz * q * 0.46);   // stereographic: no stretch at the sides
        const a = ao(x, y) * 0.85; g.c.push(a, a, a);
      }
    }
    for (let r = 0; r < rows; r++) for (let s = 0; s < seg; s++) { const a = r * (seg + 1) + s, b = a + seg + 1; g.i.push(a, b, a + 1, a + 1, b, b + 1); }
    for (let k = 0; k < cards; k++) {
      // more sprigs on top for the flat beds (seen from above), spread evenly for the shrubs
      const az = (k / cards) * 6.283 * 2.618 + rnd() * 0.9, u = (k + rnd()) / cards;
      const el = flat ? 0.25 + Math.sqrt(u) * 1.25 : -0.12 + u * 1.5;   // shrubs: down to the ground, so the base is full, not a cap on a stalk
      const dir = new V3(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
      const P = dir.clone().multiplyScalar(0.8 + rnd() * 0.14); if (!flat && P.y < 0.18) P.y = 0.18 + rnd() * 0.08;
      const t1 = new V3(-Math.sin(az), 0, Math.cos(az)), t2 = new V3().crossVectors(dir, t1).normalize();
      const tl = tilt + (rnd() - 0.5) * 0.7, sp = (rnd() - 0.5) * 0.9;
      const tw = new V3().addScaledVector(t2, Math.cos(tl)).addScaledVector(dir, Math.sin(tl)).normalize();
      const tu = t1.clone().applyAxisAngle(dir, sp), tv = tw.clone().applyAxisAngle(dir, sp);
      const s = 0.34 + rnd() * 0.2;
      g.card(P, tu.multiplyScalar(s), tv.multiplyScalar(s), nrmOf, ao, [0.51, 0.01, 0.99, 0.99], false);
    }
    return g.build();
  }
  const gShrubs = group('shrubs');
  // kinds 0-4: clipped shrubs, knee high (dark hedge, olive, yellow-green Tecoma, silver Leucophyllum, deep green)
  // kinds 5-8: groundcover and flowers, ankle high (green, red, white / pink, yellow)
  const SHRUB = [['#4a7a34', 0.55], ['#6a8a3a', 0.58], ['#8ea640', 0.58], ['#a4b08e', 0.52], ['#3f7030', 0.58]];
  const shrubMat = sway(leafMat(greyShrub, { roughness: 0.85 }), 0.05, 0.2);
  const tall = park.shrubs.filter((p) => p[2] < 5), low = park.shrubs.filter((p) => p[2] >= 5);
  const tallGeo = mound(coarse ? 9 : 24, 0.45);
  // instanced in 50 m chunks: chunks outside the view are not drawn at all
  function chunked(geo, mat, list, place, parent) {
    const cells = new Map();
    list.forEach((it) => { const k = `${Math.floor(it[0] / 50)},${Math.floor(it[1] / 50)}`; if (!cells.has(k)) cells.set(k, []); cells.get(k).push(it); });
    for (const items of cells.values()) {
      const im = new THREE.InstancedMesh(geo, mat, items.length);
      items.forEach((it, i) => { place(it, im, i); tmp.updateMatrix(); im.setMatrixAt(i, tmp.matrix); });
      im.boundingSphere = null; im.computeBoundingSphere();
      im.castShadow = false; im.receiveShadow = true; parent.add(im);
    }
  }
  chunked(tallGeo, shrubMat, tall, ([x, z, k], im, i) => {
    const s = SHRUB[k][1] * (0.85 + rnd() * 0.3);
    tmp.position.set(x, yAt(x, z), z); tmp.rotation.set(0, rnd() * 6.3, 0); tmp.scale.set(s, 0.55 + rnd() * 0.2, s * (0.85 + rnd() * 0.3));
    im.setColorAt(i, col.set(SHRUB[k][0]).multiplyScalar(1.45 + (rnd() - 0.5) * 0.15));
  }, gShrubs);
  const lowGeo = mound(coarse ? 7 : 18, 0.25, 1);
  for (const k of [5, 6, 7, 8]) {
    const mine = low.filter((p) => p[2] === k);
    if (!mine.length) continue;
    chunked(lowGeo, sway(leafMat(LOWTEX[k], { roughness: 0.9 }), 0.06, 0.05), mine, ([x, z], im, i) => {
      const s = 0.42 + rnd() * 0.14;
      tmp.position.set(x, yAt(x, z), z); tmp.rotation.set(0, rnd() * 6.3, 0); tmp.scale.set(s, 0.2 + rnd() * 0.08, s * (0.85 + rnd() * 0.3));
      im.setColorAt(i, col.setRGB(1, 1, 1).multiplyScalar(0.92 + rnd() * 0.16));
    }, gShrubs);
  }
  return { trees, gTrees, gShrubs };
}
