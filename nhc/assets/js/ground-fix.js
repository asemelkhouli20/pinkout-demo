// Where the painted drawing differs from what is built (satellite view, Google Maps, the client's photos and videos):
// the blue fitness court is much smaller than drawn, there is a raised lawn west of it, and the red track does not run
// north of them. The painted ground and its surface map are corrected as they load, so grass looks and behaves like
// grass; the court, the strip south of it and the track's real way are then built over this (fitness-court.js).

import { OLD_TRACK, TRACK_LAWN, TRACK_LAWN_RIM } from './fitness-court.js?v=32';

const DRAWN = { x0: -67.5, x1: -13.5, z0: -99, z1: -70.5 };   // the area the drawing paints as rubber
const AREA = { x0: -74, x1: -10, z0: -102, z1: -57 };       // everything that is repainted
const LAWN = 7, PAVERS = 2, RUBBER = 11, DOTS = 12, PEBBLES = 6, PLAZA = 15, KERB_LINE = 17;
const inPoly = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, az] = P[i], [bx, bz] = P[j]; if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) c = !c; } return c; };
const box = (P) => { const xs = P.map((p) => p[0]), zs = P.map((p) => p[1]); return [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]; };
const RIM_BOX = box(TRACK_LAWN_RIM);

const toOldTrack = (x, z) => { let m = 1e9; for (let i = 1; i < OLD_TRACK.length; i++) { const [ax, az] = OLD_TRACK[i - 1], [bx, bz] = OLD_TRACK[i], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); m = Math.min(m, Math.hypot(ax + dx * t - x, az + dz * t - z)); } return m; };

// colour and ids: images of one ground tile covering x0..x0+w, z0..z0+d. Returns corrected canvases (or null)
export function fixGround(colour, ids, x0, z0, w, d) {
  if (x0 > AREA.x1 || x0 + w < AREA.x0 || z0 > AREA.z1 || z0 + d < AREA.z0) return null;
  const canvas = (img) => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingEnabled = false; x.drawImage(img, 0, 0); return c; };
  const out = canvas(colour), idc = ids ? canvas(ids) : null;
  const paint = (c, edit) => {
    const W = c.width, H = c.height, kx = W / w, kz = H / d;
    const i0 = Math.max(0, Math.floor((AREA.x0 - x0) * kx)), i1 = Math.min(W, Math.ceil((AREA.x1 - x0) * kx));
    const j0 = Math.max(0, Math.floor((AREA.z0 - z0) * kz)), j1 = Math.min(H, Math.ceil((AREA.z1 - z0) * kz));
    if (i1 <= i0 || j1 <= j0) return;
    const g = c.getContext('2d', { willReadFrequently: true }), img = g.getImageData(i0, j0, i1 - i0, j1 - j0);
    for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) edit(img.data, ((j - j0) * (i1 - i0) + (i - i0)) * 4, x0 + (i + 0.5) / kx, z0 + (j + 0.5) / kz, i, j);
    g.putImageData(img, i0, j0);
  };
  // what the drawing painted as court: blue rubber, orange dots and the dots' pale rims
  const isRubber = (r, g, b) => (b > r + 14 && b > 80) || (r > 140 && r > g + 30 && g > b) || (r > 150 && g > 135 && b > 115 && Math.abs(r - g) < 40);
  const isTrack = (r, g, b) => r > 70 && r > g + 22 && r > b + 22;
  const noise = (i, j) => { const n = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return n - Math.floor(n); };
  const toId = new Map();
  // the surface ids under the colour picture, for the lawn that replaces the gravel band north of the track
  const idData = idc ? idc.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, idc.width, idc.height).data : null;
  const idAt = (i, j) => (idData ? idData[(Math.floor((j + 0.5) * idc.height / out.height) * idc.width + Math.floor((i + 0.5) * idc.width / out.width)) * 4] : -1);
  const toTrackLawn = (x, z, i, j) => {
    if (x < RIM_BOX[0] || x > RIM_BOX[1] || z < RIM_BOX[2] || z > RIM_BOX[3] || !inPoly(TRACK_LAWN_RIM, x, z)) return false;
    if (inPoly(TRACK_LAWN, x, z)) return true;
    const id = idAt(i, j); return id === PEBBLES || id === PLAZA || id === KERB_LINE;   // the drawn rims just outside it
  };
  paint(out, (p, k, x, z, i, j) => {
    const r = p[k], g = p[k + 1], b = p[k + 2];
    if (toTrackLawn(x, z, i, j)) {
      const m = 0.9 + 0.2 * noise(i >> 1, j >> 1) + 0.05 * noise(i >> 4, j >> 4);
      p[k] = 78 * m; p[k + 1] = 136 * m; p[k + 2] = 45 * m; toId.set(j * out.width + i, LAWN);
    } else if (x > DRAWN.x0 && x < DRAWN.x1 && z > DRAWN.z0 && z < DRAWN.z1 && isRubber(r, g, b) && !(z < -97.6 && toOldTrack(x, z) < 2.2)) {   // lawn
      const m = 0.9 + 0.2 * noise(i >> 1, j >> 1) + 0.05 * noise(i >> 4, j >> 4);
      p[k] = 78 * m; p[k + 1] = 136 * m; p[k + 2] = 45 * m; toId.set(j * out.width + i, LAWN);
    } else if (toOldTrack(x, z) < 2.3 && (isTrack(r, g, b) || (toOldTrack(x, z) < 1.5 && r > 150 && r > b + 8))) {   // the track that is not there: paving
      const m = 0.95 + 0.1 * noise(i >> 1, j >> 1);
      p[k] = 205 * m; p[k + 1] = 193 * m; p[k + 2] = 168 * m; toId.set(j * out.width + i, PAVERS);
    }
  });
  if (idc) {
    const kx = out.width / idc.width, kz = out.height / idc.height;
    paint(idc, (p, k, x, z, i, j) => {
      const now = toId.get(Math.floor((j + 0.5) * kz) * out.width + Math.floor((i + 0.5) * kx));
      if (now !== undefined) p[k] = p[k + 1] = p[k + 2] = now;
      else if ((p[k] === RUBBER || p[k] === DOTS) && x > DRAWN.x0 && x < DRAWN.x1 && z > DRAWN.z0 && z < DRAWN.z1) p[k] = p[k + 1] = p[k + 2] = LAWN;
    });
  }
  return { colour: out, ids: idc };
}
