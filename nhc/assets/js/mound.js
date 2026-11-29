// The raised lawn beside the fitness court (client's photos and the satellite view) rises from its edges into a gentle
// mound. The result is a height field the whole scene stands on (yAt). Outline: ground-fix.js.
export function makeLawnMound(poly, { height = 1.3, falloff = 8, crest = [-52, -90], spread = 10 } = {}) {
  const xs = poly.map((p) => p[0]), zs = poly.map((p) => p[1]);
  const bounds = { x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) };
  const inside = (x, z) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [ax, az] = poly[i], [bx, bz] = poly[j]; if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) c = !c; } return c; };
  const toEdge = (x, z) => poly.reduce((m, a, i) => { const b = poly[(i + 1) % poly.length], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); return Math.min(m, Math.hypot(a[0] + dx * t - x, a[1] + dz * t - z)); }, 1e9);
  // a grid of heights, softened so the distance field's ridges do not show, then read with bilinear steps
  const px = 4, W = Math.ceil((bounds.x1 - bounds.x0) * px) + 3, H = Math.ceil((bounds.z1 - bounds.z0) * px) + 3, ox = bounds.x0 - 1 / px, oz = bounds.z0 - 1 / px;
  let field = new Float32Array(W * H);
  const mask = new Uint8Array(W * H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = ox + i / px, z = oz + j / px;
    if (!inside(x, z)) continue;
    const dome = 0.55 + 0.45 * Math.exp(-((x - crest[0]) ** 2 + (z - crest[1]) ** 2) / (2 * spread * spread));
    mask[j * W + i] = 1; field[j * W + i] = Math.sin(Math.min(1, toEdge(x, z) / falloff) * Math.PI / 2) ** 1.4 * height * dome;
  }
  for (let pass = 0; pass < 14; pass++) {
    const next = field.slice();
    for (let j = 2; j < H - 2; j++) for (let i = 2; i < W - 2; i++) { const k = j * W + i; if (mask[k]) next[k] = (field[k - 2] + field[k + 2] + field[k - 2 * W] + field[k + 2 * W] + field[k]) / 5; }
    field = next;
  }
  const at = (x, z) => {
    const u = (x - ox) * px, v = (z - oz) * px, i = Math.floor(u), j = Math.floor(v);
    if (i < 0 || j < 0 || i >= W - 1 || j >= H - 1) return 0;
    const fu = u - i, fv = v - j, k = j * W + i;
    return (field[k] * (1 - fu) + field[k + 1] * fu) * (1 - fv) + (field[k + W] * (1 - fu) + field[k + W + 1] * fu) * fv;
  };
  return { at, peak: Math.max(...field), bounds };
}

// the raised grass over one ground tile (x0, z0, w x d metres), carrying the tile's own painted texture
export function moundGeometry(THREE, mound, base, tx, tz, w, d, step = 0.35) {
  const B = mound.bounds;
  const ax = Math.max(B.x0, tx), bx = Math.min(B.x1, tx + w), az = Math.max(B.z0, tz), bz = Math.min(B.z1, tz + d);
  if (bx <= ax || bz <= az) return null;
  const nx = Math.ceil((bx - ax) / step), nz = Math.ceil((bz - az) / step), pos = [], uv = [], index = [], h = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = ax + (bx - ax) * i / nx, z = az + (bz - az) * j / nz, k = mound.at(x, z);
    h.push(k); pos.push(x, base(x, z) + k + 0.012, z); uv.push((x - tx) / w, 1 - (z - tz) / d);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, e = c + 1;
    if (Math.max(h[a], h[b], h[c], h[e]) > 0.008) index.push(a, c, b, b, c, e);   // only where the lawn is raised
  }
  if (!index.length) return null;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(index); geo.computeVertexNormals();
  return geo;
}
