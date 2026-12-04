// Real people (client, 2 Dec 2026: «the people's shapes are wrong and their movements are bad — get real 3D people from
// the internet»). Scanned-quality avatars from Microsoft Rocketbox (MIT licence, assets/people/LICENSE.txt): men in a
// thobe with a red shemagh or a white ghutra, women in a black abaya and hijab, boys and girls, and players. Every
// movement is motion capture: walking, standing, looking round, listening, talking, pointing the way, clapping,
// cheering, taking a photo, working at a table, sitting at a table or on a chair.
//
// Desktop only. assets/people/*.bin are baked by nhc/_bake/bake.html: per avatar the skinned mesh and its skeleton,
// per set (m/f) the clips as local bone rotations. Here the bones are posed for every frame of every clip once (a few
// milliseconds) into a float texture; the vertex shader skins each instance from it, so a whole crowd costs one draw
// call per avatar and material. Same interface as people.js makePeople (pose / commit / limit / step / size / count).

const BASE = 'assets/people/';
const AVATARS = {
  thobeRed: { file: 'Male_Adult_19', set: 'm' }, thobeWhite: { file: 'Male_Adult_21', set: 'm' },
  abaya: { file: 'Female_Adult_10', set: 'f' },
  boy1: { file: 'Male_Child_01', set: 'm' }, boy2: { file: 'Male_Child_02', set: 'm' },
  girl1: { file: 'Female_Child_01', set: 'f' }, girl2: { file: 'Female_Child_02', set: 'f' },
  player1: { file: 'Sports_Male_02', set: 'm' }, player2: { file: 'Sports_Male_04', set: 'm' },
};
let READY = null, RESOLVED = null;

function unpack(buf) {
  const dv = new DataView(buf), jl = dv.getUint32(0, true);
  const meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, jl)));
  const at = 4 + jl, out = {};
  for (const [k, v] of Object.entries(meta.views)) {
    const C = { Float32Array, Uint8Array, Uint16Array, Uint32Array, Int16Array }[v.type];
    out[k] = new C(buf.slice(at + v.offset, at + v.offset + v.length * C.BYTES_PER_ELEMENT));
  }
  return [meta, out];
}

// start loading early (main.js); makePeople uses the real people once this has resolved
export function loadRealPeople(THREE, maxAniso = 4) {
  if (READY) return READY;
  const get = (f) => fetch(BASE + f + (f.startsWith('clips') ? '?v=4' : '?v=1')).then((r) => { if (!r.ok) throw new Error(f); return r.arrayBuffer(); }).then(unpack);
  const tl = new THREE.TextureLoader();
  const tex = (f, srgb = true) => new Promise((res) => tl.load(BASE + f + '?v=1', (t) => {
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.flipY = true; t.anisotropy = maxAniso; res(t);
  }, undefined, () => res(null)));
  READY = (async () => {
    const [cm, cf] = await Promise.all([get('clips-m.bin'), get('clips-f.bin')]);
    const clips = { m: cm, f: cf };
    const avatars = {};
    await Promise.all(Object.entries(AVATARS).map(async ([key, a]) => {
      const [meta, b] = await get(a.file + '.bin');
      const mats = [...new Set(meta.parts.map((p) => p.mat))];
      const maps = {};
      await Promise.all(mats.map(async (m) => { maps[m] = await tex(`${a.file}__${m}_color.${m.endsWith('opacity') ? 'png' : 'jpg'}`); }));
      avatars[key] = { key, ...a, meta, b, maps, bones: bake(THREE, meta, b, clips[a.set]) };
    }));
    return (RESOLVED = { clips, avatars });
  })().catch((e) => { console.warn('real people not loaded, using the drawn ones', e); return null; });
  return READY;
}
export const realPeople = () => RESOLVED;

// pose the skeleton for every frame of every clip: texture rows = frames, 4 texels (a 4×4 matrix) per bone
function bake(THREE, meta, b, [cl, cd]) {
  const NB = meta.bones.length, F = cl.frames;
  const data = new Float32Array(F * NB * 16);
  const local = Array.from({ length: NB }, () => new THREE.Matrix4()), world = Array.from({ length: NB }, () => new THREE.Matrix4());
  const rootParent = new THREE.Matrix4().fromArray(meta.rootParent);
  const inv = Array.from({ length: NB }, (_, i) => new THREE.Matrix4().fromArray(b.inv, i * 16));
  const q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), m = new THREE.Matrix4();
  const ratio = b.rest[1] * 0.01 / cl.hipY;   // a child's hips are lower: the clip's height of the pelvis is scaled
  // the hands' places for every frame too, so a racket or a flag can be put in a hand (right, then left)
  const iR = meta.bones.indexOf('Bip01_R_Hand'), iL = meta.bones.indexOf('Bip01_L_Hand'), hands = new Float32Array(F * 32);
  // and where the pelvis and the feet are (x y z, metres at scale 1), so a seated child can be set onto a real seat
  const iP = Math.max(0, meta.bones.indexOf('Bip01_Pelvis')), iFL = meta.bones.indexOf('Bip01_L_Foot'), iFR = meta.bones.indexOf('Bip01_R_Foot');
  const pelvis = new Float32Array(F * 3), feet = new Float32Array(F);
  for (let f = 0; f < F; f++) {
    for (let i = 0; i < NB; i++) {
      const r = i * 10, o = (f * NB + i) * 4;
      q.set(cd.q[o] / 32767, cd.q[o + 1] / 32767, cd.q[o + 2] / 32767, cd.q[o + 3] / 32767).normalize();
      if (i === 0) p.set(cd.p[f * 3] * 100, cd.p[f * 3 + 1] * 100 * ratio, cd.p[f * 3 + 2] * 100);
      else p.set(b.rest[r], b.rest[r + 1], b.rest[r + 2]);
      s.set(b.rest[r + 7], b.rest[r + 8], b.rest[r + 9]);
      local[i].compose(p, q, s);
      const par = meta.parent[i];
      world[i].multiplyMatrices(par < 0 ? rootParent : world[par], local[i]);
      m.multiplyMatrices(world[i], inv[i]);
      data.set(m.elements, (f * NB + i) * 16);
    }
    hands.set(world[iR].elements, f * 32); hands.set(world[iL].elements, f * 32 + 16);
    const e = world[iP].elements; pelvis[f * 3] = e[12]; pelvis[f * 3 + 1] = e[13]; pelvis[f * 3 + 2] = e[14];
    feet[f] = Math.min(iFL >= 0 ? world[iFL].elements[13] : 0, iFR >= 0 ? world[iFR].elements[13] : 0);
  }
  const t = new THREE.DataTexture(data, NB * 4, F, THREE.RGBAFormat, THREE.FloatType);
  t.needsUpdate = true; t.userData.hands = hands; t.userData.pelvis = pelvis; t.userData.feet = feet;
  return t;
}


// levels of detail: vertex-cluster cell in the bind space (centimetres; 0 = the full scan), and the distances
// Faces and the hijab's fine parts fall apart under clustering (a head kept 30 of its 2000 triangles), so the
// person seemed to flicker as they crossed a distance: heads stay whole until far away, only the body is lightened,
// and a person changes level only a few metres past the line (no toggling to and fro at it)
const LOD_CELLS = [0, 3.2, 7.5], LOD_NEAR = [22, 70], LOD_BAND = 0.1;
const cellFor = (mat, li) => (mat.endsWith('opacity') ? 0 : mat.endsWith('head') ? [0, 0, 1.6][li] : LOD_CELLS[li]);
// a lighter mesh over the same vertices: all vertices in one cell become its first one, collapsed triangles go
function cluster(pos, idx, cell) {
  const rep = new Int32Array(pos.length / 3).fill(-1), cells = new Map();
  for (const v of idx) {
    if (rep[v] >= 0) continue;
    const key = (Math.floor(pos[v * 3] / cell) + 512) + (Math.floor(pos[v * 3 + 1] / cell) + 512) * 1024 + (Math.floor(pos[v * 3 + 2] / cell) + 512) * 1048576;
    let r = cells.get(key); if (r === undefined) { r = v; cells.set(key, v); }
    rep[v] = r;
  }
  const out = [];
  for (let t = 0; t < idx.length; t += 3) {
    const a = rep[idx[t]], b = rep[idx[t + 1]], c = rep[idx[t + 2]];
    if (a !== b && b !== c && a !== c) out.push(a, b, c);
  }
  return new Uint32Array(out);
}

// a person's material: the scan's photo texture, skinned in the vertex shader from the bone texture
function personMaterial(THREE, A, mat, uTime) {
  const hair = mat.endsWith('opacity'), cloth = /body|keffiyeh/.test(mat);
  const material = new THREE.MeshStandardMaterial({
    map: A.maps[mat] || null, roughness: hair ? 0.7 : cloth ? 0.88 : 0.62, metalness: 0,
    side: hair || mat.endsWith('keffiyeh') ? THREE.DoubleSide : THREE.FrontSide, alphaTest: hair ? 0.45 : 0,
  });
  material.onBeforeCompile = (sh) => skinVertex(sh, A, uTime);
  material.customProgramCacheKey = () => 'realpeople-' + A.key + '-' + mat;   // one program each: shared ones mixed up the avatars' bone textures
  return material;
}

// skinning in the vertex shader from the bone texture (shared by the people and the clothes worn over them)
function skinVertex(sh, A, uTime) {
  sh.uniforms.uBones = { value: A.bones }; sh.uniforms.uPTime = uTime;
  sh.vertexShader = sh.vertexShader
    .replace('#include <common>', `#include <common>
      uniform highp sampler2D uBones; uniform float uPTime;
      attribute vec4 aSi; attribute vec4 aSw; attribute vec4 aClipA; attribute vec4 aClipB; attribute float aMixB;
      mat4 bAt(int f, int b) { return mat4(texelFetch(uBones, ivec2(b * 4, f), 0), texelFetch(uBones, ivec2(b * 4 + 1, f), 0), texelFetch(uBones, ivec2(b * 4 + 2, f), 0), texelFetch(uBones, ivec2(b * 4 + 3, f), 0)); }
      // clip = (first frame, frames, frames per second, where it is at time 0)
      mat4 skinAt(vec4 c) {
        float f = mod(c.w + uPTime * c.z, c.y); float f0 = floor(f), t = f - f0; float f1 = mod(f0 + 1.0, c.y);
        int a = int(c.x + f0), b = int(c.x + f1);
        mat4 m = mat4(0.0);
        for (int k = 0; k < 4; k++) { float w = aSw[k]; if (w > 0.0) { int j = int(aSi[k] + 0.5); m += w * ((1.0 - t) * bAt(a, j) + t * bAt(b, j)); } }
        return m;
      }`)
    .replace('#include <beginnormal_vertex>', `mat4 pSkin = skinAt(aClipA); if (aMixB > 0.001) pSkin = pSkin * (1.0 - aMixB) + skinAt(aClipB) * aMixB;
      vec3 objectNormal = normalize(mat3(pSkin) * normal);
      #ifdef USE_TANGENT
        vec3 objectTangent = vec3( tangent.xyz );
      #endif`)
    .replace('#include <begin_vertex>', 'vec3 transformed = (pSkin * vec4(position, 1.0)).xyz;');
}

/* ---------- what people wear over the scan: bibs, vests, aprons ---------- */
// A thin shell lifted off the avatar's own torso (bind space, cm), skinned with the same bones, so it moves with the
// motion capture exactly. kind 'vest': all round the chest and back from the waist to the shoulders, open at the arms
// and neck; kind 'apron': the front only, from the chest down to the knees.
const TORSO = ['Bip01_Pelvis', 'Bip01_Spine', 'Bip01_Spine1', 'Bip01_Spine2', 'Bip01_L_Clavicle', 'Bip01_R_Clavicle'];
const LEGS = ['Bip01_L_Thigh', 'Bip01_R_Thigh', 'Bip01_L_Calf', 'Bip01_R_Calf'];
function shellGeometry(THREE, A, kind) {
  const { meta, b } = A, H = meta.height * 100, N = b.pos.length / 3;
  const torso = new Set(TORSO.map((n) => meta.bones.indexOf(n))), legs = new Set(LEGS.map((n) => meta.bones.indexOf(n)));
  const bare = new Set(meta.bones.map((n, i) => (/Hand|Finger|Head|Neck|Foot|Toe|Pony/.test(n) ? i : -1)).filter((i) => i >= 0));
  const top = new Uint8Array(N);
  for (let v = 0; v < N; v++) { let bi = 0, bw = -1; for (let k = 0; k < 4; k++) if (b.sw[v * 4 + k] > bw) { bw = b.sw[v * 4 + k]; bi = b.si[v * 4 + k]; } top[v] = bi; }
  const ok = (v) => {
    const y = b.pos[v * 3 + 1], x = b.pos[v * 3], nz = b.nor[v * 3 + 2];
    if (kind === 'vest') return torso.has(top[v]) && y > 0.53 * H && y < 0.86 * H;
    if (kind === 'bisht') return !bare.has(top[v]) && y > 0.09 * H && y < 0.81 * H;   // the troupe's brown robe: shoulders to ankles, sleeves to the wrist
    return (torso.has(top[v]) || legs.has(top[v])) && nz > 0.2 && y > 0.3 * H && y < 0.74 * H && Math.abs(x) < 0.13 * H;
  };
  const map = new Int32Array(N).fill(-1), idx = [], keep = [];
  for (const part of meta.parts) {
    if (!part.mat.endsWith('body')) continue;
    for (let t = part.i0; t < part.i0 + part.count; t += 3) {
      const tri = [b.idx[t], b.idx[t + 1], b.idx[t + 2]];
      if (!tri.every(ok)) continue;
      for (const v of tri) { if (map[v] < 0) { map[v] = keep.length; keep.push(v); } idx.push(map[v]); }
    }
  }
  if (!idx.length) return null;
  const off = kind === 'vest' ? 1.3 : kind === 'bisht' ? 1.9 : 1.7, n = keep.length;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), si = new Uint8Array(n * 4), sw = new Uint8Array(n * 4);
  keep.forEach((v, i) => {
    for (let c = 0; c < 3; c++) { nor[i * 3 + c] = b.nor[v * 3 + c]; pos[i * 3 + c] = b.pos[v * 3 + c] + b.nor[v * 3 + c] * off; }
    for (let c = 0; c < 4; c++) { si[i * 4 + c] = b.si[v * 4 + c]; sw[i * 4 + c] = b.sw[v * 4 + c]; }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));   // unused, but the program reads it: without it the GPU drew the people under the clothes from stale data
  geo.setAttribute('aSi', new THREE.BufferAttribute(si, 4));
  geo.setAttribute('aSw', new THREE.BufferAttribute(sw, 4, true));
  geo.setIndex(idx);
  return geo;
}
// prints: «منظم ORGANIZER» (the deck, p. 41) and the bib numbers 1–24, in one picture (top half: print, bottom: numbers)
let PRINTS = null;
function printsTexture(THREE) {
  if (PRINTS) return PRINTS;
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.direction = 'rtl'; x.font = '700 150px "IBM Plex Sans Arabic", sans-serif'; x.fillText('منظم', 512, 150);
  x.direction = 'ltr'; x.font = '700 84px "IBM Plex Sans Arabic", sans-serif'; x.fillText('ORGANIZER', 512, 330);
  x.font = '800 100px "IBM Plex Sans Arabic", sans-serif';
  for (let k = 0; k < 24; k++) x.fillText(String(k + 1), (k % 8) * 128 + 64, 512 + Math.floor(k / 8) * 128 + 70);
  PRINTS = new THREE.CanvasTexture(c); PRINTS.colorSpace = THREE.SRGBColorSpace; PRINTS.anisotropy = 4;
  return PRINTS;
}
// aWear = (colour, style): style 0 plain, 1 two reflective bands, 2 the organizers' bright band and back print;
// aNum = the bib number (0 none)
function wearMaterial(THREE, A, kind, uTime) {
  const H = A.meta.height * 100;
  const material = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, side: THREE.DoubleSide, map: printsTexture(THREE) });
  material.onBeforeCompile = (sh) => {
    skinVertex(sh, A, uTime);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 aWear; attribute float aNum; varying vec4 vWear; varying float vNum; varying vec3 vB, vBN;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvWear = aWear; vNum = aNum; vB = position; vBN = normal;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <map_pars_fragment>', `#include <map_pars_fragment>
        varying vec4 vWear; varying float vNum; varying vec3 vB, vBN;
        // a box of the prints picture over a patch of the back (u from the viewer's left)
        float printAt(vec2 c0, vec2 c1, vec2 x, vec2 y, bool back, inout vec3 col, vec3 ink) {
          if (back ? vBN.z > -0.35 : vBN.z < 0.35) return 0.0;
          float u = back ? (x.y - vB.x) / (x.y - x.x) : (vB.x - x.x) / (x.y - x.x), v = (vB.y - y.x) / (y.y - y.x);
          if (u < 0.0 || u > 1.0 || v < 0.0 || v > 1.0) return 0.0;
          float a = texture2D(map, mix(c0, c1, vec2(u, v))).a;
          col = mix(col, ink, a); return a;
        }`)
      .replace('#include <map_fragment>', `{
        vec3 col = vWear.rgb; float H = ${H.toFixed(1)};
        if (vWear.a > 0.5 && vWear.a < 1.5) {   // reflective bands, as on the old vests
          float y = vB.y / H;
          if (abs(y - 0.585) < 0.012 || abs(y - 0.645) < 0.012) col = vec3(0.86, 0.88, 0.9);
        }
        if (vWear.a > 1.5) {
          if (abs(vB.y / H - 0.665) < 0.011) col = vec3(0.153, 0.761, 0.431);
          // low on the back: the shemagh's tails cover the shoulders
          printAt(vec2(0.1, 0.62), vec2(0.9, 0.97), vec2(-0.075 * H, 0.075 * H), vec2(0.545 * H, 0.635 * H), true, col, vec3(1.0));
        }
        if (vNum > 0.5) {
          float k = vNum - 1.0, cx = mod(k, 8.0), cy = floor(k / 8.0);
          vec2 c0 = vec2(cx / 8.0, 0.5 - (cy + 1.0) / 8.0), c1 = c0 + vec2(0.125);
          vec3 ink = dot(vWear.rgb, vec3(0.3, 0.59, 0.11)) > 0.6 ? vec3(0.08) : vec3(1.0);
          printAt(c0, c1, vec2(-0.06 * H, 0.06 * H), vec2(0.62 * H, 0.74 * H), true, col, ink);
          printAt(c0, c1, vec2(-0.03 * H, 0.03 * H), vec2(0.7 * H, 0.76 * H), false, col, ink);
        }
        diffuseColor.rgb *= col;
      }`);
  };
  material.customProgramCacheKey = () => 'realwear-' + A.key + '-' + kind;
  return material;
}

/* ---------- the crowd ---------- */
// every crowd of a scene, shared out before each picture of it (scene.onBeforeRender runs before three.js gathers)
const CROWDS = new WeakMap();
function crowdsOf(scene) {
  let set = CROWDS.get(scene);
  if (!set) {
    set = new Set(); CROWDS.set(scene, set);
    const before = scene.onBeforeRender;
    scene.onBeforeRender = function (renderer, sc, camera, target) { before.call(this, renderer, sc, camera, target); for (const u of set) u(camera); };
  }
  return set;
}
// the organizing team's vests: safety red and supervisors dark, both with reflective bands; organizers dark green
// with the bright band and «منظم ORGANIZER» across the back
// a child on a workshop chair (event3d kidChair): the seat's top and how far behind the chair's centre the hips sit.
// Each avatar's pelvis height in the sit clip is measured from the baked frames (girl1 0.50 m, boys 0.46 m at scale 1),
// so the hips are set on the seat, a little flesh under them, the feet on the ground (client, 2026-12-04: «اصلح الاطفال
// لا يجلسون علي الكرسي انما يطفون»)
export const KID_SEAT = 0.39;
const CHAIR_HIP_BACK = 0.05, SEAT_FLESH = 0.075;
const WEAR = { safety: ['#c0222e', 1], supM: ['#2b3130', 1], supF: ['#2b3130', 1], orgM: ['#0f3a29', 2], orgF: ['#0f3a29', 2] };
export function makeRealPeople(THREE, { rnd, ground }, list, R) {
  const g = new THREE.Group();
  g.userData.noBlock = true;
  const uTime = { value: 0 };
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const seatedWho = (w) => w === 'sitM' || w === 'sitF' || w === 'kidSit';
  const people = list.map(([x, z, who, r, y0 = 0, team, number, seat], index) => {
    let av;
    if (who === 'abaya' || who === 'sitF' || who === 'orgF' || who === 'supF') av = 'abaya';
    else if (who === 'kid' || who === 'kidSit') av = rnd() < 0.45 ? pick(seat === 'chair' ? ['girl1'] : ['girl1', 'girl2']) : pick(['boy1', 'boy2']);   // at the little tables: no girl2 (her hijab and long dress read as a grown woman, client 2026-12-04)
    else if (who === 'player' || who === 'ref') av = pick(['player1', 'player2']);
    else if (who === 'heritage') av = 'thobeWhite';   // the troupe: white shmagh under the bisht, as in the client's picture
    else av = rnd() < 0.62 ? 'thobeRed' : 'thobeWhite';
    const A = R.avatars[av];
    const child = av.startsWith('boy') || av.startsWith('girl');
    const s = child ? 0.86 + rnd() * 0.2 : 0.95 + rnd() * 0.08;
    // what they wear over it: players a training bib in the team's colour with their number, referees yellow,
    // the organizing team (deck p. 41) a vest, the sellers an apron in their stand's colour
    const W = who === 'heritage' ? ['bisht', '#7b4e27', 0, 0] : who === 'player' && team ? ['vest', team, 0, number || 0] : who === 'ref' ? ['vest', '#f2cd16', 0, 0]
      : WEAR[who] ? ['vest', ...WEAR[who], 0] : (who === 'thobe' || who === 'abaya') && team ? ['apron', team, 0, 0] : null;
    return { index, x, z, who, r, y0, av, A, s, seed: rnd() * 1000, set: A.set, child, cur: null, prev: null, since: -9, inst: null, wear: W, chair: seat === 'chair' };
  });
  // instanced meshes: per avatar, per level of detail, per material. Every frame (hook below) the people in view are
  // shared out: near the camera the full scan, further away lighter versions of the same mesh (vertex clustering),
  // people out of view not at all
  const byAv = new Map();
  people.forEach((p) => { if (!byAv.has(p.av)) byAv.set(p.av, []); byAv.get(p.av).push(p); });
  const meshes = [], groups = [];
  const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), vv = new THREE.Vector3(), ss = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  for (const [key, ps] of byAv) {
    const A = R.avatars[key], { meta, b } = A;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(b.pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(b.nor, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(b.uv, 2));
    geo.setAttribute('aSi', new THREE.BufferAttribute(b.si, 4));
    geo.setAttribute('aSw', new THREE.BufferAttribute(b.sw, 4, true));
    const byMat = new Map();
    for (const part of meta.parts) { if (!byMat.has(part.mat)) byMat.set(part.mat, []); byMat.get(part.mat).push(b.idx.subarray(part.i0, part.i0 + part.count)); }
    const levels = LOD_CELLS.map(() => {
      const matrix = new THREE.InstancedBufferAttribute(new Float32Array(ps.length * 16), 16);
      const clipA = new THREE.InstancedBufferAttribute(new Float32Array(ps.length * 4), 4), clipB = new THREE.InstancedBufferAttribute(new Float32Array(ps.length * 4), 4);
      const mixB = new THREE.InstancedBufferAttribute(new Float32Array(ps.length), 1);
      [matrix, clipA, clipB, mixB].forEach((x) => x.setUsage(THREE.DynamicDrawUsage));
      return { matrix, clipA, clipB, mixB, ims: [] };
    });
    for (const [mat, pieces] of byMat) {
      const n = pieces.reduce((t, x) => t + x.length, 0), I0 = new Uint32Array(n);
      let o = 0; for (const x of pieces) { I0.set(x, o); o += x.length; }
      const material = personMaterial(THREE, A, mat, uTime);
      LOD_CELLS.forEach((_, li) => {
        const cell = cellFor(mat, li), I = cell ? cluster(b.pos, I0, cell) : I0;
        if (!I.length) return;
        const L = levels[li], gm = geo.clone();
        gm.setIndex(new THREE.BufferAttribute(b.pos.length / 3 < 65536 ? new Uint16Array(I) : I, 1));
        gm.setAttribute('aClipA', L.clipA); gm.setAttribute('aClipB', L.clipB); gm.setAttribute('aMixB', L.mixB);
        const im = new THREE.InstancedMesh(gm, material, ps.length);
        im.instanceMatrix = L.matrix; im.count = 0;
        im.frustumCulled = false; im.castShadow = false; im.receiveShadow = true;
        L.ims.push(im); g.add(im);
      });
    }
    groups.push({ ps, levels });
  }
  // the clothes: one instanced shell per avatar and kind, filled each frame with the people in view who wear it
  const wears = new Map(), cW = new THREE.Color();
  for (const p of people) {
    if (!p.wear) continue;
    const key = p.av + '|' + p.wear[0];
    let w = wears.get(key);
    if (!w) {
      const geo0 = shellGeometry(THREE, p.A, p.wear[0]);
      if (!geo0) continue;
      w = { n: 0, cap: 0, geo0, A: p.A, kind: p.wear[0], list: [] }; wears.set(key, w);
    }
    w.list.push(p); p.wearW = w;
    cW.set(p.wear[1]); p.wearV = [cW.r, cW.g, cW.b, p.wear[2]]; p.wearN = p.wear[3];
  }
  for (const w of wears.values()) {
    const n = w.list.length, geo = w.geo0;
    const att = (k, size) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * size), size); a.setUsage(THREE.DynamicDrawUsage); geo.setAttribute(k, a); return a; };
    w.clipA = att('aClipA', 4); w.clipB = att('aClipB', 4); w.mixB = att('aMixB', 1); w.wearA = att('aWear', 4); w.numA = att('aNum', 1);
    w.im = new THREE.InstancedMesh(geo, wearMaterial(THREE, w.A, w.kind, uTime), n);
    w.im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); w.im.count = 0;
    w.im.frustumCulled = false; w.im.castShadow = false; w.im.receiveShadow = true;
    g.add(w.im);
  }
  // Sharing the people out to the meshes, for each picture, before three.js gathers what to draw: it sends the
  // instance data to the GPU while it gathers, so doing this later (as at first, from a mesh drawn first) drew every
  // picture with the previous picture's share-out, and people swapped, vanished and came back for a frame whenever
  // the camera moved or somebody came into view (client, 3 Dec: «some people disappear and appear»).
  const frustum = new THREE.Frustum(), pv = new THREE.Matrix4(), sph = new THREE.Sphere(new THREE.Vector3(), 1.3);
  let limitN = Infinity;
  const shown = () => { for (let o = g; o; o = o.parent) if (!o.visible) return false; return true; };
  const update = (camera) => {
    if (!g.parent || !shown()) return;
    uTime.value = performance.now() / 1000;
    if (transit.size) {
      for (const p of transit) { if (uTime.value - p.since >= FADE && uTime.value - (p.uSince ?? -9) >= 0.35) transit.delete(p); place(p, ...p.last); }
      shadeIm.instanceMatrix.needsUpdate = true;
    }
    pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); frustum.setFromProjectionMatrix(pv);
    const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z;
    for (const w of wears.values()) w.n = 0;
    for (const { ps, levels } of groups) {
      const slot = levels.map(() => 0);
      for (const p of ps) {
        if (p.index >= limitN) continue;
        sph.center.set(p.M[12], p.M[13] + 0.9, p.M[14]);
        if (!frustum.intersectsSphere(sph)) continue;
        const d = Math.hypot(p.M[12] - cx, p.M[13] - cy, p.M[14] - cz);
        // each line moves a little away from the level the person is on now: they cross it only clearly past it
        const was = p.li ?? -1, at = (b) => LOD_NEAR[b] * (was < 0 ? 1 : was > b ? 1 - LOD_BAND : 1 + LOD_BAND);
        const li = d < at(0) ? 0 : d < at(1) ? 1 : 2;
        p.li = li;
        const L = levels[li], k = slot[li]++;
        L.matrix.array.set(p.M, k * 16); L.clipA.array.set(p.cA, k * 4); L.clipB.array.set(p.cB, k * 4); L.mixB.array[k] = p.mx;
        const w = p.wearW;
        if (w) {
          const j = w.n++;
          w.im.instanceMatrix.array.set(p.M, j * 16); w.clipA.array.set(p.cA, j * 4); w.clipB.array.set(p.cB, j * 4); w.mixB.array[j] = p.mx;
          w.wearA.array.set(p.wearV, j * 4); w.numA.array[j] = p.wearN;
        }
      }
      levels.forEach((L, li) => {
        for (const im of L.ims) { im.count = slot[li]; im.visible = slot[li] > 0; }   // an empty level is not drawn at all (it was still a draw call)
        if (slot[li]) { L.matrix.needsUpdate = L.clipA.needsUpdate = L.clipB.needsUpdate = L.mixB.needsUpdate = true; }
      });
    }
    for (const w of wears.values()) {
      w.im.count = w.n; w.im.visible = w.n > 0;
      if (w.n) w.im.instanceMatrix.needsUpdate = w.clipA.needsUpdate = w.clipB.needsUpdate = w.mixB.needsUpdate = w.wearA.needsUpdate = w.numA.needsUpdate = true;
    }
  };
  // a mesh that is never seen finds the scene on the first picture and joins this crowd to the scene's pre-render list
  const hook = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3)),
    new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }));
  hook.frustumCulled = false; hook.renderOrder = -1e9;
  hook.onBeforeRender = (renderer, scene, camera) => {
    if (scene.isScene && !crowdsOf(scene).has(update)) { crowdsOf(scene).add(update); update(camera); }
  };
  g.add(hook);
  // a soft contact shadow under each standing person (moves with them)
  const shadeTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
  })();
  const shadeIm = new THREE.InstancedMesh(new THREE.CircleGeometry(0.36, 14).rotateX(-Math.PI / 2).translate(0, 0.02, 0),
    new THREE.MeshBasicMaterial({ map: shadeTex, color: '#000', transparent: true, opacity: 0.38, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }), people.length);
  shadeIm.frustumCulled = false; shadeIm.instanceMatrix.setUsage(THREE.DynamicDrawUsage); g.add(shadeIm);

  /* ---------- clips ---------- */
  const clipOf = (set, key) => R.clips[set][0].clips.find((c) => c.key === key) || R.clips.m[0].clips.find((c) => c.key === key);
  const hipRatio = (p) => p.A.b.rest[1] * 0.01 / R.clips[p.set][0].hipY;
  // a person's step in metres (phase goes on by pi for every step): from the walk clip, at this person's size
  const stepOf = (p) => clipOf(p.set, 'walk').stride / 2 * hipRatio(p) * p.s;
  // which clip a mode is, and how strongly (amount) it shows over standing. The light end of a gesture is shown as
  // the gesture faintly over standing, so a gesture coming and going never jumps from one clip to the other
  const IDLES = ['idle', 'idle2', 'look', 'wait'];
  const idleOf = (p) => IDLES[Math.floor(p.seed) % (p.child ? 3 : 4)];
  const DIRECT = new Set(['tray', 'wave', 'invite', 'pointL', 'docs', 'work', 'nod', 'laugh', 'excited', 'stretch', 'shake', 'crouch', 'cheer2', 'idle2', 'wait', 'look', 'idle', 'ready', 'kick', 'forehand', 'listen']);
  const modeClip = (p, mode, amount) => {
    if (seatedWho(p.who)) return mode === 'clap' && amount > 0.03 ? ['clap', 'sit'] : mode === 'talk' && amount > 0.3 || mode === 'gesture' ? ['gesture', 'sit'] : [p.who === 'kidSit' && !p.chair ? 'rest' : 'sit', null];   // a child on a chair sits as on a chair, not on the ground
    switch (mode) {
      case 'walk': case 'carry': return ['walk', idleOf(p)];
      case 'talk': return amount > 0.03 ? ['talk', 'listen'] : ['listen', null];
      case 'point': return amount > 0.03 ? ['point', idleOf(p)] : [idleOf(p), null];
      case 'clap': return amount > 0.03 ? ['clap', idleOf(p)] : [idleOf(p), null];
      case 'photo': return amount > 0.03 ? ['photo', idleOf(p)] : [idleOf(p), null];
      case 'dance': return ['cheer', null];
      case 'hold': case 'swing': return ['hold', null];
      case 'sit': case 'gesture': return ['gesture', null];
      case 'rest': return ['rest', null];
      default:
        if (DIRECT.has(mode)) return amount > 0.03 || amount === 0 ? [mode, amount > 0 && amount < 0.7 ? (mode === 'kick' || mode === 'forehand' ? 'ready' : idleOf(p)) : null] : [idleOf(p), null];
        return [idleOf(p), null];
    }
  };
  const T = () => performance.now() / 1000;
  const shade = new THREE.Matrix4();
  const FADE = 0.4;
  const ease = (k) => k * k * (3 - 2 * k);
  const put = (arr, c, at) => { arr[0] = c.start; arr[1] = c.frames; arr[2] = c.fps; arr[3] = at; };
  // a looping clip runs on the common clock, each person at their own point of it (so a crowd is never in step, and
  // the same clip met again carries on where it is); a one-off movement (a kick, a swing) starts at its first frame
  const loopAt = (p, c) => (p.seed * 7 + c.start * 0.37) % c.frames;
  const onceAt = (c, now) => (((-now * c.fps) % c.frames) + c.frames) % c.frames;
  // what the person shows now, kept so the next movement can fade out of it (a walk is frozen mid-step)
  const shownOf = (p, now) => {
    const takeB = p.mx > 0.5, src = takeB ? p.cB : p.cA, key = takeB ? p.bKey : p.aKey;
    const out = Float32Array.from(src);
    if (out[2] > 0 && LOCO[key]) { out[3] = ((out[3] + now * out[2]) % out[1] + out[1]) % out[1]; out[2] = 0; }
    return [out, key];
  };
  const begin = (p, key, now) => {
    if (p.cur === key) return;
    [p.pA, p.pKey] = p.cur ? shownOf(p, now) : [null, null];
    p.cur = key; p.since = now; p.onceAt = null;
  };
  // the second clip: during a fade what was shown before, then the clip under the gesture, eased in
  const under = (p, now, key, w) => {
    const fade = Math.min(1, (now - p.since) / FADE);
    if (fade < 1 && p.pA) { p.cB.set(p.pA); p.bKey = p.pKey; p.mx = Math.max(1 - ease(fade), p.pKey === key ? w : 0); if (p.pKey === key) p.uSince = -1e9; return; }
    if (!key || w <= 0.001) { p.mx = 0; p.bKey = null; return; }
    if (p.bKey !== key) { p.bKey = key; p.uSince = now; }
    const c = clipOf(p.set, key);
    if (LOCO[key]) { p.cB[0] = c.start; p.cB[1] = c.frames; p.cB[2] = 0; p.cB[3] = p.u * c.frames; } else put(p.cB, c, loopAt(p, c));
    p.mx = w * ease(Math.min(1, (now - p.uSince) / 0.35));
  };
  // walking and running by themselves: the steps follow the ground actually covered (planted feet never slide), and
  // the gait follows the speed: a stroll, a walk, a jog, a run, each change blended at the same point of the stride
  const LOCO = { walk: 1, stroll: 1, jog: 1, run: 1, carryWalk: 1 };
  const GAITS = [['stroll', 0, 0.8], ['walk', 0.8, 2.0], ['jog', 2.0, 3.4], ['run', 3.4, 99]];
  const strideOf = (p, key) => clipOf(p.set, key).stride / 2 * hipRatio(p) * p.s;
  const go = (p, x, z, now) => {
    const dt = now - (p.gt ?? -9), d = Math.hypot(x - (p.gx ?? x), z - (p.gz ?? z));
    p.gx = x; p.gz = z; p.gt = now;
    if (dt > 0.6 || d > 2.5) { p.gv = 0; p.gait = 'walk'; p.gPrev = null; return; }       // first call, or set down somewhere else
    if (dt > 1e-3) p.gv += (Math.min(9, d / dt) - p.gv) * Math.min(1, dt * 5);   // no faster than a sprint, whatever the clock does
    let gait = p.gait || 'walk';
    if (p.carrying) gait = 'carryWalk';            // a tray in both hands: a steady walk, arms still
    else {
      const [, lo, hi] = GAITS.find((g) => g[0] === gait) || GAITS[1];
      if (gait === 'carryWalk' || p.gv < lo - 0.12 || p.gv > hi + 0.12) gait = (GAITS.find((g) => p.gv >= g[1] && p.gv < g[2]) || GAITS[p.gv > 1 ? 3 : 0])[0];
    }
    if (gait !== p.gait) { p.gPrev = p.gait; p.gait = gait; p.gSince = now; }
    p.u = (((p.u || 0) + d / strideOf(p, gait) * 0.5) % 1 + 1) % 1;
  };
  // place person i; phase drives the walk (pi per step), other clips run on their own clock
  // people in the middle of a change are posed again every picture, however seldom their owner poses them
  const transit = new Set();
  const place = (p, x, y, z, r, phase, amount, mode) => {
    p.M ||= new Float32Array(16); p.cA ||= new Float32Array(4); p.cB ||= new Float32Array(4); p.mx ||= 0; p.gv ||= 0;
    const sit = seatedWho(p.who);
    const gy = ground && y > -100 ? ground(x, z) : 0;
    // a child on a little chair: feet on the ground, the chair-sitting clip puts the seat under them (CHAIR_Y, CHAIR_BACK
    // measured from the clip at a child's size); the others as before
    let chairY = 0;
    if (p.chair) {
      if (!p.sitP) {   // the pelvis of this avatar in the sit clip, averaged over the clip (metres at scale 1)
        const c = clipOf(p.set, 'sit'), P = p.A.bones.userData.pelvis; p.sitP = [0, 0, 0];
        for (let f = 0; f < c.frames; f++) for (let k = 0; k < 3; k++) p.sitP[k] += P[(c.start + f) * 3 + k] / c.frames;
      }
      const [px, py, pz] = p.sitP, sr = Math.sin(r), cr = Math.cos(r);
      x -= sr * CHAIR_HIP_BACK + (px * cr + pz * sr) * p.s; z -= cr * CHAIR_HIP_BACK + (pz * cr - px * sr) * p.s;
      chairY = KID_SEAT + SEAT_FLESH * p.s - py * p.s;
    }
    const yy = gy + (p.chair ? chairY : sit ? Math.max(0, y + 0.32) : y);
    qq.setFromAxisAngle(Y, r); vv.set(x, yy, z); ss.setScalar(p.s);
    m4.compose(vv, qq, ss); m4.toArray(p.M);
    shade.compose(vv.set(x, gy, z), qq, ss.set(p.s, sit ? 0 : p.s, p.s));
    shadeIm.setMatrixAt(p.index, shade);
    const now = T();
    if ((mode === 'go' || mode === 'gocarry') && !sit) {
      p.carrying = mode === 'gocarry';
      transit.delete(p);
      go(p, x, z, now);
      const key = p.gait || 'walk', c = clipOf(p.set, key);
      if (LOCO[p.cur]) p.cur = key; else begin(p, key, now);
      p.aKey = key; p.cA[0] = c.start; p.cA[1] = c.frames; p.cA[2] = 0; p.cA[3] = p.u * c.frames;
      const k = Math.min(1, (now - (p.gSince ?? -9)) / 0.3);
      if (now - p.since >= FADE && p.gPrev && k < 1) {    // from one gait into the next, in step
        const cp = clipOf(p.set, p.gPrev); p.cB[0] = cp.start; p.cB[1] = cp.frames; p.cB[2] = 0; p.cB[3] = p.u * cp.frames; p.bKey = p.gPrev; p.mx = 1 - ease(k);
      } else under(p, now, p.carrying ? 'tray' : idleOf(p), Math.max(0, 1 - p.gv / 0.35));   // easing off at the last steps
      shadeDirty = true;
      return;
    }
    p.gt = -9;
    const [main, below] = modeClip(p, mode, amount);
    if (main === 'walk') {
      const c = clipOf(p.set, 'walk'); p.u = ((phase / (Math.PI * 2)) % 1 + 1) % 1;
      begin(p, 'walk', now);
      p.aKey = 'walk'; p.cA[0] = c.start; p.cA[1] = c.frames; p.cA[2] = 0; p.cA[3] = p.u * c.frames;
      under(p, now, below, 1 - Math.min(1, amount * 1.6));
    } else {
      const c = clipOf(p.set, main);
      begin(p, main, now);
      if (c.once) p.onceAt ??= onceAt(c, now);
      p.aKey = main; put(p.cA, c, c.once ? p.onceAt : loopAt(p, c));
      under(p, now, below, below ? Math.max(0, 1 - Math.min(1, amount * 1.4)) : 0);
    }
    if (now - p.since < FADE || now - (p.uSince ?? -9) < 0.35) { transit.add(p); p.last = [x, y, z, r, phase, amount, mode]; }
    shadeDirty = true;
  };
  let shadeDirty = false;
  people.forEach((p) => place(p, p.x, p.y0, p.z, p.r, p.seed, 0, 'still'));
  g.userData.count = people.length;
  g.userData.step = (i) => stepOf(people[i]);
  // where person i's hand is now (0 right, 1 left): its matrix in the world, as the shader poses it
  const hA = new THREE.Matrix4(), hB = new THREE.Matrix4(), hM = new THREE.Matrix4();
  g.userData.clipOf = (i, key) => clipOf(people[i].set, key);
  g.userData.handAt = (i, side, out) => {
    const p = people[i]; if (!p.M) return null;
    const arr = p.mx > 0.5 ? p.cB : p.cA, H = p.A.bones.userData.hands, now = T();
    const f = (((arr[3] + now * arr[2]) % arr[1]) + arr[1]) % arr[1], f0 = Math.floor(f), k = f - f0, f1 = (f0 + 1) % arr[1];
    hA.fromArray(H, (arr[0] + f0) * 32 + side * 16); hB.fromArray(H, (arr[0] + f1) * 32 + side * 16);
    for (let e = 0; e < 16; e++) hA.elements[e] += (hB.elements[e] - hA.elements[e]) * k;
    return out.multiplyMatrices(hM.fromArray(p.M), hA);
  };
  g.userData.clipTime = (i, key) => { const c = clipOf(people[i].set, key); return c ? c.frames / c.fps : 0; };
  g.userData.has = (key) => !!R.clips.m[0].clips.find((c) => c.key === key);
  g.userData.size = (i) => people[i].s;
  g.userData.pose = (i, x, y, z, r, phase = 0, amount = 0, mode = 'walk') => place(people[i], x, y, z, r, phase, amount, mode);
  g.userData.commit = () => { if (shadeDirty) shadeIm.instanceMatrix.needsUpdate = true; shadeDirty = false; };
  g.userData.commit();
  g.userData.limit = (n) => { limitN = n; shadeIm.count = Math.min(n, people.length); };
  g.userData.real = true; g.userData.people = people;   // for checks (?debug)
  return g;
}
