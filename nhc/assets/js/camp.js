// The quiet Arabic sitting camp on the raised lawn beside the fitness court (client, 2026-11-28: a calm Arabic
// majlis with lights round it, as at a camp): a fire in the middle, four majlis of sadu rugs and floor cushions round
// it, a black-hair tent (beit al-shaar) at the back and two small canvas tents, a coffee corner with a coffee server
// going round, strings of warm lamps on wooden poles, lanterns marking the way in, and a wooden sign at the entrance.
// The lawn is a mound, so every rug is laid over the ground and everything else stands at its own spot's height.
//   item: { t: 'camp', x, z }   (the centre; the way in is from the south, +z)

export function buildCamp({ THREE, g, at, mesh, box, std, sign, M, glow, pools, makePeople, mergeGeometries, rnd, tmp, ground, lite, keepOut = [], fx, bulbGeo, bulbMat }, camp) {
  const X = (u) => camp.x + u, Z = (v) => camp.z + v;
  const up = (u, v) => ground(X(u), Z(v));
  const face = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
  // every piece of the camp on its own, for the click-to-inspect panel and the bill of quantities (event3d.js turns
  // these into sheet records): world centre, turn (rotation.y), width (local x), depth (local z), height
  const pieces = camp.pieces = [];
  const piece = (t, x, z, rot, w, d, h, extra = {}) => pieces.push({ t, x, z, rot, w, d, h, ...extra });

  /* ---------- cloth: sadu weaving, black goat-hair, canvas ---------- */
  const texture = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  const sadu = texture(256, 256, (x, w) => {
    x.fillStyle = '#8f1d1c'; x.fillRect(0, 0, w, w);
    const band = (y, h, c) => { x.fillStyle = c; x.fillRect(0, y, w, h); };
    const teeth = (y, h, c, n, flip) => { x.fillStyle = c; for (let k = 0; k < n; k++) { const s = w / n; x.beginPath(); x.moveTo(k * s, y + (flip ? 0 : h)); x.lineTo(k * s + s / 2, y + (flip ? h : 0)); x.lineTo((k + 1) * s, y + (flip ? 0 : h)); x.fill(); } };
    band(8, 22, '#16110f'); teeth(11, 16, '#efe3c8', 16, false);
    band(46, 6, '#efe3c8'); band(56, 4, '#d07a28');
    band(78, 44, '#16110f'); for (let k = 0; k < 8; k++) { x.fillStyle = k % 2 ? '#efe3c8' : '#c33a24'; x.beginPath(); x.moveTo(k * 32 + 16, 82); x.lineTo(k * 32 + 30, 100); x.lineTo(k * 32 + 16, 118); x.lineTo(k * 32 + 2, 100); x.fill(); x.fillStyle = '#16110f'; x.fillRect(k * 32 + 13, 97, 6, 6); }
    band(140, 4, '#d07a28'); band(148, 6, '#efe3c8');
    band(170, 22, '#16110f'); teeth(173, 16, '#efe3c8', 16, true);
    band(206, 12, '#a82a22'); band(222, 8, '#efe3c8'); band(234, 12, '#16110f');
    for (let k = 0; k < 2600; k++) { x.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,.16)' : 'rgba(255,220,180,.1)'; x.fillRect(rnd() * w, rnd() * w, 3, 1); }
  });
  const hair = texture(256, 256, (x, w) => {
    x.fillStyle = '#2b221c'; x.fillRect(0, 0, w, w);
    for (let k = 0; k < 256; k += 3) { x.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '150,125,100'},${0.1 + rnd() * 0.18})`; x.fillRect(0, k, w, 1.6); }
    [[40, '#d8c9a8', 5], [52, '#8f1d1c', 12], [68, '#d8c9a8', 3], [186, '#d8c9a8', 3], [194, '#8f1d1c', 10], [208, '#d8c9a8', 5]].forEach(([y, c, h]) => { x.fillStyle = c; x.fillRect(0, y, w, h); });
  });
  const cloth = (map, k, extra = {}) => glow(std('#ffffff', { map, emissive: '#ffb878', emissiveMap: map, roughness: 0.95, ...extra }), k);
  const rugMat = cloth(sadu, 0.32), cushionMat = cloth(sadu, 0.3), tentMat = cloth(hair, 0.12, { side: THREE.DoubleSide });
  const deep = glow(std('#5a1514', { emissive: '#7a3018', roughness: 0.95 }), 0.35);
  const wood = std('#6e4a2a', { roughness: 0.85 }), brass = std('#c9a24c', { metalness: 0.75, roughness: 0.3 }), stone = std('#8d8274', { roughness: 1, flatShading: true });
  const canvasMat = std('#e6dcc6', { roughness: 0.95, side: THREE.DoubleSide });   // plain canvas: lit by the lamps, not glowing (client, 2026-12-04)
  const glass = glow(std('#fff0cc', { emissive: '#ffb458' }), 3.2);

  // a cloth laid over the ground: w x d, centred at (u, v), turned by rot
  const lay = (u, v, w, d, rot, material, lift = 0.03) => {
    const geo = new THREE.PlaneGeometry(w, d, Math.ceil(w * 3), Math.ceil(d * 3)).rotateX(-Math.PI / 2), p = geo.attributes.position, uv = geo.attributes.uv;
    const c = Math.cos(rot), s = Math.sin(rot);
    for (let k = 0; k < p.count; k++) {
      const a = p.getX(k), b = p.getZ(k), x = X(u) + a * c + b * s, z = Z(v) - a * s + b * c;
      uv.setXY(k, a / 1.6, b / 1.6);
      p.setXYZ(k, x, ground(x, z) + lift, z);
    }
    geo.computeVertexNormals();
    return mesh(geo, material, g, false);
  };
  const lantern = (x, z, big = 1) => {
    const o = at(x, z, rnd() * 3);
    piece('lantern', x, z, 0, 0.22 * big, 0.22 * big, 0.04 + 0.42 * big, { big });
    mesh(box(0.2 * big, 0.04, 0.2 * big), brass, o, false);
    mesh(new THREE.CylinderGeometry(0.075 * big, 0.075 * big, 0.22 * big, 6).translate(0, 0.04 + 0.11 * big, 0), glass, o, false);
    for (let k = 0; k < 6; k++) mesh(box(0.012, 0.22 * big, 0.012, Math.cos(k * 1.047) * 0.082 * big, 0.04, Math.sin(k * 1.047) * 0.082 * big), brass, o, false);
    mesh(new THREE.ConeGeometry(0.11 * big, 0.12 * big, 6).translate(0, 0.04 + 0.28 * big, 0), brass, o, false);
    mesh(new THREE.TorusGeometry(0.045 * big, 0.008, 6, 12).translate(0, 0.04 + 0.38 * big, 0), brass, o, false);
  };
  const dallahShape = new THREE.LatheGeometry([[0.001, 0], [0.08, 0.005], [0.098, 0.05], [0.064, 0.13], [0.034, 0.2], [0.052, 0.24], [0.022, 0.29], [0.001, 0.34]].map(([r, y]) => new THREE.Vector2(r, y)), 14);
  const dallah = (parent, u, y, v) => {
    mesh(dallahShape.clone().translate(u, y, v), brass, parent, false);
    mesh(new THREE.ConeGeometry(0.02, 0.17, 8).rotateZ(-0.9).translate(u + 0.12, y + 0.18, v), brass, parent, false);
    mesh(new THREE.TorusGeometry(0.075, 0.012, 6, 14, Math.PI * 1.2).rotateZ(Math.PI * 0.4).translate(u - 0.085, y + 0.17, v), brass, parent, false);
  };
  // floor cushions along a line, in short lengths that follow the slope: seat, back bolster, and arm cushions between
  const cushions = (a, b, inward) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 0.5)), rot = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
    for (let k = 0; k < n; k++) {
      const x = a[0] + (b[0] - a[0]) * (k + 0.5) / n, z = a[1] + (b[1] - a[1]) * (k + 0.5) / n, o = at(x, z, rot);
      const back = Math.sin(rot) * (inward[0] - x) + Math.cos(rot) * (inward[1] - z) > 0 ? -1 : 1;
      mesh(box(L / n + 0.01, 0.19, 0.62), cushionMat, o);
      mesh(box(L / n + 0.01, 0.34, 0.2, 0, 0.19, back * 0.24), cushionMat, o);
      mesh(new THREE.CylinderGeometry(0.075, 0.075, L / n + 0.01, 10).rotateZ(Math.PI / 2).translate(0, 0.56, back * 0.24), deep, o, false);
      if (k % 3 === 1) mesh(box(0.2, 0.17, 0.5, 0, 0.19, -back * 0.04), deep, o);
    }
  };

  /* ---------- the fire, in a stone fire-pit table (client's picture): nothing burns on the grass ---------- */
  const fire = [0, 0.4];
  const pit = at(X(fire[0]), Z(fire[1]), Math.PI / 4);
  piece('firePit', X(fire[0]), Z(fire[1]), Math.PI / 4, 1.5, 1.5, 0.68);
  {
    const concrete = texture(256, 256, (x, w) => {
      x.fillStyle = '#a9a7a2'; x.fillRect(0, 0, w, w);
      for (let k = 0; k < 7000; k++) { const v = 120 + rnd() * 90; x.fillStyle = `rgba(${v},${v - 2},${v - 6},0.5)`; x.fillRect(rnd() * w, rnd() * w, 1 + rnd() * 1.5, 1 + rnd() * 1.5); }
    });
    const stoneTop = std('#ffffff', { map: concrete, roughness: 0.92 });
    const W = 1.5, H = 0.42, top = 0.13;
    // the narrower plinth, then the thick top slab overhanging it, with a round bowl in its middle
    mesh(box(W * 0.74, H - top, W * 0.74), stoneTop, pit);
    const slab = new THREE.Shape([[-W / 2, -W / 2], [W / 2, -W / 2], [W / 2, W / 2], [-W / 2, W / 2]].map(([u, v]) => new THREE.Vector2(u, v)));
    const hole = new THREE.Path(); hole.absarc(0, 0, 0.36, 0, Math.PI * 2, true); slab.holes.push(hole);
    mesh(new THREE.ExtrudeGeometry(slab, { depth: top, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 1, curveSegments: 32 }).rotateX(-Math.PI / 2).translate(0, H - top, 0), stoneTop, pit);
    mesh(new THREE.CylinderGeometry(0.36, 0.34, 0.12, 32, 1, true).translate(0, H - 0.06, 0), std('#26272a', { metalness: 0.4, roughness: 0.6, side: THREE.DoubleSide }), pit, false);
    mesh(new THREE.CircleGeometry(0.34, 32).rotateX(-Math.PI / 2).translate(0, H - 0.1, 0), std('#3b3c3f', { roughness: 0.8 }), pit, false);
    mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.03, 24).translate(0, H - 0.085, 0), std('#c9cbce', { metalness: 0.8, roughness: 0.3 }), pit, false);
    // the glass wind guard round the bowl
    mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.26, 40, 1, true).translate(0, H + 0.13, 0), new THREE.MeshStandardMaterial({ color: '#dfe9ee', roughness: 0.05, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }), pit, false);
    const flame = (u, v, r, h, colour) => { const m = mesh(new THREE.ConeGeometry(r, h, 10).translate(0, h / 2, 0), glow(std(colour, { emissive: colour, transparent: true, opacity: 0.85 }), 1.25), pit, false); m.position.set(u, H - 0.07, v); fx.flames.push(m); };
    flame(0, 0, 0.12, 0.42, '#f2520a'); flame(0.06, 0.04, 0.08, 0.3, '#ff7a12'); flame(-0.05, -0.03, 0.07, 0.26, '#ffa01e');
    // a tray with the coffee pot and cups on the slab, by the fire
    dallah(pit, 0.5, H + 0.01, 0.5);
    for (let k = 0; k < 3; k++) mesh(new THREE.CylinderGeometry(0.03, 0.022, 0.05, 10).translate(-0.52 + k * 0.09, H + 0.035, 0.52), M.white, pit, false);
  }

  /* ---------- four majlis round the fire ---------- */
  const guests = [], list = [];
  const add = (x, z, who, r, y0 = 0, apron) => { list.push([x, z, who, r, y0, apron]); return list.length - 1; };
  [[-7.3, -0.5], [7.5, 0.3], [-4.7, 5.1], [5.3, 5.3]].forEach(([u, v], n) => {
    const cx = X(u), cz = Z(v), dx = X(fire[0]) - cx, dz = Z(fire[1]) - cz, d = Math.hypot(dx, dz), f = [dx / d, dz / d], s = [-f[1], f[0]];
    const p = (side, ahead) => [cx + s[0] * side + f[0] * ahead, cz + s[1] * side + f[1] * ahead];
    const rot = Math.atan2(dx, dz);
    piece('campMajlis', cx, cz, rot, 3.9, 3.3, 0.64, { n: n + 1 });
    lay(u, v, 3.9, 3.3, rot, rugMat, 0.035);
    cushions(p(-1.6, -1.25), p(1.6, -1.25), p(0, 0));
    cushions(p(-1.62, -0.92), p(-1.62, 0.75), p(0, 0));
    cushions(p(1.62, -0.92), p(1.62, 0.75), p(0, 0));
    // a low table with coffee, cups and a plate of dates
    const t = at(...p(0, 0.15), rot);
    mesh(box(1.15, 0.05, 0.7, 0, 0.26, 0), wood, t);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) mesh(box(0.06, 0.26, 0.06, a * 0.5, 0, b * 0.27), wood, t, false);
    dallah(t, -0.32, 0.31, -0.08);
    for (let k = 0; k < 5; k++) mesh(new THREE.CylinderGeometry(0.03, 0.022, 0.05, 10).translate(-0.08 + k * 0.09, 0.335, 0.18), M.white, t, false);
    mesh(new THREE.CylinderGeometry(0.19, 0.16, 0.035, 18).translate(0.26, 0.327, -0.08), brass, t, false);
    for (let k = 0; k < 12; k++) mesh(new THREE.SphereGeometry(0.028, 7, 5).scale(1.5, 0.8, 0.9).translate(0.26 + (rnd() - 0.5) * 0.2, 0.36, -0.08 + (rnd() - 0.5) * 0.18), std('#4a2410', { roughness: 0.5 }), t, false);
    lantern(...p(-1.85, 1.2), 1.5); lantern(...p(1.85, 1.2), 1.5);
    pools([[cx, cz, 3.2]], '#ffc684', 0.55);
    // the guests, sitting low on the cushions, turned in to one another and the fire
    const seats = [[-0.95, -1.2], [0.05, -1.2], [1.0, -1.2], [-1.58, 0.1], [1.58, 0.15]];
    seats.forEach(([side, ahead], k) => {
      if (rnd() < 0.2) return;
      const [x, z] = p(side, ahead), pick = rnd(), who = n % 2 === 1 && k > 2 ? 'kidSit' : pick < 0.52 ? 'sitM' : 'sitF';
      const [tx, tz] = k < 3 ? p(side * 0.45, 0.9) : p(0, 0.2);
      const y0 = who === 'kidSit' ? -0.3 : -0.55;
      guests.push({ i: add(x, z, who, face(x, z, tx, tz), y0), x, z, y0, r: face(x, z, tx, tz), set: n, k });
    });
  });

  /* ---------- the black-hair tent at the back, open to the fire ---------- */
  {
    const posts = [-4.6, -1.55, 1.55, 4.6], rows = [[-9.3, 1.25], [-7.0, 2.75], [-4.9, 2.25]];   // [v, height]
    piece('hairTent', X(0), Z(-7.1), 0, 9.2, 4.4, 2.75);
    const surface = (cols, rowsAt, sag) => {
      const pos = [], uv = [], idx = [], nu = cols.length;
      rowsAt.forEach(([v, h], j) => cols.forEach(([u, isPost], i) => { const y = up(u, v) + h - (isPost ? 0 : sag); pos.push(X(u), y, Z(v)); uv.push(u / 2.2, j * 0.9); }));
      for (let j = 0; j < rowsAt.length - 1; j++) for (let i = 0; i < nu - 1; i++) { const a = j * nu + i; idx.push(a, a + nu, a + 1, a + 1, a + nu, a + nu + 1); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); return geo;
    };
    const cols = []; posts.forEach((u, i) => { cols.push([u, true]); if (i < posts.length - 1) cols.push([(u + posts[i + 1]) / 2, false]); });
    mesh(surface(cols, rows, 0.22), tentMat);
    // the back wall and the two side walls, down to the ground
    const wall = (pts) => { const pos = [], uv = [], idx = []; pts.forEach(([u, v, h], i) => { pos.push(X(u), up(u, v) + h, Z(v), X(u), up(u, v), Z(v)); uv.push(i * 0.8, h / 2, i * 0.8, 0); if (i) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } }); const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); return geo; };
    mesh(wall(cols.map(([u, isPost]) => [u, -9.3, 1.25 - (isPost ? 0 : 0.22)])), tentMat);
    for (const u of [-4.6, 4.6]) mesh(wall([[u, -9.3, 1.25], [u, -7.0, 2.75], [u, -5.6, 2.42]]), tentMat);
    for (const u of posts) for (const [v, h] of [rows[1], rows[2]]) { const o = at(X(u), Z(v), 0); mesh(new THREE.CylinderGeometry(0.05, 0.06, h, 8).translate(0, h / 2, 0), wood, o); }
    for (const u of [-4.6, 4.6]) {     // guy ropes
      const a = new THREE.Vector3(X(u), up(u, -4.9) + 2.25, Z(-4.9)), b = new THREE.Vector3(X(u * 1.22), up(u * 1.22, -4.0) + 0.05, Z(-4.0));
      const rope = mesh(new THREE.CylinderGeometry(0.012, 0.012, a.distanceTo(b), 5), std('#d8c9a8'), g, false);
      rope.position.copy(a).add(b).multiplyScalar(0.5); rope.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), a.clone().sub(b).normalize());
    }
    lay(0, -7.1, 8.8, 3.9, 0, rugMat, 0.04);
    cushions([X(-4.1), Z(-8.75)], [X(4.1), Z(-8.75)], [X(0), Z(-7)]);
    for (const u of [-4.1, 4.1]) cushions([X(u), Z(-8.4)], [X(u), Z(-6.1)], [X(0), Z(-7)]);
    for (const u of [-2.9, 0, 2.9]) lantern(X(u), Z(-7.3), 1.35);
    for (const u of [-2.6, -1.5, 1.3, 2.7]) { const who = u < 0 ? 'sitM' : 'sitF', x = X(u), z = Z(-8.68); guests.push({ i: add(x, z, who, face(x, z, X(u * 0.5), Z(-6)), -0.55), x, z, y0: -0.55, r: face(x, z, X(u * 0.5), Z(-6)), set: u < 0 ? 4 : 5, k: u < -2 || u > 2 ? 0 : 1 }); }
    pools([[X(0), Z(-6.6), 5.2]], '#ffbe74', 0.72);
  }

  /* ---------- two small canvas tents ---------- */
  for (const [u, v] of [[-11.4, -6.3], [11.0, -6.6]]) {
    const o = at(X(u), Z(v), face(X(u), Z(v), X(fire[0]), Z(fire[1])));
    piece('bellTent', X(u), Z(v), o.rotation.y, 3.56, 3.56, 2.72);
    mesh(new THREE.CylinderGeometry(1.65, 1.7, 0.85, 18, 1, true, 0.42, Math.PI * 2 - 0.84).translate(0, 0.42, 0), canvasMat, o);
    mesh(new THREE.ConeGeometry(1.78, 1.55, 18, 1, true, 0.36, Math.PI * 2 - 0.72).translate(0, 1.62, 0), canvasMat, o);
    mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.65, 6).translate(0, 1.32, 0), wood, o);
    mesh(new THREE.ConeGeometry(0.07, 0.22, 8).translate(0, 2.5, 0), brass, o, false);
    mesh(new THREE.CircleGeometry(1.55, 24).rotateX(-Math.PI / 2).translate(0, 0.06, 0), rugMat, o, false);
    mesh(box(1.5, 0.16, 0.55, 0, 0.05, -0.85), cushionMat, o);
    lantern(X(u) + Math.sin(o.rotation.y) * 1.9 + 0.5, Z(v) + Math.cos(o.rotation.y) * 1.9, 1.4);
    pools([[X(u), Z(v), 2.4]], '#ffc684', 0.35);
  }

  /* ---------- the coffee corner and its server ---------- */
  {
    const o = at(X(4.0), Z(-3.1), -0.7);
    piece('coffeeBar', X(4.0), Z(-3.1), -0.7, 1.62, 0.72, 1.01);
    mesh(box(1.5, 0.62, 0.6), wood, o); mesh(box(1.62, 0.05, 0.72, 0, 0.62, 0), std('#a8794c'), o);
    for (let k = 0; k < 3; k++) dallah(o, -0.52 + k * 0.34, 0.67, -0.1);
    for (let k = 0; k < 8; k++) mesh(new THREE.CylinderGeometry(0.03, 0.022, 0.05, 10).translate(-0.42 + k * 0.095, 0.695, 0.2), M.white, o, false);
    const board = sign('ركن القهوة العربية', { aspect: 3.6, wood: true });
    mesh(box(1.4, 0.4, 0.03, 0, 0.12, 0.315), [wood, wood, wood, wood, board, wood], o, false);
    lantern(X(5.1), Z(-3.0), 1.5);
  }
  // the server's round: [u, v, where he looks when he stops]  (no stop = he walks on through)
  const round = [[3.1, -2.2, [4.0, -3.1]], [4.9, 0.4, [7.5, 0.3]], [3.5, 3.5, [5.3, 5.3]], [0, 2.9], [-3.2, 3.5, [-4.7, 5.1]], [-4.7, -0.4, [-7.3, -0.5]], [-2.4, -3.1, [-1.5, -8]], [0.6, -3.3]];
  const legs = round.map((a, i) => { const b = round[(i + 1) % round.length]; return { stay: a[2] ? 5.5 : 0, walk: Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.62 }; });
  const cycle = legs.reduce((s, l) => s + l.stay + l.walk, 0);
  const server = add(X(3.1), Z(-2.2), 'thobe', 0, 0, '#6b4a22');
  const pot = new THREE.Group(); g.add(pot); dallah(pot, 0, 0, 0);

  /* ---------- the way in: a wooden sign over it, lanterns along the path, an organizer to welcome ---------- */
  piece('campSign', X(0), Z(10.0), 0, 4.1, 0.22, 3.0);
  piece('campPath', X(0), Z(5.9), 0, 1.7, 7.9, 0.02);
  for (const u of [-1.9, 1.9]) { const o = at(X(u), Z(10.0), 0); mesh(new THREE.CylinderGeometry(0.09, 0.11, 3.0, 10).translate(0, 1.5, 0), wood, o); lantern(X(u * 1.28), Z(10.15), 1.7); }
  {
    const y = Math.max(up(-1.9, 10), up(1.9, 10)), name = sign('الجلسة العربية', { sub: 'قهوة وسمر تحت النجوم', aspect: 4.4, wood: true });
    mesh(box(4.1, 0.14, 0.14, X(0), y + 2.92, Z(10)), wood, g);
    mesh(box(3.2, 0.72, 0.07, X(0), y + 2.12, Z(10)), [wood, wood, wood, wood, name, name], g);
    for (const u of [-1.3, 1.3]) mesh(box(0.025, 0.1, 0.025, X(u), y + 2.83, Z(10)), M.black, g, false);
  }
  lay(0, 5.9, 1.7, 7.9, 0, std('#b9a482', { roughness: 1 }), 0.022);
  for (let v = 3.0; v < 9.4; v += 1.55) { lantern(X(-1.1), Z(v)); lantern(X(1.1), Z(v)); }
  const host = { i: add(X(-2.7), Z(10.25), 'orgF', 0.15), x: X(-2.7), z: Z(10.25) };

  /* ---------- strings of lamps on wooden poles, all round ---------- */
  const poles = [-72, -36, -8, 22, 52].map((deg) => [0.5 + Math.cos(deg * Math.PI / 180) * 12.7, -0.6 + Math.sin(deg * Math.PI / 180) * 9.9]);
  const west = [128, 158, 190, 216, 252].map((deg) => [0.5 + Math.cos(deg * Math.PI / 180) * 12.7, -0.6 + Math.sin(deg * Math.PI / 180) * 9.9]);
  const ring = [...west, ...poles, [1.9, 10.0], [-1.9, 10.0], west[0]];
  const tops = ring.map(([u, v]) => new THREE.Vector3(X(u), up(u, v) + (v > 9.9 && Math.abs(u) < 2 ? 2.95 : 3.35), Z(v)));
  for (const [u, v] of [...west, ...poles]) { piece('lightPole', X(u), Z(v), 0, 0.15, 0.15, 3.4); const o = at(X(u), Z(v), 0); mesh(new THREE.CylinderGeometry(0.055, 0.075, 3.4, 8).translate(0, 1.7, 0), wood, o); }
  const strings = [];
  for (let k = 0; k < tops.length - 1; k++) if (!(Math.abs(tops[k].x - X(1.9)) < 0.1 && Math.abs(tops[k + 1].x - X(-1.9)) < 0.1)) strings.push([tops[k], tops[k + 1]]);
  const tentTop = (u) => new THREE.Vector3(X(u), up(u, -4.9) + 2.3, Z(-4.9));
  strings.push([tentTop(-4.6), tops[1]], [tentTop(4.6), tops[8]], [tentTop(-1.55), tops[11]], [tentTop(1.55), tops[10]]);
  const bulbs = [], wires = [];
  for (const [a, b] of strings) {
    const L = a.distanceTo(b), n = Math.max(4, Math.round(L / 0.42)), pts = [];
    for (let k = 0; k <= n; k++) { const u = k / n, p = a.clone().lerp(b, u); p.y -= Math.sin(u * Math.PI) * Math.min(0.55, L * 0.065); pts.push(p); if (k && k < n) bulbs.push(p.clone().add(new THREE.Vector3(0, -0.06, 0))); }
    wires.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 2, 0.008, 4, false));
  }
  mesh(mergeGeometries(wires), M.black, g, false);
  camp.lights = { bulbs: bulbs.length, length: strings.reduce((n, [a, b]) => n + a.distanceTo(b) * 1.03, 0), runs: strings.length };
  const lamps = new THREE.InstancedMesh(bulbGeo, bulbMat, bulbs.length), m4 = new THREE.Matrix4();
  bulbs.forEach((p, k) => lamps.setMatrixAt(k, m4.makeScale(0.8, 0.95, 0.8).setPosition(p)));
  g.add(lamps);
  pools([[X(fire[0]), Z(fire[1]), 5.8]], '#ff9a48', 0.45);
  pools([...west, ...poles].map(([u, v]) => [X(u), Z(v), 2.2]), '#ffd49a', 0.34);

  // the walking visitors pass by outside: the camp keeps its quiet
  keepOut.push([X(0), Z(0.4), 10.4], [X(0), Z(-6.4), 6.4], [X(-11.4), Z(-6.3), 2.6], [X(11), Z(-6.6), 2.6]);

  const crowd = makePeople(THREE, { mergeGeometries, rnd, tmp, ground, lite }, list);
  g.add(crowd);
  const pose = crowd.userData.pose, real = !!crowd.userData.real && !!crowd.userData.has?.('tray');
  const pulse = (k, from, to) => Math.max(0, Math.min(1, Math.min(k - from, to - k) * 2.4));
  return (t) => {
    // quiet talk: in each majlis one speaks at a time, the others listen, hands resting
    for (const q of guests) {
      const turn = Math.floor((t + q.set * 1.7) / 5) % 3, speaking = q.k % 3 === turn, k = (t + q.set * 1.7) % 5;
      const sip = !speaking && ((t + q.k * 3.1 + q.set) % 13) < 2.2;
      const amount = speaking ? 0.85 * pulse(k, 0.4, 4.4) : sip ? 0.9 * pulse((t + q.k * 3.1 + q.set) % 13, 0, 2.2) : 0;
      pose(q.i, q.x, q.y0, q.z, q.r + Math.sin(t * 0.4 + q.k * 2 + q.set) * 0.14, t * 3.2 + q.k, amount, 'gesture');
    }
    let left = t % cycle, a = 0;
    while (left > legs[a].stay + legs[a].walk) { left -= legs[a].stay + legs[a].walk; a++; }
    const from = round[a], to = round[(a + 1) % round.length];
    let u = from[0], v = from[1], heading;
    if (left < legs[a].stay) { heading = face(u, v, ...from[2]); pose(server, X(u), 0, Z(v), heading, 0, 1, real ? 'tray' : 'carry'); }
    else {
      const f = (left - legs[a].stay) / legs[a].walk, walked = f * legs[a].walk * 0.62;
      u += (to[0] - u) * f; v += (to[1] - v) * f; heading = face(from[0], from[1], to[0], to[1]);
      pose(server, X(u), 0, Z(v), heading, walked / (0.62 * 0.72) * Math.PI, 0.72, real ? 'gocarry' : 'carry');
    }
    pot.position.set(X(u) + Math.sin(heading) * 0.42, up(u, v) + 1.08, Z(v) + Math.cos(heading) * 0.42); pot.rotation.y = heading - Math.PI / 2;
    const k = t % 9, welcome = k < 3.4 ? 0.75 * pulse(k, 0.2, 3.3) : 0, way = k > 4.6 && k < 7 ? pulse(k, 4.7, 6.9) : 0;
    pose(host.i, host.x, 0, host.z, 0.15 + (way ? -0.5 : Math.sin(t * 0.4) * 0.3), t * 4, way || welcome, way ? 'point' : 'talk');
    crowd.userData.commit();
  };
}
