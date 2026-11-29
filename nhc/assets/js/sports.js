// What a tournament needs beside the pitch and the padel courts (client, 2026-11-28): a registration and organization
// desk with its organizers and the next team waiting in its bibs, a referees' table with the score, and the padel
// referees on their stands at the net. (The welcome arch is the shared zoneArch; the players wear numbered bibs.)
//   items: { t: 'regDesk' | 'refTable' | 'refStand', x, z, a (facing, rotation y), team?, score? }

export const BIBS = { orange: '#f2611c', blue: '#1d62c9', yellow: '#f0c21c', red: '#cf2436', purple: '#7a3fb3', green: '#17914d' };

export function buildSportsDesks({ THREE, g, items, at, mesh, box, std, sign, M, makePeople, mergeGeometries, rnd, tmp, ground, lite, keepOut = [] }) {
  const list = [], actors = [];
  const add = (o, lx, lz, who, face, y0 = 0, colour, number) => {
    const p = new THREE.Vector3(lx, 0, lz).applyAxisAngle(new THREE.Vector3(0, 1, 0), o.rotation.y).add(o.position);
    const rot = o.rotation.y + face;
    list.push([p.x, p.z, who, rot, y0, colour, number]);
    keepOut.push([p.x, p.z, 0.42]);
    actors.push({ x: p.x, z: p.z, r: rot, y0, who });
    return actors.length - 1;
  };
  const cloth = std('#0d5c38', { roughness: 0.85 }), laptop = std('#2a2e33', { roughness: 0.4, metalness: 0.5 }), paper = std('#f5f3ec', { roughness: 0.9 }), shorts = std('#15161a', { roughness: 0.85 });
  const roles = [];
  for (const it of items) {
    const o = at(it.x, it.z, it.a);   // local +z faces the people arriving
    if (it.t === 'regDesk' || it.t === 'refTable') {
      const ref = it.t === 'refTable', w = ref ? 2.2 : 1.8;
      const board = sign(ref ? 'طاولة التحكيم' : 'التنظيم والتسجيل', { sub: it.sport, aspect: w / 0.62 });
      mesh(box(w, 0.74, 0.7), [cloth, cloth, cloth, cloth, board, cloth], o);
      mesh(box(w + 0.1, 0.045, 0.8, 0, 0.74, 0), M.white, o);
      for (const [u, v] of [[-0.55, -0.05], [0.5, -0.08]]) {
        mesh(box(0.34, 0.016, 0.24, u, 0.787, v), laptop, o);
        const lid = mesh(box(0.34, 0.23, 0.012, 0, 0, 0), laptop, o); lid.position.set(u, 0.795, v + 0.13); lid.rotation.x = 0.28;
      }
      mesh(box(0.21, 0.008, 0.3, 0.02, 0.787, 0.1), paper, o);
      // a small canopy over the desk
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.3, 8).translate(sx * (w / 2 + 0.25), 1.15, sz * 0.85 - 0.35), M.metal, o);
      mesh(box(w + 0.7, 0.1, 1.9, 0, 2.3, -0.35), cloth, o);
      const title = sign(ref ? 'لجنة التحكيم' : 'سجّل فريقك هنا', { sub: it.sport, aspect: (w + 0.7) / 0.34 });
      mesh(box(w + 0.72, 0.34, 0.06, 0, 2.02, 0.6), [cloth, cloth, cloth, cloth, title, title], o);
      if (ref) {
        // the score board at the end of the table
        const score = sign(it.score || '0 : 0', { sub: 'النتيجة', aspect: 1.5 });
        mesh(box(0.08, 1.15, 0.08, w / 2 + 0.55, 0, 0.15), M.black, o);
        mesh(box(0.9, 0.6, 0.08, w / 2 + 0.55, 1.15, 0.15), [M.black, M.black, M.black, M.black, score, score], o);
        roles.push({ kind: 'judge', i: add(o, -0.5, -0.62, 'ref', 0), beat: 0.4 });
        roles.push({ kind: 'judge', i: add(o, 0.5, -0.62, 'ref', 0), beat: 2.9 });
      } else {
        roles.push({ kind: 'clerk', i: add(o, -0.45, -0.62, it.clerk || 'orgM', 0), beat: 1.1 });
        roles.push({ kind: 'clerk', i: add(o, 0.45, -0.62, it.clerk || 'orgM', 0), beat: 3.6 });
        // the next team waiting to be written in, one behind the other in front of the desk
        [[-0.35, 0.85], [-0.2, 1.65], [0.05, 2.45], [-0.15, 3.25]].forEach(([u, v], n) => roles.push({ kind: 'waiting', i: it.waiting ? add(o, u, v, it.waiting[n % it.waiting.length], Math.PI) : add(o, u, v, 'player', Math.PI, 0, BIBS[it.team || 'green'], n + 1), beat: n * 1.7 }));
      }
    } else if (it.t === 'refStand') {
      // the umpire's high stand at the net
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(new THREE.CylinderGeometry(0.028, 0.034, 1.25, 8).translate(sx * 0.34, 0.625, sz * 0.34), M.metal, o);
      mesh(box(0.8, 0.07, 0.8, 0, 1.22, 0), cloth, o);
      mesh(box(0.7, 0.62, 0.05, 0, 1.29, -0.31), cloth, o);                             // the chair's back
      for (const sx of [-1, 1]) mesh(box(0.05, 0.05, 0.6, sx * 0.37, 1.66, -0.02), M.metal, o);   // and its arms
      mesh(box(0.55, 0.04, 0.2, 0, 0.86, 0.5), M.metal, o);                             // the footrest
      // the umpire's bent legs: thighs along the seat, shins down to the footrest
      for (const sx of [-1, 1]) {
        mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.46, 10).rotateX(Math.PI / 2).translate(sx * 0.1, 1.365, 0.22), shorts, o);
        mesh(new THREE.CylinderGeometry(0.068, 0.052, 0.46, 10).translate(sx * 0.1, 1.15, 0.45), shorts, o);
        mesh(box(0.11, 0.06, 0.22, sx * 0.1, 0.9, 0.52), M.black, o);
      }
      for (let k = 0; k < 4; k++) mesh(box(0.55, 0.035, 0.07, 0, 0.26 + k * 0.28, -0.46), M.metal, o);
      roles.push({ kind: 'umpire', i: add(o, 0, 0, 'ref', 0, 0.59), beat: it.x });
    }
  }
  if (!list.length) return null;
  const crowd = makePeople(THREE, { mergeGeometries, rnd, tmp, ground, lite }, list);
  g.add(crowd);
  const pulse = (t, every, from, to) => { const k = t % every; return Math.max(0, Math.min(1, Math.min(k - from, to - k) * 2.5)); };
  return (t) => {
    for (const role of roles) {
      const a = actors[role.i], u = t + role.beat * 2;
      let mode = 'talk', amount = 0, turn = Math.sin(u * 0.5) * 0.14;
      if (role.kind === 'umpire') { mode = 'point'; amount = pulse(u, 6.5, 4.4, 5.8); turn = Math.sin(t * 1.5) * 0.55; }
      else if (role.kind === 'judge') { amount = pulse(u, 9, 1, 3.6); turn = Math.sin(u * 0.7) * 0.4; }
      else if (role.kind === 'clerk') amount = pulse(u, 7, 0.6, 3.8);
      else { amount = pulse(u, 11, 6, 8.5) * 0.8; turn = Math.sin(u * 0.45) * 0.35; }
      crowd.userData.pose(role.i, a.x, a.y0, a.z, a.r + turn, u * 6, amount, mode);
    }
    crowd.userData.commit();
  };
}
