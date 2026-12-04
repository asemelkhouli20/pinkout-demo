// Life in the event: the visitors and the organizing team (walkers.js), the troupe dancing, the tournaments being
// played, flags waving, bulbs twinkling, fires flickering and beams sweeping.
//
//   walk: { w, h, px, x0, z0, cost: Uint8Array }  — from assets/park/walk.png (tools/events.py), 0 = cannot walk
//   built: what buildEvent() returns ({ crowd, actors, fx, winter }), ev: the event from events.json

import { startWalkers } from './walkers.js?v=33';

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

  /* ---------- the real people play for real (desktop): run at their true pace, pass with a kick, swing at the ball ---------- */
  const real = !!crowd.userData.real && crowd.userData.has?.('kick');
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const turn = (q, h, rate, dt) => { q.h ??= h; q.h += Math.max(-rate * dt, Math.min(rate * dt, wrap(h - q.h))); };
  // step towards a goal with a runner's acceleration and braking, at most vmax; returns the distance still to go
  const run = (q, gu, gv, vmax, dt) => {
    const du = gu - q.u, dv = gv - q.v, d = Math.hypot(du, dv);
    const want = d < 0.12 ? 0 : Math.min(vmax, d * 2.2);
    q.sp = (q.sp || 0) + Math.max(-9 * dt, Math.min(6 * dt, want - (q.sp || 0)));
    const st = Math.min(d, q.sp * dt);
    if (d > 1e-3) { q.u += du / d * st; q.v += dv / d * st; q.mu = du / d; q.mv = dv / d; }
    return d;
  };
  const KICK_AT = 0.5;
  const FB = { state: 'loose', owner: null, next: null, from: [0, 0], to: [0, 0], prog: 1, dur: 1, loft: 0 };
  let kickLen = 1.2;
  function football(dt, t) {
    const field = fx.players.filter((q) => q.kind === 'football');
    if (!field.length) return;
    kickLen = crowd.userData.clipTime(field[0].i, 'kick') || 1.2;
    const half = P.l / 2, side = P.w / 2;
    const clampU = (u) => Math.max(-side + 0.9, Math.min(side - 0.9, u)), clampV = (v) => Math.max(-half + 0.9, Math.min(half - 0.9, v));
    // the ball: rolling (slowing down) or lofted to where it was played, then loose until somebody plays it
    if (FB.state === 'roll') {
      FB.prog = Math.min(1, FB.prog + dt / FB.dur);
      const k = 1 - (1 - FB.prog) ** 2;
      game.bu = FB.from[0] + (FB.to[0] - FB.from[0]) * k; game.bv = FB.from[1] + (FB.to[1] - FB.from[1]) * k;
      if (FB.prog >= 1) FB.state = 'loose';
    }
    const B = FB.state === 'roll' ? FB.to : [game.bu, game.bv];
    // who plays it next: the nearest to where the ball will be (keepers only in their own area)
    let owner = FB.state === 'kick' ? FB.owner : null;
    if (!owner) {
      let best = 1e9;
      for (const q of field) {
        const d = Math.hypot(q.u - B[0], q.v - B[1]) - (q === FB.owner ? 1.5 : 0);
        if (q.keeper && Math.abs(B[1] - q.home[1]) > 3.2) continue;
        if (d < best) { best = d; owner = q; }
      }
      if (owner !== FB.owner) { FB.owner = owner; FB.next = null; }
    }
    if (!FB.next) {   // a pass to a team-mate, forward of them; now and then a long ball up the pitch
      const mates = field.filter((q) => q.team === owner.team && q !== owner && !q.keeper), m = mates[Math.floor(rnd() * mates.length)];
      const fwd = owner.team ? -1 : 1;
      FB.next = rnd() < 0.15 || owner.keeper ? [clampU((rnd() - 0.5) * P.w * 0.6), clampV(fwd * (rnd() * half * 0.6))]
        : [clampU(m.u + (rnd() - 0.5) * 2), clampV(m.v + fwd * (0.8 + rnd() * 2.2))];
    }
    const dx = FB.next[0] - B[0], dz = FB.next[1] - B[1], dl = Math.hypot(dx, dz) || 1, dir = [dx / dl, dz / dl];
    // the kick: the player stands behind the ball facing the pass, swings, and the ball goes at the moment of contact
    if (FB.state === 'loose' && Math.hypot(owner.u - (B[0] - dir[0] * 0.55), owner.v - (B[1] - dir[1] * 0.55)) < 0.35 && (owner.sp || 0) < 2.5) {
      FB.state = 'kick'; owner.kick = 0; owner.kh = Math.atan2(...pitchDir(dir));
    }
    if (FB.state === 'kick') {
      owner.kick += dt;
      if (owner.kick >= KICK_AT) {
        FB.state = 'roll'; FB.from = [game.bu, game.bv]; FB.to = FB.next; FB.prog = 0;
        const len = Math.hypot(FB.to[0] - game.bu, FB.to[1] - game.bv);
        FB.dur = 0.3 + len / 8.5; FB.loft = len > 9 ? Math.min(1.8, len * 0.11) : 0; FB.owner = null; FB.next = null;
      }
    }
    const [bx, bz] = P.onPitch(game.bu, game.bv);
    ball.position.set(bx, 0.11 + (FB.state === 'roll' ? Math.sin(FB.prog * Math.PI) * FB.loft : 0), bz);
    // everybody else: the nearest opponent closes the ball down between it and his goal, one team-mate of each side
    // offers himself beside it, the rest keep their shape and shift with play, keepers stay on their line
    for (let team = 0; team < 2; team++) {
      const mine = field.filter((q) => q.team === team && !q.keeper && q !== owner).sort((a, b) => Math.hypot(a.u - B[0], a.v - B[1]) - Math.hypot(b.u - B[0], b.v - B[1]));
      const own = team ? 1 : -1;   // the goal this team defends is at v = own * half
      mine.forEach((q, n) => {
        if (n === 0 && owner.team !== team) { q.gu = B[0] * 0.92; q.gv = B[1] + own * 1.7; }
        else if (n === 0) { const sd = B[0] > 0 ? -1 : 1; q.gu = B[0] + sd * 3; q.gv = B[1] - own * 2.4; }
        else { q.gu = q.home[0] + (B[0] - q.home[0]) * 0.35; q.gv = q.home[1] + (B[1] - q.home[1]) * 0.35; }
      });
    }
    for (const q of field) {
      if (q.keeper && q !== owner) { q.gu = Math.max(-1.6, Math.min(1.6, B[0] * 0.3)); q.gv = q.home[1]; }
      if (q === owner) { q.gu = B[0] - dir[0] * 0.55; q.gv = B[1] - dir[1] * 0.55; }
      q.gu = clampU(q.gu); q.gv = clampV(q.gv);
    }
    for (const q of field) {
      if (q.kick != null && q.kick < kickLen) { if (q !== owner || FB.state !== 'kick') q.kick += dt; q.sp = 0; continue; }
      q.kick = null;
      run(q, q.gu, q.gv, q === owner ? 5.4 : q.keeper ? 2.6 : 3.6, dt);
    }
    // nobody stands inside anybody: players closer than 1.1 m step apart (a kicking player holds his place)
    const ref = fx.players.find((q) => q.kind === 'ref'), all = ref ? [...field, ref] : field;
    for (let a = 0; a < all.length; a++) for (let b = a + 1; b < all.length; b++) {
      const A = all[a], Bq = all[b], du = Bq.u - A.u, dv = Bq.v - A.v, d = Math.hypot(du, dv), gap = A === ref || Bq === ref ? 2.0 : 1.1;
      if (d >= gap) continue;
      const nu = d > 1e-3 ? du / d : 1, nv = d > 1e-3 ? dv / d : 0, fa = A.kick != null ? 0 : Bq.kick != null ? 1 : 0.5;
      A.u -= nu * (gap - d) * fa; A.v -= nv * (gap - d) * fa; Bq.u += nu * (gap - d) * (1 - fa); Bq.v += nv * (gap - d) * (1 - fa);
    }
    const [lx, lz] = P.onPitch(game.bu, game.bv);
    for (const q of field) {
      const [x, z] = P.onPitch(q.u, q.v);
      if (q.kick != null) { turn(q, q.kh, 9, dt); pose(q.i, x, 0, z, q.h, 0, 0, 'kick'); continue; }
      const moving = (q.sp || 0) > 0.35;
      // running: facing the way they run; standing: on their toes, turned to the ball
      turn(q, moving ? Math.atan2(...pitchDir([q.mu, q.mv])) : Math.atan2(lx - x, lz - z), moving ? 8 : 4, dt);
      pose(q.i, x, 0, z, q.h, 0, 0, moving ? 'go' : 'ready');
    }
    // the referee follows play a few metres off; the assistants keep level with the ball along their touchline
    for (const q of fx.players) {
      if (q.kind === 'ref') {
        run(q, Math.max(-side + 1, Math.min(side - 1, game.bu + (game.bu > 0 ? -3.4 : 3.4))), game.bv * 0.85, 3.2, dt);
        const [x, z] = P.onPitch(q.u, q.v), moving = (q.sp || 0) > 0.35, call = Math.max(0, Math.min(1, Math.min((t % 11) - 8, 9.8 - (t % 11)) * 3));
        turn(q, moving ? Math.atan2(...pitchDir([q.mu, q.mv])) : Math.atan2(lx - x, lz - z), moving ? 7 : 4, dt);
        pose(q.i, x, 0, z, q.h, 0, call, moving ? 'go' : 'point');
      } else if (q.kind === 'linesman') {
        const h2 = half - 1.2, goal = q.side < 0 ? Math.max(-h2, Math.min(-0.3, game.bv)) : Math.max(0.3, Math.min(h2, game.bv));
        run(q, q.u, goal, 3, dt);
        const [x, z] = P.onPitch(q.u, q.v), [mx, mz] = P.onPitch(0, q.v), moving = (q.sp || 0) > 0.35;
        const k = (t + (q.side < 0 ? 0 : 6.5)) % 13, up = moving ? 0 : Math.max(0, Math.min(1, Math.min(k - 8, 11.2 - k) * 2.5));
        turn(q, moving ? Math.atan2(...pitchDir([q.mu, q.mv])) : Math.atan2(mx - x, mz - z), moving ? 7 : 4, dt);
        pose(q.i, x, 0, z, q.h, 0, up, moving ? 'go' : 'point');
        inHand(q.flag, q.i, 0, FLAG_GRIP);
      }
    }
  }
  // a direction on the pitch (u across, v along) as a direction in the world
  const pitchDir = ([du, dv]) => { const ca = Math.cos(P.angle), sa = Math.sin(P.angle); return [ca * du - sa * dv, sa * du + ca * dv]; };

  // put an object in a hand: the hand's place from the pose being shown, and how the object sits in the grip
  const hm = new THREE.Matrix4(), hp = new THREE.Vector3(), hq = new THREE.Quaternion(), hs = new THREE.Vector3();
  // the hand bone (measured): x along the fingers, y out of the palm, z along the thumb; held things go through the
  // fist 8.5 cm from the wrist. A racket: handle along the thumb, face along the palm. A flag: the stick out past the
  // thumb, the cloth flat to the palm
  const basis = (x, y, z) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(...x), new THREE.Vector3(...y), new THREE.Vector3(...z)));
  const RACKET_GRIP = basis([-1, 0, 0], [0, 0, 1], [0, 1, 0]), FLAG_GRIP = basis([0, 1, 0], [0, 0, -1], [-1, 0, 0]);
  const FIST = new THREE.Vector3(), HOLD = { racket: -0.05, flag: 0.02 };
  function inHand(obj, i, side, grip) {
    if (!obj || !crowd.userData.handAt(i, side, hm)) return;
    hm.decompose(hp, hq, hs);
    const size = crowd.userData.size(i);
    obj.quaternion.copy(hq).multiply(grip);
    obj.position.copy(hp).add(FIST.set(0.085 * size, 0, 0).applyQuaternion(hq)).add(FIST.set(0, (grip === RACKET_GRIP ? HOLD.racket : HOLD.flag) * size, 0).applyQuaternion(obj.quaternion));
    obj.scale.setScalar(size);
  }
  // the troupe's ardah canes: a thin dark cane in the right hand of each performer (the client's picture, 2026-12-04)
  const canes = new Map();
  if (real) {
    const caneGeo = new THREE.CylinderGeometry(0.011, 0.014, 0.95, 6).translate(0, -0.22, 0), caneMat = new THREE.MeshStandardMaterial({ color: '#6b4524', roughness: 0.6 });
    for (const p of people) if (p.role === 'dance') { const c = new THREE.Mesh(caneGeo, caneMat); c.castShadow = true; built.group.add(c); canes.set(p, c); }
  }
  // padel rackets: a black frame round a coloured face with a perforated look, a grip in tape
  const rackets = new Map();
  if (real) {
    const face = new THREE.MeshStandardMaterial({ color: '#1d1d1f', roughness: 0.45, metalness: 0.1 });
    const rim = new THREE.MeshStandardMaterial({ color: '#d7ff3a', roughness: 0.5 });
    const head = new THREE.CylinderGeometry(0.125, 0.125, 0.034, 20).rotateX(Math.PI / 2).scale(1, 1.12, 1).translate(0, 0.28, 0);
    const edge = new THREE.TorusGeometry(0.128, 0.012, 6, 24).scale(1, 1.12, 1).translate(0, 0.28, 0);
    const handle = new THREE.CylinderGeometry(0.016, 0.018, 0.17, 8).translate(0, 0.06, 0);
    for (const q of fx.players) {
      if (q.kind !== 'padel') continue;
      const r = new THREE.Group();
      r.add(new THREE.Mesh(head, face), new THREE.Mesh(edge, rim), new THREE.Mesh(handle, face));
      r.traverse((o) => { o.castShadow = true; });
      built.group.add(r); rackets.set(q, r);
    }
  }
  if (/debug/.test(location.search)) (window.__lifes ||= []).push({ fx, crowd, rackets, FB, RACKET_GRIP, FLAG_GRIP, inHand });
  const FLY = 1.3, CONTACT = 0.62;
  function rally(R, dt, t) {
    const pl = fx.players.filter((q) => q.kind === 'padel' && q.court === R.ci);
    const lead = (q) => crowd.userData.clipTime(q.i, 'forehand') || 1.3;
    if (!R.to) { R.from = pl[0]; R.to = pl[2]; R.t = 0; R.aim = R.to.home[0]; }
    R.t += dt / FLY;
    if (R.t >= 1) {   // the receiver has played it: it goes over the net to one of the other pair, to one side of them
      R.from = R.to; const other = pl.filter((q) => q.side !== R.from.side); R.to = other[Math.floor(rnd() * other.length)]; R.t = 0;
      R.aim = Math.max(-4.2, Math.min(4.2, R.to.home[0] + (rnd() - 0.5) * 2.4));
    }
    const cc = Math.cos(R.c.angle), cs = Math.sin(R.c.angle), w = (u, v) => [R.c.x + cc * u - cs * v, R.c.z + cs * u + cc * v];
    const fu = R.from.u, fv = R.from.v, tu = R.aim + (R.to.side < 0 ? 0.55 : -0.55), tv = R.to.v;   // played off the right side
    const bu = fu + (tu - fu) * R.t, bv = fv + (tv - fv) * R.t;
    const [bx, bz] = w(bu, bv);
    R.ball.position.set(bx, 1.0 + Math.sin(R.t * Math.PI) * 1.6, bz);
    for (const q of pl) {
      // the receiver gets across to where the ball will come and swings as it arrives; the rest take their places again
      if (q === R.to && R.t > 0 && FLY * (1 - R.t) <= CONTACT && q.swing == null) q.swing = 0;
      if (q.swing != null) { q.swing += dt; if (q.swing > lead(q)) q.swing = null; }
      const gu = q === R.to ? R.aim : q.home[0];
      run(q, gu, q.v, q === R.to ? 3.2 : 1.8, dt);
      const [x, z] = w(q.u, q.v), [lx, lz] = w(bu, bv), [ox, oz] = w(R.from.u, R.from.v), moving = (q.sp || 0) > 0.6 && q.swing == null;
      const [mx, mz] = [cc * (q.mu || 0), cs * (q.mu || 0)];
      turn(q, q.swing != null ? Math.atan2(ox - x, oz - z) - (q.side < 0 ? 0.5 : -0.5) * 0 : moving ? Math.atan2(mx, mz) : Math.atan2(lx - x, lz - z), moving ? 8 : 5, dt);
      pose(q.i, x, 0, z, q.h, 0, 0, q.swing != null ? 'forehand' : moving ? 'go' : 'ready');
      inHand(rackets.get(q), q.i, 0, RACKET_GRIP);
    }
  }

  function tick(dt, t) {
    if (window.__freeze) return;      // ?debug: hold everybody still to look at one pose
    walkers.tick(dt);
    // the troupe on stage: sway and step in rhythm
    for (const p of people) if (p.role === 'dance') {
      if (real) { pose(p.i, p.x, p.y0, p.z, p.r + Math.sin(t * 0.9) * 0.12, 0, 1, 'dance'); inHand(canes.get(p), p.i, 0, FLAG_GRIP); }   // in a line, swaying together, canes up
      else pose(p.i, p.x, p.y0 + Math.abs(Math.sin(t * 4.2 + p.i * 0.4)) * 0.07, p.z, p.r + Math.sin(t * 2.1 + p.i * 0.6) * 0.35, t * 4.2 + p.i * 0.4, 1, 'dance');
    }
    if (real) { if (game) football(dt, t); for (const R of rallies) rally(R, dt, t); }
    // 5-a-side: the ball goes from player to player, the nearest two of each team chase it, keepers guard
    if (game && !real) {
      game.t -= dt;
      if (game.t <= 0) { game.tu = (rnd() - 0.5) * (P.w - 3); game.tv = (rnd() - 0.5) * (P.l - 4); game.t = 1.2 + rnd() * 2; game.hop = 0; }
      const du = game.tu - game.bu, dv = game.tv - game.bv, dd = Math.hypot(du, dv), st = Math.min(dd, 7 * dt);
      if (dd > 0.01) { game.bu += du / dd * st; game.bv += dv / dd * st; }
      game.hop += dt;
      const [bx, bz] = P.onPitch(game.bu, game.bv);
      ball.position.set(bx, 0.11 + Math.max(0, Math.sin(Math.min(1, game.hop / 1.2) * Math.PI)) * (dd > 3 ? 0.9 : 0.1), bz);
      // each team meets the ball from its own side; the second chaser holds a support spot beside and behind it
      // (both used to run onto the ball itself and stood inside each other — client, 3 Dec 2026)
      const field = fx.players.filter((q) => q.kind === 'football');
      for (let team = 0; team < 2; team++) {
        const mine = field.filter((q) => q.team === team), back = team ? 1 : -1;
        const chasers = mine.filter((q) => !q.keeper).sort((a, b) => Math.hypot(a.u - game.bu, a.v - game.bv) - Math.hypot(b.u - game.bu, b.v - game.bv)).slice(0, 2);
        const side = game.bu > 0 ? -1 : 1;
        for (const q of mine) {
          const goal = q.keeper ? [game.bu * 0.3, q.home[1]]
            : q === chasers[0] ? [game.bu, game.bv + back * 0.55]
            : q === chasers[1] ? [game.bu + side * 2.6, game.bv + back * 2.2]
            : [q.home[0] + (game.bu - q.home[0]) * 0.35, q.home[1] + (game.bv - q.home[1]) * 0.35];
          const mu = goal[0] - q.u, mv = goal[1] - q.v, md = Math.hypot(mu, mv), sp = Math.min(md, (chasers.includes(q) ? 4.6 : 2.8) * dt);
          q.moving = md > 0.3;
          if (q.moving) { q.u += mu / md * sp; q.v += mv / md * sp; q.run = (q.run || 0) + sp / 0.72 * Math.PI; }
        }
      }
      // nobody stands inside anybody: players closer than 1.2 m step apart, and the referee keeps 2 m off
      const ref = fx.players.find((q) => q.kind === 'ref'), all = ref ? [...field, ref] : field;
      for (let a = 0; a < all.length; a++) for (let b = a + 1; b < all.length; b++) {
        const A = all[a], B = all[b], du = B.u - A.u, dv = B.v - A.v, d = Math.hypot(du, dv), gap = A === ref || B === ref ? 2.0 : 1.2;
        if (d >= gap) continue;
        const push = (gap - d) / 2, nu = d > 1e-3 ? du / d : 1, nv = d > 1e-3 ? dv / d : 0;
        A.u -= nu * push; A.v -= nv * push; B.u += nu * push; B.v += nv * push;
      }
      for (const q of field) {
        const [x, z] = P.onPitch(q.u, q.v), [lx, lz] = P.onPitch(game.bu, game.bv);
        pose(q.i, x, 0, z, Math.atan2(lx - x, lz - z), q.run || 0, q.moving ? 1 : 0);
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
    if (!real) for (const R of rallies) {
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

