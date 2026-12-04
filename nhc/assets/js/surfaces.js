// Real surface materials for the ground. tools/park.py writes, next to the colour tiles, a surface-type map
// (ground_id_*.png: one byte per 6 cm pixel = which surface is drawn there in the PDF). The ground shader puts a
// tileable texture of that surface on it at its real size, so up close you see pavers, stamped stone, pebbles and
// grass blades exactly where the drawing has them; far away it fades back to the painted colour map.
// The textures are first drawn here on canvases from the colours in the site photos, then replaced by photographs of the
// real materials where we have them (assets/tex), colour-matched to the site; each carries its relief (normal map).

// surface ids (same order as IDS in tools/park.py) -> [metres per texture repeat, painter]
const SURFACES = [
  [3.0, asphalt], [2.4, plotStone], [2.4, pavers], [3.0, sand], [3.6, stamped], [2.0, track], [1.2, pebbles], [1.0, grass],
  [1.2, groundcover], [1.2, mulch], [1.2, flowerBed], [2.0, rubber('#56718a')], [2.0, rubber('#c46c3a')], [2.0, rubber('#2a5aa6', 0.04)],
  [1.0, turf], [2.4, plazaTiles],
];
const N = 512;

// photographs of the real materials (CC0, assets/tex/LICENSE.txt), put over the painted textures once they load. Each
// is colour-matched to the site: the photo's average colour is moved onto the colour the painter uses (from the site
// photos), so the relief and grain are real and the colour stays the place's own. [surface ids, file, colour, contrast]
const PHOTOS = [
  [[0], 'asphalt', '#4a4d51', 1.0],
  [[3], 'sand', '#d2bd94', 0.9],
  [[5], 'track', '#a9604f', 0.8],
  [[6], 'pebbles', '#cfc4b0', 1.0],
  [[7], 'lawn', '#557f30', 1.0],        // a kept lawn, blade by blade (ambientCG Grass004)
  [[14], 'grass', '#3f8f3c', 0.55],
  [[11], 'track', '#56718a', 0.6], [[12], 'track', '#c46c3a', 0.6], [[13], 'track', '#2a5aa6', 0.6],
  // the paving, stone by stone (Dec 2026: every surface a photographed material)
  [[4], 'stamped', '#d3c5aa', 0.9],      // stamped-concrete flagstones of the promenades
  [[2], 'pavers', '#b9a387', 1.0],       // interlock pavers of the market walk
  [[15], 'plaza', '#d2c5ad', 0.85],      // large plaza slabs
  [[1], 'plotstone', '#d8cebb', 0.85],   // the villa plots' stone
  [[9], 'mulch', '#4f3f2e', 1.0],        // bark mulch under the shrubs
];
// how strongly each surface's relief shows (painted layers get theirs from their own light and dark)
const RELIEF = [1.0, 0.8, 1.2, 0.8, 1.2, 0.8, 1.4, 1.0, 1.0, 0.8, 1.0, 0.6, 0.6, 0.6, 0.8, 0.9];

export function surfaceArray(THREE, renderer) {
  const L = SURFACES.length, data = new Uint8Array(N * N * 4 * L), nrm = new Uint8Array(N * N * 4 * L);
  SURFACES.forEach(([, paint], i) => {
    const c = document.createElement('canvas'); c.width = c.height = N;
    const g = c.getContext('2d');
    paint(g, rand(i * 977 + 13));
    const px = g.getImageData(0, 0, N, N).data;
    data.set(px, i * N * N * 4);
    nrm.set(normalsFromLight(px, 2.2), i * N * N * 4);   // joints and stones stand out a little until a photo arrives
  });
  const arr = (d, srgb) => {
    const tex = new THREE.DataArrayTexture(d, N, N, L);
    tex.format = THREE.RGBAFormat; tex.type = THREE.UnsignedByteType; tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    tex.needsUpdate = true;
    return tex;
  };
  const tex = arr(data, true), normals = arr(nrm, false);
  tex.userData.normals = normals;
  // the photographs, as they arrive
  const load = (url) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = url; });
  const pixels = (im) => { const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); g.drawImage(im, 0, 0, N, N); return g.getImageData(0, 0, N, N).data; };
  Promise.all(PHOTOS.map(([, f]) => Promise.all([load(`assets/tex/${f}_col.jpg?v=1`), load(`assets/tex/${f}_nor.jpg?v=1`)]))).then((pairs) => {
    pairs.forEach(([col, nor], k) => {
      const [ids, , colour, contrast] = PHOTOS[k];
      if (!col) return;
      const px = matchColour(pixels(col), colour, contrast);
      const nx = nor ? pixels(nor) : normalsFromLight(px, 2.0);
      ids.forEach((i) => { data.set(px, i * N * N * 4); nrm.set(nx, i * N * N * 4); });
    });
    tex.needsUpdate = true; normals.needsUpdate = true;
    tex.userData.onUpdate?.();
  });
  return tex;
}

// move a photo's average colour onto the site's colour, keeping its light and shade (scaled by contrast)
// dress any material in a photographed one (assets/tex/<name>_col / _nor): the photo is colour-matched to the colour the
// model already uses there, so the place keeps its colours and gains the real grain and relief. repeat: tiles per uv unit.
// The same photo at the same colour is loaded, colour-matched and sent to the GPU once: every material dressed in it
// gets a copy of the texture that shares the picture and has its own repeat (wood and kerb were done up to six times
// each, a fifth of a second apiece, while the page opened)
const dressCol = new Map(), dressNor = new Map();
export function dressMaterial(THREE, mat, name, hex, { contrast = 1, repeat = 1, normal = 1, aniso = 8, rough = null, weather = 1 } = {}) {
  const rep = Array.isArray(repeat) ? repeat : [repeat, repeat];
  if (weather > 0) weathered(mat, weather);
  const key = `${name}|${hex}|${contrast}`;
  mat.userData.dressed = key;   // its photo arrives later: event3d mergeStatic must not join it with a plain twin
  if (!dressCol.has(key)) dressCol.set(key, new Promise((res) => {
    const im = new Image();
    im.onload = () => {
      const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0);
      const d = g.getImageData(0, 0, c.width, c.height); d.data.set(matchColour(d.data, hex, contrast)); g.putImageData(d, 0, 0);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; res(t);
    };
    im.onerror = () => res(null);
    im.src = `assets/tex/${name}_col.jpg?v=1`;
  }));
  dressCol.get(key).then((base) => {
    if (!base) return;
    const t = base.clone(); t.repeat.set(...rep); t.anisotropy = aniso;
    mat.map = t; mat.color.set('#ffffff'); if (rough != null) mat.roughness = rough; mat.needsUpdate = true;
  });
  if (normal) {
    if (!dressNor.has(name)) dressNor.set(name, new Promise((res) => new THREE.TextureLoader().load(`assets/tex/${name}_nor.jpg?v=1`, (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; res(t); }, undefined, () => res(null))));
    dressNor.get(name).then((base) => {
      if (!base) return;
      const t = base.clone(); t.repeat.set(...rep); t.anisotropy = aniso;
      mat.normalMap = t; mat.normalScale.set(normal, normal); mat.needsUpdate = true;
    });
  }
  return mat;
}

// weathering, in the world's own metres (so a repeated photo never shows its repeat): stone, concrete and wood are
// a little lighter and darker in broad patches and in smaller ones, and dirtier along their foot, as they are outdoors
function weathered(mat, k) {
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    prev?.call(mat, sh, r);
    sh.uniforms.uWeather = { value: k };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWthr;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 wthr = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wthr = instanceMatrix * wthr;
        #endif
        vWthr = (modelMatrix * wthr).xyz;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vWthr; uniform float uWeather;
        float wHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float wNoise(vec3 x) {
          vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(wHash(i), wHash(i + vec3(1, 0, 0)), f.x), mix(wHash(i + vec3(0, 1, 0)), wHash(i + vec3(1, 1, 0)), f.x), f.y),
                     mix(mix(wHash(i + vec3(0, 0, 1)), wHash(i + vec3(1, 0, 1)), f.x), mix(wHash(i + vec3(0, 1, 1)), wHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
        }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        {
          float broad = wNoise(vWthr * 0.35), blot = wNoise(vWthr * 1.6 + 7.3), fine = wNoise(vWthr * 6.0 + 3.1);
          vec3 tone = mix(vec3(0.84, 0.83, 0.82), vec3(1.07, 1.06, 1.04), broad * 0.6 + blot * 0.4);
          tone *= mix(0.95, 1.03, fine);
          float foot = 1.0 - smoothstep(-0.1, 0.3, vWthr.y);   // grime along the ground
          tone *= mix(1.0, 0.86, foot * (0.5 + 0.5 * blot));
          diffuseColor.rgb *= mix(vec3(1.0), tone, uWeather);
        }`);
  };
  mat.customProgramCacheKey = () => 'weathered' + (prev ? prev.toString().length : 0);
}

function matchColour(px, hex, contrast) {
  const v = parseInt(hex.slice(1), 16), want = [v >> 16, (v >> 8) & 255, v & 255].map((c) => (c / 255) ** 2.2);
  const lin = (c) => (c / 255) ** 2.2, mean = [0, 0, 0], n = px.length / 4;
  for (let i = 0; i < px.length; i += 4) { mean[0] += lin(px[i]); mean[1] += lin(px[i + 1]); mean[2] += lin(px[i + 2]); }
  mean.forEach((m, c) => { mean[c] = m / n; });
  const mL = (mean[0] + mean[1] + mean[2]) / 3, out = new Uint8ClampedArray(px.length);
  for (let i = 0; i < px.length; i += 4) {
    const l = (lin(px[i]) + lin(px[i + 1]) + lin(px[i + 2])) / 3, k = Math.pow(l / mL, contrast);   // brightness relative to the average
    for (let c = 0; c < 3; c++) {
      const tint = lin(px[i + c]) / Math.max(1e-4, l) * mL / Math.max(1e-4, mean[c]);   // the photo's own colour variation
      out[i + c] = 255 * Math.pow(Math.min(1, want[c] * k * (0.75 + 0.25 * tint)), 1 / 2.2);
    }
    out[i + 3] = 255;
  }
  return out;
}

// a normal map from light and dark (dark = lower), for painted layers that have no photo
function normalsFromLight(px, strength) {
  const h = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) h[i] = (px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11) / 255;
  const out = new Uint8ClampedArray(N * N * 4), at = (x, y) => h[((y + N) % N) * N + ((x + N) % N)];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (at(x + 1, y) - at(x - 1, y)) * strength, dy = (at(x, y - 1) - at(x, y + 1)) * strength;
    const l = Math.hypot(dx, dy, 1), o = (y * N + x) * 4;
    out[o] = (-dx / l * 0.5 + 0.5) * 255; out[o + 1] = (-dy / l * 0.5 + 0.5) * 255; out[o + 2] = (1 / l * 0.5 + 0.5) * 255; out[o + 3] = 255;
  }
  return out;
}

// The surface map's 6 cm cells drew every edge between two surfaces (lawn and gravel, bed and paving) in stair-steps
// close up, however the four nearest cells were blended (client, 3 Dec 2026, again). This pass runs once per ground
// tile on the GPU: for every cell it weighs (Gaussian, 16 cm) how much of the neighbourhood is its own surface and how
// much the strongest other one, and stores [own id, other id, own share]. The ground shader cuts the edge where the
// smoothly interpolated shares are equal: a smooth curve, not the cells' outline. Strips narrower than ~25 cm melt
// into their neighbours (they were the drawing's slivers).
export function softLabels(THREE, renderer, idTex) {
  const im = idTex.image, W = im.width, H = im.height;
  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.UnsignedByteType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false, depthBuffer: false });
  const mat = new THREE.ShaderMaterial({
    uniforms: { ids: { value: idTex }, size: { value: new THREE.Vector2(W, H) } },
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform sampler2D ids; uniform vec2 size;
      float idAt(ivec2 q) { return floor(texelFetch(ids, clamp(q, ivec2(0), ivec2(size) - 1), 0).r * 255.0 + 0.5); }
      void main() {
        ivec2 c = ivec2(gl_FragCoord.xy);
        float own = idAt(c), sOwn = 0.0, s1 = 0.0, s2 = 0.0, s3 = 0.0, i1 = -1.0, i2 = -1.0, i3 = -1.0;
        for (int y = -6; y <= 6; y++) for (int x = -6; x <= 6; x++) {
          float r2 = float(x * x + y * y); if (r2 > 42.0) continue;
          float w = exp(-r2 / 13.5), id = idAt(c + ivec2(x, y));
          if (id == own) sOwn += w;
          else if (i1 < 0.0 || id == i1) { i1 = id; s1 += w; }
          else if (i2 < 0.0 || id == i2) { i2 = id; s2 += w; }
          else if (i3 < 0.0 || id == i3) { i3 = id; s3 += w; }
        }
        float io = own, so = 0.0;
        if (s1 > so) { so = s1; io = i1; } if (s2 > so) { so = s2; io = i2; } if (s3 > so) { so = s3; io = i3; }
        gl_FragColor = vec4(own / 255.0, io / 255.0, sOwn / max(sOwn + so, 1e-4), 1.0);
      }`,
    depthTest: false, depthWrite: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat), scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  quad.frustumCulled = false; scene.add(quad);
  const prev = renderer.getRenderTarget(), auto = renderer.autoClear;
  renderer.autoClear = false; renderer.setRenderTarget(rt); renderer.render(scene, cam);
  renderer.setRenderTarget(prev); renderer.autoClear = auto;
  mat.dispose(); quad.geometry.dispose();
  rt.texture.userData.soft = true;
  return rt.texture;
}

export function groundMaterial(THREE, { map, idMap, details, macro = false }) {
  const m = new THREE.MeshStandardMaterial({ map, roughness: 0.95 });
  const soft = !!idMap.userData?.soft;
  const normals = details.userData.normals;
  m.onBeforeCompile = (sh) => {
    sh.uniforms.idMap = { value: idMap };
    sh.uniforms.details = { value: details };
    sh.uniforms.normalsArr = { value: normals };
    sh.uniforms.scales = { value: SURFACES.map(([s]) => s) };
    sh.uniforms.relief = { value: RELIEF };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWPos;
        uniform sampler2D idMap;
        uniform highp sampler2DArray details;
        uniform highp sampler2DArray normalsArr;
        uniform float scales[${SURFACES.length}];
        uniform float relief[${SURFACES.length}];
        vec2 surfTilt;
        float gHash(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 19.19); return fract(p.x * p.y); }
        float gNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(gHash(i), gHash(i + vec2(1, 0)), f.x), mix(gHash(i + vec2(0, 1)), gHash(i + vec2(1, 1)), f.x), f.y); }`)
      .replace('#include <map_fragment>', `
        // The edge between two surfaces: the surface map has 6 cm cells, and a soft blend of the four nearest kept
        // their staircase, only blurred — the pitch's circle, the courts' lines, the road's dashes and every bed's
        // edge showed in steps close up (client, 3 Dec). Now each surface's share of the four cells (bilinear) is cut
        // where it meets the next one's: the contour runs straight between the cell centres, as a drawn line does,
        // with a soft edge one screen pixel wide. Far away (cells smaller than a pixel) it is the old soft blend.
        vec4 baseC = texture2D(map, vMapUv);
        vec2 sz = vec2(textureSize(idMap, 0));
        vec2 p = vMapUv * sz - 0.5, f = fract(p);
        ivec2 c0 = ivec2(floor(p));
        vec3 surf = vec3(0.0);
        surfTilt = vec2(0.0);
        // the texture's sharpness (mip level) comes from how fast the ground position changes across the screen,
        // worked out once here, outside the loop and the choice of surface. Left to texture() inside that choice the
        // GPU guessed it per 2×2 pixels, wrongly where the surface changes, and grass, paving and sand sparkled with
        // every small move of the camera
        vec2 wp = vWPos.xz, gx = dFdx(wp), gy = dFdy(wp);
        float mac = 0.0, lawnW = 0.0;   // how much of the large-scale variation this spot takes (lawns most); how much is lawn
        // each of the four nearest cells gives its own surface (share f) and its strongest neighbour (share 1 - f);
        // a surface's cover here is the bilinear blend of those shares, and the one that covers most wins, with an edge
        // one screen pixel soft
        float cid[8], cov[8], ws[4], fa[4], ia[4], ib[4];
        for (int k = 0; k < 4; k++) {
          ivec2 o = ivec2(k & 1, k >> 1);
          vec4 tx = texelFetch(idMap, clamp(c0 + o, ivec2(0), ivec2(sz) - 1), 0);
          ia[k] = floor(tx.r * 255.0 + 0.5);
          ib[k] = ${soft ? 'floor(tx.g * 255.0 + 0.5)' : 'ia[k]'};
          fa[k] = ${soft ? 'tx.b' : '1.0'};
          ws[k] = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y);
          cid[k] = ia[k]; cid[k + 4] = ib[k];
        }
        for (int q = 0; q < 8; q++) {
          float cv = 0.0;
          for (int k = 0; k < 4; k++) cv += ws[k] * ((ia[k] == cid[q] ? fa[k] : 0.0) + (ib[k] == cid[q] && ib[k] != ia[k] ? 1.0 - fa[k] : 0.0));
          cov[q] = cv;
        }
        vec2 cpp = vec2(length(dFdx(p)), length(dFdy(p)));   // map cells per screen pixel
        float aa = ${soft ? 'clamp(max(cpp.x, cpp.y) * 0.25, 0.004, 1.0)' : 'clamp(max(cpp.x, cpp.y), 0.04, 1.0)'};
        float wq[8], tot = 0.0;
        for (int q = 0; q < 8; q++) {
          bool dup = false;
          for (int r = 0; r < 8; r++) if (r < q && cid[r] == cid[q]) dup = true;
          float other = 0.0;
          for (int r = 0; r < 8; r++) if (cid[r] != cid[q]) other = max(other, cov[r]);
          wq[q] = dup ? 0.0 : smoothstep(-aa, aa, cov[q] - other);
          tot += wq[q];
        }
        for (int q = 0; q < 8; q++) {
          float w = wq[q] / max(tot, 1e-4);
          if (w < 0.001) continue;
          float sid = cid[q];
          float li = min(sid, ${SURFACES.length - 1}.0);
          float sc = scales[int(li)];
          vec3 d = textureGrad(details, vec3(wp / sc, li), gx / sc, gy / sc).rgb;
          ${macro ? `if (li == 7.0) {
            // a lawn photo repeated every metre shows its pattern from a few metres up: a second, turned and 3.3× larger
            // look at the same photo lightens and darkens it in clumps, so no two metres are alike
            vec2 w2 = mat2(0.8, -0.6, 0.6, 0.8) * wp / (sc * 3.3);
            vec3 d2 = textureGrad(details, vec3(w2, li), mat2(0.8, -0.6, 0.6, 0.8) * gx / (sc * 3.3), mat2(0.8, -0.6, 0.6, 0.8) * gy / (sc * 3.3)).rgb;
            d *= mix(1.0, clamp(dot(d2, vec3(0.2126, 0.7152, 0.0722)) / 0.175, 0.55, 1.6), 0.5);
          } else if (sid < ${SURFACES.length}.0) {
            // every other surface the same way, but from a blurred look (so joints and stones never double up): the
            // photo's own light and dark at 3.7× its size, turned, as a tone over it — wear, stains and fading
            mat2 tr = mat2(0.8, -0.6, 0.6, 0.8);
            vec3 d2 = textureGrad(details, vec3(tr * wp / (sc * 3.7), li), tr * gx * 14.0 / (sc * 3.7), tr * gy * 14.0 / (sc * 3.7)).rgb;
            vec3 dm = textureLod(details, vec3(0.5, 0.5, li), 12.0).rgb;
            const vec3 Lw = vec3(0.2126, 0.7152, 0.0722);
            d *= mix(1.0, clamp(dot(d2, Lw) / max(dot(dm, Lw), 1e-3), 0.72, 1.32), 0.55);
          }` : ''}
          vec3 nn = textureGrad(normalsArr, vec3(wp / sc, li), gx / sc, gy / sc).rgb * 2.0 - 1.0;
          bool known = sid < ${SURFACES.length}.0;
          surf += (known ? d : baseC.rgb) * w;
          surfTilt += (known ? nn.xy * relief[int(li)] : vec2(0.0)) * w;
          mac += (li == 7.0 || li == 14.0 ? 1.0 : known ? 0.35 : 0.0) * w;
          lawnW += (li == 7.0 ? 1.0 : 0.0) * w;
        }
        ${macro ? `// real ground is never one colour: lawns have lighter, drier patches and greener hollows, paving weathers
        // and stains unevenly — two octaves of soft noise metres across, like a photo from above
        float gn = gNoise(wp / 9.0) * 0.6 + gNoise(wp / 31.0 + 7.3) * 0.4;
        vec3 mt = mix(vec3(1.0), mix(vec3(0.84, 0.88, 0.8), vec3(1.05, 1.02, 0.84), gn), mac);
        // a mown lawn: the mower lays the blades one way then the other, in bands about 1.2 m wide (light / dark as in
        // every photo of a kept lawn), a fine speckle of blade tips, and the deep green of irrigated Paspalum, not lime
        // Kept lawns here show the mower only faintly (site photos): soft bands 1.6 m wide, a few per cent. What the eye
        // reads as real grass is uneven tone — greener lush clumps a metre or two across, thinner straw-tinted patches,
        // and the photo's own blades close up
        float band = smoothstep(-0.6, 0.6, sin(dot(wp, vec2(0.6, 0.8)) * 3.14159 / 1.6));
        float clump = gNoise(wp / 1.7 + 3.7) * 0.55 + gNoise(wp / 4.3 - 1.9) * 0.45;
        float dry = smoothstep(0.55, 0.85, gNoise(wp / 6.5 + 11.0) * 0.7 + gNoise(wp / 1.3) * 0.3);
        vec3 lawnTone = mix(vec3(0.95, 0.97, 0.95), vec3(1.03, 1.04, 1.0), band);
        lawnTone *= mix(vec3(0.74, 0.84, 0.8), vec3(1.12, 1.08, 0.94), clump);
        lawnTone = mix(lawnTone, lawnTone * vec3(1.24, 1.1, 0.72), dry * 0.75);
        lawnTone *= vec3(1.05, 1.0, 0.84);   // sunlit Paspalum leans olive, not emerald
        float Ls = dot(surf, vec3(0.299, 0.587, 0.114));
        lawnTone *= mix(vec3(1.0), vec3(Ls) / max(surf, vec3(1e-3)), 0.3);   // less saturated than a painted green
        // seen low across a lawn, the eye meets the sides of the blades and the sky in them: paler and greyer
        float graze = pow(1.0 - clamp(normalize(cameraPosition - vWPos).y, 0.0, 1.0), 3.0);
        lawnTone = mix(lawnTone, lawnTone * mix(vec3(1.0), vec3(Ls) / max(surf, vec3(1e-3)), 0.35) * vec3(1.18, 1.16, 1.12), graze * 0.6);
        mt *= mix(vec3(1.0), lawnTone, lawnW);
        surf *= mt;` : ''}
        float far = smoothstep(45.0, 220.0, length(vWPos - cameraPosition));
        // far off the painted map takes over, keeping the large-scale variation (a flat painted green read as fake)
        surf = mix(surf, baseC.rgb${macro ? ' * mix(vec3(1.0), mt, 0.8)' : ''}, far * 0.8);
        surfTilt *= 1.0 - smoothstep(30.0, 160.0, length(vWPos - cameraPosition));
        diffuseColor.rgb *= surf;`)
      // the relief: tilt the surface's facing by the texture's normal (the ground lies flat, x east and z south)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          vec3 wn = normalize(inverseTransformDirection(normal, viewMatrix));
          wn = normalize(wn + vec3(surfTilt.x, 0.0, -surfTilt.y) * 0.9);
          normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
        }`);
  };
  // the shader text depends on these: each combination needs its own program
  m.customProgramCacheKey = () => `ground-${soft ? 1 : 0}-${macro ? 1 : 0}`;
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
