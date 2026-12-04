// The camera's own look, after the scene is drawn (desktop only; phones draw straight to the screen):
//  - ambient occlusion: the soft darkening where things meet the ground, in corners and under trees, read from the
//    depth picture (no second drawing of the scene), at half size and smoothed without crossing edges;
//  - glow round bright lights (strong at night, a hint by day);
//  - the film response (ACES, as before), a colour grade toward the site photos (warm desert light, soft contrast),
//    a faint vignette and a fine grain that also hides banding in the sky.
// The scene is drawn into a high-precision, antialiased picture first, so nothing loses sharpness.

const VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

const AO = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D tDepth;
uniform mat4 proj, projInv;
uniform vec2 res;        // size of this (half-size) picture
uniform float strength;
float depthAt(vec2 uv) { return texture2D(tDepth, uv).r; }
vec3 viewPos(vec2 uv, float z) { vec4 p = projInv * vec4(uv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
vec3 viewAt(vec2 uv) { return viewPos(uv, depthAt(uv)); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main() {
  float z = depthAt(vUv);
  if (z >= 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec3 P = viewPos(vUv, z);
  // the surface's facing, from the nearer neighbour on each axis (so edges of objects don't smear it)
  vec2 px = 1.0 / res;
  vec3 r = viewAt(vUv + vec2(px.x, 0.0)) - P, l = P - viewAt(vUv - vec2(px.x, 0.0));
  vec3 u = viewAt(vUv + vec2(0.0, px.y)) - P, dn = P - viewAt(vUv - vec2(0.0, px.y));
  vec3 dx = abs(r.z) < abs(l.z) ? r : l, dy = abs(u.z) < abs(dn.z) ? u : dn;
  vec3 N = normalize(cross(dx, dy));
  float dist = -P.z;
  float R = clamp(dist * 0.018, 0.35, 2.6);                       // metres: contact shade close up, broad far away
  float rpx = R * proj[1][1] * 0.5 * res.y / dist;                // that radius on screen, in pixels
  rpx = clamp(rpx, 2.0, 90.0);
  float a0 = ign(gl_FragCoord.xy) * 6.2831853, occ = 0.0;
  const int S = 14;
  for (int i = 0; i < S; i++) {
    float t = (float(i) + 0.5) / float(S);
    float ang = a0 + float(i) * 2.399963;                          // golden-angle spiral
    vec2 off = vec2(cos(ang), sin(ang)) * rpx * t * t / res;
    vec3 Q = viewAt(vUv + off), v = Q - P;
    // a height bias in metres that grows with distance (depth precision), so flat walls and floors never self-shade
    float vv = dot(v, v), h = dot(v, N) - (0.02 + dist * 0.003), vn = h / sqrt(vv + 1e-6);
    float fall = clamp(1.0 - vv / (R * R), 0.0, 1.0);
    occ += max(0.0, vn - 0.06) * fall;
  }
  occ /= float(S);
  float ao = 1.0 - occ * strength;
  ao = mix(1.0, ao, 1.0 - smoothstep(250.0, 600.0, dist));          // fades out far away
  gl_FragColor = vec4(vec3(clamp(ao, 0.0, 1.0)), 1.0);
}`;

// smooths the occlusion, but only among pixels at a similar depth (no grey halos round people and posts)
const BLUR = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D tAO, tDepth;
uniform vec2 dir, res;
uniform float near, far;
float lin(float z) { float n = z * 2.0 - 1.0; return 2.0 * near * far / (far + near - n * (far - near)); }
void main() {
  float d0 = lin(texture2D(tDepth, vUv).r);
  float sum = 0.0, wsum = 0.0;
  for (int i = -4; i <= 4; i++) {
    vec2 uv = vUv + dir * float(i) / res;
    float d = lin(texture2D(tDepth, uv).r);
    float w = exp(-float(i * i) / 10.0) * exp(-abs(d - d0) / (0.02 * d0 + 0.05) * 2.0);
    sum += texture2D(tAO, uv).r * w; wsum += w;
  }
  gl_FragColor = vec4(vec3(sum / wsum), 1.0);
}`;

// bright parts (soft knee), for the glow
const BRIGHT = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D tColor;
uniform float threshold, exposure;
void main() {
  vec3 c = texture2D(tColor, vUv).rgb * exposure;
  float l = max(c.r, max(c.g, c.b));
  float k = clamp((l - threshold) / max(l, 1e-4), 0.0, 1.0);
  gl_FragColor = vec4(min(c * k, vec3(40.0)), 1.0);
}`;
// a 13-tap-like down step (four bilinear taps round the centre + the centre)
const DOWN = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 texel;
void main() {
  vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
  c += texture2D(tSrc, vUv + texel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + texel * vec2(1.0, -1.0)).rgb;
  c += texture2D(tSrc, vUv + texel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + texel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c / 8.0, 1.0);
}`;
// up step: a tent filter of the smaller picture, added onto this level
const UP = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc, tBase;
uniform vec2 texel;
void main() {
  vec3 c = texture2D(tSrc, vUv + texel * vec2(-1.0, 0.0)).rgb + texture2D(tSrc, vUv + texel * vec2(1.0, 0.0)).rgb;
  c += texture2D(tSrc, vUv + texel * vec2(0.0, -1.0)).rgb + texture2D(tSrc, vUv + texel * vec2(0.0, 1.0)).rgb;
  c = c * 0.25;
  gl_FragColor = vec4(texture2D(tBase, vUv).rgb + c, 1.0);
}`;

const FINAL = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D tColor, tAO, tBloom;
uniform float exposure, bloom, aoOn, time, night;
uniform vec2 res;
// ACES filmic, as three.js does it (the same response as before, so the colours keep their balance)
vec3 RRTAndODTFit(vec3 v) { vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
vec3 aces(vec3 c) {
  const mat3 IN = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
  const mat3 OUT = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
  c *= exposure / 0.6; c = IN * c; c = RRTAndODTFit(c); c = OUT * c; return clamp(c, 0.0, 1.0);
}
vec3 toSRGB(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main() {
  vec3 c = texture2D(tColor, vUv).rgb;
  float ao = mix(1.0, texture2D(tAO, vUv).r, aoOn);
  c *= ao;
  c += texture2D(tBloom, vUv).rgb * bloom;
  c = aces(c);
  // grade: the photos' warm desert light, slightly softer blacks, a touch less saturation in the greens
  float L = dot(c, vec3(0.2126, 0.7152, 0.0722));
  vec3 warm = mix(vec3(1.025, 1.0, 0.955), vec3(0.97, 0.99, 1.04), night);
  c *= warm;
  c = mix(vec3(L), c, mix(1.04, 1.02, night));
  c = mix(c, c * c * (3.0 - 2.0 * c), mix(0.22, 0.08, night));   // a gentle S-curve: daylight contrast, as the photos
  c = c * 0.985 + 0.004;                                     // a little haze in the blacks, as a real lens
  // vignette
  vec2 q = vUv - 0.5; c *= 1.0 - dot(q, q) * 0.32;
  c = toSRGB(clamp(c, 0.0, 1.0));
  c += (ign(gl_FragCoord.xy + fract(time) * 97.0) - 0.5) / 255.0 * 1.6;   // grain / dither
  gl_FragColor = vec4(c, 1.0);
}`;

export function createPost(THREE, renderer, scene, camera) {
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene(), qc = new THREE.Camera();
  quad.frustumCulled = false; qs.add(quad);
  const mat = (fs, uniforms) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false });
  const rt = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...o });

  let W = 0, H = 0, main, aoA, aoB, levels = [];
  const mAO = mat(AO, { tDepth: { value: null }, proj: { value: new THREE.Matrix4() }, projInv: { value: new THREE.Matrix4() }, res: { value: new THREE.Vector2() }, strength: { value: 2.6 } });
  const mBlur = mat(BLUR, { tAO: { value: null }, tDepth: { value: null }, dir: { value: new THREE.Vector2() }, res: { value: new THREE.Vector2() }, near: { value: 1 }, far: { value: 1000 } });
  const mBright = mat(BRIGHT, { tColor: { value: null }, threshold: { value: 3 }, exposure: { value: 1 } });
  const mDown = mat(DOWN, { tSrc: { value: null }, texel: { value: new THREE.Vector2() } });
  const mUp = mat(UP, { tSrc: { value: null }, tBase: { value: null }, texel: { value: new THREE.Vector2() } });
  const mFinal = mat(FINAL, { tColor: { value: null }, tAO: { value: null }, tBloom: { value: null }, exposure: { value: 1 }, bloom: { value: 0.05 }, aoOn: { value: 1 }, time: { value: 0 }, night: { value: 0 }, res: { value: new THREE.Vector2() } });
  let nightOn = false;

  function setSize(w, h) {
    w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h));
    if (w === W && h === H) return;
    W = w; H = h;
    main?.dispose(); aoA?.dispose(); aoB?.dispose(); levels.forEach((l) => { l.a.dispose(); l.b.dispose(); });
    const depth = new THREE.DepthTexture(w, h); depth.type = THREE.FloatType;   // 32-bit depth: the AO reads positions from it
    main = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4, depthTexture: depth, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    const hw = Math.ceil(w / 2), hh = Math.ceil(h / 2);
    aoA = rt(hw, hh, { type: THREE.UnsignedByteType }); aoB = rt(hw, hh, { type: THREE.UnsignedByteType });
    levels = [];
    let lw = hw, lh = hh;
    for (let k = 0; k < 6; k++) { levels.push({ a: rt(lw, lh), b: rt(lw, lh), w: lw, h: lh }); lw = Math.max(2, Math.ceil(lw / 2)); lh = Math.max(2, Math.ceil(lh / 2)); }
  }
  const pass = (m, target) => { quad.material = m; renderer.setRenderTarget(target); renderer.render(qs, qc); };

  function render(t = 0) {
    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    setSize(size.x, size.y);
    const tm = renderer.toneMapping, exposure = renderer.toneMappingExposure;
    // the scene, in linear light (three skips tone mapping when drawing into a picture)
    renderer.setRenderTarget(main); renderer.render(scene, camera);
    renderer.toneMapping = THREE.NoToneMapping;
    // occlusion at half size, then smoothed across and down
    mAO.uniforms.tDepth.value = main.depthTexture;
    mAO.uniforms.proj.value.copy(camera.projectionMatrix); mAO.uniforms.projInv.value.copy(camera.projectionMatrixInverse);
    mAO.uniforms.res.value.set(aoA.width, aoA.height);
    pass(mAO, aoA);
    Object.assign(mBlur.uniforms, {}); mBlur.uniforms.tDepth.value = main.depthTexture; mBlur.uniforms.res.value.set(aoA.width, aoA.height);
    mBlur.uniforms.near.value = camera.near; mBlur.uniforms.far.value = camera.far;
    mBlur.uniforms.tAO.value = aoA.texture; mBlur.uniforms.dir.value.set(1, 0); pass(mBlur, aoB);
    mBlur.uniforms.tAO.value = aoB.texture; mBlur.uniforms.dir.value.set(0, 1); pass(mBlur, aoA);
    // glow: bright parts, then down and back up the chain
    mBright.uniforms.tColor.value = main.texture; mBright.uniforms.exposure.value = exposure;
    mBright.uniforms.threshold.value = nightOn ? 1.1 : 2.6;
    pass(mBright, levels[0].a);
    for (let k = 1; k < levels.length; k++) { mDown.uniforms.tSrc.value = levels[k - 1].a.texture; mDown.uniforms.texel.value.set(1 / levels[k - 1].w, 1 / levels[k - 1].h); pass(mDown, levels[k].a); }
    let src = levels[levels.length - 1].a;
    for (let k = levels.length - 2; k >= 0; k--) { mUp.uniforms.tSrc.value = src.texture; mUp.uniforms.tBase.value = levels[k].a.texture; mUp.uniforms.texel.value.set(1 / levels[k + 1].w, 1 / levels[k + 1].h); pass(mUp, levels[k].b); src = levels[k].b; }
    // to the screen
    Object.assign(mFinal.uniforms.tColor, { value: main.texture });
    mFinal.uniforms.tAO.value = aoA.texture; mFinal.uniforms.tBloom.value = src.texture;
    mFinal.uniforms.exposure.value = exposure; mFinal.uniforms.bloom.value = nightOn ? 0.16 : 0;   // daylight has no lamps: sun glints on small white parts bloomed into white stars (client, 3 Dec)
    mFinal.uniforms.time.value = t; mFinal.uniforms.night.value = nightOn ? 1 : 0; mFinal.uniforms.res.value.set(W, H);
    pass(mFinal, null);
    renderer.toneMapping = tm;
  }
  return { render, setNight(on) { nightOn = on; }, setAO(on) { mFinal.uniforms.aoOn.value = on ? 1 : 0; }, uniforms: { ao: mAO.uniforms, final: mFinal.uniforms } };
}
