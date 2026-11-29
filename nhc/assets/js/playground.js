// The park's existing playground, modelled on the site photo: a cream tensile canopy of peaked sails on a dark brown
// steel frame, castle towers with pointed purple and red-and-cream roofs, purple spiral slides, a clear tube slide with
// red joints, white net tunnels, railings, bridges and the low green picket fence. Footprint = the shade outline drawn
// in the PDF. Everything is merged per material (one draw call each).
export function buildPlayground(THREE, { park, yAt, std, glow, mergeGeometries, group }) {
  const g = group;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const MAT = {
    steel: std('#4a2f2a', { metalness: 0.45, roughness: 0.5 }),
    fabric: glow(std('#f1e6d4', { side: THREE.DoubleSide, roughness: 0.85, emissive: '#b98f6c' }), 0.42),   // lit from below at night
    // the equipment is well lit at night under the canopy: a little of its own colour glows
    purple: glow(std('#7b36a8', { roughness: 0.5, emissive: '#7b36a8' }), 0.3), slide: glow(std('#9a48c4', { roughness: 0.35, side: THREE.DoubleSide, emissive: '#9a48c4' }), 0.3),
    red: glow(std('#963038', { roughness: 0.55, emissive: '#963038' }), 0.3), cream: glow(std('#e8dcc2', { roughness: 0.7, emissive: '#c9ad84' }), 0.3),
    white: glow(std('#eceae4', { roughness: 0.55, emissive: '#c9bba4' }), 0.28), post: std('#3b2b28', { metalness: 0.4, roughness: 0.55 }),
    clear: std('#dfe8f2', { transparent: true, opacity: 0.3, roughness: 0.08, metalness: 0.25, side: THREE.DoubleSide, depthWrite: false }),
    yellow: std('#e8bb2c', { roughness: 0.5 }), green: std('#1f6b45', { roughness: 0.7 }), pink: std('#d9788c', { roughness: 0.7 }),
    deck: std('#7a6a66', { roughness: 0.9 }),
    lamp: glow(std('#fff6e4', { emissive: '#ffdfae' }), 3),
  };
  const bucket = Object.fromEntries(Object.keys(MAT).map((k) => [k, []]));
  const put = (key, geo) => {
    const q = geo.index ? geo.toNonIndexed() : geo;
    for (const name of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(name)) q.deleteAttribute(name);
    if (!q.attributes.uv) q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(q.attributes.position.count * 2), 2));
    bucket[key].push(q);
  };
  // a round bar from a to b
  const bar = (key, a, b, r, seg = 7) => {
    const d = b.clone().sub(a), L = d.length(); if (L < 0.01) return;
    const geo = new THREE.CylinderGeometry(r, r, L, seg, 1);
    geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()));
    put(key, geo.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2));
  };
  const box = (key, w, h, d, x, y, z, ry = 0) => put(key, new THREE.BoxGeometry(w, h, d).rotateY(ry).translate(x, y + h / 2, z));
  const tube = (key, pts, r, seg = 80, radial = 12) => put(key, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, radial, false));

  const sail = park.shadeSails?.[0];
  if (!sail) return;
  const base = yAt(-40, -31);

  /* ---------- the canopy ---------- */
  // perimeter posts on the corners of the drawn shade (two near-duplicate corners dropped), two high masts inside
  const corner = (i, h) => V(sail[i][0], base + h, sail[i][1]);
  const rim = [corner(0, 6.1), corner(1, 7.4), corner(3, 5.4), corner(4, 7.1), corner(5, 5.5), corner(6, 6.3)];
  const mid = (i, j, h) => V((rim[i].x + rim[j].x) / 2, base + h, (rim[i].z + rim[j].z) / 2);
  rim.splice(1, 0, mid(0, 1, 5.2));                       // the long side gets a middle post
  const hubA = V(-41.7, base + 10.1, -33.2), hubB = V(-40.2, base + 9.1, -27.8);
  rim.forEach((p) => bar('steel', V(p.x, yAt(p.x, p.z), p.z), V(p.x, p.y + 0.25, p.z), 0.13, 10));
  [hubA, hubB].forEach((h) => bar('steel', V(h.x, base, h.z), V(h.x, h.y + 0.5, h.z), 0.16, 10));
  bar('steel', hubA, hubB, 0.09);
  const nearHub = (p, q) => ((p.x + q.x) / 2 - hubA.x) ** 2 + ((p.z + q.z) / 2 - hubA.z) ** 2 < ((p.x + q.x) / 2 - hubB.x) ** 2 + ((p.z + q.z) / 2 - hubB.z) ** 2 ? hubA : hubB;
  const panel = (a, b, c) => {
    // one stretched sail: a triangle pulled in from its frame, its surface sagging between the three bars
    const centre = a.clone().add(b).add(c).divideScalar(3), K = 8, pos = [];
    const [A, B, C] = [a, b, c].map((p) => p.clone().lerp(centre, 0.045));
    const at = (i, j) => {
      const u = i / K, v = j / K, w = 1 - u - v;
      const p = A.clone().multiplyScalar(w).addScaledVector(B, u).addScaledVector(C, v);
      p.y -= 14 * u * v * w * 1.05;
      return p;
    };
    for (let i = 0; i < K; i++) for (let j = 0; j < K - i; j++) {
      pos.push(at(i, j), at(i + 1, j), at(i, j + 1));
      if (i + j < K - 1) pos.push(at(i + 1, j), at(i + 1, j + 1), at(i, j + 1));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pos); geo.computeVertexNormals();
    put('fabric', geo);
  };
  let lastHub = null;
  for (let i = 0; i < rim.length; i++) {
    const a = rim[i], b = rim[(i + 1) % rim.length], h = nearHub(a, b);
    panel(a, b, h);
    bar('steel', a, b, 0.08); bar('steel', a, h, 0.085); bar('steel', b, h, 0.085);
    // knee braces off each post
    bar('steel', V(a.x, a.y - 1.5, a.z), a.clone().lerp(h, 0.22), 0.055);
    if (lastHub && lastHub !== h) panel(a, lastHub, h);
    lastHub = h;
  }
  const first = nearHub(rim[0], rim[1]);
  if (lastHub !== first) panel(rim[0], lastHub, first);

  /* ---------- castle towers ---------- */
  // pointed hexagonal roof with a flared, concave profile, ribs and a finial
  const roof = (x, y, z, r, h, colour) => {
    const profile = [[r * 1.12, 0], [r * 0.82, h * 0.13], [r * 0.52, h * 0.34], [r * 0.28, h * 0.62], [r * 0.12, h * 0.86], [0.02, h]].map(([a, b]) => new THREE.Vector2(a, b));
    put(colour, new THREE.LatheGeometry(profile, 6).toNonIndexed().translate(x, y, z));
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3;
      tube('cream', profile.map((p) => V(x + Math.sin(a) * p.x, y + p.y + 0.012, z + Math.cos(a) * p.x)), 0.035, 18, 5);
      box('cream', 0.13, 0.26, 0.13, x + Math.sin(a) * r * 1.04, y - 0.24, z + Math.cos(a) * r * 1.04, a);
    }
    bar('cream', V(x, y + h - 0.05, z), V(x, y + h + 0.22, z), 0.045);
    put(colour, new THREE.SphereGeometry(0.11, 10, 8).translate(x, y + h + 0.28, z));
  };
  const tower = ([x, z], deckY, top, colour) => {
    const y0 = yAt(x, z), R = 1.15;
    const ring = [0, 1, 2, 3, 4, 5].map((k) => [x + Math.sin(k * Math.PI / 3) * R, z + Math.cos(k * Math.PI / 3) * R]);
    ring.forEach(([px, pz]) => bar('post', V(px, y0, pz), V(px, y0 + top, pz), 0.065));
    put('deck', new THREE.CylinderGeometry(R + 0.05, R + 0.05, 0.14, 6).translate(x, y0 + deckY, z));
    ring.forEach(([ax, az], k) => {
      const [bx, bz] = ring[(k + 1) % 6], mx = (ax + bx) / 2, mz = (az + bz) / 2, ry = -Math.atan2(bz - az, bx - ax);
      // railing: a top bar and uprights
      bar('white', V(ax, y0 + deckY + 0.95, az), V(bx, y0 + deckY + 0.95, bz), 0.035);
      for (let t = 1; t < 7; t++) bar('white', V(ax + (bx - ax) * t / 7, y0 + deckY + 0.1, az + (bz - az) * t / 7), V(ax + (bx - ax) * t / 7, y0 + deckY + 0.95, az + (bz - az) * t / 7), 0.018, 5);
      if (k % 2 === 0) box(colour === 'red' ? 'red' : 'purple', 0.86, 0.9, 0.07, mx, y0 + deckY + 1.15, mz, ry);
      // the crenellated cream parapet under the roof
      box('cream', 1.12, 0.3, 0.09, mx, y0 + top - 0.78, mz, ry);
      for (const t of [0.18, 0.5, 0.82]) box('cream', 0.2, 0.2, 0.09, ax + (bx - ax) * t, y0 + top - 0.48, az + (bz - az) * t, ry);
      if (k === 1) { box('yellow', 0.46, 0.56, 0.06, mx * 1.0 + (mx - x) * 0.04, y0 + 0.75, mz + (mz - z) * 0.04, ry); box('post', 0.3, 0.05, 0.08, mx + (mx - x) * 0.05, y0 + 1.0, mz + (mz - z) * 0.05, ry); }
    });
    roof(x, y0 + top, z, R * 1.08, 1.75, colour === 'red' ? 'red' : 'purple');
  };
  const T = { tall: [-37.1, -29.3], left: [-43.3, -26.9], backA: [-41.6, -36.0], backB: [-45.0, -31.2] };
  tower(T.tall, 2.5, 4.6, 'purple');
  tower(T.left, 1.9, 3.9, 'purple');
  tower(T.backA, 1.7, 3.6, 'red');
  tower(T.backB, 1.7, 3.5, 'red');

  /* ---------- bridges between the towers ---------- */
  const bridge = (a, b, ya, yb) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, nx = -uz * 0.46, nz = ux * 0.46;
    const at = (t, s, h) => { const d = 1.05 + t * (L - 2.1); return V(a[0] + ux * d + nx * s, base + ya + (yb - ya) * t + h + Math.sin(t * Math.PI) * 0.16, a[1] + uz * d + nz * s); };
    for (let k = 0; k < 10; k++) {
      const m = at((k + 0.5) / 10, 0, 0);
      box('deck', (L - 2.1) / 10 + 0.04, 0.09, 0.92, m.x, m.y - 0.045, m.z, -Math.atan2(dz, dx));
    }
    for (const s of [-1, 1]) {
      tube('purple', [0, 0.25, 0.5, 0.75, 1].map((t) => at(t, s, 0.88)), 0.06, 24, 6);
      for (let k = 0; k <= 12; k++) bar('purple', at(k / 12, s, 0), at(k / 12, s, 0.88), 0.025, 5);
    }
  };
  bridge(T.tall, T.backA, 2.5, 1.7);
  bridge(T.backA, T.backB, 1.7, 1.7);
  bridge(T.backB, T.left, 1.7, 1.9);

  /* ---------- slides ---------- */
  // a helix winding down around a centre pole, from the tower deck to just above the ground
  const helix = (cx, cz, r, y1, a0, turns) => Array.from({ length: 56 }, (_, i) => {
    const t = i / 55, a = a0 + t * turns * Math.PI * 2;
    return V(cx + Math.cos(a) * r, base + 0.42 + (y1 - 0.42) * (1 - t), cz + Math.sin(a) * r);
  });
  const openSlide = (cx, cz, y1, a0, turns, r = 0.95) => {
    const pts = helix(cx, cz, r, y1, a0, turns), curve = new THREE.CatmullRomCurve3(pts);
    // a flat chute with two raised lips
    const pos = [], N = 90, side = (t, off, up) => { const p = curve.getPoint(t), d = V(p.x - cx, 0, p.z - cz).normalize(); return p.clone().addScaledVector(d, off).setY(p.y + up); };
    for (let i = 0; i < N; i++) {
      const t = i / N, u = (i + 1) / N;
      pos.push(side(t, -0.33, 0), side(u, -0.33, 0), side(t, 0.33, 0), side(t, 0.33, 0), side(u, -0.33, 0), side(u, 0.33, 0));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pos); geo.computeVertexNormals(); put('slide', geo);
    for (const off of [-0.37, 0.37]) tube('slide', Array.from({ length: 56 }, (_, i) => side(i / 55, off, 0.17)), 0.1, 90, 7);
    bar('post', V(cx, base, cz), V(cx, base + y1 + 0.4, cz), 0.09);
  };
  openSlide(T.left[0] - 1.7, T.left[1] + 0.7, 1.95, -0.4, 1.4);
  openSlide(T.tall[0] + 1.9, T.tall[1] - 1.0, 2.5, 2.7, 1.5, 0.85);
  {   // the clear tube slide with red joints, in front of the tall tower
    const [tx, tz] = T.tall, cx = tx + 0.45, cz = tz + 1.95, pts = helix(cx, cz, 0.78, 3.05, -1.7, 2.35);
    const curve = new THREE.CatmullRomCurve3(pts);
    tube('clear', pts, 0.42, 140, 14);
    for (let k = 0; k <= 9; k++) {
      const t = k / 9, p = curve.getPoint(t), dir = curve.getTangent(t);
      put(k > 5 ? 'red' : 'white', new THREE.TorusGeometry(0.43, 0.04, 8, 22).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), dir)).translate(p.x, p.y, p.z));
    }
    tube('red', pts.slice(40), 0.405, 40, 14);
    bar('white', V(cx, base, cz), V(cx, base + 3.4, cz), 0.07);
    for (const a of [0.3, 2.4, 4.5]) bar('white', V(cx + Math.cos(a) * 1.25, base, cz + Math.sin(a) * 1.25), V(cx + Math.cos(a) * 1.25, base + 2.2, cz + Math.sin(a) * 1.25), 0.045);
  }

  /* ---------- white net tunnels standing between the towers ---------- */
  const net = (x, z, ry, h = 2.5, w = 1.25) => {
    const y0 = yAt(x, z) + 0.75, ux = Math.cos(ry), uz = -Math.sin(ry);
    const at = (a, f) => V(x + ux * Math.cos(a) * w / 2 * f + -uz * Math.sin(a) * 0.34 * f, 0, z + uz * Math.cos(a) * w / 2 * f + ux * Math.sin(a) * 0.34 * f);
    const shape = (v) => 0.62 + 0.38 * Math.sin(Math.PI * (0.12 + 0.76 * v));   // rounded at both ends
    for (let j = 0; j <= 6; j++) {
      const v = j / 6;
      tube('white', Array.from({ length: 17 }, (_, i) => at(i / 16 * Math.PI * 2, shape(v)).setY(y0 + v * h)), j === 0 || j === 6 ? 0.05 : 0.022, 32, 5);
    }
    for (let k = 0; k < 12; k++) for (const twist of [-0.7, 0.7]) tube('white', Array.from({ length: 7 }, (_, j) => at(k / 12 * Math.PI * 2 + twist * j / 6, shape(j / 6)).setY(y0 + j / 6 * h)), 0.014, 14, 4);
    for (const s of [-1, 1]) bar('post', V(x + ux * s * w / 2, yAt(x, z), z + uz * s * w / 2), V(x + ux * s * w / 2, y0 + h, z + uz * s * w / 2), 0.045);
  };
  net(-39.1, -28.0, 0.35);
  net(-41.1, -27.2, 0.1, 2.2, 1.15);
  net(-38.4, -32.9, 1.2, 2.3);
  net(-43.5, -34.0, -0.6, 2.0, 1.1);
  // a ladder and a low cream panel wall in the middle
  for (let k = 0; k < 7; k++) bar('white', V(-40.9, base + 0.2 + k * 0.24, -30.4 - k * 0.16), V(-40.0, base + 0.2 + k * 0.24, -30.4 - k * 0.16), 0.03, 6);
  for (const x of [-40.9, -40.0]) bar('white', V(x, base, -30.2), V(x, base + 1.75, -31.4), 0.04);
  for (let k = 0; k < 9; k++) box('cream', 0.14, 0.72 + 0.12 * Math.sin(k * 1.3), 0.07, -43.2 + k * 0.2, base, -29.1 + k * 0.03, -0.15);

  /* ---------- the low green picket fence around the equipment ---------- */
  const ringPts = [0, 1, 3, 4, 5, 6].map((i) => sail[i]);
  const cx = ringPts.reduce((s, p) => s + p[0], 0) / ringPts.length, cz = ringPts.reduce((s, p) => s + p[1], 0) / ringPts.length;
  const fencePts = ringPts.map(([x, z]) => { const d = Math.hypot(x - cx, z - cz); return [x + (x - cx) / d * 0.7, z + (z - cz) / d * 0.7]; });
  // the fence's line, for the walking map (its pickets are too thin to be seen from above): walkers use the gate only
  const blockLines = (g.userData.blockLines ||= []);
  fencePts.forEach((a, i) => {
    const b = fencePts[(i + 1) % fencePts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.floor(L / 0.32));
    const gate = i === 0;   // the long side keeps an opening in its middle
    if (!gate) blockLines.push([...a, ...b]);
    else { const k = 1.0 / L; blockLines.push([...a, a[0] + (b[0] - a[0]) * (0.5 - k), a[1] + (b[1] - a[1]) * (0.5 - k)], [a[0] + (b[0] - a[0]) * (0.5 + k), a[1] + (b[1] - a[1]) * (0.5 + k), ...b]); }
    for (let k = 0; k < n; k++) {
      const t = k / n, u = (k + 1) / n;
      if (gate && Math.abs((t + u) / 2 - 0.5) * L < 1.0) continue;
      const P = (s, h) => { const x = a[0] + (b[0] - a[0]) * s, z = a[1] + (b[1] - a[1]) * s; return V(x, yAt(x, z) + h, z); };
      bar('green', P(t, 0.78), P(u, 0.78), 0.035, 5);
      bar(k % 5 === 0 ? 'pink' : 'white', P(t, 0), P(t, 0.9), 0.025, 5);
    }
  });
  // warm lamps fixed to the canopy posts
  rim.forEach((p) => put('lamp', new THREE.SphereGeometry(0.11, 10, 8).translate(p.x, p.y - 1.7, p.z)));

  for (const [key, list] of Object.entries(bucket)) {
    if (!list.length) continue;
    const mesh = new THREE.Mesh(mergeGeometries(list), MAT[key]);
    mesh.name = `playground-${key}`;
    mesh.castShadow = !['clear', 'lamp'].includes(key); mesh.receiveShadow = key !== 'lamp' && key !== 'clear';
    g.add(mesh);
    list.splice(0).forEach((q) => q.dispose());
  }
}
