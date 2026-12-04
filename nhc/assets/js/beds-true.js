// Beds, lawns and paving that meet cleanly (client, 2 Dec 2026: "the beds are not right — fix them all").
// The painted ground (a picture of the drawing, 6 cm pixels) and the raised paving (vector outlines) did not agree: soil
// and plants showed in stair-steps on the paving's edge, paving showed inside the beds, and the drawing's kerbs were
// broken pieces. Now:
//  - the picture is made to agree with the outlines: on the paving only paving shows, in the beds only soil / plants /
//    lawn (each wrong pixel takes the nearest right one);
//  - every edge of the paving gets one continuous precast kerb, built along the outline itself;
//  - of the drawing's kerbs only those that separate lawn from beds (away from any paving edge) stay, and no stubs.

const HIGH = new Set([1, 2, 4, 15]);                 // plot stone, pavers, stamped stone, plaza slabs: the raised paving
const LOW = new Set([0, 3, 6, 7, 8, 9, 10]);         // asphalt, sand, pebbles, lawn, groundcover, mulch, flowers (the pitch's turf, 14, stays where it is: it lies inside a paving outline)

// offsets sorted by distance, for "nearest pixel of the right kind"
const RAD = 18;
const SPIRAL = (() => { const o = []; for (let j = -RAD; j <= RAD; j++) for (let i = -RAD; i <= RAD; i++) if (i * i + j * j <= RAD * RAD && (i || j)) o.push([i, j, i * i + j * j]); return o.sort((a, b) => a[2] - b[2]); })();

const tracePath = (g, shapes, px) => {
  g.beginPath();
  for (const shape of shapes) for (const r of shape) {
    for (let k = 0; k < r.length; k += 2) { const [x, y] = px(r[k], r[k + 1]); if (k) g.lineTo(x, y); else g.moveTo(x, y); }
    g.closePath();
  }
};

// make one ground tile's picture and surface map agree with the raised paving (shapes: [[ext, ...holes] flat rings])
export function agreeWithPaving(colour, ids, x0, z0, w, d, shapes) {
  if (!ids || !shapes.length) return false;
  const W = ids.width, H = ids.height, kx = W / w, kz = H / d;
  if (colour.width !== W || colour.height !== H) return false;
  const m = document.createElement('canvas'); m.width = W; m.height = H;
  const mg = m.getContext('2d', { willReadFrequently: true });
  mg.fillStyle = '#fff'; tracePath(mg, shapes, (x, z) => [(x - x0) * kx, (z - z0) * kz]); mg.fill('evenodd');
  const raised = mg.getImageData(0, 0, W, H).data;
  const ig = ids.getContext('2d', { willReadFrequently: true }), cg = colour.getContext('2d', { willReadFrequently: true });
  const I = ig.getImageData(0, 0, W, H), C = cg.getImageData(0, 0, W, H);
  const id0 = new Uint8Array(W * H), col0 = new Uint8ClampedArray(C.data);
  for (let k = 0; k < W * H; k++) id0[k] = I.data[k * 4];
  let changed = 0;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const k = j * W + i, up = raised[k * 4] > 127, id = id0[k];
    const wrong = up ? LOW.has(id) : HIGH.has(id);
    if (!wrong) continue;
    const want = up ? HIGH : LOW;
    let src = -1;
    for (const [a, b] of SPIRAL) {
      const ii = i + a, jj = j + b; if (ii < 0 || jj < 0 || ii >= W || jj >= H) continue;
      const q = jj * W + ii; if ((raised[q * 4] > 127) === up && want.has(id0[q])) { src = q; break; }
    }
    const nid = src >= 0 ? id0[src] : up ? 4 : 9;
    I.data[k * 4] = I.data[k * 4 + 1] = I.data[k * 4 + 2] = nid;
    if (src >= 0) { C.data[k * 4] = col0[src * 4]; C.data[k * 4 + 1] = col0[src * 4 + 1]; C.data[k * 4 + 2] = col0[src * 4 + 2]; }
    else if (up) { C.data[k * 4] = 211; C.data[k * 4 + 1] = 199; C.data[k * 4 + 2] = 172; }
    else { C.data[k * 4] = 79; C.data[k * 4 + 1] = 63; C.data[k * 4 + 2] = 46; }
    changed++;
  }
  if (changed) { ig.putImageData(I, 0, 0); cg.putImageData(C, 0, 0); }
  return changed > 0;
}

// a continuous precast kerb (15 cm, top 2.5 cm proud of the paving) along every outline of the raised paving, except
// along the cuts between ground tiles and across the red track
export function kerbsAlongPaving(THREE, tops, { lowY, R, cuts = [], skip = () => false }) {
  const pos = [], uv = [], idx = [];
  // where the paving is (all pieces): an edge with paving on both sides (two pieces meeting) gets no kerb
  const PX = 8, MW = Math.ceil((R.x1 - R.x0) * PX), MH = Math.ceil((R.z1 - R.z0) * PX);
  const mc = document.createElement('canvas'); mc.width = MW; mc.height = MH;
  const mg = mc.getContext('2d', { willReadFrequently: true }); mg.fillStyle = '#fff';
  for (const t of tops) for (const shape of t.polys) { tracePath(mg, [shape], (x, z) => [(x - R.x0) * PX, (z - R.z0) * PX]); mg.fill('evenodd'); }
  const MD = mg.getImageData(0, 0, MW, MH).data;
  const paved = (x, z) => { const i = Math.floor((x - R.x0) * PX), j = Math.floor((z - R.z0) * PX); return i >= 0 && j >= 0 && i < MW && j < MH && MD[(j * MW + i) * 4] > 127; };
  const TOP = 0.025, IN = 0.13, OUT = 0.02;
  const onCut = (ax, az, bx, bz) => cuts.some(([axis, v]) => (axis === 'x' ? Math.abs(ax - v) < 0.03 && Math.abs(bx - v) < 0.03 : Math.abs(az - v) < 0.03 && Math.abs(bz - v) < 0.03));
  // every face carries its own normal. (It used to share vertices between a face and its back and let three.js
  // average them: the two cancelled, and what was left pointed anywhere, so the kerb was lit in random light and dark
  // pieces, with black triangles — the "broken kerb" of the client's photos, 3 Dec 2026)
  const nrm = [];
  const quad = (a, b, c, d, ua, ub, va, vb, nn) => { const n = pos.length / 3; pos.push(...a, ...b, ...c, ...d); uv.push(ua, va, ub, va, ub, vb, ua, vb); for (let q = 0; q < 4; q++) nrm.push(...nn); idx.push(n, n + 1, n + 2, n, n + 2, n + 3, n, n + 2, n + 1, n, n + 3, n + 2); };
  const unit = (x, z) => { const l = Math.hypot(x, z) || 1; return [x / l, 0, z / l]; };
  for (const t of tops) for (const shape of t.polys) shape.forEach((flat, ri) => {
    // thin the ring to points at least 12 cm apart (the outlines arrive very dense), then smooth it once: the traced
    // outlines zig-zag by a centimetre or two, which a kerb's straight top shows as kinks
    let P = [];
    for (let k = 0; k < flat.length; k += 2) { const p = [flat[k], flat[k + 1]]; if (!P.length || Math.hypot(p[0] - P.at(-1)[0], p[1] - P.at(-1)[1]) > 0.12) P.push(p); }
    if (P.length > 2 && Math.hypot(P[0][0] - P.at(-1)[0], P[0][1] - P.at(-1)[1]) < 0.06) P.pop();
    const n = P.length; if (n < 3) return;
    P = P.map((p, k) => {
      const a = P[(k - 1 + n) % n], c = P[(k + 1) % n], turn = Math.abs(Math.atan2((p[0] - a[0]) * (c[1] - p[1]) - (p[1] - a[1]) * (c[0] - p[0]), (p[0] - a[0]) * (c[0] - p[0]) + (p[1] - a[1]) * (c[1] - p[1])));
      return turn > 1.0 ? p : [p[0] * 0.5 + (a[0] + c[0]) * 0.25, p[1] * 0.5 + (a[1] + c[1]) * 0.25];   // real corners stay corners
    });
    let A = 0; for (let k = 0; k < n; k++) { const [ax, az] = P[k], [bx, bz] = P[(k + 1) % n]; A += ax * bz - bx * az; }
    const s = (ri === 0 ? 1 : -1) * Math.sign(A || 1);   // the left normal times s points into the paving
    const N = P.map((_, k) => {
      const [ax, az] = P[(k - 1 + n) % n], [bx, bz] = P[k], [cx, cz] = P[(k + 1) % n];
      let n1x = -(bz - az), n1z = bx - ax, l1 = Math.hypot(n1x, n1z) || 1; n1x /= l1; n1z /= l1;
      let n2x = -(cz - bz), n2z = cx - bx, l2 = Math.hypot(n2x, n2z) || 1; n2x /= l2; n2z /= l2;
      let mx = n1x + n2x, mz = n1z + n2z; const ml = Math.hypot(mx, mz) || 1; mx /= ml; mz /= ml;
      const miter = Math.min(1.6, 1 / Math.max(0.62, mx * n1x + mz * n1z));
      return [mx * miter * s, mz * miter * s];
    });
    // which edges get a kerb; then gaps under 40 cm are closed and pieces under 70 cm dropped (they read as shards)
    const len = P.map((p, k) => Math.hypot(P[(k + 1) % n][0] - p[0], P[(k + 1) % n][1] - p[1]));
    const cut = P.map((p, k) => onCut(p[0], p[1], P[(k + 1) % n][0], P[(k + 1) % n][1]));
    const on = P.map((p, k) => {
      const k2 = (k + 1) % n, [ax, az] = p, [bx, bz] = P[k2];
      const mx = (ax + bx) / 2, mz = (az + bz) / 2, nx = (N[k][0] + N[k2][0]) / 2, nz = (N[k][1] + N[k2][1]) / 2;
      const outside = paved(mx - nx * 0.3, mz - nz * 0.3) && paved(mx - nx * 0.5, mz - nz * 0.5);   // more paving beyond this edge
      return !(outside || cut[k] || skip(mx, mz));
    });
    const runsOf = () => {
      const start = on.findIndex((v, k) => v !== on[(k - 1 + n) % n]);
      if (start < 0) return [{ v: on[0], ks: P.map((_, k) => k), l: len.reduce((x, y) => x + y, 0), whole: true }];
      const out = []; let cur = null;
      for (let q = 0; q < n; q++) { const k = (start + q) % n; if (!cur || cur.v !== on[k]) { cur = { v: on[k], ks: [], l: 0 }; out.push(cur); } cur.ks.push(k); cur.l += len[k]; }
      return out;
    };
    for (const r of runsOf()) if (!r.v && !r.whole && r.l < 0.4 && !r.ks.some((k) => cut[k])) for (const k of r.ks) on[k] = true;
    for (const r of runsOf()) if (r.v && !r.whole && r.l < 0.7) for (const k of r.ks) on[k] = false;
    let run = 0;
    const o = (p, nn, dd) => [p[0] - nn[0] * dd, p[1] - nn[1] * dd];
    for (let k = 0; k < n; k++) {
      const k2 = (k + 1) % n, [ax, az] = P[k], [bx, bz] = P[k2];
      if (!on[k]) { run += len[k]; continue; }
      const aO = o(P[k], N[k], OUT), bO = o(P[k2], N[k2], OUT), aI = o(P[k], N[k], -IN), bI = o(P[k2], N[k2], -IN);
      const u0 = run, u1 = run + len[k]; run = u1;
      const out = unit(-(N[k][0] + N[k2][0]), -(N[k][1] + N[k2][1])), inw = [-out[0], 0, -out[2]];
      quad([aO[0], TOP, aO[1]], [bO[0], TOP, bO[1]], [bI[0], TOP, bI[1]], [aI[0], TOP, aI[1]], u0, u1, 0, 0.15, [0, 1, 0]);   // top
      quad([aO[0], lowY, aO[1]], [bO[0], lowY, bO[1]], [bO[0], TOP, bO[1]], [aO[0], TOP, aO[1]], u0, u1, 0.15, 0.32, out); // face to the bed
      quad([aI[0], TOP, aI[1]], [bI[0], TOP, bI[1]], [bI[0], 0, bI[1]], [aI[0], 0, aI[1]], u0, u1, 0.32, 0.35, inw);      // lip over the paving
      // a squared-off end where the kerb stops
      if (!on[(k - 1 + n) % n]) quad([aO[0], lowY, aO[1]], [aI[0], 0, aI[1]], [aI[0], TOP, aI[1]], [aO[0], TOP, aO[1]], 0, 0.15, 0, 0.17, unit(ax - bx, az - bz));
      if (!on[k2]) quad([bO[0], lowY, bO[1]], [bI[0], 0, bI[1]], [bI[0], TOP, bI[1]], [bO[0], TOP, bO[1]], 0, 0.15, 0, 0.17, unit(bx - ax, bz - az));
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setIndex(idx);
  return g;
}

// which of the drawing's kerb shapes to keep: those between lawn and beds, well away from any paving edge, not stubs
export function keepDrawnKerb(R, tops) {
  const PX = 4, W = Math.ceil((R.x1 - R.x0) * PX), H = Math.ceil((R.z1 - R.z0) * PX);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.strokeStyle = '#fff'; g.lineWidth = 0.8 * PX;
  for (const t of tops) for (const shape of t.polys) { tracePath(g, [shape], (x, z) => [(x - R.x0) * PX, (z - R.z0) * PX]); g.stroke(); }
  const D = g.getImageData(0, 0, W, H).data;
  const near = (x, z) => { const i = Math.floor((x - R.x0) * PX), j = Math.floor((z - R.z0) * PX); return i >= 0 && j >= 0 && i < W && j < H && D[(j * W + i) * 4] > 127; };
  return (shape) => {
    const r = shape[0]; let per = 0, hit = 0, n = 0;
    for (let k = 2; k < r.length; k += 2) per += Math.hypot(r[k] - r[k - 2], r[k + 1] - r[k - 1]);
    for (let k = 0; k < r.length; k += 8) { n++; if (near(r[k], r[k + 1])) hit++; }
    return per > 2.5 && hit / Math.max(1, n) < 0.4;
  };
}
