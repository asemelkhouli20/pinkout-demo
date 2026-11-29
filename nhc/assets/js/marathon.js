// The opening run (client, 2026-11-29): the runners set off on the street north of the park, turn into the park where
// the red jogging track begins, follow the track round the east of the park past the theatre, and finish in front of
// the sales center. The course is measured on the model's own lines (the track's centre line from the drawing), so the
// distances shown are the real ones.

// the street along the park's north edge (measured on the model: carriageway from z −110 to −118, ending in a turning
// circle at x ≈ 80), from its east end to the corner where it meets the track (centre line, metres)
const STREET = [[74, -113.6], [50, -113.7], [25, -113.7], [2, -113.5], [-3.4, -111.0], [-3.3, -105.5]];   // west from the turning circle, then straight across the verge onto the track's end
const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const lengthOf = (pts) => pts.reduce((s, p, i) => (i ? s + near(p, pts[i - 1]) : 0), 0);

export function planMarathon(park) {
  // the red track: its two long halves joined end to end into one loop
  const halves = (park.paving?.lanes || []).filter((L) => Math.max(...L.map((p) => p[1])) > -135 && L.length > 20).sort((a, b) => lengthOf(b) - lengthOf(a)).slice(0, 2);
  // (the site's reshaping may already have joined them into one: fitness-court.js)
  let [A, B = []] = halves.map((L) => L.slice());
  if (B.length && near(A[0], A.at(-1)) > 20) {
    const ends = [[A.at(-1), B[0]], [A.at(-1), B.at(-1)], [A[0], B[0]], [A[0], B.at(-1)]].map(([p, q]) => near(p, q));
    const k = ends.indexOf(Math.min(...ends));
    if (k === 1) B.reverse(); else if (k === 2) A.reverse(); else if (k === 3) { A.reverse(); B.reverse(); }
  } else B = [];
  let loop = [...A, ...B];
  // start where the street meets the park, and run east first (round the theatre), as far as the sales center
  const gate = STREET.at(-1);
  let s0 = 0; loop.forEach((p, i) => { if (near(p, gate) < near(loop[s0], gate)) s0 = i; });
  loop = [...loop.slice(s0), ...loop.slice(0, s0)];
  if (loop[Math.min(20, loop.length - 1)][0] < loop[0][0]) loop = [loop[0], ...loop.slice(1).reverse()];
  let fi = 0; loop.forEach((p, i) => { if (near(p, [6, -31]) < near(loop[fi], [6, -31])) fi = i; });
  const track = loop.slice(0, fi + 1), east = track;
  const path = [...STREET, ...track];
  const street = Math.round(lengthOf(STREET) + near(STREET.at(-1), east[0])), onTrack = Math.round(lengthOf(track));
  const xs = path.map((p) => p[0]), zs = path.map((p) => p[1]);
  return {
    path, start: STREET[0], enter: east[0], finish: track.at(-1), street, track: onTrack, length: street + onTrack,
    view: [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...zs) + Math.max(...zs)) / 2],
  };
}

export function buildMarathon({ THREE, g, at, mesh, box, std, sign, M, glow, pools, makePeople, mergeGeometries, rnd, tmp, ground, lite, winter }, plan) {
  const P = plan.path, cum = [0];
  for (let k = 1; k < P.length; k++) cum.push(cum[k - 1] + near(P[k], P[k - 1]));
  const total = cum.at(-1);
  const pointAt = (d) => {
    d = Math.max(0, Math.min(total - 1e-3, d));
    let lo = 0, hi = cum.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= d) lo = m; else hi = m; }
    const k = (d - cum[lo]) / Math.max(1e-6, cum[hi] - cum[lo]);
    const x = P[lo][0] + (P[hi][0] - P[lo][0]) * k, z = P[lo][1] + (P[hi][1] - P[lo][1]) * k;
    return [x, z, Math.atan2(P[hi][0] - P[lo][0], P[hi][1] - P[lo][1])];
  };

  /* ---------- the start and finish gantries, a chequered line, the clock ---------- */
  const deep = std(winter ? '#5a1f1b' : '#0d5c38', { roughness: 0.8 });
  const gantry = (d, label, sub, width) => {
    const [x, z, h] = pointAt(d), o = at(x, z, h);   // turned with the course: local x runs across it, the banner faces the runners
    const w = width / 2 + 0.6;
    for (const s of [-1, 1]) mesh(box(0.45, 4.2, 0.45, s * w, 0, 0), deep, o);
    const banner = sign(label, { sub, aspect: (w * 2 + 0.45) / 1.0 });
    mesh(box(w * 2 + 0.45, 1.0, 0.35, 0, 4.2, 0), [deep, deep, deep, deep, banner, banner], o);
    const check = document.createElement('canvas'); check.width = 256; check.height = 32;
    const c = check.getContext('2d'); for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? '#111' : '#fff'; c.fillRect(i * 16, j * 16, 16, 16); }
    const t = new THREE.CanvasTexture(check); t.colorSpace = THREE.SRGBColorSpace;
    mesh(new THREE.PlaneGeometry(w * 2, 0.5).rotateX(-Math.PI / 2).translate(0, 0.03, 0), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }), o, false);
    return o;
  };
  gantry(2, 'انطلاق ماراثون الافتتاح', winter ? 'شتاء الفرسان' : 'روح الفرسان', 8);
  const fin = gantry(total - 0.5, 'خط النهاية', winter ? 'شتاء الفرسان' : 'روح الفرسان', 3.6);
  const clock = sign('00:42:17', { sub: 'الوقت', aspect: 2 });
  mesh(box(0.1, 1.9, 0.1, 3.2, 0, -1.2), M.black, fin); mesh(box(1.3, 0.65, 0.1, 3.2, 1.9, -1.2), [M.black, M.black, M.black, M.black, clock, clock], fin);
  // the entrance from the street onto the track, marked with cones
  for (let d = cum[STREET_N] - 6; d < cum[STREET_N] + 8; d += 2.2) for (const s of [-1, 1]) {
    const [x, z, h] = pointAt(d), o = at(x + Math.cos(h) * s * 2.2, z - Math.sin(h) * s * 2.2, 0);
    mesh(new THREE.ConeGeometry(0.16, 0.5, 10).translate(0, 0.25, 0), std('#f26a1b'), o, false);
  }
  pools([[...pointAt(total - 1).slice(0, 2), 4], [...pointAt(2).slice(0, 2), 4]], '#ffe2b0', 0.6);
  // from the street onto the track (client, 2026-11-29: no kerb or planting bed across the way): the red surface runs on
  // from the track's end to the edge of the road, so the course is one continuous run
  {
    const a = cum[STREET_N - 2] + 4.9, b = cum[STREET_N] - 0.3, n = Math.ceil((b - a) / 0.5), pos = [], index = [];   // from the road's edge to the track's end
    for (let k = 0; k <= n; k++) {
      const [x, z, h] = pointAt(a + (b - a) * k / n), cx = Math.cos(h), cz = -Math.sin(h);
      // level across, just above the highest of road, paving and bed under it (no flicker against the paving)
      const top = Math.max(...[-1.45, 0, 1.45].map((e) => ground(x + cx * e, z + cz * e)));
      for (const e of [-1.45, 1.45]) { const px = x + cx * e, pz = z + cz * e; pos.push(px, top + 0.11, pz); }
      if (k < n) { const i0 = k * 2; index.push(i0, i0 + 2, i0 + 1, i0 + 1, i0 + 2, i0 + 3); }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(index); geo.computeVertexNormals();
    mesh(geo, std('#a5473c', { roughness: 0.95, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }), g, false);
  }

  /* ---------- the runners, marshals at the turn and the finish, people cheering ---------- */
  const COLOURS = ['#f2611c', '#1d62c9', '#f0c21c', '#cf2436', '#7a3fb3', '#17914d'];
  const runners = [], list = [];
  // one pack, as at the start of a race: about sixty runners spread over fifty metres
  const N = lite ? 30 : 60;
  for (let k = 0; k < N; k++) {
    runners.push({ i: list.length, d: 30 + rnd() * 50, v: 2.7 + rnd() * 0.45, lane: rnd() - 0.5, phase: rnd() * 6 });
    list.push([P[0][0], P[0][1], 'player', 0, 0, COLOURS[k % COLOURS.length], 1 + (k % 6)]);
  }
  const still = [];
  const stand = (d, side, who, gap = 2.6) => {
    const [x, z, h] = pointAt(d), px = x + Math.cos(h) * side * gap, pz = z - Math.sin(h) * side * gap;
    still.push({ i: list.length, x: px, z: pz, r: Math.atan2(x - px, z - pz), who, beat: rnd() * 9 });
    list.push([px, pz, who, Math.atan2(x - px, z - pz)]);
  };
  stand(cum[STREET_N] - 3, 1, 'orgM'); stand(cum[STREET_N] + 3, -1, 'orgF');
  stand(total - 3, 1, 'orgM'); stand(total - 3, -1, 'safety');
  for (let k = 0; k < 10; k++) stand(total - 6 - k * 1.1, k % 2 ? 1 : -1, ['thobe', 'abaya', 'kid'][k % 3], 2.3 + (k % 3) * 0.5);
  for (let k = 0; k < 6; k++) stand(6 + k * 1.3, k % 2 ? 1 : -1, ['thobe', 'abaya', 'kid'][k % 3], 5.2);
  const crowd = makePeople(THREE, { mergeGeometries, rnd, tmp, ground, lite }, list);
  g.add(crowd);
  const pose = crowd.userData.pose;
  let last = null;
  // the race (client, 2026-11-29): when the run's slide begins the runners line up behind the start line and wait; they
  // set off together as the drone reaches the start, and whoever finishes stands aside by the finish. Nobody vanishes.
  let mode = 'run';
  const u0 = [P[1][0] - P[0][0], P[1][1] - P[0][1]], l0 = Math.hypot(...u0); u0[0] /= l0; u0[1] /= l0;
  const h0 = Math.atan2(u0[0], u0[1]);
  const placeAt = (d) => (d >= 0 ? pointAt(d) : [P[0][0] + u0[0] * d, P[0][1] + u0[1] * d, h0]);
  const lineUp = () => runners.forEach((r, k) => { r.d = -0.8 - Math.floor(k / 8) * 0.95; r.lane = ((k % 8) / 7 - 0.5) * 0.92; r.v = 2.9 + rnd() * 0.55; r.ramp = 0; r.done = false; });
  const tick = (t) => {
    const dt = last === null ? 0 : Math.min(0.05, Math.max(0, t - last)); last = t;
    runners.forEach((r, k) => {
      if (r.done) {   // finished: stands aside past the finish, cheering the others in
        const [x, z, h] = pointAt(total - 2.5 - (k % 6) * 0.9), side = k % 2 ? 1 : -1, off = 2.6 + (k % 3) * 0.6;
        pose(r.i, x + Math.cos(h) * side * off, 0, z - Math.sin(h) * side * off, h - side * 1.2, t * 9 + k, 0.6, 'clap');
        return;
      }
      if (mode === 'hold') {   // lined up behind the start, ready
        const [x, z, h] = placeAt(r.d);
        pose(r.i, x + Math.cos(h) * r.lane * 6.4, 0, z - Math.sin(h) * r.lane * 6.4, h, 0, 0, 'walk');
        return;
      }
      const before = r.d;
      r.ramp = Math.min(1, (r.ramp ?? 1) + dt / 1.6);   // from standing to a run over the first seconds
      r.d += r.v * r.ramp * dt;
      if (r.d >= total - 0.5) { r.done = true; return; }
      // the street is wide (7 m), the track narrow (2.6 m): the pack spreads and closes up accordingly
      const width = r.d < cum[STREET_N] - 4 ? 6.4 : 2.1;
      const [x, z, h] = placeAt(r.d), lx = x + Math.cos(h) * r.lane * width, lz = z - Math.sin(h) * r.lane * width;
      r.phase += Math.max(0, r.d - before) / 0.72 * Math.PI;
      pose(r.i, lx, 0, lz, h, r.phase, 1, 'walk');
    });
    for (const s of still) {
      const k = (t + s.beat) % 6, cheer = s.who.startsWith('org') || s.who === 'safety' ? 0 : Math.max(0, Math.min(1, Math.min(k - 1, 4 - k) * 3));
      const point = s.who.startsWith('org') ? Math.max(0, Math.min(1, Math.min(k - 2, 5 - k) * 3)) : 0;
      pose(s.i, s.x, 0, s.z, s.r, t * 11, cheer || point, point ? 'point' : 'clap');
    }
    crowd.userData.commit();
  };
  tick.hold = () => { mode = 'hold'; lineUp(); };
  tick.go = () => { if (mode === 'hold') mode = 'run'; };
  return tick;
}
const STREET_N = STREET.length;   // the course's point where the street ends and the track begins
