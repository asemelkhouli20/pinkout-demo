// Vehicles: cars with a real silhouette (rounded body with wheel arches, tapered glass cabin, alloy wheels, lamps,
// mirrors, plates) and the food trucks. Local frame: nose toward +x, wheels on y = 0, metres.
// Parts never share a face: anything laid on a surface stands at least 1.5 cm off it.

const V2 = (THREE, pts) => {
  // a closed side outline; an entry of four numbers is a curve: [control x, control y, end x, end y]
  const s = new THREE.Shape();
  s.moveTo(pts[0][0], pts[0][1]);
  for (const p of pts.slice(1)) {
    if (p.arch) s.absarc(p.arch[0], p.arch[1], p.arch[2], Math.PI, 0, true);
    else if (p.length === 4) s.quadraticCurveTo(...p);
    else s.lineTo(p[0], p[1]);
  }
  return s;
};

// extrude a side outline to a width, round its edges, then shape it: narrower toward the roof and at the corners
function shell(THREE, outline, width, { bevel = 0.09, belt = 9, lean = 0, half = 2.4, nose = 0.1, seg = 10, round = 3, holes = [] } = {}) {
  const shape = V2(THREE, outline);
  for (const h of holes) { const path = new THREE.Path(); path.moveTo(...h[0]); for (const q of h.slice(1)) path.lineTo(...q); shape.holes.push(path); }
  const geo = new THREE.ExtrudeGeometry(shape, { depth: width - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.7, bevelOffset: -bevel * 0.7, bevelSegments: round, curveSegments: seg, steps: 1 });
  geo.translate(0, 0, -(width - bevel * 2) / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i); let z = p.getZ(i);
    if (y > belt) z *= Math.max(0.6, 1 - (y - belt) * lean);
    const e = Math.max(0, Math.abs(x) / half - 0.62) / 0.38;
    z *= 1 - nose * e * e;
    p.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

export const CAR_KINDS = [0, 1, 2];
const KINDS = [
  { // sedan
    L: 4.75, W: 1.86, wheel: 0.34, axle: [-1.42, 1.45],
    body: (a, r) => [[-2.34, 0.36], [a[0] - r, 0.34], { arch: [a[0], 0.34, r] }, [a[1] - r, 0.34], { arch: [a[1], 0.34, r] }, [2.2, 0.36], [2.4, 0.4, 2.38, 0.6], [2.37, 0.78, 2.12, 0.82], [1.5, 0.96, 0.98, 1.0], [-1.45, 1.04], [-2.25, 1.05, -2.34, 0.92], [-2.4, 0.7, -2.34, 0.36]],
    glass: [[-1.62, 1.0], [-1.0, 1.4, -0.62, 1.44], [0.2, 1.45], [0.5, 1.43, 1.12, 0.98]],
    roof: [[-0.98, 1.38], [-0.7, 1.47, -0.45, 1.48], [0.18, 1.48], [0.42, 1.47, 0.6, 1.38]], pillar: -0.22, top: 1.44,
  },
  { // large SUV, the most common on these streets
    L: 4.95, W: 2.0, wheel: 0.41, axle: [-1.5, 1.52],
    body: (a, r) => [[-2.44, 0.48], [a[0] - r, 0.42], { arch: [a[0], 0.42, r] }, [a[1] - r, 0.42], { arch: [a[1], 0.42, r] }, [2.34, 0.46], [2.5, 0.52, 2.48, 0.76], [2.47, 1.08, 2.24, 1.12], [1.6, 1.24, 1.08, 1.26], [-2.36, 1.28], [-2.48, 1.26, -2.48, 1.1], [-2.49, 0.7, -2.44, 0.48]],
    glass: [[-2.3, 1.24], [-2.18, 1.9, -1.9, 1.92], [0.38, 1.94], [0.62, 1.92, 1.2, 1.24]],
    roof: [[-2.1, 1.86], [-2.0, 1.99, -1.75, 2.0], [0.3, 2.01], [0.55, 1.99, 0.72, 1.86]], pillar: -0.5, top: 1.93,
  },
  { // compact crossover
    L: 4.45, W: 1.84, wheel: 0.35, axle: [-1.32, 1.34],
    body: (a, r) => [[-2.17, 0.4], [a[0] - r, 0.37], { arch: [a[0], 0.37, r] }, [a[1] - r, 0.37], { arch: [a[1], 0.37, r] }, [2.06, 0.4], [2.24, 0.45, 2.22, 0.66], [2.2, 0.9, 1.96, 0.94], [1.4, 1.08, 0.94, 1.1], [-2.08, 1.13], [-2.22, 1.1, -2.22, 0.92], [-2.23, 0.6, -2.17, 0.4]],
    glass: [[-2.02, 1.09], [-1.74, 1.6, -1.36, 1.62], [0.24, 1.63], [0.52, 1.61, 1.08, 1.09]],
    roof: [[-1.7, 1.55], [-1.55, 1.68, -1.25, 1.69], [0.16, 1.69], [0.42, 1.67, 0.6, 1.55]], pillar: -0.36, top: 1.62,
  },
];

export function wheelParts(THREE, radius, lite = false) {
  const seg = lite ? 7 : 18;
  const profile = lite ? [[radius * 0.6, -0.12], [radius, -0.1], [radius, 0.1], [radius * 0.6, 0.12]] : [[radius * 0.66, -0.12], [radius * 0.92, -0.125], [radius, -0.08], [radius, 0.08], [radius * 0.92, 0.125], [radius * 0.66, 0.12]];
  const tyre = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), seg).rotateX(Math.PI / 2);
  const disc = new THREE.CylinderGeometry(radius * 0.66, radius * 0.66, 0.17, seg).rotateX(Math.PI / 2);   // dark, behind the spokes
  const rim = lite ? [new THREE.CylinderGeometry(radius * 0.6, radius * 0.6, 0.25, seg).rotateX(Math.PI / 2)] : [];
  const hub = [disc];
  if (!lite) for (const side of [-1, 1]) {
    rim.push(new THREE.TorusGeometry(radius * 0.62, 0.018, 6, seg).translate(0, 0, side * 0.11));
    rim.push(new THREE.CylinderGeometry(radius * 0.19, radius * 0.19, 0.036, 12).rotateX(Math.PI / 2).translate(0, 0, side * 0.108));
    for (let k = 0; k < 5; k++) rim.push(new THREE.BoxGeometry(radius * 0.13, radius * 0.56, 0.03).translate(0, radius * 0.34, side * 0.11).rotateZ(k * Math.PI * 0.4));
    hub.push(new THREE.CylinderGeometry(radius * 0.09, radius * 0.09, 0.05, 10).rotateX(Math.PI / 2).translate(0, 0, side * 0.125));
  }
  return { tyre, rim, hub };
}

// geometry of one car kind, grouped by material
export function carGeometry(THREE, mergeGeometries, k, lite) {
  const K = KINDS[k], r = K.wheel + 0.07, half = K.L / 2, W = K.W;
  const clean = (list) => mergeGeometries(list.map((g) => { const q = g.index ? g.toNonIndexed() : g; q.deleteAttribute('uv'); q.clearGroups(); return q; }));
  const box = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
  const seg = lite ? 2 : 10, round = lite ? 1 : 3;
  const belt = Math.max(...K.glass.map((p) => p[p.length - 1]).filter((v) => v < 1.3));
  const cab = { belt, lean: 0.2, half: half * 1.05, nose: 0.05, seg, round };
  const parts = {
    paint: [shell(THREE, K.body(K.axle, r), W, { bevel: lite ? 0.07 : 0.14, half, nose: 0.13, seg, round }), shell(THREE, K.roof, W - 0.2, { ...cab, bevel: 0.05 })],
    glass: [shell(THREE, K.glass, W - 0.14, { ...cab, bevel: 0.06 })],
    trim: [], tyre: [], rim: [], front: [], rear: [], plate: [],
  };
  const wp = wheelParts(THREE, K.wheel, lite);
  for (const ax of K.axle) for (const s of [-1, 1]) {
    const at = (g) => g.clone().translate(ax, K.wheel, s * (W / 2 - 0.14));
    parts.tyre.push(at(wp.tyre)); wp.rim.forEach((g) => parts.rim.push(at(g))); wp.hub.forEach((g) => parts.trim.push(at(g)));
    parts.trim.push(new THREE.CylinderGeometry(r, r, 0.04, lite ? 6 : 18).rotateX(Math.PI / 2).translate(ax, K.wheel, s * (W / 2 - 0.33)));   // dark inside of the arch
  }
  const yNose = K.wheel + 0.34, zl = (W / 2) * 0.62;
  for (const s of [-1, 1]) {
    parts.front.push(box(0.08, 0.13, 0.4, half - 0.045, yNose + 0.06, s * zl));
    parts.rear.push(box(0.08, 0.15, 0.36, -half + 0.045, yNose + 0.14, s * zl));
    if (!lite) {
      parts.paint.push(box(0.2, 0.13, 0.22, K.glass.at(-1)[2] - 0.02, belt + 0.1, s * (W / 2 + 0.07)));
      parts.trim.push(box(0.06, 0.04, 0.2, K.glass.at(-1)[2] - 0.02, belt + 0.03, s * (W / 2 - 0.01)));
    }
    // sill, door handles, window line
    parts.trim.push(box(K.axle[1] - K.axle[0] - r * 2 - 0.02, 0.13, 0.05, (K.axle[0] + K.axle[1]) / 2, K.wheel + 0.06, s * (W / 2 - 0.005)));
    if (!lite) for (const x of [K.pillar + 0.28, K.pillar - 0.7]) parts.trim.push(box(0.16, 0.03, 0.03, x, belt - 0.1, s * (W / 2 + 0.006)));
  }
  parts.trim.push(box(0.07, 0.2, W * 0.46, half - 0.04, yNose - 0.06, 0), box(0.07, 0.14, W * 0.7, half - 0.05, K.wheel + 0.06, 0), box(0.07, 0.16, W * 0.7, -half + 0.05, K.wheel + 0.1, 0));
  if (!lite) {
    parts.plate.push(box(0.03, 0.11, 0.42, half + 0.004, yNose - 0.2, 0), box(0.03, 0.11, 0.42, -half - 0.004, yNose + 0.02, 0));
    for (let i = 0; i < 3; i++) parts.rim.push(box(0.025, 0.016, W * 0.42, half + 0.004, yNose - 0.12 + i * 0.055, 0));
    // the pillar between the doors, on both sides of the glass
    for (const s of [-1, 1]) parts.trim.push(box(0.09, K.top - belt - 0.08, 0.03, K.pillar, (belt + K.top) / 2, s * ((W - 0.14) / 2 - (K.top - belt) / 2 * 0.2 * (W / 2) + 0.012)));
  }
  return Object.fromEntries(Object.entries(parts).filter(([, l]) => l.length).map(([key, l]) => [key, clean(l)]));
}

export function carMaterials(THREE, glow) {
  const m = (color, extra) => new THREE.MeshStandardMaterial({ color, ...extra });
  return {
    paint: m('#ffffff', { roughness: 0.22, metalness: 0.45, envMapIntensity: 1.1 }), glass: m('#1b252d', { roughness: 0.04, metalness: 0.85 }),
    trim: m('#15171a', { roughness: 0.6, metalness: 0.2 }), tyre: m('#101112', { roughness: 0.95 }),
    rim: m('#c4c8cd', { roughness: 0.25, metalness: 0.85 }), front: glow(m('#eef2f5', { roughness: 0.1, metalness: 0.5, emissive: '#fff2d0' }), 0.7),
    rear: glow(m('#9c1b1b', { roughness: 0.25, metalness: 0.3, emissive: '#ff2a1a' }), 0.5), plate: m('#e9ebe6', { roughness: 0.5 }),
  };
}

// cars: [{ x, z, a (plan angle), c (paint), k (kind) }], instanced per kind and material
export function addCars(THREE, { parent, list, materials, mergeGeometries, yAt = () => 0, lite = false, tmp = new THREE.Object3D(), shadows = true }) {
  const reflective = [];
  for (let k = 0; k < KINDS.length; k++) {
    const mine = list.filter((c) => (c.k || 0) % KINDS.length === k);
    if (!mine.length) continue;
    const geos = carGeometry(THREE, mergeGeometries, k, lite);
    for (const [key, geo] of Object.entries(geos)) {
      const im = new THREE.InstancedMesh(geo, materials[key], mine.length);
      mine.forEach((c, i) => {
        tmp.position.set(c.x, c.y ?? yAt(c.x, c.z), c.z); tmp.rotation.set(0, c.rot ?? -c.a, 0); tmp.scale.set(1, 1, 1); tmp.updateMatrix(); im.setMatrixAt(i, tmp.matrix);
        if (key === 'paint') im.setColorAt(i, new THREE.Color(c.c));
      });
      im.castShadow = shadows && (key === 'paint' || key === 'glass' || key === 'tyre'); im.receiveShadow = true; im.name = `car-${key}`;
      im.boundingSphere = null; im.computeBoundingSphere(); parent.add(im);
    }
  }
  return reflective;
}

/* ---------- food truck ---------- */
export function buildFoodTruck(THREE, { o, it, style, label, sideLabel, materials, mergeGeometries, std, glow, mesh, box, bulbGeo, bulbMat }) {
  const L = it.w, W = it.d, H = it.h;
  const body = std(style.c, { roughness: 0.32, metalness: 0.3 }), cream = std('#efe9dd', { roughness: 0.45, metalness: 0.15 });
  const accent = std(style.a, { roughness: 0.5 }), steel = std('#c9ced3', { roughness: 0.28, metalness: 0.8 }), wood = std('#8a6442', { roughness: 0.7 });
  const inside = glow(std('#4a382a', { emissive: '#ffcf8a' }), 1.1);
  const stripes = (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 32; const x = c.getContext('2d');
    for (let i = 0; i < 12; i++) { x.fillStyle = i % 2 ? '#f6f1e6' : style.a === '#ffffff' ? style.c : style.a; x.fillRect(i * 256 / 12, 0, 256 / 12 + 1, 32); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  })();
  const cloth = std('#ffffff', { map: stripes, roughness: 0.9, side: THREE.DoubleSide });
  const put = (geo, m, cast = true) => mesh(geo, m, o, cast);
  const half = L / 2, front = W / 2;
  // chassis, wheels, arches
  put(box(L - 0.5, 0.2, W - 0.36, -0.05, 0.4, 0), materials.trim);
  const wp = wheelParts(THREE, 0.43);
  for (const x of [-half + 1.15, half - 1.0]) for (const s of [-1, 1]) {
    const at = (g) => g.clone().translate(x, 0.43, s * (front - 0.14));
    put(at(wp.tyre), materials.tyre); wp.rim.forEach((g) => put(at(g), materials.rim, false)); wp.hub.forEach((g) => put(at(g), materials.trim, false));
    put(new THREE.TorusGeometry(0.52, 0.055, 8, 24, Math.PI).translate(x, 0.43, s * (front + 0.045)), materials.trim, false);
  }
  // cab: sloped windscreen and rounded nose
  const cx = half - 0.86, cab = (pts, w, opt) => shell(THREE, pts.map((p) => p.map((v, i) => (i % 2 ? v : v + cx))), w, opt);
  put(cab([[-0.8, 0.58], [0.74, 0.58], [0.9, 0.62, 0.88, 0.86], [0.86, 1.3], [0.84, 1.42, 0.72, 1.46], [0.4, 2.2], [0.34, 2.34, 0.14, 2.35], [-0.8, 2.35]], W - 0.1, { bevel: 0.12, half: 99, nose: 0 }), body);
  // glazing laid proud of the cab
  const screen = new THREE.BoxGeometry(0.04, 0.76, W - 0.46);
  put(screen.rotateZ(0.4).translate(cx + 0.6, 1.84, 0), materials.glass, false);
  for (const s of [-1, 1]) {
    const win = new THREE.ExtrudeGeometry(V2(THREE, [[-0.36, 1.5], [0.56, 1.5], [0.28, 2.14], [0.18, 2.2, 0.06, 2.2], [-0.36, 2.2]]), { depth: 0.03, bevelEnabled: false });
    put(win.translate(cx, 0, s * (front - 0.035) - 0.015), materials.glass, false);
    put(box(0.16, 0.05, 0.05, cx - 0.5, 1.22, s * (front - 0.02)), steel, false);
    put(box(0.1, 0.3, 0.2, cx + 0.66, 1.55, s * (front + 0.14)), materials.trim);
    put(box(0.05, 0.04, 0.24, cx + 0.66, 1.5, s * (front + 0.01)), materials.trim, false);
    put(box(0.06, 0.18, 0.3, half - 0.01, 0.98, s * (front - 0.42)), materials.front, false);
  }
  put(box(0.1, 0.26, W - 0.2, half + 0.02, 0.5, 0), steel);
  put(box(0.05, 0.22, 0.7, half + 0.015, 0.84, 0), materials.trim, false);
  // serving body: a rounded shell, two-tone, with a steel waistline
  const bl = L - 1.85, bx = -half + bl / 2, hl = bl / 2;
  const rounded = (x0, x1, y0, y1, r) => [[x0 + r, y0], [x1 - r, y0], [x1, y0, x1, y0 + r], [x1, y1 - r], [x1, y1, x1 - r, y1], [x0 + r, y1], [x0, y1, x0, y1 - r], [x0, y0 + r], [x0, y0, x0 + r, y0]];
  // the serving hatch is a real opening (client: a seller in every stand, serving): cut through the body, closed on the
  // road side by a panel, with the lit back wall and the shelves inside, so the vendor is seen behind the counter
  const zf = -front, hw = bl * 0.66, hx = bx + 0.14, y0 = 1.38, hh = 1.02;
  put(shell(THREE, rounded(bx - hl, bx + hl, 0.6, H, 0.28), W, { bevel: 0.07, half: 99, nose: 0, holes: [[[hx - hw / 2, y0], [hx + hw / 2, y0], [hx + hw / 2, y0 + hh], [hx - hw / 2, y0 + hh]]] }), body);
  put(box(hw + 0.14, hh + 0.14, 0.03, hx, y0 - 0.07, front + 0.01), body);
  for (const s of [-1, 1]) {
    put(box(bl - 0.3, 0.42, 0.03, bx, 0.7, s * (front + 0.016)), cream, false);
    put(box(bl - 0.2, 0.05, 0.035, bx, 1.16, s * (front + 0.02)), steel, false);
  }
  // serving hatch on local -z: framed opening, warm interior, shelves, counter, striped awning with a scalloped edge
  // a steel frame round the opening, the lit back wall at the far side, shelves of cups on it
  for (const s of [-1, 1]) {
    put(box(0.06, hh + 0.16, 0.05, hx + s * (hw / 2 + 0.03), y0 - 0.08, zf - 0.01), steel, false);
    put(box(hw + 0.18, 0.06, 0.05, hx, s < 0 ? y0 - 0.08 : y0 + hh + 0.02, zf - 0.01), steel, false);
  }
  put(box(hw, hh, 0.02, hx, y0, front - 0.1), inside, false);
  for (const y of [y0 + 0.62, y0 + 0.82]) put(box(hw - 0.16, 0.025, 0.2, hx, y, front - 0.21), wood, false);
  for (let i = 0; i < 9; i++) {
    const x = hx - hw / 2 + 0.22 + i * (hw - 0.44) / 8, high = i % 2 ? y0 + 0.645 : y0 + 0.845;
    put(new THREE.CylinderGeometry(0.045, 0.05, 0.12 + (i % 3) * 0.02, 10).translate(x, high + 0.07, front - 0.2), i % 3 ? cream : accent, false);
  }
  put(box(hw + 0.26, 0.07, 0.42, hx, y0 - 0.1, zf - 0.27), wood);
  put(box(0.34, 0.24, 0.24, hx + hw / 2 - 0.34, y0 - 0.03, zf - 0.26), steel);
  for (let i = 0; i < 3; i++) put(new THREE.CylinderGeometry(0.04, 0.032, 0.11, 10).translate(hx - hw / 2 + 0.25 + i * 0.13, y0 + 0.025, zf - 0.3), cream, false);
  const awn = new THREE.PlaneGeometry(hw + 0.4, 0.95, 1, 1).rotateX(-Math.PI / 2).translate(0, 0, -0.475).rotateX(-0.33);
  awn.translate(hx, y0 + hh + 0.17, zf - 0.06); put(awn, cloth);
  const edgeY = y0 + hh + 0.17 - Math.sin(0.33) * 0.95, edgeZ = zf - 0.06 - Math.cos(0.33) * 0.95;
  const n = Math.round((hw + 0.4) / 0.24);
  for (let i = 0; i < n; i++) put(new THREE.CircleGeometry((hw + 0.4) / n / 2, 12, Math.PI, Math.PI).translate(hx - (hw + 0.4) / 2 + (i + 0.5) * (hw + 0.4) / n, edgeY - 0.012, edgeZ - 0.006), i % 2 ? cream : std(style.a === '#ffffff' ? style.c : style.a, { side: THREE.DoubleSide }), false);
  for (const s of [-1, 1]) {
    const x = hx + s * (hw / 2 + 0.14);
    const a = new THREE.Vector3(x, y0 + 0.5, zf - 0.04), b = new THREE.Vector3(x, edgeY - 0.03, edgeZ + 0.08), d = b.clone().sub(a);
    const rod = new THREE.CylinderGeometry(0.012, 0.012, d.length(), 6).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()));
    put(rod.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2), steel, false);
  }
  // little bulbs along the awning
  for (let i = 0; i <= 14; i++) { const b = new THREE.Mesh(bulbGeo, bulbMat); b.scale.setScalar(0.5); b.position.set(hx - (hw + 0.36) / 2 + i * (hw + 0.36) / 14, edgeY - 0.17, edgeZ - 0.02); o.add(b); }
  // name under the hatch and a framed sign on the roof, rails, vent, serving step, chalkboard menu on the pavement
  put(new THREE.PlaneGeometry(1.9, 1.9 / 4.5).rotateY(Math.PI).translate(hx, 0.915, zf - 0.052), sideLabel, false);
  put(box(bl * 0.74, 0.62, 0.09, bx, H + 0.1, zf + 0.36), materials.trim);
  put(new THREE.PlaneGeometry(bl * 0.74 - 0.1, 0.52).rotateY(Math.PI).translate(bx, H + 0.41, zf + 0.297), label, false);
  for (const x of [-0.3, 0.3]) put(box(0.05, 0.12, 0.05, bx + x * bl, H - 0.005, zf + 0.36), steel, false);
  put(box(0.55, 0.2, 0.5, bx - bl * 0.22, H + 0.02, 0.35), cream);
  put(new THREE.CylinderGeometry(0.09, 0.09, 0.4, 12).translate(bx + bl * 0.26, H + 0.2, 0.4), steel);
  put(box(hw * 0.6, 0.12, 0.32, hx, 0.16, zf - 0.18), materials.trim);
  const board = new THREE.Group(); board.position.set(hx + hw / 2 + 0.45, 0, zf - 0.75); board.rotation.y = 0.35; o.add(board);
  for (const s of [-1, 1]) {
    const leaf = new THREE.Group(); leaf.position.set(0, 0.95, 0); leaf.rotation.x = s * 0.2; board.add(leaf);
    mesh(box(0.62, 0.92, 0.04, 0, -0.95, 0), wood, leaf);
    mesh(box(0.52, 0.74, 0.015, 0, -0.84, s * 0.036), materials.trim, leaf, false);
    for (let i = 0; i < 4; i++) mesh(box(0.34 - (i % 2) * 0.08, 0.03, 0.006, 0, -0.74 + i * 0.15, s * 0.056), cream, leaf, false);
  }
}
