// Artificial turf for the 5-a-side pitch and the padel courts (client, 2026-12-04: «ما خطب الملعب المفروض هو عشب
// صناعي» and «هنا ايضا الملعب يبدو غبيا»). The ground map paints them one flat colour, which reads as a plastic sheet.
// Real turf is tufts of fibre stitched in rows, with rubber (pitch) or sand (padel) infill between them, and the
// rolls are laid in strips whose pile leans in alternate directions, so the pitch shows light and dark bands.
//
//   turfSurface(THREE, court, { kind: 'pitch' | 'padel', y, aniso }) -> Mesh, flat at height y over the court rect

const KINDS = {
  // blades from deep to light green with straw-coloured tips; black rubber crumb
  pitch: { base: '#2f6f2c', blades: ['#2c6a2a', '#357a31', '#3f8a38', '#4b9842', '#5aa64c', '#79b25a'], tip: '#a9b86a', speck: ['#1b1b1a', '#24221f'], specks: 900, bands: 0.88, gauge: 32, len: 34 },
  // short blue fibre with quartz sand worked in
  padel: { base: '#1d4c9a', blades: ['#1a4692', '#2054a6', '#2860b4', '#2f6bc0', '#3b78c8'], tip: '#7ea3d8', speck: ['#cdbf9f', '#b9aa88'], specks: 1400, bands: 1, gauge: 24, len: 16 },
};
const cache = new Map();

function textures(THREE, kind, aniso) {
  if (cache.has(kind)) return cache.get(kind);
  const K = KINDS[kind], N = 512;
  const c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d');
  const b = document.createElement('canvas'); b.width = b.height = N; const y = b.getContext('2d');   // height, for the bump
  let s = kind === 'pitch' ? 7 : 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  x.fillStyle = K.base; x.fillRect(0, 0, N, N);
  y.fillStyle = '#202020'; y.fillRect(0, 0, N, N);
  // the infill between the tufts
  for (let i = 0; i < K.specks; i++) {
    const px = rnd() * N, py = rnd() * N, r = 0.8 + rnd() * 1.6;
    x.fillStyle = K.speck[i % K.speck.length]; x.globalAlpha = 0.55; x.fillRect(px, py, r, r);
  }
  x.globalAlpha = 1;
  // tufts in stitched rows: each a fan of blades leaning mostly one way, so the pile has a grain
  x.lineCap = y.lineCap = 'round';
  const draw = (ctx, px, py, a, l, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); ctx.stroke(); };
  for (let row = 0; row < N; row += K.gauge / 2) {
    for (let col = 0; col < N + 8; col += 7 + rnd() * 5) {
      const px = col + rnd() * 3, py = row + rnd() * 4;
      for (let k = 0; k < 7; k++) {
        const a = -Math.PI / 2 + (rnd() - 0.5) * 1.6 + 0.25, l = K.len * (0.45 + rnd() * 0.6), w = 1.2 + rnd() * 1.4;
        const shade = K.blades[(rnd() * K.blades.length) | 0];
        for (const [dx, dy] of [[0, 0], [-N, 0], [0, -N], [N, 0], [0, N]]) {   // wrap so the tile repeats without a seam
          if (px + dx < -K.len || px + dx > N + K.len || py + dy < -K.len || py + dy > N + K.len) continue;
          draw(x, px + dx, py + dy, a, l, w, shade);
          const v = 60 + (rnd() * 120) | 0; draw(y, px + dx, py + dy, a, l, w, `rgb(${v},${v},${v})`);
          if (rnd() < 0.25) draw(x, px + dx + Math.cos(a) * l * 0.8, py + dy + Math.sin(a) * l * 0.8, a, l * 0.2, w * 0.8, K.tip);
        }
      }
    }
  }
  const mk = (cv, srgb) => { const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const out = { map: mk(c, true), bump: mk(b, false), K };
  cache.set(kind, out);
  return out;
}

export function turfSurface(THREE, court, { kind = 'pitch', y = 0.002, aniso = 8, tile = 0.5 } = {}) {
  const { map, bump, K } = textures(THREE, kind, aniso);
  const W = court.w / 2, L = court.l / 2;
  // the pitch in strips across its length (about 3 m each), alternately lighter and darker; padel in one piece
  const n = K.bands < 1 ? Math.max(2, Math.round(court.l / 3)) : 1;
  const ca = Math.cos(court.angle), sa = Math.sin(court.angle), P = (a, b) => [court.x + ca * a - sa * b, court.z + sa * a + ca * b];
  const pos = [], uv = [], col = [];
  for (let i = 0; i < n; i++) {
    const b0 = -L + court.l * i / n, b1 = -L + court.l * (i + 1) / n, k = i % 2 ? K.bands : 1;
    const q = [[-W, b0], [W, b0], [W, b1], [-W, b1]];
    for (const t of [0, 2, 1, 0, 3, 2]) {
      const [a, bb] = q[t], [px, pz] = P(a, bb);
      pos.push(px, y, pz); uv.push((a + W) / tile, (bb + L) / tile); col.push(k, k, k);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, k) => (k % 3 === 1 ? 1 : 0)), 3));   // the triangles wind up
  const m = new THREE.MeshStandardMaterial({
    map, bumpMap: bump, bumpScale: kind === 'pitch' ? 2.2 : 1.2, vertexColors: true, roughness: 0.9, metalness: 0,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; mesh.name = `turf-${kind}`;
  return mesh;
}
