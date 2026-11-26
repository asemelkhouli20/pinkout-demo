// Life in the event: people walk real routes between the gate, the kiosks and the zones (A* on the park's
// walkable map, with the event's structures blocked), stop and browse, children run about, the troupe dances,
// the tournaments are played, flags wave, bulbs twinkle, fires flicker and beams sweep.
//
//   walk: { w, h, px, x0, z0, cost: Uint8Array }  — from assets/park/walk.png (tools/events.py), 0 = cannot walk
//   built: what buildEvent() returns ({ crowd, actors, fx, winter }), ev: the event from events.json

export function startLife(api, built, ev, walk) {
  const { THREE } = api;
  const { crowd, actors, fx, winter } = built;
  const pose = crowd.userData.pose, commit = crowd.userData.commit;
  const rnd = Math.random;
  const grid = blockEvent(walk, ev, api.amphi);
  const W = walk.w, H = walk.h, PXM = walk.px;
  const cell = (x, z) => [Math.floor((x - walk.x0) * PXM), Math.floor((z - walk.z0) * PXM)];
  const centre = (i, j) => [walk.x0 + (i + 0.5) / PXM, walk.z0 + (j + 0.5) / PXM];
  const ok = (i, j) => i >= 0 && j >= 0 && i < W && j < H && grid[j * W + i] > 0;
  const snap = (x, z, reach = 12) => {
    const [ci, cj] = cell(x, z);
    for (let r = 0; r <= reach; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
      if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
      if (ok(ci + di, cj + dj)) return [ci + di, cj + dj];
    }
    return null;
  };

  /* ---------- where people go: the gate, each kiosk's counter, each zone ---------- */
  const pois = [];
  for (const it of ev.items) {
    if (it.t === 'kiosk') { const a = -it.a + (it.face < 0 ? Math.PI : 0); pois.push([it.x + Math.sin(a) * 1.7, it.z + Math.cos(a) * 1.7, a + Math.PI, 2]); }
    if (it.t === 'gate') pois.push([it.x, it.z, 0, 3]);
  }
  for (const z of ev.zones) for (let k = 0; k < 3; k++) pois.push([z.centre[0] + (rnd() - 0.5) * z.size * 0.4, z.centre[1] + (rnd() - 0.5) * z.size * 0.4, rnd() * 6.28, 1]);
  const targets = pois.map(([x, z, face, w]) => { const c = snap(x, z); return c && { c, face, w }; }).filter(Boolean);
  const pick = () => { let s = targets.reduce((a, t) => a + t.w, 0) * rnd(); for (const t of targets) if ((s -= t.w) <= 0) return t; return targets[0]; };

  /* ---------- A* on the walk grid (8 directions, costs, octile heuristic), then string-pulled ---------- */
  const N = W * H, gScore = new Float32Array(N), came = new Int32Array(N), seen = new Uint32Array(N), closed = new Uint32Array(N);
  let stamp = 0;
  function route(a, b) {
    stamp++;
    const heap = [], push = (k, f) => { heap.push([f, k]); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = i * 2 + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
    const hx = b[0], hy = b[1], start = a[1] * W + a[0], goal = b[1] * W + b[0];
    const h = (i, j) => { const dx = Math.abs(i - hx), dy = Math.abs(j - hy); return ((dx + dy) + (Math.SQRT2 - 2) * Math.min(dx, dy)) * 60; };   // 60 = cost of an easy cell
    seen[start] = stamp; gScore[start] = 0; came[start] = -1; push(start, h(a[0], a[1]));
    let n = 0;
    while (heap.length && n++ < 60000) {
      const [, k] = pop();
      if (k === goal) break;
      if (closed[k] === stamp) continue; closed[k] = stamp;
      const i = k % W, j = (k / W) | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue;
        const ni = i + di, nj = j + dj; if (!ok(ni, nj)) continue;
        if (di && dj && (!ok(i + di, j) || !ok(i, j + dj))) continue;      // no corner cutting
        const nk = nj * W + ni, c = grid[nk] * (di && dj ? Math.SQRT2 : 1);
        const g2 = gScore[k] + c;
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
    for (let s = 1; s < n; s++) { const i = Math.round(a[0] + (b[0] - a[0]) * s / n), j = Math.round(a[1] + (b[1] - a[1]) * s / n); if (!ok(i, j) || grid[j * W + i] > 60) return false; }
    return true;
  }

  /* ---------- actors ---------- */
  const people = actors.map((a) => ({ ...a, phase: rnd() * 6, path: null, seg: 0, wait: rnd() * 6, heading: a.r,
    speed: a.who === 'kid' ? 1.7 + rnd() * 0.7 : 1.0 + rnd() * 0.45, home: [a.x, a.z] }));
  let movers = people.filter((p) => p.role === 'walk' || p.role === 'kid');
  for (const p of movers) { const c = snap(p.x, p.z, 6); if (c) [p.x, p.z] = centre(...c); else p.role = 'idle'; }
  movers = movers.filter((p) => p.role !== 'idle');
  const idlers = people.filter((p) => p.role === 'idle');
  const base = people.filter((p) => p.role === 'walk' || p.role === 'kid' || p.role === 'idle').length;
  // the reserve: brought in (or sent home) by setVisitors(); 70 % walk about, the rest browse where they arrive
  const pool = people.filter((p) => p.role === 'pool');
  let active = 0;
  function setExtra(n) {
    n = Math.max(0, Math.min(pool.length, Math.round(n)));
    while (active < n) {
      const p = pool[active++], t = pick();
      if (!t) break;
      const [tx, tz] = centre(...t.c), c = snap(tx + (rnd() - 0.5) * 10, tz + (rnd() - 0.5) * 10, 8);
      if (!c) continue;
      [p.x, p.z] = centre(...c); p.y0 = 0; p.heading = rnd() * 6.28; p.path = null; p.wait = rnd() * 4;
      p.speed = p.who === 'kid' ? 1.7 + rnd() * 0.7 : 1.0 + rnd() * 0.45; p.home = [p.x, p.z];
      if (rnd() < 0.7 || p.who === 'kid') { p.role = p.who === 'kid' ? 'kid' : 'walk'; movers.push(p); } else { p.role = 'idle'; idlers.push(p); }
      pose(p.i, p.x, 0, p.z, p.heading);
    }
    while (active > n) {
      const p = pool[--active];
      movers = movers.filter((q) => q !== p); const k = idlers.indexOf(p); if (k >= 0) idlers.splice(k, 1);
      p.role = 'pool'; pose(p.i, 0, -200, 0, 0);
    }
    commit();
    return base + active;
  }
  let budget = 0;

  /* ---------- effects: flags wave, bulbs twinkle (shader tweaks on the shared materials) ---------- */
  for (const m of fx.flagMats) {
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = api.time;
      sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        float k = clamp((position.x - 0.02) / 0.8, 0.0, 1.0);
        transformed.z += (sin(position.x * 6.0 - uTime * 3.2) * 0.1 + sin(position.y * 2.0 - uTime * 1.7) * 0.04) * k;`);
    };
    m.needsUpdate = true;
  }
  for (const m of fx.points) {
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = api.time;
      sh.vertexShader = 'uniform float uTime;\nattribute float aPhase;\n' + sh.vertexShader.replace('gl_PointSize = size;', 'gl_PointSize = size * (0.7 + 0.4 * (0.5 + 0.5 * sin(uTime * 2.2 + aPhase)));');
    };
    m.needsUpdate = true;
  }
  const snow = null;   // no falling snow (removed at the client's request)

  /* ---------- football and padel ---------- */
  const ball = fx.balls[0], P = fx.pitch;
  const game = P && { bu: 0, bv: 0, tu: 0, tv: 0, t: 0, hop: 0 };
  // padel rallies only where there are padel players (روح الفرسان tournament)
  const rallies = (api.park?.padel || []).map((c, ci) => ({ c, ci, t: 0, from: null, to: null, ball: fx.balls[ci + 1] }))
    .filter((R) => R.ball && fx.players.some((q) => q.kind === 'padel' && q.court === R.ci));

  function tick(dt, t) {
    // walkers and running kids
    for (const p of movers) {
      if (!p.path) {
        p.wait -= dt;
        if (p.wait > 0 || budget <= 0) { if (p.face !== undefined) p.heading += (p.face - p.heading) * Math.min(1, dt * 2); pose(p.i, p.x, p.y0, p.z, p.heading, 0, 0); continue; }
        budget--;
        const goal = p.role === 'kid' ? snap(p.home[0] + (rnd() - 0.5) * 14, p.home[1] + (rnd() - 0.5) * 14, 4) : pick()?.c;
        const from = snap(p.x, p.z, 4);
        const r = goal && from && route(from, goal);
        if (r && r.length > 1) { p.path = r; p.seg = 1; p.face = undefined; } else p.wait = 1 + rnd() * 3;
        continue;
      }
      const [tx, tz] = p.path[p.seg];
      const dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz), step = p.speed * dt;
      if (d <= step) {
        p.x = tx; p.z = tz; p.seg++;
        if (p.seg >= p.path.length) { p.path = null; p.wait = p.role === 'kid' ? 0.5 + rnd() * 2 : 3 + rnd() * 9; p.face = p.heading + (rnd() - 0.5) * 1.5; }
      } else { p.x += dx / d * step; p.z += dz / d * step; }
      const want = Math.atan2(dx, dz);
      let dh = want - p.heading; dh = Math.atan2(Math.sin(dh), Math.cos(dh));
      p.heading += dh * Math.min(1, dt * 8);
      // one stride ≈ 0.75 m (adults), 0.55 m (children): phase advances with distance walked
      p.phase += step / (p.role === 'kid' ? 0.55 : 0.75) * Math.PI;
      const amt = p.role === 'kid' ? 0.75 : 0.45;
      pose(p.i, p.x, p.y0 + Math.abs(Math.cos(p.phase)) * (p.role === 'kid' ? 0.035 : 0.02), p.z, p.heading, p.phase, amt);
    }
    // the troupe on stage: sway and step in rhythm
    for (const p of people) if (p.role === 'dance') pose(p.i, p.x, p.y0 + Math.abs(Math.sin(t * 4.2 + p.i * 0.4)) * 0.07, p.z, p.r + Math.sin(t * 2.1 + p.i * 0.6) * 0.35, t * 4.2 + p.i * 0.4, 1, 'dance');
    // people standing about: look around now and then
    if (Math.floor(t * 2) !== Math.floor((t - dt) * 2)) for (const p of idlers) if (rnd() < 0.15) { p.r += (rnd() - 0.5) * 0.9; pose(p.i, p.x, p.y0, p.z, p.r); }
    // 5-a-side: the ball goes from player to player, the nearest two of each team chase it, keepers guard
    if (game) {
      game.t -= dt;
      if (game.t <= 0) { game.tu = (rnd() - 0.5) * (P.w - 3); game.tv = (rnd() - 0.5) * (P.l - 4); game.t = 1.2 + rnd() * 2; game.hop = 0; }
      const du = game.tu - game.bu, dv = game.tv - game.bv, dd = Math.hypot(du, dv), st = Math.min(dd, 7 * dt);
      if (dd > 0.01) { game.bu += du / dd * st; game.bv += dv / dd * st; }
      game.hop += dt;
      const [bx, bz] = P.onPitch(game.bu, game.bv);
      ball.position.set(bx, 0.11 + Math.max(0, Math.sin(Math.min(1, game.hop / 1.2) * Math.PI)) * (dd > 3 ? 0.9 : 0.1), bz);
      for (let team = 0; team < 2; team++) {
        const mine = fx.players.filter((q) => q.kind === 'football' && q.team === team);
        const chasers = mine.filter((q) => !q.keeper).sort((a, b) => Math.hypot(a.u - game.bu, a.v - game.bv) - Math.hypot(b.u - game.bu, b.v - game.bv)).slice(0, 2);
        for (const q of mine) {
          const goal = q.keeper ? [game.bu * 0.3, q.home[1]] : chasers.includes(q) ? [game.bu, game.bv] : [q.home[0] + (game.bu - q.home[0]) * 0.35, q.home[1] + (game.bv - q.home[1]) * 0.35];
          const mu = goal[0] - q.u, mv = goal[1] - q.v, md = Math.hypot(mu, mv), sp = Math.min(md, (chasers.includes(q) ? 4.6 : 2.8) * dt);
          const moving = md > 0.3;
          if (moving) { q.u += mu / md * sp; q.v += mv / md * sp; q.run = (q.run || 0) + sp / 0.9 * Math.PI; }
          const [x, z] = P.onPitch(q.u, q.v), [lx, lz] = P.onPitch(game.bu, game.bv);
          pose(q.i, x, moving ? Math.abs(Math.cos(q.run || 0)) * 0.06 : 0, z, Math.atan2(lx - x, lz - z), q.run || 0, moving ? 0.9 : 0);
        }
      }
    }
    // padel: the ball crosses the net from one player to a player on the other side, they shuffle to meet it
    for (const R of rallies) {
      const pl = fx.players.filter((q) => q.kind === 'padel' && q.court === R.ci);
      if (!R.to) { R.from = pl[0]; R.to = pl[2]; R.t = 0; }
      R.t += dt / 1.3;
      if (R.t >= 1) { R.from = R.to; const other = pl.filter((q) => q.side !== R.from.side); R.to = other[Math.floor(rnd() * other.length)]; R.t = 0; }
      const cc = Math.cos(R.c.angle), cs = Math.sin(R.c.angle), w = (u, v) => [R.c.x + cc * u - cs * v, R.c.z + cs * u + cc * v];
      const bu = R.from.u + (R.to.u - R.from.u) * R.t, bv = R.from.v + (R.to.v - R.from.v) * R.t;
      const [bx, bz] = w(bu, bv);
      R.ball.position.set(bx, 1.0 + Math.sin(R.t * Math.PI) * 1.6, bz);
      for (const q of pl) {
        const target = q === R.to ? R.to.home[0] + Math.sin(t * 1.7 + q.i) * 1.2 : q.home[0];
        const du = (target - q.u) * Math.min(1, dt * 2); q.u += du; q.run = (q.run || 0) + Math.abs(du) * 4;
        const [x, z] = w(q.u, q.v), [lx, lz] = w(bu, bv);
        pose(q.i, x, 0, z, Math.atan2(lx - x, lz - z), q.run, Math.min(0.8, Math.abs(du) / dt * 0.5));
      }
    }
    // fires, beams, screens, snow
    fx.flames.forEach((f, k) => { f.scale.set(1 + 0.06 * Math.sin(t * 15 + k), 1 + 0.18 * Math.sin(t * 12 + k * 1.7) + 0.08 * Math.sin(t * 23 + k), 1 + 0.06 * Math.cos(t * 14 + k)); });
    fx.beams.forEach(({ pivot, k }) => { pivot.rotation.y = Math.sin(t * 0.6 + k * 1.3) * 0.7; pivot.children[0].rotation.x = -0.4 - 0.25 * Math.sin(t * 0.8 + k); });
    fx.screens.forEach((s, k) => { s.offset.x = (t * (k ? 0.02 : 0.012)) % 1; });
    if (snow) {
      snow.visible = api.isNight();
      if (snow.visible) {
        const p = snow.geometry.attributes.position, a = p.array, c = api.controls.target;
        snow.position.set(c.x, 0, c.z);
        for (let k = 0; k < a.length; k += 3) {
          a[k + 1] -= dt * (0.8 + (k % 7) * 0.08); a[k] += Math.sin(t + k) * dt * 0.2;
          if (a[k + 1] < 0) { a[k + 1] = 20 + rnd() * 2; a[k] = (rnd() - 0.5) * 90; a[k + 2] = (rnd() - 0.5) * 90; }
        }
        p.needsUpdate = true;
      }
    }
    commit();
    budget = 3;                     // at most three new routes per frame
  }
  return { tick, setExtra, base, max: base + pool.length };
}

/* ---------- the event's structures are not walkable ---------- */
function blockEvent(walk, ev, amphi) {
  const grid = walk.cost.slice(), W = walk.w, H = walk.h, PXM = walk.px;
  // the amphitheatre tiers are steps, not walkways
  if (amphi) for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { if (grid[j * W + i] && amphi.heightAt(walk.x0 + (i + 0.5) / PXM, walk.z0 + (j + 0.5) / PXM) > 0) grid[j * W + i] = 0; }
  const rect = (x, z, w, d, a) => {
    const ca = Math.cos(a), sa = Math.sin(a), r = Math.hypot(w, d) / 2;
    const i0 = Math.floor((x - r - walk.x0) * PXM), i1 = Math.ceil((x + r - walk.x0) * PXM), j0 = Math.floor((z - r - walk.z0) * PXM), j1 = Math.ceil((z + r - walk.z0) * PXM);
    for (let j = Math.max(0, j0); j <= Math.min(H - 1, j1); j++) for (let i = Math.max(0, i0); i <= Math.min(W - 1, i1); i++) {
      const px = walk.x0 + (i + 0.5) / PXM - x, pz = walk.z0 + (j + 0.5) / PXM - z;
      const u = px * ca + pz * sa, v = -px * sa + pz * ca;
      if (Math.abs(u) <= w / 2 && Math.abs(v) <= d / 2) grid[j * W + i] = 0;
    }
  };
  const seg = (a, b, t = 0.3) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); rect((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, L, t, Math.atan2(b[1] - a[1], b[0] - a[0])); };
  const SIZE = { kiosk: [2.1, 2.1], cardTable: [3, 3], roundTable: [2.6, 2.6], miniTipi: [1.8, 1.8], snowman: [1.2, 1.2], majlis: [2.8, 2.8], heater: [0.7, 0.7],
    beanbag: [1.1, 1.1], dartboard: [2.4, 0.8], airhockey: [2.4, 1.4], hoop: [1.4, 2.6], minigolf: [6, 4], pergola: [6, 4], firecamp: [6, 6], speed: [2.5, 1.5],
    accuracy: [3.2, 1.2], maze: [8, 6], flag: [0.4, 0.4], bench: [4, 0.7] };
  for (const it of ev.items) {
    const a = it.a || 0;
    if (SIZE[it.t]) rect(it.x, it.z, SIZE[it.t][0], SIZE[it.t][1], a);
    else if (it.t === 'wall') rect(it.x, it.z, it.len, 0.4, a);
    else if (it.t === 'desk' || it.t === 'backdrop' || it.t === 'bleacher') rect(it.x, it.z, it.w, (it.d || 0.3) + 0.4, a);
    else if (it.t === 'stage') rect(it.x, it.z, it.w + 3, it.d + 1, a);
    else if (it.t === 'tipi') rect(it.x, it.z, it.r * 2.2, it.r * 2.2, 0);
    else if (it.t === 'screen') rect(it.x, it.z, it.w + 0.6, 1.4, a);
    else if (it.t === 'gate' || it.t === 'arch') {
      const span = it.t === 'gate' ? it.w / 2 + 0.45 : it.w / 2 + 0.3, ax = it.t === 'gate' ? a + Math.PI / 2 : a;
      for (const s of [-1, 1]) rect(it.x + Math.cos(ax) * s * span, it.z + Math.sin(ax) * s * span, 1.0, 1.2, ax);
    } else if (it.t === 'fence') {
      const pts = it.pts, [gx, gz, gw] = it.gap;
      for (let k = 0; k < pts.length; k++) {
        const a1 = pts[k], b1 = pts[(k + 1) % pts.length], L = Math.hypot(b1[0] - a1[0], b1[1] - a1[1]);
        const tt = ((gx - a1[0]) * (b1[0] - a1[0]) + (gz - a1[1]) * (b1[1] - a1[1])) / (L * L);
        const px = a1[0] + (b1[0] - a1[0]) * tt, pz = a1[1] + (b1[1] - a1[1]) * tt;
        if (tt > 0 && tt < 1 && Math.hypot(px - gx, pz - gz) < 0.5) {
          const kk = gw / 2 / L;
          seg(a1, [a1[0] + (b1[0] - a1[0]) * (tt - kk), a1[1] + (b1[1] - a1[1]) * (tt - kk)]);
          seg([a1[0] + (b1[0] - a1[0]) * (tt + kk), a1[1] + (b1[1] - a1[1]) * (tt + kk)], b1);
        } else seg(a1, b1);
      }
    }
  }
  return grid;
}
