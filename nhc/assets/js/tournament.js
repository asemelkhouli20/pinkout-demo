// A card tournament on a lawn (Baloot, and the women's Jackaroo): tables in two rows with an aisle from the way in,
// light tables and folding wooden garden chairs that fold flat and stack for storage, players who really play
// (turns, cards thrown to the middle, marbles moving on the Jackaroo board), a host at the door who welcomes people in,
// and a floor organizer who walks the aisle and stops to follow each table.
//
//   item: { game: 'baloot' | 'jackaroo', tables: [[x, z] x 4, in pairs across the aisle], axis, host: [x, z, rotY] }
//   returns tick(t): move everything to time t (seconds)

const SEAT = 0.84;            // chair centre from the table's centre
const DROP = -0.32;           // a seated body sits this much lower than a standing one
const TURN = 2.4;             // seconds a player's turn takes
const COLOURS = ['#c8303a', '#1f6fd0', '#1f9a55', '#e2b02a'];
const ease = (a, b, u) => { const k = Math.min(1, Math.max(0, (u - a) / (b - a))); return k * k * (3 - 2 * k); };

export function buildTournament({ THREE, g, at, mesh, box, std, makePeople, mergeGeometries, rnd, tmp, ground, lite }, it) {
  const women = it.game === 'jackaroo', marbleGame = women;
  const frame = std('#d9dde0', { metalness: 0.55, roughness: 0.35 });
  const trim = std('#0f6b3e', { roughness: 0.8 });
  const felt = std('#13693f', { roughness: 0.95 });
  const acacia = std('#a8743f', { roughness: 0.72 });   // oiled acacia, the folding chairs
  const boardTop = marbleGame ? new THREE.MeshStandardMaterial({ map: jackarooTexture(THREE), roughness: 0.65 }) : felt;

  /* ---------- light furniture, each piece built once and merged ---------- */
  const rod = (x, y0, z, h, r = 0.016) => new THREE.CylinderGeometry(r, r, h, 6).translate(x, y0 + h / 2, z);
  // folding garden chair (client 2026-12-04): acacia slats on two X side frames that fold flat to 9 cm for storage;
  // seat 44 x 40 cm, top 0.49 m; the back legs run on up as the back posts; steel bolt at each cross, steel stretchers
  const beam = (a, b, t = 0.034, w = t) => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
    return new THREE.BoxGeometry(w, d.length(), t).applyMatrix4(new THREE.Matrix4().compose(A.add(B).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1)));
  };
  const chairLegs = mergeGeometries([
    ...[-1, 1].flatMap((s) => [
      beam([s * 0.215, 0, -0.25], [s * 0.215, 0.46, 0.17]),                 // front leg: front foot up to the back of the seat
      beam([s * 0.235, 0, 0.25], [s * 0.235, 0.46, -0.17]),                 // back leg crossing it, to the front of the seat
      beam([s * 0.215, 0.46, 0.17], [s * 0.215, 0.9, 0.25]),                // back post, leaning back
      beam([s * 0.225, 0.44, -0.2], [s * 0.225, 0.44, 0.19], 0.03, 0.03),   // seat rail
    ]),
  ]);
  const chairSeat = mergeGeometries([
    ...[0, 1, 2, 3, 4].map((k) => new THREE.BoxGeometry(0.44, 0.02, 0.066).translate(0, 0.48, -0.17 + k * 0.083)),   // five seat slats
    ...[0, 1, 2].map((k) => beam([-0.21, 0.6 + k * 0.11, 0.2 + k * 0.016], [0.21, 0.6 + k * 0.11, 0.2 + k * 0.016], 0.018, 0.07)),   // three back slats
  ]);
  const chairSteel = mergeGeometries([
    ...[-1, 1].map((s) => new THREE.CylinderGeometry(0.018, 0.018, 0.012, 10).rotateZ(Math.PI / 2).translate(s * 0.255, 0.23, 0)),   // the folding bolts
    beam([-0.215, 0.1, -0.21], [0.215, 0.1, -0.21], 0.016), beam([-0.235, 0.1, 0.21], [0.235, 0.1, 0.21], 0.016),                 // stretchers
  ]);
  const tableLegs = mergeGeometries([-1, 1].flatMap((s) => [-1, 1].flatMap((f) => [rod(s * 0.38, 0.02, f * 0.38, 0.7, 0.022), new THREE.CylinderGeometry(0.075, 0.085, 0.022, 12).translate(s * 0.38, 0.012, f * 0.38)])));

  const tables = it.tables.map(([x, z], n) => {
    const o = at(x, z, -it.axis);
    mesh(tableLegs, frame, o);
    mesh(box(0.95, 0.045, 0.95, 0, 0.7, 0), trim, o);
    mesh(box(0.88, 0.006, 0.88, 0, 0.745, 0), boardTop, o);
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2, c = new THREE.Group(); c.position.set(Math.sin(a) * (SEAT + 0.06), 0, Math.cos(a) * (SEAT + 0.06)); c.rotation.y = a; o.add(c);
      mesh(chairLegs, acacia, c); mesh(chairSeat, acacia, c); mesh(chairSteel, frame, c);
    }
    return { o, x, z, rot: -it.axis, phase: n * 0.9 + rnd() * 0.5 };
  });

  /* ---------- the players, four to a table, and the two organizers ---------- */
  const list = [];
  tables.forEach((tb) => {
    tb.seats = [0, 1, 2, 3].map((k) => {
      const a = k * Math.PI / 2, dx = Math.sin(a), dz = Math.cos(a);
      const w = new THREE.Vector3(dx * SEAT, 0, dz * SEAT).applyAxisAngle(new THREE.Vector3(0, 1, 0), tb.rot);
      const seat = { i: list.length, x: tb.x + w.x, z: tb.z + w.z, r: tb.rot + a + Math.PI, dx, dz };
      list.push([seat.x, seat.z, women ? 'sitF' : 'sitM', seat.r, DROP]);
      return seat;
    });
  });
  const host = { i: list.length, x: it.host[0], z: it.host[1], r: it.host[2] };
  list.push([host.x, host.z, women ? 'orgF' : 'orgM', host.r]);
  // the aisle: the middle of each pair of tables
  const stops = [0, 2].map((k) => [(tables[k].x + tables[k + 1].x) / 2, (tables[k].z + tables[k + 1].z) / 2]);
  const referee = { i: list.length };
  list.push([stops[0][0], stops[0][1], women ? 'orgF' : 'orgM', 0]);
  const crowd = makePeople(THREE, { mergeGeometries, rnd, tmp, ground, lite }, list);
  g.add(crowd);

  /* ---------- the cards in hand, the cards played, and the marbles ---------- */
  const cardGeo = new THREE.BoxGeometry(0.066, 0.1, 0.004);
  const face = std('#f7f5ee', { roughness: 0.6 }), back = std('#0f5c37', { roughness: 0.6 });
  // a hand of three cards as two meshes, the white faces and edges and the green backs (it was three boxes with six
  // materials each: 18 draw calls a hand, over 600 for the tables)
  const hand = [0, 1].map((side) => mergeGeometries([-1, 0, 1].map((j) => {
    const q = cardGeo.clone(), all = cardGeo.index.array;
    q.setIndex(Array.from(side ? all.slice(30, 36) : all.slice(0, 30))); q.clearGroups();
    return q.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(j * 0.045, -Math.abs(j) * 0.008, j * 0.003), new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.45, 0, -j * 0.28)), new THREE.Vector3(1, 1, 1)));
  })));
  tables.forEach((tb) => {
    tb.played = tb.seats.map(() => []);
    tb.fans = tb.seats.map((s) => {
      const fan = new THREE.Group(); fan.position.set(s.dx * 0.37, 0.83, s.dz * 0.37); fan.rotation.y = Math.atan2(s.dx, s.dz); tb.o.add(fan);
      fan.add(new THREE.Mesh(hand[0], face), new THREE.Mesh(hand[1], back));
      return fan;
    });
    // up to eight cards on the table before the trick is gathered
    tb.pile = Array.from({ length: 8 }, () => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.003, 0.1), face); c.visible = false; tb.o.add(c); return c; });
    if (!marbleGame) return;
    const ball = new THREE.SphereGeometry(0.021, 10, 8);
    tb.marbles = COLOURS.map((colour, k) => {
      const m = std(colour, { roughness: 0.25, metalness: 0.2 });
      const runner = new THREE.Mesh(ball, m); tb.o.add(runner);
      // three wait at home, one travels round the ring
      const hx = [-1, 1, 1, -1][k] * 0.23, hz = [-1, -1, 1, 1][k] * 0.23;
      [[-0.03, -0.03], [0.03, -0.03], [-0.03, 0.03]].forEach(([u, v]) => { const w = new THREE.Mesh(ball, m); w.position.set(hx + u, 0.772, hz + v); tb.o.add(w); });
      return { runner, from: k * 12 + Math.floor(rnd() * 8) };
    });
  });
  // a place on the board's square ring (48 holes, 12 to a side)
  const ring = (i) => {
    const R = 0.34, s = ((i % 48) + 48) % 48, side = Math.floor(s / 12), u = (s % 12) / 12 * 2 * R - R;
    return side === 0 ? [u, -R] : side === 1 ? [R, u] : side === 2 ? [-u, R] : [-R, -u];
  };

  /* ---------- the floor organizer's round: stop in the aisle, follow one table, then the other, walk on ---------- */
  const heading = (from, to) => Math.atan2(to[0] - from[0], to[1] - from[1]);
  const walkTime = Math.hypot(stops[1][0] - stops[0][0], stops[1][1] - stops[0][1]) / 0.75;
  const WATCH = 5;
  const round = [
    { at: 0, table: 0, d: WATCH }, { at: 0, table: 1, d: WATCH }, { from: 0, to: 1, d: walkTime },
    { at: 1, table: 2, d: WATCH }, { at: 1, table: 3, d: WATCH }, { from: 1, to: 0, d: walkTime },
  ];
  const roundTime = round.reduce((s, p) => s + p.d, 0);

  function tick(t) {
    // the floor organizer
    let u = (t + (women ? 7 : 0)) % roundTime, part = round[0];
    for (const p of round) { if (u < p.d) { part = p; break; } u -= p.d; }
    let watched = -1, talk = 0;
    if (part.table !== undefined) {
      const [x, z] = stops[part.at], tb = tables[part.table];
      watched = part.table; talk = ease(0.6, 1.3, u) * (1 - ease(3.4, 4.2, u));
      crowd.userData.pose(referee.i, x, 0, z, heading([x, z], [tb.x, tb.z]) + Math.sin(t * 0.9) * 0.12, t * 5, talk, 'talk');
    } else {
      const a = stops[part.from], b = stops[part.to], k = u / part.d;
      crowd.userData.pose(referee.i, a[0] + (b[0] - a[0]) * k, 0, a[1] + (b[1] - a[1]) * k, heading(a, b), u * 0.75 / 0.62 * Math.PI, 1, crowd.userData.real ? 'go' : 'walk');
    }
    // the host at the door: every few seconds a welcome and a hand toward the tables
    const h = t % 7, welcome = ease(0.3, 1, h) * (1 - ease(2.6, 3.4, h));
    crowd.userData.pose(host.i, host.x, 0, host.z, host.r + welcome * 0.7, t * 3, welcome, 'talk');
    // the tables
    tables.forEach((tb, n) => {
      const time = t + tb.phase * TURN, turn = Math.floor(time / TURN), f = time / TURN - turn, mover = turn % 4;
      const reach = ease(0.2, 0.48, f) * (1 - ease(0.66, 0.92, f));
      tb.seats.forEach((s, k) => {
        // the player nearest the organizer looks up and answers with a raised hand
        const answers = watched === n && k === (turn + 2) % 4 && talk > 0.05;
        const lift = answers ? talk * 1.7 : k === mover ? reach : 0;
        crowd.userData.pose(s.i, s.x, DROP, s.z, s.r + (answers ? 0.35 * talk : Math.sin(time * 0.7 + k * 1.9) * 0.07), 0, lift, 'sit');
        tb.fans[k].visible = !(k === mover && f > 0.42 && f < 0.7);
      });
      // cards: the mover lays one in the middle; after two rounds the table is cleared
      const done = turn % 8;
      tb.pile.forEach((c, j) => {
        const seat = tb.seats[(turn - done + j) % 4];
        const flying = j === done ? ease(0.44, 0.68, f) : 1;
        c.visible = j < done || (j === done && f > 0.44);
        if (!c.visible) return;
        const rest = 0.075 + (j % 3) * 0.012, far = rest + (0.36 - rest) * (1 - flying);
        c.position.set(seat.dx * far, 0.752 + j * 0.0032 + Math.sin(flying * Math.PI) * 0.1, seat.dz * far);
        c.rotation.y = Math.atan2(seat.dx, seat.dz) + (j % 3 - 1) * 0.22;
      });
      if (!tb.marbles) return;
      // after laying the card the mover's marble hops on by what the card says
      tb.marbles.forEach((m, k) => {
        const laps = Math.floor((turn + 3 - k) / 4), steps = 2 + ((laps + n + k) % 5);
        let pos = m.from + laps * 4, hop = 0;
        if (k === mover) { const q = ease(0.62, 0.98, f) * steps; pos = m.from + Math.floor((turn - k) / 4) * 4 + Math.min(4, q); hop = Math.abs(Math.sin(q * Math.PI)) * 0.05; }
        const i = Math.floor(pos), a = ring(i), b = ring(i + 1), s = pos - i;
        m.runner.position.set(a[0] + (b[0] - a[0]) * s, 0.772 + hop, a[1] + (b[1] - a[1]) * s);
      });
    });
    crowd.userData.commit();
  }
  tick(3);
  return tick;
}

// the Jackaroo board: wood, the square ring of holes, four coloured homes, the deck of cards in the middle
function jackarooTexture(THREE) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#c99a5e'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#6a4522'; x.lineWidth = 10; x.strokeRect(5, 5, 246, 246);
  const dot = (a, b, r, f) => { x.beginPath(); x.arc(a, b, r, 0, Math.PI * 2); x.fillStyle = f; x.fill(); };
  for (let i = 0; i <= 12; i++) { const t = 29 + i * 16.5; [[t, 29], [t, 227], [29, t], [227, t]].forEach(([a, b]) => dot(a, b, 5, '#5b3b1d')); }
  [['#c8303a', 61, 61], ['#1f6fd0', 195, 61], ['#1f9a55', 195, 195], ['#e2b02a', 61, 195]].forEach(([f, a, b]) => { dot(a, b, 22, f); dot(a, b, 17, '#e9d2a8'); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
