// Cars on the move. Through traffic runs on the highway, the ring road and round the roundabout; visitors come in,
// drive to a free bay in the park's visitor parking or the mosque's car park, reverse in, stay a while and leave.
// Every route is built from roads.js (the same lines the roads are drawn from) or from lanes read off the plan.
// Cars keep their distance from the one ahead. Moving cars carry their own soft shadow.
// The same module draws the arrival route: moving chevrons on the road, and direction signs.
import { buildTrafficControl } from './traffic-control.js?v=4';
import { makePeople } from './people.js?v=21';
import { HIGHWAY, HW_OFFSET, RING, RING_OFFSET, ROUNDABOUT, WEST_NORTH, PARKING, PLAN_LANES, MOSQUE_LOT, lane, viaRoundabout, bays, fillet } from './roads.js?v=17';
import { carGeometry, CAR_KINDS } from './vehicles.js?v=4';

const PAINT = ['#f2f2f0', '#f2f2f0', '#c9ccd0', '#1c1d20', '#8d9196', '#5b6066', '#e8e4da', '#24324a', '#7a1f22', '#b9b2a4'];

/* ---------- the park's own visitor parking, from the wheel stops of the drawing (as tools/events.py reads them) ---------- */
export function parkBays(park) {
  const u0 = [Math.cos(0.99), Math.sin(0.99)], n0 = [-Math.sin(0.99), Math.cos(0.99)];
  const stops = [];
  for (const [x, z, a] of park.stoppers) {
    if (!(x > -110 && x < -15 && z > -65 && z < 32)) continue;
    const t = x * u0[0] + z * u0[1], o = x * n0[0] + z * n0[1];
    if (o < 34 || o > 64 || t > 12) continue;
    stops.push({ x, z, a, t, inner: o < 49 });
  }
  // the north block holds the food trucks during the events; the south block (towards the sales center) is parking
  const south = stops.filter((w) => w.t >= -18.5);
  const rows = [true, false].map((inner) => south.filter((w) => w.inner === inner).sort((p, q) => p.t - q.t));
  const out = [];
  for (const [r, row] of rows.entries()) row.forEach((w, k) => {
    const a = row[Math.max(0, k - 1)], b = row[Math.min(row.length - 1, k + 1)];
    const ang = a !== b ? Math.atan2(b.z - a.z, b.x - a.x) : w.a, n = [-Math.sin(ang), Math.cos(ang)], d = r === 0 ? 1 : -1;
    const x = w.x + n[0] * d * 2.35, z = w.z + n[1] * d * 2.35;
    out.push({ x, z, t: w.t, nose: [n[0] * d, n[1] * d], inner: r === 0 });
  });
  // the aisle runs midway between the two rows
  const outer = out.filter((b) => !b.inner);
  const aisle = out.filter((b) => b.inner).sort((p, q) => p.t - q.t).map((b) => {
    const m = outer.reduce((best, o) => (!best || Math.hypot(o.x - b.x, o.z - b.z) < Math.hypot(best.x - b.x, best.z - b.z) ? o : best), null);
    return [(b.x + m.x) / 2, (b.z + m.z) / 2, b.t];
  });
  return { list: out, aisle };      // aisle: north to south
}

export function buildRoutes(THREE, park) {
  const L = (pts, off) => lane(THREE, pts, off);
  const rev = (a) => [...a].reverse();
  // the carriageways, each in its direction of travel; `+offset` is to the right of travel
  const hwSW = viaRoundabout(L(HIGHWAY, HW_OFFSET)), hwNE = viaRoundabout(L(rev(HIGHWAY), HW_OFFSET));
  const ringIn = L(RING, RING_OFFSET), ringOut = L(rev(RING), RING_OFFSET);
  const nearest = (line, [x, z]) => line.reduce((b, p, i) => (Math.hypot(p[0] - x, p[1] - z) < Math.hypot(line[b][0] - x, line[b][1] - z) ? i : b), 0);
  const upTo = (line, pt) => line.slice(0, nearest(line, pt) + 1), from = (line, pt) => line.slice(nearest(line, pt));
  const curve = (pts) => lane(THREE, pts, 0, 1.5);
  // off the end of the ring road, round the roundabout and away south-west
  const ringToSouth = viaRoundabout([...ringIn.slice(0, -1), ...from(hwSW, [-215, 345])]);
  const through = [
    { pts: hwSW, v: 17 }, { pts: hwNE, v: 17 }, { pts: ringToSouth, v: 13 },
    { pts: viaRoundabout([...upTo(hwNE, [-230, 360]), ...ringOut.slice(2)]), v: 13 },
  ];

  /* the park's visitor parking: in from the north-east, off the highway, round the sales center, up the aisle */
  const pb = parkBays(park);
  const slipStart = PLAN_LANES.slip[0];
  const upstream = upTo(hwSW, [slipStart[0] + 26, slipStart[1] - 30]);
  const parkApproach = [...from(upstream, [330, -270]), ...curve([upstream.at(-1), ...PLAN_LANES.slip, ...PLAN_LANES.aisleFoot])];
  const toSouthHighway = from(hwSW, [-92, 199]);
  const parkLeave = [...curve(PLAN_LANES.leave), ...toSouthHighway.slice(2)];
  // up the aisle (south to north), keeping right
  const aisleUp = rev(pb.aisle);
  const lots = {
    park: {
      bays: pb.list.map((b) => ({
        ...b,
        // drive up the aisle just past the bay, then reverse in
        in() {
          const past = aisleUp.filter((q) => q[2] > b.t - 4.2).map((q) => [q[0], q[1]]);
          const stop = past.at(-1) || [b.x + b.nose[0] * 5.5, b.z + b.nose[1] * 5.5];
          const dir = [aisleUp.at(-1)[0] - aisleUp[0][0], aisleUp.at(-1)[1] - aisleUp[0][1]], l = Math.hypot(...dir);
          const beyond = [b.x + b.nose[0] * 5.7 + dir[0] / l * 3.6, b.z + b.nose[1] * 5.7 + dir[1] / l * 3.6];
          const forward = [...parkApproach, ...curve([PLAN_LANES.aisleFoot.at(-1), ...past.slice(0, -1), stop, beyond])];
          const back = curve([beyond, [b.x + b.nose[0] * 4.2 + dir[0] / l * 0.9, b.z + b.nose[1] * 4.2 + dir[1] / l * 0.9], [b.x + b.nose[0] * 2.1, b.z + b.nose[1] * 2.1], [b.x, b.z]]);
          return { forward, back };
        },
        // pull out forwards, turn down the aisle and leave
        out() {
          const down = pb.aisle.filter((q) => q[2] > b.t + 4).map((q) => [q[0], q[1]]);
          const dir = [pb.aisle.at(-1)[0] - pb.aisle[0][0], pb.aisle.at(-1)[1] - pb.aisle[0][1]], l = Math.hypot(...dir);
          const turn = [b.x + b.nose[0] * 5 + dir[0] / l * 2.6, b.z + b.nose[1] * 5 + dir[1] / l * 2.6];
          return [...curve([[b.x, b.z], [b.x + b.nose[0] * 2.8, b.z + b.nose[1] * 2.8], turn, ...down, PLAN_LANES.aisleFoot.at(-1)]), ...parkLeave];
        },
      })),
      approach: parkApproach,
    },
  };

  /* the mosque's car park: one mouth on the service road beside the mosque. In from the north by the western
     boulevard and down that road, or from the north-eastern highway, turning right into it; out down the same road,
     right onto the boulevard and round the roundabout. Nothing crosses a central reservation. */
  const lot = bays(PARKING.mosque, MOSQUE_LOT), spine = MOSQUE_LOT.spine, M = MOSQUE_LOT.mouths.east;
  // (southbound on the two-way service road keeps to its western side, northbound to its eastern side)
  const north = curve([...WEST_NORTH.southbound.pts, ...PLAN_LANES.boulevardSouth, ...PLAN_LANES.mosqueTurn, [-127.6, 86], [-120.9, 101], [-110.3, 124.5], [-103.6, 139.5], [-99.4, 148.6], [-104, 151.6], M.at]);
  // visitors from the highway: the drawing's slip to the fork, the lane south of the island, the outer road and the
  // southern slip, then right into the service road. (VIP take the other lane at the fork, to the park's own parking.)
  const slipToFork = PLAN_LANES.slip.slice(0, nearest(PLAN_LANES.slip, [82.7, -4.3]) + 1);
  const outer = PLAN_LANES.leave.slice(nearest(PLAN_LANES.leave, [-13.7, 71]), nearest(PLAN_LANES.leave, [-57, 158]) + 1);
  const ringEntry = [...from(upstream, [330, -270]), ...curve([upstream.at(-1), ...slipToFork, ...PLAN_LANES.visitorFork, ...outer,
    [-65.5, 169], [-73.5, 179], [-80, 183.8], [-84.4, 182.6], [-86, 177], [-87.2, 170], [-92.6, 154.8], [-96.8, 151], [-103, 150.4], M.at])];
  const outMouth = [-104, 152.4];
  const rejoin = from(hwSW, [-94, 201]);
  const exitRing = [...curve([outMouth, [-98.4, 154.6], [-93, 165], [-88, 176.5], [-86.6, 185], [-89.5, 192.5], rejoin[0]]), ...rejoin.slice(1)];
  const W = (u, v) => lot.toWorld(u, v);
  // only bays whose aisle meets the main lane inside the car park (the north corner is for walking in, not driving to)
  const lotHas = (x, z) => PARKING.mosque.reduce((c, [ax, az], i, P) => { const [bx, bz] = P[(i + P.length - 1) % P.length]; return (az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax ? !c : c; }, false);
  const reachable = (b) => [-2.4, 0, 2.4].every((d) => lotHas(...lot.toWorld(spine + d, b.aisleV)));
  lots.mosque = {
    bays: lot.list.filter(reachable).map((b) => ({
      ...b,
      // mouth -> the main lane -> along the bay's aisle -> reverse in
      in(fromRing) {
        const road = fromRing ? ringEntry : north;
        const heading = Math.sign(b.u - spine) || -1, beyond = W(b.u + heading * 3.8, b.aisleV);
        const su = spine - (Math.sign(b.aisleV - M.aisle) || 1) * 1.8;      // the main lane is two-way: keep right
        const forward = [...road, ...fillet([M.at, W(su, M.aisle), W(su, b.aisleV), beyond]).slice(1)];
        const back = curve([beyond, W(b.u + heading * 0.8, b.v + b.side * 4.4), W(b.u, b.v + b.side * 2), [b.x, b.z]]);
        return { forward, back };
      },
      out() {
        const away = -(Math.sign(b.u - spine) || 1), first = W(b.u + away * 3, b.aisleV);
        const su = spine - (Math.sign(M.aisle - b.aisleV) || 1) * 1.8;
        return [...curve([[b.x, b.z], W(b.u, b.v + b.side * 3.2), first]), ...fillet([first, W(su, b.aisleV), W(su, M.aisle), M.at, outMouth]).slice(1), ...exitRing.slice(1)];
      },
    })),
  };

  return { through, lots, parkApproach, parkLeave: curve(PLAN_LANES.leave), mosqueNorth: north, mosqueRing: ringEntry };
}

/* ---------- a path with distances, speeds and reverse parts ---------- */
function makePath(parts) {
  // parts: [{ pts, v, reverse }]
  const x = [], z = [], s = [], v = [], rev = [], cusps = [];
  let d = 0;
  for (const part of parts) {
    if (x.length) cusps.push(d);
    for (let i = 0; i < part.pts.length; i++) {
      const [a, b] = part.pts[i];
      if (x.length) { const step = Math.hypot(a - x.at(-1), b - z.at(-1)); if (step < 0.05 && i) continue; d += step; }
      x.push(a); z.push(b); s.push(d); v.push(typeof part.v === 'function' ? part.v(a, b) : part.v); rev.push(Boolean(part.reverse));
    }
  }
  // slow down in good time before bends and slower stretches
  for (let i = 1; i + 1 < x.length; i++) {
    const a = Math.atan2(z[i] - z[i - 1], x[i] - x[i - 1]), b = Math.atan2(z[i + 1] - z[i], x[i + 1] - x[i]);
    const turn = Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))) / Math.max(0.5, s[i + 1] - s[i]);
    if (turn > 0.015 && !rev[i]) v[i] = Math.min(v[i], Math.max(2.6, 0.5 / turn));
  }
  for (let i = x.length - 2; i >= 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] ** 2 + 2 * 3 * (s[i + 1] - s[i])));
  return { x, z, s, v, rev, cusps, length: d };
}
function sample(p, d, out) {
  let i = out.i && p.s[out.i] <= d ? out.i : 0;
  while (i + 2 < p.s.length && p.s[i + 1] < d) i++;
  const f = Math.min(1, Math.max(0, (d - p.s[i]) / ((p.s[i + 1] - p.s[i]) || 1)));
  out.i = i; out.x = p.x[i] + (p.x[i + 1] - p.x[i]) * f; out.z = p.z[i] + (p.z[i + 1] - p.z[i]) * f;
  out.dx = p.x[i + 1] - p.x[i]; out.dz = p.z[i + 1] - p.z[i]; out.v = p.v[i]; out.rev = p.rev[i];
  return out;
}

export function startTraffic(api, { mergeGeometries, rnd }) {
  const { THREE, park, kit } = api;
  const R = park.region, lowY = api.lowY;
  const routes = buildRoutes(THREE, park);
  const coarse = api.coarse;
  // on the plan, the road is at the plan's road level; outside it, on the surrounding roads a little lower
  const voidAt = (x, z) => { const V = park.voidMap; if (!V) return false; const i = Math.floor((x - R.x0) * V.pxPerMetre), j = Math.floor((z - R.z0) * V.pxPerMetre); return i >= 0 && j >= 0 && i < V.w && j < V.h && V.on[j * V.w + i] === 1; };
  const roadY = (x, z) => (x > R.x0 && x < R.x1 && z > R.z0 && z < R.z1 && !voidAt(x, z) ? lowY : lowY - 0.036) + 0.012;

  const group = kit.group('traffic');
  const cars = [];
  const MAX = coarse ? 34 : 70;

  /* ---------- drawing: one instanced mesh per car kind and material ---------- */
  const meshes = CAR_KINDS.map((_, k) => Object.entries(carGeometry(THREE, mergeGeometries, k, true)).map(([key, geo]) => {
    const im = new THREE.InstancedMesh(geo, api.carMaterials[key], MAX);
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.frustumCulled = false; im.castShadow = false; im.receiveShadow = true; im.count = 0;
    im.name = `traffic-${key}`; group.add(im);
    return [key, im];
  }));
  const shadowTex = (() => {
    const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d');
    x.filter = 'blur(9px)'; x.fillStyle = 'rgba(255,255,255,1)'; x.fillRect(14, 16, 36, 96);
    return new THREE.CanvasTexture(c);
  })();
  const shadows = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.9, 6.2).rotateX(-Math.PI / 2).rotateY(Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: shadowTex, color: '#000000', transparent: true, opacity: 0.45, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }), MAX);
  shadows.frustumCulled = false; shadows.count = 0; group.add(shadows);
  const tmp = new THREE.Object3D(), colour = new THREE.Color();
  function draw() {
    const used = CAR_KINDS.map(() => 0);
    cars.forEach((c, n) => {
      const y = roadY(c.x, c.z);
      tmp.position.set(c.x, y, c.z); tmp.rotation.set(0, c.heading, 0); tmp.updateMatrix();
      const i = used[c.kind]++;
      for (const [key, im] of meshes[c.kind]) { im.setMatrixAt(i, tmp.matrix); if (key === 'paint') im.setColorAt(i, colour.set(c.paint)); }
      tmp.position.y = y + 0.02; tmp.updateMatrix(); shadows.setMatrixAt(n, tmp.matrix);
    });
    meshes.forEach((list, k) => list.forEach(([, im]) => { im.count = used[k]; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; }));
    shadows.count = cars.length; shadows.instanceMatrix.needsUpdate = true;
  }

  /* ---------- cars ---------- */
  const headingOf = (dx, dz, reverse) => Math.atan2(-dz, dx) + (reverse ? Math.PI : 0);
  const spawn = (o) => {
    const c = { kind: Math.floor(rnd() * CAR_KINDS.length), paint: PAINT[Math.floor(rnd() * PAINT.length)], speed: 0, d: 0, stuck: 0, free: 0, hold: 0, cursor: {}, x: 0, z: 0, heading: 0, ...o };
    cars.push(c); return c;
  };
  const place = (c) => { const q = sample(c.path, c.d, c.cursor); c.x = q.x; c.z = q.z; c.heading = headingOf(q.dx, q.dz, q.rev); c.speed = q.v * 0.8; };
  const clearAt = (x, z, r = 14) => !cars.some((c) => Math.hypot(c.x - x, c.z - z) < r);

  // through traffic, already spread along the roads when the page opens
  const throughPaths = routes.through.map((t) => makePath([{ pts: t.pts, v: t.v }]));
  const THROUGH = coarse ? 12 : 28;
  const addThrough = (k, d) => {
    const path = throughPaths[k];
    const c = spawn({ role: 'through', path, route: k, d }); place(c); return c;
  };
  for (let n = 0, tries = 0; n < THROUGH && tries < 400; tries++) {
    const k = n % throughPaths.length, path = throughPaths[k], d = rnd() * path.length * 0.9, q = sample(path, d, {});
    if (Math.hypot(q.x, q.z) > 900 || !clearAt(q.x, q.z, 18)) continue;
    addThrough(k, d); n++;
  }

  // visitors: the bays they use and what each is doing
  const taken = { park: new Set(), mosque: new Set() };
  const fixed = [];          // cars the event already parked there
  const setFixed = (list) => { fixed.length = 0; fixed.push(...list); };
  const freeBay = (lot) => {
    const all = routes.lots[lot].bays.map((b, i) => [b, i]).filter(([b, i]) => !taken[lot].has(i) && !fixed.some((f) => Math.hypot(f.x - b.x, f.z - b.z) < 2.2) && !(lot === 'mosque' && b.occupied));
    return all.length ? all[Math.floor(rnd() * all.length)] : null;
  };
  const parkedLimit = { park: coarse ? 3 : 6, mosque: coarse ? 4 : 9 };
  const parkedAt = (lot, bay, i, wait) => {
    taken[lot].add(i);
    const c = spawn({ role: 'visitor', lot, bay, bayIndex: i, state: 'parked', wait });
    c.x = bay.x; c.z = bay.z; c.heading = headingOf(bay.nose[0], bay.nose[1], false); return c;
  };
  const driveIn = (lot, fromRing, skip = 0) => {
    const free = freeBay(lot);
    if (!free || cars.length >= MAX) return false;
    const [bay, i] = free, route = bay.in(fromRing);
    const limit = (x, z) => (Math.hypot(x - bay.x, z - bay.z) < 55 ? 3.4 : x > 150 || (fromRing && x < -230) ? 13 : 6.5);
    const path = makePath([{ pts: route.forward, v: limit }, { pts: route.back, v: 1.6, reverse: true }]);
    const d = path.length * skip, q = sample(path, d, {});
    if (!clearAt(q.x, q.z, 12)) return false;
    taken[lot].add(i);
    place(spawn({ role: 'visitor', lot, bay, bayIndex: i, state: 'arriving', path, d }));
    return true;
  };
  const leave = (c) => {
    const pts = c.bay.out();
    const path = makePath([{ pts, v: (x, z) => (Math.hypot(x - c.bay.x, z - c.bay.z) < 45 ? 3.2 : x < -230 || z > 150 ? 13 : 6.5) }]);
    // wait for a gap before pulling out
    const q = sample(path, 5, {});
    if (cars.some((o) => o !== c && o.state !== 'parked' && Math.hypot(o.x - q.x, o.z - q.z) < 9)) { c.wait = 2; return; }
    c.state = 'leaving'; c.path = path; c.d = 0; c.speed = 0; c.cursor = {};
  };

  function reset() {
    for (let i = cars.length - 1; i >= 0; i--) if (cars[i].role === 'visitor') cars.splice(i, 1);
    taken.park.clear(); taken.mosque.clear();
    for (const lot of ['park', 'mosque']) for (let n = 0; n < parkedLimit[lot] - 2; n++) { const f = freeBay(lot); if (f) parkedAt(lot, f[0], f[1], 8 + rnd() * 70); }
    // some are already on their way
    driveIn('park', false, 0.55); driveIn('mosque', false, 0.45); driveIn('mosque', true, 0.6);
    draw();
  }

  let nextArrival = 3, turn = 0;
  function tick(dt) {
    if (!group.visible) return;
    nextArrival -= dt;
    if (nextArrival <= 0) {
      const order = [['park', false], ['mosque', true], ['park', false], ['mosque', false]];
      const [lot, ring] = order[turn++ % order.length];
      const here = cars.filter((c) => c.lot === lot).length;
      if (here < parkedLimit[lot]) driveIn(lot, ring);
      nextArrival = 5 + rnd() * 6;
    }
    for (let i = cars.length - 1; i >= 0; i--) {
      const c = cars[i];
      if (c.state === 'parked') { c.wait -= dt; if (c.wait <= 0) leave(c); continue; }
      const q = sample(c.path, c.d, c.cursor);
      // stop and select reverse before backing into the bay
      const cusp = c.path.cusps.find((m) => m > c.d - 0.02);
      let want = q.v;
      if (cusp !== undefined && c.path.rev.at(-1) && !c.reversing) {
        const left = cusp - c.d; want = Math.min(want, Math.sqrt(Math.max(0, 2 * 2.2 * left)) + 0.15);
        if (left < 0.12) { c.reversing = true; c.hold = 0.9; c.d = cusp + 0.001; }
      }
      if (c.hold > 0) { c.hold -= dt; c.speed = 0; continue; }
      // keep a distance from whatever is ahead on the same line
      if (c.free > 0) c.free -= dt;
      else {
        const l = Math.hypot(q.dx, q.dz) || 1, fx = q.dx / l, fz = q.dz / l;
        let gap = 99;
        for (const o of cars) {
          if (o === c || o.state === 'parked') continue;
          const ax = o.x - c.x, az = o.z - c.z, along = ax * fx + az * fz;
          if (along <= 0.3 || along > 22 || Math.abs(ax * -fz + az * fx) > 2.1) continue;
          const dot = Math.cos(o.heading) * Math.cos(c.heading) + Math.sin(o.heading) * Math.sin(c.heading);
          if (dot > -0.35) gap = Math.min(gap, along);      // oncoming cars are in their own lane
        }
        if (gap < 22) want = Math.min(want, Math.max(0, (gap - 6.4) * 0.75));
      }
      c.speed += Math.max(-9 * dt, Math.min(2.6 * dt, want - c.speed));
      if (c.speed < 0.15 && want < 0.15) { c.stuck += dt; if (c.stuck > 7) { c.free = 2.5; c.stuck = 0; } } else c.stuck = 0;
      c.d += c.speed * dt;
      if (c.d >= c.path.length) {
        if (c.state === 'arriving') { c.state = 'parked'; c.reversing = false; c.wait = 30 + rnd() * 70; c.x = c.bay.x; c.z = c.bay.z; c.heading = headingOf(c.bay.nose[0], c.bay.nose[1], false); continue; }
        if (c.role === 'visitor') taken[c.lot].delete(c.bayIndex);
        cars.splice(i, 1);
        if (c.role === 'through' && cars.filter((o) => o.role === 'through').length < THROUGH) { const p = throughPaths[c.route], s = sample(p, 1, {}); if (clearAt(s.x, s.z)) addThrough(c.route, 0); }
        continue;
      }
      const n = sample(c.path, c.d, c.cursor);
      c.x = n.x; c.z = n.z;
      const target = headingOf(n.dx, n.dz, n.rev), diff = Math.atan2(Math.sin(target - c.heading), Math.cos(target - c.heading));
      c.heading += diff * Math.min(1, dt * 7);
      if (c.state === 'leaving' && c.d > 14) taken[c.lot].delete(c.bayIndex);
    }
    // keep the through roads busy
    if (cars.filter((o) => o.role === 'through').length < THROUGH && cars.length < MAX - 6) {
      const k = Math.floor(rnd() * throughPaths.length), s = sample(throughPaths[k], 1, {});
      if (clearAt(s.x, s.z, 24)) addThrough(k, 0);
    }
    draw();
  }

  return { group, tick, reset, setFixed, routes, cars, setVisible(on) { group.visible = on; } };
}

/* ---------- the arrival route: moving chevrons on the road, and signs ---------- */
export function buildRouteGuide(api, routes, { mergeGeometries }) {
  const { THREE, kit } = api;
  const g = kit.group('route');
  const R = api.park.region, lowY = api.lowY;
  const y = (x, z) => (x > R.x0 && x < R.x1 && z > R.z0 && z < R.z1 ? Math.max(lowY, api.yAt(x, z)) : lowY - 0.036) + 0.07;
  const shape = new THREE.Shape([[-1.25, -0.1], [-0.2, -0.1], [1.25, 1.5], [-0.2, 3.1], [-1.25, 3.1], [0.2, 1.5]].map(([a, b]) => new THREE.Vector2(a, b - 1.5)));
  const geo = new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2);
  const time = { value: 0 };
  // arrows laid along each route (client, 2026-11-29: tidy): the line is rounded first, every arrow points along the road
  // over a few metres (no jumps at bends), and where two routes share the road the second's arrows give way
  const laid = [];
  const smoothLine = (line) => {
    let pts = line.map((p) => p.slice());
    for (let pass = 0; pass < 3 && pts.length > 2; pass++) {
      const q = [pts[0]];
      for (let k = 0; k < pts.length - 1; k++) { const [a, b] = [pts[k], pts[k + 1]]; q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); }
      q.push(pts.at(-1)); pts = q;
    }
    return pts;
  };
  const trail = (raw, color, start, every = 7) => {
    if (!raw || raw.length < 2) return;
    const line = smoothLine(raw), cum = [0];
    for (let i = 1; i < line.length; i++) cum.push(cum[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
    const total = cum.at(-1);
    const at = (d) => { d = Math.max(0, Math.min(total, d)); let i = cum.findIndex((c) => c >= d); i = Math.max(1, i < 0 ? cum.length - 1 : i); const f = (d - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]); return [line[i - 1][0] + (line[i][0] - line[i - 1][0]) * f, line[i - 1][1] + (line[i][1] - line[i - 1][1]) * f]; };
    const list = [];
    for (let next = 1.5; next < total - 1; next += every) {
      const [x, z] = at(next), [ax, az] = at(next - 2.5), [bx, bz] = at(next + 2.5);
      if (!start(x, z)) continue;
      if (laid.some(([lx, lz, c]) => c !== color && (lx - x) ** 2 + (lz - z) ** 2 < 2.6 * 2.6)) continue;   // the other route's arrow is there
      list.push([x, z, Math.atan2(-(bz - az), bx - ax), next]); laid.push([x, z, color]);
    }
    if (!list.length) return;
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false, toneMapped: false, fog: false, polygonOffset: true, polygonOffsetFactor: -10, polygonOffsetUnits: -10, side: THREE.DoubleSide });
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = time;
      sh.vertexShader = 'attribute float aPhase;\nvarying float vPhase;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vPhase = aPhase;');
      sh.fragmentShader = 'uniform float uTime;\nvarying float vPhase;\n' + sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n gl_FragColor.a *= 0.72 + 0.28 * pow(0.5 + 0.5 * sin(uTime * 4.0 - vPhase * 0.28), 3.0);');
    };
    mat.customProgramCacheKey = () => 'route-trail';
    const own = geo.clone();
    own.setAttribute('aPhase', new THREE.InstancedBufferAttribute(new Float32Array(list.map((p) => p[3])), 1));
    const im = new THREE.InstancedMesh(own, mat, list.length), o = new THREE.Object3D();
    list.forEach(([x, z, a], i) => { o.position.set(x, y(x, z), z); o.rotation.set(0, a, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.boundingSphere = null; im.computeBoundingSphere(); im.renderOrder = 5; g.add(im);
  };
  /* the client's traffic plan: red = VIP, white = visitors. On the shared approach each keeps its own half of the
     road (VIP to the right), so the choice is already clear before the fork */
  const VIP = '#ff3b3b', VISITOR = '#f2f6ff';
  const beside = (line, side) => line.map(([x, z], i) => {
    const [ax, az] = line[Math.max(0, i - 2)], [bx, bz] = line[Math.min(line.length - 1, i + 2)], l = Math.hypot(bx - ax, bz - az) || 1;
    const k = side * 1.9 * Math.min(1, Math.max(0, (x - 76) / 16));   // the halves come together again at the fork
    return [x - (bz - az) / l * k, z + (bx - ax) / l * k];
  });
  trail(beside(routes.parkApproach, 1), VIP, (x, z) => x < 300 && z > -260);
  // and on up the aisle of the VIP parking
  trail(routes.lots.park.bays.length ? routes.lots.park.bays.reduce((a, b) => (b.t < a.t ? b : a)).in().forward.slice(routes.parkApproach.length) : [], VIP, () => true, 6);
  // the VIP way out: back round the sales center and through the opening at the island's tip
  trail(routes.parkLeave, VIP, (x, z) => x > 6 && z < 62, 6);
  trail(beside(routes.mosqueRing, -1), VISITOR, (x, z) => x < 300 && z > -260);
  trail(routes.mosqueNorth, VISITOR, (x, z) => z > -210);

  // the VIP drive-in arch, its barrier, the signs at the fork and at the way out, and the traffic organizers
  const control = buildTrafficControl({ THREE, g, kit, yAt: api.yAt, makePeople, mergeGeometries, rnd: Math.random, coarse: api.coarse });

  /* direction signs beside the road, facing the drivers they speak to */
  const sign = (x, z, faceFrom, lines, accent) => {
    const c = document.createElement('canvas'); c.width = 768; c.height = 384;
    const p = c.getContext('2d');
    p.fillStyle = '#0d4a30'; p.fillRect(0, 0, 768, 384); p.strokeStyle = '#f4f2ea'; p.lineWidth = 10; p.strokeRect(12, 12, 744, 360);
    p.direction = 'rtl'; p.textAlign = 'right'; p.textBaseline = 'middle';
    lines.forEach(([text, arrow, tone], i) => {
      const cy = 384 / lines.length * (i + 0.5);
      p.fillStyle = tone || '#ffffff'; p.font = `700 ${lines.length > 1 ? 62 : 76}px "IBM Plex Sans Arabic", sans-serif`; p.fillText(text, 590, cy, 540);
      p.textAlign = 'center'; p.font = '700 96px sans-serif'; p.fillText(arrow, 668, cy); p.textAlign = 'right';
    });
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const face = kit.glow(new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, roughness: 0.55 }), 0.7);
    const back = kit.std('#2b2f31', { metalness: 0.5, roughness: 0.5 });
    const o = new THREE.Group(), gy = api.yAt(x, z);
    o.position.set(x, Number.isFinite(gy) ? Math.min(0, gy) : 0, z); o.rotation.y = Math.atan2(faceFrom[0] - x, faceFrom[1] - z); g.add(o);
    for (const s of [-1.9, 1.9]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 4.1, 10).translate(s, 2.05, -0.1), back); m.castShadow = true; o.add(m); }
    const board = new THREE.Mesh(new THREE.BoxGeometry(5, 2.5, 0.14).translate(0, 4.4, 0), [back, back, back, back, face, back]);
    board.castShadow = true; o.add(board);
  };
  sign(178, -100, [217, -150], [['فعالية: مواقف VIP والزوار', '↓', '#ffffff'], ['مركز مبيعات NHC', 'P', '#ffd75e']]);
  sign(-15.6, 55.3, [4, 40], [['مواقف كبار الزوار', 'P', '#ff8f8f'], ['VIP فقط', '↗', '#ffffff']]);
  sign(-151.5, -62, [-146, -95], [['مواقف الجامع', 'P', '#ffd75e'], ['للزوار', '↘', '#ffffff']]);
  kit.refreshNight();

  return { group: g, tick(dt, t) { time.value = t; control.tick(t); } };
}
