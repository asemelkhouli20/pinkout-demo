// People, modelled on the event photos (images_of_the_place/events/ليالي الفرسان): men in white thobes with a
// red-and-white shemagh (or a white ghutra) and black agal, women in black abayas and headscarves (some with niqab),
// children in colourful clothes, the heritage troupe in brown robes with a gold bisht, and players in jerseys.
// Faces have eyes, brows, a nose and a mouth (many men a beard); robes fall in soft folds and have plackets, cuffs
// and trim. Bodies have joints: arms swing from the shoulders, legs (children, players) stride from the hips, the
// men's sandals step under the thobe. Every part is one InstancedMesh, so hundreds of people cost a few draw calls.
// Local frame of a person: feet at y = 0, facing +z, metres.
//
//   list item: [x, z, who, rotationY, y0 = 0, teamColour, bibNumber]  (with a number the colour is a training bib over a white shirt)
//   who: 'thobe' | 'abaya' | 'kid' | 'kidSit' | 'heritage' | 'player' | 'ref'
//        seated at a table (give y0 = -0.32): 'sitM' (thobe) | 'sitF' (abaya)
//        the organizing team (event deck p. 41): 'orgM' | 'orgF' | 'safety' (red vest) | 'supM' | 'supF' (supervisors' vests)
//   group.userData.pose(i, x, y, z, rotY, phase = 0, amount = 0, mode = 'walk' | 'dance' | 'talk' | 'sit')   move person i
//   group.userData.commit()                                                                 once a frame
//   group.userData.limit(n)                                                                 draw only the first n people

import { makeRealPeople, realPeople } from './people-real.js?v=21';

export function makePeople(THREE, { mergeGeometries, rnd, tmp, ground, lite = false }, list) {
  // computers: real scanned people with motion capture (people-real.js), once loaded; phones keep these drawn ones
  const real = !lite && list.length ? realPeople() : null;
  if (real) return makeRealPeople(THREE, { rnd, ground }, list, real);
  const g = new THREE.Group();
  g.userData.noBlock = true;     // people are not obstacles in the walking map (walkmap.js)
  if (!list.length) { g.userData.pose = () => {}; g.userData.commit = () => {}; g.userData.limit = () => {}; g.userData.step = () => 0.62; g.userData.size = () => 1; g.userData.count = 0; return g; }
  const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, vertexColors: true, ...extra });   // vertex colours carry the soft shading (see part())
  // fabric: a soft sheen at grazing angles (cotton and crepe catch the light at the edges), off on the light build
  const fabric = (extra = {}) => lite ? mat('#ffffff', { roughness: 0.92, ...extra }) : new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.9, vertexColors: true, sheen: 0.25, sheenRoughness: 0.7, sheenColor: new THREE.Color('#9a9a9a'), ...extra });
  const white = mat('#ffffff'), cloth = fabric(), skinM = mat('#ffffff', { roughness: 0.55 });
  const dark = mat('#ffffff', { roughness: 0.5 });
  const shemagh = fabric({ map: shemaghTexture(THREE), side: THREE.DoubleSide });
  const drapeM = fabric({ side: THREE.DoubleSide });
  const S = lite ? 10 : 16, B = lite ? 7 : 9;

  /* ---------- shapes (each limb built at its place on the body; it turns about its joint) ---------- */
  // a turned body: smooth profile, flattened front to back, with folds that deepen toward the hem
  const robe = (pts, { depth = 0.7, folds = 0, waves = 9, hem = 0.7, phiStart = 0, phiLen = Math.PI * 2, seg = S } = {}) => {
    const geo = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg, phiStart, phiLen);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z);
      const k = 1 + folds * Math.max(0, 1 - y / hem) * Math.sin(a * waves);
      p.setXYZ(i, x * k, y, z * k * depth);
    }
    geo.computeVertexNormals();
    return geo;
  };
  const ball = (r, x, y, z, sx = 1, sy = 1, sz = 1, w = B, h = Math.ceil(B * 0.7)) => new THREE.SphereGeometry(r, w, h).scale(sx, sy, sz).translate(x, y, z);
  // a limb from a joint downwards, rounded at the shoulder
  const limb = (x, top, len, r0, r1, tilt = 0, cap = true) => {
    const parts = [new THREE.CylinderGeometry(r0, r1, len, lite ? 7 : 10, 1, true).translate(0, -len / 2, 0)];
    if (cap) parts.push(ball(r0, 0, 0, 0, 1, 0.85, 1, lite ? 7 : 10, 6));
    return merge(parts).rotateZ(tilt).translate(x, top, 0);
  };
  const box = (w, h, d, x, y, z, rz = 0) => new THREE.BoxGeometry(w, h, d).rotateZ(rz).translate(x, y, z);
  const merge2 = (parts) => mergeGeometries(parts);   // keeps the picture coordinates
  function merge(parts) {
    return mergeGeometries(parts.map((q) => { const n = q.index ? q.toNonIndexed() : q; n.deleteAttribute('uv'); return n; }));
  }
  // an open hand: palm and thumb
  const hand = (x, y, s, k = 1) => merge([ball(0.036 * k, x, y, 0.008, 0.8, 1.3, 0.55), ball(0.014 * k, x - s * 0.022 * k, y + 0.012 * k, 0.026 * k, 1, 1.7, 1)]);

  // joints: [pivot x, y, z]
  const J = {
    thobeArmL: [-0.215, 1.41, 0], thobeArmR: [0.215, 1.41, 0], abayaArmL: [-0.2, 1.33, 0], abayaArmR: [0.2, 1.33, 0],
    kidArmL: [-0.15, 0.88, 0], kidArmR: [0.15, 0.88, 0], kidLegL: [-0.065, 0.5, 0], kidLegR: [0.065, 0.5, 0],
    orgLegL: [-0.09, 0.92, 0], orgLegR: [0.09, 0.92, 0],
  };

  const kidElbow = (s) => [s * (0.15 + Math.sin(0.13) * 0.19), 0.88 - Math.cos(0.13) * 0.19, 0];
  const orgElbow = (s) => [s * (0.215 + Math.sin(0.085) * 0.27), 1.41 - Math.cos(0.085) * 0.27, 0];
  const fore = (shoulder, elbow) => [...shoulder, ...elbow];
  /* head and face, built at the origin with the face toward +z, then lifted to each body's height */
  const headSkin = (y) => merge([
    ball(0.098, 0, y, 0, 0.94, 1.16, 1.0, lite ? 10 : 14, lite ? 7 : 10),
    ball(0.062, 0, y - 0.052, 0.026, 1.05, 0.8, 1.0),                                  // jaw and chin
    new THREE.ConeGeometry(0.017, 0.052, 6).rotateX(-0.22).translate(0, y - 0.006, 0.1),   // nose
    ball(0.019, -0.093, y - 0.004, 0, 0.5, 1.25, 0.8), ball(0.019, 0.093, y - 0.004, 0, 0.5, 1.25, 0.8),
    new THREE.CylinderGeometry(0.043, 0.05, 0.12, B).translate(0, y - 0.11, -0.004),       // neck
  ]);
  const eyeWhites = (y, z = 0.088) => merge([ball(0.017, -0.033, y + 0.016, z, 1.25, 0.72, 0.45, 6, 4), ball(0.017, 0.033, y + 0.016, z, 1.25, 0.72, 0.45, 6, 4)]);
  const eyes = (y, z = 0.088) => merge([
    ball(0.0085, -0.032, y + 0.016, z + 0.008, 1, 1, 0.6, 6, 4), ball(0.0085, 0.032, y + 0.016, z + 0.008, 1, 1, 0.6, 6, 4),
    box(0.036, 0.008, 0.01, -0.034, y + 0.04, z + 0.006, 0.08), box(0.036, 0.008, 0.01, 0.034, y + 0.04, z + 0.006, -0.08),
  ]);
  const mouth = (y) => ball(0.017, 0, y - 0.042, 0.087, 1.35, 0.34, 0.4, 6, 4);
  const beard = (y) => merge([
    new THREE.SphereGeometry(0.1, lite ? 10 : 13, 5, Math.PI * 0.08, Math.PI * 0.84, Math.PI * 0.66, Math.PI * 0.27).scale(0.97, 1.2, 1.02).translate(0, y + 0.004, 0.004),
    box(0.058, 0.012, 0.012, 0, y - 0.03, 0.096),
  ]);

  // the arms of someone at a table rest forward, hands over the table; a standing person's hang
  const seated = (p) => p.who === 'sitM' || p.who === 'sitF';
  const sitRest = (p) => (p.who === 'sitF' ? -1.18 : -1.1);

  // man in a thobe (1.75 m)
  const THOBE = [[0.001, 0.1], [0.215, 0.07], [0.222, 0.09], [0.205, 0.35], [0.183, 0.65], [0.168, 0.92], [0.158, 1.04], [0.172, 1.18], [0.204, 1.31], [0.212, 1.385], [0.17, 1.44], [0.085, 1.48], [0.056, 1.5], [0.001, 1.5]];
  // the torso, and apart from it the skirt below the waist: the skirt opens front and back with every stride
  const thobeTorso = robe([[0.001, 0.9], ...THOBE.slice(5)], { depth: 0.68 });
  const thobeSkirt = robe([[0.001, 0.14], [0.212, 0.112], [0.219, 0.135], ...THOBE.slice(3, 6), [0.1665, 0.95]], { depth: 0.68, folds: 0.045, waves: 8, hem: 0.75 });
  const thobeTrim = merge([                                                              // collar, placket, pocket
    new THREE.CylinderGeometry(0.058, 0.064, 0.045, B, 1, true).translate(0, 1.505, -0.004),
    box(0.03, 0.3, 0.012, 0, 1.27, 0.14), box(0.065, 0.075, 0.01, -0.086, 1.27, 0.135),
  ]);
  const buttons = merge([0, 1, 2, 3].map((i) => ball(0.0075, 0, 1.4 - i * 0.07, 0.149, 1, 1, 0.6, 6, 5)));
  // an arm in two pieces that bend at the elbow: [upper arm, forearm, elbow joint]
  const arm = (x, top, up, low, r0, rm, r1, tilt) => {
    const ex = x + Math.sin(tilt) * up, ey = top - Math.cos(tilt) * up;
    return [limb(x, top, up + 0.02, r0, rm, tilt), limb(ex, ey, low, rm, r1, tilt), [ex, ey, 0]];
  };
  const thobeArm = (s) => arm(s * 0.215, 1.41, 0.3, 0.3, 0.058, 0.05, 0.043, s * 0.085);
  const manHead = headSkin(1.6);
  const cap = new THREE.SphereGeometry(0.113, lite ? 10 : 15, 6, 0, Math.PI * 2, 0, Math.PI * 0.46).scale(1, 1.1, 1.06).translate(0, 1.622, -0.006);
  // the ghutra falls from the crown over the back and shoulders, open at the face, ending in two front tails
  const ghutra = merge([
    cap,
    robe([[0.114, 1.64], [0.126, 1.56], [0.14, 1.5], [0.188, 1.43], [0.228, 1.34], [0.232, 1.27]], { depth: 0.82, folds: 0.05, waves: 11, hem: 2.4, phiStart: Math.PI * 0.3, phiLen: Math.PI * 1.4 }),
  ]);
  const ghutraRed = (() => {   // keeps its uv for the check pattern
    const a = new THREE.SphereGeometry(0.113, lite ? 10 : 15, 6, 0, Math.PI * 2, 0, Math.PI * 0.46).scale(1, 1.1, 1.06).translate(0, 1.622, -0.006).toNonIndexed();
    const b = robe([[0.114, 1.64], [0.126, 1.56], [0.14, 1.5], [0.188, 1.43], [0.228, 1.34], [0.232, 1.27]], { depth: 0.82, folds: 0.05, waves: 11, hem: 2.4, phiStart: Math.PI * 0.3, phiLen: Math.PI * 1.4 }).toNonIndexed();
    return mergeGeometries([a, b]);
  })();
  const tails = (s) => new THREE.BoxGeometry(0.075, 0.25, 0.016).rotateZ(s * 0.16).rotateY(s * 0.35).translate(s * 0.125, 1.37, 0.108);
  const tailsPlain = merge([tails(-1), tails(1)]), tailsRed = mergeGeometries([tails(-1).toNonIndexed(), tails(1).toNonIndexed()]);
  const agal = merge([1.69, 1.712].map((y) => new THREE.TorusGeometry(0.108, 0.0105, 6, lite ? 14 : 18).scale(1, 1.05, 1).rotateX(Math.PI / 2).translate(0, y, -0.008)));
  const sandal = (s) => merge([box(0.085, 0.022, 0.24, s * 0.08, 0.013, 0.05), ball(0.042, s * 0.08, 0.036, 0.09, 0.95, 0.55, 1.5, 6, 4), box(0.09, 0.02, 0.03, s * 0.08, 0.055, 0.075)]);

  // woman in an abaya (1.62 m)
  const abayaTorso = robe([[0.001, 0.9], [0.174, 0.92], [0.162, 1.02], [0.178, 1.17], [0.196, 1.28], [0.18, 1.35], [0.1, 1.41], [0.001, 1.43]], { depth: 0.7 });
  const abayaSkirt = robe([[0.001, 0.12], [0.262, 0.08], [0.262, 0.14], [0.232, 0.42], [0.19, 0.78], [0.176, 0.9], [0.17, 0.95]], { depth: 0.7, folds: 0.085, waves: 10, hem: 1.0 });
  const flat = (s) => merge([box(0.082, 0.045, 0.2, s * 0.075, 0.025, 0.045), ball(0.042, s * 0.075, 0.045, 0.1, 0.95, 0.6, 1.4, 6, 4)]);   // women's shoes
  const shin = (s, x, top) => limb(s * x, top, top - 0.06, 0.047, 0.034, 0, false);   // the leg under the robe, down to the ankle
  const headscarf = merge([
    // headscarf: over the crown and down to the chest, open round the face
    new THREE.SphereGeometry(0.112, lite ? 10 : 15, 6, 0, Math.PI * 2, 0, Math.PI * 0.42).scale(1.02, 1.12, 1.08).translate(0, 1.553, -0.004),
    robe([[0.113, 1.575], [0.121, 1.5], [0.115, 1.445], [0.185, 1.36], [0.222, 1.25], [0.222, 1.17]], { depth: 0.82, folds: 0.04, waves: 12, hem: 2.2, phiStart: Math.PI * 0.27, phiLen: Math.PI * 1.46 }),
    robe([[0.07, 1.455], [0.13, 1.4], [0.19, 1.3], [0.2, 1.2]], { depth: 0.86, phiStart: -Math.PI * 0.3, phiLen: Math.PI * 0.6, seg: 10 }),
  ]);
  const abayaTrim = merge([-1, 1].map((s) => box(0.014, 0.9, 0.012, s * 0.03, 0.62, 0.152, s * -0.03)));   // the front opening
  const abayaArm = (s) => arm(s * 0.2, 1.33, 0.28, 0.29, 0.055, 0.064, 0.075, s * 0.105);
  const cuff = (s) => new THREE.CylinderGeometry(0.077, 0.079, 0.028, lite ? 8 : 12, 1, true).translate(0, -0.55, 0).rotateZ(s * 0.105).translate(s * 0.2, 1.33, 0);
  const womanFace = ball(0.082, 0, 1.532, 0.034, 0.96, 1.18, 0.82, lite ? 10 : 13, lite ? 7 : 9);
  const womanNose = new THREE.ConeGeometry(0.011, 0.038, 6).rotateX(-0.22).translate(0, 1.527, 0.108);
  const niqab = robe([[0.09, 1.532], [0.098, 1.49], [0.092, 1.43], [0.055, 1.39]], { depth: 1.15, phiStart: -Math.PI * 0.34, phiLen: Math.PI * 0.68, seg: 10 }).translate(0, 0, 0.004);

  // child (1.1 m before scaling; players use the same body at 1.55x)
  const kidTorso = merge([
    robe([[0.001, 0.52], [0.125, 0.52], [0.118, 0.62], [0.128, 0.76], [0.14, 0.855], [0.11, 0.9], [0.045, 0.925], [0.001, 0.925]], { depth: 0.7 }),
  ]);
  const kidDress = robe([[0.001, 0.4], [0.2, 0.3], [0.175, 0.42], [0.13, 0.62], [0.12, 0.66]], { depth: 0.82, folds: 0.09, waves: 9, hem: 0.7 });
  const kidHips = ball(0.108, 0, 0.51, 0, 1.08, 0.62, 0.74);
  const kidArm = (s) => limb(s * 0.15, 0.88, 0.2, 0.043, 0.036, s * 0.13);
  const forearm = (s) => limb(0, 0, 0.17, 0.03, 0.022, 0, true).translate(0, -0.19, 0).rotateZ(s * 0.13).translate(s * 0.15, 0.88, 0);
  const kidHand = (s) => hand(s * 0.199, 0.505, s, 0.8);
  const kidLeg = (s) => limb(s * 0.065, 0.52, 0.47, 0.056, 0.038, 0, false);
  const kidShoe = (s) => merge([box(0.078, 0.028, 0.14, s * 0.065, 0.016, 0.022), ball(0.042, s * 0.065, 0.045, 0.034, 0.95, 0.7, 1.55, 6, 4)]);
  const small = (geo) => geo.translate(0, -1.6, 0).scale(0.94, 0.94, 0.94).translate(0, 1.035, 0.004);   // an adult's head, at a child's size
  const kidHead = small(headSkin(1.6)), kidEyes = small(eyes(1.6)), kidWhites = small(eyeWhites(1.6)), kidMouth = small(mouth(1.6));
  const hairCap = (len) => merge([
    new THREE.SphereGeometry(0.103, B + 2, 6, 0, Math.PI * 2, 0, Math.PI * 0.4).scale(0.98, 1.17, 1.06).translate(0, 1.048, -0.008),
    new THREE.SphereGeometry(0.1, B + 2, 6, Math.PI * 0.82, Math.PI * 1.36, Math.PI * 0.3, Math.PI * len).scale(1.0, 1.15, 1.06).translate(0, 1.04, -0.008),
  ]);
  const boyHair = hairCap(0.3);
  const girlHair = merge([hairCap(0.38), ball(0.055, 0, 0.97, -0.1, 0.9, 1.5, 0.8), ball(0.03, 0, 1.065, -0.108)]);
  // heritage performer: brown robe, open gold bisht (no sleeves, so the arms can move), white head wrap
  const bisht = robe([[0.255, 0.16], [0.238, 0.7], [0.214, 1.1], [0.236, 1.34], [0.19, 1.45], [0.08, 1.49]], { depth: 0.76, folds: 0.05, waves: 8, hem: 1.0, phiStart: Math.PI * 0.16, phiLen: Math.PI * 1.68 });

  // seated (the body is drawn 0.32 m lower, so the grass is at about y = 0.33 here)
  const lap = (w) => [
    new THREE.CylinderGeometry(0.095, 0.095, 0.42, 10).rotateX(Math.PI / 2).scale(w, 0.85, 1).translate(0, 0.855, 0.2),
    ball(0.095, 0, 0.855, 0.41, w, 0.85, 0.9, 10, 7),
    new THREE.CylinderGeometry(0.095, 0.125, 0.5, S, 1, true).scale(w * 0.92, 1, 0.62).translate(0, 0.62, 0.41),
  ];
  const sitThobe = merge([robe([[0.001, 0.77], [0.175, 0.8], [0.166, 0.92], [0.158, 1.04], [0.172, 1.18], [0.204, 1.31], [0.212, 1.385], [0.17, 1.44], [0.085, 1.48], [0.056, 1.5], [0.001, 1.5]], { depth: 0.68 }), ...lap(1.75)]);
  const sitAbaya = merge([robe([[0.001, 0.77], [0.195, 0.8], [0.17, 0.9], [0.162, 1.02], [0.178, 1.17], [0.196, 1.28], [0.18, 1.35], [0.1, 1.41], [0.001, 1.43]], { depth: 0.72, folds: 0.04, waves: 10, hem: 1.2 }), ...lap(1.95)]);
  const sitShoes = merge([-1, 1].map((s) => box(0.085, 0.045, 0.2, s * 0.075, 0.352, 0.5)));

  /* ---------- who wears what ---------- */
  const SKIN = ['#c99a73', '#b9845e', '#d6a985', '#a8754f', '#c28c64'];
  const KID = ['#c95a80', '#3f6fb8', '#e0b84a', '#62a066', '#8f72c2', '#d9803f', '#ecebe6', '#c94848'];   // dyed cotton, not neon
  const PANTS = ['#2d3e5c', '#3b3b3b', '#6b7a8f', '#2a2a2a', '#8a6d5a'];
  const THOBES = ['#eeece5', '#eeece5', '#ebe8df', '#e6e1d3', '#dedacf', '#cfc8b7', '#b4bac1'];   // fabric whites, never a glaring white
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const people = list.map(([x, z, who, r, y0 = 0, team, number], index) => {
    const child = who === 'kid' || who === 'kidSit';
    return {
      index, x, z, who, r, y0, s: child ? 0.95 + rnd() * 0.25 : who === 'player' || who === 'ref' ? 1.5 + rnd() * 0.08 : 0.95 + rnd() * 0.09,
      w: 0.93 + rnd() * 0.15,   // build: a little slimmer or broader
      skin: pick(SKIN), red: rnd() < 0.68, niqab: rnd() < 0.45, beard: rnd() < 0.6, girl: child && rnd() < 0.45,
      thobe: pick(THOBES), shirt: who === 'ref' ? '#ffd400' : number ? '#f1f2f0' : team || pick(KID), bib: number ? team : null, number: number || 0,
      pants: who === 'ref' || number ? '#15161a' : who === 'player' ? (team === '#f4f4f4' ? '#1d1d1d' : '#f4f4f4') : pick(PANTS),
      bag: rnd() < 0.35, parts: [],
      apron: (who === 'thobe' || who === 'abaya') && team ? team : null,
      perch: who === 'ref' && y0 > 0.4,   // an umpire up on the high chair: the bent legs are drawn with the chair (sports.js)
    };
  });
  const base = new THREE.Matrix4(), m4 = new THREE.Matrix4(), rot = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  const qx = new THREE.Quaternion(), qz = new THREE.Quaternion(), X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1);
  const sizeOf = (p) => p.s * (p.who.startsWith('kid') ? 1.05 : 1);
  const setBase = (p, x, y, z, r, lean = 0, roll = 0) => {
    q.setFromAxisAngle(v.set(0, 1, 0), r);
    if (lean) q.multiply(qx.setFromAxisAngle(X, lean));
    if (roll) q.multiply(qz.setFromAxisAngle(Z, roll));
    const k = sizeOf(p);
    const gy = ground && y > -100 ? ground(x, z) : 0;   // stand on the real ground (paving, or the lawn 15 cm lower)
    base.compose(v.set(x, gy + y + (p.who === 'kidSit' ? -0.32 * p.s : 0), z), q, sc.set(k * p.w, k, k * p.w));
  };
  // a limb's matrix: body × (turn about its joint)
  const jointMatrix = (joint, angle) => {
    const [px, py, pz] = joint;
    m4.makeTranslation(px, py, pz); rot.makeRotationX(angle); m4.multiply(rot); rot.makeTranslation(-px, -py, -pz); m4.multiply(rot);
    return m4.premultiply(base);
  };
  // the forearm: body × (turn at the shoulder) × (bend at the elbow); joint = [shoulder xyz, elbow xyz]
  const m5 = new THREE.Matrix4();
  const elbowMatrix = (joint, a, b) => {
    m4.makeTranslation(joint[0], joint[1], joint[2]); rot.makeRotationX(a); m4.multiply(rot); rot.makeTranslation(-joint[0], -joint[1], -joint[2]); m4.multiply(rot);
    m5.makeTranslation(joint[3], joint[4], joint[5]); rot.makeRotationX(b); m5.multiply(rot); rot.makeTranslation(-joint[3], -joint[4], -joint[5]); m5.multiply(rot);
    return m4.multiply(m5).premultiply(base);
  };
  /* where the arms are: [a, b] = the upper arm's turn forward at the shoulder, the forearm's further bend at the
     elbow (negative = forward). Hands come up by bending the elbow, as people do, not by lifting a straight arm. */
  const armAngles = (p, mode, amount, phase, right, swing) => {
    const w = (k) => Math.sin(phase + (right ? k : 0));
    switch (mode) {
      case 'rest': return [-0.32, -0.95];                                                    // hands in the lap
      case 'sit': return right ? [-0.5 - amount * 0.22, -0.72 - amount * (0.4 + Math.sin(phase) * 0.12)] : [-0.5, -0.72];   // forearms on the table
      case 'gesture': return right ? [-0.32 - amount * 0.3, -0.95 - amount * (0.5 + Math.sin(phase) * 0.22)] : [-0.32, -0.95];
      case 'talk': return right ? [-amount * 0.42, -0.22 - amount * (1.0 + Math.sin(phase) * 0.28)] : [-amount * 0.1, -0.2 - amount * 0.3];
      case 'point': return right ? [-1.42 * amount, -0.18 + amount * 0.12] : [-0.04, -0.22];
      case 'swing': return right ? [-0.3 - amount * 0.55, -1.0 + amount * 0.45] : [-0.4, -1.0];
      case 'hold': return [-0.45 - w(2.4) * 0.1 * amount, -1.0 + w(1.2) * 0.08 * amount];
      case 'clap': return seated(p) || p.who === 'kidSit' ? [-0.32 - amount * 0.4, -0.95 - amount * (0.45 + w(0.9) * 0.2)] : [-amount * 0.55, -0.2 - amount * (1.05 + w(0.9) * 0.22)];
      case 'photo': return [-amount * 0.8, -0.2 - amount * (right ? 1.4 : 1.3)];
      case 'dance': return [-2.3 + w(Math.PI) * 0.35 * amount, -0.45];
      case 'carry': return [-0.3, -1.35];                                                    // a tray held in front
      default: { const a = (right ? -swing : swing) * (['kid', 'player', 'ref', 'kidSit'].includes(p.who) ? 0.62 : 0.4); return [a, -0.16 - Math.max(0, -a) * 0.7]; }
    }
  };
  const meshes = [];
  // soft shading baked into each shape (client, 2026-11-29: better-looking people): cloth darkens towards the hem and
  // under folds and arms, and is lighter where it faces the sky, so a white thobe reads as cloth with form, not plastic
  const shadeGeo = (geo) => {
    if (geo.attributes.color || !geo.attributes.normal) return geo;
    const pos = geo.attributes.position, nor = geo.attributes.normal, c = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i), up = THREE.MathUtils.clamp((y - 0.05) / 1.45, 0, 1), ny = nor.getY(i);
      const k = (0.74 + 0.26 * up * up * (3 - 2 * up)) * (0.84 + 0.16 * (ny * 0.5 + 0.5));
      c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = k;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
    return geo;
  };
  const part = (geo, material, sel, colour, joint = null, kind = null) => {
    const ps = people.filter(sel);
    if (!ps.length) return;
    shadeGeo(geo);
    const im = new THREE.InstancedMesh(geo, material, ps.length);
    ps.forEach((p, i) => {
      setBase(p, p.x, p.y0, p.z, p.r);
      let M = base;
      if (p.perch && kind?.startsWith('leg')) M = m4.makeScale(0, 0, 0);
      else if (p.who === 'kidSit' && kind?.startsWith('leg')) M = jointMatrix(joint, -1.45);
      else if (kind?.startsWith('arm') || kind?.startsWith('fore')) {
        const [a, b] = armAngles(p, seated(p) ? 'sit' : 'still', 0, 0, kind.endsWith('R'), 0);
        M = kind.startsWith('arm') ? jointMatrix(joint, a) : elbowMatrix(joint, a, b);
      }
      im.setMatrixAt(i, M);
      if (colour) im.setColorAt(i, new THREE.Color(colour(p)));
      p.parts.push([im, i, joint, kind]);
    });
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    im.frustumCulled = false;   // people move: never cull on a stale bounding sphere
    // no cast shadow: the shadow map is only redrawn when the camera moves, so it would stay behind a walker;
    // the soft contact shadow below moves with them instead
    im.castShadow = false; im.receiveShadow = true; g.add(im);
    meshes.push([im, ps.map((p) => p.index)]);
  };
  const is = (...w) => (p) => w.includes(p.who);
  const men = is('thobe', 'heritage', 'sitM'), women = is('abaya', 'orgF', 'supF', 'sitF'), kids = is('kid', 'kidSit', 'player', 'ref'), walkers = is('kid', 'player', 'ref');
  const thobeColour = (p) => (p.who === 'heritage' ? '#6e5232' : p.thobe);
  const standingMan = is('thobe', 'heritage'), gutraMan = is('thobe', 'sitM');
  part(sitThobe, cloth, is('sitM'), thobeColour);
  part(sitShoes, white, seated, (p) => (p.who === 'sitF' ? '#101012' : '#4a3426'), null, null, false);
  // men
  part(thobeTorso, cloth, standingMan, thobeColour);
  part(thobeSkirt, cloth, standingMan, thobeColour, null, 'skirt');
  // only the ankle shows under the hem: a taller shin, carried with the foot, stuck out of the thobe like a stick (client, 2026-11-29)
  for (const s of [-1, 1]) part(shin(s, 0.08, 0.2), cloth, standingMan, () => '#e8e4da', null, s < 0 ? 'footL' : 'footR', false);
  part(thobeTrim, cloth, men, (p) => new THREE.Color(thobeColour(p)).multiplyScalar(0.9), null, null, false);
  part(buttons, white, gutraMan, () => '#c9c2b2', null, null, false);
  for (const s of [-1, 1]) {
    const k = s < 0 ? 'armL' : 'armR', f = s < 0 ? 'foreL' : 'foreR', j = s < 0 ? J.thobeArmL : J.thobeArmR, [up, low, elbow] = thobeArm(s);
    part(up, cloth, men, thobeColour, j, k);
    part(low, cloth, men, thobeColour, fore(j, elbow), f);
    part(hand(s * 0.268, 0.775, s), skinM, men, (p) => p.skin, fore(j, elbow), f, false);
    part(sandal(s), white, standingMan, () => '#4a3426', null, s < 0 ? 'footL' : 'footR', false);
  }
  part(manHead, skinM, men, (p) => p.skin);
  part(eyeWhites(1.6), white, men, () => '#d9d3cb', null, null, false);
  part(eyes(1.6), dark, men, () => '#1d130e', null, null, false);
  part(mouth(1.6), skinM, men, (p) => new THREE.Color(p.skin).multiply(new THREE.Color('#b86a5e')), null, null, false);
  part(beard(1.6), white, (p) => men(p) && p.beard, () => '#221913', null, null, false);
  part(ghutraRed, shemagh, (p) => gutraMan(p) && p.red);
  part(tailsRed, shemagh, (p) => gutraMan(p) && p.red, null, null, null, false);
  const plain = (p) => (gutraMan(p) && !p.red) || p.who === 'heritage', plainColour = (p) => (p.who === 'heritage' ? '#e9dfca' : '#efeee9');
  part(ghutra, drapeM, plain, plainColour);
  part(tailsPlain, drapeM, plain, plainColour, null, null, false);
  part(agal, dark, men, () => '#121212', null, null, false);
  part(bisht, drapeM, is('heritage'), () => '#b08a46');
  // women
  const orgWoman = is('orgF', 'supF'), robeColour = (p) => (orgWoman(p) ? '#0f3a29' : '#17171a');   // the team's women: dark green abaya and scarf
  const standingWoman = (p) => women(p) && p.who !== 'sitF';
  part(abayaTorso, drapeM, standingWoman, robeColour);
  part(abayaSkirt, drapeM, standingWoman, robeColour, null, 'skirt');
  for (const s of [-1, 1]) {
    part(flat(s), white, standingWoman, () => '#141418', null, s < 0 ? 'footL' : 'footR', false);
    part(shin(s, 0.075, 0.18), cloth, standingWoman, () => '#141418', null, s < 0 ? 'footL' : 'footR', false);
  }
  part(sitAbaya, drapeM, is('sitF'), robeColour);
  part(headscarf, drapeM, women, robeColour);
  part(abayaTrim, cloth, is('abaya'), () => '#3d3a44', null, null, false);
  for (const s of [-1, 1]) {
    const k = s < 0 ? 'armL' : 'armR', f = s < 0 ? 'foreL' : 'foreR', j = s < 0 ? J.abayaArmL : J.abayaArmR, [up, low, elbow] = abayaArm(s);
    part(up, drapeM, women, robeColour, j, k);
    part(low, drapeM, women, robeColour, fore(j, elbow), f);
    part(cuff(s), drapeM, women, (p) => (orgWoman(p) ? '#1d8a55' : '#4a4452'), fore(j, elbow), f, false);
    part(hand(s * 0.262, 0.725, s, 0.88), skinM, women, (p) => p.skin, fore(j, elbow), f, false);
  }
  part(box(0.13, 0.12, 0.06, 0.3, 0.68, 0.01), white, (p) => p.who === 'abaya' && p.bag, (p) => (p.niqab ? '#5a3a2a' : '#8b7356'), fore(J.abayaArmR, abayaArm(1)[2]), 'foreR', false);
  part(womanFace, skinM, women, (p) => p.skin);
  part(womanNose, skinM, (p) => women(p) && !(p.niqab && p.who === 'abaya'), (p) => p.skin, null, null, false);
  part(eyeWhites(1.532, 0.094), white, women, () => '#d9d3cb', null, null, false);
  part(eyes(1.532, 0.094), dark, women, () => '#1d130e', null, null, false);
  part(mouth(1.532).translate(0, 0, 0.012), skinM, (p) => women(p) && !(p.niqab && p.who === 'abaya'), (p) => new THREE.Color(p.skin).multiply(new THREE.Color('#c0605c')), null, null, false);
  part(niqab, drapeM, (p) => p.who === 'abaya' && p.niqab, () => '#141416', null, null, false);
  /* the organizing team's uniform (deck p. 41): men in a dark green polo with the bright flashes, black cargo trousers,
     white trainers; women in a dark green abaya with a bright sash; a lanyard and badge; «منظم ORGANIZER» on the back.
     The safety supervisor wears a red vest, the general and field supervisors a dark one, both with reflective bands */
  const orgMan = is('orgM', 'safety', 'supM'), team = is('orgM', 'orgF', 'safety', 'supM', 'supF'), vested = is('safety', 'supM', 'supF');
  const GREEN = '#0f3a29', BRIGHT = '#27c26e';
  const polo = robe([[0.001, 0.9], [0.166, 0.9], [0.16, 1.04], [0.174, 1.18], [0.205, 1.31], [0.213, 1.385], [0.17, 1.44], [0.085, 1.48], [0.056, 1.5], [0.001, 1.5]], { depth: 0.68 });
  part(polo, cloth, orgMan, () => GREEN);
  part(robe([[0.001, 0.82], [0.13, 0.83], [0.17, 0.9], [0.168, 0.97], [0.001, 0.97]], { depth: 0.7 }), cloth, orgMan, () => '#121416');
  part(merge([box(0.03, 0.4, 0.012, 0.085, 1.16, 0.128, -0.42), box(0.014, 0.3, 0.012, 0.12, 1.12, 0.12, -0.42)]), white, is('orgM'), () => BRIGHT, null, null, false);
  for (const s of [-1, 1]) {
    const k = s < 0 ? 'armL' : 'armR', j = s < 0 ? J.thobeArmL : J.thobeArmR, leg = s < 0 ? 'legL' : 'legR', jl = s < 0 ? J.orgLegL : J.orgLegR;
    part(limb(s * 0.215, 1.41, 0.27, 0.062, 0.05, s * 0.085), cloth, orgMan, () => GREEN, j, k);
    const f = s < 0 ? 'foreL' : 'foreR';
    part(limb(0, 0, 0.34, 0.042, 0.028, 0, true).translate(0, -0.26, 0).rotateZ(s * 0.085).translate(s * 0.215, 1.41, 0), skinM, orgMan, (p) => p.skin, fore(j, orgElbow(s)), f, false);
    part(hand(s * 0.268, 0.775, s), skinM, orgMan, (p) => p.skin, fore(j, orgElbow(s)), f, false);
    part(merge([limb(s * 0.09, 0.94, 0.86, 0.084, 0.052, 0, false), box(0.075, 0.13, 0.03, s * 0.165, 0.62, 0)]), cloth, orgMan, () => '#141618', jl, leg);
    part(merge([box(0.098, 0.05, 0.24, s * 0.09, 0.04, 0.045), ball(0.05, s * 0.09, 0.07, 0.03, 0.95, 0.7, 1.7, 6, 4)]), white, orgMan, () => '#eef0f0', jl, leg, false);
  }
  part(manHead, skinM, orgMan, (p) => p.skin);
  part(eyeWhites(1.6), white, orgMan, () => '#d9d3cb', null, null, false);
  part(eyes(1.6), dark, orgMan, () => '#1d130e', null, null, false);
  part(mouth(1.6), skinM, orgMan, (p) => new THREE.Color(p.skin).multiply(new THREE.Color('#b86a5e')), null, null, false);
  part(beard(1.6), white, (p) => orgMan(p) && p.beard, () => '#221913', null, null, false);
  part(merge([
    new THREE.SphereGeometry(0.108, lite ? 10 : 15, 6, 0, Math.PI * 2, 0, Math.PI * 0.4).scale(0.99, 1.2, 1.07).translate(0, 1.612, -0.008),
    new THREE.SphereGeometry(0.104, lite ? 10 : 14, 5, Math.PI * 0.85, Math.PI * 1.3, Math.PI * 0.3, Math.PI * 0.32).scale(1.0, 1.17, 1.07).translate(0, 1.608, -0.008),
  ]), white, orgMan, () => '#1c120c', null, null, false);
  // the women's sash, from the shoulder down the front
  part(merge([box(0.07, 0.44, 0.014, 0.088, 1.15, 0.142, 0.1), box(0.085, 0.62, 0.014, 0.062, 0.66, 0.178, 0.02)]), white, is('orgF'), () => BRIGHT, null, null, false);
  // lanyard and badge
  part(merge([box(0.012, 0.3, 0.008, -0.035, 1.32, 0.158, 0.22), box(0.012, 0.3, 0.008, 0.035, 1.32, 0.158, -0.22)]), white, team, () => BRIGHT, null, null, false);
  part(box(0.082, 0.112, 0.012, 0, 1.135, 0.166), white, team, () => '#f4f6f4', null, null, false);
  part(box(0.082, 0.03, 0.014, 0, 1.176, 0.167), white, team, (p) => (p.who === 'safety' ? '#d02530' : p.who.startsWith('sup') ? '#e8861f' : '#6a3fc0'), null, null, false);
  // vests with two reflective bands
  const vest = robe([[0.178, 0.98], [0.188, 1.18], [0.221, 1.31], [0.228, 1.385], [0.186, 1.447], [0.1, 1.488]], { depth: 0.75 });
  part(vest, drapeM, vested, (p) => (p.who === 'safety' ? '#c0222e' : '#252b2a'));
  part(merge([1.03, 1.13].map((y) => robe([[0.186 + (y - 1.03) * 0.04, y], [0.188 + (y - 1.03) * 0.04, y + 0.036]], { depth: 0.762 }))), white, vested, () => '#d8dde0', null, null, false);
  // «منظم ORGANIZER» across the back
  const printM = new THREE.MeshStandardMaterial({ map: printTexture(THREE), transparent: true, depthWrite: false, roughness: 0.8 });
  part(new THREE.PlaneGeometry(0.27, 0.155).rotateY(Math.PI).translate(0, 1.29, -0.172), printM, team, null, null, null, false);
  // children and players
  part(kidTorso, cloth, kids, (p) => p.shirt);
  part(kidDress, drapeM, (p) => p.girl, (p) => p.shirt);
  part(kidHips, cloth, kids, (p) => (p.girl ? p.shirt : p.pants), null, null, false);
  part(kidHead, skinM, kids, (p) => p.skin);
  part(kidWhites, white, kids, () => '#e2ddd5', null, null, false);
  part(kidEyes, dark, kids, () => '#1d130e', null, null, false);
  part(kidMouth, skinM, kids, (p) => new THREE.Color(p.skin).multiply(new THREE.Color('#bd6a60')), null, null, false);
  part(boyHair, white, (p) => kids(p) && !p.girl, () => '#22170f');
  part(girlHair, white, (p) => p.girl, () => '#2a1a10');
  for (const s of [-1, 1]) {
    const ka = s < 0 ? 'armL' : 'armR', ja = s < 0 ? J.kidArmL : J.kidArmR, kl = s < 0 ? 'legL' : 'legR', jl = s < 0 ? J.kidLegL : J.kidLegR;
    part(kidArm(s), cloth, kids, (p) => p.shirt, ja, ka);
    const kf = s < 0 ? 'foreL' : 'foreR';
    part(forearm(s), skinM, kids, (p) => p.skin, fore(ja, kidElbow(s)), kf, false);
    part(kidHand(s), skinM, kids, (p) => p.skin, fore(ja, kidElbow(s)), kf, false);
    part(kidLeg(s), cloth, kids, (p) => (p.girl ? p.skin : p.pants), jl, kl);
    part(kidShoe(s), white, walkers, (p) => (p.who === 'player' || p.who === 'ref' ? '#111111' : '#f2f2f2'), jl, kl, false);
  }
  // training bibs (the client's picture): a loose vest in the team's colour, black binding and side straps, a big
  // number front and back
  const bibbed = (p) => p.bib !== null;
  part(robe([[0.127, 0.55], [0.134, 0.57], [0.133, 0.66], [0.142, 0.77], [0.155, 0.855], [0.128, 0.905], [0.075, 0.924]], { depth: 0.76 }), drapeM, bibbed, (p) => p.bib);
  part(merge([new THREE.CylinderGeometry(0.1355, 0.1355, 0.018, S, 1, true).scale(1, 1, 0.765).translate(0, 0.57, 0), new THREE.TorusGeometry(0.075, 0.009, 5, 16).rotateX(Math.PI / 2).scale(1, 1, 0.76).translate(0, 0.925, 0),
    box(0.009, 0.022, 0.1, -0.135, 0.62, 0), box(0.009, 0.022, 0.1, 0.135, 0.62, 0), box(0.009, 0.022, 0.105, -0.1445, 0.74, 0), box(0.009, 0.022, 0.105, 0.1445, 0.74, 0)]), white, bibbed, () => '#121214', null, null, false);
  for (let n = 1; n <= 6; n++) {
    const digit = new THREE.MeshStandardMaterial({ map: numberTexture(THREE, n), transparent: true, alphaTest: 0.35, roughness: 0.8 });
    part(merge2([new THREE.PlaneGeometry(0.15, 0.19).translate(0, 0.73, 0.1195), new THREE.PlaneGeometry(0.15, 0.19).rotateY(Math.PI).translate(0, 0.73, -0.1195)]), digit, (p) => p.number === n, null, null, null, false);
  }
  // the sellers' aprons: a bib on the chest and a skirt of it down to the knees, over the robe
  const front = (profile, depth) => robe(profile, { depth, phiStart: -Math.PI * 0.27, phiLen: Math.PI * 0.54, seg: 10 });
  part(merge([front([[0.226, 0.62], [0.199, 0.88], [0.18, 0.98], [0.172, 1.06], [0.186, 1.18], [0.205, 1.27]], 0.76), box(0.012, 0.2, 0.008, -0.055, 1.37, 0.146), box(0.012, 0.2, 0.008, 0.055, 1.37, 0.146)]), drapeM, (p) => p.who === 'thobe' && p.apron !== null, (p) => p.apron, null, null, false);
  part(merge([front([[0.262, 0.55], [0.218, 0.8], [0.19, 0.95], [0.186, 1.08], [0.2, 1.18], [0.204, 1.24]], 0.76)]), drapeM, (p) => p.who === 'abaya' && p.apron !== null, (p) => p.apron, null, null, false);
  // a soft contact shadow under every standing person: it moves with them, every frame
  const shade = new THREE.CircleGeometry(0.34, 12).rotateX(-Math.PI / 2).translate(0, 0.025, 0.02);
  const shadeM = new THREE.MeshBasicMaterial({ map: shadeTexture(THREE), color: '#000000', transparent: true, opacity: 0.34, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  part(shade, shadeM, (p) => p.who !== 'kidSit' && !seated(p) && !p.perch, null, null, null, false);

  /* ---------- moving ---------- */
  /* walking without sliding: with `phase` advancing by pi for every step walked (step(i) metres), each foot is planted
     for half the cycle, moving back under the body exactly as fast as the body goes forward, then lifts and swings on.
     The body rises over the standing leg and sways a little, the arms swing against the legs, the skirt opens.
     Other modes: 'talk', 'point', 'sit', 'dance', 'swing' (a bat), 'hold' (table football), 'clap', 'photo' */
  const dirty = new Set();
  g.userData.count = people.length;
  const young = (p) => p.who === 'kid' || p.who === 'player' || p.who === 'ref' || p.who === 'kidSit';
  const stepOf = (p) => (p.who === 'player' || p.who === 'ref' ? 0.72 : young(p) ? 0.46 : 0.62);
  g.userData.step = (i) => stepOf(people[i]);
  g.userData.size = (i) => sizeOf(people[i]);
  const foot = (u, S, H) => (u < 0.5 ? [S / 2 - S * (u / 0.5), 0] : [-S / 2 + S * (0.5 - 0.5 * Math.cos(Math.PI * (u - 0.5) / 0.5)), Math.sin(Math.PI * (u - 0.5) / 0.5) * H]);
  const shift = new THREE.Matrix4(), part2 = new THREE.Matrix4();
  g.userData.pose = (i, x, y, z, r, phase = 0, amount = 0, mode = 'walk') => {
    const p = people[i];
    const walking = (mode === 'walk' || mode === 'carry') && amount > 0.01, size = sizeOf(p);
    let L = [0, 0], R = [0, 0], bob = 0, S = 1;
    if (walking) {
      const u = ((phase / (Math.PI * 2)) % 1 + 1) % 1;
      S = stepOf(p) / size * Math.min(1, amount);
      L = foot(u, S, young(p) ? 0.1 : 0.075); R = foot((u + 0.5) % 1, S, young(p) ? 0.1 : 0.075);
      bob = (0.5 - 0.5 * Math.cos(2 * phase)) * (young(p) ? 0.045 : 0.03) * Math.min(1, amount);
      setBase(p, x, y + bob, z, r, 0.035 * Math.min(1, amount), Math.sin(phase) * 0.03 * Math.min(1, amount));
    } else setBase(p, x, y, z, r, mode === 'swing' || mode === 'hold' ? 0.12 : 0, 0);
    const swing = walking ? Math.max(-1, Math.min(1, L[0] / (S / 2 || 1))) * Math.min(1, amount) : 0;
    let armL = null, armR = null;
    for (const [im, k, joint, kind] of p.parts) {
      let M = base;
      if (kind === 'legL' || kind === 'legR') {
        if (p.perch) M = m4.makeScale(0, 0, 0);
        else if (p.who === 'kidSit') M = jointMatrix(joint, -1.45);
        else if (walking) {
          const [fz, lift] = kind === 'legL' ? L : R, leg = joint[1] - 0.03;
          M = jointMatrix(joint, -Math.asin(Math.max(-0.92, Math.min(0.92, fz / leg))));
          M.premultiply(shift.makeTranslation(0, (lift - bob) * size, 0));
        }
      } else if (kind === 'footL' || kind === 'footR') {
        if (walking) {
          const [fz, lift] = kind === 'footL' ? L : R;
          // under a thobe or an abaya the feet step short of the hem (no foot poking out in front or behind)
          M = m4.makeTranslation(0, lift * 0.7 - bob / size, fz * 0.58).premultiply(base);
        }
      } else if (kind === 'skirt') {
        if (walking) {
          // opens with the distance between the feet, hinged at the waist
          const open = 1 + Math.min(0.5, Math.abs(L[0] - R[0]) * 0.75);
          M = part2.makeTranslation(0, 0.95, 0).multiply(shift.makeScale(1, 1, open)).multiply(rot.makeTranslation(0, -0.95, 0)).premultiply(base);
        }
      } else if (kind && (kind.startsWith('arm') || kind.startsWith('fore'))) {
        const [a, b] = kind.endsWith('R') ? (armR ||= armAngles(p, mode, amount, phase, true, swing)) : (armL ||= armAngles(p, mode, amount, phase, false, swing));
        M = kind.startsWith('arm') ? jointMatrix(joint, a) : elbowMatrix(joint, a, b);
      }
      im.setMatrixAt(k, M); dirty.add(im);
    }
  };
  g.userData.commit = () => { dirty.forEach((im) => { im.instanceMatrix.needsUpdate = true; }); dirty.clear(); };
  // the visitors not brought in yet sit at the end of the list: leave them out of the drawing altogether
  g.userData.limit = (n) => {
    for (const [im, who] of meshes) { let c = 0; while (c < who.length && who[c] < n) c++; im.count = c; }
  };
  return g;
}

function numberTexture(THREE, n) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 160;
  const x = c.getContext('2d');
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 150px "Arial Narrow", Arial, sans-serif';
  x.lineJoin = 'round'; x.strokeStyle = '#ffffff'; x.lineWidth = 16; x.strokeText(String(n), 64, 86); x.fillStyle = '#101012'; x.fillText(String(n), 64, 86);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function printTexture(THREE) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 148;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl';
  x.font = '700 74px "IBM Plex Sans Arabic", sans-serif'; x.fillText('منظم', 128, 50);
  x.direction = 'ltr'; x.font = '700 40px "IBM Plex Sans Arabic", sans-serif'; x.fillText('ORGANIZER', 128, 118);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function shadeTexture(THREE) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.55, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  // alpha comes from the picture's own transparency
  return new THREE.CanvasTexture(c);
}

function shemaghTexture(THREE) {
  // red-and-white check of the shemagh, bold as it reads in the photos
  const N = 128, c = document.createElement('canvas'); c.width = c.height = N;
  const x = c.getContext('2d');
  x.fillStyle = '#f4f1ec'; x.fillRect(0, 0, N, N);
  x.fillStyle = '#9e1620';
  for (let i = 0; i < N; i += 8) for (let j = 0; j < N; j += 8) if ((i + j) % 16 === 0) x.fillRect(i, j, 8, 8);
  for (let i = 0; i < N; i += 8) { x.globalAlpha = 0.75; x.fillRect(i + 3, 0, 2, N); x.fillRect(0, i + 3, N, 2); }
  x.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(9, 3.2);   // about 1 cm checks, as the real cloth t.anisotropy = 4; return t;
}
