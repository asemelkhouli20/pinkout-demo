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
    if (it.t === 'regDesk' && it.noDesk) {
      // registration with no desk: one organizer at the way in writes the players' names (her list in hand), the next one
      // in front of her
      roles.push({ kind: 'clerk', i: add(o, 0, 0, it.clerk || 'orgM', 0), beat: 1.1 });
      roles.push({ kind: 'guest', i: add(o, 0.05, 0.85, (it.waiting || ['thobe'])[0], Math.PI), beat: 0 });
    } else if (it.t === 'regDesk') {
      // registration: a small desk for one organizer, beside the zone's arch (client, 2026-12-04: «اجعل اماكن التسجيل اصغر
      // ولموظف واحده وضعه دائما بجانب البوابة»), no canopy; two players wait their turn in front of it
      const w = 1.1, board = sign('التسجيل', { sub: it.sport, aspect: w / 0.62 });
      mesh(box(w, 0.74, 0.55), [cloth, cloth, cloth, cloth, board, cloth], o);
      mesh(box(w + 0.08, 0.04, 0.63, 0, 0.74, 0), M.white, o);
      mesh(box(0.34, 0.016, 0.24, -0.2, 0.78, -0.05), laptop, o);
      const lid = mesh(box(0.34, 0.23, 0.012, 0, 0, 0), laptop, o); lid.position.set(-0.2, 0.788, 0.08); lid.rotation.x = 0.28;   // hinged on the far side, its screen to the organizer
      mesh(box(0.21, 0.008, 0.3, 0.28, 0.78, 0.05), paper, o);
      roles.push({ kind: 'clerk', i: add(o, 0, -0.6, it.clerk || 'orgM', 0), beat: 1.1 });
      [[-0.1, 0.75], [0.05, 1.55]].forEach(([u, v], n) => roles.push({ kind: 'waiting', i: it.waiting ? add(o, u, v, it.waiting[n % it.waiting.length], Math.PI) : add(o, u, v, 'player', Math.PI, 0, BIBS[it.team || 'green'], n + 3), beat: n * 1.7 }));
    } else if (it.t === 'refTable') {
      // the officials' table (client 2026-12-04 «نظم وحسن طاولات الحكام»): bar height (1.10 m) so the officials, seated on
      // high stools, see over the 1.2 m court wraps; a dressed front and sides with the name, open at the back for the
      // knees; two laptops, the score sheets, a whistle and a bell; a scoreboard on two posts for each court it serves.
      // With reg (football: «يمكن استخدام طاولة التحكيم والتسجيل لتكون نفس الطاولة») it is the registration desk too,
      // and the next players wait at its end
      const w = 2.4, d = 0.75, H = 1.1, seats = it.seats || 2;
      const front = sign(it.reg ? 'التسجيل والتحكيم' : 'طاولة التحكيم', { sub: it.sport, aspect: w / (H - 0.06) });
      mesh(box(w, H - 0.06, 0.02, 0, 0, d / 2 - 0.01), [cloth, cloth, cloth, cloth, front, cloth], o);
      [-1, 1].forEach((sx) => mesh(box(0.02, H - 0.06, d, sx * (w / 2 - 0.01), 0, 0), cloth, o));
      [-1, 1].forEach((sx) => mesh(box(0.04, H - 0.06, 0.04, sx * (w / 2 - 0.1), 0, -d / 2 + 0.1), M.metal, o));   // the back legs
      mesh(box(w + 0.06, 0.04, d + 0.06, 0, H - 0.06, 0), M.white, o);
      const top = H - 0.02;
      for (const u of (seats > 1 ? [-0.55, 0.55] : [0])) {
        mesh(box(0.34, 0.016, 0.24, u, top, -0.05), laptop, o);
        const lid = mesh(box(0.34, 0.23, 0.012, 0, 0, 0), laptop, o); lid.position.set(u, top + 0.008, 0.08); lid.rotation.x = 0.28;   // screen to the official
        mesh(box(0.21, 0.008, 0.3, u + (u < 0 ? 0.32 : -0.32), top, -0.12), paper, o);
      }
      mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.05, 14).translate(0, top + 0.025, 0.2), M.metal, o);   // the bell
      // the officials' high stools: seat 0.80 m, footrest ring at 0.30 m
      const stoolY = 0.8, lift = stoolY - 0.49;
      for (let k = 0; k < seats; k++) {
        const u = seats > 1 ? (k ? 0.55 : -0.55) : 0, lz = -(d / 2 + 0.47);
        for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) mesh(new THREE.CylinderGeometry(0.013, 0.016, stoolY, 6).translate(u + sx * 0.15, stoolY / 2, lz + sz * 0.15), M.metal, o, false);
        mesh(new THREE.TorusGeometry(0.2, 0.012, 6, 20).rotateX(Math.PI / 2).translate(u, 0.3, lz), M.metal, o, false);
        mesh(new THREE.CylinderGeometry(0.2, 0.19, 0.05, 20).translate(u, stoolY - 0.025, lz), M.black, o);
        roles.push({ kind: 'judge', i: add(o, u, lz + 0.06, 'sitM', 0, -0.32 + lift), beat: k * 2.5 + 0.4 });
      }
      // scoreboards: [lx, lz, face, title, score]; one at the table's end when none are given
      for (const [bx, bz, face, title, score] of it.boards || [[w / 2 + 0.6, -0.1, 0, 'النتيجة', it.score || '0 : 0']]) {
        const bo = new THREE.Group(); bo.position.set(bx, 0, bz); bo.rotation.y = face; o.add(bo);
        const face2 = sign(score, { sub: title, aspect: 1.3 / 0.85 });
        [-1, 1].forEach((sx) => mesh(box(0.06, 1.3, 0.06, sx * 0.55, 0, 0), M.black, bo));
        mesh(box(0.5, 0.03, 0.5, 0, 0, 0), M.black, bo);                                   // weighted base plate
        mesh(box(1.3, 0.85, 0.08, 0, 1.3, 0), [M.black, M.black, M.black, M.black, face2, face2], bo);
      }
      if (it.reg) [[-(w / 2 + 0.55), 0.45], [-(w / 2 + 1.25), 0.6]].forEach(([u, v], n) => roles.push({ kind: 'waiting', i: add(o, u, v, 'player', Math.PI / 2, 0, BIBS[it.team || 'green'], n + 3), beat: n * 1.7 }));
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
  const real = !!crowd.userData.real && !!crowd.userData.has?.('stretch');
  return (t) => {
    for (const role of roles) {
      const a = actors[role.i], u = t + role.beat * 2;
      let mode = 'talk', amount = 0, turn = Math.sin(u * 0.5) * 0.14;
      if (role.kind === 'umpire') { mode = 'point'; amount = pulse(u, 6.5, 4.4, 5.8); turn = Math.sin(t * 1.5) * 0.55; }
      else if (role.kind === 'judge') { amount = pulse(u, 9, 1, 3.6); turn = Math.sin(u * 0.7) * 0.4; }
      else if (role.kind === 'guest') { amount = pulse(u + 3.5, 7, 0.6, 3.8) * 0.7; turn = 0; if (real && amount === 0) { mode = u % 14 > 9 ? 'nod' : 'still'; amount = mode === 'nod' ? 1 : 0; } }   // answers her, nods
      else if (role.kind === 'clerk') { amount = pulse(u, 7, 0.6, 3.8); if (real && amount === 0 && u % 14 > 7) { mode = 'docs'; amount = 1; } }   // checks the list between players
      else {
        amount = pulse(u, 11, 6, 8.5) * 0.8; turn = Math.sin(u * 0.45) * 0.35;
        // the players waiting their turn keep warm: arms stretched, a leg shaken loose
        if (real && amount === 0) { const k = (u + role.beat * 5) % 30; if (k < 6) { mode = 'stretch'; amount = 1; } else if (k > 15 && k < 19.5) { mode = 'shake'; amount = 1; } else mode = 'still'; }
      }
      crowd.userData.pose(role.i, a.x, a.y0, a.z, a.r + turn, u * 6, amount, mode);
    }
    crowd.userData.commit();
  };
}
