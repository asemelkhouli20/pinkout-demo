// Real leaves and flowers (client, 2 Dec 2026: «the shrubs look wrong — use real material from the internet»).
// Poly Haven's CC0 plant scans (assets/tex/leaves/: shrub_04, shrub_02, periwinkle_plant, flower_gazania) come as an
// atlas of single photographed leaves and flowers with a cut-out mask. Here every one of them is cut out (connected
// parts of the mask) and kept as a small grey picture: its veins, gloss and edges, without its colour, so
// vegetation.js can paint the clumps for each plant in that plant's colours. Desktop only; loaded before the park.

const SRC = { broad: 'shrub_04', narrow: 'shrub_02', glossy: 'periwinkle_plant', lobed: 'flower_gazania' };
let RES = null, P = null;
export const leafPhotos = () => RES;
export function loadLeafPhotos() {
  P ||= Promise.all(Object.entries(SRC).map(async ([k, id]) => [k, await cut(id)]))
    .then((e) => { RES = Object.fromEntries(e); return RES; })
    .catch((err) => { console.warn('leaf photos not loaded', err); return null; });
  return P;
}

const img = (u) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = u; });

async function cut(id) {
  const [d, a] = await Promise.all([img(`assets/tex/leaves/${id}_diff.jpg?v=1`), img(`assets/tex/leaves/${id}_alpha.jpg?v=1`)]);
  const W = d.width, H = d.height;
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const dc = cv(W, H), dg = dc.getContext('2d', { willReadFrequently: true }); dg.drawImage(d, 0, 0);
  const ac = cv(W, H), ag = ac.getContext('2d', { willReadFrequently: true }); ag.drawImage(a, 0, 0, W, H);
  const D = dg.getImageData(0, 0, W, H).data, A = ag.getImageData(0, 0, W, H).data;
  // label the mask at quarter size, then cut each part at full size
  const s = 4, w = W / s, h = H / s, m = new Uint8Array(w * h), lab = new Int32Array(w * h).fill(-1);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) m[j * w + i] = A[((j * s + 2) * W + i * s + 2) * 4] > 128 ? 1 : 0;
  const parts = [];
  for (let k = 0; k < w * h; k++) {
    if (!m[k] || lab[k] >= 0) continue;
    const st = [k]; lab[k] = parts.length; let x0 = w, y0 = h, x1 = 0, y1 = 0, n = 0;
    while (st.length) {
      const q = st.pop(), x = q % w, y = (q / w) | 0; n++;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
        const r = yy * w + xx; if (m[r] && lab[r] < 0) { lab[r] = parts.length; st.push(r); }
      }
    }
    parts.push({ x0, y0, x1, y1, n });
  }
  const leaves = [], flowers = [];
  for (const p of parts) {
    const bw = p.x1 - p.x0 + 1, bh = p.y1 - p.y0 + 1;
    // single leaves and flowers only: not the bark and stem strips, not thin twigs, not specks
    if (p.n < 30 || bw > w * 0.3 || bh > h * 0.42 || p.n / (bw * bh) < 0.28) continue;
    const X = p.x0 * s, Y = p.y0 * s, CW = bw * s, CH = bh * s;
    let sr = 0, sg = 0, sb = 0, sl = 0, c = 0;
    for (let y = Y; y < Y + CH; y++) for (let x = X; x < X + CW; x++) {
      const o = (y * W + x) * 4; if (A[o] < 128) continue;
      sr += D[o]; sg += D[o + 1]; sb += D[o + 2]; sl += 0.3 * D[o] + 0.59 * D[o + 1] + 0.11 * D[o + 2]; c++;
    }
    if (!c) continue;
    const mr = sr / c, mg = sg / c, mb = sb / c, ml = sl / c;
    const mx = Math.max(mr, mg, mb), mn = Math.min(mr, mg, mb), sat = mx ? (mx - mn) / mx : 0;
    const flower = sat > 0.45 && !(mg >= mr && mg >= mb);   // pink, orange, yellow: a flower or a petal, not a leaf
    // the grey picture: the photo's shading round its mean, so a colour multiplied over it keeps the detail
    const L = Math.max(CW, CH), k = Math.min(1, 48 / L), ow = Math.max(4, Math.round(CW * k)), oh = Math.max(4, Math.round(CH * k));
    const full = cv(CW, CH), fg = full.getContext('2d'), id = fg.createImageData(CW, CH);
    for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
      const o = ((Y + y) * W + X + x) * 4, t = (y * CW + x) * 4;
      const lum = 0.3 * D[o] + 0.59 * D[o + 1] + 0.11 * D[o + 2];
      const g = Math.max(0, Math.min(255, (lum / ml) * 200));
      id.data[t] = id.data[t + 1] = id.data[t + 2] = g; id.data[t + 3] = A[o];
    }
    fg.putImageData(id, 0, 0);
    const out = cv(ow, oh), og = out.getContext('2d'); og.imageSmoothingQuality = 'high'; og.drawImage(full, 0, 0, ow, oh);
    (flower ? flowers : leaves).push(out);
  }
  return { leaves, flowers };
}
