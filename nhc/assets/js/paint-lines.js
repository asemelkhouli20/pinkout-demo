// Painted lines that stay straight and sharp close up (client, 3 Dec 2026: "WTF is this", jagged lines everywhere).
// The ground's surface map has 6 cm cells, so every painted line in it (road dashes, parking bays, the pitch and padel
// markings) and the drawing's kerb lines showed in stair-steps and broken pieces as soon as the camera came near.
// Now:
//  - white paint (surface 16) is taken out of the surface map and drawn again as smooth flat strips: each mark, or each
//    1.5 m piece of a long one, is measured (its centre, direction, length and width) and becomes one rectangle;
//  - the drawing's kerb lines (surface 17) go: the real kerbs are built along the paving outlines (beds-true.js), and
//    these lay beside them as grey shards;
//  - the pitch and padel courts get their markings as true lines and circles (courtLines).
// The colour picture keeps the white paint, so far away (where the picture takes over) nothing changes.

const PAINT = 16, KERB = 17;
const HIGH = new Set([1, 2, 4, 15, 11, 13, 14]);   // raised paving and the courts on it: their top is at 0

// one tile: fix the surface map (and, for the kerb lines, the colour picture) in place; returns the paint strips
// as [cx, cz, dirX, dirZ, length, width, raised]
export function liftPaint(colour, ids, x0, z0, w, d, { courts = [] } = {}) {
  if (!ids || !colour || colour.width !== ids.width || colour.height !== ids.height) return null;
  const W = ids.width, H = ids.height, kx = W / w, kz = H / d, N = W * H;
  const ig = ids.getContext('2d', { willReadFrequently: true }), cg = colour.getContext('2d', { willReadFrequently: true });
  const I = ig.getImageData(0, 0, W, H), C = cg.getImageData(0, 0, W, H), id = I.data, col = C.data;
  const erase = new Uint8Array(N);        // 1: take the neighbour's surface; 2: and its colour too
  const inCourt = courts.map((c) => {
    const ca = Math.cos(c.angle), sa = Math.sin(c.angle);
    return (x, z) => { const dx = x - c.x, dz = z - c.z, a = dx * ca + dz * sa, b = -dx * sa + dz * ca; return Math.abs(a) < c.w / 2 + 0.6 && Math.abs(b) < c.l / 2 + 0.6; };
  });
  const wx = (i) => x0 + (i + 0.5) / kx, wz = (j) => z0 + (j + 0.5) / kz;
  for (let k = 0; k < N; k++) if (id[k * 4] === KERB) erase[k] = 2;

  // the white marks, one connected piece at a time
  const seen = new Uint8Array(N), strips = [], stack = [], px = [];
  for (let k0 = 0; k0 < N; k0++) {
    if (seen[k0] || id[k0 * 4] !== PAINT) continue;
    px.length = 0; stack.push(k0); seen[k0] = 1;
    while (stack.length) {
      const k = stack.pop(); px.push(k);
      const i = k % W, j = (k - i) / W;
      for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
        const ii = i + a, jj = j + b; if ((a || b) && ii >= 0 && jj >= 0 && ii < W && jj < H) { const q = jj * W + ii; if (!seen[q] && id[q * 4] === PAINT) { seen[q] = 1; stack.push(q); } }
      }
    }
    // on the courts the lines are drawn as true lines (courtLines): here they only leave the map
    const k = px[px.length >> 1], ci = k % W, cj = (k - ci) / W;
    if (inCourt.some((f) => f(wx(ci), wz(cj)))) { for (const q of px) erase[q] = 1; continue; }
    fitPiece(px.slice(), W, strips, erase);
  }
  // each marked cell takes the surface (and where asked, the colour) of the nearest cell that is not a line
  const owner = new Int32Array(N).fill(-1), queue = [];
  for (let k = 0; k < N; k++) {
    if (!erase[k]) continue;
    const i = k % W;
    for (const q of [k - 1, k + 1, k - W, k + W]) {
      if (q < 0 || q >= N || (q === k - 1 && i === 0) || (q === k + 1 && i === W - 1)) continue;
      if (!erase[q] && id[q * 4] !== PAINT && id[q * 4] !== KERB) { owner[k] = q; queue.push(k); break; }
    }
  }
  for (let h = 0; h < queue.length; h++) {
    const k = queue[h], i = k % W;
    for (const q of [k - 1, k + 1, k - W, k + W]) {
      if (q < 0 || q >= N || (q === k - 1 && i === 0) || (q === k + 1 && i === W - 1)) continue;
      if (erase[q] && owner[q] < 0) { owner[q] = owner[k]; queue.push(q); }
    }
  }
  let changed = 0;
  for (let k = 0; k < N; k++) {
    const o = owner[k]; if (o < 0) continue;
    id[k * 4] = id[k * 4 + 1] = id[k * 4 + 2] = id[o * 4];
    if (erase[k] === 2) { col[k * 4] = col[o * 4]; col[k * 4 + 1] = col[o * 4 + 1]; col[k * 4 + 2] = col[o * 4 + 2]; }
    changed++;
  }
  if (changed) { ig.putImageData(I, 0, 0); cg.putImageData(C, 0, 0); }
  // into metres; a strip on the raised paving or a court sits at its top, one on the road at the low ground
  return strips.map(([ci, cj, ux, uz, len, wid, at]) => {
    const raised = HIGH.has(id[at * 4]);
    const dx = ux / kx, dz = uz / kz, l = Math.hypot(dx, dz) || 1;
    return [x0 + (ci + 0.5) / kx, z0 + (cj + 0.5) / kz, dx / l, dz / l, len / kx, wid / kx, raised];
  });
}

// one connected piece of paint: a single rectangle if it is one; otherwise (an L at a bay's corner, a T, a row of bays
// on its back line, a long curved edge line) its straight strokes are found one by one: the direction and offset where
// most of its cells line up in a band 3 cells wide, cut into runs along that band, each run fitted as a rectangle.
// What fits no thin strip (a painted arrow, a blot) stays in the map as it was
function fitPiece(px, W, strips, erase) {
  const fit = (list) => {
    let mi = 0, mj = 0; for (const k of list) { const i = k % W; mi += i; mj += (k - i) / W; }
    mi /= list.length; mj /= list.length;
    let xx = 0, zz = 0, xz = 0;
    for (const k of list) { const i = k % W, a = i - mi, b = (k - i) / W - mj; xx += a * a; zz += b * b; xz += a * b; }
    const th = 0.5 * Math.atan2(2 * xz, xx - zz), ux = Math.cos(th), uz = Math.sin(th);
    let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
    for (const k of list) { const i = k % W, a = i - mi, b = (k - i) / W - mj, u = a * ux + b * uz, v = -a * uz + b * ux; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    const len = u1 - u0 + 1, span = v1 - v0 + 1, wid = list.length / len;
    return { mi, mj, ux, uz, u0, u1, v0, v1, len, span, wid, fill: list.length / (len * span) };
  };
  const take = (list, f) => {
    if (f.wid > 6 || f.len < 2.5 || f.fill < 0.5 || f.span > f.wid + 2.6) return false;
    const uc = (f.u0 + f.u1) / 2, vc = (f.v0 + f.v1) / 2;
    strips.push([f.mi + uc * f.ux - vc * f.uz, f.mj + uc * f.uz + vc * f.ux, f.ux, f.uz, f.len, Math.max(1.4, f.wid), list[list.length >> 1]]);
    for (const k of list) erase[k] = 1;
    return true;
  };
  if (take(px, fit(px))) return;
  let left = px;
  const ci = left.reduce((s, k) => s + (k % W), 0) / left.length, cj = left.reduce((s, k) => s + Math.floor(k / W), 0) / left.length;
  const I = Float32Array.from(left, (k) => (k % W) - ci), J = Float32Array.from(left, (k) => Math.floor(k / W) - cj);
  let idx = left.map((_, n) => n);
  let RR = 2; for (let n = 0; n < I.length; n++) RR = Math.max(RR, Math.ceil(Math.hypot(I[n], J[n])) + 2);
  const hist = new Int32Array(2 * RR + 1);
  // the band (direction, offset) holding most cells
  const best = (ids, from, to, step) => {
    let top = { c: -1 };
    for (let th = from; th < to; th += step) {
      const ux = Math.cos(th), uz = Math.sin(th); hist.fill(0);
      for (const n of ids) hist[Math.round(-I[n] * uz + J[n] * ux) + RR]++;
      for (let v = 1; v < hist.length - 1; v++) { const c = hist[v - 1] + hist[v] + hist[v + 1]; if (c > top.c) top = { c, th, v: v - RR }; }
    }
    return top;
  };
  for (let round = 0; round < 60 && idx.length >= 6; round++) {
    const rough = best(idx, 0, Math.PI, Math.PI / 60), b = best(idx, rough.th - Math.PI / 60, rough.th + Math.PI / 60, Math.PI / 720);
    const ux = Math.cos(b.th), uz = Math.sin(b.th);
    const band = idx.filter((n) => Math.abs(-I[n] * uz + J[n] * ux - b.v) <= 2.2).sort((m, n) => (I[m] * ux + J[m] * uz) - (I[n] * ux + J[n] * uz));
    if (band.length < 6) break;
    // runs along the band (a gap of more than 2 cells ends one)
    const runs = []; let run = [band[0]];
    for (let q = 1; q < band.length; q++) {
      const du = (I[band[q]] - I[band[q - 1]]) * ux + (J[band[q]] - J[band[q - 1]]) * uz;
      if (du > 2) { runs.push(run); run = []; }
      run.push(band[q]);
    }
    runs.push(run);
    let any = false;
    for (const r of runs) {
      if (r.length < 5) continue;
      // a long run that bends (a curved edge line) is cut into 1.5 m pieces
      const pieces = [];
      for (let q = 0; q < r.length; q += 1) { const n = Math.floor(((I[r[q]] - I[r[0]]) * ux + (J[r[q]] - J[r[0]]) * uz) / 24); (pieces[n] ||= []).push(r[q]); }
      for (const piece of pieces) if (piece?.length >= 5 && take(piece.map((n) => left[n]), fit(piece.map((n) => left[n])))) any = true;
    }
    const gone = new Set(band);
    idx = idx.filter((n) => !gone.has(n));
    if (!any && round > 6) break;
  }
}

// the markings of the 5-a-side pitch and the padel courts, as measured on the drawing (12 cm and 5 cm lines)
export function courtLines(THREE, { pitch, padel = [] }, y = 0) {
  const pos = [];
  const strip = (c, a0, b0, a1, b1, wd) => {
    const ca = Math.cos(c.angle), sa = Math.sin(c.angle), P = (a, b) => [c.x + ca * a - sa * b, c.z + sa * a + ca * b];
    const L = Math.hypot(a1 - a0, b1 - b0) || 1, na = -(b1 - b0) / L * wd / 2, nb = (a1 - a0) / L * wd / 2;
    // the ends reach half a width past the points, so lines meet at the corners without a notch
    const ea = (a1 - a0) / L * wd / 2, eb = (b1 - b0) / L * wd / 2;
    const p = [P(a0 - ea + na, b0 - eb + nb), P(a1 + ea + na, b1 + eb + nb), P(a1 + ea - na, b1 + eb - nb), P(a0 - ea - na, b0 - eb - nb)];
    for (const t of [[0, 1, 2], [0, 2, 3]]) for (const q of t) pos.push(p[q][0], y, p[q][1]);
  };
  const ring = (c, a, b, r, wd, from = 0, to = Math.PI * 2, n = 72) => {
    const ca = Math.cos(c.angle), sa = Math.sin(c.angle), P = (u, v) => [c.x + ca * u - sa * v, c.z + sa * u + ca * v];
    for (let k = 0; k < n; k++) {
      const t0 = from + (to - from) * k / n, t1 = from + (to - from) * (k + 1) / n;
      const q = [[r - wd / 2, t0], [r + wd / 2, t0], [r + wd / 2, t1], [r - wd / 2, t1]].map(([rr, t]) => P(a + Math.cos(t) * rr, b + Math.sin(t) * rr));
      for (const t of [[0, 1, 2], [0, 2, 3]]) for (const i of t) pos.push(q[i][0], y, q[i][1]);
    }
  };
  const box = (c, a, b, wd) => { strip(c, -a, -b, a, -b, wd); strip(c, a, -b, a, b, wd); strip(c, a, b, -a, b, wd); strip(c, -a, b, -a, -b, wd); };
  if (pitch) {
    const A = 7.2, B = 13.7, wd = 0.12;
    box(pitch, A, B, wd);
    strip(pitch, -A, 0, A, 0, wd);
    ring(pitch, 0, 0, 3, wd);
    ring(pitch, 0, 0, 0.11, 0.22, 0, Math.PI * 2, 16);             // the centre spot
    for (const s of [-1, 1]) {                                      // the goal areas, 7.2 m wide and 3.8 m deep
      strip(pitch, -3.6, s * B, -3.6, s * (B - 3.8), wd); strip(pitch, -3.6, s * (B - 3.8), 3.6, s * (B - 3.8), wd); strip(pitch, 3.6, s * (B - 3.8), 3.6, s * B, wd);
      ring(pitch, 0, s * (B - 2.6), 0.1, 0.2, 0, Math.PI * 2, 12);  // the penalty spot
    }
  }
  for (const c of padel) {
    const A = c.w / 2 - 0.05, B = c.l / 2 - 0.05, S = 6.95, wd = 0.05;
    box(c, A, B, wd);
    for (const s of [-1, 1]) strip(c, -A, s * S, A, s * S, wd);
    strip(c, 0, -S - 0.2, 0, S + 0.2, wd);                          // the centre line, 20 cm past the service lines
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, k) => (k % 3 === 1 ? 1 : 0)), 3));
  return fixWinding(g);
}

// flat strips from liftPaint as one mesh geometry
export function paintGeometry(THREE, strips, lowY) {
  const pos = [];
  for (const [cx, cz, ux, uz, len, wid, raised] of strips) {
    const y = raised ? 0.004 : lowY + 0.004, hl = len / 2 + 0.015, hw = wid / 2;
    const P = (a, b) => [cx + ux * a - uz * b, cz + uz * a + ux * b];
    const p = [P(-hl, -hw), P(hl, -hw), P(hl, hw), P(-hl, hw)];
    for (const t of [[0, 1, 2], [0, 2, 3]]) for (const q of t) pos.push(p[q][0], y, p[q][1]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, k) => (k % 3 === 1 ? 1 : 0)), 3));
  return fixWinding(g);
}

// every triangle faces the sky, whichever way it was wound
function fixWinding(g) {
  const p = g.attributes.position.array;
  for (let t = 0; t < p.length; t += 9) {
    const ax = p[t], az = p[t + 2], bx = p[t + 3], bz = p[t + 5], cx = p[t + 6], cz = p[t + 8];
    if ((bz - az) * (cx - ax) - (bx - ax) * (cz - az) < 0) for (let k = 0; k < 3; k++) { const s = p[t + 3 + k]; p[t + 3 + k] = p[t + 6 + k]; p[t + 6 + k] = s; }
  }
  return g;
}

// Painted lines as thin geometry shimmer once they get thinner than a pixel: a far line is hit by one of the four
// antialiasing samples in one frame and by none in the next, so it flashes as the camera moves (client, 4 Dec: «خط
// في الطريق يرعش مع الحركة»). This fades a line in step with how much of a pixel it can cover, so a far line
// becomes a steady faint stroke (the ground picture underneath still carries the paint, filtered) and a near line is
// untouched. width: the narrowest line drawn with this material, in metres. Keeps any earlier shader patch.
export function fadeThin(m, width = 0.15) {
  const prev = m.onBeforeCompile, prevKey = m.customProgramCacheKey;
  m.transparent = true;
  m.onBeforeCompile = (sh, r) => {
    prev?.call(m, sh, r);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vThinXZ;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n{ vec4 tp = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n  tp = instanceMatrix * tp;\n#endif\n  vThinXZ = (modelMatrix * tp).xz; }');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vThinXZ;')
      .replace('#include <color_fragment>', `#include <color_fragment>
{ vec2 tdx = dFdx(vThinXZ), tdy = dFdy(vThinXZ);
  float foot = sqrt(length(tdx) * length(tdy)) * 1.2;          // the side of one pixel on the ground, in metres
  diffuseColor.a *= clamp(${width.toFixed(3)} / max(foot, 1e-5), 0.0, 1.0); }`);
  };
  m.customProgramCacheKey = () => (prevKey ? prevKey.call(m) : '') + '|thin' + width;
  return m;
}
