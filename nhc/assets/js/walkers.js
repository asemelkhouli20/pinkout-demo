// The visitors of an event (client, 2026-11-28): they walk like people (planted feet, easing in and out, turning
// before they stride), go somewhere for a reason and do something there, never through things (walkmap.js) and never
// through each other, and the organizing team stops some of them to welcome, explain and point the way.
//
//   Places to be, one person each: queues at the booths and the food trucks, watching at the courts, the tournament
//   barriers and the kids' fence, photos by the arches, groups of two or three chatting on wide paving.

import { carveWalk } from './walkmap.js?v=26';

const BODY = 0.46;      // two people never stand or pass closer than this, centre to centre
const SALE = 6.6;       // seconds of one exchange across a counter: the seller greets, the visitor asks, it is handed over

export function startWalkers(api, built, ev, walk) {
  const { crowd, actors, staffCrowd, staff = [], fx } = built;
  const pose = crowd.userData.pose, rnd = Math.random;
  // the real people (desktop) walk by themselves at the pace they go and have more to do; the drawn ones (phones) as before
  const REAL = !!crowd.userData.real && !!crowd.userData.has?.('wave');
  const hash01 = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };
  const { grid, solid } = carveWalk(api, walk, ev, built.group, fx.keepOut || []);
  const W = walk.w, H = walk.h, PXM = walk.px, N = W * H;
  const cell = (x, z) => [Math.floor((x - walk.x0) * PXM), Math.floor((z - walk.z0) * PXM)];
  const centre = (i, j) => [walk.x0 + (i + 0.5) / PXM, walk.z0 + (j + 0.5) / PXM];
  const ok = (i, j) => i >= 0 && j >= 0 && i < W && j < H && grid[j * W + i] > 0;
  const free = (x, z) => ok(Math.floor((x - walk.x0) * PXM), Math.floor((z - walk.z0) * PXM));
  const snap = (x, z, reach = 12) => {
    const [ci, cj] = cell(x, z);
    for (let r = 0; r <= reach; r++) {
      let best = null, bd = 1e9;
      for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
        if (Math.max(Math.abs(di), Math.abs(dj)) !== r || !ok(ci + di, cj + dj)) continue;
        const d = di * di + dj * dj; if (d < bd) { bd = d; best = [ci + di, cj + dj]; }
      }
      if (best) return best;
    }
    return null;
  };

  /* ---------- A* on the walk grid (8 directions, octile heuristic), then string-pulled ---------- */
  const gScore = new Float32Array(N), came = new Int32Array(N), seen = new Uint32Array(N), closed = new Uint32Array(N);
  let stamp = 0;
  function route(a, b) {
    stamp++;
    const keys = [], vals = [];
    const push = (k, f) => { let i = keys.length; keys.push(k); vals.push(f); while (i > 0) { const p = (i - 1) >> 1; if (vals[p] <= f) break; keys[i] = keys[p]; vals[i] = vals[p]; i = p; } keys[i] = k; vals[i] = f; };
    const pop = () => {
      const top = keys[0], k = keys.pop(), f = vals.pop(), n = keys.length;
      if (n) { let i = 0; for (;;) { let m = i * 2 + 1; if (m >= n) break; if (m + 1 < n && vals[m + 1] < vals[m]) m++; if (vals[m] >= f) break; keys[i] = keys[m]; vals[i] = vals[m]; i = m; } keys[i] = k; vals[i] = f; }
      return top;
    };
    const hx = b[0], hy = b[1], start = a[1] * W + a[0], goal = b[1] * W + b[0];
    const h = (i, j) => { const dx = Math.abs(i - hx), dy = Math.abs(j - hy); return ((dx + dy) + (Math.SQRT2 - 2) * Math.min(dx, dy)) * 66; };
    seen[start] = stamp; gScore[start] = 0; came[start] = -1; push(start, h(a[0], a[1]));
    let n = 0;
    while (keys.length && n++ < 90000) {
      const k = pop();
      if (k === goal) break;
      if (closed[k] === stamp) continue; closed[k] = stamp;
      const i = k % W, j = (k / W) | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue;
        const ni = i + di, nj = j + dj; if (!ok(ni, nj)) continue;
        if (di && dj && (!ok(i + di, j) || !ok(i, j + dj))) continue;      // no corner cutting
        const nk = nj * W + ni, g2 = gScore[k] + grid[nk] * (di && dj ? Math.SQRT2 : 1);
        if (seen[nk] !== stamp || g2 < gScore[nk]) { seen[nk] = stamp; gScore[nk] = g2; came[nk] = k; push(nk, g2 + h(ni, nj)); }
      }
    }
    if (seen[goal] !== stamp) return null;
    const cells = []; for (let k = goal; k !== -1; k = came[k]) cells.push([k % W, (k / W) | 0]);
    cells.reverse();
    // string pulling: keep only the turns you cannot see past
    const out = [cells[0]];
    let from = cells[0];
    for (let q = 2; q < cells.length; q++) if (!sight(from, cells[q])) { from = cells[q - 1]; out.push(from); }
    out.push(cells.at(-1));
    return out.map(([i, j]) => centre(i, j));
  }
  function sight(a, b) {
    const n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * 2;
    const limit = Math.max(110, grid[a[1] * W + a[0]], grid[b[1] * W + b[0]]);
    for (let s = 1; s < n; s++) { const i = Math.round(a[0] + (b[0] - a[0]) * s / n), j = Math.round(a[1] + (b[1] - a[1]) * s / n); if (!ok(i, j) || grid[j * W + i] > limit) return false; }
    return true;
  }

  /* ---------- good ground: paving to stroll on, and wide paving to stand about on ---------- */
  const roomy = (i, j, r) => { for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) if (!ok(i + u, j + v) || grid[(j + v) * W + i + u] > 75) return false; return true; };
  const zones = ev.zones.map((z) => ({ x: z.centre[0], z: z.centre[1], r: Math.max(14, z.size * 0.9) }));
  const nearZone = (x, z) => zones.some((q) => Math.hypot(x - q.x, z - q.z) < q.r);
  const paving = [], wide = [];
  for (let j = 2; j < H - 2; j += 2) for (let i = 2; i < W - 2; i += 2) {
    if (!ok(i, j) || grid[j * W + i] > 75) continue;
    const [x, z] = centre(i, j);
    paving.push([x, z]);
    if (nearZone(x, z) && roomy(i, j, 2)) wide.push([x, z]);
  }

  /* ---------- the places to be ---------- */
  const spots = [], lines = [];
  const bodiesNear = (x, z, r) => spots.some((s) => Math.hypot(s.x - x, s.z - z) < r) || (fx.keepOut || []).some(([a, b, q]) => Math.hypot(a - x, b - z) < q + 0.2);
  const addSpot = (x, z, face, kind, extra = {}) => {
    if (!free(x, z) || bodiesNear(x, z, 0.66)) return null;
    const s = { x, z, face, kind, owner: null, ...extra }; spots.push(s); return s;
  };
  const local = (x, z, rot, lx, lz) => [x + lx * Math.cos(rot) + lz * Math.sin(rot), z - lx * Math.sin(rot) + lz * Math.cos(rot)];
  const toward = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
  const sellers = built.sellers;       // the people behind the counters (sellers.js)
  const queue = (points, it) => {
    const line = [];
    for (const [x, z, face] of points) { const s = addSpot(x, z, face, 'queue', { line, k: line.length }); if (!s) break; line.push(s); }
    if (!line.length) return;
    lines.push(line);
    const seller = sellers?.of.get(it);
    if (seller) { line.seller = seller; seller.line = line; }
  };
  for (const it of ev.items) {
    if (it.t === 'kiosk') {
      // at the counter, and the next two behind
      const rot = -it.a + (it.face < 0 ? Math.PI : 0), cx = it.style === 'ruh' && it.n % 3 === 0 ? 0.27 : 0;
      queue([0, 1].map((k) => [...local(it.x, it.z, rot, cx + 0.1 * k, (it.style === 'ruh' ? 1.18 : 1.32) + k * 0.78), rot + Math.PI]), it);
    } else if (it.t === 'foodTruck') {
      const rot = -it.a, hx = -it.w / 2 + (it.w - 1.85) / 2 + 0.14;
      // the line runs along the truck, as close to the hatch as there is room for it
      const rows = [0.85, 1.15, 1.5, 1.9].map((off) => [0, 1, 2, 3].map((k) => [...local(it.x, it.z, rot, hx - k * 0.78, -(it.d / 2 + off)), k ? rot + Math.PI / 2 : rot]));
      const run = (row) => { const n = row.findIndex(([x, z]) => !free(x, z) || bodiesNear(x, z, 0.66)); return n < 0 ? row.length : n; };
      queue(rows.reduce((best, row) => (run(row) > run(best) ? row : best), rows[0]), it);
    }
  }
  const watchSide = (ax, az, bx, bz, out, every, tx, tz) => {   // a row of spectators along an edge, `out` metres outside it
    const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L;
    let nx = -uz, nz = ux; if ((ax - tx) * nx + (az - tz) * nz < 0) { nx = -nx; nz = -nz; }
    for (let t = every * 0.6; t < L - 0.3; t += every) {
      const x = ax + ux * t + nx * out + (rnd() - 0.5) * 0.25, z = az + uz * t + nz * out + (rnd() - 0.5) * 0.25;
      addSpot(x, z, toward(x, z, ax + ux * t - nx * 2, az + uz * t - nz * 2), 'watch');
    }
  };
  for (const it of ev.items) {
    if (it.t === 'courtWrap') {
      const c = Math.cos(it.a), s = Math.sin(it.a), k = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [it.x + c * u * it.w / 2 - s * v * it.l / 2, it.z + s * u * it.w / 2 + c * v * it.l / 2]);
      for (let i = 0; i < 4; i++) watchSide(...k[i], ...k[(i + 1) % 4], 1.15, 2.1, it.x, it.z);
    } else if (it.t === 'barrier') {
      const cx = it.pts.reduce((s, p) => s + p[0], 0) / it.pts.length, cz = it.pts.reduce((s, p) => s + p[1], 0) / it.pts.length;
      it.pts.forEach((a, i) => { const b = it.pts[(i + 1) % it.pts.length]; if (it.every || i % 2 === 0) watchSide(...a, ...b, 0.9, it.every || 1.3, cx, cz); });
    } else if (it.t === 'fence') {
      const cx = it.pts.reduce((s, p) => s + p[0], 0) / it.pts.length, cz = it.pts.reduce((s, p) => s + p[1], 0) / it.pts.length;
      it.pts.forEach((a, i) => { const b = it.pts[(i + 1) % it.pts.length]; watchSide(...a, ...b, 0.9, 3.2, cx, cz); });
    } else if (it.t === 'zoneArch' || it.t === 'backdrop' || it.t === 'snowman') {
      const rot = it.t === 'zoneArch' ? it.a : it.t === 'backdrop' ? -it.a : rnd() * 6.28;
      const side = it.t === 'zoneArch' ? it.w / 2 + 1.5 : 0.4;
      for (const s of [1, -1]) {
        const [px, pz] = local(it.x, it.z, rot, s * side, 1.25), [qx, qz] = local(it.x, it.z, rot, s * side, 3.5);
        if (!free(px, pz) || !free(qx, qz)) continue;
        const poser = addSpot(px, pz, toward(px, pz, qx, qz), 'pose');
        if (poser) { addSpot(qx, qz, toward(qx, qz, px, pz), 'photo', { of: poser }); break; }
      }
    }
  }
  // round the play tables of the court, and round the places where people stop to talk
  if (ev.items.some((i) => i.t === 'courtGames')) for (const [x, z, tx, tz] of [[-37, -88.2, -33, -89], [-36.8, -93.4, -33, -91], [-30, -94.4, -29, -91], [-19, -89, -22, -89], [-19.2, -85.4, -22, -87], [-30.4, -82.6, -29, -86], [-25, -82.4, -25, -86]]) addSpot(x, z, toward(x, z, tx, tz), 'watch');
  const groups = [];
  const wanted = Math.min(78, Math.floor(wide.length / 4));
  for (let tries = 0; tries < 2500 && groups.length < wanted && wide.length; tries++) {
    const [x, z] = wide[Math.floor(rnd() * wide.length)];
    if (bodiesNear(x, z, 2.2) || groups.some((g) => Math.hypot(g.x - x, g.z - z) < 4)) continue;
    const size = rnd() < 0.6 ? 2 : 3, turn = rnd() * 6.28, group = { x, z, seats: [] };
    for (let k = 0; k < size; k++) {
      const a = turn + k / size * Math.PI * 2, px = x + Math.sin(a) * 0.52, pz = z + Math.cos(a) * 0.52;
      const s = addSpot(px, pz, toward(px, pz, x, z), 'chat', { group }); if (s) group.seats.push(s);
    }
    if (group.seats.length > 1) groups.push(group);
  }

  const pickSpot = (a, kinds) => {
    // a free place, nearer ones more likely; queues are joined at their end, half-filled groups first
    let total = 0; const options = [];
    for (const s of spots) {
      if (s.owner || !kinds[s.kind]) continue;
      let w = kinds[s.kind];
      if (s.kind === 'queue') { if (s.line.slice(0, s.k).some((q) => !q.owner)) continue; w *= 1.6; }
      if (s.kind === 'chat') w *= s.group.seats.some((q) => q.owner) ? 3.5 : 0.7;
      if (s.kind === 'photo' && !s.of.owner) continue;
      const d = Math.hypot(s.x - a.x, s.z - a.z);
      if (d > 70) continue;
      w *= 1 / (1 + (d / 20) ** 2);
      total += w; options.push([s, w]);
    }
    let r = rnd() * total;
    for (const [s, w] of options) if ((r -= w) <= 0) return s;
    return null;
  };
  const strollPoint = (x, z, min, max) => {
    for (let k = 0; k < 40 && paving.length; k++) { const p = paving[Math.floor(rnd() * paving.length)], d = Math.hypot(p[0] - x, p[1] - z); if (d >= min && d <= max) return p; }
    return null;
  };

  /* ---------- who is where, in a coarse hash, so that everyone can keep clear of everyone ---------- */
  const hash = new Map(), CELL = 1.8;
  const key = (x, z) => (Math.floor(x / CELL) + 512) * 1024 + Math.floor(z / CELL) + 512;
  const enter = (b) => { const k = key(b.x, b.z); b.key = k; let list = hash.get(k); if (!list) hash.set(k, list = []); list.push(b); };
  const leave = (b) => { const list = hash.get(b.key); if (list) { const i = list.indexOf(b); if (i >= 0) list.splice(i, 1); } b.key = null; };
  const moved = (b) => { if (b.key !== null && key(b.x, b.z) !== b.key) { leave(b); enter(b); } };
  const near = (x, z, f) => {
    const i = Math.floor(x / CELL), j = Math.floor(z / CELL);
    for (let u = i - 1; u <= i + 1; u++) for (let v = j - 1; v <= j + 1; v++) { const list = hash.get((u + 512) * 1024 + v + 512); if (list) for (const b of list) f(b); }
  };
  const crowded = (x, z, r, self) => { let hit = false; near(x, z, (b) => { if (b !== self && Math.hypot(b.x - x, b.z - z) < r) hit = true; }); return hit; };

  /* ---------- the people ---------- */
  const mk = (a) => ({ i: a.i, who: a.who, kid: a.who === 'kid', x: a.x, z: a.z, y0: a.y0, heading: a.r, v: 0, phase: rnd() * 6.28, state: 'out', path: null, seg: 0, spot: null,
    timer: 0, home: [a.x, a.z], seed: rnd() * 6.28, cool: rnd() * 20, mark: [a.x, a.z], markAt: 0, stuck: 0, ghost: 0, key: null, speed: 0, step: crowd.userData.step(a.i), next: 0 });
  const wanderers = actors.filter((a) => a.role === 'walk' || a.role === 'kid' || a.role === 'idle');
  const pool = actors.filter((a) => a.role === 'pool').map(mk);
  const agents = [];
  // the people who never leave their places still take up room (vendors, people at café tables, players)
  for (const a of actors) if ((a.role === 'still' || a.role === 'player') && a.y0 < 0.2 && a.y0 > -0.2) enter({ x: a.x, z: a.z, still: true, key: null });
  const team = staff.map(([x, z, who, r], i) => {
    // an organizer the drawing put among the shrubs or inside something steps out onto the nearest open ground
    const [ci, cj] = cell(x, z);
    let px = x, pz = z;
    if (ci >= 0 && cj >= 0 && ci < W && cj < H && solid[cj * W + ci]) { const c = snap(x, z, 5); if (c) [px, pz] = centre(...c); }
    const s = { i, x: px, z: pz, r, heading: r, who, with: null, t: 0, cool: rnd() * 6, wave: 0, key: null, still: true, posed: false };
    if (REAL) Object.assign(s, { staff: true, state: 'post', post: [px, pz], lookTo: r, timer: 4 + rnd() * 20, path: null, seg: 0, v: 0, speed: 0.7, ghost: 0,
      mark: [px, pz], markAt: 0, stuck: 0, kid: false, step: staffCrowd.userData.step(i), phase: 0, pose: staffCrowd.userData.pose, beat: [], leg: 0 });
    enter(s); return s;
  });
  // each organizer's round (client: «paths for the organizers»): from the post to two or three places 5–11 m away on
  // open paving and back, a walk there being at most half as long again as the straight line (never round the houses)
  if (REAL) for (const s of team) {
    const from = snap(s.x, s.z, 4);
    for (let k = 0; k < 14 && s.beat.length < 3 && from; k++) {
      const a = rnd() * Math.PI * 2, d = 5 + rnd() * 6, to = snap(s.x + Math.sin(a) * d, s.z + Math.cos(a) * d, 2);
      if (!to) continue;
      const [tx, tz] = centre(...to), path = route(from, to);
      if (!path || s.beat.some(([bx, bz]) => Math.hypot(bx - tx, bz - tz) < 3)) continue;
      let len = 0; for (let n = 1; n < path.length; n++) len += Math.hypot(path[n][0] - path[n - 1][0], path[n][1] - path[n - 1][1]);
      if (len < Math.hypot(tx - s.x, tz - s.z) * 1.5) s.beat.push([tx, tz]);
    }
  }

  const speedOf = (a) => (a.kid ? 1.35 + rnd() * 0.5 : 0.9 + rnd() * 0.35);
  const sit = (a, spot, seconds) => { a.spot = spot; if (spot) spot.owner = a; a.state = 'stay'; a.path = null; a.v = 0; a.timer = seconds; };
  const duration = (spot) => !spot ? 1 + rnd() * 3 : spot.kind === 'queue' ? 9 + rnd() * 10 : spot.kind === 'chat' ? 35 + rnd() * 75 : spot.kind === 'watch' ? 30 + rnd() * 70 : spot.kind === 'pose' ? 14 + rnd() * 8 : 11 + rnd() * 6;
  function arrive(a) {
    if (a.staff) { a.state = 'post'; a.path = null; a.v = 0; a.stuck = 0; a.still = true; a.timer = 10 + rnd() * 16; a.face = a.lookTo ?? a.heading; return; }
    a.state = 'stay'; a.path = null; a.v = 0; a.stuck = 0;
    a.timer = duration(a.spot);
    a.face = a.spot ? a.spot.face : a.heading + (rnd() - 0.5) * 1.6;
  }
  const vacate = (a) => { if (a.spot && a.spot.owner === a) a.spot.owner = null; a.spot = null; };
  function depart(a) {
    // choose what to do next, and the way there
    vacate(a);
    const kinds = a.kid ? { watch: 3, pose: 0.3 } : { queue: 5, chat: 2.8, watch: 2.4, pose: 0.7, photo: 1.4 };
    const spot = rnd() < (a.kid ? 0.3 : 0.8) ? pickSpot(a, kinds) : null;
    const goal = spot ? [spot.x, spot.z] : a.kid ? strollPoint(a.home[0], a.home[1], 0, 16) || strollPoint(a.x, a.z, 4, 20) : strollPoint(a.x, a.z, 10, 45);
    const from = goal && snap(a.x, a.z, 5), to = goal && snap(goal[0], goal[1], 3);
    const path = from && to && route(from, to);
    if (!path || path.length < 2) { a.state = 'stay'; a.timer = 1 + rnd() * 3; a.face = a.heading; return; }
    path[path.length - 1] = goal;
    path[0] = [a.x, a.z];
    a.path = path; a.seg = 1; a.state = 'walk'; a.speed = speedOf(a); a.mark = [a.x, a.z]; a.markAt = clock; a.stuck = 0;
    a.spot = spot; if (spot) spot.owner = a;
  }

  /* ---------- putting people into the park ---------- */
  let clock = 0;
  function place(a, nearX, nearZ) {
    // a clear piece of ground near (nearX, nearZ)
    for (let k = 0; k < 24; k++) {
      const c = snap(nearX + (rnd() - 0.5) * (4 + k * 1.2), nearZ + (rnd() - 0.5) * (4 + k * 1.2), 8);
      if (!c) continue;
      const [x, z] = centre(...c);
      if (!crowded(x, z, 0.7)) { a.x = x; a.z = z; return true; }
    }
    return false;
  }
  function join(a, startStanding) {
    a.y0 = 0; a.speed = speedOf(a); a.v = 0; a.path = null; a.spot = null;
    let spot = null;
    if (startStanding) {
      const kinds = a.kid ? { watch: 1 } : { queue: 5, chat: 3.6, watch: 2.4, pose: 0.4 };
      const from = { x: a.x + (rnd() - 0.5) * 20, z: a.z + (rnd() - 0.5) * 20 };
      spot = pickSpot(from, kinds);
      if (spot && crowded(spot.x, spot.z, BODY)) spot = null;
    }
    if (spot) { a.x = spot.x; a.z = spot.z; sit(a, spot, duration(spot) * rnd() + 2); a.heading = a.face = spot.face; }
    else {
      const p = startStanding ? [a.x, a.z] : strollPoint(a.x, a.z, 0, 40) || [a.x, a.z];
      if (!place(a, p[0], p[1])) return false;
      a.state = 'stay'; a.timer = rnd() * 3; a.heading = a.face = rnd() * 6.28;
    }
    a.home = [a.x, a.z];
    enter(a); agents.push(a);
    pose(a.i, a.x, 0, a.z, a.heading);
    return true;
  }
  for (const w of wanderers) {
    const a = mk(w);
    // somebody the picture had on a road or in a bed starts from the nearest paving instead
    if (!free(a.x, a.z)) { const c = snap(a.x, a.z, 14); if (!c) { pose(a.i, 0, -200, 0, 0); continue; } [a.x, a.z] = centre(...c); }
    if (!join(a, rnd() < 0.72)) pose(a.i, 0, -200, 0, 0);
  }
  const base = agents.length + actors.filter((a) => a.role === 'still' || a.role === 'player' || a.role === 'dance').length;
  const baseAgents = agents.length;
  let active = 0;
  const brought = [];
  function setExtra(n) {
    n = Math.max(0, Math.min(pool.length, Math.round(n)));
    crowd.userData.limit(built.poolStart + n);
    while (active < n) {
      const a = pool[active++], p = paving[Math.floor(rnd() * paving.length)] || [0, 0], z = zones[Math.floor(rnd() * zones.length)];
      [a.x, a.z] = z && rnd() < 0.7 ? [z.x, z.z] : p;
      if (join(a, rnd() < 0.4)) brought[active - 1] = a; else pose(a.i, 0, -200, 0, 0);
    }
    while (active > n) {
      const a = brought[--active]; brought.length = active;
      if (!a) continue;
      vacate(a); leave(a); agents.splice(agents.lastIndexOf(a), 1); a.state = 'out';
      if (a.host) { a.host.with = null; a.host = null; }
      pose(a.i, 0, -200, 0, 0);
    }
    crowd.userData.commit();
    return base + active;
  }

  /* ---------- walking ---------- */
  function stride(a, dt) {
    let [tx, tz] = a.path[a.seg];
    let dx = tx - a.x, dz = tz - a.z, d = Math.hypot(dx, dz);
    const last = a.seg === a.path.length - 1;
    if (d < (last ? 0.12 : 0.45)) {
      if (last) { arrive(a); return; }
      a.seg++; [tx, tz] = a.path[a.seg]; dx = tx - a.x; dz = tz - a.z; d = Math.hypot(dx, dz) || 1e-3;
    }
    const ux = dx / (d || 1), uz = dz / (d || 1), rx = -uz, rz = ux;   // forward, and to the right of it
    let want = a.speed, slow = 1, lateral = 0, pushX = 0, pushZ = 0;
    if (last) want = Math.min(want, Math.max(0.35, d * 1.5));
    near(a.x, a.z, (b) => {
      if (b === a) return;
      const ox = b.x - a.x, oz = b.z - a.z, dist = Math.hypot(ox, oz);
      if (dist > 1.7 || dist < 1e-4) return;
      const ahead = (ox * ux + oz * uz) / dist, side = ox * rx + oz * rz;
      if (ahead > 0.3 && Math.abs(side) < 0.72 && !(last && dist > d + 0.3)) {
        const strength = (1.7 - dist) / 1.7;
        lateral += (side > 0.08 ? -1.5 : 1.5) * strength;       // dead ahead: both keep to their right
        if (dist < 0.95) slow = Math.min(slow, Math.max(0.12, (dist - BODY) / 0.5));
      }
      if (dist < BODY + 0.06) { pushX -= ox / dist * (BODY + 0.06 - dist); pushZ -= oz / dist * (BODY + 0.06 - dist); }
    });
    if (a.ghost > 0) { a.ghost -= dt; slow = Math.max(slow, 0.6); }
    lateral = Math.max(-1, Math.min(1, lateral));
    let vx = ux + rx * lateral * 0.75, vz = uz + rz * lateral * 0.75;
    const len = Math.hypot(vx, vz) || 1; vx /= len; vz /= len;
    const aim = want * slow;
    a.v += Math.max(-3.5 * dt, Math.min(1.6 * dt, aim - a.v));
    // turn first, then stride: somebody facing the wrong way does not slide there
    const facing = Math.atan2(vx, vz);
    let dh = Math.atan2(Math.sin(facing - a.heading), Math.cos(facing - a.heading));
    a.heading += Math.max(-6.5 * dt, Math.min(6.5 * dt, dh));
    dh = Math.atan2(Math.sin(facing - a.heading), Math.cos(facing - a.heading));
    const go = a.v * dt * Math.max(0, Math.cos(Math.min(Math.PI / 2, Math.abs(dh))));
    const hx = Math.sin(a.heading), hz = Math.cos(a.heading), soft = Math.min(1, dt * 4);
    let nx = a.x + hx * go + pushX * soft, nz = a.z + hz * go + pushZ * soft;
    if (!free(nx, nz)) {
      // against an edge: follow the route itself, which is known to be open
      nx = a.x + ux * go; nz = a.z + uz * go;
      if (!free(nx, nz)) { if (free(nx, a.z)) nz = a.z; else if (free(a.x, nz)) nx = a.x; else { nx = a.x; nz = a.z; } }
    }
    // never into somebody: give up the part of the step that closes the gap
    if (a.ghost <= 0) near(nx, nz, (b) => {
      if (b === a) return;
      const ox = nx - b.x, oz = nz - b.z, after = Math.hypot(ox, oz);
      if (after >= BODY - 0.04 || after >= Math.hypot(a.x - b.x, a.z - b.z) - 1e-4 || after < 1e-4) return;
      const px = b.x + ox / after * (BODY - 0.04), pz = b.z + oz / after * (BODY - 0.04);
      if (free(px, pz) && Math.hypot(px - a.x, pz - a.z) <= go + 0.02) { nx = px; nz = pz; } else { nx = a.x; nz = a.z; }
    });
    const walked = Math.hypot(nx - a.x, nz - a.z);
    a.x = nx; a.z = nz; moved(a);
    const effort = Math.max(0.45, Math.min(1, a.v / (a.kid ? 1.3 : 0.95)));
    if (REAL) (a.pose || pose)(a.i, a.x, 0, a.z, a.heading, 0, 0, 'go');   // steps from the ground covered, gait from the pace
    else if (walked > 0.002 * Math.min(1, dt * 60)) {
      a.phase += walked / (a.step * effort) * Math.PI;     // one step for each step's length: the planted foot does not slide
      (a.pose || pose)(a.i, a.x, 0, a.z, a.heading, a.phase, effort);
    } else (a.pose || pose)(a.i, a.x, 0, a.z, a.heading);
    // not getting anywhere: first squeeze past, then give up and go somewhere else
    if (clock - a.markAt > 2.2) {
      if (Math.hypot(a.x - a.mark[0], a.z - a.mark[1]) < 0.4) {
        a.stuck++;
        if (a.stuck === 1) a.ghost = 0.7;
        else { vacate(a); a.state = 'stay'; a.path = null; a.v = 0; a.timer = 0.3 + rnd(); a.face = a.heading + Math.PI * (rnd() < 0.5 ? 0.6 : -0.6); a.stuck = 0; }
      } else a.stuck = 0;
      a.mark = [a.x, a.z]; a.markAt = clock;
    }
  }

  /* ---------- standing: each place has its own thing to do ---------- */
  const pulse = (t, every, from, to) => { const k = ((t % every) + every) % every; return Math.max(0, Math.min(1, Math.min(k - from, to - k) * 2.5)); };
  function stand(a, dt) {
    const spot = a.spot, t = clock + a.seed * 3;
    if (spot?.kind === 'queue' && spot.k > 0) {
      const ahead = spot.line[spot.k - 1];
      if (!ahead.owner) {       // the one in front has gone: step up
        spot.owner = null; ahead.owner = a; a.spot = ahead; a.state = 'walk'; a.path = [[a.x, a.z], [ahead.x, ahead.z]]; a.seg = 1; a.speed = 0.7; a.markAt = clock; a.mark = [a.x, a.z];
        return;
      }
      a.timer = Math.max(a.timer, 6);     // waiting your turn is not time spent being served
    }
    a.timer -= dt;
    if (a.timer <= 0) { if (planned > 0) { planned--; depart(a); } return; }
    let face = a.face ?? a.heading, mode = REAL ? 'still' : 'talk', amount = 0;
    if (spot?.kind === 'chat') {
      const there = spot.group.seats.filter((s) => s.owner && s.owner.state === 'stay');
      mode = 'talk';
      if (there.length > 1) {
        const turn = Math.floor((clock + spot.group.x) / 3.4), speaking = there[turn % there.length] === spot;
        amount = speaking ? 0.75 * pulse(clock + spot.group.x, 3.4, 0.15, 3.2) : 0;
        if (REAL) {
          const h = hash01(turn, a.i), k = (clock + spot.group.x) % 3.4;
          if (speaking && hash01(spot.group.x, 1) < 0.35) mode = 'excited';                       // the lively talker of the group
          else if (!speaking && h < 0.3 && k > 0.6 && k < 2.6) { mode = 'nod'; amount = 0.9 * pulse(k, 99, 0.6, 2.6); }      // «yes, yes»
          else if (!speaking && h > 0.9 && k > 0.8) { mode = 'laugh'; amount = 0.85 * pulse(k, 99, 0.8, 3.3); }
        }
      } else { face += Math.sin(t * 0.35) * 0.8; if (REAL) mode = 'look'; }      // waiting for a friend, looking about
    } else if (spot?.kind === 'watch') {
      face += Math.sin(t * 0.45) * 0.28;
      amount = pulse(t, 13, 9, 11.4); if (amount > 0) mode = 'clap';
      if (REAL && amount > 0 && hash01(Math.floor(t / 13), a.i) < 0.18) mode = 'cheer2';     // a great shot
    } else if (spot?.kind === 'queue') {
      if (spot.k === 0 && spot.line.seller && REAL) {
        // one whole exchange with the seller (serve() keeps the time of it): greeted, orders, waits, takes it, goes
        const s = spot.line.seller, k = s.buyer === a ? clock - s.saleAt : 0;
        face = toward(a.x, a.z, s.x, s.z);
        if (k < SALE2) a.timer = Math.max(a.timer, SALE2 + 0.4 - k); else a.timer = Math.min(a.timer, 0.4);
        if (k > 2.2 && k < 4.4) { mode = hash01(a.i, 2) < 0.5 ? 'point' : 'talk'; amount = 0.75 * Math.min(1, (k - 2.2) * 3, (4.4 - k) * 3); }   // orders
        else if (k > 8.4 && k < 9.9) { mode = 'hold'; amount = 0.6 * Math.min(1, (k - 8.4) * 3, (9.9 - k) * 3); }                     // takes it
        else if (k > 9.9) { mode = 'nod'; amount = 0.8 * Math.min(1, (k - 9.9) * 4); }                                                // «thank you»
        else if (k > 4.4 && k < 8.4) { mode = 'still'; face += Math.sin(t * 0.5) * 0.3; }
      } else if (spot.k === 0 && spot.line.seller) {
        const s = spot.line.seller, k = (clock + s.beat) % SALE;
        face = toward(a.x, a.z, s.x, s.z);
        if (k > 2.4 && k < 4.6) amount = 0.75 * Math.min(1, (k - 2.4) * 3, (4.6 - k) * 3);
        else if (k > 5) { mode = 'point'; amount = 0.62 * Math.min(1, (k - 5) * 2.5, (SALE - k) * 2.5); }
      } else if (spot.k === 0) { amount = 0.6 * pulse(t, 5, 0.5, 3.4); if (REAL) mode = 'talk'; }
      else face += Math.sin(t * 0.55) * 0.2;
    } else if (spot?.kind === 'photo') {
      amount = pulse(t, 5.5, 1, 4.2); mode = 'photo';
    } else if (spot?.kind === 'pose') { amount = 0.5 * pulse(t, 6, 3.5, 5); if (REAL && amount > 0) mode = 'wave'; }
    else face += Math.sin(t * 0.6) * 0.45;
    let dh = Math.atan2(Math.sin(face - a.heading), Math.cos(face - a.heading));
    a.heading += Math.max(-3 * dt, Math.min(3 * dt, dh));
    if (clock >= a.next || amount > 0 || Math.abs(dh) > 0.04) {
      a.next = clock + 0.12 + rnd() * 0.08;
      pose(a.i, a.x, 0, a.z, a.heading, clock * (mode === 'clap' ? 11 : 4) + a.seed, amount, mode);
    }
  }
  const SALE2 = 10.8;   // the real sellers' exchange: greet, take the order, prepare it at the back, hand it over

  /* ---------- the sellers: greet, listen, hand over; with nobody at the counter, call to the passers-by ---------- */
  let shop = 0;
  // the camera close by and in front of a counter (street level, within 9 m)
  const camNear = (s) => { const c = api.camera.position; if (c.y > 6) return false; const dx = c.x - s.x, dz = c.z - s.z; return dx * dx + dz * dz < 81 && dx * Math.sin(s.r) + dz * Math.cos(s.r) > 0.5; };
  // the real sellers, every picture: one exchange per customer (SALE2 s): «welcome», takes the order with a nod, turns to
  // the back of the stand to make it up, turns round and hands it over the counter; nobody there: beckons passers-by
  // in, waves to the viewer walking past, sets the goods out
  function serveReal(dt) {
    for (const s of sellers.list) {
      const front = s.line?.[0], a = front?.owner, serving = a && a.state === 'stay' && a.spot === front;
      if (serving && s.buyer !== a) { s.buyer = a; s.saleAt = clock; }
      if (!serving) s.buyer = null;
      let face = s.r, mode = 'still', amount = 0;
      const k = clock - (s.saleAt || 0);
      if (serving && k < SALE2) {
        const toBuyer = toward(s.x, s.z, a.x, a.z);
        face = toBuyer;
        if (k < 2.2) { mode = 'talk'; amount = 0.85 * Math.min(1, k * 3, (2.2 - k) * 3); }                         // «welcome»
        else if (k < 4.4) { mode = 'nod'; amount = 0.8 * Math.min(1, (k - 2.2) * 3, (4.4 - k) * 3); }               // takes the order
        else if (k < 7.9) { face = s.r + Math.PI * 0.85; mode = 'work'; amount = Math.min(1, (k - 4.9) * 2.5, (7.9 - k) * 3); }   // makes it up
        else if (k < 9.9) { mode = 'hold'; amount = 0.7 * Math.min(1, (k - 8.2) * 3, (9.9 - k) * 3); }               // hands it over
        else { mode = 'talk'; amount = 0.5 * Math.min(1, (k - 9.9) * 3); }                                            // «enjoy»
      } else if (camNear(s)) {
        const c = api.camera.position, kk = (clock + s.beat) % 6;
        face = toward(s.x, s.z, c.x, c.z);
        if (kk < 2.6) { mode = 'wave'; amount = Math.min(1, kk * 3, (2.6 - kk) * 3); } else { mode = 'invite'; amount = 0.9 * Math.min(1, (kk - 2.6) * 3, (6 - kk) * 3); }
      } else {
        const [px, pz] = [s.x + Math.sin(s.r) * 2.2, s.z + Math.cos(s.r) * 2.2];
        let seen = null, best = 2.8;
        near(px, pz, (b) => { if (!b.still && !b.staff && b.state === 'walk') { const d = Math.hypot(b.x - px, b.z - pz); if (d < best) { best = d; seen = b; } } });
        const kk = (clock + s.beat * 3) % 14;
        if (seen && kk < 5) { face = toward(s.x, s.z, seen.x, seen.z); mode = 'invite'; amount = 0.85 * pulse(kk, 14, 0.4, 4.4); }   // «please, come in»
        else if (kk > 8 && kk < 12.5) { mode = 'work'; amount = Math.min(1, (kk - 8) * 2.5, (12.5 - kk) * 2.5); face = s.r + Math.sin(clock * 0.5 + s.beat) * 0.3; }   // setting the goods out
        else face = s.r + Math.sin(clock * 0.4 + s.beat) * 0.3;
      }
      const dh = Math.atan2(Math.sin(face - s.heading), Math.cos(face - s.heading));
      s.heading += Math.max(-3.6 * dt, Math.min(3.6 * dt, dh));
      sellers.crowd.userData.pose(s.i, s.x, s.y || 0, s.z, s.heading, 0, amount, mode);
    }
    sellers.crowd.userData.commit();
  }
  function serve(dt) {
    if (!sellers) return;
    if (REAL) { serveReal(dt); return; }
    shop -= dt;
    if (shop > 0) return;
    shop = 0.07;
    for (const s of sellers.list) {
      const front = s.line?.[0], a = front?.owner, serving = a && a.state === 'stay' && a.spot === front;
      let face = s.r, mode = 'talk', amount = 0;
      if (serving) {
        const k = (clock + s.beat) % SALE;
        face = toward(s.x, s.z, a.x, a.z);
        if (k < 2.4) amount = 0.8 * Math.min(1, k * 3, (2.4 - k) * 3);                                    // «welcome», explaining
        else if (k > 4.8) { mode = 'hold'; amount = 0.35; }                                              // handing it over
      } else if (camNear(s)) {
        // the viewer is walking by: the seller turns to them and calls them over
        const c = api.camera.position; face = toward(s.x, s.z, c.x, c.z);
        amount = 0.85 * pulse(clock + s.beat, 3.2, 0.2, 2.6);
      } else {
        const [px, pz] = [s.x + Math.sin(s.r) * 2.2, s.z + Math.cos(s.r) * 2.2];
        let seen = null, best = 2.6;
        near(px, pz, (b) => { if (!b.still && b.state === 'walk') { const d = Math.hypot(b.x - px, b.z - pz); if (d < best) { best = d; seen = b; } } });
        const k = (clock + s.beat * 3) % 9;
        if (seen && k < 4.5) { face = toward(s.x, s.z, seen.x, seen.z); amount = 0.65 * pulse(k, 9, 0.4, 3.4); }
        else if (k > 6) { mode = 'hold'; amount = 0.5; face = s.r + Math.sin(clock * 0.9 + s.beat) * 0.35; }   // setting out the goods
        else face = s.r + Math.sin(clock * 0.4 + s.beat) * 0.25;
      }
      let dh = Math.atan2(Math.sin(face - s.heading), Math.cos(face - s.heading));
      s.heading += Math.max(-0.3, Math.min(0.3, dh));
      sellers.crowd.userData.pose(s.i, s.x, s.y || 0, s.z, s.heading, clock * (mode === 'hold' ? 7 : 4) + s.beat, amount, mode);
    }
    sellers.crowd.userData.commit();
  }

  /* ---------- the organizers: welcome, explain, point the way ---------- */
  function meet(a, dt) {
    const s = a.host;
    a.timer -= dt;
    if (!s || a.timer <= 0) {
      if (s) { s.with = null; s.cool = 5 + rnd() * 9; a.host = null; }
      a.cool = 55 + rnd() * 60;
      if (a.resume) { a.path = a.resume.path; a.seg = a.resume.seg; a.state = 'walk'; a.mark = [a.x, a.z]; a.markAt = clock; a.resume = null; } else a.state = 'stay';
      return;
    }
    const face = toward(a.x, a.z, s.x, s.z), dh = Math.atan2(Math.sin(face - a.heading), Math.cos(face - a.heading));
    a.heading += Math.max(-4 * dt, Math.min(4 * dt, dh));
    const since = a.total - a.timer;
    if (REAL && a.timer < 2.2) pose(a.i, a.x, 0, a.z, a.heading, 0, 0.85 * Math.min(1, (2.2 - a.timer) * 3, a.timer * 3), 'nod');   // «thanks»
    else pose(a.i, a.x, 0, a.z, a.heading, clock * 4 + a.seed, since > 1.4 && since < 2.9 ? 0.55 : 0, 'talk');   // asks, then listens
  }
  let scan = 0;
  function organizersReal(dt) {
    scan -= dt;
    const look = scan <= 0; if (look) scan = 0.25;
    for (const s of team) {
      if (s.state === 'walk') { s.still = false; stride(s, dt); continue; }    // on the round: keeps clear of everybody like a visitor
      s.still = true;
      const a = s.with;
      let face = s.face ?? s.r, mode = 'still', amount = 0;
      if (a && a.state === 'meet' && a.host === s) {
        // with a visitor: «welcome», listens to the question, shows the way with the arm on that side, «go ahead»
        const since = a.total - a.timer, toV = toward(s.x, s.z, a.x, a.z);
        face = toV;
        if (since > a.total - 3 && a.resume) {
          const [px, pz] = a.resume.path[a.resume.path.length - 1], rel = Math.atan2(Math.sin(toward(s.x, s.z, px, pz) - toV), Math.cos(toward(s.x, s.z, px, pz) - toV));
          face = toV + Math.max(-0.9, Math.min(0.9, rel * 0.55));
          mode = rel > 0 ? 'pointL' : 'point'; amount = Math.min(1, (since - (a.total - 3)) * 2.5, Math.max(0, a.timer * 2.5));
        } else if (since < 1.5) { mode = 'talk'; amount = 0.8 * Math.min(1, since * 3, (1.5 - since) * 3); }
        else { mode = 'nod'; amount = 0.6; }
      } else {
        if (a) s.with = null;
        s.cool -= dt; s.timer -= dt;
        if (look && s.cool <= 0 && s.wave <= 0) {
          let found = null, best = 3.1;
          near(s.x, s.z, (b) => {
            if (b.still || b.staff || b.state !== 'walk' || b.cool > 0 || !b.path || b.spot?.kind === 'queue') return;
            const d = Math.hypot(b.x - s.x, b.z - s.z);
            if (d < best && d > 0.8) { best = d; found = b; }
          });
          if (found && rnd() < 0.5) {
            found.state = 'meet'; found.host = s; found.total = found.timer = 6.5 + rnd() * 3; found.resume = { path: found.path, seg: found.seg }; found.path = null; found.v = 0;
            s.with = found; s.wave = 0;
          } else if (found) { s.wave = 2.6; s.greet = found; s.cool = 4 + rnd() * 5; found.cool = 25; }
        }
        if (s.wave > 0) {   // a wave to somebody passing
          s.wave -= dt; face = toward(s.x, s.z, s.greet.x, s.greet.z); mode = 'wave'; amount = Math.max(0, Math.min(1, Math.min(2.6 - s.wave, s.wave) * 3));
        } else if (s.timer <= 0 && s.beat.length) {
          // on to the next place of the round (back to the post between them)
          const goal = s.leg % 2 ? s.post : s.beat[(s.leg >> 1) % s.beat.length];
          const from = snap(s.x, s.z, 4), to = snap(goal[0], goal[1], 3), path = from && to && route(from, to);
          s.leg++;
          if (path && path.length > 1) {
            path[0] = [s.x, s.z]; path[path.length - 1] = goal;
            Object.assign(s, { path, seg: 1, state: 'walk', v: 0, mark: [s.x, s.z], markAt: clock, stuck: 0, still: false, face: null });
            s.lookTo = s.leg % 2 ? toward(s.x, s.z, goal[0], goal[1]) : s.r;
            continue;
          }
          s.timer = 5;
        } else {
          // standing at the post or a stop: looks over the place, now and then the other way
          const k = (clock * 0.11 + s.i * 0.37) % 1;
          face = (s.face ?? s.r) + Math.sin(clock * 0.3 + s.i * 2.1) * 0.6;
          mode = k < 0.35 ? 'look' : 'still';
        }
      }
      const dh = Math.atan2(Math.sin(face - s.heading), Math.cos(face - s.heading));
      s.heading += Math.max(-3.2 * dt, Math.min(3.2 * dt, dh));
      staffCrowd.userData.pose(s.i, s.x, 0, s.z, s.heading, 0, amount, mode);
    }
    for (const a of agents) if (a.cool > 0) a.cool -= dt;
    staffCrowd.userData.commit();
  }
  function organizers(dt) {
    if (REAL) { organizersReal(dt); return; }
    scan -= dt;
    const look = scan <= 0; if (look) scan = 0.25;
    let touched = false;
    for (const s of team) {
      const a = s.with;
      let face = s.r + Math.sin(clock * 0.37 + s.i * 2.1) * 0.5, mode = 'talk', amount = 0;
      if (a && a.state === 'meet' && a.host === s) {
        const since = a.total - a.timer;
        face = toward(s.x, s.z, a.x, a.z);
        if (since > a.total - 2.4 && a.resume) {
          // «that way»: turned half to the visitor, the arm out along their way
          const [px, pz] = a.resume.path[a.resume.path.length - 1];
          face = toward(s.x, s.z, px, pz); mode = 'point'; amount = Math.min(1, (since - (a.total - 2.4)) * 2.5, Math.max(0, a.timer * 2.5));
        } else amount = since < 1.4 || since > 2.9 ? 0.75 : 0.1;
      } else {
        if (a) s.with = null;
        s.cool -= dt;
        if (look && s.cool <= 0) {
          let found = null, best = 3.1;
          near(s.x, s.z, (b) => {
            if (b.still || b.state !== 'walk' || b.cool > 0 || !b.path || b.spot?.kind === 'queue') return;
            const d = Math.hypot(b.x - s.x, b.z - s.z);
            if (d < best && d > 0.8) { best = d; found = b; }
          });
          if (found && rnd() < 0.55) {
            found.state = 'meet'; found.host = s; found.total = found.timer = 5.5 + rnd() * 3; found.resume = { path: found.path, seg: found.seg }; found.path = null; found.v = 0;
            s.with = found; s.wave = 0;
          } else if (found) { s.wave = 1.8; s.greet = [found.x, found.z]; s.cool = 3 + rnd() * 5; found.cool = 25; }
        }
        if (s.wave > 0) { s.wave -= dt; face = toward(s.x, s.z, ...s.greet); amount = 0.6 * Math.max(0, Math.min(1, Math.min(1.8 - s.wave, s.wave) * 3)); }
      }
      const dh = Math.atan2(Math.sin(face - s.heading), Math.cos(face - s.heading));
      s.heading += Math.max(-3.2 * dt, Math.min(3.2 * dt, dh));
      if (look || amount > 0 || Math.abs(dh) > 0.05 || !s.posed) {
        s.posed = true; touched = true;
        staffCrowd.userData.pose(s.i, s.x, 0, s.z, s.heading, clock * 4 + s.i, amount, mode);
      }
    }
    for (const a of agents) if (a.cool > 0) a.cool -= dt;
    if (touched) staffCrowd.userData.commit();
  }

  let planned = 0;
  function tick(dt) {
    dt = Math.min(dt, 0.05);
    clock += dt;
    planned = 3;                    // at most three new routes per frame
    const n = agents.length, first = n ? Math.floor(rnd() * n) : 0;
    for (let k = 0; k < n; k++) {
      const a = agents[(first + k) % n];
      if (a.state === 'walk') stride(a, dt); else if (a.state === 'meet') meet(a, dt); else stand(a, dt);
    }
    serve(dt);
    organizers(dt);
  }
  // for checking: how many are walking, how close the closest pair is, who stands where nobody may
  function stats() {
    let walking = 0, closest = 0, off = 0;
    for (const a of agents) {
      if (a.state === 'walk') walking++;
      if (!free(a.x, a.z)) off++;
      let hit = false; near(a.x, a.z, (b) => { if (b !== a && Math.hypot(b.x - a.x, b.z - a.z) < 0.34) hit = true; }); if (hit) closest++;
    }
    return { agents: agents.length, walking, overlapping: closest, offGround: off, meeting: team.filter((s) => s.with).length, staff: team.length, spots: spots.length, queues: lines.length, groups: groups.length };
  }
  // a walkable way between two points, for the camera's visitor's-eye walk (main.js)
  const pathBetween = (a, b) => { const s = snap(a[0], a[1], 14), t = snap(b[0], b[1], 14); return s && t ? route(s, t) : null; };
  if (/debug/.test(location.search)) (window.__walkers ||= []).push({ team, sellers, agents, stats });
  return { tick, setExtra, base, max: base + pool.length, stats, grid, agents, spots, baseAgents, pathBetween };
}
