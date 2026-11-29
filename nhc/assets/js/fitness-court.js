// The fitness court as it is built (Google satellite view, the client's night and day photos and two videos, 2026-11-28).
// The drawing is wrong here: the court is smaller, and the red track does not run between it and the road: it comes
// down the EAST side of the court and goes west along its SOUTH side. From the court southward:
//   court (blue rubber, orange discs, concrete edge) -> white rock strip -> stamped path -> shrub bed with bronze
//   bollards, young trees and a long lit stone seat -> red track. The raised lawn is west of the court (mound.js).
// reshapeSite() corrects the site data before anything is built; buildFitnessCourt() builds the ground and equipment.

import { groundMaterial } from './surfaces.js?v=4';

// the court's outline (satellite), rounded corners
export const OUTLINE = [[-39.6, -97.9], [-13.9, -99.0], [-13.6, -78.6], [-38.4, -78.2]];
const RADIUS = 2.1;
// the ground rebuilt around the court itself: court, and the strip south of it to the track
const ZONE = [[-40.2, -77.4], [-40.2, -98.5], [-13.2, -99.5], [-12.4, -78], [-11.3, -74.4], [-13.4, -72.7], [-25, -72.2], [-40.2, -72.6]];
// everything west of the court as far as the padel courts, traced on the client's satellite crop and site photos
const WEST = [[-77.6, -100.4], [-40.2, -100.4], [-40.2, -72.6], [-52, -72.6], [-58, -72.1], [-60.9, -71.8], [-66, -70.8], [-70.4, -70.1], [-77.6, -68.5]];
// Behind the court and the lawn, along the north road (satellite view and the client's photos): a lane of parallel
// parking against the road, then the pavement up to the park. roadZ: the road's edge, measured on the plan picture
const roadZ = (x) => -100.67 - 0.0755 * (x + 76.75);
const PARK_X = [-95, -13.6], LANE_W = 2.55;
const along = (offset) => Array.from({ length: 18 }, (_, i) => { const x = PARK_X[0] + (PARK_X[1] - PARK_X[0]) * i / 17; return [x, roadZ(x) + offset]; });
export const LANE = [...along(0.12), ...along(0.12 + LANE_W).reverse()];
const SIDEWALK = [...along(0.12 + LANE_W), [-13.6, -99.2], [-40.2, -98.4], [-40.2, -97.4], [-57, -97.7], [-70.9, -96.6], [-72, -96.9], [-95, -95.25]];
// the raised lawn: north sidewalk, rock strip along the court, the stamped path to the south, the curved path to the west
export const LAWN = [[-70.9, -96.6], [-57, -97.7], [-56.4, -96.8], [-48, -97.1], [-40.3, -97.4], [-40.0, -92], [-39.7, -86], [-39.4, -80], [-39.2, -77.1], [-43, -76.8], [-46, -76.6], [-52, -76.0], [-57, -75.4], [-59.8, -75.2], [-61.5, -77.0], [-63.9, -79.4], [-66.4, -81.8], [-68.7, -84.6], [-70.2, -87.8], [-70.8, -91.8]];
// the planted wedge west of the curved path, and the crescent outside the track's bend
const WEST_LAWN = [[-75.4, -97], [-73.1, -97], [-73.0, -91.5], [-72.4, -87], [-71.0, -83.2], [-68.6, -79.7], [-66.2, -77.3], [-63.7, -74.9], [-62.0, -73.9], [-66, -73.4], [-70.3, -72.7], [-75.4, -71.9]];
const BEND_LAWN = [[-57.8, -72.2], [-60.9, -71.7], [-66, -70.6], [-69.5, -69.5], [-71.5, -66], [-72.8, -61.5], [-73.3, -57], [-71.8, -57], [-70.3, -62.4], [-67, -66.7], [-63, -69.4], [-58.6, -71.3]];
// the paths (centre lines): the curved one through the lawn, and the one running west from the junction
const CURVED_PATH = [[-72.0, -99.6], [-71.9, -97], [-71.85, -91.7], [-71.3, -87.3], [-70.0, -83.8], [-67.6, -80.7], [-65.1, -78.2], [-62.6, -75.8], [-60.2, -73.8], [-58.6, -73.0]];
const WEST_PATH = [[-52.2, -74.9], [-56, -73.9], [-60.9, -73.0], [-65.5, -72.2], [-70.4, -71.4], [-77.4, -69.7]];
// the stamped path from the junction east, between the lawn and the shrub bed
const SOUTH_PATH = [[-40.1, -76.9], [-46, -76.6], [-52, -76.0], [-57, -75.4], [-60.2, -75.0], [-60.4, -74.0], [-56.5, -72.9], [-52, -74.1], [-46, -74.4], [-40.1, -74.6]];
// the shrub bed's side along the path (its other side is the track)
const BED_NORTH = [[-52, -74.1], [-46, -74.4], [-40.2, -74.6], [-30, -74.9], [-20, -74.95], [-13.6, -74.7]];
// the track's real way: from the loop's west side, along the south, up the east side, back to the northern stretch
const SOUTH_TRACK = [[-65.5, -60.1], [-65.3, -64.3], [-61.5, -68], [-56.5, -70.5], [-50.7, -71.3], [-43.7, -71.3], [-34.3, -70.9], [-25, -70.6], [-15.9, -71.1], [-11.6, -72.8], [-9.4, -76.2], [-9.3, -81.7], [-9.0, -88.7], [-7.6, -94], [-4.9, -98.3], [-1.2, -100.3], [1.6, -100.6]];
// where the drawing had it instead (north of the lawn and court): painted out of the ground picture (ground-fix.js)
export const OLD_TRACK = [[-65.5, -60.1], [-65.4, -64.9], [-67.5, -69.1], [-69.8, -73.3], [-70.6, -78], [-70.3, -82.8], [-68.7, -87.3], [-65.9, -91.2], [-62.1, -94.2], [-57.8, -96.2], [-50.6, -97], [-41.1, -97.6], [-31.5, -98.4], [-21.9, -99.1], [-15.7, -99.6]];
export const DISCS = [[-29.8, -90.5], [-27.1, -90.9], [-24.4, -91], [-28.4, -88.9], [-25.6, -89.1], [-22.9, -89.3], [-29.6, -87.2], [-26.8, -87], [-24, -87.3]];
export const EQUIPMENT = 29;
// the play tables (client, 2026-11-28: several, not two), on the open floor between the fitness equipment
export const PINGPONG = [[-33.1, -91.2], [-26.4, -90.5], [-26.4, -86.9]];
export const FOOSBALL = [[-33.1, -86.9], [-21.9, -90.4], [-21.9, -87.1]];
// what lights the ground here at night (client's photos): disc lamps, bronze bollards, tree uplights, the seat's strip
const LAMPS = [[-50.4, -76.55], [-24, -76.95]];                       // the first stands where the shrub bed begins
const BOLLARDS = [[-49.2, -73.5], [-41.6, -73.9], [-33.2, -73.7], [-18.4, -73.5], [-13.9, -73.8]];
// the big feathery tree stands in the lawn's edge; the others in the bed
const TREES = [[-45.2, -77.7, 6.4], [-36.6, -74.1, 4.2], [-27.2, -74.35, 3.8], [-21, -74.35, 3.4], [-15.8, -74.4, 3.4]];
const UPLIGHTS = TREES.map(([x, z]) => [x, z]);
const SEAT_LINE = [[-31.4, -72.95], [-19.6, -73.15]];
export const nightLights = () => ({ court: courtRing(), track: smooth(SOUTH_TRACK, 1), lamps: LAMPS, bollards: BOLLARDS, uplights: UPLIGHTS, seat: SEAT_LINE,
  lawn: LAWN, walks: [smooth(CURVED_PATH, 1), smooth(WEST_PATH, 1)], southPath: SOUTH_PATH });

const inPoly = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, az] = P[i], [bx, bz] = P[j]; if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) c = !c; } return c; };
const toLine = (L, x, z) => { let m = 1e9; for (let i = 1; i < L.length; i++) { const [ax, az] = L[i - 1], [bx, bz] = L[i], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); m = Math.min(m, Math.hypot(ax + dx * t - x, az + dz * t - z)); } return m; };

// a smooth line through the points, one point every `step` metres (Catmull-Rom)
function smooth(P, step = 0.3) {
  const out = [];
  for (let i = 0; i + 1 < P.length; i++) {
    const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)], n = Math.max(1, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n, f = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
      out.push([f(0), f(1)]);
    }
  }
  out.push(P.at(-1));
  return out;
}

export function reshapeSite(park) {
  const south = smooth(SOUTH_TRACK);
  park.southTrack = south;
  const lanes = park.paving?.lanes;
  if (lanes) {
    const near = (L, [x, z]) => L.reduce((b, p, i) => (Math.hypot(p[0] - x, p[1] - z) < Math.hypot(L[b][0] - x, L[b][1] - z) ? i : b), 0);
    const loop = lanes.find((L) => Math.hypot(L.at(-1)[0] + 15.68, L.at(-1)[1] + 99.62) < 2);
    const east = lanes.find((L) => Math.hypot(L[0][0] + 7.69, L[0][1] + 100.31) < 2);
    if (loop && east) {
      const joined = [...loop.slice(0, near(loop, SOUTH_TRACK[0])), ...south, ...east.slice(east.findIndex((p) => p[0] > 2.2))];
      park.paving.lanes = [...lanes.filter((L) => L !== loop && L !== east), joined];
    }
  }
  // whatever the drawing planted or placed where the court, the lawn, the paths and the track really are
  const taken = (x, z) => inPoly(LANE, x, z) || inPoly(SIDEWALK, x, z) || inPoly(ZONE, x, z) || inPoly(WEST, x, z) || inPoly(BEND_LAWN, x, z) || toLine(south, x, z) < 2.0;
  for (const key of ['trees', 'palms', 'shrubs', 'poles', 'bins', 'bollards', 'bollardsDrawn', 'uplights', 'signs']) {
    if (park[key]) park[key] = park[key].filter((p) => !taken(p[0], p[1]));
  }
  park.seats = park.seats.filter((s) => !s.poly.some(([x, z]) => taken(x, z)));
  park.trees.push(...TREES.map((p) => [...p]));
  park.poles.push(...LAMPS.map((p) => [...p]));
  park.uplights.push(...[...UPLIGHTS, ...BOLLARDS, [-28.5, -72.7], [-22.5, -72.7]].map((p) => [...p]));
  // the new ground is level with the paving, so people and things stand on it
  const LM = park.paving?.levelMap, R = park.region, k = park.paving?.level?.pxPerMetre;
  if (LM) for (let j = 0; j < LM.h; j++) for (let i = 0; i < LM.w; i++) {
    const x = R.x0 + (i + 0.5) / k, z = R.z0 + (j + 0.5) / k;
    if (x < -96 || x > 4 || z > -56 || z < -107) continue;
    if (inPoly(LANE, x, z) || inPoly(SIDEWALK, x, z) || inPoly(ZONE, x, z) || inPoly(WEST, x, z) || inPoly(BEND_LAWN, x, z) || toLine(south, x, z) < 1.6) LM.up[j * LM.w + i] = 1;
  }
}

// the court's outline with its corners rounded
function courtRing() {
  const out = [];
  OUTLINE.forEach((p, i) => {
    const a = OUTLINE[(i + 3) % 4], b = OUTLINE[(i + 1) % 4], to = (q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) / l * RADIUS, p[1] + (q[1] - p[1]) / l * RADIUS]; };
    const s = to(a), e = to(b);
    for (let k = 0; k <= 8; k++) { const t = k / 8; out.push([(1 - t) ** 2 * s[0] + 2 * t * (1 - t) * p[0] + t * t * e[0], (1 - t) ** 2 * s[1] + 2 * t * (1 - t) * p[1] + t * t * e[1]]); }
  });
  return out;
}

// the same ground on the minimap picture (6 px per metre)
export function paintMinimap(x, px) {
  const path = (P) => { x.beginPath(); P.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](...px(a, b))); };
  const area = (P, colour) => { path(P); x.closePath(); x.fillStyle = colour; x.fill(); };
  area(SIDEWALK, '#ddd2bb'); area(LANE, '#4a4e54'); area(ZONE, '#d6c9ac'); area(WEST, '#d3c6ab'); area(LAWN, '#4e8a2d'); area(WEST_LAWN, '#48822b'); area(BEND_LAWN, '#48822b');
  for (const L of [CURVED_PATH, WEST_PATH]) { path(smooth(L, 1)); x.strokeStyle = '#ddd0b3'; x.lineWidth = 13; x.lineCap = 'butt'; x.stroke(); }
  area(SOUTH_PATH, '#ddd0b3');
  path(courtRing()); x.closePath(); x.fillStyle = '#4a6d90'; x.fill();
  x.fillStyle = '#d9763f';
  DISCS.forEach(([a, b]) => { x.beginPath(); x.arc(...px(a, b), 4.5, 0, Math.PI * 2); x.fill(); });
  path(smooth(SOUTH_TRACK, 1)); x.strokeStyle = '#8f4a3e'; x.lineWidth = 16; x.lineCap = 'round'; x.stroke();
}

export function buildFitnessCourt({ THREE, g, std, glow, mergeGeometries, rnd, yAt, lowY, aniso, coarse, details, addCars, carMats }) {
  const bins = new Map();   // geometry gathered by material, merged at the end: one draw call each
  const put = (mat, geo) => { const q = geo.index ? geo.toNonIndexed() : geo; if (!bins.has(mat)) bins.set(mat, []); bins.get(mat).push(q); };
  const orange = std('#ee7a22', { roughness: 0.42, metalness: 0.25 }), green = std('#1f9e4e', { roughness: 0.42, metalness: 0.25 });
  const steel = std('#9aa0a4', { roughness: 0.5, metalness: 0.5 }), panelBlue = std('#223654', { roughness: 0.8 }), concrete = std('#c9c3b4', { roughness: 0.92 });
  const bronze = std('#4a3630', { roughness: 0.55, metalness: 0.45 }), cap = std('#6d6a64', { roughness: 0.75 }), soil = std('#7a5a3e', { roughness: 1 }), edgeM = std('#b8b2a4', { roughness: 0.9 });
  const warm = glow(std('#fff2d6', { emissive: '#ffc873' }), 2.6);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const pipe = (mat, a, b, r = 0.045) => {
    const d = new THREE.Vector3().subVectors(b, a), L = d.length(), geo = new THREE.CylinderGeometry(r, r, L, 9);
    geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()));
    geo.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); put(mat, geo);
  };
  const bent = (mat, pts, r = 0.04) => put(mat, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 20, r, 8));
  const block = (mat, w, h, d, x, y, z, ry = 0) => put(mat, new THREE.BoxGeometry(w, h, d).rotateY(ry).translate(x, y + h / 2, z));

  /* ---------- ground ---------- */
  // flat pieces laid just over the drawing, with a side face down to the lower lawn level
  const slab = (pts, y, material, uvScale = 1, skirt = true) => {
    const shape = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
    const geo = new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2).translate(0, y, 0);
    const p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) * uvScale, -p.getZ(i) * uvScale);
    const m = new THREE.Mesh(geo, material); m.receiveShadow = true; g.add(m);
    if (!skirt) return;
    const pos = [];
    pts.forEach(([ax, az], i) => { const [bx, bz] = pts[(i + 1) % pts.length]; pos.push(ax, y, az, bx, y, bz, bx, lowY - 0.01, bz, ax, y, az, bx, lowY - 0.01, bz, ax, lowY - 0.01, az); });
    const side = new THREE.BufferGeometry(); side.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); side.computeVertexNormals();
    edgeM.side = THREE.DoubleSide; g.add(new THREE.Mesh(side, edgeM));
  };
  const canvasTex = (w, h, draw, repeat) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso || 4;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const speckle = (x, w, h, n, colours, size = 2) => { for (let i = 0; i < n; i++) { x.fillStyle = colours[Math.floor(rnd() * colours.length)]; x.fillRect(rnd() * w, rnd() * h, size, size); } };

  // under the track where it now runs: a concrete bed level with the paving
  const line = smooth(SOUTH_TRACK, 0.8), bed = [], other = [];
  line.forEach(([x, z], i) => { const [ax, az] = line[Math.max(0, i - 1)], [bx, bz] = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(bx - ax, bz - az) || 1, nx = -(bz - az) / l, nz = (bx - ax) / l; bed.push([x + nx * 1.52, z + nz * 1.52]); other.push([x - nx * 1.52, z - nz * 1.52]); });
  slab([...bed, ...other.reverse()], 0.013, std('#c4bcab', { roughness: 0.95, side: THREE.DoubleSide }));

  // stamped paving: big irregular cream flagstones with narrow joints, as in the site photos. The corners of the net
  // are nudged by a rule of their own position, so neighbouring stones share them and the picture tiles
  const stamped = canvasTex(512, 512, (x, w) => {
    x.fillStyle = '#dbc9a4'; x.fillRect(0, 0, w, w); speckle(x, w, w, 5200, ['#d2c09b', '#e3d3b1', '#d6c4a0']);
    const N = 10, R = w / (N * 1.5);
    const nudge = (px, py) => { const kx = ((Math.round(px) % w) + w) % w, ky = ((Math.round(py) % w) + w) % w, h = (a) => { const n = Math.sin(kx * a + ky * (a * 1.7)) * 43758.5453; return n - Math.floor(n) - 0.5; }; return [px + h(12.9898) * R * 0.55, py + h(78.233) * R * 0.55]; };
    x.strokeStyle = 'rgba(150,126,92,.62)'; x.lineWidth = 2.6;
    const rows = Math.round(w / (R * 1.732)), H = w / rows;
    for (let j = -1; j <= rows; j++) for (let i = -1; i <= N; i++) {
      const cx = i * R * 1.5, cz = j * H + (((i % 2) + 2) % 2 ? H / 2 : 0);
      const pts = [[R, 0], [R / 2, H / 2], [-R / 2, H / 2], [-R, 0], [-R / 2, -H / 2], [R / 2, -H / 2]].map(([a, b]) => nudge(cx + a, cz + b));
      x.beginPath(); pts.forEach((p, k) => x[k ? 'lineTo' : 'moveTo'](...p)); x.closePath(); x.stroke();
    }
  }, true);
  const stampedMat = new THREE.MeshStandardMaterial({ map: stamped, roughness: 0.92 });
  // the park's own surface textures (grass, brick pavers) so the rebuilt ground matches its neighbours
  const surface = (id, colour, extra = {}) => {
    const map = canvasTex(8, 8, (x) => { x.fillStyle = colour; x.fillRect(0, 0, 8, 8); });
    if (!details) return new THREE.MeshStandardMaterial({ map, roughness: 0.95, ...extra });
    const idMap = new THREE.DataTexture(new Uint8Array(16).fill(id), 2, 2, THREE.RGBAFormat); idMap.needsUpdate = true;
    const m = groundMaterial(THREE, { map, idMap, details }); Object.assign(m, extra); return m;
  };
  // a band of the given width along a centre line
  const band = (line, width) => {
    const a = [], b = [];
    line.forEach(([x, z], i) => { const [ax, az] = line[Math.max(0, i - 1)], [bx, bz] = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(bx - ax, bz - az) || 1, nx = -(bz - az) / l, nz = (bx - ax) / l; a.push([x + nx * width / 2, z + nz * width / 2]); b.push([x - nx * width / 2, z - nz * width / 2]); });
    return { left: a, right: b, ring: [...a, ...[...b].reverse()] };
  };
  // concrete edging along a line (it follows the ground)
  const edging = (line, y = 0.02, w = 0.12, material = concrete) => {
    for (let i = 1; i < line.length; i++) {
      const [ax, az] = line[i - 1], [bx, bz] = line[i], L = Math.hypot(bx - ax, bz - az); if (L < 0.02) continue;
      const n = Math.max(1, Math.ceil(L / 0.8));
      for (let k = 0; k < n; k++) { const x = ax + (bx - ax) * (k + 0.5) / n, z = az + (bz - az) * (k + 0.5) / n; block(material, L / n + 0.03, 0.035, w, x, yAt(x, z) + y - 0.004, z, -Math.atan2(bz - az, bx - ax)); }
    }
  };
  // lawn over any outline: a fine net over its box, the points outside pulled onto the outline, standing on the ground
  // (so the raised lawn is really raised), with the mowing stripes that show its shape
  const lawn = (poly, lift, material) => {
    const xs = poly.map((p) => p[0]), zs = poly.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), step = coarse ? 0.6 : 0.35;
    const nx = Math.ceil((x1 - x0) / step), nz = Math.ceil((z1 - z0) / step), pos = [], uv = [], colour = [], within = [], index = [];
    const onEdge = (x, z) => poly.reduce((best, a, i) => { const b = poly[(i + 1) % poly.length], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))), p = [a[0] + dx * t, a[1] + dz * t], d = Math.hypot(p[0] - x, p[1] - z); return d < best.d ? { d, p } : best; }, { d: 1e9, p: [x, z] }).p;
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      let x = x0 + (x1 - x0) * i / nx, z = z0 + (z1 - z0) * j / nz;
      const inside = inPoly(poly, x, z); within.push(inside);
      if (!inside) [x, z] = onEdge(x, z);
      const h = yAt(x, z);
      pos.push(x, h + lift, z); uv.push((i / nx), 1 - j / nz);
      const stripe = Math.sin((z + 0.09 * x) * Math.PI / 0.9) > 0 ? 1.05 : 0.93, k = stripe * (0.92 + 0.14 * Math.min(1, h / 1.1));
      colour.push(k, k, k);
    }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, e = c + 1;
      if (within[a] || within[b] || within[c] || within[e]) index.push(a, c, b, b, c, e);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setAttribute('color', new THREE.Float32BufferAttribute(colour, 3));
    geo.setIndex(index); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, material); m.receiveShadow = true; g.add(m);
  };

  /* ---- west of the court: the walk along the road, the raised lawn, the curved path, the planted wedge and bend ---- */
  const walk = surface(2, '#b9a993');
  slab(WEST, 0.0135, walk, 1 / 4);
  // behind the court: the pavement, the parking lane against the road with its bay lines and kerb, and parked cars
  slab(SIDEWALK, 0.0139, surface(1, '#d8ccb4'), 1 / 4);
  const tarmac = canvasTex(256, 256, (x, w) => { x.fillStyle = '#404449'; x.fillRect(0, 0, w, w); speckle(x, w, w, 5200, ['#4b4f55', '#383b40', '#52565b'], 1.5); }, true);
  slab(LANE, 0.0165, new THREE.MeshStandardMaterial({ map: tarmac, roughness: 0.95 }), 1 / 6);
  const paint = std('#e8e6df', { roughness: 0.8 }), tilt = Math.atan(0.0755);
  const BAY = 6.2, cars = [], tones = ['#f2f2f0', '#f2f2f0', '#c9ccd0', '#1c1d20', '#8d9196', '#e8e4da', '#24324a', '#f2f2f0', '#5b6066'];
  for (let n = 0, x = PARK_X[0] + 0.6; x + 0.05 < PARK_X[1]; n++, x += BAY) {
    block(paint, 0.09, 0.006, LANE_W - 0.25, x, 0.0166, roadZ(x) + 0.12 + (LANE_W - 0.25) / 2 + 0.05, tilt);
    if (x + BAY < PARK_X[1] && (n * 7) % 11 < 7) {
      const cx = x + BAY / 2 + (rnd() - 0.5) * 0.5;
      cars.push({ x: cx, z: roadZ(cx) + 0.12 + LANE_W / 2 + 0.05, y: 0.018, rot: tilt, c: tones[(n * 5) % tones.length], k: n % 3 });
    }
  }
  for (let x = PARK_X[0]; x < PARK_X[1] - 0.5; x += 1.5) {
    block(concrete, 1.52, 0.085, 0.16, x + 0.75, 0.012, roadZ(x + 0.75) + 0.12 + LANE_W, tilt);   // the kerb up to the pavement
    if (Math.floor((x - PARK_X[0]) / 1.5) % 3 === 0) block(paint, 0.9, 0.006, 0.09, x + 0.75, 0.0167, roadZ(x + 0.75) + 0.2, tilt);
  }
  if (addCars) addCars(THREE, { parent: g, list: cars, materials: carMats, mergeGeometries, lite: coarse, shadows: !coarse });
  const grass = surface(7, '#55872f', { vertexColors: true });
  lawn(LAWN, 0.019, grass);
  lawn(WEST_LAWN, 0.018, grass);
  lawn(BEND_LAWN, 0.017, grass);
  slab(ZONE, 0.014, stampedMat, 1 / 4);
  for (const [line, width] of [[CURVED_PATH, 2.2], [WEST_PATH, 2.0]]) {
    const b = band(smooth(line, 0.6), width);
    slab(b.ring, 0.0215, stampedMat, 1 / 4, false);
    edging(b.left, 0.026); edging(b.right, 0.026);
  }
  slab(SOUTH_PATH, 0.022, stampedMat, 1 / 4, false);
  edging([[-59.8, -75.2], [-57, -75.4], [-52, -76.0], [-46, -76.6], [-40.2, -76.9]], 0.027);
  edging([[-52, -74.1], [-46, -74.4], [-40.2, -74.6], [-30, -74.9], [-20, -74.95], [-13.6, -74.7]], 0.027);
  edging(LAWN.slice(0, 5), 0.024);
  // the two narrow concrete strips crossing the lawn beside the path (night photos)
  const southEdge = (x) => (x < -57 ? -75.3 : x < -52 ? -75.4 - (x + 57) / 5 * 0.6 : x < -46 ? -76.0 - (x + 52) / 6 * 0.6 : -76.6 - (x + 46) / 6.8 * 0.5);
  const strips = std('#8f8a7c', { roughness: 0.95 });
  for (const [from, to] of [[1.0, 1.25], [2.5, 3.3]]) {
    const line = [];
    for (let x = -58.2; x <= -40.3; x += 0.7) line.push([x, southEdge(x) - from - (to - from) * (x + 58.2) / 17.9]);
    edging(line, 0.012, 0.075, strips);
  }

  // the rubber floor: its own sharp picture
  const ring = courtRing();
  const xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1]), X0 = Math.min(...xs), Z0 = Math.min(...zs), W = Math.max(...xs) - X0, D = Math.max(...zs) - Z0, K = coarse ? 20 : 40;
  const floor = canvasTex(Math.round(W * K), Math.round(D * K), (x, w, h) => {
    const at = (a, b) => [(a - X0) * K, (b - Z0) * K];
    x.fillStyle = '#41688d'; x.fillRect(0, 0, w, h);
    speckle(x, w, h, w * h / 22, ['#3a6084', '#4a7195', '#35597b', '#52789a'], coarse ? 1 : 2);
    // dust lies paler along the southern and western edges, as in the video
    for (const [gx0, gy0, gx1, gy1] of [[0, h, 0, h - 4.2 * K], [0, 0, 3.6 * K, 0]]) { const gr = x.createLinearGradient(gx0, gy0, gx1, gy1); gr.addColorStop(0, 'rgba(176,186,190,.5)'); gr.addColorStop(1, 'rgba(176,186,190,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); }
    // the joints where the rubber was poured in bays
    x.strokeStyle = 'rgba(20,35,55,.22)'; x.lineWidth = 2;
    [-31.5, -21.2].forEach((a) => { x.beginPath(); x.moveTo(...at(a, Z0)); x.lineTo(...at(a, Z0 + D)); x.stroke(); });
    // orange discs, and the orange strips under the hurdles and beside the rail
    x.fillStyle = '#e57938';
    DISCS.forEach(([a, b]) => { x.beginPath(); x.arc(...at(a, b), 0.74 * K, 0, Math.PI * 2); x.fill(); });
    [[-31.4, -96.35, 9.6, 0.42], [-31.4, -94.55, 9.6, 0.42], [-19.4, -96.6, 0.5, 4.4]].forEach(([a, b, lw, lh]) => x.fillRect(...at(a, b), lw * K, lh * K));
    speckle(x, w, h, w * h / 160, ['rgba(255,255,255,.12)', 'rgba(10,20,35,.14)']);
  });
  floor.repeat.set(1 / W, 1 / D); floor.offset.set(-X0 / W, (Z0 + D) / D);
  slab(ring, 0.02, new THREE.MeshStandardMaterial({ map: floor, roughness: 0.96 }), 1, false);
  // its raised concrete edge
  ring.forEach(([ax, az], i) => { const [bx, bz] = ring[(i + 1) % ring.length], L = Math.hypot(bx - ax, bz - az); if (L > 0.02) block(concrete, L + 0.06, 0.075, 0.15, (ax + bx) / 2, 0.012, (az + bz) / 2, -Math.atan2(bz - az, bx - ax)); });

  // white rocks round the court: along its south side, and between it and the raised lawn
  const southStrip = [[-39.6, -78.05], [-13.3, -78.45], [-13.0, -77.35], [-39.6, -76.95]];
  const westStrip = [[-40.3, -97.4], [-39.55, -97.4], [-38.2, -78.1], [-39.15, -77.2], [-39.4, -80], [-39.7, -86], [-40.0, -92]];
  const rock = new THREE.DodecahedronGeometry(0.085, 0), count = coarse ? 600 : 1500;
  const rocks = new THREE.InstancedMesh(rock, std('#ffffff', { roughness: 0.95, flatShading: true }), count);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color();
  slab(southStrip, 0.0245, std('#cabb98', { roughness: 1 }), 1, false);
  slab(westStrip, 0.025, std('#cabb98', { roughness: 1 }), 1, false);
  let placed = 0;
  for (const [P, n] of [[southStrip, Math.round(count * 0.64)], [westStrip, Math.round(count * 0.36)]]) {
    const xs = P.map((p) => p[0]), zs = P.map((p) => p[1]);
    for (let tries = 0, done = 0; done < n && tries < n * 20 && placed < count; tries++) {
      const x = Math.min(...xs) + rnd() * (Math.max(...xs) - Math.min(...xs)), z = Math.min(...zs) + rnd() * (Math.max(...zs) - Math.min(...zs));
      if (!inPoly(P, x, z)) continue;
      const s = 0.6 + rnd() * 0.8;
      m4.compose(V(x, 0.035 + 0.045 * s, z), q.setFromEuler(e.set(rnd() * 3, rnd() * 3, rnd() * 3)), V(s, s * 0.7, s));
      rocks.setMatrixAt(placed, m4); rocks.setColorAt(placed, col.set(['#efe6d0', '#ddcfae', '#f6f0e0', '#cbbb97'][Math.floor(rnd() * 4)]));
      placed++; done++;
    }
  }
  rocks.count = placed; rocks.receiveShadow = true; g.add(rocks);

  // the shrub bed between the path and the track, its soil reaching right to the track's edge
  const trackEdge = smooth(SOUTH_TRACK, 0.8).map((p, i, L) => { const [ax, az] = L[Math.max(0, i - 1)], [bx, bz] = L[Math.min(L.length - 1, i + 1)], l = Math.hypot(bx - ax, bz - az) || 1; return [p[0] + (bz - az) / l * 1.36, p[1] - (bx - ax) / l * 1.36]; })
    .filter(([x, z]) => x > -52.2 && x < -13.8 && z < -68);
  const edgeAt = (x) => { for (let i = 1; i < trackEdge.length; i++) { const [ax, az] = trackEdge[i - 1], [bx, bz] = trackEdge[i]; if (x >= ax && x <= bx) return az + (bz - az) * (x - ax) / (bx - ax || 1); } return -72.6; };
  slab([...trackEdge, ...[...BED_NORTH].reverse()], 0.0235, soil, 1, false);
  const bedAt = (x) => { for (let i = 1; i < BED_NORTH.length; i++) { const [ax, az] = BED_NORTH[i - 1], [bx, bz] = BED_NORTH[i]; if (x >= ax && x <= bx) return az + (bz - az) * (x - ax) / (bx - ax); } return -74.7; };
  // low silver-grey shrubs, clipped loosely: each a dark heart in a cloud of small leaves
  const leaves = [], part = new THREE.Object3D();
  for (let i = 0; i < (coarse ? 100 : 300); i++) {
    const a = rnd() * Math.PI * 2, up = Math.acos(1 - 1.5 * rnd()), r = 0.34 + rnd() * 0.18;
    part.position.set(Math.sin(up) * Math.cos(a) * r, Math.cos(up) * r, Math.sin(up) * Math.sin(a) * r); part.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); part.updateMatrix();
    leaves.push(new THREE.PlaneGeometry(0.095, 0.05).applyMatrix4(part.matrix));
  }
  const leaf = mergeGeometries(leaves), heart = new THREE.IcosahedronGeometry(0.34, 1);
  const clumps = [];
  for (let x = -51.7; x < -13.8; x += 0.46) {
    const south = edgeAt(x) - 0.3, north = bedAt(x) + 0.32, rows = coarse ? 3 : 4;
    if (south < north) continue;
    for (let k = 0; k < rows; k++) {
      const z = north + (south - north) * k / (rows - 1) + (rnd() - 0.5) * 0.22;
      if (x > -31.7 && x < -19.3 && z > -73.55) continue;   // the stone seat stands here
      clumps.push([x + (rnd() - 0.5) * 0.3, z, 0.52 + rnd() * 0.3]);
    }
  }
  const foliage = new THREE.InstancedMesh(leaf, std('#ffffff', { roughness: 0.95, side: THREE.DoubleSide }), clumps.length);
  const hearts = new THREE.InstancedMesh(heart, std('#ffffff', { roughness: 1 }), clumps.length);
  clumps.forEach(([x, z, s], i) => {
    m4.compose(V(x, 0.02 + s * 0.12, z), q.setFromEuler(e.set(0, rnd() * 6, 0)), V(s, s * 0.82, s));
    foliage.setMatrixAt(i, m4); hearts.setMatrixAt(i, m4);
    const tone = ['#7d9184', '#91a294', '#6a806f', '#9dac9f'][Math.floor(rnd() * 4)];
    foliage.setColorAt(i, col.set(tone)); hearts.setColorAt(i, col.set(tone).multiplyScalar(0.55));
  });
  foliage.receiveShadow = hearts.receiveShadow = true; hearts.castShadow = !coarse; g.add(hearts, foliage);

  // the long seat: rough sandstone, a dark smooth cap, and a warm light line under the cap on the track side
  const stone = canvasTex(1024, 96, (x, w, h) => {
    x.fillStyle = '#c9a66f'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 1500; i++) { x.fillStyle = ['rgba(238,208,150,.6)', 'rgba(150,114,70,.5)', 'rgba(214,176,118,.7)'][i % 3]; x.beginPath(); const a = rnd() * w, b = rnd() * h, r = 4 + rnd() * 13; x.moveTo(a, b); x.lineTo(a + r, b + (rnd() - 0.5) * r); x.lineTo(a + rnd() * r, b + r * 0.8); x.fill(); }
    x.fillStyle = 'rgba(90,66,40,.35)'; for (let i = 0; i < w; i += 52) x.fillRect(i, 0, 2, h);
  });
  const stoneMat = new THREE.MeshStandardMaterial({ map: stone, roughness: 1, emissive: '#ffab45', emissiveMap: stone });
  glow(stoneMat, 0.55);
  const sx0 = -31.4, sx1 = -19.6, sz = -73.05, rise = -0.011 * 1;
  const seatLen = sx1 - sx0, mid = (sx0 + sx1) / 2, turn = -Math.atan2(0.2, seatLen);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(seatLen, 0.42, 0.5).rotateY(turn).translate(mid, 0.22 + rise, sz), stoneMat);
  wall.castShadow = wall.receiveShadow = true; g.add(wall);
  block(cap, seatLen + 0.14, 0.075, 0.68, mid, 0.43, sz, turn);
  block(warm, seatLen, 0.022, 0.015, mid, 0.405, sz + 0.268, turn);

  // bronze bollards with a light slot, along the bed
  LAMPS.forEach(([x, z]) => block(concrete, 0.56, 0.07, 0.56, x, yAt(x, z) - 0.005, z));
  BOLLARDS.forEach(([x, z]) => {
    block(bronze, 0.17, 1.0, 0.13, x, 0.02, z); block(warm, 0.045, 0.56, 0.012, x, 0.34, z + 0.07);
  });
  // a low clipped hedge along the north part of the planted strip beside the padel courts
  const box = [];
  for (let z = -96.6; z < -86; z += 0.42) for (let k = 0; k < 3; k++) box.push([-75.0 + k * 0.5 + (rnd() - 0.5) * 0.12, z + (rnd() - 0.5) * 0.15]);
  const hedge = new THREE.InstancedMesh(leaf, std('#ffffff', { roughness: 0.95, side: THREE.DoubleSide }), box.length), core = new THREE.InstancedMesh(heart, std('#ffffff', { roughness: 1 }), box.length);
  box.forEach(([x, z], i) => { m4.compose(V(x, yAt(x, z) + 0.22, z), q.setFromEuler(e.set(0, rnd() * 6, 0)), V(0.62, 0.7, 0.62)); hedge.setMatrixAt(i, m4); core.setMatrixAt(i, m4); hedge.setColorAt(i, col.set(['#2f5a24', '#3a6a2c', '#28501f'][i % 3])); core.setColorAt(i, col.set('#1f3d18')); });
  g.add(core, hedge);

  /* ---------- the equipment, where the satellite view and the videos put it ---------- */
  // a climbing wall of two dark panels in orange frames, braced from behind, facing east
  const climbingWall = (x, z) => {
    for (const s of [-1, 1]) {
      const c = z + s * 0.63;
      block(panelBlue, 0.09, 2.1, 1.1, x, 0.36, c);
      for (let i = 0; i < 14; i++) put(steel, new THREE.SphereGeometry(0.035, 6, 5).translate(x + 0.06, 0.6 + rnd() * 1.65, c + (rnd() - 0.5) * 0.9));
    }
    for (const c of [-1.22, -0.03, 0.03, 1.22]) pipe(orange, V(x, 0, z + c), V(x, 2.62, z + c), 0.05);
    for (const c of [-1.22, 1.22]) pipe(orange, V(x, 2.35, z + c), V(x - 1.15, 0, z + c), 0.045);
    pipe(orange, V(x, 2.5, z - 1.22), V(x, 2.5, z + 1.22), 0.045);
  };
  // a tall frame with an overhead ladder along x, curved braces to the ground, and (green) hanging rings
  const ladderFrame = (x, z, len, mat, rings) => {
    const H = 2.42, half = len / 2, w = 0.55;
    for (const u of [-half, 0, half]) for (const s of [-1, 1]) { pipe(mat, V(x + u, 0, z + s * w), V(x + u, H + 0.1, z + s * w), 0.052); put(steel, new THREE.SphereGeometry(0.065, 8, 6).translate(x + u, H + 0.12, z + s * w)); }
    for (const s of [-1, 1]) pipe(mat, V(x - half, H, z + s * w), V(x + half, H, z + s * w));
    for (let u = -half + 0.34; u < half - 0.2; u += 0.36) pipe(mat, V(x + u, H, z - w), V(x + u, H, z + w), 0.027);
    for (const u of [-half, half]) for (const s of [-1, 1]) bent(mat, [V(x + u, 1.72, z + s * w), V(x + u + Math.sign(u) * 0.42, 1.5, z + s * (w + 0.12)), V(x + u + Math.sign(u) * 0.85, 0.7, z + s * (w + 0.24)), V(x + u + Math.sign(u) * 1.1, 0.02, z + s * (w + 0.3))]);
    pipe(mat, V(x - half, 1.35, z - w), V(x - half, 1.35, z + w), 0.03);
    pipe(mat, V(x, 1.1, z - w), V(x + half, 1.1, z - w), 0.027);
    if (rings) for (const u of [-half * 0.62, -half * 0.3]) for (const s of [-0.24, 0.24]) { pipe(steel, V(x + u, H, z + s), V(x + u, 1.85, z + s), 0.008); put(mat, new THREE.TorusGeometry(0.11, 0.018, 6, 18).translate(x + u, 1.74, z + s)); }
  };
  // a jumping box: coloured sides with an arch cut through, a grey grip top
  const stepBox = (x, z, mat) => {
    const s = new THREE.Shape(); s.moveTo(-0.29, 0); s.lineTo(-0.25, 0.43); s.lineTo(0.25, 0.43); s.lineTo(0.29, 0); s.lineTo(0.17, 0); s.absarc(0, 0.06, 0.17, 0, Math.PI, false); s.lineTo(-0.17, 0); s.closePath();
    put(mat, new THREE.ExtrudeGeometry(s, { depth: 0.86, bevelEnabled: false }).translate(0, 0, -0.43).rotateY(Math.PI / 2).translate(x, 0.02, z));
    block(steel, 0.9, 0.04, 0.52, x, 0.45, z);
  };
  // an inverted U of bent tube: between two points on the floor
  const uBar = (mat, ax, az, bx, bz, h, r = 0.038) => {
    const dx = bx - ax, dz = bz - az, l = Math.hypot(dx, dz), ux = dx / l * 0.16, uz = dz / l * 0.16;
    pipe(mat, V(ax, 0, az), V(ax, h - 0.16, az), r); pipe(mat, V(bx, 0, bz), V(bx, h - 0.16, bz), r);
    bent(mat, [V(ax, h - 0.16, az), V(ax + ux * 0.3, h - 0.045, az + uz * 0.3), V(ax + ux, h, az + uz)], r);
    pipe(mat, V(ax + ux, h, az + uz), V(bx - ux, h, bz - uz), r);
    bent(mat, [V(bx - ux, h, bz - uz), V(bx - ux * 0.3, h - 0.045, bz - uz * 0.3), V(bx, h - 0.16, bz)], r);
  };

  climbingWall(-36.2, -89.2);                                   // west end
  ladderFrame(-33.2, -82.3, 4.6, green, true);                  // south-west
  ladderFrame(-25.2, -82.5, 5.4, orange, false);                // south
  ladderFrame(-35.2, -94.6, 2.4, green, false);                 // north-west
  [[-84.3, green], [-86.1, green], [-88.0, orange], [-89.8, orange]].forEach(([z, m]) => stepBox(-19.3, z, m));   // four boxes in a row, east
  uBar(green, -22.9, -92.5, -20.9, -92.5, 1.05); uBar(green, -22.9, -93.45, -20.9, -93.45, 1.05);                 // parallel bars
  // the long low rail near the north-east corner: three posts and a bar
  for (const z of [-97.0, -94.5, -92.0]) { pipe(orange, V(-16.4, 0, z), V(-16.4, 1.02, z), 0.062); put(steel, new THREE.CylinderGeometry(0.075, 0.075, 0.05, 10).translate(-16.4, 1.04, z)); }
  pipe(orange, V(-16.4, 0.92, -97.0), V(-16.4, 0.92, -92.0), 0.043);
  for (let k = 0; k < 7; k++) uBar(orange, -30.9 + k * 1.35, -96.2, -30.9 + k * 1.35, -94.5, 0.86, 0.034);          // the row of hurdles along the north side
  uBar(orange, -38.0, -84.6, -38.0, -86.4, 0.95); uBar(orange, -37.1, -84.6, -37.1, -86.4, 0.95);                 // low bars, west

  /* ---------- basketball: three hoops at three heights along the east side, facing into the court (client, 2026-11-28) ---------- */
  const white = std('#f3f4f2', { roughness: 0.4 }), red = std('#d23a2c', { roughness: 0.5 }), rimM = std('#f06a1c', { roughness: 0.4, metalness: 0.4 });
  const netM = std('#f4f4f4', { roughness: 0.8, wireframe: true }), dark = std('#1c1f24', { roughness: 0.55, metalness: 0.4 }), pad = std('#1d4f96', { roughness: 0.85 });
  [[-89.6, 2.05], [-85.7, 2.55], [-81.8, 3.05]].forEach(([z, rim], i) => {
    const px = -14.55, bx = -15.25, top = rim + 0.9;
    block(dark, 0.7, 0.07, 0.8, px, 0.02, z);                                  // base plate
    pipe(dark, V(px, 0, z), V(px, rim + 0.25, z), 0.065);
    block(pad, 0.2, 1.5, 0.2, px, 0.09, z);                                    // the padded sleeve round the post
    pipe(dark, V(px, rim + 0.22, z), V(bx + 0.05, rim + 0.34, z), 0.045);      // arm and stay to the board
    pipe(dark, V(px, rim - 0.35, z), V(bx + 0.05, rim + 0.05, z), 0.03);
    block(white, 0.05, 1.05, 1.3, bx, rim - 0.15, z);                          // the backboard
    for (const [h, w, y, dz] of [[0.04, 1.36, rim - 0.18, 0], [0.04, 1.36, top, 0], [1.1, 0.04, rim - 0.16, -0.66], [1.1, 0.04, rim - 0.16, 0.66]]) block(pad, 0.065, h, w, bx, y, z + dz);
    for (const [h, w, y, dz] of [[0.04, 0.56, rim, 0], [0.04, 0.56, rim + 0.4, 0], [0.44, 0.04, rim, -0.28], [0.44, 0.04, rim, 0.28]]) block(red, 0.014, h, w, bx - 0.03, y, z + dz);
    put(rimM, new THREE.TorusGeometry(0.23, 0.018, 8, 28).rotateX(Math.PI / 2).translate(bx - 0.28, rim, z));
    pipe(rimM, V(bx - 0.02, rim, z), V(bx - 0.07, rim, z), 0.03);
    put(netM, new THREE.CylinderGeometry(0.22, 0.14, 0.4, 12, 4, true).translate(bx - 0.28, rim - 0.21, z));
    if (i === 1) put(rimM, new THREE.SphereGeometry(0.12, 16, 12).translate(-16.9, 0.14, z + 0.7));   // a ball left on the floor
  });

  /* ---------- table tennis: the folding blue table on wheels from the client's picture (2.74 x 1.525 x 0.76 m) ---------- */
  const top = std('#3f63a8', { roughness: 0.45 });
  for (const [x, z] of PINGPONG) {
    const H = 0.76;
    block(top, 2.74, 0.025, 1.525, x, H - 0.025, z);
    for (const s of [-1, 1]) { block(white, 2.74, 0.004, 0.022, x, H, z + s * 0.75); block(white, 0.022, 0.004, 1.525, x + s * 1.36, H, z); block(dark, 2.78, 0.05, 0.022, x, H - 0.055, z + s * 0.773); block(dark, 0.022, 0.05, 1.56, x + s * 1.38, H - 0.055, z); }
    block(white, 2.74, 0.004, 0.012, x, H, z);
    block(netM, 0.012, 0.15, 1.72, x, H, z); block(white, 0.02, 0.022, 1.72, x, H + 0.14, z);
    for (const s of [-1, 1]) block(dark, 0.04, 0.2, 0.04, x, H - 0.03, z + s * 0.86);
    for (const u of [-1.08, -0.28, 0.28, 1.08]) {
      for (const s of [-1, 1]) {
        pipe(dark, V(x + u, 0.09, z + s * 0.6), V(x + u, H - 0.05, z + s * 0.6), 0.022);
        if (Math.abs(u) < 1) { put(dark, new THREE.CylinderGeometry(0.062, 0.062, 0.035, 14).rotateX(Math.PI / 2).translate(x + u, 0.075, z + s * 0.66)); pipe(dark, V(x + u, 0.1, z + s * 0.6), V(x + u, 0.1, z + s * 0.66), 0.016); }
      }
      pipe(dark, V(x + u, 0.3, z - 0.6), V(x + u, 0.3, z + 0.6), 0.018); pipe(dark, V(x + u, H - 0.09, z - 0.6), V(x + u, H - 0.09, z + 0.6), 0.025);
    }
    for (const s of [-1, 1]) { pipe(dark, V(x - 1.08, H - 0.1, z + s * 0.6), V(x + 1.08, H - 0.1, z + s * 0.6), 0.025); pipe(dark, V(x - 1.08, 0.32, z + s * 0.6), V(x - 0.75, H - 0.1, z + s * 0.6), 0.012); pipe(dark, V(x + 1.08, 0.32, z + s * 0.6), V(x + 0.75, H - 0.1, z + s * 0.6), 0.012); }
    // two bats and three balls
    for (const [u, w, a] of [[-0.7, 0.35, 0.5], [0.9, -0.3, 2.6]]) { put(red, new THREE.CylinderGeometry(0.085, 0.085, 0.016, 18).translate(x + u, H + 0.012, z + w)); block(std('#b9884f'), 0.12, 0.018, 0.032, x + u + Math.cos(a) * 0.13, H + 0.004, z + w - Math.sin(a) * 0.13, a); }
    for (const [u, w] of [[-1.0, -0.2], [-0.92, -0.26], [-0.86, -0.17]]) put(white, new THREE.SphereGeometry(0.022, 10, 8).translate(x + u, H + 0.022, z + w));
  }

  /* ---------- table football: the mahogany table from the client's picture (about 1.4 x 0.75 x 0.9 m) ---------- */
  const wood = std('#5b231d', { roughness: 0.45 }), chrome = std('#cfd4d8', { metalness: 0.85, roughness: 0.25 });
  const yellow = std('#e8b53a', { roughness: 0.5 }), ivory = std('#f4efe2', { roughness: 0.5 }), black = std('#141414', { roughness: 0.6 });
  const pitchMat = new THREE.MeshStandardMaterial({ roughness: 0.6 });
  const pitchTex = canvasTex(512, 256, (p, w, h) => {
    for (let i = 0; i < 10; i++) { p.fillStyle = i % 2 ? '#2f8a3c' : '#3a9c47'; p.fillRect(i * w / 10, 0, w / 10 + 1, h); }
    p.strokeStyle = '#eef4ee'; p.lineWidth = 4; p.strokeRect(14, 14, w - 28, h - 28); p.beginPath(); p.moveTo(w / 2, 14); p.lineTo(w / 2, h - 14); p.stroke(); p.beginPath(); p.arc(w / 2, h / 2, 40, 0, Math.PI * 2); p.stroke();
    for (const s of [0, 1]) p.strokeRect(s ? w - 84 : 14, h / 2 - 56, 70, 112);
  });
  pitchMat.map = pitchTex;
  for (const [x, z] of FOOSBALL) {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { block(wood, 0.11, 0.62, 0.11, x + sx * 0.6, 0.02, z + sz * 0.29); block(black, 0.13, 0.05, 0.13, x + sx * 0.6, 0.015, z + sz * 0.29); }
    for (const sx of [-1, 1]) pipe(chrome, V(x + sx * 0.6, 0.24, z - 0.29), V(x + sx * 0.6, 0.24, z + 0.29), 0.022);
    block(wood, 1.4, 0.05, 0.76, x, 0.6, z);                                    // floor of the box
    for (const s of [-1, 1]) { block(wood, 1.4, 0.27, 0.055, x, 0.65, z + s * 0.353); block(wood, 0.065, 0.27, 0.65, x + s * 0.668, 0.65, z); }
    g.add(new THREE.Mesh(new THREE.PlaneGeometry(1.27, 0.65).rotateX(-Math.PI / 2).translate(x, 0.703, z), pitchMat));
    // eight rods: keeper, two backs, five midfield, three forwards for each side, the teams facing each other
    [[1, yellow], [2, yellow], [3, ivory], [5, yellow], [5, ivory], [3, yellow], [2, ivory], [1, ivory]].forEach(([men, team], i) => {
      const rx = x - 0.56 + i * 0.16, ry = 0.84, side = team === yellow ? 1 : -1;
      pipe(chrome, V(rx, ry, z - 0.5), V(rx, ry, z + 0.5), 0.011);
      pipe(black, V(rx, ry, z + side * 0.5), V(rx, ry, z + side * 0.64), 0.03);
      for (const s of [-1, 1]) put(black, new THREE.CylinderGeometry(0.026, 0.026, 0.02, 12).rotateX(Math.PI / 2).translate(rx, ry, z + s * 0.385));
      for (let m = 0; m < men; m++) {
        const mz = z + (m - (men - 1) / 2) * Math.min(0.2, 0.52 / men);
        block(team, 0.032, 0.085, 0.042, rx, 0.755, mz); block(team, 0.022, 0.045, 0.03, rx, 0.712, mz); put(team, new THREE.SphereGeometry(0.021, 10, 8).translate(rx, 0.868, mz));
      }
    });
    for (const s of [-1, 1]) {
      pipe(chrome, V(x + s * 0.668, 0.95, z - 0.2), V(x + s * 0.668, 0.95, z + 0.2), 0.006);   // the score beads
      for (let b = 0; b < 10; b++) put(b % 5 === 4 ? yellow : ivory, new THREE.SphereGeometry(0.017, 8, 6).translate(x + s * 0.668, 0.95, z - 0.17 + b * 0.028 + (b > 5 ? 0.06 : 0)));
      for (const t of [-1, 1]) { block(black, 0.03, 0.05, 0.03, x + s * 0.668, 0.915, z + t * 0.21); put(black, new THREE.TorusGeometry(0.045, 0.014, 8, 18).rotateX(Math.PI / 2).translate(x + s * 0.64, 0.93, z + t * 0.31)); }
    }
  }

  for (const [mat, list] of bins) {
    const clean = list.map((geo) => { if (!geo.attributes.uv) geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(geo.attributes.position.count * 2), 2)); return geo; });
    const m = new THREE.Mesh(mergeGeometries(clean), mat); m.castShadow = true; m.receiveShadow = true; g.add(m);
  }
}
