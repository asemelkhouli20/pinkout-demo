// Food and drinks in the Roman theatre (client, 2026-11-28): small carts round the sides of the arena, never behind
// the stage, each with its seller serving two visitors, and two roaming sellers with trays who walk along the front of
// the seats and behind the rugs, stopping to offer what they carry.
//   item: { t: 'theatreVendors' };  amphi from scene.js;  stage: the stage item ({ x, z, faceX, faceZ })

const SALE = 7;

export function buildConcessions({ THREE, g, at, mesh, box, std, sign, M, glow, pools, amphi, stage, winter, makePeople, mergeGeometries, rnd, tmp, ground, lite, keepOut = [] }) {
  if (!amphi || !stage) return null;
  const { cx, cz } = amphi;
  const fx = stage.faceX - stage.x, fz = stage.faceZ - stage.z, fl = Math.hypot(fx, fz), f = [fx / fl, fz / fl], side = [-f[1], f[0]];
  const away = Math.atan2(f[1], f[0]);           // the way the stage looks, as a plan angle from the arena's centre
  const list = [], carts = [], roam = [];
  const face = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
  const add = (x, z, who, r, apron) => { list.push([x, z, who, r, 0, apron]); return list.length - 1; };

  const KINDS = winter
    ? [['شوكولاتة ساخنة', 'cups', '#7a2e28'], ['شاي كرك', 'dallah', '#8a5a24'], ['ذرة وكستناء', 'popcorn', '#9a3b22'], ['وجبات خفيفة', 'trays', '#31543f']]
    : [['قهوة عربية وتمر', 'dallah', '#6b4a22'], ['عصائر ومشروبات', 'cups', '#0f6b3e'], ['فشار', 'popcorn', '#b0322c'], ['سندويشات ووجبات', 'trays', '#31543f']];
  const wood = std('#8a5f3a', { roughness: 0.8 }), top = std('#e9dcc2', { roughness: 0.6 }), brass = std('#c9a24c', { metalness: 0.75, roughness: 0.3 });
  const cup = std('#f7f4ec', { roughness: 0.5 }), corn = std('#f2d36b', { roughness: 0.9 }), bread = std('#c58a47', { roughness: 0.9 });
  const juice = ['#f08a2c', '#d8434f', '#8ac23f', '#f2c42e'].map((c) => std(c, { roughness: 0.4 }));
  const bulb = glow(std('#fff2d8', { emissive: '#ffc774' }), 3);
  const dallah = new THREE.LatheGeometry([[0.001, 0], [0.075, 0.005], [0.09, 0.05], [0.062, 0.12], [0.034, 0.19], [0.05, 0.23], [0.02, 0.27], [0.001, 0.31]].map(([r, y]) => new THREE.Vector2(r, y)), 14);
  const spout = new THREE.ConeGeometry(0.018, 0.16, 8).rotateZ(-0.9).translate(0.11, 0.17, 0);

  // four carts at the sides of the arena, all well in front of the stage (degrees round from the way it looks)
  [-100, -62, 62, 100].forEach((deg, n) => {
    const a = away + deg * Math.PI / 180, R = 11.45;
    const x = cx + Math.cos(a) * R, z = cz + Math.sin(a) * R, rot = face(x, z, cx, cz);
    const [name, goods, colour] = KINDS[n];
    const o = at(x, z, rot);
    const canvas = std(colour, { roughness: 0.9, side: THREE.DoubleSide }), pale = std('#f3ead6', { roughness: 0.9, side: THREE.DoubleSide });
    mesh(box(1.8, 0.72, 0.66, 0, 0.2, 0), wood, o);
    mesh(box(1.94, 0.05, 0.8, 0, 0.92, 0), top, o);
    for (const s of [-1, 1]) {
      mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.07, 18).rotateX(Math.PI / 2).translate(s * 0.62, 0.26, 0.36), M.black, o);
      mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.09, 12).rotateX(Math.PI / 2).translate(s * 0.62, 0.26, 0.37), brass, o, false);
      mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.45, 8).translate(s * 0.88, 1.65, -0.3), M.black, o);
    }
    for (let k = 0; k < 8; k++) {     // the striped awning, sloping to the front
      const strip = mesh(new THREE.PlaneGeometry(0.255, 1.12), k % 2 ? pale : canvas, o);
      strip.rotation.x = -Math.PI / 2 + 0.2; strip.position.set(-0.89 + k * 0.255, 2.34, 0.08);
    }
    const board = sign(name, { sub: winter ? 'شتاء الفرسان' : 'روح الفرسان', aspect: 4.6, light: true });
    mesh(box(1.9, 0.4, 0.05, 0, 1.94, 0.6), [wood, wood, wood, wood, board, wood], o);
    const front = sign(name, { aspect: 3.2, wood: true });
    mesh(box(1.5, 0.46, 0.02, 0, 0.34, 0.342), [wood, wood, wood, wood, front, wood], o, false);
    for (const u of [-0.7, -0.35, 0, 0.35, 0.7]) mesh(new THREE.SphereGeometry(0.035, 8, 6).translate(u, 1.7, 0.56), bulb, o, false);
    if (goods === 'dallah') {
      for (const u of [-0.55, -0.28]) { mesh(dallah.clone().translate(u, 0.945, -0.05), brass, o); mesh(spout.clone().translate(u, 0.945, -0.05), brass, o, false); }
      for (let k = 0; k < 6; k++) mesh(new THREE.CylinderGeometry(0.028, 0.02, 0.045, 10).translate(0.0 + k * 0.09, 0.97, 0.18), cup, o, false);
      mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.04, 18).translate(0.55, 0.965, -0.05), brass, o, false);
      for (let k = 0; k < 14; k++) mesh(new THREE.SphereGeometry(0.03, 8, 6).scale(1.5, 0.8, 0.9).translate(0.55 + (rnd() - 0.5) * 0.24, 1.0 + (k % 2) * 0.025, -0.05 + (rnd() - 0.5) * 0.2), std('#4a2410', { roughness: 0.5 }), o, false);
    } else if (goods === 'cups') {
      for (let k = 0; k < 4; k++) {
        mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.32, 14).translate(-0.62 + k * 0.3, 1.105, -0.08), juice[k], o, false);
        mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.04, 14).translate(-0.62 + k * 0.3, 1.29, -0.08), M.metal, o, false);
      }
      for (let k = 0; k < 7; k++) mesh(new THREE.CylinderGeometry(0.036, 0.027, 0.11, 10).translate(-0.3 + k * 0.1, 1.0, 0.22), cup, o, false);
    } else if (goods === 'popcorn') {
      mesh(box(0.62, 0.5, 0.42, -0.45, 0.945, -0.05), std('#eaf3f6', { transparent: true, opacity: 0.28, depthWrite: false }), o, false);
      mesh(box(0.66, 0.1, 0.46, -0.45, 1.445, -0.05), canvas, o);
      for (let k = 0; k < 60; k++) mesh(new THREE.IcosahedronGeometry(0.035, 0).translate(-0.45 + (rnd() - 0.5) * 0.52, 0.98 + rnd() * 0.16, -0.05 + (rnd() - 0.5) * 0.32), corn, o, false);
      for (let k = 0; k < 5; k++) mesh(new THREE.CylinderGeometry(0.06, 0.042, 0.14, 10).translate(0.1 + k * 0.15, 1.015, 0.14), k % 2 ? canvas : cup, o, false);
    } else {
      for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) {
        const u = -0.6 + k * 0.4, w = -0.14 + r * 0.3;
        mesh(box(0.32, 0.025, 0.2, u, 0.945, w), M.white, o, false);
        mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.24, 10).rotateZ(Math.PI / 2).translate(u, 1.02, w), bread, o, false);
      }
    }
    const local = (lx, lz) => [x + lx * Math.cos(rot) + lz * Math.sin(rot), z - lx * Math.sin(rot) + lz * Math.cos(rot)];
    const [sx, sz] = local(0.1, -0.62);
    const seller = add(sx, sz, n % 2 ? 'abaya' : 'thobe', rot, colour);
    const buyers = [[0.05, 0.82, ['thobe', 'abaya', 'thobe', 'abaya'][n]], [0.62, 1.3, n % 2 ? 'kid' : 'abaya']].map(([lx, lz, who]) => { const [px, pz] = local(lx, lz); return { i: add(px, pz, who, face(px, pz, sx, sz)), x: px, z: pz, r: face(px, pz, sx, sz) }; });
    carts.push({ seller, x: sx, z: sz, r: rot, buyers, beat: n * 1.9 });
    pools([[x, z, 2.6]], '#ffc477', 0.7);
    keepOut.push([x, z, 1.4]);
  });

  /* ---------- the two roaming sellers ---------- */
  const arc = (R, from, to, n = 24) => Array.from({ length: n + 1 }, (_, k) => { const a = away + (from + (to - from) * k / n) * Math.PI / 180; return [cx + Math.cos(a) * R, cz + Math.sin(a) * R]; });
  const behind = Array.from({ length: 13 }, (_, k) => { const s = -7 + k * 14 / 12; return [stage.x + f[0] * 16.1 + side[0] * s, stage.z + f[1] * 16.1 + side[1] * s]; });
  const trays = winter ? ['#7a4a26', '#f7f4ec'] : ['#c9a24c', '#f08a2c'];
  [[arc(12.3, -44, 44), 'thobe'], [behind, 'thobe']].forEach(([path, who], n) => {
    const len = [0]; for (let k = 1; k < path.length; k++) len.push(len[k - 1] + Math.hypot(path[k][0] - path[k - 1][0], path[k][1] - path[k - 1][1]));
    const total = len[len.length - 1];
    const tray = new THREE.Group(); g.add(tray);
    mesh(new THREE.CylinderGeometry(0.27, 0.25, 0.035, 20), std(trays[0], { metalness: 0.6, roughness: 0.35 }), tray);
    for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283; mesh(new THREE.CylinderGeometry(0.036, 0.028, 0.1, 10).translate(Math.cos(a) * 0.16, 0.068, Math.sin(a) * 0.16), k % 2 ? cup : std(trays[1], { roughness: 0.5 }), tray, false); }
    roam.push({ i: add(path[0][0], path[0][1], who, 0, n ? '#6b4a22' : '#0f6b3e'), path, len, total, d: n * total / 2, dir: 1, wait: 0, since: n * 2, heading: 0, phase: 0, tray });
  });

  const crowd = makePeople(THREE, { mergeGeometries, rnd, tmp, ground, lite }, list);
  g.add(crowd);
  const pose = crowd.userData.pose, real = !!crowd.userData.real && !!crowd.userData.has?.('tray');
  const pulse = (k, from, to) => Math.max(0, Math.min(1, Math.min(k - from, to - k) * 2.8));
  let last = null;
  return (t) => {
    const dt = last === null ? 0 : Math.min(0.05, Math.max(0, t - last)); last = t;
    for (const c of carts) {
      const k = (t + c.beat) % SALE, turnTo = Math.floor((t + c.beat) / SALE) % 2, b = c.buyers[turnTo];
      const give = k > 4.8;
      pose(c.seller, c.x, 0, c.z, face(c.x, c.z, b.x, b.z), t * 4, give ? 0.35 : 0.8 * pulse(k, 0.2, 2.4), give ? 'hold' : 'talk');
      c.buyers.forEach((q, j) => {
        let mode = 'talk', amount = 0, r = q.r;
        if (j === turnTo) { if (k > 2.4 && k < 4.6) amount = 0.75 * pulse(k, 2.4, 4.6); else if (give) { mode = 'point'; amount = 0.62 * pulse(k, 5, SALE - 0.1); } }
        else { const o = c.buyers[turnTo]; r = face(q.x, q.z, o.x, o.z) * 0.35 + q.r * 0.65 + Math.sin(t * 0.7 + j) * 0.1; amount = 0.4 * pulse((t + j * 3) % 11, 6, 8.5); }
        pose(q.i, q.x, 0, q.z, r, t * 4 + j, amount, mode);
      });
    }
    for (const w of roam) {
      let walking = false, moved = 0;
      if (w.wait > 0) w.wait -= dt;
      else {
        walking = true; moved = 0.72 * dt; w.d += moved * w.dir; w.since += dt;
        if (w.d > w.total || w.d < 0) { w.d = Math.max(0, Math.min(w.total, w.d)); w.dir = -w.dir; w.wait = 3; }
        else if (w.since > 6.5) { w.since = 0; w.wait = 5; }
      }
      let k = 1; while (k < w.len.length - 1 && w.len[k] < w.d) k++;
      const a = w.path[k - 1], b = w.path[k], u = (w.d - w.len[k - 1]) / Math.max(1e-4, w.len[k] - w.len[k - 1]);
      const x = a[0] + (b[0] - a[0]) * u, z = a[1] + (b[1] - a[1]) * u;
      // walking: along the way; stopped: turned to the guests — the seats for the one at the front, the rugs for the other
      const want = walking ? face(a[0], a[1], b[0], b[1]) + (w.dir < 0 ? Math.PI : 0) : w === roam[0] ? face(cx, cz, x, z) : face(x, z, stage.x, stage.z);
      w.heading += Math.max(-4 * dt, Math.min(4 * dt, Math.atan2(Math.sin(want - w.heading), Math.cos(want - w.heading))));
      if (walking) { w.phase += moved / (0.62 * 0.8) * Math.PI; pose(w.i, x, 0, z, w.heading, w.phase, 0.8, real ? 'gocarry' : 'carry'); }
      else pose(w.i, x, 0, z, w.heading, 0, 1, real ? 'tray' : 'carry');
      w.tray.position.set(x + Math.sin(w.heading) * 0.42, ground(x, z) + 1.13, z + Math.cos(w.heading) * 0.42);
      w.tray.rotation.y = w.heading;
    }
    crowd.userData.commit();
  };
}
