// People, modelled on the event photos (images_of_the_place/events/ليالي الفرسان): men in white thobes with a
// red-and-white shemagh (or a white ghutra) and black agal, women in black abayas and headscarves (some with niqab),
// children in colourful clothes, the heritage troupe in brown robes with a gold bisht, and players in jerseys.
// Bodies have joints: arms swing from the shoulders, legs (children, players) stride from the hips, the men's
// sandals step under the thobe. Every part is one InstancedMesh, so hundreds of people cost a few draw calls.
// Local frame of a person: feet at y = 0, facing +z, metres.
//
//   list item: [x, z, who, rotationY, y0 = 0, teamColour]
//   who: 'thobe' | 'abaya' | 'kid' | 'kidSit' | 'heritage' | 'player'
//   group.userData.pose(i, x, y, z, rotY, phase = 0, amount = 0, mode = 'walk' | 'dance')   move person i
//   group.userData.commit()                                                                 once a frame

export function makePeople(THREE, { mergeGeometries, rnd, tmp, ground }, list) {
  const g = new THREE.Group();
  if (!list.length) { g.userData.pose = () => {}; g.userData.commit = () => {}; g.userData.count = 0; return g; }
  const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...extra });
  const white = mat('#ffffff'), cloth = mat('#ffffff', { roughness: 0.95 });
  const shemagh = mat('#ffffff', { map: shemaghTexture(THREE), roughness: 0.9 });

  /* ---------- shapes (each limb built at its place on the body; it turns about its joint) ---------- */
  const lathe = (pts, phiStart = 0, phiLen = Math.PI * 2, seg = 14) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg, phiStart, phiLen);
  const flat = (geo, k = 0.72) => geo.scale(1, 1, k);
  const limb = (x, top, len, r0, r1, tilt = 0) => new THREE.CylinderGeometry(r0, r1, len, 8).translate(0, -len / 2, 0).rotateZ(tilt).translate(x, top, 0);
  const ball = (r, x, y, z, sx = 1, sy = 1, sz = 1) => new THREE.SphereGeometry(r, 12, 8).scale(sx, sy, sz).translate(x, y, z);
  const merge = (list_) => mergeGeometries(list_.map((q) => { const n = q.index ? q.toNonIndexed() : q; n.deleteAttribute('uv'); return n; }));

  // joints: [pivot x, y, z]
  const J = {
    thobeArmL: [-0.235, 1.43, 0], thobeArmR: [0.235, 1.43, 0], abayaArmL: [-0.235, 1.35, 0], abayaArmR: [0.235, 1.35, 0],
    kidArmL: [-0.17, 0.88, 0], kidArmR: [0.17, 0.88, 0], kidLegL: [-0.06, 0.5, 0], kidLegR: [0.06, 0.5, 0],
  };
  // man in a thobe (1.75 m)
  const thobeTorso = flat(lathe([[0, 0.03], [0.25, 0.03], [0.24, 0.3], [0.215, 0.7], [0.2, 0.95], [0.205, 1.2], [0.215, 1.36], [0.17, 1.45], [0.07, 1.5], [0, 1.5]]));
  const thobeArm = (s) => limb(s * 0.235, 1.43, 0.62, 0.055, 0.05, s * 0.07);
  const hand = (s, y) => ball(0.045, s * 0.25, y, 0.01);
  const head = merge([ball(0.105, 0, 1.6, 0.005, 1, 1.12, 1), new THREE.CylinderGeometry(0.048, 0.05, 0.12, 8).translate(0, 1.5, 0)]);
  const headCloth = merge([
    new THREE.SphereGeometry(0.125, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.5).translate(0, 1.62, -0.005),
    lathe([[0.126, 1.62], [0.15, 1.5], [0.2, 1.38], [0.22, 1.3]], Math.PI * 0.28, Math.PI * 1.44),
  ]);
  const agal = new THREE.TorusGeometry(0.108, 0.013, 6, 18).rotateX(Math.PI / 2).translate(0, 1.69, -0.005);
  const sandal = (s) => new THREE.BoxGeometry(0.09, 0.03, 0.25).translate(s * 0.08, 0.015, 0.05);
  // woman in an abaya (1.62 m)
  const abayaBody = merge([
    flat(lathe([[0, 0.02], [0.29, 0.02], [0.26, 0.35], [0.215, 0.8], [0.19, 1.05], [0.19, 1.24], [0.2, 1.33], [0.15, 1.41], [0.06, 1.45], [0, 1.45]])),
    ball(0.11, 0, 1.54, 0, 1, 1.12, 1), lathe([[0.112, 1.56], [0.15, 1.44], [0.2, 1.34], [0.21, 1.28]]),
  ]);
  const abayaArm = (s) => limb(s * 0.235, 1.35, 0.6, 0.06, 0.065, s * 0.1);
  const face = ball(0.07, 0, 1.53, 0.075, 1, 1.25, 0.5);
  // child (1.1 m before scaling; players use the same body at 1.55x)
  const kidTorso = flat(new THREE.CylinderGeometry(0.13, 0.15, 0.4, 12).translate(0, 0.7, 0), 0.75);
  const kidArm = (s) => limb(s * 0.17, 0.88, 0.36, 0.04, 0.035, s * 0.12);
  const kidHand = (s) => ball(0.035, s * 0.2, 0.53, 0);
  const kidLeg = (s) => new THREE.CylinderGeometry(0.055, 0.05, 0.5, 8).translate(s * 0.06, 0.25, 0);
  const kidShoe = (s) => new THREE.BoxGeometry(0.08, 0.05, 0.15).translate(s * 0.06, 0.025, 0.02);
  const kidHead = ball(0.1, 0, 1.0, 0.005, 1, 1.08, 1);
  const kidHair = new THREE.SphereGeometry(0.104, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55).translate(0, 1.01, -0.012);
  // heritage performer: brown robe, open gold bisht (no sleeves, so the arms can move), white head wrap
  const bisht = flat(lathe([[0.27, 0.15], [0.25, 0.7], [0.23, 1.1], [0.235, 1.34], [0.2, 1.44]], Math.PI * 0.2, Math.PI * 1.6));

  /* ---------- who wears what ---------- */
  const SKIN = ['#c99a73', '#b9845e', '#d6a985', '#a8754f', '#c28c64'];
  const KID = ['#e05a8a', '#3d7bd8', '#f2c94c', '#6fbf73', '#a77de0', '#f08a3c', '#ffffff', '#e64545'];
  const PANTS = ['#2d3e5c', '#3b3b3b', '#6b7a8f', '#2a2a2a', '#8a6d5a'];
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const people = list.map(([x, z, who, r, y0 = 0, team]) => ({
    x, z, who, r, y0, s: who === 'kid' || who === 'kidSit' ? 0.95 + rnd() * 0.25 : who === 'player' ? 1.5 + rnd() * 0.08 : 0.96 + rnd() * 0.08,
    skin: pick(SKIN), red: rnd() < 0.72, niqab: rnd() < 0.45, shirt: team || pick(KID), pants: who === 'player' ? (team === '#f4f4f4' ? '#1d1d1d' : '#f4f4f4') : pick(PANTS),
    off: 0.94 + rnd() * 0.06, parts: [],
  }));
  const base = new THREE.Matrix4(), m4 = new THREE.Matrix4(), rot = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  const setBase = (p, x, y, z, r) => {
    q.setFromAxisAngle(v.set(0, 1, 0), r);
    const k = p.s * (p.who.startsWith('kid') ? 1.05 : 1);
    const gy = ground && y > -100 ? ground(x, z) : 0;   // stand on the real ground (paving, or the lawn 15 cm lower)
    base.compose(v.set(x, gy + y + (p.who === 'kidSit' ? -0.32 * p.s : 0), z), q, sc.set(k, k, k));
  };
  // a limb's matrix: body × (turn about its joint)
  const jointMatrix = (joint, angle, dz = 0, dy = 0) => {
    if (!joint) return base;
    const [px, py, pz] = joint;
    m4.makeTranslation(px, py + dy, pz + dz); rot.makeRotationX(angle); m4.multiply(rot); rot.makeTranslation(-px, -py, -pz); m4.multiply(rot);
    return m4.premultiply(base);
  };
  const part = (geo, material, sel, colour, joint = null, kind = null) => {
    const ps = people.filter(sel);
    if (!ps.length) return;
    const im = new THREE.InstancedMesh(geo, material, ps.length);
    ps.forEach((p, i) => {
      setBase(p, p.x, p.y0, p.z, p.r);
      im.setMatrixAt(i, p.who === 'kidSit' && kind?.startsWith('leg') ? jointMatrix(joint, -1.45) : base);
      if (colour) im.setColorAt(i, new THREE.Color(colour(p)));
      p.parts.push([im, i, joint, kind]);
    });
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    im.frustumCulled = false;   // people move: never cull on a stale bounding sphere
    im.castShadow = true; im.receiveShadow = true; g.add(im);
  };
  const is = (...w) => (p) => w.includes(p.who);
  const men = is('thobe', 'heritage'), kids = is('kid', 'kidSit', 'player'), walkers = is('kid', 'player');
  // men
  part(thobeTorso, cloth, men, (p) => (p.who === 'heritage' ? '#6e5232' : new THREE.Color('#f6f4ef').multiplyScalar(p.off)));
  for (const s of [-1, 1]) {
    const k = s < 0 ? 'armL' : 'armR', j = s < 0 ? J.thobeArmL : J.thobeArmR;
    part(thobeArm(s), cloth, men, (p) => (p.who === 'heritage' ? '#6e5232' : new THREE.Color('#f6f4ef').multiplyScalar(p.off)), j, k);
    part(hand(s, 0.78), white, men, (p) => p.skin, j, k);
    part(sandal(s), white, men, () => '#2a2420', null, s < 0 ? 'footL' : 'footR');
  }
  part(head, white, men, (p) => p.skin);
  part(headCloth, shemagh, (p) => p.who === 'thobe' && p.red);
  part(headCloth, cloth, (p) => (p.who === 'thobe' && !p.red) || p.who === 'heritage', (p) => (p.who === 'heritage' ? '#efe6d2' : '#f8f7f3'));
  part(agal, white, men, () => '#161616');
  part(bisht, cloth, is('heritage'), () => '#b08a46');
  // women
  part(abayaBody, cloth, is('abaya'), () => '#141414');
  for (const s of [-1, 1]) {
    const k = s < 0 ? 'armL' : 'armR', j = s < 0 ? J.abayaArmL : J.abayaArmR;
    part(abayaArm(s), cloth, is('abaya'), () => '#141414', j, k);
    part(hand(s, 0.74), white, is('abaya'), (p) => p.skin, j, k);
  }
  part(face, white, (p) => p.who === 'abaya' && !p.niqab, (p) => p.skin);
  // children and players
  part(kidTorso, cloth, kids, (p) => p.shirt);
  part(kidHead, white, kids, (p) => p.skin);
  part(kidHair, white, kids, () => '#241a14');
  for (const s of [-1, 1]) {
    const ka = s < 0 ? 'armL' : 'armR', ja = s < 0 ? J.kidArmL : J.kidArmR, kl = s < 0 ? 'legL' : 'legR', jl = s < 0 ? J.kidLegL : J.kidLegR;
    part(kidArm(s), cloth, kids, (p) => p.shirt, ja, ka);
    part(kidHand(s), white, kids, (p) => p.skin, ja, ka);
    part(kidLeg(s), cloth, kids, (p) => p.pants, jl, kl);
    part(kidShoe(s), white, walkers, (p) => (p.who === 'player' ? '#111111' : '#f2f2f2'), jl, kl);
  }

  /* ---------- moving ---------- */
  // walk: legs stride, arms swing against them, sandals step; dance: arms up, swaying, small steps
  const dirty = new Set();
  g.userData.count = people.length;
  g.userData.pose = (i, x, y, z, r, phase = 0, amount = 0, mode = 'walk') => {
    const p = people[i];
    setBase(p, x, y, z, r);
    const sw = Math.sin(phase) * amount;
    for (const [im, k, joint, kind] of p.parts) {
      let M = base;
      if (kind === 'legL' || kind === 'legR') M = p.who === 'kidSit' ? jointMatrix(joint, -1.45) : jointMatrix(joint, kind === 'legL' ? sw : -sw);
      else if (kind === 'armL' || kind === 'armR') {
        const a = mode === 'dance' ? -2.3 + Math.sin(phase + (kind === 'armL' ? 0 : Math.PI)) * 0.35 * amount : (kind === 'armL' ? -sw : sw) * 0.75;
        M = jointMatrix(joint, a);
      } else if (kind === 'footL' || kind === 'footR') {
        const s = kind === 'footL' ? 1 : -1;
        m4.makeTranslation(0, Math.max(0, Math.cos(phase) * s) * 0.05 * amount, s * Math.sin(phase) * 0.2 * amount).premultiply(base); M = m4;
      }
      im.setMatrixAt(k, M); dirty.add(im);
    }
  };
  g.userData.commit = () => { dirty.forEach((im) => { im.instanceMatrix.needsUpdate = true; }); dirty.clear(); };
  return g;
}

function shemaghTexture(THREE) {
  // red-and-white check of the shemagh, bold as it reads in the photos
  const N = 64, c = document.createElement('canvas'); c.width = c.height = N;
  const x = c.getContext('2d');
  x.fillStyle = '#f4f1ec'; x.fillRect(0, 0, N, N);
  x.fillStyle = '#b3141d';
  for (let i = 0; i < N; i += 8) for (let j = 0; j < N; j += 8) if ((i + j) % 16 === 0) x.fillRect(i, j, 8, 8);
  for (let i = 0; i < N; i += 8) { x.fillRect(i + 3, 0, 2, N); x.fillRect(0, i + 3, N, 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 1.5); return t;
}
