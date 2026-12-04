// The play tables of the fitness court come to life during the events (client, 2026-11-28): visitors play table tennis
// (rallies, the ball bouncing on each half) and table football (hands on the rods, the ball darting about), friends
// watch and clap, one organizer walks from table to table and talks with the players, and one welcomes at the edge.
// The tables themselves are permanent (fitness-court.js). Returns tick(t).

import { PINGPONG, FOOSBALL } from './fitness-court.js?v=32';

export function buildCourtGames({ THREE, g, makePeople, mergeGeometries, rnd, tmp, ground, lite, std, keepOut = [] }) {
  const list = [];
  const add = (x, z, who, rot, y0 = 0, shirt) => { list.push([x, z, who, rot, y0, shirt]); return list.length - 1; };
  const face = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);

  /* ---------- table tennis: a player at each end ---------- */
  const pairs = [['player', 'player', '#0b8a4a', '#f4f4f4'], ['kid', 'kid', '#e05a8a', '#3d7bd8'], ['thobe', 'thobe']];
  const tennis = PINGPONG.map(([x, z], n) => {
    const [a, b, ca, cb] = pairs[n % pairs.length], reach = a === 'kid' ? 1.78 : 1.95;
    const ends = [-1, 1].map((s, k) => { const px = x + s * reach; return { i: add(px, z, k ? b : a, face(px, z, x, z), 0, k ? cb : ca), x: px, z, s, who: k ? b : a }; });
    return { x, z, ends, phase: n * 0.37, speed: n === 2 ? 0.82 : 1 + n * 0.12 };
  });
  /* ---------- table football: two a side, hands on the rods ---------- */
  const mixes = [['kid', 'kid', 'kid', 'kid'], ['player', 'thobe', 'player', 'thobe'], ['thobe', 'kid', 'thobe', 'kid']];
  const shirts = ['#f08a3c', '#3d7bd8', '#6fbf73', '#e64545'];
  const football = FOOSBALL.map(([x, z], n) => {
    const spots = [[-0.34, -0.8], [0.34, -0.8], [-0.34, 0.8], [0.34, 0.8]];
    const players = spots.map(([u, w], k) => { const who = mixes[n % 3][k]; return { i: add(x + u, z + w * (who === 'kid' ? 0.93 : 1), who, face(x + u, z + w, x + u, z), 0, shirts[(k + n) % 4]), x: x + u, z: z + w * (who === 'kid' ? 0.93 : 1), r: face(x + u, z + w, x + u, z), k }; });
    return { x, z, players, from: [0, 0], to: [0, 0], t: 1, last: 0 };
  });
  /* ---------- friends watching ---------- */
  const watch = [[-35.0, -89.0, -33.1, -91.0], [-31.0, -89.1, -33.1, -87.0], [-28.9, -88.7, -26.4, -90.5], [-23.9, -88.6, -26.4, -86.9], [-24.2, -92.0, -26.4, -90.5], [-23.8, -84.9, -21.9, -87.1], [-29.2, -84.9, -26.4, -86.9]];
  const fans = watch.map(([x, z, tx, tz], n) => { const who = ['thobe', 'abaya', 'kid', 'abaya', 'thobe', 'kid', 'abaya'][n]; return { i: add(x, z, who, face(x, z, tx, tz)), x, z, r: face(x, z, tx, tz), beat: n * 1.3 }; });
  /* ---------- the two organizers ---------- */
  const host = { i: add(-37.4, -82.6, 'orgM', face(-37.4, -82.6, -50, -76)), x: -37.4, z: -82.6, r: face(-37.4, -82.6, -50, -76) };
  // the floor organizer's round: stand by a table, talk with its player, walk on
  const round = [[-31.0, -91.9, tennis[0].ends[1]], [-31.2, -86.0, football[0].players[3]], [-28.9, -85.4, tennis[2].ends[0]], [-24.1, -90.2, tennis[1].ends[1]], [-23.6, -85.6, football[2].players[2]], [-30.2, -88.8, tennis[1].ends[0]]];
  const guide = { i: add(round[0][0], round[0][1], 'orgF', 0) };
  const crowd = makePeople(THREE, { mergeGeometries, rnd, tmp, ground, lite }, list);
  g.add(crowd);
  // the players, their friends and the organizer's round keep their room to themselves
  for (const [x, z] of list) keepOut.push([x, z, 0.55]);
  for (const [x, z] of [...PINGPONG, ...FOOSBALL]) keepOut.push([x, z, 1.5]);

  /* ---------- bats, balls ---------- */
  const red = std('#c8342c', { roughness: 0.6 }), white = std('#fbfbf8', { roughness: 0.5, emissive: '#555555' });
  const batGeo = new THREE.CylinderGeometry(0.083, 0.083, 0.014, 16).rotateX(Math.PI / 2);
  const ball = () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), white); g.add(m); return m; };
  tennis.forEach((tb) => { tb.ball = ball(); tb.bats = tb.ends.map(() => { const m = new THREE.Mesh(batGeo, red); g.add(m); return m; }); });
  football.forEach((tb) => { tb.ball = ball(); tb.ball.scale.setScalar(0.65); });

  // the round: seconds at each stop, then the walk to the next
  const legs = round.map((p, i) => { const q = round[(i + 1) % round.length]; return { stay: 5.5, walk: Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.8 }; });
  const cycle = legs.reduce((s, l) => s + l.stay + l.walk, 0);
  const H = 0.76;

  return function tick(t) {
    let u = t % cycle, at = 0;
    while (u > legs[at].stay + legs[at].walk) { u -= legs[at].stay + legs[at].walk; at++; }
    let talking = null, talk = 0;
    const [gx, gz, listener] = round[at];
    if (u < legs[at].stay) {
      talk = Math.max(0, Math.min(1, Math.min(u - 0.4, legs[at].stay - 0.6 - u) * 2)); talking = listener;
      const to = [listener.x, listener.z];
      crowd.userData.pose(guide.i, gx, 0, gz, face(gx, gz, ...to) + Math.sin(t) * 0.1, t * 5, talk, 'talk');
    } else {
      const k = (u - legs[at].stay) / legs[at].walk, [nx, nz] = round[(at + 1) % round.length];
      const x = gx + (nx - gx) * k, z = gz + (nz - gz) * k, walked = k * legs[at].walk * 0.8;
      crowd.userData.pose(guide.i, x, 0, z, face(gx, gz, nx, nz), walked / 0.62 * Math.PI, 1, crowd.userData.real ? 'go' : 'walk');
    }
    const wave = Math.max(0, Math.min(1, Math.min((t % 8) - 0.5, 3.4 - (t % 8)) * 2));
    crowd.userData.pose(host.i, host.x, 0, host.z, host.r + wave * 0.5, t * 3, wave, 'talk');

    tennis.forEach((tb) => {
      // one crossing: the ball leaves one end, bounces on the far half, and is struck again
      const time = t * 1.25 * tb.speed + tb.phase * 4, n = Math.floor(time), f = time - n, from = tb.ends[n % 2], to = tb.ends[(n + 1) % 2];
      const x0 = tb.x + from.s * 1.42, x1 = tb.x + to.s * 1.42, aim = (k) => Math.sin(k * 7.3 + tb.phase) * 0.42;
      const z = tb.z + aim(n) + (aim(n + 1) - aim(n)) * f, x = x0 + (x1 - x0) * f;
      const y = f < 0.62 ? H + 0.03 + Math.abs(Math.sin(Math.PI * (0.35 + f / 0.62 * 0.65))) * 0.3 * (1 - f * 0.4) : H + 0.03 + Math.sin(Math.PI * (f - 0.62) / 0.76) * 0.2;
      tb.ball.position.set(x, y, z);
      tb.ends.forEach((e, k) => {
        const striking = e === from ? Math.max(0, 1 - f * 3.2) : e === to ? Math.max(0, (f - 0.68) / 0.32) : 0;
        // the player shuffles sideways to where the ball is going
        const meet = tb.z + (e === to ? aim(n + 1) : aim(n)) * 0.9, side = (e.side ?? tb.z) + (meet - (e.side ?? tb.z)) * 0.08;
        e.side = side;
        const answering = talking === e && talk > 0.2;
        crowd.userData.pose(e.i, e.x, 0, side, face(e.x, side, answering ? gx : tb.x, answering ? gz : tb.z + (side - tb.z) * 0.6), 0, answering ? talk : 0.35 + striking * 0.8, answering ? 'talk' : 'swing');
        tb.bats[k].position.set(e.x - e.s * (0.42 + striking * 0.14), (e.who === 'kid' ? 0.84 : 0.98) + striking * 0.06, side + 0.2 * e.s);
        tb.bats[k].rotation.set(0, e.s * 1.2, 0.3 + striking * 0.5);
      });
    });
    football.forEach((tb, n) => {
      if (t - tb.last > tb.t) { tb.from = tb.to; tb.to = [(rnd() - 0.5) * 1.0, (rnd() - 0.5) * 0.46]; tb.last = t; tb.t = 0.25 + rnd() * 0.7; }
      const k = Math.min(1, (t - tb.last) / Math.min(tb.t, 0.35));
      tb.ball.position.set(tb.x + tb.from[0] + (tb.to[0] - tb.from[0]) * k, 0.735, tb.z + tb.from[1] + (tb.to[1] - tb.from[1]) * k);
      tb.players.forEach((p) => {
        const answering = talking === p && talk > 0.2;
        // the one nearest the ball works his rod hardest
        const near = Math.max(0, 1 - Math.hypot(tb.x + tb.to[0] - p.x, tb.z + tb.to[1] - p.z) / 1.2);
        crowd.userData.pose(p.i, p.x + Math.sin(t * 3.1 + p.k * 2 + n) * 0.045 * near, 0, p.z, answering ? face(p.x, p.z, gx, gz) : p.r + Math.sin(t * 1.7 + p.k) * 0.05, t * (8 + near * 8) + p.k * 2, answering ? talk : 0.4 + near * 0.6, answering ? 'talk' : 'hold');
      });
    });
    for (const fan of fans) {
      const k = (t + fan.beat * 3) % 11, cheer = Math.max(0, Math.min(1, Math.min(k - 8, 10.4 - k) * 3));
      crowd.userData.pose(fan.i, fan.x, 0, fan.z, fan.r + Math.sin(t * 0.6 + fan.beat) * 0.22, t * 11, cheer, 'clap');
    }
    crowd.userData.commit();
  };
}
