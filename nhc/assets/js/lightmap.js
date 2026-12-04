// The light the park's lamps throw at night (client, 2026-12-04: «اصلح جميع الاضاءة في المكان وكيف تهبط»).
// Before this, every lamp laid a flat glowing disc on the ground: the discs floated over rugs and people, were cut off
// where the ground rose or fell (a mound, a kerb), and added up into hard orange blots. Now every light is painted
// once into a map seen from above, and every lit surface reads that map at its own place: the light falls on the
// grass, the paving, the rugs, the people and the trees wherever they are, multiplied by their own colour, softer on
// walls than on the ground, and fading out above a few metres. Desktop only (phones keep the old discs).
//
//   const lm = createLightMap(THREE)
//   lm.add(key, [[x, z, r], …], colour, strength)   key 'park' is always on; 'event-<id>' follows that event's layer
//   lm.show(key, on); lm.setNight(on); lm.patchTree(scene)   (before the first compile: see scene.js warmUp)

export function createLightMap(THREE, { x0 = -150, z0 = -145, w = 320, h = 290, N = 2048, gain = 3.6 } = {}) {
  const c = document.createElement('canvas'); c.width = c.height = N;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.flipY = false; tex.generateMipmaps = false;
  tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  const U = { uLm: { value: tex }, uLmBox: { value: new THREE.Vector4(x0, z0, 1 / w, 1 / h) }, uLmK: { value: 0 } };
  const sets = new Map(), shown = new Set(['park']);
  const sx = N / w, sz = N / h;
  let dirty = true, night = false;

  // how a lamp lights the ground around it: a source above the ground falls off as (h² / (d² + h²))^1.5, and the edge
  // of its reach is faded so neighbouring lamps blend instead of meeting in rings
  const STOPS = Array.from({ length: 11 }, (_, i) => { const t = i / 10, hh = 0.42; return [t, Math.pow(hh * hh / (t * t + hh * hh), 1.5) * (1 - t * t) * (1 - t * t)]; });

  function draw() {
    dirty = false;
    ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, N, N);
    ctx.globalCompositeOperation = 'lighter';
    for (const [key, list] of sets) {
      if (!shown.has(key)) continue;
      for (const L of list) {
        const px = (L.x - x0) * sx, pz = (L.z - z0) * sz, R = Math.max(1.5, L.r * sx);
        const gr = ctx.createRadialGradient(px, pz, 0, px, pz, R);
        for (const [t, e] of STOPS) gr.addColorStop(t, `rgba(${L.rgb},${Math.min(1, e * L.k).toFixed(3)})`);
        ctx.fillStyle = gr; ctx.fillRect(px - R, pz - R, R * 2, R * 2);
      }
    }
    tex.needsUpdate = true;
  }

  // every lit material reads the map: the vertex shader hands over the world position, the fragment shader adds the
  // lamp light to the direct light, scaled by the surface's own diffuse colour
  const inject = (sh) => {
    if (!sh.vertexShader.includes('#include <worldpos_vertex>') || !sh.fragmentShader.includes('#include <lights_fragment_end>')) return;
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'varying vec3 vLmW;\n' + sh.vertexShader.replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
      { vec4 lmP = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
        lmP = instanceMatrix * lmP;
        #endif
        vLmW = (modelMatrix * lmP).xyz; }`);
    sh.fragmentShader = 'varying vec3 vLmW;\nuniform sampler2D uLm;\nuniform vec4 uLmBox;\nuniform float uLmK;\n' + sh.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      if (uLmK > 0.0) {
        vec2 lmUv = (vLmW.xz - uLmBox.xy) * uLmBox.zw;
        if (lmUv.x > 0.0 && lmUv.x < 1.0 && lmUv.y > 0.0 && lmUv.y < 1.0) {
          vec3 lmUp = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
          float lmFace = 0.3 + 0.7 * clamp(dot(normal, lmUp), 0.0, 1.0);    // the ground most, walls and sides less
          float lmHigh = 1.0 - smoothstep(2.5, 9.0, vLmW.y);                  // the light is near the ground
          reflectedLight.directDiffuse += material.diffuseColor * texture2D(uLm, lmUv).rgb * (uLmK * lmFace * lmHigh);
        }
      }`);
  };
  const baseKey = THREE.Material.prototype.customProgramCacheKey;
  function patch(m) {
    if (!m || m.userData.lmPatched || !(m.isMeshStandardMaterial || m.isMeshLambertMaterial || m.isMeshPhongMaterial)) return;
    m.userData.lmPatched = true;
    const prev = m.onBeforeCompile, prevKey = m.customProgramCacheKey;
    const key = prevKey === baseKey ? () => prev.toString() : () => prevKey.call(m);
    m.onBeforeCompile = function (sh, r) { prev.call(this, sh, r); inject(sh); };
    m.customProgramCacheKey = () => key() + '|lightmap';
    m.needsUpdate = true;
  }

  return {
    texture: tex,
    add(key, list, colour, strength) {
      const col = new THREE.Color(colour), rgb = `${Math.round(col.r * 255)},${Math.round(col.g * 255)},${Math.round(col.b * 255)}`;
      const arr = sets.get(key) || []; sets.set(key, arr);
      for (const [x, z, r] of list) arr.push({ x, z, r, rgb, k: strength * 1.6 });
      if (shown.has(key)) dirty = true;
    },
    show(key, on) { if (on === shown.has(key)) return; on ? shown.add(key) : shown.delete(key); dirty = true; if (night) draw(); },
    setNight(on) { night = on; U.uLmK.value = on ? gain : 0; if (on && dirty) draw(); },
    patchTree(root) { root.traverse((o) => { for (const m of [].concat(o.material || [])) patch(m); }); },
    patch,
  };
}
