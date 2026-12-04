// Where visitors may walk (client, 2026-11-28: nobody walks into things). The old walking picture only knew the
// drawing, so the obstacles are read from the model itself: seen from above, everything that stands between 0.3 and
// 1.6 m above the ground under it (trunks, shrubs, poles, bins, benches, kiosks, trucks, cars, fences, desks, the
// theatre steps) closes the half-metre cell it touches. Surfaces still come from the walking picture.
//   walk: { w, h, px, x0, z0, cost }  →  { grid (cost per cell, 0 = closed), solid (1 = something stands there) }

import { OUTLINE, LANE } from './fitness-court.js?v=32';

const SUB = 4;   // the view from above is four times finer than the walking cells: thin posts are not missed

export function carveWalk(api, walk, ev, eventGroup, keepOut = []) {
  const { THREE, renderer, scene, yAt, amphi, park } = api;
  const W = walk.w, H = walk.h, PXM = walk.px, grid = walk.cost.slice();
  const width = W / PXM, depth = H / PXM;
  const each = (box, f) => {
    const i0 = Math.max(0, Math.floor((box[0] - walk.x0) * PXM)), i1 = Math.min(W - 1, Math.ceil((box[2] - walk.x0) * PXM));
    const j0 = Math.max(0, Math.floor((box[1] - walk.z0) * PXM)), j1 = Math.min(H - 1, Math.ceil((box[3] - walk.z0) * PXM));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) f(j * W + i, walk.x0 + (i + 0.5) / PXM, walk.z0 + (j + 0.5) / PXM);
  };
  const bounds = (pts) => { const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]); return [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)]; };
  const inside = (pts, x, z) => { let c = false; for (let i = 0, k = pts.length - 1; i < pts.length; k = i++) { const [ax, az] = pts[i], [bx, bz] = pts[k]; if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) c = !c; } return c; };
  const fill = (pts, value) => each(bounds(pts), (k, x, z) => { if (inside(pts, x, z)) grid[k] = value; });
  const rect = (x, z, w, d, a, grow = 0) => { const c = Math.cos(a), s = Math.sin(a); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [x + c * u * (w / 2 + grow) - s * v * (d / 2 + grow), z + s * u * (w / 2 + grow) + c * v * (d / 2 + grow)]); };

  /* ---------- surfaces rebuilt since the drawing ---------- */
  if (OUTLINE) fill(OUTLINE, 70);        // the fitness court's rubber floor
  if (LANE) fill(LANE, 0);               // the parking lane behind it
  /* ---------- places that belong to their players ---------- */
  const games = ev.items.some((i) => i.t === 'pitchGate');
  if (park?.pitch && !games) fill(rect(park.pitch.x, park.pitch.z, park.pitch.w, park.pitch.l, park.pitch.angle, 0.6), 0);
  if (park?.pitch && games) {
    // the games ground: walkable inside, its fence closed all round but for the gate
    const P = park.pitch, ca = Math.cos(P.angle), sa = Math.sin(P.angle), on = (u, v) => [P.x + ca * u - sa * v, P.z + sa * u + ca * v];
    fill(rect(P.x, P.z, P.w, P.l, P.angle, 0), 66);
    const hw = P.w / 2 + 0.3, hl = P.l / 2 + 0.3, corners = [[-hw, -hl], [hw, -hl], [hw, hl], [-hw, hl]];
    for (let k = 0; k < 4; k++) {
      const [u1, v1] = corners[k], [u2, v2] = corners[(k + 1) % 4], n = Math.ceil(Math.hypot(u2 - u1, v2 - v1) / 0.25);
      for (let s = 0; s <= n; s++) { const u = u1 + (u2 - u1) * s / n, v = v1 + (v2 - v1) * s / n; if (u > 0 && Math.abs(v) < 1.3) continue; const [x, z] = on(u, v); each([x - 0.3, z - 0.3, x + 0.3, z + 0.3], (k2, px, pz) => { if (Math.hypot(px - x, pz - z) < 0.36) grid[k2] = 0; }); }
    }
  }
  for (const c of park?.padel || []) fill(rect(c.x, c.z, 10.02, 20, c.angle, 0.4), 0);
  if (amphi) each([amphi.cx - 23, amphi.cz - 23, amphi.cx + 23, amphi.cz + 23], (k, x, z) => { if (Math.hypot(x - amphi.cx, z - amphi.cz) < 22.5) grid[k] = 0; });
  for (const [x, z, r] of keepOut) each([x - r, z - r, x + r, z + r], (k, px, pz) => { if (Math.hypot(px - x, pz - z) <= r) grid[k] = 0; });
  // tall thin walls and the gate's posts (client, 2026-12-04: visitors walked through the entrance wall): seen from above
  // a 3 m wall shows only its top, above the 0.3 – 1.6 m band read below, and its sides edge-on, so it is closed here
  for (const it of ev.items) {
    if (it.t === 'wall') fill(rect(it.x, it.z, it.len, 0.25, it.a, 0.25), 0);
    else if (it.t === 'gate') {   // posts either side of the opening, across the corridor (the corridor runs along a)
      const c = Math.cos(it.a), sn = Math.sin(it.a);
      for (const side of [-1, 1]) { const v = side * (it.w / 2 + 0.375); fill(rect(it.x - sn * v, it.z + c * v, (it.d || 1) + 0.2, 0.95, it.a, 0.15), 0); }
    }
  }

  /* ---------- what stands on the ground, seen from above ---------- */
  const solid = new Uint8Array(W * H);
  const TW = Math.min(W * SUB, renderer.capabilities.maxTextureSize), TH = Math.round(TW * H / W);
  // the height of the ground itself (the lawn mound rises more than a metre and must not count as an obstacle)
  const gw = Math.ceil(width), gh = Math.ceil(depth), heights = new Uint8Array(gw * gh * 4);
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) heights[(j * gw + i) * 4] = Math.max(0, Math.min(255, Math.round(((yAt ? yAt(walk.x0 + i + 0.5, walk.z0 + j + 0.5) : 0) + 1) * 100)));
  const ground = new THREE.DataTexture(heights, gw, gh); ground.magFilter = ground.minFilter = THREE.LinearFilter; ground.needsUpdate = true;
  const stencil = new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide, fog: false, toneMapped: false });
  stencil.onBeforeCompile = (sh) => {
    sh.uniforms.uGround = { value: ground };
    sh.uniforms.uArea = { value: new THREE.Vector4(walk.x0, walk.z0, gw, gh) };
    sh.vertexShader = 'varying vec3 vAt;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      vec4 atWorld = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        atWorld = instanceMatrix * atWorld;
      #endif
      vAt = (modelMatrix * atWorld).xyz;`);
    sh.fragmentShader = 'uniform sampler2D uGround;\nuniform vec4 uArea;\nvarying vec3 vAt;\n' + sh.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      float land = texture2D(uGround, (vAt.xz - uArea.xy) / uArea.zw).r * 2.55 - 1.0;
      if (vAt.y < land + 0.3 || vAt.y > land + 1.6) discard;`);
  };
  const camera = new THREE.OrthographicCamera(-width / 2, width / 2, depth / 2, -depth / 2, 0.1, 40);
  camera.position.set(walk.x0 + width / 2, 20, walk.z0 + depth / 2);
  camera.up.set(0, 0, -1); camera.lookAt(walk.x0 + width / 2, 0, walk.z0 + depth / 2); camera.updateMatrixWorld();
  const target = new THREE.WebGLRenderTarget(TW, TH, { depthBuffer: true });
  // hide what is not an obstacle: people and cars that move, the other event, flat overlays, points and lines
  const hidden = [], shown = [];
  const hide = (o) => { if (o.visible) { o.visible = false; hidden.push(o); } };
  const force = (o) => { if (o && !o.visible) { o.visible = true; shown.push(o); } };
  force(eventGroup);
  for (const [name, layer] of Object.entries(api.layers || {})) {
    if (name === 'route' || name === 'pools' || name === 'traffic' || (name.startsWith('event-') && layer !== eventGroup)) hide(layer);
  }
  scene.traverse((o) => {
    if (o.userData?.noBlock || o.isPoints || o.isSprite || o.isLine) hide(o);
    else if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; if (m && m.transparent && (m.depthWrite === false || m.opacity < 0.35)) hide(o); }
  });
  const keep = { over: scene.overrideMaterial, back: scene.background, fog: scene.fog, target: renderer.getRenderTarget(), color: renderer.getClearColor(new THREE.Color()), alpha: renderer.getClearAlpha(), shadows: renderer.shadowMap.enabled };
  const picture = new Uint8Array(TW * TH * 4);
  try {
    scene.overrideMaterial = stencil; scene.background = null; scene.fog = null; renderer.shadowMap.enabled = false;
    renderer.setRenderTarget(target); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
    renderer.readRenderTargetPixels(target, 0, 0, TW, TH, picture);
  } finally {
    scene.overrideMaterial = keep.over; scene.background = keep.back; scene.fog = keep.fog; renderer.shadowMap.enabled = keep.shadows;
    renderer.setRenderTarget(keep.target); renderer.setClearColor(keep.color, keep.alpha);
    hidden.forEach((o) => { o.visible = true; }); shown.forEach((o) => { o.visible = false; });
    target.dispose(); stencil.dispose(); ground.dispose(); api.dirty();
  }
  for (let y = 0; y < TH; y++) {
    const j = Math.min(H - 1, Math.floor((TH - 1 - y) * H / TH));      // the picture's first row is the south edge
    for (let x = 0; x < TW; x++) if (picture[(y * TW + x) * 4] > 127) solid[j * W + Math.min(W - 1, Math.floor(x * W / TW))] = 1;
  }
  for (let k = 0; k < W * H; k++) if (solid[k]) grid[k] = 0;
  // thin fences that a view from above can miss give their lines (userData.blockLines: [ax, az, bx, bz])
  const others = new Set(Object.entries(api.layers || {}).filter(([n, l]) => n.startsWith('event-') && l !== eventGroup).map(([, l]) => l));
  const ofOther = (o) => { for (let p = o; p; p = p.parent) if (others.has(p)) return true; return false; };   // another event's fences
  scene.traverse((o) => {
    if (o.userData?.blockLines && ofOther(o)) return;
    for (const [ax, az, bx, bz] of o.userData?.blockLines || []) {
      const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.2);
      for (let s = 0; s <= n; s++) {
        const x = ax + (bx - ax) * s / n, z = az + (bz - az) * s / n;
        each([x - 0.3, z - 0.3, x + 0.3, z + 0.3], (k, px, pz) => { if (Math.hypot(px - x, pz - z) < 0.4) { grid[k] = 0; solid[k] = 1; } });
      }
    }
  });

  /* ---------- keep to the middle: the cells right against something cost more ---------- */
  const open = grid.slice();
  for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) {
    const k = j * W + i; if (!open[k]) continue;
    if (!open[k - 1] || !open[k + 1] || !open[k - W] || !open[k + W]) grid[k] = Math.min(255, Math.round(open[k] * 1.5));
  }
  /* ---------- drop the pockets nobody can reach ---------- */
  const label = new Int32Array(W * H), sizes = [0], queue = new Int32Array(W * H);
  for (let s = 0; s < W * H; s++) {
    if (!grid[s] || label[s]) continue;
    const id = sizes.length; let head = 0, tail = 0; queue[tail++] = s; label[s] = id;
    while (head < tail) {
      const k = queue[head++], i = k % W;
      for (const n of [i > 0 ? k - 1 : -1, i < W - 1 ? k + 1 : -1, k - W, k + W]) if (n >= 0 && n < W * H && grid[n] && !label[n]) { label[n] = id; queue[tail++] = n; }
    }
    sizes.push(tail);
  }
  const main = sizes.indexOf(Math.max(...sizes));
  for (let k = 0; k < W * H; k++) if (grid[k] && label[k] !== main) grid[k] = 0;
  return { grid, solid };
}
