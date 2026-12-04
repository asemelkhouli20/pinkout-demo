// The red jogging track as built: one closed loop of constant width along a smooth line (client, 2 Dec 2026: "the track
// is straight and clean, no wiggles, no pavement cutting it"). The drawing's traced centre line wobbles by a few tens of
// centimetres, and the kerbs, paving and beds drawn beside it wobble with it. So the line is smoothed, and everything
// next to it (kerbs, paving slabs, the painted ground, the levels, furniture and planting) is moved by the same amount:
// the displacement of the line, fading out over a few metres. Leftover red paint outside the new track is painted over,
// and nothing stands on the track.

const STEP = 0.5;       // resampling of the line (m)
const SIGMA = 2.5;      // smoothing (m): removes wobble shorter than ~10 m, keeps the bends
const FULL = 1.6, FADE = 4.2;   // metres beyond the track edge where the move is whole, and where it has faded out
const GRID = 2;         // displacement field resolution (cells per metre)

const resample = (L, closed) => {
  const P = closed ? [...L, L[0]] : L, out = [P[0].slice()];
  let carry = 0;
  for (let k = 1; k < P.length; k++) {
    const [ax, az] = P[k - 1], [bx, bz] = P[k], len = Math.hypot(bx - ax, bz - az);
    let t = STEP - carry;
    while (t <= len) { out.push([ax + (bx - ax) * t / len, az + (bz - az) * t / len]); t += STEP; }
    carry = len - (t - STEP);
  }
  if (closed) { const [fx, fz] = out[0], [lx, lz] = out.at(-1); if (Math.hypot(fx - lx, fz - lz) < STEP * 0.5) out.pop(); }
  else if (Math.hypot(out.at(-1)[0] - P.at(-1)[0], out.at(-1)[1] - P.at(-1)[1]) > 0.05) out.push(P.at(-1).slice());
  return out;
};
const smooth = (O, closed) => {
  const n = O.length, s = SIGMA / STEP, R = Math.ceil(s * 3), W = [];
  for (let r = -R; r <= R; r++) W.push(Math.exp(-(r * r) / (2 * s * s)));
  return O.map((_, k) => {
    if (!closed && (k < 2 || k > n - 3)) return O[k].slice();
    let x = 0, z = 0, sw = 0;
    for (let r = -R; r <= R; r++) {
      let q = k + r;
      if (closed) q = (q + n) % n; else if (q < 0 || q >= n) continue;
      const w = W[r + R]; x += O[q][0] * w; z += O[q][1] * w; sw += w;
    }
    return [x / sw, z / sw];
  });
};
// nearest point on a polyline (segment hash for speed): returns [distance, segment index, t]
const nearestOf = (L, closed) => {
  const C = 4, cells = new Map(), segs = closed ? L.length : L.length - 1;
  for (let k = 0; k < segs; k++) {
    const [ax, az] = L[k], [bx, bz] = L[(k + 1) % L.length];
    for (let i = Math.floor(Math.min(ax, bx) / C); i <= Math.floor(Math.max(ax, bx) / C); i++)
      for (let j = Math.floor(Math.min(az, bz) / C); j <= Math.floor(Math.max(az, bz) / C); j++) { const key = i * 100003 + j; if (!cells.has(key)) cells.set(key, []); cells.get(key).push(k); }
  }
  return (x, z, reach = 1) => {
    let best = [1e9, -1, 0]; const ci = Math.floor(x / C), cj = Math.floor(z / C);
    for (let a = -reach; a <= reach; a++) for (let b = -reach; b <= reach; b++) for (const k of cells.get((ci + a) * 100003 + cj + b) || []) {
      const [ax, az] = L[k], [bx, bz] = L[(k + 1) % L.length], dx = bx - ax, dz = bz - az;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
      const d = Math.hypot(ax + dx * t - x, az + dz * t - z);
      if (d < best[0]) best = [d, k, t];
    }
    return best;
  };
};

export function trueTrack(park, keep = () => false) {
  const PV = park.paving, R = park.region;
  if (!PV?.lanes?.length) return;
  const hw = (PV.trackW || 2.62) / 2;
  const isNorth = (L) => Math.max(...L.map((p) => p[1])) < -135;   // the pale walking street, not the track
  const loops = PV.lanes.filter((L) => !isNorth(L));
  // one loop: join the pieces end to start where they meet within 12 m (the drawing stops the track at the plaza by the
  // sales centre, the track itself runs on)
  let L = loops.sort((a, b) => b.length - a.length)[0];
  const gap = Math.hypot(L[0][0] - L.at(-1)[0], L[0][1] - L.at(-1)[1]);
  const closed = gap < 12;
  const O = resample(L, closed), Sm = smooth(O, closed);
  // where the track was already rebuilt from the photos (round the fitness court, fitness-court.js) it stays exactly
  // where it is: the strip, bed and seat built along it follow it. The change from kept to smoothed is feathered
  const keepW = smooth(O.map(([x, z]) => [keep(x, z) ? 0 : 1, 0]), closed).map((p) => p[0]);
  const S = O.map((p, k) => [p[0] + (Sm[k][0] - p[0]) * keepW[k], p[1] + (Sm[k][1] - p[1]) * keepW[k]]);
  PV.lanes = [...PV.lanes.filter((x) => x !== L && isNorth(x)).map((x) => smooth(resample(x, false), false)), closed ? [...S, S[0]] : S];
  park.trackLine = { line: S, closed, hw };

  // the displacement field: how far the line moved, beside it
  const nearO = nearestOf(O, closed), nearS = nearestOf(S, closed);
  const gw = Math.ceil((R.x1 - R.x0) * GRID), gh = Math.ceil((R.z1 - R.z0) * GRID);
  const DX = new Float32Array(gw * gh), DZ = new Float32Array(gw * gh), DS = new Float32Array(gw * gh).fill(99);
  let xa = 1e9, xb = -1e9, za = 1e9, zb = -1e9;
  O.forEach(([x, z]) => { xa = Math.min(xa, x); xb = Math.max(xb, x); za = Math.min(za, z); zb = Math.max(zb, z); });
  const pad = hw + FADE + 1;
  for (let j = Math.max(0, Math.floor((za - pad - R.z0) * GRID)); j < Math.min(gh, Math.ceil((zb + pad - R.z0) * GRID)); j++)
    for (let i = Math.max(0, Math.floor((xa - pad - R.x0) * GRID)); i < Math.min(gw, Math.ceil((xb + pad - R.x0) * GRID)); i++) {
      const x = R.x0 + i / GRID, z = R.z0 + j / GRID;
      const [d, k, t] = nearO(x, z, 2);
      if (d > hw + FADE) continue;
      const k2 = (k + 1) % O.length, w = Math.min(1, Math.max(0, (hw + FADE - d) / (FADE - FULL)));
      DX[j * gw + i] = w * ((S[k][0] - O[k][0]) * (1 - t) + (S[k2][0] - O[k2][0]) * t);
      DZ[j * gw + i] = w * ((S[k][1] - O[k][1]) * (1 - t) + (S[k2][1] - O[k2][1]) * t);
      DS[j * gw + i] = nearS(x, z, 2)[0];
    }
  const bil = (A, x, z, out = 0) => {
    const fx = (x - R.x0) * GRID, fz = (z - R.z0) * GRID, i = Math.floor(fx), j = Math.floor(fz);
    if (i < 0 || j < 0 || i + 1 >= gw || j + 1 >= gh) return out;
    const u = fx - i, v = fz - j, p = j * gw + i;
    return (A[p] * (1 - u) + A[p + 1] * u) * (1 - v) + (A[p + gw] * (1 - u) + A[p + gw + 1] * u) * v;
  };
  const warp = {
    at: (x, z) => [bil(DX, x, z), bil(DZ, x, z)],
    distToTrack: (x, z) => bil(DS, x, z, 99),
    hw, R, GRID, gw, gh, DX, DZ, DS,
  };
  park.trackWarp = warp;

  // move the drawn things beside the track with it
  const mvFlat = (r) => { for (let k = 0; k < r.length; k += 2) { const [dx, dz] = warp.at(r[k], r[k + 1]); r[k] += dx; r[k + 1] += dz; } };
  PV.kerbs?.forEach((shape) => shape.forEach(mvFlat));
  PV.tops?.forEach((t) => t.polys.forEach((shape) => shape.forEach(mvFlat)));
  const mvPt = (p) => { const [dx, dz] = warp.at(p[0], p[1]); p[0] += dx; p[1] += dz; };
  for (const key of ['trees', 'palms', 'shrubs', 'poles', 'bins', 'bollards', 'bollardsDrawn', 'uplights', 'signs', 'stoppers']) park[key]?.forEach(mvPt);
  park.seats?.forEach((s) => s.poly?.forEach(mvPt));

  // nothing stands on the track or hangs low over it: trunks at least 0.6 m from its edge, big crowns further
  const dist = (x, z) => nearS(x, z, 2)[0];
  const clear = { trees: (p) => dist(p[0], p[1]) >= hw + 0.6 + Math.max(0, (p[2] || 5) - 6) * 0.3, palms: (p) => dist(p[0], p[1]) >= hw + 0.7,
    shrubs: (p) => dist(p[0], p[1]) >= hw + 0.35, poles: (p) => dist(p[0], p[1]) >= hw + 0.3, bins: (p) => dist(p[0], p[1]) >= hw + 0.3,
    bollards: (p) => dist(p[0], p[1]) >= hw + 0.12, bollardsDrawn: (p) => dist(p[0], p[1]) >= hw + 0.12, uplights: (p) => dist(p[0], p[1]) >= hw + 0.1,
    signs: (p) => dist(p[0], p[1]) >= hw + 0.3 };
  for (const [key, ok] of Object.entries(clear)) if (park[key]) park[key] = park[key].filter(ok);
  park.seats = park.seats?.filter((s) => !s.poly?.some(([x, z]) => dist(x, z) < hw + 0.05));
}

// the painted ground beside the track, moved with it; the drawing's red paint outside the new track painted as the paving
// around it. colour and ids are canvases of one tile (x0, z0, w × d metres) — same pixel grid
export function warpGroundTile(colour, ids, x0, z0, w, d, warp, TRACK = 5, PAVE = 4) {
  if (!warp) return false;
  const { R, GRID, gw, gh, DX, DZ, DS, hw } = warp;
  const W = colour.width, H = colour.height, kx = W / w, kz = H / d;
  const gc = colour.getContext('2d', { willReadFrequently: true }), src = gc.getImageData(0, 0, W, H), out = gc.createImageData(W, H);
  out.data.set(src.data);
  const gi = ids?.getContext('2d', { willReadFrequently: true }), isrc = gi?.getImageData(0, 0, W, H), iout = gi?.createImageData(W, H);
  if (iout) iout.data.set(isrc.data);
  let touched = false;
  const paving = [207, 196, 172];
  // only where the field is non-zero or near the track
  for (let j = 0; j < gh - 1; j++) {
    const zc = R.z0 + j / GRID; if (zc + 1 < z0 || zc > z0 + d + 1) continue;
    for (let i = 0; i < gw - 1; i++) {
      const p = j * gw + i;
      if (DX[p] === 0 && DZ[p] === 0 && DS[p] > 98 && DX[p + 1] === 0 && DZ[p + gw] === 0) continue;
      const xc = R.x0 + i / GRID; if (xc + 1 < x0 || xc > x0 + w + 1) continue;
      const pi0 = Math.max(0, Math.floor((xc - x0) * kx)), pi1 = Math.min(W, Math.ceil((xc + 1 / GRID - x0) * kx));
      const pj0 = Math.max(0, Math.floor((zc - z0) * kz)), pj1 = Math.min(H, Math.ceil((zc + 1 / GRID - z0) * kz));
      for (let pj = pj0; pj < pj1; pj++) for (let pi = pi0; pi < pi1; pi++) {
        const x = x0 + (pi + 0.5) / kx, z = z0 + (pj + 0.5) / kz;
        const fx = (x - R.x0) * GRID, fz = (z - R.z0) * GRID, a = Math.floor(fx), b = Math.floor(fz), u = fx - a, v = fz - b, q = b * gw + a;
        const L = (A) => (A[q] * (1 - u) + A[q + 1] * u) * (1 - v) + (A[q + gw] * (1 - u) + A[q + gw + 1] * u) * v;
        const dx = L(DX), dz = L(DZ), ds = L(DS);
        const si = Math.min(W - 1, Math.max(0, Math.floor((x - dx - x0) * kx))), sj = Math.min(H - 1, Math.max(0, Math.floor((z - dz - z0) * kz)));
        const s4 = (sj * W + si) * 4, o4 = (pj * W + pi) * 4;
        let id = isrc ? isrc.data[s4] : -1;   // phones (no surface map): the picture is only moved
        out.data[o4] = src.data[s4]; out.data[o4 + 1] = src.data[s4 + 1]; out.data[o4 + 2] = src.data[s4 + 2];
        if (iout) iout.data[o4] = iout.data[o4 + 1] = iout.data[o4 + 2] = id;
        // red outside the track: paving (under the track: track, so the far-away picture shows it too)
        if (id === TRACK && ds > hw + 0.1) { id = PAVE; if (iout) iout.data[o4] = iout.data[o4 + 1] = iout.data[o4 + 2] = PAVE; out.data[o4] = paving[0]; out.data[o4 + 1] = paving[1]; out.data[o4 + 2] = paving[2]; }
        else if (ds <= hw) { if (iout) iout.data[o4] = iout.data[o4 + 1] = iout.data[o4 + 2] = TRACK; out.data[o4] = 126; out.data[o4 + 1] = 58; out.data[o4 + 2] = 50; }
        touched = true;
      }
    }
  }
  // red paint the drawing left far from the track (stubs, the ends of pieces): paving too
  if (isrc) {
    for (let k = 0; k < W * H; k++) {
      if (iout.data[k * 4] !== TRACK) continue;
      const x = x0 + ((k % W) + 0.5) / kx, z = z0 + (Math.floor(k / W) + 0.5) / kz;
      const fx = Math.floor((x - R.x0) * GRID), fz = Math.floor((z - R.z0) * GRID);
      const ds = fx >= 0 && fz >= 0 && fx < gw && fz < gh ? DS[fz * gw + fx] : 99;
      if (ds > hw + 0.6) { const o4 = k * 4; iout.data[o4] = iout.data[o4 + 1] = iout.data[o4 + 2] = PAVE; out.data[o4] = paving[0]; out.data[o4 + 1] = paving[1]; out.data[o4 + 2] = paving[2]; touched = true; }
    }
  }
  if (touched) { gc.putImageData(out, 0, 0); gi?.putImageData(iout, 0, 0); }
  return touched;
}
