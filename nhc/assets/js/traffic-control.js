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
  // gold letters along an arch's curve, on the face at depth z (side +1 front, -1 back)
  const arcLabel = (o, text, r0, r1, spring, z, side) => {
    const band = r1 - r0, rm = (r0 + r1) / 2, span = Math.PI * 0.7, H = 160, W = Math.min(4096, Math.round(H * rm * span / band / 2) * 2);
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const p = c.getContext('2d'); p.fillStyle = '#f3d27e'; p.textAlign = 'center'; p.textBaseline = 'middle'; p.direction = 'rtl';
    let fs = H * 0.66; p.font = `700 ${fs}px "IBM Plex Sans Arabic", sans-serif`;
    const tw = p.measureText(text).width; if (tw > W * 0.92) { fs *= W * 0.92 / tw; p.font = `700 ${fs}px "IBM Plex Sans Arabic", sans-serif`; }
    p.fillText(text, W / 2, H * 0.54);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const n = 40, pos = [], uv = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, ang = side > 0 ? Math.PI - (Math.PI - span) / 2 - span * u : (Math.PI - span) / 2 + span * u;
      for (const [r, v] of [[r0, 0], [r1, 1]]) { pos.push(Math.cos(ang) * r, spring + Math.sin(ang) * r, z); uv.push(u, v); }
      if (i < n) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, glow(new THREE.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: 0.4, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 0.9));
    o.add(m);
  };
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
    // a full arch over the lane like every other gate (client, 4 Dec: no board across the top): two black legs and a
    // half-round black band 0.7 m deep, gold lines along both edges, the name in gold letters following the curve
    // the same Najdi gateway as the event's arches (event3d.js zoneArch), in the VIP black and gold: stepped plinths,
    // capitals, the black band framed by gold mouldings, the name in gold on the curve, gold crenellations, a star
    const T = 0.7, spring = 3.6, rIn = half - T / 2, rOut = half + T / 2, M = 0.1, stone = std('#2a2a2a', { roughness: 0.7 });
    for (const s of [-1, 1]) {
      const x = s * half;
      mesh(box(T + 0.34, 0.26, T + 0.34), stone, o, x);
      mesh(box(T + 0.18, 0.16, T + 0.18), stone, o, x, 0.26);
      mesh(box(T, spring - 0.24 - 0.42, T), black, o, x, 0.42);
      mesh(box(T + 0.06, 0.06, T + 0.06), gold, o, x, spring - 0.3);
      mesh(box(T + 0.18, 0.24, T + 0.18), black, o, x, spring - 0.24);
      mesh(box(T + 0.2, 0.03, T + 0.2), gold, o, x, spring - 0.03);
      for (const f of [-T / 2 - 0.008, T / 2 + 0.008]) for (const dx of [-1, 1]) mesh(box(0.035, spring - 1.2, 0.012), gold, o, x + dx * (T / 2 - 0.1), 0.7, f);
    }
    const ring = (r0, r1, d, mat) => {
      const sh = new THREE.Shape(); sh.absarc(0, 0, r1, 0, Math.PI, false); sh.absarc(0, 0, r0, Math.PI, 0, true); sh.closePath();
      mesh(new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 48 }).translate(0, spring, -d / 2), mat, o);
    };
    ring(rIn, rOut, T, black); ring(rOut, rOut + M, T + 0.08, gold); ring(rIn - M, rIn, T + 0.08, gold);
    for (const f of [-T / 2 - 0.012, T / 2 + 0.012]) {
      arcLabel(o, 'مدخل كبار الزوار · VIP', rIn + 0.1, rOut - 0.1, spring, f + Math.sign(f) * 0.004, Math.sign(f));
    }
    const Rt = rOut + M, step = new THREE.Shape([[-0.15, 0], [0.15, 0], [0.15, 0.08], [0.1, 0.08], [0.1, 0.16], [0.045, 0.16], [0.045, 0.24], [-0.045, 0.24], [-0.045, 0.16], [-0.1, 0.16], [-0.1, 0.08], [-0.15, 0.08]].map(([a, b]) => new THREE.Vector2(a, b)));
    const crenel = new THREE.ExtrudeGeometry(step, { depth: 0.1, bevelEnabled: false }).translate(0, -0.01, -0.05), nC = Math.round(Math.PI * Rt / 0.6);
    for (let i = 0; i <= nC; i++) { const th = Math.PI * i / nC; if (Math.abs(th - Math.PI / 2) < 0.16) continue; mesh(crenel.clone().rotateZ(th - Math.PI / 2), gold, o, Math.cos(th) * Rt, spring + Math.sin(th) * Rt); }
    const SR = 0.45, yS = spring + Rt + SR * 0.95, star = new THREE.Shape();
    for (let i = 0; i < 16; i++) { const r = i % 2 ? SR * 0.72 : SR, a = Math.PI / 2 + i * Math.PI / 8; i ? star.lineTo(Math.cos(a) * r, Math.sin(a) * r) : star.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    mesh(new THREE.ExtrudeGeometry(star, { depth: 0.1, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 }).translate(0, yS, -0.05), gold, o);
    mesh(new THREE.CylinderGeometry(SR * 0.42, SR * 0.42, 0.16, 32).rotateX(Math.PI / 2).translate(0, yS, 0), black, o);
    const nB = Math.round(Math.PI * (Rt - M / 2) / 0.32), bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 10, 8), glow(std('#fff1d2', { emissive: '#ffc870', roughness: 0.4 }), 3), 2 * (nB + 1)), q = new THREE.Object3D();
    let k = 0;
    for (const f of [-1, 1]) for (let i = 0; i <= nB; i++) { const th = Math.PI * i / nB; q.position.set(Math.cos(th) * (Rt - M / 2), spring + Math.sin(th) * (Rt - M / 2), f * (T / 2 + 0.08)); q.updateMatrix(); bulbs.setMatrixAt(k++, q.matrix); }
    o.add(bulbs);
    for (const s of [-1, 1]) {
      // leaning gold-edged shards beside each leg, as at the walking VIP entrance
      for (const [off, h] of [[0.98, 3.4], [1.58, 2.2]]) {
        const shape = new THREE.Shape([new THREE.Vector2(-0.34, 0), new THREE.Vector2(0.34, 0), new THREE.Vector2(s * 0.42, h)]);
        const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false }).translate(0, 0, -0.07);
        mesh(geo, black, o, s * (half + off));
        mesh(new THREE.BoxGeometry(0.05, Math.hypot(h, 0.42 + 0.34), 0.17).rotateZ(-Math.atan2(s * 0.76, h)).translate(s * 0.04, h / 2, 0), gold, o, s * (half + off));
      }
    }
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
