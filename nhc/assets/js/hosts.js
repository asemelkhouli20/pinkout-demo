// Organizers with a post of their own (client, 2026-11-28: in the kids' zone and at the fitness court): they welcome at
// the way in, watch over the equipment, cheer a game on, or go round the children's workshop tables.
//   items: { t: 'hosts', list: [{ x, z, who, role: 'greet' | 'watch' | 'coach', look: [x, z] } | { role: 'tables', who, from }] }
//   'tables' walks the outside of the group of round tables, stopping at each one to talk with the children.

export function buildHosts({ THREE, g, items, tables, makePeople, mergeGeometries, rnd, tmp, ground, lite, keepOut = [] }) {
  const face = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
  const list = [], roles = [];
  // the round of the workshop tables (client, 2026-11-29: never through them): the tables stand in two rows either side
  // of an aisle; the organizer walks up and down the middle of the aisle, stopping beside each table, facing it
  let round = null;
  if (tables.length > 1) {
    const mz = tables.reduce((s, t) => s + t.z, 0) / tables.length;
    const rowA = tables.filter((t) => t.z < mz), rowB = tables.filter((t) => t.z >= mz);
    const mean = (r) => r.reduce((s, t) => s + t.z, 0) / Math.max(1, r.length);
    const aisle = rowA.length && rowB.length ? (mean(rowA) + mean(rowB)) / 2 : mz + 2.8;
    const along = tables.map((t) => ({ x: t.x, z: aisle, tx: t.x, tz: t.z })).sort((a, b) => a.x - b.x);
    const stops = [...along, ...along.slice(1, -1).reverse()];   // up the aisle and back down it
    const legs = stops.map((p, i) => { const q = stops[(i + 1) % stops.length]; return { stay: 6, walk: Math.max(0.01, Math.hypot(q.x - p.x, q.z - p.z)) / 0.78 }; });
    round = { stops, legs, cycle: legs.reduce((s, l) => s + l.stay + l.walk, 0) };
  }
  for (const item of items) for (const h of item.list) {
    if (h.role === 'tables') {
      if (!round) continue;
      const first = round.stops[0];
      roles.push({ ...h, i: list.length }); list.push([first.x, first.z, h.who, 0]);
    } else {
      const r = face(h.x, h.z, ...h.look);
      roles.push({ ...h, r, i: list.length }); list.push([h.x, h.z, h.who, r]);
      keepOut.push([h.x, h.z, 0.45]);
    }
  }
  if (!list.length) return null;
  const crowd = makePeople(THREE, { mergeGeometries, rnd, tmp, ground, lite }, list);
  g.add(crowd);
  const pose = crowd.userData.pose, real = !!crowd.userData.real && !!crowd.userData.has?.('wave');
  const pulse = (t, every, from, to) => Math.max(0, Math.min(1, Math.min((t % every) - from, to - (t % every)) * 2.5));
  return (t) => {
    for (const h of roles) {
      const u = t + h.i * 2.7;
      if (h.role === 'tables') {
        let left = (t + (h.from || 0) * round.cycle) % round.cycle, at = 0;
        while (left > round.legs[at].stay + round.legs[at].walk) { left -= round.legs[at].stay + round.legs[at].walk; at++; }
        const a = round.stops[at], b = round.stops[(at + 1) % round.stops.length], leg = round.legs[at];
        if (left < leg.stay) {
          // bends to the table: points something out, then claps for what the children made
          const clap = left > 4, amount = clap ? pulse(left, 99, 4.2, 5.8) : 0.8 * pulse(left, 99, 0.5, 3.6);
          pose(h.i, a.x, 0, a.z, face(a.x, a.z, a.tx, a.tz) + Math.sin(u) * 0.08, u * (clap ? 11 : 4), amount, clap ? 'clap' : 'talk');
        } else {
          const k = (left - leg.stay) / leg.walk, walked = k * leg.walk * 0.78;
          if (Math.hypot(b.x - a.x, b.z - a.z) < 0.05) pose(h.i, a.x, 0, a.z, face(a.x, a.z, b.tx, b.tz), u * 4, 0.3, 'talk');   // the table across the aisle: just turns to it
          else pose(h.i, a.x + (b.x - a.x) * k, 0, a.z + (b.z - a.z) * k, face(a.x, a.z, b.x, b.z), walked / 0.62 * Math.PI, 1, real ? 'go' : 'walk');
        }
        continue;
      }
      let mode = 'talk', amount = 0, turn = Math.sin(u * 0.42) * 0.34;
      if (h.role === 'greet') {
        const k = u % 9;
        if (k < 3.2) { amount = 0.8 * pulse(u, 9, 0.2, 3.1); if (real) { mode = 'wave'; amount = pulse(u, 9, 0.2, 3.1); } }   // «welcome»
        else if (k > 4.4 && k < 6.8) { mode = 'point'; amount = pulse(u, 9, 4.5, 6.7); turn = -0.55; }   // «this way in»
      } else if (h.role === 'coach') {
        const k = u % 8;
        if (k < 2.4) { mode = 'point'; amount = pulse(u, 8, 0.2, 2.3); turn *= 0.3; }
        else if (k > 4 && k < 6.4) { mode = 'clap'; amount = pulse(u, 8, 4.1, 6.3); }
        else if (real && k > 6.6) { mode = 'excited'; amount = 0.8 * pulse(u, 8, 6.6, 7.95); }      // «well played, again!»
      } else { turn = Math.sin(u * 0.3) * 0.85; amount = 0.55 * pulse(u, 12, 7, 9.5); if (real && amount === 0) mode = u % 24 < 12 ? 'look' : 'still'; }   // watching over them
      pose(h.i, h.x, 0, h.z, h.r + turn, u * (mode === 'clap' ? 11 : 4), amount, mode);
    }
    crowd.userData.commit();
  };
}
