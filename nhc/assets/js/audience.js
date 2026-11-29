// The Roman theatre's audience sits where the seats are (client, 2026-11-28): families on the stepped tiers, hips on
// their own step, feet on the one below, all facing the stage, row after row; every so often a part of them claps.
//   amphi: { cx, cz, rings: [{ r0, r1, h, arcs: [[a0, a1]] }] } from scene.js;  stage: the stage item ({ x, z, faceX, faceZ })
// Nobody sits behind the stage, nor level with it: only the seats in front of the screen are taken.
// Returns { tick(t), seated }.

const DROP = -0.32;   // a seated body is drawn this much lower than a standing one

export function buildAudience({ THREE, g, makePeople, mergeGeometries, rnd, tmp, yAt, lite, focus }, amphi, stage) {
  if (!amphi || !stage) return null;
  const ahead = [stage.faceX - stage.x, stage.faceZ - stage.z], reach = Math.hypot(...ahead);
  const list = [], seats = [];
  const share = lite ? 0.34 : 0.7;
  amphi.rings.forEach((ring, row) => {
    const r = ring.r0 + 0.2, step = 0.64 / r;
    for (const [a0, a1] of ring.arcs) {
      let skip = 0;
      for (let a = a0 + step; a < a1 - step * 0.6; a += step) {
        const x = amphi.cx + Math.cos(a) * r, z = amphi.cz + Math.sin(a) * r;
        // only seats that look at the stage, clear of the stage itself, with an aisle left every dozen places
        if (((x - stage.x) * ahead[0] + (z - stage.z) * ahead[1]) / reach < 5) continue;     // behind or beside the stage
        const toStage = [stage.x - x, stage.z - z], toCentre = [amphi.cx - x, amphi.cz - z];
        const d = Math.hypot(...toStage), look = (toStage[0] * toCentre[0] + toStage[1] * toCentre[1]) / (d * Math.hypot(...toCentre));
        if (d < 11 || look < 0.42) continue;
        if (++skip % 13 === 0) { a += step * 1.4; continue; }
        if (rnd() > share * (1 - row * 0.07)) continue;
        const pick = rnd(), who = pick < 0.42 ? 'sitM' : pick < 0.78 ? 'sitF' : 'kidSit';
        // facing half way between the arena's centre and the stage
        const face = Math.atan2(toCentre[0] / Math.hypot(...toCentre) + toStage[0] / d * 1.3, toCentre[1] / Math.hypot(...toCentre) + toStage[1] / d * 1.3);
        const feet = ring.h - 0.39, y0 = feet - yAt(x, z) + (who === 'kidSit' ? 0.02 : DROP);
        list.push([x, z, who, face, y0]);
        seats.push({ x, z, y0, face, beat: rnd() * 6.28, part: Math.floor((a + Math.PI) * 3) });
      }
    }
  });
  if (!list.length) return null;
  const crowd = makePeople(THREE, { mergeGeometries, rnd, tmp, ground: yAt, lite }, list);
  g.add(crowd);
  let last = -1;
  return {
    seated: list.length,
    tick(t) {
      const frame = Math.floor(t * 12);
      if (frame === last) return;     // twelve times a second is plenty for people sitting
      last = frame;
      const wave = t % 14, f = focus?.();
      // the drone has just come to the stage: the whole house applauds (client: the place comes alive as it is shown)
      const hot = f && f.zone === 'stage' && performance.now() < f.until ? Math.min(1, (f.until - performance.now()) / 1500) : 0;
      const applause = Math.max(hot, Math.max(0, Math.min(1, Math.min(wave - 9, 13 - wave))));
      seats.forEach((s, i) => {
        if ((i + frame) % 2) return;  // half of them each time
        const claps = applause > 0 && (hot > 0 || (s.part + Math.floor(t / 14)) % 3 !== 0);
        const turn = Math.sin(t * 0.35 + s.beat) * 0.12;
        crowd.userData.pose(i, s.x, s.y0, s.z, s.face + turn, t * 10 + s.beat, claps ? applause : 0, claps ? 'clap' : 'rest');
      });
      crowd.userData.commit();
    },
  };
}
