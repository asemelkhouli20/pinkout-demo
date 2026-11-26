// Real surface materials for the ground. tools/park.py writes, next to the colour tiles, a surface-type map
// (ground_id_*.png: one byte per 6 cm pixel = which surface is drawn there in the PDF). The ground shader puts a
// tileable texture of that surface on it at its real size, so up close you see pavers, stamped stone, pebbles and
// grass blades exactly where the drawing has them; far away it fades back to the painted colour map.
// The textures are drawn here on canvases (no image downloads), from the colours in the site photos.

// surface ids (same order as IDS in tools/park.py) -> [metres per texture repeat, painter]
const SURFACES = [
  [3.0, asphalt], [2.4, plotStone], [2.4, pavers], [3.0, sand], [3.6, stamped], [2.0, track], [1.2, pebbles], [1.0, grass],
  [1.2, groundcover], [1.2, mulch], [1.2, flowerBed], [2.0, rubber('#56718a')], [2.0, rubber('#c46c3a')], [2.0, rubber('#2a5aa6', 0.04)],
  [1.0, turf], [2.4, plazaTiles],
];
const N = 512;

export function surfaceArray(THREE, renderer) {
  const data = new Uint8Array(N * N * 4 * SURFACES.length);
  SURFACES.forEach(([, paint], i) => {
    const c = document.createElement('canvas'); c.width = c.height = N;
    const g = c.getContext('2d');
    paint(g, rand(i * 977 + 13));
    data.set(g.getImageData(0, 0, N, N).data, i * N * N * 4);
  });
  const tex = new THREE.DataArrayTexture(data, N, N, SURFACES.length);
  tex.format = THREE.RGBAFormat; tex.type = THREE.UnsignedByteType; tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  tex.needsUpdate = true;
  return tex;
}

export function groundMaterial(THREE, { map, idMap, details }) {
  const m = new THREE.MeshStandardMaterial({ map, roughness: 0.95 });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.idMap = { value: idMap };
    sh.uniforms.details = { value: details };
    sh.uniforms.scales = { value: SURFACES.map(([s]) => s) };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWPos;
        uniform sampler2D idMap;
        uniform highp sampler2DArray details;
        uniform float scales[${SURFACES.length}];`)
      .replace('#include <map_fragment>', `
        // blend the four nearest surface cells (bilinear), so the edge between two surfaces is smooth, not stepped
        vec4 baseC = texture2D(map, vMapUv);
        vec2 sz = vec2(textureSize(idMap, 0));
        vec2 p = vMapUv * sz - 0.5, f = fract(p);
        ivec2 c0 = ivec2(floor(p));
        vec3 surf = vec3(0.0);
        for (int k = 0; k < 4; k++) {
          ivec2 o = ivec2(k & 1, k >> 1);
          ivec2 cc = clamp(c0 + o, ivec2(0), ivec2(sz) - 1);
          float sid = floor(texelFetch(idMap, cc, 0).r * 255.0 + 0.5);
          float w = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y);
          vec3 s = sid < ${SURFACES.length}.0 ? texture(details, vec3(vWPos.xz / scales[int(sid)], sid)).rgb : baseC.rgb;
          surf += s * w;
        }
        float far = smoothstep(45.0, 220.0, length(vWPos - cameraPosition));
        surf = mix(surf, baseC.rgb, far * 0.8);
        diffuseColor.rgb *= surf;`);
  };
  return m;
}

/* ---------- painters (all tile seamlessly: shapes are drawn again across the edges) ---------- */
function rand(seed) { let a = seed | 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function fill(g, c) { g.fillStyle = c; g.fillRect(0, 0, N, N); }
function grain(g, r, amount, size = 1) {
  const img = g.getImageData(0, 0, N, N), d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const k = 1 + (r() - 0.5) * amount;
    d[i] = Math.min(255, d[i] * k); d[i + 1] = Math.min(255, d[i + 1] * k); d[i + 2] = Math.min(255, d[i + 2] * k);
  }
  g.putImageData(img, 0, 0);
}
function wrapped(fn) { for (const dx of [-N, 0, N]) for (const dy of [-N, 0, N]) fn(dx, dy); }
function shade(hex, k) {
  const v = parseInt(hex.slice(1), 16);
  const f = (x) => Math.max(0, Math.min(255, Math.round(x * k)));
  return `rgb(${f(v >> 16)},${f((v >> 8) & 255)},${f(v & 255)})`;
}

function asphalt(g, r) {
  fill(g, '#45484c'); grain(g, r, 0.35);
  for (let i = 0; i < 2200; i++) { g.fillStyle = r() < 0.5 ? 'rgba(150,150,150,.35)' : 'rgba(20,20,20,.35)'; g.fillRect(r() * N, r() * N, 1 + r() * 2, 1 + r() * 2); }
}
function sand(g, r) { fill(g, '#d6c095'); grain(g, r, 0.22); }
function plotStone(g, r) { tiles(g, r, 0.6, 0.6, ['#dcd2c0', '#d4c9b5', '#e1d8c8'], '#b9ad98'); }
function plazaTiles(g, r) { tiles(g, r, 0.6, 0.3, ['#d6cab3', '#cfc2a9', '#ddd2bd', '#c8b99e'], '#a99a82'); }
function pavers(g, r) {
  // interlock pavers as in the event photos: 30 x 15 cm rectangles, running bond, mixed beige / tan / brown / grey
  tiles(g, r, 0.30, 0.15, ['#c9b79c', '#b9a083', '#a8896b', '#d7c9b1', '#9d8b78', '#c2ab8c', '#b3a08c'], '#8a7d6e', 2.4);
}
function tiles(g, r, w, h, tones, joint, size = 2.4) {
  const px = N / size, tw = w * px, th = h * px;
  fill(g, joint);
  const rows = Math.round(N / th), cols = Math.round(N / tw);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const off = (j % 2) * tw / 2;
    const c = tones[Math.floor(r() * tones.length)];
    wrapped((dx, dy) => { g.fillStyle = c; g.fillRect(i * tw + off + 1 + dx, j * th + 1 + dy, tw - 2, th - 2); });
  }
  grain(g, r, 0.12);
}
function stamped(g, r) {
  // stamped concrete: irregular flagstones (a Voronoi pattern that wraps), beige, darker joints
  const pts = Array.from({ length: 46 }, () => [r() * N, r() * N, 0.9 + r() * 0.2]);
  const img = g.createImageData(N, N), d = img.data;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let a = 1e9, b = 1e9, k = 0;
    for (let i = 0; i < pts.length; i++) {
      let dx = Math.abs(x - pts[i][0]); dx = Math.min(dx, N - dx);
      let dy = Math.abs(y - pts[i][1]); dy = Math.min(dy, N - dy);
      const dd = dx * dx + dy * dy;
      if (dd < a) { b = a; a = dd; k = i; } else if (dd < b) b = dd;
    }
    const edge = Math.sqrt(b) - Math.sqrt(a) < 3 ? 0.78 : 1;
    const t = pts[k][2] * edge * (0.96 + r() * 0.08);
    const o = (y * N + x) * 4; d[o] = 214 * t; d[o + 1] = 199 * t; d[o + 2] = 170 * t; d[o + 3] = 255;
  }
  g.putImageData(img, 0, 0);
}
function track(g, r) { fill(g, '#984a3e'); grain(g, r, 0.3); for (let i = 0; i < 4000; i++) { g.fillStyle = r() < 0.5 ? 'rgba(190,110,95,.5)' : 'rgba(90,35,30,.5)'; g.fillRect(r() * N, r() * N, 2, 2); } }
function pebbles(g, r) {
  // river pebbles, as in the photos: rounded, beige / grey / white
  fill(g, '#8f8370');
  const tones = ['#d9cdb7', '#c4b59c', '#e6ddcd', '#a99a83', '#b8aa94', '#cfc3ad'];
  for (let i = 0; i < 520; i++) {
    const x = r() * N, y = r() * N, rx = 7 + r() * 13, ry = rx * (0.6 + r() * 0.35), a = r() * Math.PI, c = tones[Math.floor(r() * tones.length)];
    wrapped((dx, dy) => {
      g.beginPath(); g.ellipse(x + dx, y + dy, rx, ry, a, 0, 7); g.fillStyle = shade(c, 0.75); g.fill();
      g.beginPath(); g.ellipse(x + dx - rx * 0.15, y + dy - ry * 0.15, rx * 0.85, ry * 0.8, a, 0, 7); g.fillStyle = c; g.fill();
    });
  }
}
function grass(g, r) {
  fill(g, '#4a8228');
  for (let i = 0; i < 11000; i++) {
    const x = r() * N, y = r() * N, l = 4 + r() * 7, a = -Math.PI / 2 + (r() - 0.5) * 0.9;
    const c = ['#417a23', '#5a9332', '#4e892b', '#66993b', '#3a6f20', '#74984a', '#4a8a30'][Math.floor(r() * 7)];
    g.strokeStyle = c; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
}
function turf(g, r) { fill(g, '#3d9140'); for (let x = 0; x < N; x += 64) { g.fillStyle = (x / 64) % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.05)'; g.fillRect(x, 0, 64, N); } grain(g, r, 0.25); }
function leaves(g, r, base, tones, n, size) {
  fill(g, base);
  for (let i = 0; i < n; i++) {
    const x = r() * N, y = r() * N, s = size * (0.6 + r() * 0.8), c = tones[Math.floor(r() * tones.length)];
    wrapped((dx, dy) => { g.beginPath(); g.ellipse(x + dx, y + dy, s, s * 0.6, r() * 3, 0, 7); g.fillStyle = c; g.fill(); });
  }
}
function groundcover(g, r) { leaves(g, r, '#2f5222', ['#3e6a2c', '#4b7a32', '#36602a', '#5a8a3a'], 1400, 9); }
function mulch(g, r) { leaves(g, r, '#4a3b2c', ['#35562a', '#2e4b24', '#3d6630', '#5a4634'], 900, 10); }
function flowerBed(g, r) {
  leaves(g, r, '#2f5222', ['#3e6a2c', '#4b7a32', '#36602a'], 1100, 9);
  const fl = ['#c3263a', '#d63b55', '#f1eef0', '#e78aa5', '#c3263a'];
  for (let i = 0; i < 1500; i++) { const x = r() * N, y = r() * N; g.fillStyle = fl[Math.floor(r() * fl.length)]; g.beginPath(); g.arc(x, y, 2 + r() * 2.5, 0, 7); g.fill(); }
}
function rubber(color, amount = 0.3) { return (g, r) => { fill(g, color); grain(g, r, amount); }; }
