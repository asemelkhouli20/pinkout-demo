// Life in the event: the visitors and the organizing team (walkers.js), the troupe dancing, the tournaments being
// played, flags waving, bulbs twinkling, fires flickering and beams sweeping.
//
//   walk: { w, h, px, x0, z0, cost: Uint8Array }  — from assets/park/walk.png (tools/events.py), 0 = cannot walk
//   built: what buildEvent() returns ({ crowd, actors, fx, winter }), ev: the event from events.json

import { startWalkers } from './walkers.js?v=8';

export function startLife(api, built, ev, walk) {
  const { THREE } = api;
  const { crowd, actors, fx, winter } = built;
  const pose = crowd.userData.pose, commit = crowd.userData.commit;
  const rnd = Math.random;
  const people = actors.map((a) => ({ ...a }));
  const walkers = startWalkers(api, built, ev, walk);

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
    walkers.tick(dt);
    // the troupe on stage: sway and step in rhythm
    for (const p of people) if (p.role === 'dance') pose(p.i, p.x, p.y0 + Math.abs(Math.sin(t * 4.2 + p.i * 0.4)) * 0.07, p.z, p.r + Math.sin(t * 2.1 + p.i * 0.6) * 0.35, t * 4.2 + p.i * 0.4, 1, 'dance');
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
          if (moving) { q.u += mu / md * sp; q.v += mv / md * sp; q.run = (q.run || 0) + sp / 0.72 * Math.PI; }
          const [x, z] = P.onPitch(q.u, q.v), [lx, lz] = P.onPitch(game.bu, game.bv);
          pose(q.i, x, 0, z, Math.atan2(lx - x, lz - z), q.run || 0, moving ? 1 : 0);
        }
      }
      // the referee follows play from a few metres off, and now and then blows and points
      for (const q of fx.players) {
        if (q.kind !== 'ref') continue;
        const gu = Math.max(-P.w / 2 + 1, Math.min(P.w / 2 - 1, game.bu + (game.bu > 0 ? -3.4 : 3.4))), gv = game.bv * 0.85;
        const mu = gu - q.u, mv = gv - q.v, md = Math.hypot(mu, mv), sp = Math.min(md, 2.6 * dt), moving = md > 0.5;
        if (moving) { q.u += mu / md * sp; q.v += mv / md * sp; q.run = (q.run || 0) + sp / 0.72 * Math.PI; }
        const [x, z] = P.onPitch(q.u, q.v), [lx, lz] = P.onPitch(game.bu, game.bv), call = Math.max(0, Math.min(1, Math.min((t % 11) - 8, 9.8 - (t % 11)) * 3));
        pose(q.i, x, 0, z, Math.atan2(lx - x, lz - z), q.run || 0, moving ? 1 : call, moving ? 'walk' : 'point');
      }
      // the assistants keep level with the ball along their own half of the touchline, and raise the flag now and then
      for (const q of fx.players) {
        if (q.kind !== 'linesman') continue;
        const half = P.l / 2 - 1.2, goal = q.side < 0 ? Math.max(-half, Math.min(-0.3, game.bv)) : Math.max(0.3, Math.min(half, game.bv));
        const mv = goal - q.v, sp = Math.min(Math.abs(mv), 2.4 * dt), moving = Math.abs(mv) > 0.25;
        if (moving) { q.v += Math.sign(mv) * sp; q.run = (q.run || 0) + sp / 0.72 * Math.PI; }
        const [x, z] = P.onPitch(q.u, q.v), [mx, mz] = P.onPitch(0, q.v), [nx, nz] = P.onPitch(q.u, q.v + Math.sign(mv || 1));
        const k = (t + (q.side < 0 ? 0 : 6.5)) % 13, up = moving ? 0 : Math.max(0, Math.min(1, Math.min(k - 8, 11.2 - k) * 2.5));
        const h = moving ? Math.atan2(nx - x, nz - z) : Math.atan2(mx - x, mz - z);
        pose(q.i, x, 0, z, h, q.run || 0, moving ? 1 : up, moving ? 'walk' : 'point');
        // the flag stays in the hand: hanging by the leg, or held out and up
        const size = crowd.userData.size(q.i), arm = up * 1.5;
        const hx = 0.215 * size, hy = (0.88 - Math.cos(arm) * 0.37) * size, hz = Math.sin(arm) * 0.37 * size;
        q.flag.position.set(x + Math.cos(h) * hx + Math.sin(h) * hz, hy, z - Math.sin(h) * hx + Math.cos(h) * hz);
        q.flag.rotation.set(-up * 2.3, h, 0);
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
    for (const play of fx.tickers || []) play(t);   // the card tournaments (tournament.js)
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
  }
  return { tick, setExtra: walkers.setExtra, base: walkers.base, max: walkers.max, walkers, pathBetween: walkers.pathBetween };
}

