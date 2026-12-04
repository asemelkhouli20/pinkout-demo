// «السوق والرعاة» sponsor booth (روح الفرسان), modelled on the client's reference render: charcoal flat roof with a
// wood soffit, downlights and warm LED edges, a light-wood back wall carrying the NHC logo, living green walls on both
// sides, a lit wooden counter with products and plants, and a clothing rack on every third booth.
// Footprint stays the deck's 2 x 2 x 2.5 m. All booths are merged per material (one draw call each).
export async function makeBoothKit(api, g, title = 'روح الفرسان') {   // the same booth in both events, with that event's name
  const { THREE, kit } = api;
  const { std, glow, mergeGeometries } = kit;
  const logo = new Image();
  logo.src = new URL('../Logo/NHC.png', import.meta.url).href;
  const hasLogo = await logo.decode().then(() => true, () => false);

  const canvasTex = (w, h, draw) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h, seeded(w * 31 + h));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  };
  // pale birch veneer: fine vertical grain
  const grain = (x, w, h, r, base = '#d6b183') => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let i = 0; i < w * 1.4; i++) {
      x.fillStyle = r() < 0.5 ? `rgba(120,80,40,${0.03 + r() * 0.1})` : `rgba(255,235,200,${0.03 + r() * 0.1})`;
      x.fillRect(r() * w, 0, 0.6 + r() * 2.4, h);
    }
  };
  const wood = canvasTex(256, 256, (x, w, h, r) => grain(x, w, h, r));
  const PW = 1.12, PH = 2.4;
  const panelTex = canvasTex(560, Math.round(560 * PH / PW), (x, w, h, r) => {
    grain(x, w, h, r, '#dcba8d');
    const wash = x.createRadialGradient(w / 2, h * 0.02, 10, w / 2, h * 0.12, w * 1.05);   // the downlight on the wall
    wash.addColorStop(0, 'rgba(255,244,214,.75)'); wash.addColorStop(1, 'rgba(255,244,214,0)');
    x.fillStyle = wash; x.fillRect(0, 0, w, h);
    if (hasLogo) { const lw = w * 0.82, lh = lw * logo.height / logo.width; x.drawImage(logo, (w - lw) / 2, h * 0.175 - lh / 2, lw, lh); }
    x.strokeStyle = '#2c5a41'; x.lineWidth = 4; x.lineCap = 'round';
    x.beginPath(); x.moveTo(w * 0.2, h * 0.293); x.bezierCurveTo(w * 0.4, h * 0.262, w * 0.58, h * 0.302, w * 0.8, h * 0.276); x.stroke();
    x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#12382a';
    x.font = '700 80px "IBM Plex Sans Arabic", sans-serif'; x.fillText(title, w / 2, h * 0.355, w * 0.88);
  });
  // a sprig of five leaflets, cut out with alphaTest
  const leafTex = canvasTex(128, 128, (x) => {
    [[-1.25, '#3f7d22'], [1.25, '#4a8a26'], [-0.62, '#5a9c2c'], [0.62, '#66a832'], [0, '#7bb83a']].forEach(([a, c]) => {
      x.save(); x.translate(64, 96); x.rotate(a);
      x.fillStyle = c; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(21, -40, 0, -90); x.quadraticCurveTo(-21, -40, 0, 0); x.fill();
      x.strokeStyle = 'rgba(210,240,150,.5)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -4); x.lineTo(0, -80); x.stroke();
      x.restore();
    });
  });
  const cardTex = canvasTex(256, 128, (x) => {
    [['#f2eee4', '#1d5c40'], ['#17573a', '#f2eee4'], ['#23211f', '#c9a46a'], ['#e9dcc4', '#6b4a2e']].forEach(([bg, fg], i) => {
      x.fillStyle = bg; x.fillRect(i * 64, 0, 64, 128); x.fillStyle = fg;
      x.beginPath(); x.arc(i * 64 + 32, 42, 18, 0, 7); x.fill();
      x.fillRect(i * 64 + 12, 76, 40, 7); x.fillRect(i * 64 + 18, 92, 28, 5);
    });
  });

  const lit = (m, k) => glow(m, k);   // emissive only at night
  const woodLit = (k) => lit(std('#ffffff', { map: wood, emissive: '#ffd29a', emissiveMap: wood, roughness: 0.75 }), k);
  const leaf = (k) => lit(std('#ffffff', { map: leafTex, emissive: '#d8e070', emissiveMap: leafTex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8 }), k);
  const MAT = {
    frame: std('#232426', { metalness: 0.45, roughness: 0.5 }),
    soffit: woodLit(0.55), counter: woodLit(0.22), back: std('#8a6a48', { roughness: 0.85 }),
    panel: lit(std('#ffffff', { map: panelTex, emissive: '#ffe4ba', emissiveMap: panelTex, roughness: 0.7 }), 0.5),
    led: lit(std('#ffd9a0', { emissive: '#ff9a2e' }), 1.7),
    lamp: lit(std('#fff8e8', { emissive: '#ffe6b8' }), 4),
    moss: std('#1d3312', { roughness: 1 }),
    leaf: leaf(0.26), foliage: leaf(0.16),
    pot: lit(std('#efece4', { emissive: '#8a6a44', roughness: 0.55 }), 0.4),
    cards: lit(std('#ffffff', { map: cardTex, emissive: '#ffffff', emissiveMap: cardTex }), 0.18),
    jar: std('#3a2f27', { metalness: 0.3, roughness: 0.35 }), box: std('#c9b190', { roughness: 0.7 }),
    thobe: lit(std('#f3f0e9', { emissive: '#8a7f6c', roughness: 0.95 }), 0.25),
    navy: std('#1c2638', { roughness: 0.95 }),
  };
  const bucket = Object.fromEntries(Object.keys(MAT).map((k) => [k, []]));
  const up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);

  // thobe on its hanger: shoulders, sleeves falling close to the body, long hem
  const thobeShape = new THREE.Shape([[-0.035, 0], [-0.15, -0.05], [-0.19, -0.62], [-0.13, -0.63], [-0.115, -0.25], [-0.16, -1.14], [0.16, -1.14], [0.115, -0.25], [0.13, -0.63], [0.19, -0.62], [0.15, -0.05], [0.035, 0], [0, -0.04]].map(([a, b]) => new THREE.Vector2(a, b)));

  function add(o, n, W, D, H) {
    const m = new THREE.Matrix4().compose(o.position, new THREE.Quaternion().setFromAxisAngle(up, o.rotation.y), one);
    const r = seeded(97 + n * 13);
    const put = (key, geo) => { const q = geo.index ? geo.toNonIndexed() : geo; q.applyMatrix4(m); bucket[key].push(q); };
    const box = (key, w, h, d, x, y, z) => put(key, new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z));
    const cyl = (key, r1, r2, h, x, y, z, seg = 14) => put(key, new THREE.CylinderGeometry(r1, r2, h, seg).translate(x, y + h / 2, z));
    const sprig = (key, x, y, z, s, rx, ry, rz) => put(key, new THREE.PlaneGeometry(s, s).rotateZ(rz).rotateX(rx).rotateY(ry).translate(x, y, z));
    const plant = (x, y, z, rad, tall, count) => {
      for (let i = 0; i < count; i++) {
        const a = r() * 6.283, k = Math.sqrt(r()), h = r();
        sprig('foliage', x + Math.cos(a) * rad * k, y + h * tall, z + Math.sin(a) * rad * k, rad * (1.0 + r() * 0.5), (r() - 0.5) * 1.1, r() * 6.283, Math.cos(a) * 0.7);
      }
    };

    const RW = W + 0.34, RD = D + 0.1, front = D / 2 - 0.1, wallZ = -0.5;
    // frame: slim posts and the flat roof
    [-1, 1].forEach((s) => {
      box('frame', 0.075, H, 0.075, s * (W / 2 - 0.04), 0, front);
      box('frame', 0.075, H, 0.075, s * (W / 2 - 0.04), 0, -D / 2 + 0.1);
      box('frame', 0.05, 0.05, D - 0.2, s * (W / 2 - 0.04), 0.02, 0);
      box('led', 0.028, H - 0.16, 0.028, s * (W / 2 - 0.09), 0.08, front + 0.02);
    });
    box('frame', RW, 0.15, RD, 0, H, 0);
    // soffit, its LED edge and the round downlights
    box('soffit', RW - 0.12, 0.025, RD - 0.12, 0, H - 0.027, 0);
    [-1, 1].forEach((s) => {
      box('led', RW - 0.1, 0.018, 0.022, 0, H - 0.036, s * (RD / 2 - 0.05));
      box('led', 0.022, 0.018, RD - 0.1, s * (RW / 2 - 0.05), H - 0.036, 0);
    });
    [[-0.55, 0.55], [0, 0.72], [0.55, 0.55], [0, 0.02]].forEach(([x, z]) => cyl('lamp', 0.05, 0.05, 0.008, x, H - 0.036, z, 16));

    // back wall: the branded wood panel between two living walls
    box('back', PW, H - 0.03, 0.07, 0, 0, wallZ - 0.037);
    put('panel', new THREE.PlaneGeometry(PW, PH).translate(0, PH / 2 + 0.03, wallZ + 0.014));
    const gw = (W - PW) / 2 - 0.075;
    [-1, 1].forEach((s) => {
      const cx = s * (PW / 2 + gw / 2);
      box('moss', gw, H - 0.03, 0.08, cx, 0, wallZ - 0.04);
      for (let i = 0; i < 150; i++) {
        const key = 'leaf';
        sprig(key, cx + (r() - 0.5) * (gw - 0.06), 0.08 + r() * (H - 0.24), wallZ + 0.01 + r() * 0.085, 0.13 + r() * 0.08, (r() - 0.5) * 0.9, (r() - 0.5) * 0.9, Math.PI + (r() - 0.5) * 2.2);
      }
    });

    // counter with a recessed, lit toe kick
    const rack = n % 3 === 0;
    const cw = rack ? 1.08 : 1.34, cx = rack ? 0.27 : 0, cz = 0.4, cd = 0.52;
    box('frame', cw - 0.14, 0.08, cd - 0.14, cx, 0, cz);
    box('led', cw - 0.06, 0.022, cd - 0.06, cx, 0.072, cz);
    box('counter', cw, 0.84, cd, cx, 0.094, cz);
    box('counter', cw + 0.07, 0.045, cd + 0.07, cx, 0.934, cz);
    const top = 0.979;
    // products: display cards, jars and small boxes; a plant at one end
    const card = (x, z, w, h, i) => {
      const q = new THREE.PlaneGeometry(w, h);
      const uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setX(k, (uv.getX(k) + i) / 4);
      put('cards', q.rotateX(-0.12).translate(x, top + h / 2, z));
      box('frame', w * 0.5, 0.012, 0.06, x, top, z - 0.015);
    };
    const left = cx - cw / 2;
    card(left + 0.13, cz - 0.06, 0.15, 0.21, n % 4);
    card(left + 0.33, cz - 0.1, 0.13, 0.25, (n + 1) % 4);
    card(left + cw * 0.74, cz - 0.1, 0.15, 0.2, (n + 2) % 4);
    for (let i = 0; i < 6; i++) {
      const x = left + 0.36 + i * (cw * 0.34 / 6), z = cz + 0.07 + (i % 2) * 0.07, h = 0.07 + r() * 0.09;
      if (r() < 0.6) { cyl('jar', 0.025, 0.03, h, x, top, z, 10); cyl('box', 0.014, 0.014, 0.025, x, top + h, z, 8); } else box('box', 0.06, h * 0.8, 0.05, x, top, z);
    }
    const px = cx + cw / 2 - 0.13;
    cyl('pot', 0.07, 0.052, 0.13, px, top, cz);
    plant(px, top + 0.15, cz, 0.14, 0.2, 22);
    // tall white planter on the floor beside the counter
    const fx = W / 2 - 0.2, fz = D / 2 - 0.28;
    cyl('pot', 0.13, 0.1, 0.4, fx, 0, fz, 18);
    plant(fx, 0.46, fz, 0.16, 0.36, 30);

    if (rack) {
      const x0 = -0.84, x1 = -0.3, z = 0.5, rh = 1.62;
      [x0, x1].forEach((x) => { box('frame', 0.025, rh, 0.025, x, 0, z); box('frame', 0.03, 0.02, 0.4, x, 0, z); });
      box('frame', x1 - x0, 0.022, 0.022, (x0 + x1) / 2, rh, z);
      for (let i = 0; i < 5; i++) {
        const x = x0 + 0.13 + i * 0.075;
        put(i === 3 ? 'navy' : 'thobe', new THREE.ExtrudeGeometry(thobeShape, { depth: 0.025, bevelEnabled: false }).rotateY(0.42).translate(x, rh - 0.07, z + (i - 2) * 0.012));
        box('frame', 0.008, 0.08, 0.008, x, rh - 0.07, z);
      }
    }
  }

  function finish() {
    for (const [key, list] of Object.entries(bucket)) {
      if (!list.length) continue;
      const mesh = new THREE.Mesh(mergeGeometries(list), MAT[key]);
      mesh.name = `booth-${key}`;
      mesh.castShadow = !['panel', 'led', 'lamp', 'cards'].includes(key);
      mesh.receiveShadow = !['led', 'lamp'].includes(key);
      g.add(mesh);
      list.splice(0).forEach((q) => q.dispose());
    }
  }
  return { add, finish };
}

function seeded(seed) { let a = seed | 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
