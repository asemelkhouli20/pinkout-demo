// Night light around the fitness court, as in the client's night photos: the court washed bright and cool, the track
// beside the lit stone seat warm orange, warm pools at the short bollards, white light round the disc lamps and the
// uplit trees. Real lamps for each would slow the page and make the day/night switch recompile every shader, so the
// light is painted once into a map of the ground, and every material nearby adds (its own colour x that light) at
// night. Costs one texture read; the switch is only a number.

const BOX = { x: -82, z: -106, w: 78, d: 50 };   // the ground the light map covers (metres)
const K = 8;                                     // its pixels per metre

export function makeCourtLight(THREE, { court, track, lamps, bollards, uplights, seat, lawn, walks, southPath }) {
  const c = document.createElement('canvas'); c.width = BOX.w * K; c.height = BOX.d * K;
  const x = c.getContext('2d');
  const at = (a, b) => [(a - BOX.x) * K, (b - BOX.z) * K];
  const path = (P, close) => { x.beginPath(); P.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](...at(a, b))); if (close) x.closePath(); };
  const pool = (a, b, r, rgb, k) => {
    const [px, py] = at(a, b), g = x.createRadialGradient(px, py, 0, px, py, r * K);
    g.addColorStop(0, `rgba(${rgb},${k})`); g.addColorStop(0.45, `rgba(${rgb},${k * 0.5})`); g.addColorStop(1, `rgba(${rgb},0)`);
    x.fillStyle = g; x.fillRect(px - r * K, py - r * K, r * 2 * K, r * 2 * K);
  };
  x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'lighter';
  // soft washes, as bright as each surface looks in the night photos: the floodlit court, the cream path in front,
  // the lawn (dim but clearly green), the planting and the track
  x.filter = `blur(${2.2 * K}px)`;
  path(court, true); x.fillStyle = 'rgb(105,122,140)'; x.fill();
  path(lawn, true); x.fillStyle = 'rgb(46,52,36)'; x.fill();
  path(southPath, true); x.fillStyle = 'rgb(108,84,54)'; x.fill();
  path([[-40, -77.4], [-13, -78], [-13, -73], [-40, -73]], true); x.fillStyle = 'rgb(58,48,34)'; x.fill();
  x.lineJoin = 'round'; x.lineWidth = 3 * K; x.strokeStyle = 'rgb(58,50,36)';
  walks.forEach((w) => { path(w); x.stroke(); });
  path(track.filter(([a, b]) => a > -76 && b > -101)); x.strokeStyle = 'rgb(104,66,46)'; x.lineWidth = 4 * K; x.stroke();
  x.filter = 'none';
  // the floodlights over the court
  [[-33, -94], [-20, -94], [-33, -83], [-20, -83], [-26.5, -88.5]].forEach(([a, b]) => pool(a, b, 10, '170,196,232', 0.2));
  lamps.forEach(([a, b]) => pool(a, b, 9, '225,232,240', 0.34));
  bollards.forEach(([a, b]) => { pool(a, b + 0.35, 3.0, '255,176,96', 0.72); pool(a, b - 0.3, 1.7, '255,208,142', 0.4); });
  uplights.forEach(([a, b]) => pool(a, b, 2.8, '196,236,190', 0.5));
  // the light strip under the seat's cap pours onto the track
  const [[ax, az], [bx, bz]] = seat;
  for (let i = 0; i <= 14; i++) pool(ax + (bx - ax) * i / 14, az + (bz - az) * i / 14 + 0.9, 2.9, '255,140,46', 0.2);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.NoColorSpace; map.wrapS = map.wrapT = THREE.ClampToEdgeWrapping;

  const uniforms = { courtMap: { value: map }, courtBox: { value: new THREE.Vector4(BOX.x, BOX.z, BOX.w, BOX.d) }, courtNight: { value: 0 } };
  const done = new WeakSet();
  const patch = (m) => {
    if (!m || !m.isMeshStandardMaterial || done.has(m)) return;
    done.add(m);
    const before = m.onBeforeCompile, key = m.customProgramCacheKey();
    m.onBeforeCompile = (sh, renderer) => {
      before.call(m, sh, renderer);
      Object.assign(sh.uniforms, uniforms);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCourtW;')
        .replace('#include <fog_vertex>', `#include <fog_vertex>
  { vec4 courtP = vec4(transformed, 1.0);
    #ifdef USE_INSTANCING
      courtP = instanceMatrix * courtP;
    #endif
    vCourtW = (modelMatrix * courtP).xyz; }`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D courtMap; uniform vec4 courtBox; uniform float courtNight; varying vec3 vCourtW;')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  { vec2 courtUv = (vCourtW.xz - courtBox.xy) / courtBox.zw;
    if (courtNight > 0.0 && courtUv.x > 0.0 && courtUv.x < 1.0 && courtUv.y > 0.0 && courtUv.y < 1.0) {
      float reach = mix(1.0, 0.42, clamp((vCourtW.y - 0.7) / 3.5, 0.0, 1.0));
      totalEmissiveRadiance += diffuseColor.rgb * texture2D(courtMap, vec2(courtUv.x, 1.0 - courtUv.y)).rgb * (0.62 * courtNight * reach);
    } }`);
    };
    m.customProgramCacheKey = () => `${key}|court-light`;
    m.needsUpdate = true;
  };
  return {
    patch,
    patchTree: (root) => root.traverse((o) => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach(patch); }),
    setNight: (on) => { uniforms.courtNight.value = on ? 1 : 0; },
  };
}
