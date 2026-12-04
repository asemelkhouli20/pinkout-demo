// The Roman theatre as built. The structure is read from the client's photo taken from the sales center (2026-11-28,
// older than the planting), the finish from the site photos taken since (images_of_the_place 5.png and IMG_7322–7336)
// and the satellite: rings of low golden sandstone seat walls with wide cream stone seats, a band of grass on every
// step, the same stone for the outer wall and where it turns in at the openings, a clipped hedge along the outer foot
// and slim lamp posts by the walk outside.
//   amphi: { cx, cz, rings: [{ r0, r1, h, arcs: [[a0, a1]] }] } from scene.js (the drawn tier rings)

const CAP = 0.06;   // the seat stone stands this much above its step

export function buildTheatre({ THREE, g, pools: night, poolTex, lightMap, amphi, lowY, std, glow, mergeGeometries, rnd, yAt, aniso = 4 }) {
  const { cx, cz, rings } = amphi;
  const at = (r, a, y) => [cx + Math.cos(a) * r, y, cz + Math.sin(a) * r];
  const mesh = (positions, uvs, index) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(index); geo.computeVertexNormals(); return geo;
  };
  const stitch = (n) => { const out = []; for (let k = 0; k < n; k++) { const a = k * 2; out.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } return out; };
  // a curved upright face; inward = it looks at the arena
  const upright = (r, a0, a1, y0, y1, inward) => {
    const n = Math.max(3, Math.ceil((a1 - a0) / 0.03)), p = [], uv = [];
    for (let k = 0; k <= n; k++) {
      const a = a0 + (a1 - a0) * (inward ? k : n - k) / n;
      p.push(...at(r, a, y1), ...at(r, a, y0)); uv.push(r * a / 2.0, y1 / 1.2, r * a / 2.0, y0 / 1.2);
    }
    return mesh(p, uv, stitch(n));
  };
  // a flat band of the ring, seen from above
  const level = (r0, r1, a0, a1, y) => {
    const n = Math.max(3, Math.ceil((a1 - a0) / 0.03)), p = [], uv = [];
    for (let k = 0; k <= n; k++) {
      const a = a0 + (a1 - a0) * k / n, i = at(r0, a, y), o = at(r1, a, y);
      p.push(...o, ...i); uv.push(o[0] / 2.0, o[2] / 2.0, i[0] / 2.0, i[2] / 2.0);
    }
    return mesh(p, uv, stitch(n));
  };
  // the end of a step, where the ring stops at an opening
  const end = (a, r0, r1, y0, y1, first) => {
    const A = first ? r0 : r1, B = first ? r1 : r0;
    return mesh([...at(A, a, y1), ...at(A, a, y0), ...at(B, a, y1), ...at(B, a, y0)], [A / 2, y1 / 1.2, A / 2, y0 / 1.2, B / 2, y1 / 1.2, B / 2, y0 / 1.2], [0, 1, 2, 2, 1, 3]);
  };
  const covers = (ring, a) => ring.arcs.some(([a0, a1]) => [a, a + 2 * Math.PI, a - 2 * Math.PI].some((v) => v >= a0 - 1e-4 && v <= a1 + 1e-4));
  const outermost = (a) => { let top = -1; rings.forEach((ring, k) => { if (covers(ring, a)) top = k; }); return top; };

  const stone = [], seat = [], grass = [], leds = [], hedge = [];
  rings.forEach((ring, k) => {
    const { r0, r1, h } = ring;
    for (const [a0, a1] of ring.arcs) {
      stone.push(upright(r0, a0, a1, lowY, h, true), upright(r1 - 0.012, a0, a1, lowY, h, false));
      grass.push(level(r0 + 0.44, r1, a0, a1, h + 0.012));
      seat.push(level(r0 - 0.05, r0 + 0.46, a0, a1, h + CAP), upright(r0 - 0.05, a0, a1, h - 0.03, h + CAP, true), upright(r0 + 0.46, a0, a1, h, h + CAP, false));
      leds.push(upright(r0 - 0.012, a0, a1, h - 0.085, h - 0.05, true));
      if (a1 - a0 < Math.PI * 2 - 0.05) for (const [a, first] of [[a0, true], [a1, false]]) {
        // the wall turns in at the opening, with the same coping
        stone.push(end(a, r0, r1, lowY, h, first));
        const w = 0.34 / ((r0 + r1) / 2), from = first ? a : a - w;
        seat.push(level(r0 - 0.06, r1 + 0.03, from, from + w, h + CAP + 0.006), end(a, r0 - 0.06, r1 + 0.03, h - 0.04, h + CAP + 0.006, first));
      }
      // where nothing stands outside this step it is the theatre's outer wall: its coping, and the hedge at its foot
      const n = Math.max(2, Math.ceil((a1 - a0) / 0.02));
      let from = null;
      for (let s = 0; s <= n + 1; s++) {
        const a = a0 + (a1 - a0) * Math.min(s, n) / n, open = s <= n && outermost(a) === k;
        if (open && from === null) from = a;
        if (!open && from !== null) {
          if (a - from > 0.06) {
            seat.push(level(r1 - 0.36, r1 + 0.09, from, a, h + CAP + 0.02), upright(r1 + 0.09, from, a, h - 0.06, h + CAP + 0.02, false), upright(r1 - 0.36, from, a, h, h + CAP + 0.02, true));
            if (h > 0.8) for (let q = from + 0.5 / r1; q < a - 0.5 / r1; q += 0.24 / r1) for (let row = 0; row < 2; row++) hedge.push([r1 + 0.34 + row * 0.2 + (rnd() - 0.5) * 0.08, q + (rnd() - 0.5) * 0.008, 0.2 + rnd() * 0.07]);
          }
          from = null;
        }
      }
    }
  });

  /* ---------- golden sandstone in low courses ---------- */
  const canvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; };
  const stoneMap = canvas(512, 308, (x, w, h) => {
    x.fillStyle = '#b89a6c'; x.fillRect(0, 0, w, h);
    const tones = ['#d2b27c', '#ccac77', '#d6b883', '#c8a772'];
    for (let row = 0; row < 8; row++) {
      let u = -rnd() * 90;
      while (u < w) {
        const len = 90 + rnd() * 90, y = row * h / 8, tone = tones[Math.floor(rnd() * tones.length)];
        for (const dx of [0, w, -w]) { x.fillStyle = tone; x.fillRect(u + dx + 1, y + 1, len - 1.5, h / 8 - 1.5); }
        for (let k = 0; k < 22; k++) { x.fillStyle = rnd() < 0.5 ? 'rgba(255,240,210,0.2)' : 'rgba(110,82,44,0.16)'; x.fillRect(u + 3 + rnd() * (len - 8), y + 3 + rnd() * (h / 8 - 8), 1 + rnd() * 4, 1 + rnd() * 2); }
        u += len;
      }
    }
  });
  const grassMap = canvas(256, 256, (x, w) => {
    x.fillStyle = '#4c7a2a'; x.fillRect(0, 0, w, w);
    const tones = ['#5c8c33', '#416b24', '#69963c', '#38601f', '#7d9a44'];
    for (let k = 0; k < 9000; k++) { x.fillStyle = tones[Math.floor(rnd() * tones.length)]; x.fillRect(rnd() * w, rnd() * w, 1.5, 1 + rnd() * 3); }
  });
  const add = (list, material, cast = true) => { if (!list.length) return; const m = new THREE.Mesh(mergeGeometries(list), material); m.castShadow = cast; m.receiveShadow = true; g.add(m); return m; };
  add(stone, glow(std('#ffffff', { map: stoneMap, emissiveMap: stoneMap, emissive: '#6a5232', roughness: 0.95, side: THREE.DoubleSide }), 0.3));
  add(seat, glow(std('#e8d9b6', { roughness: 0.85, side: THREE.DoubleSide, emissive: '#8f7448' }), 0.42));
  add(grass, std('#ffffff', { map: grassMap, roughness: 1, side: THREE.DoubleSide }), false);
  add(leds, glow(std('#d9cdb6', { emissive: '#ffc880', side: THREE.DoubleSide }), 0.9), false);

  const dummy = new THREE.Object3D(), tint = new THREE.Color();
  const leaves = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), std('#ffffff', { roughness: 1, flatShading: true }), hedge.length);
  hedge.forEach(([r, a, size], i) => {
    const [x, , z] = at(r, a, 0);
    dummy.position.set(x, yAt(x, z) + size * 0.82, z); dummy.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); dummy.scale.set(size, size * (1.05 + rnd() * 0.2), size); dummy.updateMatrix();
    leaves.setMatrixAt(i, dummy.matrix); leaves.setColorAt(i, tint.set(['#3f6a2a', '#4b7a31', '#386026', '#568537'][Math.floor(rnd() * 4)]));
  });
  leaves.castShadow = true; leaves.receiveShadow = true; g.add(leaves);

  /* ---------- slim lamp posts by the walk outside the wall; their heads light at night ---------- */
  const posts = [];
  for (let deg = -170; deg < 180; deg += 45) {
    const a = deg * Math.PI / 180, k = outermost(a);
    if (k < 1 || outermost(a - 0.05) !== k || outermost(a + 0.05) !== k) continue;
    const [x, , z] = at(rings[k].r1 + 0.85, a, 0);
    posts.push([x, z, a]);
  }
  const pole = mergeGeometries([new THREE.CylinderGeometry(0.06, 0.085, 5.2, 8).translate(0, 2.6, 0), new THREE.CylinderGeometry(0.12, 0.14, 0.3, 10).translate(0, 0.15, 0), new THREE.BoxGeometry(0.62, 0.08, 0.2).translate(-0.26, 5.2, 0)]);
  const head = new THREE.BoxGeometry(0.34, 0.035, 0.17).translate(-0.38, 5.14, 0);
  const poles = new THREE.InstancedMesh(pole, std('#3a3f44', { metalness: 0.5, roughness: 0.5 }), posts.length), heads = new THREE.InstancedMesh(head, glow(std('#e8e4da', { emissive: '#fff0d4' }), 3.5), posts.length);
  posts.forEach(([x, z, a], i) => { dummy.position.set(x, yAt(x, z), z); dummy.rotation.set(0, -a, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix(); poles.setMatrixAt(i, dummy.matrix); heads.setMatrixAt(i, dummy.matrix); });
  poles.castShadow = true; g.add(poles, heads);
  if (lightMap) lightMap.add('park', posts.map(([x, z, a]) => [x - Math.cos(a) * 0.4, z - Math.sin(a) * 0.4, 5]), '#cdb084', 0.34);
  else if (night && poolTex) {      // the light each lamp throws on the walk and over the wall onto the seats
    const spot = new THREE.MeshBasicMaterial({ map: poolTex, color: '#cdb084', transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false });
    for (const [x, z, a] of posts) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(10, 10).rotateX(-Math.PI / 2), spot);
      m.position.set(x - Math.cos(a) * 0.4, yAt(x, z) + 0.04, z - Math.sin(a) * 0.4); night.add(m);
    }
  }
}
