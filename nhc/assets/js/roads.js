// The road network, in model metres (x east, z south): one source for the roads drawn around the plan (context.js)
// and for the cars that drive on them (traffic.js), so a car can never leave the road that is drawn.
// Outside the plan the lines are traced from the satellite view; where they meet the plan they were measured on the
// plan's own ground picture (carriageway centres and widths), so the two join without a step.
// Traffic keeps to the right.

// highway: the centre of its central reservation, north-east to south-west
export const HIGHWAY = [[1500, -640], [1000, -520], [760, -462], [599, -424], [532, -394], [466, -368], [410, -334], [357, -290], [305, -246], [255, -188],
  [205, -122], [171.7, -80], [161.7, -69], [149.7, -53], [124.9, -21.3], [90, 15.5], [56.3, 51.5], [22, 87.5], [-13.7, 125.8], [-46, 160], [-80, 196], [-112, 229],
  [-143, 262], [-169, 296], [-211, 340], [-253, 391], [-296, 444], [-345, 505], [-420, 590], [-640, 840], [-960, 1180]];
export const HW_OFFSET = 7.4;                       // centre of each carriageway from the reservation's centre
// carriageway width along the highway: four lanes by the plan's north-eastern edge, three further south-west
export const hwWidth = (x) => (x > 420 ? 11.4 : x > 260 ? 11.4 + (420 - x) / 160 * 2 : x > 140 ? 13.4 : x > 100 ? 10.1 + (x - 100) / 40 * 3.3 : 10.1);

// the western ring road (two lanes each way), down to the roundabout
export const RING = [[-1100, -1220], [-900, -880], [-762, -614], [-706, -473], [-623, -295], [-541, -158], [-469, -68], [-407, 8], [-359, 57], [-314, 106], [-268, 155], [-227, 192], [-202, 215], [-183, 230], [-168, 241]];
export const RING_OFFSET = 5.6;
export const ROUNDABOUT = { x: -143, z: 261, inner: 42, outer: 56 };

export const NORTH_W = [[390, -1300], [394, -900], [397, -640], [399, -527], [400, -453], [403, -378], [398, -336], [378, -312], [346, -283], [322, -262]];
export const NORTH_E = [[411, -1300], [415, -900], [418, -640], [419, -518], [420, -434], [426, -392], [440, -374], [466, -368], [506, -378], [552, -397]];

// the western street: the plan's boulevard continues north of the sheet as two carriageways round a reservation.
// At z = -148.5 the plan has them centred on x -144.8 (9.5 m wide) and -132.2 (6.8 m wide).
export const WEST_NORTH = {
  southbound: { pts: [[-146.6, -232], [-146.7, -200], [-146.2, -172], [-144.8, -148.5], [-144.3, -140], [-142.4, -126], [-141.2, -116]], w: 9.5 },
  northbound: { pts: [[-133.9, -232], [-134.1, -200], [-133.7, -172], [-132.2, -148.5], [-131.6, -140], [-130, -126], [-128.6, -116]], w: 6.8 },
  median: { pts: [[-139.9, -222], [-139.9, -200], [-139.5, -172], [-137.9, -148.5], [-137.3, -140], [-135.5, -126]], w: 3.6 },
};

export const STREETS = [
  { pts: [[-146, -197], [-90, -198], [-13.9, -199], [72, -200], [102, -200]], w: 9 },
  { pts: [[-146, -229], [-40, -229], [72, -230], [102, -230]], w: 9 },
  { pts: [[-13.9, -142], [-13.9, -149], [-14.4, -172], [-15, -200], [-15, -229]], w: 6.4 },       // the plan's street, continuing north
  { pts: [[102, -236], [101, -178], [102, -128], [99, -118], [93, -113.5], [84, -112]], w: 8 },   // east of the district, into the plan's turning circle
];

export const PARKING = {
  // the mosque's car park as the satellite shows it: one big light paved lot between the western ring and the mosque
  mosque: [[-270.8, 115.4], [-260.5, 107.6], [-233.7, 85.9], [-198, 61.5], [-181.2, 60.3], [-172.8, 69.7], [-155.3, 92.3], [-141, 106], [-121, 122], [-114, 134], [-108, 148], [-103, 160], [-101, 169], [-103, 178], [-112, 184], [-126, 189.5], [-140, 192.5], [-165, 194], [-181, 190], [-193, 184], [-207, 174.5], [-221, 164.5], [-235.3, 150.5], [-252.8, 134.6], [-265.3, 124.8]],
  northEast: [[106, -234], [174, -234], [174, -120], [106, -120]],
};
// the plan's southern slip carries on past the sheet's edge and merges into the highway
export const SLIP_MERGE = { pts: [[-31.6, 108], [-34.2, 116], [-37.8, 125], [-45, 140], [-57, 158], [-71, 176], [-85, 191], [-92, 199]], w: 8.6 };
// paving the sheet's southern edge cuts through (the mosque's grounds go on)
// extra pavement past the sheet's edge (none: any patch added by the mosque read as a stray strip on the sand)
export const APRONS = [];

// where roads meet, one paved surface with its own edge lines, laid over the lines of the roads it joins, so nothing
// runs across a mouth and every way in reads as connected. fill: the surface; edges: its two outer sides
export const JUNCTIONS = [
  // the street from the north-east meets the plan's turning circle (client, 2026-11-29): asphalt over the strip of
  // kerb and paving that kept the two apart, edge lines along both sides of the mouth
  { fill: [[85.2, -117.0], [91.0, -116.4], [91.0, -108.6], [85.2, -108.0]],
    edges: [[[85.2, -117.0], [91.0, -116.4]], [[85.2, -108.0], [91.0, -108.6]]] },
  // the car park's entrance from the service road: a full-width asphalt mouth, flared both sides
  { fill: [[-98.2, 141.5], [-103, 146.4], [-107, 147.2], [-117, 147], [-117, 156], [-107, 156.4], [-101, 158.2], [-96.4, 164], [-93.6, 155], [-95.4, 147]],
    edges: [[[-98.2, 141.5], [-103, 146.4], [-107, 147.2], [-117, 147]], [[-117, 156], [-107, 156.4], [-101, 158.2], [-96.4, 164]]] },
  // the service road and the car park's slip lane opening onto the north-eastern boulevard
  { fill: [[-76.2, 175.6], [-84.8, 186.6], [-91, 193.2], [-97.2, 199.6], [-102.4, 204.4], [-103.4, 200.6], [-110, 200.6], [-111, 194.6], [-97.5, 193], [-92, 189.2], [-89.4, 184], [-90.4, 176], [-92.4, 171], [-84.2, 168.2], [-81.4, 174.2]],
    edges: [[[-76.2, 175.6], [-81.4, 174.2], [-84.2, 168.2]], [[-92.4, 171], [-90.4, 176], [-89.4, 184], [-92, 189.2], [-97.5, 193], [-111, 194.6]], [[-103.4, 200.6], [-110, 200.6]]] },
  // the slip lane's other end onto the western ring road
  { fill: [[-251.5, 159.4], [-246.9, 163.3], [-242.5, 167.1], [-238, 171], [-233.5, 175], [-229, 179], [-224.6, 180.4], [-222, 176], [-232.6, 169.4], [-240, 163.6], [-247.4, 157.2]],
    edges: [[[-224.6, 180.4], [-229, 179]], [[-222, 176], [-232.6, 169.4], [-240, 163.6], [-247.4, 157.2], [-251.5, 159.4]]] },
];

// short roads that tie the car parks to the streets
export const LINKS = [
  // the service road between the car park and the mosque: the drawing's own road, carried on past the sheet's edge
  // to the north-eastern boulevard. It is the only way in: no road enters from the ring or across the boulevard
  { pts: [[-110.5, 118], [-108.2, 124], [-101.5, 139], [-94.5, 155], [-88, 170], [-83.5, 181], [-84.5, 190]], w: 8.6 },
  // the slip lane along the car park's south side, from the north-eastern boulevard to the western ring (satellite)
  { pts: [[-87.5, 192], [-97, 196.2], [-112, 197.5], [-130, 198.4], [-150, 199.6], [-170, 199.6], [-190, 196.4], [-206, 188.5], [-220, 180], [-233, 172.5], [-244, 167.5]], w: 6 },
  { pts: [[102, -150], [106, -150], [118, -150]], w: 8 },                   // north-eastern car park entrance
];

// a pixel of the plan's ground picture (6 px per metre) as model metres
const P = (x, y) => [-160 + x / 6, -150 + y / 6];
// lanes inside the plan, read off the plan picture
export const PLAN_LANES = {
  // from the highway's near side onto the park's access road and round the south of the sales center
  // inbound keeps to the right of the shared curve (its north side)
  slip: [[149.8, -72.2], P(1805, 515), [143, -63.5], [137.8, -56.8], [130, -50.8], P(1676, 640), [120.2, -43.8], P(1580, 737), P(1518, 805), P(1456, 874), P(1394, 924), P(1304, 930), P(1236, 923),
    P(1166, 944), P(1116, 994), P(1081, 1050), P(1050, 1101), [13.6, 36.4], [8.2, 42.4], [1.5, 47.4], [-3, 48.8], [-11.2, 48.5]],
  aisleFoot: [[-17.2, 45.2], P(836, 1137)],
  // leaving: back round the curve on its south side, round the tip of the island, along the outer road and the mosque's
  // eastern road to the southern slip and the highway (measured on the plan picture)
  leave: [P(836, 1137), [-18, 46.4], [-12.6, 51.6], [-5, 52.8], [2.4, 50.4], [9.4, 45.2], [15, 38], [20.3, 30], [24.4, 28.8], [26.1, 32.6], [26.1, 37.4], [25.8, 43.4], [25.5, 49.2], [23.9, 52.9],
    [14.7, 61.3], [4.2, 67], [-5.8, 69.7], [-13.7, 71], [-19.3, 76], [-23.6, 82], [-27.4, 87.4], [-29.8, 93], [-30.2, 99], [-31.2, 106], [-32.8, 112], [-34.4, 115.6], [-37, 120.4], [-40.2, 127.5],
    [-46, 141], [-57, 158], [-71, 176], [-85, 191]],
  // during the events visitors leave the drawing's slip at the fork and keep south of the planted island (client's
  // white line), then follow the outer road to the mosque's eastern road and the southern slip
  visitorFork: [[76.5, 0.8], [64, 14], [52.5, 27.5], [40.8, 40], [29.5, 51.8], [20, 60.2], [11, 65.5], [3, 68.2], [-5.8, 69.7]],
  // the boulevard's southbound side, then the turn into the mosque's aisle
  boulevardSouth: [P(154, 414), P(179, 486), P(207, 586), P(246, 686), P(289, 779), P(339, 871), P(398, 933), P(432, 982)],
  mosqueTurn: [P(450, 1022), P(450, 1062), P(425, 1100), P(385, 1138), P(340, 1182), P(290, 1232), P(245, 1276), P(205, 1315), P(180, 1350)],
};

/* ---------- geometry helpers ---------- */
// points every `step` metres along a smooth curve through pts, with the right-hand normal and distance
export function smooth(THREE, pts, step = 4) {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
  const length = curve.getLength(), n = Math.max(2, Math.ceil(length / step)), out = curve.getSpacedPoints(n);
  return out.map((p, i) => {
    const a = out[Math.max(0, i - 1)], b = out[Math.min(n, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    return { x: p.x, z: p.z, nx: -(b.z - a.z) / l, nz: (b.x - a.x) / l, s: i * length / n };
  });
}
// a driving line `offset` metres to the right of a road's centre line (offset may depend on position)
export function lane(THREE, pts, offset = 0, step = 2) {
  return smooth(THREE, pts, step).map((p) => { const d = typeof offset === 'function' ? offset(p.x, p.z) : offset; return [p.x + p.nx * d, p.z + p.nz * d]; });
}
// where a line would cross the roundabout's island, take the ring instead, anticlockwise as seen from above
export function viaRoundabout(line, radius = (ROUNDABOUT.inner + ROUNDABOUT.outer) / 2) {
  const { x, z } = ROUNDABOUT, inside = line.map(([a, b]) => Math.hypot(a - x, b - z) < radius);
  const i = inside.indexOf(true);
  if (i < 0) return line;
  let j = i; while (j + 1 < line.length && inside[j + 1]) j++;
  if (i === 0 || j === line.length - 1) return line;
  const ang = ([a, b]) => Math.atan2(-(b - z), a - x);     // anticlockwise with north up
  const a0 = ang(line[i - 1]); let a1 = ang(line[j + 1]); while (a1 <= a0) a1 += Math.PI * 2;
  const n = Math.ceil((a1 - a0) * radius / 2), arc = [];
  for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * k / n; arc.push([x + Math.cos(a) * radius, z - Math.sin(a) * radius]); }
  return [...line.slice(0, i), ...arc, ...line.slice(j + 1)];
}

// the mosque's car park has a clear main lane across its rows (at local u = spine) and two clear mouths
export const MOSQUE_LOT = { angle: 0.707, spine: -7, mouths: { east: { at: [-111, 151], u: -7, aisle: 180.8 } } };   // rows lie along the lot's south-western side

// points every ~1.5 m along straight legs whose corners are rounded with radius r (never overshooting a leg)
export function fillet(pts, r = 4.5) {
  const out = [pts[0]];
  const push = (p) => { const q = out.at(-1), L = Math.hypot(p[0] - q[0], p[1] - q[1]), n = Math.ceil(L / 1.5); for (let k = 1; k <= n; k++) out.push([q[0] + (p[0] - q[0]) * k / n, q[1] + (p[1] - q[1]) * k / n]); };
  for (let i = 1; i + 1 < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], c = pts[i + 1], la = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, lc = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1;
    const ra = Math.min(r, la / 2), rc = Math.min(r, lc / 2);
    const s = [b[0] + (a[0] - b[0]) * ra / la, b[1] + (a[1] - b[1]) * ra / la], e = [b[0] + (c[0] - b[0]) * rc / lc, b[1] + (c[1] - b[1]) * rc / lc];
    push(s);
    for (let k = 1; k <= 8; k++) { const t = k / 8; out.push([(1 - t) ** 2 * s[0] + 2 * t * (1 - t) * b[0] + t * t * e[0], (1 - t) ** 2 * s[1] + 2 * t * (1 - t) * b[1] + t * t * e[1]]); }
  }
  push(pts.at(-1));
  return out;
}

// the bays of a car park: rows back to back along its longest side, an aisle between each pair of rows
export function bays(poly, lanes = null) {
  const loop = [...poly, poly[0]];
  let best = 0, ang = 0;
  for (let i = 0; i + 1 < loop.length; i++) { const l = Math.hypot(loop[i + 1][0] - loop[i][0], loop[i + 1][1] - loop[i][1]); if (l > best) { best = l; ang = Math.atan2(loop[i + 1][1] - loop[i][1], loop[i + 1][0] - loop[i][0]); } }
  if (lanes?.angle !== undefined) ang = lanes.angle;
  const ca = Math.cos(ang), sa = Math.sin(ang);
  const toLocal = (x, z) => [x * ca + z * sa, -x * sa + z * ca], toWorld = (u, v) => [u * ca - v * sa, u * sa + v * ca];
  const local = poly.map(([x, z]) => toLocal(x, z));
  const inside = (u, v) => { let c = false; for (let i = 0, j = local.length - 1; i < local.length; j = i++) { const [au, av] = local[i], [bu, bv] = local[j]; if ((av > v) !== (bv > v) && u < (bu - au) * (v - av) / (bv - av) + au) c = !c; } return c; };
  const us = local.map((q) => q[0]), vs = local.map((q) => q[1]), out = [];
  for (let v = Math.min(...vs) + 9; v < Math.max(...vs) - 6; v += 17) for (let u = Math.min(...us) + 4; u < Math.max(...us) - 4; u += 2.8) for (const side of [-1, 1]) {
    const cv = v + side * 2.7;
    if (lanes) {   // keep the main lane and the two mouths free of bays
      if (Math.abs(u - lanes.spine) < 5) continue;
      const [px, pz] = toWorld(u, cv);
      const onMouth = Object.values(lanes.mouths).some((m) => { const [bx, bz] = toWorld(m.u, m.aisle), [ax, az] = m.at, dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz))); return Math.hypot(ax + dx * t - px, az + dz * t - pz) < 4.6; });
      if (onMouth) continue;
    }
    if (![[u - 1.4, v + side * 5.2], [u + 1.4, v + side * 5.2], [u, v]].every(([a, b]) => inside(a, b))) continue;
    const [x, z] = toWorld(u, cv), aisleV = v + side * 8.4, [ax, az] = toWorld(u, aisleV);
    // nose = plan direction the parked car faces (toward its aisle)
    out.push({ x, z, u, v: cv, side, aisleV, aisle: [ax, az], nose: [(ax - x) / 5.7, (az - z) / 5.7], mark: [toWorld(u + 1.4, cv - 2.4), toWorld(u + 1.4, cv + 2.4)] });
  }
  return { list: out, toLocal, toWorld, minU: Math.min(...us), maxU: Math.max(...us) };
}
