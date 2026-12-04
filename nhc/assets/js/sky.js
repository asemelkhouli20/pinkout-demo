// The sky, painted on the GPU: a physically plausible blue gradient with horizon haze, the sun's glow, and real-looking
// clouds (fair-weather cumulus and high cirrus, made of layered noise and lit from the sun's side), drawn once into an
// equirectangular picture whenever the sun moves. The same picture is the background and, pre-filtered, the light that
// every surface receives from the sky (scene.environment), so shade is blue-ish and bounce is warm, as outdoors.
// Values are linear (HDR); the tone mapping turns them into screen colours.

const FRAG = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform vec3 sunDir;
uniform float night;     // 0 day … 1 night
uniform float seed;
uniform float gain;      // the light picture (environment) is drawn a little dimmer than the visible sky
#define PI 3.14159265

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p, int oct) {
  float a = 0.5, s = 0.0; mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int k = 0; k < 7; k++) { if (k >= oct) break; s += a * noise(p); p = r * p * 2.03 + 11.7; a *= 0.5; }
  return s;
}
// cumulus density at a point of the cloud layer
float cumulus(vec2 p) {
  vec2 q = p + vec2(fbm(p * 0.6 + seed, 3), fbm(p * 0.6 - seed, 3)) * 1.4;   // warped, so the clouds billow
  float cov = smoothstep(0.46, 0.62, fbm(q * 0.45, 4));                         // where the clouds are (scattered)
  float d = fbm(q * 1.7, 6);                                                   // their cauliflower detail
  return clamp(cov * (0.55 + 0.75 * d) - 0.5, 0.0, 1.0) * 1.6;
}

void main() {
  float phi = (vUv.x - 0.5) * 2.0 * PI, th = (vUv.y - 0.5) * PI;
  vec3 d = vec3(cos(th) * cos(phi), sin(th), cos(th) * sin(phi));
  vec3 s = normalize(sunDir);
  float sunUp = clamp(s.y, 0.0, 1.0);
  float dusk = 1.0 - smoothstep(0.08, 0.42, sunUp);        // low sun: warmer, softer
  float h = max(d.y, 0.0);

  // the blue: deep overhead, pale and hazy at the horizon (Riyadh's dusty horizon)
  vec3 zen = mix(vec3(0.045, 0.15, 0.62), vec3(0.10, 0.16, 0.38), dusk);
  vec3 hor = mix(vec3(0.50, 0.66, 0.90), vec3(1.10, 0.74, 0.50), dusk);
  vec3 col = mix(hor, zen, pow(h, 0.5));
  col = mix(col, vec3(0.78, 0.80, 0.80), exp(-h * 22.0) * 0.45);      // dust band just above the horizon
  // the sun's glow (Mie) and a disk
  float cs = max(dot(d, s), 0.0);
  vec3 sunCol = mix(vec3(1.0, 0.93, 0.82), vec3(1.0, 0.55, 0.28), dusk);
  col += sunCol * (pow(cs, 6.0) * 0.18 + pow(cs, 60.0) * 0.6 + smoothstep(0.9995, 0.99975, cs) * 30.0) * (0.6 + dusk);
  // below the horizon: the desert's haze (the model's own ground covers most of it)
  vec3 ground = mix(vec3(0.62, 0.55, 0.43), vec3(0.45, 0.33, 0.24), dusk);
  col = mix(col, ground, smoothstep(0.0, -0.06, d.y));

  // clouds on a layer above: intersect the view ray with it
  if (d.y > 0.0) {
    vec2 p = d.xz / (d.y + 0.06) * 2.4;
    float c = cumulus(p);
    // light through the cloud: thinner towards the sun means brighter
    float toward = cumulus(p + s.xz * 0.35);
    float lit = exp(-toward * 3.2);
    vec3 cLit = mix(vec3(1.25, 1.22, 1.17), vec3(1.25, 0.86, 0.62), dusk);
    vec3 cShade = mix(vec3(0.52, 0.58, 0.70), vec3(0.45, 0.36, 0.38), dusk);
    vec3 cc = mix(cShade, cLit, lit) + sunCol * pow(cs, 8.0) * 0.5 * (1.0 - c);   // silver lining towards the sun
    float a = smoothstep(0.0, 0.42, c);   // soft edges: no stair-steps when the picture is magnified
    float fade = smoothstep(0.0, 0.25, d.y);                                     // far clouds sink into the haze
    cc = mix(hor, cc, 0.35 + 0.65 * fade);
    col = mix(col, cc, a * (0.25 + 0.75 * smoothstep(0.0, 0.08, d.y)));
    // cirrus: thin, stretched streaks high up
    vec2 cp = p * vec2(0.35, 1.6) + seed * 3.0;
    float ci = smoothstep(0.6, 0.88, fbm(cp, 5)) * smoothstep(0.05, 0.4, d.y) * 0.25;
    col = mix(col, cLit * 0.95, ci);
  }

  // night: a deep blue sky with stars and a faint glow of the city along the horizon
  vec3 nsky = mix(vec3(0.040, 0.050, 0.085), vec3(0.003, 0.006, 0.016), pow(h, 0.5));
  vec2 g = vUv * vec2(1800.0, 900.0);
  float st = hash(floor(g)); st = step(0.9965, st) * (0.4 + 0.6 * hash(floor(g) + 7.0)) * smoothstep(0.03, 0.25, d.y);
  nsky += vec3(0.8, 0.85, 1.0) * st * 0.9;
  nsky += vec3(0.10, 0.07, 0.05) * exp(-h * 14.0);
  nsky = mix(nsky, vec3(0.03, 0.03, 0.035), smoothstep(0.0, -0.06, d.y));
  col = mix(col, nsky, night);
  gl_FragColor = vec4(col * gain, 1.0);
}`;

export function createSky(THREE, renderer, { coarse }) {
  const W = coarse ? 1024 : 3072, H = W / 2;
  const make = (w = W) => {
    const rt = new THREE.WebGLRenderTarget(w, w / 2, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
    rt.texture.mapping = THREE.EquirectangularReflectionMapping;
    rt.texture.colorSpace = THREE.LinearSRGBColorSpace;
    return rt;
  };
  // the painted picture, and the cube the background is drawn from. three.js would convert an equirect background into a
  // cube by itself, but only once per texture (it caches it), so a repainted sky would never show: convert it ourselves
  const rt = make();
  const cube = new THREE.WebGLCubeRenderTarget(coarse ? 256 : 768, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const envRT = make(512);   // small: it is blurred into the environment anyway
  const mat = new THREE.ShaderMaterial({
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: FRAG,
    uniforms: { sunDir: { value: new THREE.Vector3(0.3, 0.8, 0.4) }, night: { value: 0 }, seed: { value: 3.7 }, gain: { value: 1 } },
    depthTest: false, depthWrite: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat), sc = new THREE.Scene(), cam = new THREE.Camera();
  quad.frustumCulled = false; sc.add(quad);
  const pmrem = new THREE.PMREMGenerator(renderer);
  let env = null, last = '';
  return {
    // paint the sky for this sun (and night); returns { background, environment }
    update(sunDir, night) {
      const key = `${sunDir.x.toFixed(3)},${sunDir.y.toFixed(3)},${sunDir.z.toFixed(3)},${night ? 1 : 0}`;
      if (key === last && env) return { background: cube.texture, environment: env.texture };
      last = key;
      mat.uniforms.sunDir.value.copy(sunDir); mat.uniforms.night.value = night ? 1 : 0;
      const was = renderer.getRenderTarget(), tm = renderer.toneMapping;
      renderer.toneMapping = THREE.NoToneMapping;
      mat.uniforms.gain.value = 1; renderer.setRenderTarget(rt); renderer.render(sc, cam);
      cube.fromEquirectangularTexture(renderer, rt.texture);
      mat.uniforms.gain.value = night ? 1 : 0.72; renderer.setRenderTarget(envRT); renderer.render(sc, cam);   // the sky's share of the light: less than its look, so shade keeps its depth
      renderer.setRenderTarget(was);
      renderer.toneMapping = tm;
      const old = env; env = pmrem.fromEquirectangular(envRT.texture); old?.dispose();
      return { background: cube.texture, environment: env.texture };
    },
  };
}
