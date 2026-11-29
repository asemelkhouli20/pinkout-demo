// How the cars are managed at the fork north-east of the sales center during the events (client's drawing, 2026-11-28):
//   * VIP only take the lane north of the planted island (the client's red line) to their parking;
//   * visitors keep to the lane south of the island (the white line) and drive on to the mosque's car park;
//   * the opening at the island's south-western tip is the way out for VIP: nobody turns into it.
// Here: the VIP drive-in arch with its raised barrier, the advance lane sign, the exit and no-entry signs, cones, and
// four traffic organizers who wave the cars on. Positions measured on the plan picture (model metres).
//   (flags along the island's edge are event items in events.json)

const GOLD = '#d9b45a', BLACK = '#121212', RED = '#d1242f';

export function buildTrafficControl({ THREE, g, kit, yAt, makePeople, mergeGeometries, rnd, coarse }) {
  const tmp = new THREE.Object3D();
  const std = kit.std, glow = kit.glow;
  const black = std(BLACK, { roughness: 0.45, metalness: 0.35 }), post = std('#3a3f44', { roughness: 0.5, metalness: 0.55 });
  const gold = glow(std(GOLD, { emissive: '#ffcf6a', roughness: 0.35, metalness: 0.5 }), 1.0);
  const white = std('#f4f4f2', { roughness: 0.6 }), red = std(RED, { roughness: 0.55 }), orange = std('#f26a21', { roughness: 0.6 });
  const ground = (x, z) => { const y = yAt(x, z); return Number.isFinite(y) ? Math.min(0, y) : 0; };
  const holder = (x, z, rotY = 0) => { const o = new THREE.Group(); o.position.set(x, ground(x, z), z); o.rotation.y = rotY; g.add(o); return o; };
  const mesh = (geo, mat, parent, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0);
  // rotation that turns a sign's front toward a point
  const toward = (x, z, [fx, fz]) => Math.atan2(fx - x, fz - z);

  // a board's picture: rows of [text, symbol, text colour]; kind: 'green' | 'vip' | 'stop' (white on red)
  const picture = (rows, kind, W = 768, H = 384) => {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const p = c.getContext('2d');
    p.fillStyle = kind === 'vip' ? '#0e0d0a' : kind === 'stop' ? '#b3151f' : '#0d4a30'; p.fillRect(0, 0, W, H);
    p.strokeStyle = kind === 'vip' ? GOLD : '#f4f2ea'; p.lineWidth = 10; p.strokeRect(12, 12, W - 24, H - 24);
    p.textBaseline = 'middle';
    rows.forEach(([text, symbol, tone, band], i) => {
      const h = (H - 24) / rows.length, cy = 12 + h * (i + 0.5);
      if (band) { p.fillStyle = band; p.fillRect(18, 12 + h * i + 5, W - 36, h - 10); }
      p.fillStyle = tone || (kind === 'vip' ? '#f0cf7c' : '#ffffff');
      const size = W > 1000 ? Math.round(h * (i ? 0.56 : 0.72)) : Math.min(86, Math.round(h * 0.46));
      p.direction = 'rtl'; p.font = `700 ${size}px "IBM Plex Sans Arabic", sans-serif`;
      if (!symbol) { p.textAlign = 'center'; p.fillText(text, W / 2, cy, W > 1000 ? W - 200 : W - 70); return; }
      if (symbol === 'noentry') {
        const r = h * 0.34, sx = W - 40 - r;
        p.fillStyle = '#ffffff'; p.beginPath(); p.arc(sx, cy, r + 6, 0, 7); p.fill(); p.fillStyle = '#c4141f'; p.beginPath(); p.arc(sx, cy, r, 0, 7); p.fill(); p.fillStyle = '#ffffff'; p.fillRect(sx - r * 0.66, cy - r * 0.17, r * 1.32, r * 0.34);
        p.fillStyle = tone || '#ffffff'; p.textAlign = 'right'; p.fillText(text, sx - r - 30, cy, W - 2 * r - 120); return;
      }
      p.textAlign = 'right'; p.fillText(text, W - 150, cy, W - 190);
      p.direction = 'ltr'; p.textAlign = 'center'; p.font = `700 ${Math.round(size * 1.35)}px sans-serif`; p.fillText(symbol, W - 82, cy);
    });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const face = (tex) => glow(new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, roughness: 0.55 }), 0.75);
  // a board on two posts, its front toward `from`
  const sign = (x, z, from, rows, kind = 'green', { w = 4.2, h = 2.1, base = 2.2 } = {}) => {
    const o = holder(x, z, toward(x, z, from)), front = face(picture(rows, kind, 768, Math.round(768 * h / w)));
    for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(0.07, 0.09, base + h * 0.7, 10).translate(0, (base + h * 0.7) / 2, 0), post, o, s * (w / 2 - 0.35), 0, -0.1);
    const back = std('#2b2f31', { metalness: 0.5, roughness: 0.5 });
    mesh(new THREE.BoxGeometry(w, h, 0.12).translate(0, base + h / 2, 0), [back, back, back, back, front, back], o);
  };
  const cone = (x, z) => {
    const o = holder(x, z);
    mesh(box(0.38, 0.05, 0.38), black, o);
    mesh(new THREE.CylinderGeometry(0.035, 0.15, 0.72, 12).translate(0, 0.4, 0), orange, o);
    mesh(new THREE.CylinderGeometry(0.075, 0.1, 0.13, 12).translate(0, 0.46, 0), white, o);
  };

  /* ---------- 1. before the fork: choose your lane (drivers come from the north-east) ---------- */
  sign(96.5, -31.5, [114, -48], [['المسار الأيمن: كبار الزوار VIP', null, '#ffffff', '#a5141d'], ['المسار الأيسر: الزوار إلى مواقف المسجد', null, '#10261a', '#f4f2ea']], 'green', { w: 6.4, h: 2.5, base: 3.9 });   // high enough to clear the young trees on the verge

  /* ---------- 2. the VIP drive-in: an arch across the lane north of the island, barrier arm raised ---------- */
  {
    const NORTH = [54.5, -1.9], SOUTH = [54.5, 8.1];               // the pylons' feet: pavement and island
    const mid = [(NORTH[0] + SOUTH[0]) / 2, (NORTH[1] + SOUTH[1]) / 2], span = SOUTH[1] - NORTH[1];
    const o = holder(mid[0], mid[1], Math.PI / 2);                 // local +z faces east: the cars arriving
    o.position.y = 0;
    const half = span / 2;
    for (const s of [-1, 1]) {
      mesh(box(0.7, 5.3, 0.7), black, o, s * half);
      for (const f of [-0.362, 0.362]) mesh(box(0.06, 5.3, 0.02), gold, o, s * half + 0.3, 0, f), mesh(box(0.06, 5.3, 0.02), gold, o, s * half - 0.3, 0, f);
      // leaning gold-edged shards beside each pylon, as at the walking VIP entrance
      for (const [off, h] of [[0.75, 3.4], [1.35, 2.2]]) {
        const shape = new THREE.Shape([new THREE.Vector2(-0.34, 0), new THREE.Vector2(0.34, 0), new THREE.Vector2(s * 0.42, h)]);
        const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false }).translate(0, 0, -0.07);
        mesh(geo, black, o, s * (half + off));
        mesh(new THREE.BoxGeometry(0.05, Math.hypot(h, 0.42 + 0.34), 0.17).rotateZ(-Math.atan2(s * 0.76, h)).translate(s * 0.04, h / 2, 0), gold, o, s * (half + off));
      }
    }
    const nameTex = picture([['مدخل كبار الزوار VIP', null, '#f3d27e'], ['للسيارات المصرّح لها فقط · أبرِز التصريح', null, '#ffffff']], 'vip', 1280, 300);
    const front = face(nameTex);
    mesh(new THREE.BoxGeometry(span + 0.7, 1.45, 0.4), [black, black, black, black, front, front], o, 0, 5.55, 0);
    mesh(box(span + 0.8, 0.07, 0.46), gold, o, 0, 6.27);
    mesh(box(span + 0.8, 0.07, 0.46), gold, o, 0, 4.76);
    for (const [dx, y, r] of [[0, 6.85, 0.34], [-0.62, 6.68, 0.2], [0.62, 6.68, 0.2]]) mesh(new THREE.OctahedronGeometry(r).scale(0.8, 1.15, 0.8), gold, o, dx, y, 0);
    // the barrier: its cabinet at the pavement side, the red-and-white arm lifted clear of the lane
    const arm = new THREE.Group(); arm.position.set(half - 0.75, 1.05, 0.65); arm.rotation.z = -1.32; o.add(arm);
    mesh(box(0.42, 1.15, 0.42), post, o, half - 0.75, 0, 0.65);
    for (let i = 0; i < 8; i++) mesh(new THREE.BoxGeometry(0.46, 0.1, 0.08), i % 2 ? white : red, arm, -(0.23 + i * 0.46), 0, 0);
    mesh(box(0.5, 1.1, 0.35), post, o, -half + 0.78, 0, 0.9);       // the permit reader
    mesh(box(0.34, 0.22, 0.03), gold, o, -half + 0.78, 0.82, 1.09);
    for (const x of [58.2, 60.4, 62.6]) cone(x, -1.0);
  }
  // and the same word where the driver looks last, on the pavement at the mouth of the lane
  sign(65.8, -5.1, [84, -12], [['VIP فقط', '↖', '#f3d27e'], ['الزوار لا يدخلون', 'noentry', '#ffffff']], 'vip', { w: 3.6, h: 1.9, base: 1.5 });

  /* ---------- 3. visitors: keep to the south lane, on to the mosque's car park ---------- */
  sign(58.8, 10.2, [76, -3], [['الزوار استمروا', '↑', '#ffffff'], ['إلى مواقف المسجد  P', null, '#ffd75e']], 'green', { w: 3.4, h: 1.8, base: 1.7 });
  sign(-2.1, 76.7, [18, 61], [['مواقف المسجد للزوار', '↑', '#ffffff'], ['استمروا · لا تتوقفوا', null, '#ffd75e']], 'green', { w: 4, h: 2 });
  sign(-61.5, 147, [-46, 131], [['مواقف المسجد  P', '↱', '#ffffff'], ['انعطف يمينًا', null, '#ffd75e']], 'green', { w: 4, h: 2 });

  /* ---------- 4. the VIP way out through the opening at the island's tip ---------- */
  sign(21.1, 40.6, [24, 22], [['مخرج كبار الزوار VIP', '↘', '#f3d27e'], ['أعطِ الأفضلية للطريق', null, '#ffffff']], 'vip', { w: 3.8, h: 1.9, base: 1.6 });
  // facing the visitors who come down the south lane: this opening is a way out, do not turn into it
  // (across the opening, straight ahead of them, so the flags along the island do not hide it)
  sign(22.4, 46.2, [38, 31], [['مخرج VIP', null, '#ffffff'], ['ممنوع الدخول', 'noentry', '#ffffff']], 'stop', { w: 3.2, h: 1.9, base: 1.5 });
  for (const [x, z] of [[30.4, 43.6], [29.4, 44.7], [28.4, 45.7], [21.4, 35.9], [22.2, 34.6]]) cone(x, z);

  /* ---------- 5. traffic organizers, waving the cars on ---------- */
  // [x, z, who, face toward, beat]: two at the VIP arch, one at the fork for the visitors, one at the VIP way out
  const posts = [
    [56.2, -2.2, 'supM', [72, 0.5], 0], [56.4, 8.5, 'supM', [72, 3.5], 1.7],
    [63.0, 7.55, 'supM', [78, -4], 3.1], [23.4, 36.4, 'supM', [25, 22], 4.4],
  ];
  const list = posts.map(([x, z, who, to]) => [x, z, who, toward(x, z, to)]);
  const crowd = makePeople(THREE, { mergeGeometries, rnd, tmp, ground: yAt, lite: coarse }, list);
  g.add(crowd);
  return {
    tick(t) {
      posts.forEach(([x, z, , , beat], i) => {
        const k = (t + beat) % 5, wave = Math.min(1, Math.max(0, Math.min(k - 0.3, 3.6 - k) * 2));
        crowd.userData.pose(i, x, 0, z, list[i][3] + Math.sin((t + beat) * 2.2) * 0.12 * wave, (t + beat) * 7, wave, 'talk');
      });
      crowd.userData.commit();
    },
  };
}
