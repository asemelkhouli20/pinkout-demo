// What really lies around the drawn plan: the roads, traced from the satellite view of the site (Google Maps,
// 2026-11-28) and laid in the model's own metres, and open desert. The satellite pixels were matched to the plan with
// four known points (both padel courts, the pitch, the sales center): they agree within about 2 m there; further
// out, expect 5-15 m. Where a road leaves the plan, its line continues the plan's own road (the highway's central
// reservation is the plan's, extended). Only the roads, the two car parks and the one villa district that is really
// there are shown; nothing else is invented. All of it lies a few cm under the plan, so the plan always wins.
import { fadeThin } from './paint-lines.js?v=3';
import { JUNCTIONS, HIGHWAY, HW_OFFSET, hwWidth, RING, RING_OFFSET, ROUNDABOUT, NORTH_W, NORTH_E, WEST_NORTH, STREETS, PARKING, LINKS, SLIP_MERGE, APRONS, MOSQUE_LOT, smooth as smoothLine, bays } from './roads.js?v=17';

export function buildSurroundings(THREE, ctx) {
  const { R, lowY, mergeGeometries, rnd, coarse, aniso, glow } = ctx;
  const g = new THREE.Group();
  const y0 = lowY - 0.05;
  const isVoid = ctx.isVoid || (() => false);
  const inPlan = (x, z) => x > R.x0 && x < R.x1 && z > R.z0 && z < R.z1 && !isVoid(x, z);

  /* ---------- textures and materials ---------- */
  const canvasTex = (n, draw) => {
    const c = document.createElement('canvas'); c.width = c.height = n; draw(c.getContext('2d'), n);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; return t;
  };
  const sand = canvasTex(512, (x, n) => {
    x.fillStyle = '#cdb994'; x.fillRect(0, 0, n, n);
    const r = mulberry(91);
    for (let i = 0; i < 160; i++) { const c = r() < 0.5 ? '214,196,160' : '188,168,130'; x.fillStyle = `rgba(${c},0.18)`; x.beginPath(); x.ellipse(r() * n, r() * n, 20 + r() * 90, 8 + r() * 40, r() * 3, 0, 7); x.fill(); }
    for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '120,100,72' : '240,228,200'},0.25)`; x.fillRect(r() * n, r() * n, 1.2, 1.2); }
  });
  const asphalt = canvasTex(256, (x, n) => {
    x.fillStyle = '#44484d'; x.fillRect(0, 0, n, n);
    const r = mulberry(5); for (let i = 0; i < 5000; i++) { x.fillStyle = r() < 0.5 ? 'rgba(140,140,140,.3)' : 'rgba(20,20,20,.3)'; x.fillRect(r() * n, r() * n, 1.5, 1.5); }
  });
  // each layer is pushed a step further forward in the depth buffer, so none of them ever flickers
  const layer = (color, k, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.93, polygonOffset: true, polygonOffsetFactor: -k * 0.12, polygonOffsetUnits: -k * 2, ...extra });
  const MAT = {
    shoulder: [layer('#bfae8d', 1), 0.004], road: [layer('#ffffff', 2, { map: asphalt }), 0.008], junction: [layer('#ffffff', 3, { map: asphalt }), 0.011],
    mark: [layer('#e9e5dc', 4), 0.017], kerb: [layer('#cfc6b4', 4), 0.019], soil: [layer('#9a7b58', 5), 0.021], green: [layer('#566a34', 6), 0.024],
    channel: [layer('#8c8468', 2), 0.01], channelBed: [layer('#4a5140', 3), 0.014], verge: [layer('#c3b290', 2), 0.006],
    markTop: [layer('#eeeae0', 7), 0.028], kerbTop: [layer('#d6cdb9', 6), 0.025], greenTop: [layer('#566a34', 8), 0.031],
    lot: [layer('#b4a58c', 3), 0.0115], lotMark: [layer('#d9ceb6', 5), 0.018], yard: [layer('#c6b9a0', 4), 0.0135],
    merge: [layer('#ffffff', 9, { map: asphalt }), 0.030], mergeMark: [layer('#eeeae0', 10), 0.034], paving: [layer('#cdc1a8', 2), 0.012],
  };
  const parts = Object.fromEntries(Object.keys(MAT).map((k) => [k, []]));

  const sandM = new THREE.MeshStandardMaterial({ map: sand, roughness: 1 });
  sand.repeat.set(5000 / 36, 5000 / 36);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(5000, 5000).rotateX(-Math.PI / 2).translate(0, y0 - 0.01, 0), sandM);
  ground.receiveShadow = true; g.add(ground);

  // The plan always wins. These layers lie a few cm under it and use depth offsets among themselves, which at a slant
  // could lift them over the plan's own roads; so inside the plan (outside its blank areas) they are not drawn at all.
  const outsidePlan = (m) => {
    if (!ctx.voidTex) return m;
    m.onBeforeCompile = (sh) => {
      sh.uniforms.cutMap = { value: ctx.voidTex };
      sh.uniforms.cutBox = { value: new THREE.Vector4(R.x0, R.z0, R.x1 - R.x0, R.z1 - R.z0) };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vCut;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvec4 cutP = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\ncutP = instanceMatrix * cutP;\n#endif\nvCut = (modelMatrix * cutP).xz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vCut; uniform sampler2D cutMap; uniform vec4 cutBox;')
        // cut only where the plan covers this point AND a metre around it: the layer stays tucked under the plan's edge,
        // so no slit opens between the two when seen at a slant
        .replace('void main() {', 'void main() {\n  vec2 cutUv = (vCut - cutBox.xy) / cutBox.zw;\n  vec2 cutIn = 1.2 / cutBox.zw;\n  if (all(greaterThan(cutUv, cutIn)) && all(lessThan(cutUv, 1.0 - cutIn))\n    && texture2D(cutMap, cutUv + vec2(cutIn.x, 0.0)).r < 0.5 && texture2D(cutMap, cutUv - vec2(cutIn.x, 0.0)).r < 0.5\n    && texture2D(cutMap, cutUv + vec2(0.0, cutIn.y)).r < 0.5 && texture2D(cutMap, cutUv - vec2(0.0, cutIn.y)).r < 0.5) discard;');
    };
    m.customProgramCacheKey = () => 'outside-plan-tucked';
    return m;
  };
  Object.values(MAT).forEach(([m]) => outsidePlan(m));
  // the painted lines fade once thinner than a pixel, so they never flash as the camera moves (paint-lines.js)
  for (const k of ['mark', 'markTop', 'lotMark', 'mergeMark']) fadeThin(MAT[k][0], 0.13);

  /* ---------- ribbons along a smoothed line ---------- */
  const smooth = (pts, step = 4) => smoothLine(THREE, pts, step);
  // a flat strip between two offsets from the line; skip(x, z) leaves gaps, dash = [on, off] in metres
  const ribbon = (kind, line, from, to, { skip = null, dash = null } = {}) => {
    const y = y0 + MAT[kind][1], pos = [], uv = [];
    for (let i = 0; i + 1 < line.length; i++) {
      const a = line[i], b = line[i + 1], mx = (a.x + b.x) / 2 + a.nx * (from + to) / 2, mz = (a.z + b.z) / 2 + a.nz * (from + to) / 2;
      if (skip?.(mx, mz)) continue;
      if (dash && (a.s % (dash[0] + dash[1])) >= dash[0]) continue;
      const at = (d, p) => (typeof d === 'function' ? d(p.x) : d);
      const q = [[a, at(from, a)], [a, at(to, a)], [b, at(from, b)], [b, at(from, b)], [a, at(to, a)], [b, at(to, b)]];
      const v = q.map(([p, d]) => [p.x + p.nx * d, p.z + p.nz * d]);
      for (const tri of [[v[0], v[1], v[2]], [v[3], v[4], v[5]]]) {
        // wind every triangle to face the sky, whichever way the line runs (a face wound downward renders black)
        if ((tri[1][1] - tri[0][1]) * (tri[2][0] - tri[0][0]) - (tri[1][0] - tri[0][0]) * (tri[2][1] - tri[0][1]) < 0) [tri[1], tri[2]] = [tri[2], tri[1]];
        for (const [x, z] of tri) { pos.push(x, y, z); uv.push(x / 8, z / 8); }
      }
    }
    if (!pos.length) return;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, k) => (k % 3 === 1 ? 1 : 0)), 3));
    parts[kind].push(geo);
  };
  const lamps = [], shrubs = [], islandPlants = [];
  const nearRound = (r) => (x, z) => Math.hypot(x - ROUNDABOUT.x, z - ROUNDABOUT.z) < r;
  // one carriageway: shoulder, kerb, asphalt, edge lines and dashed lane lines. width may depend on x
  const carriageway = (line, centre, width, lanes, opt = {}) => {
    const W = typeof width === 'function' ? width : () => width, C = typeof centre === 'function' ? centre : () => centre;
    const edge = (s, extra = 0) => (x) => C(x) + s * (W(x) / 2 + extra);
    ribbon('shoulder', line, edge(-1, 2), edge(1, 2), opt);
    ribbon('road', line, edge(-1), edge(1), opt);
    for (const s of [-1, 1]) {
      ribbon('kerb', line, edge(s, s > 0 ? 0 : 0.35), edge(s, s > 0 ? 0.35 : 0), opt);
      ribbon('mark', line, edge(s, -0.55), edge(s, -0.37), opt);
    }
    for (let k = 1; k < lanes; k++) { const d = (x) => C(x) - W(x) / 2 + 0.45 + k * (W(x) - 0.9) / lanes; ribbon('mark', line, (x) => d(x) - 0.08, (x) => d(x) + 0.08, { ...opt, dash: [3, 5] }); }
  };
  const lampRow = (line, offset, every, skip) => {
    let next = 10;
    for (const p of line) if (p.s >= next) { next += every; const x = p.x + p.nx * offset, z = p.z + p.nz * offset; if (!inPlan(x, z) && !skip?.(x, z)) lamps.push([x, z, Math.atan2(p.nx, p.nz)]); }
  };

  // the highway: a planted reservation and verges as in the plan, and the storm channel along its south-east side
  const hw = smooth(HIGHWAY), around = nearRound(ROUNDABOUT.outer - 1.5), opt = { skip: around };
  // where the highway leaves the plan's north-eastern edge (x 175) the plan's near carriageway lies 0.7 m further
  // north-west and is 1.3 m wider than the satellite line (measured on the plan picture): ease into the plan over
  // 40 m, so the road runs on at the edge with no jog and no strip of shoulder cutting across it (client, 4 Dec)
  const ease = (x) => { const u = Math.min(1, Math.max(0, x >= 175 ? 1 - (x - 175) / 40 : (x - 150) / 25)); return u * u * (3 - 2 * u); };
  for (const p of hw) { const k = ease(p.x) * 0.7; p.x += p.nx * k; p.z += p.nz * k; }
  for (const s of [-1, 1]) carriageway(hw, s > 0 ? (x) => HW_OFFSET + 0.65 * ease(x) : -HW_OFFSET, s > 0 ? (x) => hwWidth(x) + 1.3 * ease(x) : hwWidth, 3, opt);
  const inner = (s) => (x) => s * (HW_OFFSET - hwWidth(x) / 2 - 0.35);
  ribbon('green', hw, inner(-1), inner(1), opt);
  // which side of the line is the south-east one
  const midPt = hw[Math.floor(hw.length / 2)], se = Math.sign(midPt.nx + midPt.nz) || 1;
  const outerEdge = (x) => HW_OFFSET + hwWidth(x) / 2 + 2;
  ribbon('verge', hw, (x) => se * outerEdge(x), (x) => se * (outerEdge(x) + 10), opt);           // south-eastern verge
  const far = { skip: nearRound(ROUNDABOUT.outer + 30) };
  const band = (a, b) => (se > 0 ? [a, b] : [-b, -a]);
  ribbon('channel', hw, ...band(34, 48), far); ribbon('channelBed', hw, ...band(37.5, 44.5), far); ribbon('kerb', hw, ...band(33.2, 34), far); ribbon('kerb', hw, ...band(48, 48.8), far);
  lampRow(hw, 0, 38, around);
  for (const p of hw) {
    if (around(p.x, p.z)) continue;
    const k = Math.round(p.s / 4);
    if (k % 2 === 0 && !inPlan(p.x, p.z)) shrubs.push([p.x + (rnd() - 0.5), p.z + (rnd() - 0.5), 0.85 + rnd() * 0.5]);
    for (const d of [se * (outerEdge(p.x) + 3 + rnd() * 5)]) {
      const x = p.x + p.nx * d, z = p.z + p.nz * d;
      if (k % 3 === 0 && !inPlan(x, z)) shrubs.push([x, z, 0.5 + rnd() * 0.8]);
    }
  }

  // the western ring road: two lanes each way round a narrow planted reservation
  const ring = smooth(RING), ringOpt = { skip: nearRound(ROUNDABOUT.outer - 1.5) };
  for (const s of [-1, 1]) carriageway(ring, s * RING_OFFSET, 8, 2, ringOpt);
  ribbon('green', ring, -1.25, 1.25, ringOpt);
  lampRow(ring, 0, 34, nearRound(ROUNDABOUT.outer + 4));
  for (const p of ring) if (Math.round(p.s / 4) % 3 === 0 && !nearRound(ROUNDABOUT.outer + 2)(p.x, p.z)) shrubs.push([p.x, p.z, 0.6 + rnd() * 0.3]);

  // the roundabout and its planted island
  const circle = (cx, cz, r, n = 128) => Array.from({ length: n + 1 }, (_, i) => { const a = i / n * Math.PI * 2; return { x: cx + Math.cos(a) * r, z: cz + Math.sin(a) * r, nx: Math.cos(a), nz: Math.sin(a), s: i / n * Math.PI * 2 * r }; });
  const rc = circle(ROUNDABOUT.x, ROUNDABOUT.z, (ROUNDABOUT.inner + ROUNDABOUT.outer) / 2), half = (ROUNDABOUT.outer - ROUNDABOUT.inner) / 2;
  ribbon('shoulder', rc, -half - 2.4, half + 2.4); ribbon('junction', rc, -half, half);
  ribbon('markTop', rc, -half + 0.4, -half + 0.6); ribbon('markTop', rc, -0.08, 0.08, { dash: [3, 4] });
  ribbon('kerbTop', circle(ROUNDABOUT.x, ROUNDABOUT.z, ROUNDABOUT.inner - 0.9), -0.9, 0.9);
  const island = new THREE.CircleGeometry(ROUNDABOUT.inner - 1.8, 96).rotateX(-Math.PI / 2).translate(ROUNDABOUT.x, y0 + 0.022, ROUNDABOUT.z);
  for (let i = 0; i < 150; i++) { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * (ROUNDABOUT.inner - 7); shrubs.push([ROUNDABOUT.x + Math.cos(a) * r, ROUNDABOUT.z + Math.sin(a) * r, 1.4 + rnd() * 1.8]); }

  // the north-eastern junction
  for (const road of [NORTH_W, NORTH_E]) { const line = smooth(road); carriageway(line, 0, 9, 2); lampRow(line, 7, 40); }

  // the western street north of the sheet, the district's streets, and the links into the car parks
  for (const side of [WEST_NORTH.southbound, WEST_NORTH.northbound]) carriageway(smooth(side.pts, 2), 0, side.w, 2);
  { const line = smooth(WEST_NORTH.median.pts, 2); ribbon('kerbTop', line, -WEST_NORTH.median.w / 2, WEST_NORTH.median.w / 2); ribbon('greenTop', line, -WEST_NORTH.median.w / 2 + 0.4, WEST_NORTH.median.w / 2 - 0.4); }
  for (const st of STREETS) carriageway(smooth(st.pts, 2), 0, st.w - 1.4, 2);
  // where the plan's southern slip joins the highway it is one paved surface with one outer edge: it covers the
  // highway's own edge line and kerb there, so nothing crosses anything
  {
    const slip = smooth(SLIP_MERGE.pts, 2);
    const hwLine = smooth(HIGHWAY, 1.5);
    const nearest = (x, z) => hwLine.reduce((b, p) => (Math.hypot(p.x - x, p.z - z) < Math.hypot(b.x - x, b.z - z) ? p : b), hwLine[0]);
    const outer = slip.map((p) => [p.x + p.nx * SLIP_MERGE.w / 2, p.z + p.nz * SLIP_MERGE.w / 2]);
    // the inner side runs along the middle of the highway's outer lane
    const inner = slip.map((p) => { const q = nearest(p.x, p.z), d = HW_OFFSET + hwWidth(q.x) / 2 - 2.3; return [q.x + q.nx * d, q.z + q.nz * d]; });
    const pos = [], uv = [], y = y0 + MAT.merge[1];
    const tri = (a, b, c) => { if ((b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) < 0) [b, c] = [c, b]; for (const [x, z] of [a, b, c]) { pos.push(x, y, z); uv.push(x / 8, z / 8); } };
    for (let i = 0; i + 1 < slip.length; i++) { tri(outer[i], inner[i], outer[i + 1]); tri(outer[i + 1], inner[i], inner[i + 1]); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, k) => (k % 3 === 1 ? 1 : 0)), 3));
    parts.merge.push(geo);
    const edgeLine = outer.map(([x, z], i) => { const a = outer[Math.max(0, i - 1)], b = outer[Math.min(outer.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { x, z, nx: -(b[1] - a[1]) / l, nz: (b[0] - a[0]) / l, s: slip[i].s }; });
    ribbon('mergeMark', edgeLine, -0.62, -0.44); ribbon('kerbTop', edgeLine, -0.1, 0.45);
  }

  // a link's own lines stop at the edge of the road it joins: they never run across that road's lanes
  const nearLine = (line, reach) => (x, z) => line.some((p) => Math.hypot(p.x - x, p.z - z) < reach(p.x));
  const onHw = nearLine(smooth(HIGHWAY, 2), (x) => HW_OFFSET + hwWidth(x) / 2 + 0.4), onRing = nearLine(smooth(RING, 2), () => RING_OFFSET + 4.4);
  const onMainRoad = (x, z) => onHw(x, z) || onRing(x, z) || nearRound(ROUNDABOUT.outer + 0.5)(x, z);
  for (const st of LINKS) { const line = smooth(st.pts, 2); if (st.bare) { ribbon('lot', line, -st.w / 2, st.w / 2); continue; } ribbon('shoulder', line, -st.w / 2 - 1.4, st.w / 2 + 1.4); ribbon('junction', line, -st.w / 2, st.w / 2); const own = { skip: onMainRoad }; for (const s of [-1, 1]) ribbon('markTop', line, s * (st.w / 2 - 0.5) - 0.08, s * (st.w / 2 - 0.5) + 0.08, own); ribbon('markTop', line, -0.07, 0.07, { ...own, dash: [2, 2.5] }); }

  for (const poly of APRONS) {
    const shape = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, -z)));
    const geo = new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2).translate(0, y0 + MAT.paving[1], 0).toNonIndexed();
    parts.paving.push(geo);
    const loop = [...poly, poly[0]];
    for (let i = 0; i + 1 < loop.length; i++) { const [ax, az] = loop[i], [bx, bz] = loop[i + 1], l = Math.hypot(bx - ax, bz - az), n = [-(bz - az) / l, (bx - ax) / l]; ribbon('kerb', [{ x: ax, z: az, nx: n[0], nz: n[1], s: 0 }, { x: bx, z: bz, nx: n[0], nz: n[1], s: l }], -0.3, 0.3); }
  }
  // car parks: asphalt with kerb, bay lines and the cars already standing there (the rest are free for the traffic)
  const cars = [], occupied = [];
  for (const [name, poly] of Object.entries(PARKING)) {
    const shape = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, -z)));
    const geo = new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2).translate(0, y0 + MAT.road[1], 0).toNonIndexed();
    const p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 8, p.getZ(i) / 8);
    const paved = name === 'mosque';
    if (paved) { geo.translate(0, MAT.lot[1] - MAT.road[1], 0); parts.lot.push(geo); } else parts.road.push(geo);
    const loop = [...poly, poly[0]];
    for (let i = 0; i + 1 < loop.length; i++) { const [ax, az] = loop[i], [bx, bz] = loop[i + 1], l = Math.hypot(bx - ax, bz - az), n = [-(bz - az) / l, (bx - ax) / l]; ribbon('kerb', [{ x: ax, z: az, nx: n[0], nz: n[1], s: 0 }, { x: bx, z: bz, nx: n[0], nz: n[1], s: l }], -0.45, 0.45); }
    for (const b of bays(poly, name === 'mosque' ? MOSQUE_LOT : null).list) {
      if (inPlan(b.x, b.z)) continue;
      const [[ax, az], [bx, bz]] = b.mark, l = Math.hypot(bx - ax, bz - az), n = [-(bz - az) / l, (bx - ax) / l];
      ribbon(paved ? 'lotMark' : 'mark', [{ x: ax, z: az, nx: n[0], nz: n[1], s: 0 }, { x: bx, z: bz, nx: n[0], nz: n[1], s: l }], -0.06, 0.06);
      // the satellite's picture of it: the rows along the south-western side nearly full, the western half busy, the east thin
      const share = !paved ? 0.34 : b.v > 244 ? 0.82 : b.u < -62 ? 0.55 : b.u < -28 ? 0.34 : 0.1;
      if (rnd() < share * (coarse ? 0.55 : 1)) { cars.push([b.x, b.z, Math.atan2(-b.nose[1], b.nose[0])]); if (name === 'mosque') occupied.push([b.x, b.z]); }
    }
  }
  g.userData.occupied = occupied;

  const sheet = (kind, poly) => {
    const geo = new THREE.ShapeGeometry(new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, -z)))).rotateX(-Math.PI / 2).translate(0, y0 + MAT[kind][1], 0).toNonIndexed();
    parts[kind].push(geo);
    poly.forEach(([ax, az], i) => { const [bx, bz] = poly[(i + 1) % poly.length], l = Math.hypot(bx - ax, bz - az) || 1, n = [-(bz - az) / l, (bx - ax) / l]; ribbon('kerb', [{ x: ax, z: az, nx: n[0], nz: n[1], s: 0 }, { x: bx, z: bz, nx: n[0], nz: n[1], s: l }], -0.18, 0.18); });
  };
  // the mosque's paved grounds carry on south of the drawing, with their own parking (satellite)
  sheet('yard', [[-100.6, 123.6], [-52, 123.6], [-64, 127.5], [-72.5, 138], [-80.5, 150], [-86, 156.5], [-89.8, 153.5], [-94.6, 142], [-100, 129.5]]);
  for (const [x0, z0, x1, z1, k] of [[-96.5, 129.5, -78, 128.5, 7], [-90.5, 142.5, -75.5, 136, 6]]) {
    const dx = (x1 - x0) / k, dz = (z1 - z0) / k, a = Math.atan2(dz, dx);
    for (let i = 0; i <= k; i++) {
      const x = x0 + dx * i, z = z0 + dz * i, ux = Math.cos(a), uz = Math.sin(a);
      ribbon('lotMark', [{ x: x - ux * 1.4 + uz * 2.3, z: z - uz * 1.4 - ux * 2.3, nx: ux, nz: uz, s: 0 }, { x: x - ux * 1.4 - uz * 2.3, z: z - uz * 1.4 + ux * 2.3, nx: ux, nz: uz, s: 4.6 }], -0.06, 0.06);
      if (i < k && i % 3 !== 1) cars.push([x, z, -a - Math.PI / 2]);
    }
  }
  const wedge = [[-87.6, 156.8], [-78.8, 159], [-81.8, 169], [-86.2, 164]];
  parts.greenTop.push(new THREE.ShapeGeometry(new THREE.Shape(wedge.map(([x, z]) => new THREE.Vector2(x, -z)))).rotateX(-Math.PI / 2).translate(0, y0 + MAT.greenTop[1], 0).toNonIndexed());
  for (let i = 0; i < 14; i++) shrubs.push([-83.5 + (rnd() - 0.5) * 3.5, 161.5 + (rnd() - 0.5) * 5, 0.5 + rnd() * 0.3]);
  gateBuilding();
  // the paved mouths where the service road, the slip lane and the car park meet
  for (const j of JUNCTIONS) {
    const geo = new THREE.ShapeGeometry(new THREE.Shape(j.fill.map(([x, z]) => new THREE.Vector2(x, -z)))).rotateX(-Math.PI / 2).translate(0, y0 + MAT.merge[1], 0).toNonIndexed();
    const p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 8, p.getZ(i) / 8);
    parts.merge.push(geo);
    for (const line of j.edges) for (let i = 1; i < line.length; i++) {
      const [ax, az] = line[i - 1], [bx, bz] = line[i], l = Math.hypot(bx - ax, bz - az) || 1, n = [-(bz - az) / l, (bx - ax) / l];
      ribbon('mergeMark', [{ x: ax, z: az, nx: n[0], nz: n[1], s: 0 }, { x: bx, z: bz, nx: n[0], nz: n[1], s: l }], -0.09, 0.09);
    }
  }


  for (const [kind, list] of Object.entries(parts)) {
    if (!list.length) continue;
    const m = new THREE.Mesh(mergeGeometries(list.map((q) => { const n = q.index ? q.toNonIndexed() : q; n.clearGroups(); return n; })), MAT[kind][0]);
    m.receiveShadow = true; m.name = `around-${kind}`; g.add(m);
  }
  const isl = new THREE.Mesh(island, MAT.green[0]); isl.receiveShadow = true; g.add(isl);

  // «بوابة ضاحية الفرسان»: the long building that spans the north-eastern boulevard at right angles (satellite, Google
  // Maps). A solid wing on the mosque's side, then a two-storey bridge on piers over the slip road and both carriageways
  function gateBuilding() {
    const A = [-62.8, 111.6], B = [-12.4, 155.1], len = Math.hypot(B[0] - A[0], B[1] - A[1]), turn = -Math.atan2(B[1] - A[1], B[0] - A[0]);
    const stone = new THREE.MeshStandardMaterial({ color: '#d3bd98', roughness: 0.85 }), band = new THREE.MeshStandardMaterial({ color: '#2f4152', roughness: 0.25, metalness: 0.4 });
    const roof = new THREE.MeshStandardMaterial({ color: '#c7b392', roughness: 0.95 }), trim = new THREE.MeshStandardMaterial({ color: '#8a6a45', roughness: 0.7 });
    const lit = glow(new THREE.MeshStandardMaterial({ color: '#e9dcc0', emissive: '#ffd9a0' }), 1.4);
    const holder = new THREE.Group(); holder.position.set(A[0], y0, A[1]); holder.rotation.y = turn; g.add(holder);
    const box = (mat, from, to, y, h, depth, z = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry((to - from) * len, h, depth), mat); m.position.set((from + to) / 2 * len, y + h / 2, z); m.castShadow = true; m.receiveShadow = true; holder.add(m); return m; };
    box(stone, 0, 0.3, 0, 11, 11); box(band, 0.02, 0.28, 3.2, 1.5, 11.12); box(band, 0.02, 0.28, 7.4, 1.5, 11.12);
    box(stone, 0.3, 1, 6.4, 4.6, 10.4); box(band, 0.31, 0.99, 7.7, 1.8, 10.52); box(lit, 0.31, 0.99, 6.42, 0.12, 10.56); box(trim, 0, 1, 11, 0.45, 11.4);
    box(roof, 0.03, 0.97, 11.45, 0.35, 8.6); for (let t = 0.08; t < 0.92; t += 0.12) box(stone, t, t + 0.045, 11.8, 0.8, 4);
    box(stone, 0.37, 0.405, 0, 6.4, 9); box(stone, 0.735, 0.765, 0, 6.4, 8); box(stone, 0.965, 1, 0, 11, 11.2);
    const c = document.createElement('canvas'); c.width = 1024; c.height = 112; const x = c.getContext('2d');
    x.fillStyle = '#6d5133'; x.fillRect(0, 0, 1024, 112); x.fillStyle = '#fff3da'; x.font = '700 68px "IBM Plex Sans Arabic", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl'; x.fillText('بوابة ضاحية الفرسان', 512, 60);
    const name = new THREE.CanvasTexture(c); name.colorSpace = THREE.SRGBColorSpace; name.anisotropy = aniso;
    const face = glow(new THREE.MeshStandardMaterial({ map: name, emissive: '#ffffff', emissiveMap: name, roughness: 0.6 }), 0.7);
    for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(14, 1.55), face); m.position.set(0.67 * len, 9.95, s * 5.3); if (s < 0) m.rotation.y = Math.PI; holder.add(m); }
  }

  /* ---------- the villa district that really stands north of the park: plain volumes ---------- */
  const o = new THREE.Object3D(), col = new THREE.Color();
  const houses = [];
  const PALETTE = ['#e2d6c2', '#e8e2d6', '#d9c7a8', '#e4dccd', '#ece6da'];
  for (const [za, zb] of [[-224.5, -202.5], [-194.5, -174]]) for (let x = -138; x + 12 <= 94; x += 14) {
    const cx = x + 6.5, cz = (za + zb) / 2;
    if (inPlan(cx, cz) || inPlan(cx, za + 2) || inPlan(cx, zb - 2) || (Math.abs(cx + 20) < 6)) continue;
    const tint = PALETTE[Math.floor(rnd() * PALETTE.length)], d = zb - za - 2;
    houses.push([cx, cz, 11.5, 7.1, d, 0, tint], [cx + (rnd() - 0.5) * 3, cz + (rnd() - 0.5) * 3, 7, 2.8, d * 0.5, 7.1, tint]);
  }
  const hm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ roughness: 0.92 }), houses.length);
  houses.forEach(([x, z, w, h, d, y, c], i) => { o.position.set(x, y0 + y, z); o.rotation.set(0, 0, 0); o.scale.set(w, h, d); o.updateMatrix(); hm.setMatrixAt(i, o.matrix); hm.setColorAt(i, col.set(c)); });
  hm.boundingSphere = null; hm.computeBoundingSphere(); g.add(hm);

  // street lights along the roads
  const lampGeo = mergeGeometries([new THREE.CylinderGeometry(0.09, 0.14, 10, 6).translate(0, 5, 0), new THREE.BoxGeometry(2.6, 0.12, 0.22).translate(0, 10, 0)].map((q) => q.deleteAttribute('uv')));
  const headGeo = mergeGeometries([-1.35, 1.35].map((x) => new THREE.BoxGeometry(0.8, 0.1, 0.26).translate(x, 9.92, 0).deleteAttribute('uv')));
  const lim = new THREE.InstancedMesh(lampGeo, new THREE.MeshStandardMaterial({ color: '#5a5f64', roughness: 0.5, metalness: 0.5 }), lamps.length);
  const him = new THREE.InstancedMesh(headGeo, glow(new THREE.MeshStandardMaterial({ color: '#f4f1e8', emissive: '#fff0cc' }), 4), lamps.length);
  lamps.forEach(([x, z, a], i) => { o.position.set(x, y0, z); o.rotation.set(0, a, 0); o.scale.setScalar(1); o.updateMatrix(); lim.setMatrixAt(i, o.matrix); him.setMatrixAt(i, o.matrix); });
  [lim, him].forEach((m) => { m.boundingSphere = null; m.computeBoundingSphere(); g.add(m); });
  // at night every lamp lays a pool of light on the road, so the roads read clearly
  const spots = [...lamps.map(([x, z]) => [x, z, 17]), ...cars.filter((_, i) => i % 9 === 0).map(([x, z]) => [x, z, 12])];
  const poolMat = new THREE.MeshBasicMaterial({ map: glowDisc(), color: '#ffdcaa', transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -9, polygonOffsetUnits: -9 });
  const pools = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), poolMat, spots.length);
  spots.forEach(([x, z, r], i) => { o.position.set(x, y0 + 0.045, z); o.rotation.set(0, 0, 0); o.scale.set(r, 1, r); o.updateMatrix(); pools.setMatrixAt(i, o.matrix); });
  outsidePlan(poolMat);
  pools.boundingSphere = null; pools.computeBoundingSphere(); pools.onBeforeRender = () => { poolMat.opacity = ctx.isNight() ? 0.5 : 0; }; g.add(pools);
  function glowDisc() {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  // low planting on the reservations and the island, and dry scrub scattered over the desert
  for (let i = 0; i < (coarse ? 250 : 700); i++) {
    const x = -700 + rnd() * 1400, z = -700 + rnd() * 1400;
    if (inPlan(x, z) || (x > -150 && x < 180 && z > -235 && z < 220) || (x > -285 && x < -95 && z > 45 && z < 230)) continue;
    if (hw.some((p, k) => k % 6 === 0 && Math.hypot(p.x - x, p.z - z) < 45) || ring.some((p, k) => k % 6 === 0 && Math.hypot(p.x - x, p.z - z) < 20) || nearRound(70)(x, z)) continue;
    shrubs.push([x, z, 0.35 + rnd() * 0.7, true]);
  }
  for (const [x, z] of islandPlants) shrubs.push([x, z, 0.55]);
  const sg = new THREE.IcosahedronGeometry(1, 0).scale(1, 0.55, 1).translate(0, 0.4, 0);
  const sm = new THREE.InstancedMesh(sg, new THREE.MeshStandardMaterial({ roughness: 1, flatShading: true }), shrubs.length);
  shrubs.forEach(([x, z, s, dry], i) => { o.position.set(x, y0, z); o.rotation.set(0, rnd() * 6.3, 0); o.scale.setScalar(s); o.updateMatrix(); sm.setMatrixAt(i, o.matrix); sm.setColorAt(i, col.setHSL(dry ? 0.12 + rnd() * 0.07 : 0.24 + rnd() * 0.05, dry ? 0.22 : 0.4, dry ? 0.34 + rnd() * 0.12 : 0.22 + rnd() * 0.1)); });
  sm.boundingSphere = null; sm.computeBoundingSphere(); g.add(sm);

  // cars in the two car parks
  const CC = ['#f2f2f0', '#c9ccd0', '#1c1d20', '#8d9196', '#e8e4da', '#24324a'];
  ctx.addCars(THREE, { parent: g, materials: ctx.carMats, mergeGeometries, lite: true, shadows: false,
    list: cars.map(([x, z, a], i) => ({ x, z, y: y0 + 0.02, rot: a, c: CC[(i * 7) % CC.length], k: i % 3 })) });

  return g;
}

function mulberry(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
