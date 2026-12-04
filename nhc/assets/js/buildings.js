// Villas around the park, modelled on the site photos (images_of_the_place/1.png, 3.png and the night photos):
// modern Najdi townhouses, two storeys plus a roof annex, sand / off-white render with ochre or taupe accent volumes,
// a cantilevered upper block over the entrance, dark-framed glazing, vertical slot windows, perforated screens,
// parapets with copings, roof equipment, and boundary walls with dark gates along each drawn plot.
// Each villa sits on its footprint from the PDF; the front faces the park. Everything merges into a few meshes.
export function buildVillas(THREE, ctx) {
  const { park, rnd, mergeGeometries, glow, orientedRect, lowY, aniso, coarse } = ctx;
  const group = new THREE.Group();
  const V3 = THREE.Vector3;

  /* ---------- textures ---------- */
  const canvasTex = (w, h, draw, srgb = true) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; return t;
  };
  // render (stucco): neutral light grey with fine grain and faint trowel marks, tinted per wall by vertex colour
  const stucco = canvasTex(256, 256, (x, w, h) => {
    x.fillStyle = '#e6e6e6'; x.fillRect(0, 0, w, h);
    const img = x.getImageData(0, 0, w, h), d = img.data;
    for (let i = 0; i < d.length; i += 4) { const k = 228 + (rnd() - 0.5) * 26; d[i] = d[i + 1] = d[i + 2] = k; }
    x.putImageData(img, 0, 0);
    for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '150,150,150'},0.06)`; x.beginPath(); x.ellipse(rnd() * w, rnd() * h, 10 + rnd() * 30, 4 + rnd() * 10, rnd() * 3, 0, 7); x.fill(); }
  });
  // perforated screen (mashrabiya): triangle lattice, alpha
  const screen = canvasTex(256, 256, (x, w, h) => {
    x.clearRect(0, 0, w, h); x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h);
    x.globalCompositeOperation = 'destination-out';
    const n = 8, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const cx = (i + 0.5) * s, cy = (j + 0.5) * s, r = s * 0.3;
      x.beginPath(); x.moveTo(cx, cy - r); x.lineTo(cx + r, cy + r * 0.8); x.lineTo(cx - r, cy + r * 0.8); x.closePath(); x.fill();
      x.beginPath(); x.moveTo(cx + s / 2, cy + s / 2 + r * 0.9); x.lineTo(cx + s / 2 + r * 0.7, cy + s / 2 - r * 0.5); x.lineTo(cx + s / 2 - r * 0.7, cy + s / 2 - r * 0.5); x.closePath(); x.fill();
    }
  });
  // garage door: horizontal ribs
  const ribs = canvasTex(64, 64, (x, w, h) => {
    x.fillStyle = '#5a5d60'; x.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 8) { x.fillStyle = '#44474a'; x.fillRect(0, y, w, 2); x.fillStyle = '#6b6e72'; x.fillRect(0, y + 2, w, 1); }
  });

  /* ---------- materials ---------- */
  const M = {
    wall: new THREE.MeshStandardMaterial({ map: stucco, vertexColors: true, roughness: 0.92 }),
    glass: new THREE.MeshStandardMaterial({ color: '#4b5a63', roughness: 0.08, metalness: 0.85, envMapIntensity: 1.0 }),
    glassLit: glow(new THREE.MeshStandardMaterial({ color: '#4b5a63', roughness: 0.08, metalness: 0.85, emissive: '#ffcf96' }), 0.9),
    frame: new THREE.MeshStandardMaterial({ color: '#2e3134', roughness: 0.45, metalness: 0.5 }),
    wood: new THREE.MeshStandardMaterial({ color: '#6b4a2e', roughness: 0.6 }),
    garage: new THREE.MeshStandardMaterial({ map: ribs, roughness: 0.5, metalness: 0.4 }),
    screen: new THREE.MeshStandardMaterial({ map: screen, color: '#5a4636', alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.6, metalness: 0.3 }),
    rail: new THREE.MeshStandardMaterial({ color: '#9fb3bd', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.35, depthWrite: false }),
    lamp: glow(new THREE.MeshStandardMaterial({ color: '#f2eadc', emissive: '#ffd9a0' }), 3),
    equip: new THREE.MeshStandardMaterial({ color: '#c9c9c4', roughness: 0.6, metalness: 0.3 }),
  };

  // desktop: the painted grain gives way to a photographed render (CC0, assets/tex/LICENSE.txt), made neutral grey at the
  // canvas's brightness so the per-wall vertex tint still sets the colour, plus its relief as a normal map
  if (!coarse) {
    const L = new THREE.TextureLoader();
    L.load('assets/tex/stucco_col.jpg?v=1', (t) => {
      const im = t.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
      const x = c.getContext('2d'); x.drawImage(im, 0, 0);
      const img = x.getImageData(0, 0, c.width, c.height), d = img.data; let sum = 0;
      for (let k = 0; k < d.length; k += 4) sum += d[k] * 0.3 + d[k + 1] * 0.59 + d[k + 2] * 0.11;
      const mean = sum / (d.length / 4), gain = 228 / mean;
      for (let k = 0; k < d.length; k += 4) { const l = d[k] * 0.3 + d[k + 1] * 0.59 + d[k + 2] * 0.11, v = Math.min(255, 228 + (l - mean) * gain * 1.4); d[k] = d[k + 1] = d[k + 2] = v; }
      x.putImageData(img, 0, 0);
      const ct = new THREE.CanvasTexture(c); ct.colorSpace = THREE.SRGBColorSpace; ct.wrapS = ct.wrapT = THREE.RepeatWrapping; ct.anisotropy = aniso;
      M.wall.map = ct; M.wall.needsUpdate = true;
    });
    L.load('assets/tex/stucco_nor.jpg?v=1', (t) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso;
      M.wall.normalMap = t; M.wall.normalScale.set(0.8, 0.8); M.wall.needsUpdate = true;
    });
  }  const parts = Object.fromEntries(Object.keys(M).map((k) => [k, []]));

  // a box in local villa space; uv in metres (stucco repeats every 2.5 m), vertex colour = wall tint
  const tint = new THREE.Color();
  function box(kind, x0, y0, z0, x1, y1, z1, color = null, m = null) {
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
      const u = ax > 0.5 ? p.getZ(i) : p.getX(i), v = ay > 0.5 ? p.getZ(i) : p.getY(i);
      uv.setXY(i, u / 2.5, v / 2.5);
    }
    if (kind === 'wall') {
      tint.set(color || '#ffffff');
      const c = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) { const k = n.getY(i) < -0.5 ? 0.8 : 1; c[i * 3] = tint.r * k; c[i * 3 + 1] = tint.g * k; c[i * 3 + 2] = tint.b * k; }
      g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    }
    if (m) g.applyMatrix4(m);
    parts[kind].push(g);
  }
  // a window on a facade: dark frame, glass slightly proud, sill
  function windowOn(face, cx, cy, w, h, lit, m) {
    const [ax, az, fx, fz] = face;   // facade plane point (ax, az), outward normal (fx, fz) — axis-aligned in local space
    const t = 0.06;
    // a slab from the facade outwards: depth d along the normal
    const make = (kind, du, dv, d) => {
      if (fx) box(kind, ax + Math.min(0, fx * d), cy - dv, cx - du, ax + Math.max(0, fx * d), cy + dv, cx + du, null, m);
      else box(kind, cx - du, cy - dv, az + Math.min(0, fz * d), cx + du, cy + dv, az + Math.max(0, fz * d), null, m);
    };
    make('frame', w / 2 + 0.06, h / 2 + 0.06, t);
    make(lit ? 'glassLit' : 'glass', w / 2, h / 2, t + 0.015);
    // sill
    if (fx) box('frame', ax + Math.min(0, fx * 0.12), cy - h / 2 - 0.1, cx - w / 2 - 0.08, ax + Math.max(0, fx * 0.12), cy - h / 2 - 0.04, cx + w / 2 + 0.08, null, m);
    else box('frame', cx - w / 2 - 0.08, cy - h / 2 - 0.1, az + Math.min(0, fz * 0.12), cx + w / 2 + 0.08, cy - h / 2 - 0.04, az + Math.max(0, fz * 0.12), null, m);
  }

  const PALETTE = [
    { base: '#e2d6c2', accent: '#c99a48' },   // sand render, ochre block (image 1)
    { base: '#e8e2d6', accent: '#a99479' },   // off-white, taupe block (night photos)
    { base: '#d9c7a8', accent: '#e9e3d8' },   // warm sand, white block
    { base: '#e4dccd', accent: '#7d6f62' },   // light, dark bronze block
  ];
  const toPark = (x, z) => new V3(10 - x, 0, -20 - z).normalize();
  const villas = park.villas || [];
  villas.forEach((poly, vi) => {
    const r = orientedRect(poly);
    const cx = r.x, cz = r.z, U = new V3(Math.cos(r.a), 0, Math.sin(r.a)), Vv = new V3(-Math.sin(r.a), 0, Math.cos(r.a));
    // front = the side facing the park
    const sides = [[U, r.l], [U.clone().negate(), r.l], [Vv, r.w], [Vv.clone().negate(), r.w]];
    const tp = toPark(cx, cz);
    const [F, W] = sides.reduce((b, s) => (s[0].dot(tp) > b[0].dot(tp) ? s : b));
    const D = F === sides[0][0] || F === sides[1][0] ? r.w : r.l;
    const S = new V3(F.z, 0, -F.x);   // local x
    const m = new THREE.Matrix4().makeBasis(S, new V3(0, 1, 0), F).setPosition(cx, lowY - 0.05, cz);
    const pal = PALETTE[Math.floor(rnd() * PALETTE.length)], flip = rnd() < 0.5 ? 1 : -1;
    const hw = W / 2, hd = D / 2, G = 3.7, F1 = 3.5, Y1 = G, Y2 = G + F1, base = pal.base, acc = pal.accent;
    const lit = () => rnd() < 0.55;
    // plinth band (dark stone) and ground floor
    box('wall', -hw - 0.05, 0, -hd - 0.05, hw + 0.05, 0.45, hd + 0.05, '#9b8d7b', m);
    box('wall', -hw, 0.45, -hd, hw, Y1, hd, base, m);
    // first floor: main volume set back 2.2 m from the front, an accent block cantilevered over the entrance
    const backD = hd - 2.2, aw = W * 0.5;
    box('wall', -hw, Y1, -hd, hw, Y2, backD, base, m);
    const ax0 = flip > 0 ? hw - aw : -hw, ax1 = ax0 + aw;
    box('wall', ax0, Y1 - 0.25, backD, ax1, Y2 + 0.15, hd + 0.9, acc, m);
    // floor slab edge band between floors
    box('wall', -hw - 0.04, Y1 - 0.18, -hd - 0.04, hw + 0.04, Y1, hd + 0.04, '#cdbfa8', m);
    // parapets with copings: roof of the first floor and the ground-floor terrace in front of it
    const parapet = (x0, z0, x1, z1, y, h, col) => {
      const t = 0.2;
      box('wall', x0, y, z0, x1, y + h, z0 + t, col, m); box('wall', x0, y, z1 - t, x1, y + h, z1, col, m);
      box('wall', x0, y, z0, x0 + t, y + h, z1, col, m); box('wall', x1 - t, y, z0, x1, y + h, z1, col, m);
      box('wall', x0 - 0.04, y + h, z0 - 0.04, x1 + 0.04, y + h + 0.07, z0 + t + 0.04, '#efe9de', m); box('wall', x0 - 0.04, y + h, z1 - t - 0.04, x1 + 0.04, y + h + 0.07, z1 + 0.04, '#efe9de', m);
      box('wall', x0 - 0.04, y + h, z0, x0 + t + 0.04, y + h + 0.07, z1, '#efe9de', m); box('wall', x1 - t - 0.04, y + h, z0, x1 + 0.04, y + h + 0.07, z1, '#efe9de', m);
    };
    parapet(-hw, -hd, hw, backD, Y2, 1.0, base);
    // terrace in front of the first floor (beside the accent block): glass balustrade
    const tx0 = flip > 0 ? -hw : ax1, tx1 = flip > 0 ? ax0 : hw;
    if (tx1 - tx0 > 1) {
      box('rail', tx0 + 0.1, Y1, hd - 0.12, tx1 - 0.1, Y1 + 1.05, hd - 0.06, null, m);
      box('frame', tx0 + 0.1, Y1 + 1.05, hd - 0.14, tx1 - 0.1, Y1 + 1.1, hd - 0.04, null, m);
      // big sliding window of the first-floor living room onto the terrace
      windowOn([0, backD, 0, 1], (tx0 + tx1) / 2, Y1 + 1.35, Math.min(tx1 - tx0 - 0.8, 3.6), 2.5, lit(), m);
      // pergola over the terrace
      for (let k = 0; k <= 6; k++) { const z = backD + (k / 6) * (hd - backD - 0.2); box('frame', tx0 + 0.15, Y2 - 0.12, z - 0.04, tx1 - 0.15, Y2 - 0.02, z + 0.04, null, m); }
    }
    // roof annex (stair / laundry) at the back with its own parapet, and roof equipment
    const rx0 = flip > 0 ? -hw + 0.6 : hw - 0.6 - W * 0.45, rz0 = -hd + 0.6;
    box('wall', rx0, Y2, rz0, rx0 + W * 0.45, Y2 + 3.0, rz0 + D * 0.3, base, m);
    box('wall', rx0 - 0.05, Y2 + 3.0, rz0 - 0.05, rx0 + W * 0.45 + 0.05, Y2 + 3.12, rz0 + D * 0.3 + 0.05, '#efe9de', m);
    windowOn([0, rz0 + D * 0.3, 0, 1], rx0 + W * 0.225, Y2 + 1.6, 1.0, 1.2, lit(), m);
    for (let k = 0; k < 2; k++) { const ex = (flip > 0 ? hw - 1.6 : -hw + 0.6) , ez = -hd + 1 + k * 1.4; box('equip', ex, Y2, ez, ex + 1.0, Y2 + 0.8, ez + 0.9, null, m); }
    box('equip', -0.6, Y2, backD - 2.2, 0.6, Y2 + 1.3, backD - 1.0, null, m);   // water tank
    // ---- front (z = +hd): entrance under the accent block, garage door on the other side, accent windows / screen
    const ex = (ax0 + ax1) / 2;
    box('wood', ex - 0.65, 0.45, hd, ex + 0.65, 2.85, hd + 0.06, null, m);
    box('frame', ex - 0.8, 2.85, hd, ex + 0.8, 3.0, hd + 0.08, null, m);
    [-1, 1].forEach((sd) => box('lamp', ex + sd * 1.05 - 0.06, 2.0, hd, ex + sd * 1.05 + 0.06, 2.5, hd + 0.1, null, m));
    const gx = flip > 0 ? -hw + 0.5 : hw - 3.5;
    box('garage', gx, 0.45, hd, gx + 3.0, 2.95, hd + 0.05, null, m);
    // a window between the garage and the entrance block, if there is room
    const free0 = flip > 0 ? gx + 3.0 : ax1, free1 = flip > 0 ? ax0 : gx, fw = Math.min(1.8, free1 - free0 - 0.6);
    if (fw > 0.6) windowOn([0, hd, 0, 1], (free0 + free1) / 2, 1.9, fw, 2.0, lit(), m);
    // accent block front: perforated screen over a tall window, or two slot windows
    if (rnd() < 0.5) {
      windowOn([0, hd + 0.9, 0, 1], ex, Y1 + 1.6, aw - 1.0, 2.4, lit(), m);
      box('screen', ax0 + 0.35, Y1 + 0.2, hd + 1.05, ax1 - 0.35, Y2 - 0.2, hd + 1.08, null, m);
    } else {
      [-1, 1].forEach((sd) => windowOn([0, hd + 0.9, 0, 1], ex + sd * aw * 0.22, Y1 + 1.5, 0.7, 2.5, lit(), m));
    }
    // ---- sides and back: slot windows on both floors
    [-1, 1].forEach((sd) => {
      const n = Math.max(1, Math.floor(D / 5));
      for (let k = 0; k < n; k++) {
        const z = -hd + (k + 0.5) * ((backD + hd) / n);
        windowOn([sd * hw, 0, sd, 0], z, 2.1, 0.6, 1.9, lit(), m);
        windowOn([sd * hw, 0, sd, 0], z, Y1 + 1.6, 0.6, 1.9, lit(), m);
      }
    });
    [-1, 1].forEach((sd) => {
      windowOn([0, -hd, 0, -1], sd * W * 0.25, 2.0, 1.6, 1.8, lit(), m);
      windowOn([0, -hd, 0, -1], sd * W * 0.25, Y1 + 1.6, 1.2, 1.8, lit(), m);
    });
  });

  // ---- boundary walls along each plot (2.2 m at sides and back, 1.6 m in front with a dark sliding gate)
  (park.plots || []).forEach((plot) => {
    const n = plot.length;
    const pc = plot.reduce((a, [x, z]) => [a[0] + x / n, a[1] + z / n], [0, 0]);
    const tp = toPark(pc[0], pc[1]);
    for (let i = 0; i < n; i++) {
      const [x0, z0] = plot[i], [x1, z1] = plot[(i + 1) % n], L = Math.hypot(x1 - x0, z1 - z0);
      if (L < 0.5) continue;
      const dir = new V3((x1 - x0) / L, 0, (z1 - z0) / L), mid = new V3((x0 + x1) / 2, 0, (z0 + z1) / 2);
      let out = new V3(dir.z, 0, -dir.x); if (out.dot(new V3(mid.x - pc[0], 0, mid.z - pc[1])) < 0) out.negate();
      const front = out.dot(tp) > 0.7, h = front ? 1.6 : 2.2;
      const S = dir;
      const m = new THREE.Matrix4().makeBasis(S, new V3(0, 1, 0), new V3().crossVectors(S, new V3(0, 1, 0))).setPosition(mid.x, lowY - 0.05, mid.z);
      if (front && L > 8) {
        const gw = 4.2, g0 = -L / 2 + 1.2;   // gate near one end
        box('wall', -L / 2, 0, -0.1, g0, h, 0.1, '#ddd2bf', m);
        box('wall', g0 + gw, 0, -0.1, L / 2, h, 0.1, '#ddd2bf', m);
        box('garage', g0, 0.05, -0.04, g0 + gw, h - 0.05, 0.04, null, m);
        box('wall', -L / 2, h, -0.13, g0, h + 0.07, 0.13, '#efe9de', m); box('wall', g0 + gw, h, -0.13, L / 2, h + 0.07, 0.13, '#efe9de', m);
      } else {
        box('wall', -L / 2, 0, -0.1, L / 2, h, 0.1, '#ddd2bf', m);
        box('wall', -L / 2, h, -0.13, L / 2, h + 0.07, 0.13, '#efe9de', m);
      }
    }
  });

  const meshes = [];
  for (const [k, list] of Object.entries(parts)) {
    if (!list.length) continue;
    const geo = mergeGeometries(list.map((g) => (k === 'wall' ? g : (g.deleteAttribute('color'), g))));
    const mesh = new THREE.Mesh(geo, M[k]);
    mesh.castShadow = k !== 'rail' && k !== 'lamp'; mesh.receiveShadow = true;
    group.add(mesh); meshes.push(mesh);
  }
  return { group, reflective: [M.glass, M.glassLit, M.frame, M.garage] };
}
