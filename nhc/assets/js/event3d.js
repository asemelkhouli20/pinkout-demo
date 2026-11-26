// The two NHC events in 3D, from assets/park/events.json (tools/events.py places every item of the deck
// event/(روح الفرسان - شتاء الفرسان ).pdf at real size, clear of trees, poles, benches and hedges).
//   روح الفرسان  — green branding with white shards (deck p. 2), gate, walls, desk, kids' zone games, 2x2x2.5 m kiosks,
//                  padel / football branding, baloot tables, 14 m stage.
//   شتاء الفرسان — the same gate, desk, stage and kiosk frames re-skinned for winter (deck p. 48), plus workshops,
//                  cuisine / winter / retail booths, majlis seating, tipis, open-air cinema, games, pergola, fire camp.
// Signs carry Arabic text drawn into canvases with the page's Arabic font (the browser shapes the letters).
import { makePeople } from './people.js?v=5';

export async function buildEvent(api, ev) {
  const { THREE, kit } = api;
  const { std, glow, mergeGeometries, rnd, tmp, poolTex } = kit;
  const g = kit.group(`event-${ev.id}`);
  await document.fonts.load('700 64px "IBM Plex Sans Arabic"').catch(() => {});
  const winter = ev.id === 'winter';

  /* ---------- materials ---------- */
  const tex = makeTextures(THREE);
  const M = {
    black: std('#17191a', { metalness: 0.5, roughness: 0.45 }),
    green: std('#0f5c37'), deep: std('#0e3b2b'),
    wood: std('#ffffff', { map: tex.wood, roughness: 0.8 }), woodDark: std('#7a5636', { roughness: 0.8 }),
    cream: std('#efe7d8'), white: std('#f4f2ec'), grey: std('#9a9a96', { roughness: 0.95 }),
    snow: std('#f7f9fb', { roughness: 0.9 }), metal: std('#c9ccd0', { metalness: 0.7, roughness: 0.35 }),
    warm: glow(std('#f6e7c8', { emissive: '#ffd79a' }), 2.6),
    vipBlack: std('#121212', { metalness: 0.4, roughness: 0.4 }), gold: std('#c9a24c', { metalness: 0.8, roughness: 0.3 }),
  };
  // VIP signs: black with gold lettering (VIP gate and parking, deck p. 44)
  const vipSign = (text, sub, aspect) => sign(text, { sub, aspect, vip: true, glow: 0.7 });
  const sign = (text, opts = {}) => {
    const t = signTexture(THREE, text, { skin: winter ? 'winter' : 'ruh', ...opts });
    return glow(new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#ffffff', roughness: 0.6, side: THREE.DoubleSide }), opts.glow ?? 0.55);
  };
  const EVENT = winter ? 'شتاء الفرسان' : 'روح الفرسان';
  const panel = (sub = '', aspect = 4) => sign(EVENT, { sub, aspect, shards: true });
  const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z);
  const mesh = (geo, mat, parent = g, cast = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; };
  const at = (x, z, rotY, y = api.yAt ? api.yAt(x, z) : 0) => { const o = new THREE.Group(); o.position.set(x, y, z); o.rotation.y = rotY; g.add(o); return o; };
  const faceRot = (a) => -a;                          // local +x along the item's direction a (plan angle)
  const world = (o, lx, lz) => new THREE.Vector3(lx, 0, lz).applyAxisAngle(new THREE.Vector3(0, 1, 0), o.rotation.y).add(o.position);

  /* ---------- items ---------- */
  const cars = [];
  // warm festoon bulbs (shared by every string of lights): small frosted globes, glowing at night
  const bulbGeo = new THREE.IcosahedronGeometry(0.07, 1), bulbMat = glow(std('#fff4dc', { emissive: '#ffcf80', roughness: 0.3 }), 4);
  const flags = [], people = ev.people.map(([x, z, who, r]) => [x, z, who, r]);
  // things that move (see life.js): flames, stage beams, screens, balls, twinkling bulbs, waving flags
  const fx = { flames: [], beams: [], screens: [], points: [], flagMats: [], players: [], balls: [] };
  for (const it of ev.items) {
    switch (it.t) {
      case 'gate': {
        // spans across the corridor: local x across, posts 1 m deep (deck p. 8 / p. 53)
        const o = at(it.x, it.z, -it.a - Math.PI / 2);
        const pw = 0.9, H = it.h + 0.9;
        const vip = it.skin === 'vip', postMat = vip ? vipSign('VIP', '', 0.35) : panel('', 0.35), beamMat = vip ? vipSign('بوابة كبار الزوار', `VIP · ${EVENT}`, 6) : panel('', 6), frame = vip ? M.vipBlack : M.deep;
        [-1, 1].forEach((s) => { mesh(box(pw, H, it.d), [frame, frame, frame, frame, postMat, postMat], o).position.x = s * (it.w / 2 + pw / 2); });
        mesh(box(it.w + pw * 2, 0.9, it.d, 0, it.h, 0), [frame, frame, frame, frame, beamMat, beamMat], o);
        lightStrip(o, it.w + pw * 2, it.h + 0.92, it.d);
        break;
      }
      case 'wall': {
        const o = at(it.x, it.z, faceRot(it.a));
        const wm = it.skin === 'vip' ? vipSign('كبار الزوار', `VIP · ${EVENT}`, it.len / it.h) : panel(winter ? 'دفء يجمعنا في كل مكان' : 'أكثر من مجرد مباراة', 5);
        mesh(box(it.len, it.h, 0.25), [it.skin === 'vip' ? M.vipBlack : M.deep, M.deep, M.deep, M.deep, wm, wm], o);
        lightStrip(o, it.len, it.h + 0.02, 0.3);
        break;
      }
      case 'desk': {
        const o = at(it.x, it.z, faceRot(it.a));
        const dm = it.skin === 'vip' ? vipSign('استقبال كبار الزوار', 'VIP', 3) : panel('', 3);
        mesh(box(it.w, it.h, it.d), [M.vipBlack, M.vipBlack, M.vipBlack, M.vipBlack, dm, dm], o);
        mesh(box(it.w + 0.1, 0.05, it.d + 0.1, 0, it.h, 0), M.white, o);
        const p1 = world(o, -0.6, -0.8), p2 = world(o, 0.6, -0.8);
        people.push([p1.x, p1.z, 'abaya', o.rotation.y], [p2.x, p2.z, 'thobe', o.rotation.y]);
        break;
      }
      case 'flag': flags.push(it); break;
      case 'carpet': {
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(new THREE.PlaneGeometry(it.len, it.w).rotateX(-Math.PI / 2).translate(0, 0.025, 0), std('#8e1520', { roughness: 1 }), o, false);
        break;
      }
      case 'stanchion': {
        const o = at(it.x, it.z, 0);
        mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.05, 16), M.gold, o);
        mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.95, 8).translate(0, 0.5, 0), M.gold, o);
        mesh(new THREE.SphereGeometry(0.05, 10, 8).translate(0, 0.98, 0), M.gold, o);
        break;
      }
      case 'vipSign': {
        const o = at(it.x, it.z, it.a);
        mesh(new THREE.CylinderGeometry(0.04, 0.05, 2.0, 8).translate(0, 1.0, 0), M.vipBlack, o);
        mesh(box(0.7, 0.95, 0.05, 0, 1.6, 0), [M.vipBlack, M.vipBlack, M.vipBlack, M.vipBlack, vipSign('VIP', 'مواقف كبار الزوار', 0.74), vipSign('VIP', 'مواقف كبار الزوار', 0.74)], o);
        break;
      }
      case 'fence': fence(it); break;
      case 'arch': {
        const o = at(it.x, it.z, faceRot(it.a));
        [-1, 1].forEach((s) => mesh(box(0.6, it.h + 0.8, 0.6, s * (it.w / 2 + 0.3), 0, 0), M.deep, o));
        const lab = sign(it.label, { sub: 'ZONE 02', aspect: 6.5 });
        mesh(box(it.w + 1.2, 0.8, 0.6, 0, it.h, 0), [M.deep, M.deep, M.deep, M.deep, lab, lab], o);
        break;
      }
      case 'kiosk': kiosk(it); break;
      case 'foodTruck': foodTruck(it); break;
      case 'car': cars.push(it); break;
      case 'bistro': {
        // café table with four chairs and a parasol, on the walkway in front of the trucks
        const o = at(it.x, it.z, -it.a + rnd());
        mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.04, 20).translate(0, 0.74, 0), M.white, o);
        mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.74, 8).translate(0, 0.37, 0), M.black, o);
        mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.4, 8).translate(0, 1.2, 0), M.black, o);
        mesh(new THREE.ConeGeometry(1.2, 0.45, 8, 1, true).translate(0, 2.35, 0), std(winter ? '#f1ebe0' : '#0f6b3e', { side: THREE.DoubleSide, roughness: 0.9 }), o);
        for (let k = 0; k < 4; k++) {
          const a = k * Math.PI / 2 + Math.PI / 4, cx = Math.sin(a) * 0.68, cz = Math.cos(a) * 0.68;
          const ch = new THREE.Group(); ch.position.set(cx, 0, cz); ch.rotation.y = a; o.add(ch);
          mesh(box(0.42, 0.04, 0.42, 0, 0.44, 0), M.woodDark, ch); mesh(box(0.42, 0.42, 0.04, 0, 0.46, 0.2), M.woodDark, ch);
          [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([u, v]) => mesh(box(0.03, 0.44, 0.03, u * 0.18, 0, v * 0.18), M.black, ch, false));
          if (rnd() < 0.45) { const p = world(o, cx, cz); people.push([p.x, p.z, rnd() < 0.5 ? 'thobe' : 'abaya', o.rotation.y + a + Math.PI, -0.32]); }
        }
        break;
      }
      case 'speed': {
        // «قوة السرعة»: five 1.2 m stands with shapes on a 2.5 x 1.5 m mat (deck p. 12)
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(new THREE.PlaneGeometry(2.5, 1.5).rotateX(-Math.PI / 2).translate(0, 0.02, 0), std('#1f7a4a'), o, false);
        const stand = panel('', 0.33);
        ['#e23b3b', '#2f6fe0', '#27c2c9', '#7b3fd1', '#e0479a'].forEach((c, i) => {
          const x = -1.0 + i * 0.5;
          mesh(box(0.4, 0.1, 0.3, x, 0, -0.55), M.green, o);
          mesh(box(0.36, 1.1, 0.06, x, 0.1, -0.55), [M.green, M.green, M.green, M.green, stand, M.white], o);
          mesh(new THREE.CircleGeometry(0.12, [24, 4, 3, 5, 6][i]).translate(x, 0.85, -0.515), std(c), o, false);
        });
        break;
      }
      case 'accuracy': {
        // «قوة الدقة»: 3 x 2 m wall with six round targets (deck p. 13)
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(box(3.0, 2.0, 0.25, 0, 0.1, -0.9), [M.green, M.green, M.green, M.green, sign('قوة الدقة', { aspect: 1.5, holes: true }), M.green], o);
        mesh(box(3.2, 0.1, 0.8, 0, 0, -0.9), M.green, o);
        break;
      }
      case 'maze': maze(it); break;
      case 'courtWrap': courtWrap(it); break;
      case 'bleacher': {
        const o = at(it.x, it.z, Math.atan2(it.faceX - it.x, it.faceZ - it.z));
        [0, 1, 2].forEach((k) => mesh(box(it.w, 0.42 * (k + 1), 0.8, 0, 0, 0.8 - k * 0.8), k % 2 ? M.green : M.deep, o));
        for (let k = 0; k < 3; k++) for (let s = -3; s <= 3; s += 1.2) if (rnd() < 0.6) { const p = world(o, s, 0.8 - k * 0.8); people.push([p.x, p.z, rnd() < 0.6 ? 'thobe' : 'abaya', o.rotation.y, 0.42 * (k + 1) - 0.35]); }
        break;
      }
      case 'bench': {
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(box(it.w, 0.45, 0.5), M.green, o); mesh(box(it.w, 0.5, 0.08, 0, 0.45, -0.22), M.green, o);
        mesh(box(it.w + 0.2, 0.06, 1.0, 0, 2.1, 0), std('#cfe6dc', { transparent: true, opacity: 0.7 }), o);
        [-1, 1].forEach((s) => mesh(box(0.06, 2.1, 0.06, s * it.w / 2, 0, -0.4), M.black, o));
        break;
      }
      case 'cardTable': {
        // baloot: green card table, branded skirt, four grey armchairs (deck p. 30)
        const o = at(it.x, it.z, faceRot(it.a));
        const skirt = panel('', 1.4);
        mesh(box(1.0, 0.72, 1.0), [skirt, skirt, M.black, M.black, skirt, skirt], o);
        mesh(box(1.1, 0.05, 1.1, 0, 0.72, 0), std('#13693f', { roughness: 0.9 }), o);
        for (let k = 0; k < 4; k++) {
          const c = new THREE.Group(); c.rotation.y = k * Math.PI / 2; o.add(c);
          const ch = new THREE.Group(); ch.position.set(0, 0, 1.05); c.add(ch);
          mesh(box(0.75, 0.42, 0.7), M.grey, ch); mesh(box(0.75, 0.45, 0.16, 0, 0.42, 0.3), M.grey, ch);
          mesh(box(0.14, 0.2, 0.7, -0.33, 0.42, 0), M.grey, ch); mesh(box(0.14, 0.2, 0.7, 0.33, 0.42, 0), M.grey, ch);
          if (rnd() < 0.85) { const p = world(o, Math.sin(k * Math.PI / 2) * 1.0, Math.cos(k * Math.PI / 2) * 1.0); people.push([p.x, p.z, 'thobe', o.rotation.y + k * Math.PI / 2 + Math.PI, -0.32]); }
        }
        break;
      }
      case 'backdrop': {
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(box(it.w, it.h, 0.15, 0, 0.3, 0), [M.deep, M.deep, M.deep, M.deep, sign(it.label, { sub: EVENT, aspect: it.w / it.h, shards: true }), M.deep], o);
        [-1, 1].forEach((s) => mesh(box(0.1, 0.3, 0.6, s * (it.w / 2 - 0.3), 0, 0), M.black, o));
        break;
      }
      case 'stage': stage(it); break;
      case 'roundTable': {
        // winter workshops for children: round tables, little wooden stools (deck p. 58)
        const o = at(it.x, it.z, rnd() * 6);
        mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.05, 24).translate(0, 0.6, 0), M.white, o);
        mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.6, 8).translate(0, 0.3, 0), M.woodDark, o);
        for (let k = 0; k < it.seats; k++) {
          const a = k / it.seats * Math.PI * 2, cx = Math.sin(a) * 1.05, cz = Math.cos(a) * 1.05;
          const ch = mesh(box(0.34, 0.34, 0.34), std(['#d8b98c', '#b98a5a', '#e2c9a4'][k % 3]), o); ch.position.set(cx, 0, cz);
          if (k % 2 === 0) { const p = world(o, cx, cz); people.push([p.x, p.z, 'kidSit', o.rotation.y + a + Math.PI]); }
        }
        break;
      }
      case 'miniTipi': tipi(it.x, it.z, 0.8, 1.7, rnd() * 6, true); break;
      case 'tipi': tipi(it.x, it.z, it.r, it.h, it.a, false); break;
      case 'snowman': {
        const o = at(it.x, it.z, faceRot(it.a));
        [[0.55, 0.5], [0.4, 1.25], [0.28, 1.8]].forEach(([r, y]) => mesh(new THREE.SphereGeometry(r, 18, 12).translate(0, y, 0), M.snow, o));
        mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.32, 16).translate(0, 2.2, 0), M.black, o);
        mesh(new THREE.ConeGeometry(0.05, 0.3, 8).rotateX(Math.PI / 2).translate(0, 1.8, 0.4), std('#e8742c'), o);
        mesh(new THREE.TorusGeometry(0.3, 0.06, 8, 18).rotateX(Math.PI / 2).translate(0, 1.55, 0), std('#0f5c37'), o);
        break;
      }
      case 'majlis': {
        // winter majlis at the stage (deck p. 68-69): patterned rug, low table, poufs, lantern
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(new THREE.PlaneGeometry(2.8, 2.8).rotateX(-Math.PI / 2).translate(0, 0.02, 0), std('#ffffff', { map: tex.rug }), o, false);
        mesh(box(1.0, 0.32, 0.6), M.woodDark, o);
        mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.28, 8).translate(0, 0.32, 0), M.warm, o);
        [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([a, b], i) => mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.38, 12).translate(a * 1.05, 0.19, b * 0.85), std(['#b2342e', '#d9b37a', '#8a1f22', '#c9a46a'][i]), o));
        for (let k = 0; k < 3; k++) { const p = world(o, (rnd() - 0.5) * 2.2, (rnd() - 0.5) * 1.8); people.push([p.x, p.z, rnd() < 0.5 ? 'thobe' : 'abaya', rnd() * 6, -0.42]); }
        break;
      }
      case 'heater': {
        const o = at(it.x, it.z, 0);
        mesh(new THREE.CylinderGeometry(0.25, 0.3, 0.1, 16), M.metal, o);
        mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.1, 8).translate(0, 1.05, 0), M.metal, o);
        mesh(new THREE.ConeGeometry(0.5, 0.35, 16).rotateX(Math.PI).translate(0, 2.3, 0), M.metal, o);
        fx.flames.push(mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.5, 10), glow(std('#ff9a4a', { emissive: '#ff7a2a' }), 3), o));
        fx.flames.at(-1).position.y = 1.7;
        break;
      }
      case 'screen': {
        // open-air cinema «SNOW SCREEN» (deck p. 65)
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(box(it.w + 0.4, it.h + 0.4, 0.3, 0, 1.2, 0), M.black, o);
        mesh(new THREE.PlaneGeometry(it.w, it.h).translate(0, 1.4 + it.h / 2, 0.16), glow(new THREE.MeshStandardMaterial({ map: tex.snowScene, emissiveMap: tex.snowScene, emissive: '#ffffff' }), 0.9), o, false);
        tex.snowScene.repeat.set(0.5, 1); fx.screens.push(tex.snowScene);
        [-1, 1].forEach((s) => mesh(box(0.2, 1.4, 1.2, s * it.w / 2, 0, -0.3), M.black, o));
        break;
      }
      case 'beanbag': {
        const o = at(it.x, it.z, it.a + (rnd() - 0.5) * 0.4);
        mesh(new THREE.SphereGeometry(0.55, 14, 10).scale(1, 0.55, 1.1).translate(0, 0.3, 0), std(['#e9e1d2', '#c9b79a', '#1f5c3f', '#efe9df'][Math.floor(rnd() * 4)], { roughness: 1 }), o);
        mesh(box(0.7, 0.06, 0.5, 0, 0.5, -0.25), std('#2f6b4d', { roughness: 1 }), o);
        if (rnd() < 0.75) people.push([it.x, it.z, ['thobe', 'abaya', 'kid'][Math.floor(rnd() * 3)], o.rotation.y, -0.45]);
        break;
      }
      case 'dartboard': {
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.2, 40).rotateX(Math.PI / 2).translate(0, 1.5, 0), new THREE.MeshStandardMaterial({ map: tex.dart }), o);
        mesh(box(0.15, 1.0, 0.15, -0.5, 0, -0.2), M.black, o); mesh(box(0.15, 1.0, 0.15, 0.5, 0, -0.2), M.black, o);
        break;
      }
      case 'airhockey': {
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(box(2.2, 0.8, 1.2), M.black, o); mesh(box(2.1, 0.03, 1.1, 0, 0.8, 0), std('#e9eef2'), o);
        mesh(box(2.2, 0.08, 0.06, 0, 0.8, 0.57), std('#2f6fe0'), o); mesh(box(2.2, 0.08, 0.06, 0, 0.8, -0.57), std('#2f6fe0'), o);
        const p1 = world(o, 1.5, 0), p2 = world(o, -1.5, 0);
        people.push([p1.x, p1.z, 'kid', o.rotation.y - Math.PI / 2], [p2.x, p2.z, 'thobe', o.rotation.y + Math.PI / 2]);
        break;
      }
      case 'hoop': {
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(box(0.12, 3.0, 0.12, 0, 0, -1.2), M.black, o);
        mesh(box(1.2, 0.8, 0.05, 0, 2.6, -1.1), M.white, o);
        mesh(new THREE.TorusGeometry(0.23, 0.02, 6, 20).rotateX(Math.PI / 2).translate(0, 2.65, -0.85), std('#e8742c'), o);
        break;
      }
      case 'minigolf': {
        const o = at(it.x, it.z, faceRot(it.a));
        mesh(new THREE.PlaneGeometry(6, 4).rotateX(-Math.PI / 2).translate(0, 0.03, 0), std('#2f9a4a'), o, false);
        [[-3, 0, 0.1, 4], [3, 0, 0.1, 4], [0, -2, 6, 0.1], [0, 2, 6, 0.1], [0, 0.6, 3, 0.1]].forEach(([x, z, w, d]) => mesh(box(w, 0.12, d, x, 0, z), M.woodDark, o));
        [[-2, -1.2], [2, 1.2]].forEach(([x, z]) => { mesh(box(0.02, 0.6, 0.02, x, 0, z), M.white, o); mesh(new THREE.PlaneGeometry(0.2, 0.14).translate(x + 0.1, 0.55, z), std('#e23b3b', { side: THREE.DoubleSide }), o, false); });
        break;
      }
      case 'pergola': {
        // «ورش العمل» wooden pergola with tables and poufs (deck p. 63)
        const o = at(it.x, it.z, faceRot(it.a));
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(box(0.15, 2.8, 0.15, sx * (it.w / 2 - 0.1), 0, sz * (it.d / 2 - 0.1)), M.wood, o);
        for (let k = -2; k <= 2; k++) mesh(box(0.1, 0.12, it.d + 0.4, k * it.w / 5, 2.8, 0), M.wood, o);
        mesh(box(it.w + 0.4, 0.15, 0.15, 0, 2.8, it.d / 2), M.wood, o); mesh(box(it.w + 0.4, 0.15, 0.15, 0, 2.8, -it.d / 2), M.wood, o);
        mesh(box(2.4, 0.6, 0.08, 0, 2.95, it.d / 2 + 0.1), sign('ورش العمل', { aspect: 4, wood: true }), o);
        [-1.4, 1.4].forEach((x) => { mesh(box(1.8, 0.75, 0.8, x, 0, 0), M.wood, o); [-0.6, 0, 0.6].forEach((dx) => [-0.7, 0.7].forEach((dz) => mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.42, 12).translate(x + dx, 0.21, dz), std('#e6dccb'), o))); });
        const a = world(o, -it.w / 2, 0), b = world(o, it.w / 2, 0);
        stringLights([[a.x, a.z, 2.75, b.x, b.z, 2.75]], 0.25);
        break;
      }
      case 'firecamp': {
        // fire pit with sofas around it (deck p. 49)
        const o = at(it.x, it.z, it.a);
        mesh(new THREE.CylinderGeometry(0.7, 0.8, 0.4, 20), std('#6b6660'), o);
        fx.flames.push(mesh(new THREE.ConeGeometry(0.45, 0.8, 10).translate(0, 0.35, 0), glow(std('#ff8a3a', { emissive: '#ff6a1a', transparent: true, opacity: 0.9 }), 3.5), o, false));
        fx.flames.at(-1).position.y = 0.4;
        for (let k = 0; k < 4; k++) {
          const s = new THREE.Group(); s.rotation.y = k * Math.PI / 2; o.add(s);
          const sofa = new THREE.Group(); sofa.position.z = 2.3; s.add(sofa);
          mesh(box(2.0, 0.42, 0.8), std('#d8ccb8'), sofa); mesh(box(2.0, 0.4, 0.2, 0, 0.42, 0.3), std('#cbbda6'), sofa);
          mesh(box(0.7, 0.04, 0.5, -0.5, 0.43, -0.1), std('#8a2e28'), sofa);
          const p = world(o, Math.sin(k * Math.PI / 2) * 2.2, Math.cos(k * Math.PI / 2) * 2.2);
          people.push([p.x, p.z, rnd() < 0.5 ? 'thobe' : 'abaya', o.rotation.y + k * Math.PI / 2 + Math.PI, -0.35]);
        }
        pools([[it.x, it.z, 4]], '#ff9a4a', 0.7);
        break;
      }
      default: break;
    }
  }

  /* ---------- flags (vertical branded banners, deck p. 8, 53) ---------- */
  const flagMat = sign(EVENT, { aspect: 0.25, vertical: true, shards: true });
  fx.flagMats.push(flagMat);
  for (const f of flags) {
    const o = at(f.x, f.z, rnd() * 6);
    mesh(new THREE.CylinderGeometry(0.035, 0.045, f.h, 8).translate(0, f.h / 2, 0), M.black, o);
    mesh(new THREE.PlaneGeometry(0.8, f.h * 0.7, 10, 1).translate(0.42, f.h * 0.62, 0), flagMat, o).castShadow = false;
  }
  stringLights(ev.lights);
  eventLights();
  parkedCars(cars);
  // the tournaments are being played (روح الفرسان): 5-a-side on the pitch, padel on both courts
  const park = api.park;
  if (!winter && park) {
    const P = park.pitch, ca = Math.cos(P.angle), sa = Math.sin(P.angle);
    const onPitch = (u, v) => [P.x + ca * u - sa * v, P.z + sa * u + ca * v];   // u across, v along the pitch
    const team = ['#0b8a4a', '#f4f4f4'];
    for (let t = 0; t < 2; t++) for (let k = 0; k < 6; k++) {
      const home = k === 0 ? [0, (t ? 1 : -1) * (P.l / 2 - 1.6)] : [((k % 3) - 1) * P.w * 0.28, (t ? 1 : -1) * (k < 3 ? P.l * 0.15 : P.l * 0.32)];
      const [x, z] = onPitch(...home);
      fx.players.push({ i: people.length, kind: 'football', team: t, keeper: k === 0, home, u: home[0], v: home[1] });
      people.push([x, z, 'player', 0, 0, team[t]]);
    }
    fx.pitch = { ...P, onPitch };
    fx.balls.push(mesh(new THREE.SphereGeometry(0.11, 12, 8), std('#ffffff'), g));
    park.padel.forEach((c, ci) => {
      const cc = Math.cos(c.angle), cs = Math.sin(c.angle);
      for (let side = -1; side <= 1; side += 2) for (let k = -1; k <= 1; k += 2) {
        const u = k * 2.4, v = side * 6.5;
        fx.players.push({ i: people.length, kind: 'padel', court: ci, side, u, v, home: [u, v] });
        people.push([c.x + cc * u - cs * v, c.z + cs * u + cc * v, 'player', 0, 0, side < 0 ? '#0b8a4a' : '#f4f4f4']);
      }
      fx.balls.push(mesh(new THREE.SphereGeometry(0.05, 10, 8), std('#e6ff3a', { emissive: '#7a8a10', emissiveIntensity: 0.3 }), g));
    });
  }
  // people on the amphitheatre tiers stand on their step
  const amphi = api.amphi;
  ev.people.forEach((p, k) => { if (amphi && people[k]) { const h = amphi.heightAt(p[0], p[1]); people[k][4] = h > 0 ? h - (api.yAt ? api.yAt(p[0], p[1]) : 0) : 0; } });
  const list = people.filter((p) => isFinite(p[0]) && isFinite(p[1]));
  // a reserve of visitors the «عدد الزوار» control brings in (they start hidden)
  const POOL = 1500, poolStart = list.length;
  for (let k = 0; k < POOL; k++) { const r = rnd(); list.push([0, 0, r < 0.15 ? 'kid' : r < 0.6 ? 'thobe' : 'abaya', 0, -200]); }
  const crowd = makePeople(THREE, { mergeGeometries, rnd, tmp, ground: api.yAt }, list);
  g.add(crowd);
  // what each person does: the crowd walks or browses, kids run about, the troupe dances, players play
  const nCrowd = ev.people.length;
  const actors = list.map(([x, z, who, r, y0 = 0], i) => ({
    i, x, z, who, r, y0,
    role: i >= poolStart ? 'pool' : i < nCrowd ? (who === 'kid' ? 'kid' : y0 > 0.1 ? 'idle' : rnd() < 0.5 ? 'walk' : 'idle') : who === 'heritage' ? 'dance' : who === 'player' ? 'player' : 'still',
  }));
  kit.refreshNight(); api.dirty();
  return { group: g, crowd, actors, fx, winter };

  /* ================= helpers ================= */
  function kiosk(it) {
    // 2 x 2 x 2.5 m kiosk (deck p. 16); winter re-skins the same frame (p. 48, 60, 61, 67)
    const rot = -it.a + (it.face < 0 ? Math.PI : 0);
    const o = at(it.x, it.z, rot);
    const W = it.w, D = it.d, H = it.h, style = it.style;
    const cuisine = style.startsWith('cuisine'), cabin = style === 'winter', retail = style === 'retail', coffee = style === 'coffee';
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => mesh(box(0.08, H, 0.08, a * (W / 2 - 0.04), 0, b * (D / 2 - 0.04)), M.black, o));
    mesh(box(W, 0.06, D, 0, H - 0.06, 0), M.black, o);
    mesh(box(W - 0.1, H - 0.1, 0.05, 0, 0, -D / 2 + 0.06), M.wood, o);
    [0.9, 1.4].forEach((y) => mesh(box(W - 0.3, 0.04, 0.28, 0, y, -D / 2 + 0.2), M.wood, o));
    mesh(box(W - 0.3, 0.03, D - 0.3, 0, H - 0.12, 0), M.warm, o, false);
    const sideMat = winter ? M.wood : panel('', 0.8);
    [-1, 1].forEach((s) => mesh(box(0.05, H - 0.1, D - 0.1, s * (W / 2 - 0.03), 0, 0), sideMat, o));
    mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.0, 16).translate(-W / 2 + 0.45, 0.5, D / 2 - 0.4), M.wood, o);
    if (cuisine || coffee || cabin) { const front = sign(EVENT, { aspect: 3.5, wood: true }); mesh(box(W - 0.3, 1.0, 0.45, 0, 0, D / 2 - 0.3), [M.wood, M.wood, M.wood, M.wood, front, M.wood], o); }
    const name = cuisine ? CUISINE[style] || 'مأكولات عالمية' : coffee ? 'قهوة وحلويات' : retail ? 'بوتيك' : cabin ? 'مشروبات ساخنة' : 'اسم المتجر';
    const head = sign(name, { sub: winter ? '' : 'STORE NAME', aspect: 4.5, light: !winter });
    mesh(box(W + 0.1, 0.45, 0.06, 0, H - 0.5, D / 2 + 0.02), [M.black, M.black, M.black, M.black, head, M.black], o);
    if (cabin || retail || coffee) {
      mesh(new THREE.CylinderGeometry(0.02, 1.0, 0.7, 4, 1).rotateY(Math.PI / 4).scale(1.15, 1, 1.15).translate(0, H + 0.35, 0), M.woodDark, o);
      if (cabin || coffee) mesh(new THREE.CylinderGeometry(0.02, 1.02, 0.4, 4, 1).rotateY(Math.PI / 4).scale(1.17, 1, 1.17).translate(0, H + 0.52, 0), M.snow, o);
    }
    const v = world(o, 0.2, -0.4), lp = world(o, 0, 1.6);
    people.push([v.x, v.z, rnd() < 0.7 ? 'thobe' : 'abaya', rot]);
    pools([[lp.x, lp.z, 2.0]], '#ffcf8a', 0.7);
  }
  function foodTruck(it) {
    // step van, 6.4 x 2.4 m: cab at the front, serving box behind with a hatch to the walkway (local -z), awning up,
    // counter, menu board on the roof, lit inside at night; the vendor stands at the hatch
    const st = TRUCKS[it.style] || TRUCKS.burger;
    const o = at(it.x, it.z, -it.a);
    const L = it.w, W = it.d, body = std(st.c, { roughness: 0.45, metalness: 0.2 }), trim = std('#e9e6df', { roughness: 0.5 });
    const glass = std('#22303a', { roughness: 0.1, metalness: 0.6 });
    // wheels
    [[-L / 2 + 1.1, -1], [-L / 2 + 1.1, 1], [L / 2 - 1.2, -1], [L / 2 - 1.2, 1]].forEach(([x, sd]) => {
      mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 18).rotateX(Math.PI / 2).translate(x, 0.42, sd * (W / 2 - 0.2)), M.black, o);
      mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.31, 12).rotateX(Math.PI / 2).translate(x, 0.42, sd * (W / 2 - 0.2)), M.metal, o, false);
    });
    mesh(box(L - 0.2, 0.25, W - 0.3, 0, 0.45, 0), M.black, o);                         // chassis
    // cab (front = local +x)
    mesh(box(1.7, 1.6, W, L / 2 - 0.85, 0.7, 0), body, o);
    mesh(box(0.06, 0.8, W - 0.3, L / 2 + 0.01, 1.4, 0), glass, o, false);               // windscreen
    [-1, 1].forEach((sd) => mesh(box(1.0, 0.65, 0.05, L / 2 - 0.75, 1.45, sd * (W / 2 + 0.01)), glass, o, false));
    mesh(box(0.1, 0.3, W - 0.2, L / 2 + 0.03, 0.55, 0), M.black, o);                    // bumper
    [-1, 1].forEach((sd) => mesh(box(0.05, 0.16, 0.3, L / 2 + 0.05, 0.95, sd * (W / 2 - 0.35)), glow(std('#ffffff', { emissive: '#fff6dd' }), 1.5), o, false));
    // serving box
    const bl = L - 1.75, bx = -L / 2 + bl / 2, H = it.h;
    mesh(box(bl, H - 0.6, W, bx, 0.6, 0), body, o);
    mesh(box(bl + 0.04, 0.12, W + 0.04, bx, H - 0.12, 0), trim, o);
    mesh(box(bl, 0.18, W + 0.02, bx, 0.6, 0), trim, o);
    // hatch: dark lit opening, counter, awning hinged up
    const hw = bl * 0.62, hx = bx + 0.2, hy0 = 1.45, hh = 1.05;
    const inside = glow(std('#3a2c22', { emissive: '#ffd59a' }), 1.4);
    mesh(box(hw, hh, 0.04, hx, hy0, -W / 2 - 0.005), inside, o, false);
    mesh(box(hw + 0.2, 0.06, 0.42, hx, hy0 - 0.06, -W / 2 - 0.2), trim, o);
    const awn = mesh(box(hw + 0.3, 0.05, 1.1, 0, 0, -0.55), std(st.a, { roughness: 0.8 }), o);
    awn.position.set(hx, hy0 + hh + 0.05, -W / 2); awn.rotation.x = 0.35;
    // menu board / name on the roof and on the side under the hatch
    const nm = sign(st.n, { sub: winter ? 'شتاء الفرسان' : 'روح الفرسان', aspect: 4, light: true });
    mesh(box(bl * 0.8, 0.55, 0.08, bx, H, 0), [M.black, M.black, M.black, M.black, nm, nm], o);
    const side = sign(st.n, { aspect: 4.5, light: true });
    mesh(new THREE.PlaneGeometry(bl * 0.7, bl * 0.7 / 4.5).rotateY(Math.PI).translate(hx, 0.95, -W / 2 - 0.012), side, o, false);
    const v = world(o, hx, -0.4), lp = world(o, hx, -W / 2 - 1.6);
    people.push([v.x, v.z, rnd() < 0.7 ? 'thobe' : 'abaya', o.rotation.y + Math.PI]);
    pools([[lp.x, lp.z, 2.6]], '#ffcf8a', 0.75);
  }
  function parkedCars(list) {
    // parked cars, instanced: sedans and SUVs in the drawn bays (length along the bay, local +x to the aisle)
    if (!list.length) return;
    const T = THREE, kinds = [
      { body: [4.7, 0.72, 1.82], cab: [2.5, 0.62, 1.6], cabX: -0.25, wheel: 0.33 },   // sedan
      { body: [4.9, 0.95, 1.95], cab: [3.0, 0.78, 1.8], cabX: -0.35, wheel: 0.38 },   // SUV
      { body: [4.5, 0.7, 1.78], cab: [2.6, 0.6, 1.58], cabX: -0.1, wheel: 0.32 },     // hatch
    ];
    const bodyMat = std('#ffffff', { roughness: 0.25, metalness: 0.6 }), glassMat = std('#1d262d', { roughness: 0.05, metalness: 0.8 });
    kinds.forEach((K, k) => {
      const mine = list.filter((c) => (c.k || 0) === k);
      if (!mine.length) return;
      const lift = K.wheel * 0.9;
      const bodyG = mergeGeometries([
        new T.BoxGeometry(...K.body).translate(0, lift + K.body[1] / 2, 0),
        new T.BoxGeometry(K.cab[0], K.cab[1] * 0.25, K.cab[2] + 0.04).translate(K.cabX, lift + K.body[1] + K.cab[1] * 0.875, 0),   // roof
      ].map((q) => q.deleteAttribute('uv')));
      const glassG = new T.BoxGeometry(K.cab[0] - 0.1, K.cab[1] * 0.8, K.cab[2]).translate(K.cabX, lift + K.body[1] + K.cab[1] * 0.38, 0);
      const pos = glassG.attributes.position;   // taper the greenhouse: narrower and shorter at the top
      for (let i = 0; i < pos.count; i++) if (pos.getY(i) > lift + K.body[1] + 0.1) { pos.setX(i, (pos.getX(i) - K.cabX) * 0.78 + K.cabX); pos.setZ(i, pos.getZ(i) * 0.9); }
      glassG.computeVertexNormals();
      const wheelG = mergeGeometries([[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([a, b]) => new T.CylinderGeometry(K.wheel, K.wheel, 0.24, 14).rotateX(Math.PI / 2).translate(a * K.body[0] * 0.32, K.wheel, b * (K.body[2] / 2 - 0.1))));
      const place = (im, coloured) => {
        mine.forEach((c, i) => {
          tmp.position.set(c.x, api.yAt ? api.yAt(c.x, c.z) : 0, c.z); tmp.rotation.set(0, -c.a, 0); tmp.scale.set(1, 1, 1); tmp.updateMatrix(); im.setMatrixAt(i, tmp.matrix);
          if (coloured) im.setColorAt(i, new T.Color(c.c));
        });
        im.castShadow = true; im.receiveShadow = true; g.add(im);
      };
      place(new T.InstancedMesh(bodyG, bodyMat, mine.length), true);
      place(new T.InstancedMesh(glassG, glassMat, mine.length), false);
      place(new T.InstancedMesh(wheelG, M.black, mine.length), false);
    });
  }
  function eventLights() {
    // the event dressing of the old «ليالي الفرسان» nights: every park light pole carries a glowing motif (crescent and
    // lantern; winter: star and lantern), festoons of bulbs hang between neighbouring poles over the walks, fairy lights
    // sit in the tree crowns, and floor lanterns line the promenade
    const park = api.park; if (!park) return;
    const yAt = api.yAt || (() => 0), poles = park.poles || [];
    const warm = glow(std('#fff1d2', { emissive: '#ffc870', roughness: 0.4 }), 3.2), gold = glow(std('#d8b25a', { emissive: '#ffb84a', metalness: 0.6, roughness: 0.35 }), 2.2);
    // 1) motifs on the poles (instanced): a crescent or star at 4.1 m, a lantern hanging below it
    const motif = winter
      ? mergeGeometries([new THREE.OctahedronGeometry(0.42, 0).scale(1, 1, 0.18), new THREE.OctahedronGeometry(0.3, 0).scale(1, 1, 0.18).rotateZ(Math.PI / 4)].map((q) => q.deleteAttribute('uv')))
      : new THREE.TorusGeometry(0.38, 0.06, 8, 24, Math.PI * 1.35).rotateZ(Math.PI * 0.85);
    const lantern = mergeGeometries([new THREE.CylinderGeometry(0.15, 0.15, 0.36, 8), new THREE.ConeGeometry(0.19, 0.18, 8).translate(0, 0.27, 0), new THREE.CylinderGeometry(0.01, 0.01, 0.35, 4).translate(0, 0.53, 0)].map((q) => q.deleteAttribute('uv')));
    const arm = new THREE.BoxGeometry(0.7, 0.04, 0.04).translate(0.35, 0, 0);
    const mm = new THREE.InstancedMesh(motif, gold, poles.length), lm = new THREE.InstancedMesh(lantern, warm, poles.length), am = new THREE.InstancedMesh(arm, M.black, poles.length);
    poles.forEach(([x, z], i) => {
      const y = yAt(x, z), a = (x * 7.3 + z * 3.1) % 6.283;
      tmp.rotation.set(0, a, 0); tmp.scale.setScalar(1);
      tmp.position.set(x, y + 4.25, z); tmp.updateMatrix(); am.setMatrixAt(i, tmp.matrix);
      tmp.position.set(x + Math.cos(a) * 0.62, y + 4.75, z - Math.sin(a) * 0.62); tmp.updateMatrix(); mm.setMatrixAt(i, tmp.matrix);
      tmp.position.set(x + Math.cos(a) * 0.62, y + 3.55, z - Math.sin(a) * 0.62); tmp.updateMatrix(); lm.setMatrixAt(i, tmp.matrix);
    });
    [mm, lm, am].forEach((m) => { m.boundingSphere = null; m.computeBoundingSphere(); m.castShadow = false; g.add(m); });
    // 2) festoons between neighbouring poles (8-26 m apart, each pole to its two nearest), sagging over the walks
    const lines = [], seen = new Set();
    poles.forEach(([x, z], i) => {
      poles.map(([px, pz], j) => [Math.hypot(px - x, pz - z), j]).filter(([d, j]) => j !== i && d > 8 && d < 26).sort((p, q) => p[0] - q[0]).slice(0, 2).forEach(([, j]) => {
        const k = i < j ? `${i}-${j}` : `${j}-${i}`; if (seen.has(k)) return; seen.add(k);
        const [px, pz] = poles[j];
        lines.push([x, z, yAt(x, z) + 4.6, px, pz, yAt(px, pz) + 4.6]);
      });
    });
    // zig-zag festoons across the whole promenade (deck p. 60: lights over the walk), both events
    const mz = ev.zones.find((z) => z.id === 'market');
    if (mz?.axis) {
      const [[ax, az], [bx, bz]] = mz.axis, L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, nx = -uz, nz = ux, h = mz.width / 2 - 0.3;
      for (let t = 1; t < L - 2; t += 3) {
        const s1 = (Math.round(t / 3) % 2) ? 1 : -1;
        lines.push([ax + ux * t + nx * h * s1, az + uz * t + nz * h * s1, yAt(ax, az) + 4.2, ax + ux * (t + 3) - nx * h * s1, az + uz * (t + 3) - nz * h * s1, yAt(ax, az) + 4.2]);
      }
    }
    stringLights(lines, 0.9);
    // 3) fairy lights in the tree crowns (crown shape as built in vegetation.js)
    const fairy = [];
    for (const [x, z, d] of park.trees || []) {
      const R = Math.min(3.7, Math.max(1.75, d * 0.36)), cy = yAt(x, z) + R * 1.43;
      for (let k = 0; k < 44; k++) {
        const u = rnd() * 6.283, v = rnd() * 2 - 1, rr = Math.sqrt(1 - v * v) * 0.95;
        fairy.push([x + Math.cos(u) * rr * R, cy + v * R * 0.55, z + Math.sin(u) * rr * R]);
      }
    }
    const fm = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.06, 0), glow(std('#fff6e0', { emissive: winter ? '#cfe6ff' : '#ffd890' }), 6), fairy.length);
    fairy.forEach(([x, y, z], i) => { tmp.position.set(x, y, z); tmp.rotation.set(0, 0, 0); tmp.scale.setScalar(1); tmp.updateMatrix(); fm.setMatrixAt(i, tmp.matrix); });
    fm.boundingSphere = null; fm.computeBoundingSphere(); fm.castShadow = false; g.add(fm);
    {   // their glow at night (twinkling, like the festoon bulbs)
      const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(fairy.flat(), 3));
      geo.setAttribute('aPhase', new THREE.Float32BufferAttribute(fairy.map(() => rnd() * 6.28), 1));
      const pm = new THREE.PointsMaterial({ map: poolTex, color: winter ? '#d8ecff' : '#ffd99a', size: 0.42, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
      fx.points.push(pm);
      const pts = new THREE.Points(geo, pm); pts.onBeforeRender = () => { pm.opacity = api.isNight() ? 1 : 0; }; g.add(pts);
    }
    // 4) floor lanterns along the promenade (the side without kiosks), every 2.5 m
    const mk = ev.zones.find((z) => z.id === 'market');
    if (mk?.axis) {
      const [[ax, az], [bx, bz]] = mk.axis, L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, nx = -uz, nz = ux, off = -(mk.width / 2 - 0.25);
      const pts = []; for (let t = 1.5; t < L - 1; t += 2.5) pts.push([ax + ux * t + nx * off, az + uz * t + nz * off]);
      const fl = mergeGeometries([new THREE.CylinderGeometry(0.16, 0.18, 0.5, 8).translate(0, 0.25, 0), new THREE.ConeGeometry(0.22, 0.2, 8).translate(0, 0.6, 0)].map((q) => q.deleteAttribute('uv')));
      const flm = new THREE.InstancedMesh(fl, warm, pts.length);
      pts.forEach(([x, z], i) => { tmp.position.set(x, yAt(x, z), z); tmp.rotation.set(0, 0, 0); tmp.scale.setScalar(1); tmp.updateMatrix(); flm.setMatrixAt(i, tmp.matrix); });
      flm.boundingSphere = null; flm.computeBoundingSphere(); g.add(flm);
      pools(pts.map(([x, z]) => [x, z, 1.4]), '#ffcf8a', 0.6);
    }
  }
  function stage(it) {
    // 14 m LED backdrop, 4 m high, on a 4 m deep stage, truss towers and a lighting bar (deck p. 34-35, 59)
    const o = at(it.x, it.z, Math.atan2(it.faceX - it.x, it.faceZ - it.z));
    const { w, d, h, screen } = it;
    mesh(box(w, h, d), M.black, o);
    mesh(box(w, 0.04, d, 0, h, 0), std('#2b2622'), o);
    mesh(box(4, h * 0.5, 1.0, 0, 0, d / 2 + 0.5), M.black, o);
    const scr = signTexture(THREE, EVENT, { skin: winter ? 'winter' : 'ruh', aspect: w / screen, shards: true, sub: winter ? 'دفء يجمعنا' : 'تحدَّ · نافس · شجّع · عش الروح' });
    mesh(new THREE.PlaneGeometry(w, screen).translate(0, h + screen / 2, -d / 2 + 0.2), glow(new THREE.MeshStandardMaterial({ map: scr, emissiveMap: scr, emissive: '#ffffff' }), 1.0), o, false);
    mesh(box(w, screen + 0.2, 0.25, 0, h - 0.1, -d / 2), M.black, o);
    [-1, 1].forEach((s) => { mesh(box(0.4, h + screen + 1.2, 0.4, s * (w / 2 + 0.4), 0, -d / 2), M.metal, o); mesh(box(0.9, 2.0, 0.8, s * (w / 2 + 1.4), 0, d / 2 - 0.6), M.black, o); });
    mesh(box(w + 1.2, 0.35, 0.35, 0, h + screen + 0.9, -d / 2 + 0.6), M.metal, o);
    mesh(mergeGeometries([-5, -3, -1, 1, 3, 5].map((x) => new THREE.CylinderGeometry(0.16, 0.16, 0.28, 10).rotateX(Math.PI / 2).translate(x, h + screen + 0.65, -d / 2 + 0.8))), glow(std('#222', { emissive: '#e6fff0' }), 3), o, false);
    // performers: heritage troupe (روح الفرسان world nights, p. 36) / oud and samri band (winter, p. 68-69)
    const n = winter ? 7 : 5;
    for (let k = 0; k < n; k++) { const p = world(o, (k - (n - 1) / 2) * 1.2, 0.6); people.push([p.x, p.z, 'heritage', o.rotation.y, h]); }
    // moving beams from the lighting bar (night only)
    [-4.5, -1.5, 1.5, 4.5].forEach((x, k) => {
      const pivot = new THREE.Group(); pivot.position.set(x, h + screen + 0.65, -d / 2 + 0.8); o.add(pivot);
      const mat = new THREE.MeshBasicMaterial({ color: k % 2 ? '#a8ffd0' : '#ffffff', transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const beam = new THREE.Mesh(new THREE.ConeGeometry(1.6, 12, 18, 1, true).translate(0, -6, 0), mat);
      beam.rotation.x = -0.55; pivot.add(beam);
      beam.onBeforeRender = () => { mat.opacity = api.isNight() ? 0.1 : 0; };
      fx.beams.push({ pivot, k });
    });
    fx.screens.push(scr); scr.wrapS = THREE.RepeatWrapping;
  }
  function fence(it) {
    const pts = it.pts, [gx, gz, gw] = it.gap, segs = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const t = ((gx - a[0]) * (b[0] - a[0]) + (gz - a[1]) * (b[1] - a[1])) / (L * L), px = a[0] + (b[0] - a[0]) * t, pz = a[1] + (b[1] - a[1]) * t;
      if (t > 0 && t < 1 && Math.hypot(px - gx, pz - gz) < 0.5) {
        const k = gw / 2 / L;
        segs.push([a, [a[0] + (b[0] - a[0]) * (t - k), a[1] + (b[1] - a[1]) * (t - k)]], [[a[0] + (b[0] - a[0]) * (t + k), a[1] + (b[1] - a[1]) * (t + k)], b]);
      } else segs.push([a, b]);
    }
    for (const [a, b] of segs) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.3) continue;
      const o = at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -Math.atan2(b[1] - a[1], b[0] - a[0]));
      const m = panel('', L / it.h);
      mesh(box(L, it.h, 0.08), [M.deep, M.deep, M.deep, M.deep, m, m], o);
    }
  }
  function maze(it) {
    // «قوة الحركة»: 8 x 6 m maze, 1.2 m printed walls (deck p. 14), entry and exit on the long side
    const o = at(it.x, it.z, faceRot(it.a));
    const walls = [[-4, -3, 4, -3], [-4, 3, -2.8, 3], [-1.6, 3, 2.6, 3], [-4, -3, -4, 3], [4, -3, 4, 3],
      [-2.6, -3, -2.6, 1.2], [-1.2, -1.6, -1.2, 3], [0.2, -3, 0.2, 1.4], [1.6, -1.4, 1.6, 3], [2.8, -3, 2.8, 1.6], [-2.6, 1.2, -1.8, 1.2], [0.2, 1.4, 1.0, 1.4]];
    const mat = panel('', 4);
    for (const [x1, z1, x2, z2] of walls) {
      const L = Math.hypot(x2 - x1, z2 - z1);
      const m = mesh(box(L + 0.1, 1.2, 0.1), [M.green, M.green, M.green, M.green, mat, mat], o);
      m.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2); m.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
    }
    mesh(new THREE.PlaneGeometry(8, 6).rotateX(-Math.PI / 2).translate(0, 0.02, 0), std('#cfd8d2'), o, false);
  }
  function courtWrap(it) {
    // branded windscreens around the court, 0.2 – 1.2 m (deck p. 17, 25)
    const ca = Math.cos(it.a), sa = Math.sin(it.a);
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz]) => [it.x + ca * sx * (it.w / 2 + 0.05) - sa * sz * (it.l / 2 + 0.05), it.z + sa * sx * (it.w / 2 + 0.05) + ca * sz * (it.l / 2 + 0.05)]);
    for (let i = 0; i < 4; i++) {
      const a = c[i], b = c[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const o = at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -Math.atan2(b[1] - a[1], b[0] - a[0]));
      const m = panel('', L / it.h);
      mesh(box(L, it.h, 0.03, 0, 0.2, 0), [M.deep, M.deep, M.deep, M.deep, m, m], o, false);
    }
  }
  function tipi(x, z, r, h, rot, small) {
    // family tipi: natural white canvas on wooden poles, rug, low table, cushions, lantern (deck p. 70)
    const o = at(x, z, rot);
    const canvasMat = glow(std('#f5efe3', { side: THREE.DoubleSide, emissive: '#ffd9a0', roughness: 0.9 }), small ? 0.2 : 0.5);
    mesh(new THREE.ConeGeometry(r, h * 0.85, 14, 1, true, 0.35, Math.PI * 2 - 0.7).translate(0, h * 0.425, 0), small ? M.wood : canvasMat, o);
    mesh(mergeGeometries([0, 1, 2, 3, 4].map((k) => new THREE.CylinderGeometry(0.025, 0.03, h * 0.35, 5).translate(0, h * 0.95, 0).rotateY(k * 1.25))), M.woodDark, o, false);
    if (!small) {
      mesh(new THREE.CircleGeometry(r * 0.9, 24).rotateX(-Math.PI / 2).translate(0, 0.02, 0), std('#c9b18a', { roughness: 1 }), o, false);
      mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 16).translate(0, 0.15, 0.3), M.woodDark, o);
      [-0.8, 0.8].forEach((dx) => mesh(box(0.6, 0.25, 0.45, dx, 0, 0.2), std('#efe6d6'), o));
      mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.25, 8).translate(0.9, 0.12, r * 0.95), M.warm, o, false);
      const p = world(o, 0, 0.9); people.push([p.x, p.z, 'kid', rot, -0.32]);
      pools([[x, z, r + 1.2]], '#ffd9a0', 0.5);
    }
  }
  function lightStrip(o, w, y, d) { mesh(box(w, 0.05, d + 0.04, 0, y, 0), glow(std('#ffffff', { emissive: '#fff3d6' }), 1.6), o, false); }
  function stringLights(lines, sag = 0.5) {
    if (!lines?.length) return;
    const bulbs = [], wires = [];
    for (const [x1, z1, y1, x2, z2, y2] of lines) {
      const n = Math.max(4, Math.round(Math.hypot(x2 - x1, z2 - z1) / 0.6));
      let prev = null;
      for (let i = 0; i <= n; i++) {
        const t = i / n, p = new THREE.Vector3(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - sag * 4 * t * (1 - t), z1 + (z2 - z1) * t);
        bulbs.push(p); if (prev) wires.push(prev, p); prev = p;
      }
    }
    g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wires), new THREE.LineBasicMaterial({ color: '#222' })));
    const bm = new THREE.InstancedMesh(bulbGeo, bulbMat, bulbs.length);
    bulbs.forEach((p, i) => { tmp.position.copy(p); tmp.position.y -= 0.06; tmp.rotation.set(0, 0, 0); tmp.scale.setScalar(1); tmp.updateMatrix(); bm.setMatrixAt(i, tmp.matrix); });
    bm.boundingSphere = null; bm.computeBoundingSphere(); g.add(bm);
    const geo = new THREE.BufferGeometry().setFromPoints(bulbs);
    geo.setAttribute('aPhase', new THREE.Float32BufferAttribute(bulbs.map(() => rnd() * 6.28), 1));
    const pm = new THREE.PointsMaterial({ map: poolTex, color: '#ffe0a0', size: 0.5, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    fx.points.push(pm);
    const pts = new THREE.Points(geo, pm);
    pts.onBeforeRender = () => { pm.opacity = api.isNight() ? 1 : 0; };   // halos only at night; by day the bulbs show
    g.add(pts);
  }
  function pools(list, color, opacity) {
    const mat = new THREE.MeshBasicMaterial({ map: poolTex, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
    const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), mat, list.length);
    list.forEach(([x, z, r], i) => { tmp.position.set(x, 0.04 + (api.yAt ? api.yAt(x, z) : 0), z); tmp.rotation.set(0, 0, 0); tmp.scale.set(r * 2, 1, r * 2); tmp.updateMatrix(); im.setMatrixAt(i, tmp.matrix); });
    im.onBeforeRender = () => { mat.opacity = api.isNight() ? opacity : 0; };
    g.add(im);
  }
}

const TRUCKS = {
  burger: { n: 'برجر', c: '#c8372d', a: '#f2c14e' }, coffee: { n: 'قهوة مختصة', c: '#2f2a26', a: '#c9a46a' }, tacos: { n: 'تاكو', c: '#f0a432', a: '#2f7d4f' },
  icecream: { n: 'آيس كريم', c: '#f4c6d6', a: '#ffffff' }, pizza: { n: 'بيتزا', c: '#1f6b45', a: '#d8442f' }, juice: { n: 'عصائر طازجة', c: '#f6d24a', a: '#3aa357' },
  shawarma: { n: 'شاورما', c: '#7a3b22', a: '#e9d9b8' }, hotchoc: { n: 'شوكولاتة ساخنة', c: '#5a3524', a: '#efe2cc' }, soup: { n: 'شوربات', c: '#b9542f', a: '#f3ead5' },
  crepe: { n: 'كريب', c: '#e9e2d4', a: '#8a2c35' }, karak: { n: 'شاي كرك', c: '#9b6a3b', a: '#f3ead5' }, corn: { n: 'ذرة مشوية', c: '#e2b23a', a: '#2f5d3a' },
};
const CUISINE = { 'cuisine-tr': 'المأكولات التركية', 'cuisine-jp': 'المأكولات اليابانية', 'cuisine-cn': 'المأكولات الصينية', 'cuisine-sa': 'المأكولات السعودية', 'cuisine-in': 'المأكولات الهندية' };

/* ---------- textures ---------- */
function signTexture(THREE, text, { skin = 'ruh', sub = '', aspect = 4, shards = false, vertical = false, holes = false, wood = false, light = false, vip = false } = {}) {
  // روح الفرسان: deep → bright green with white / mint shards (deck p. 2); winter: dark green, pines and snow (p. 53-54)
  const H = 256, Wc = Math.max(64, Math.min(2048, Math.round(H * aspect)));
  const c = document.createElement('canvas'); c.width = Wc; c.height = H;
  const x = c.getContext('2d');
  const r = rand(Wc * 7 + text.length);
  if (vip) { const gr = x.createLinearGradient(0, 0, Wc, H); gr.addColorStop(0, '#0b0b0b'); gr.addColorStop(1, '#1f1b12'); x.fillStyle = gr; x.fillRect(0, 0, Wc, H); x.strokeStyle = '#c9a24c'; x.lineWidth = 6; x.strokeRect(8, 8, Wc - 16, H - 16); }
  else if (wood) { x.fillStyle = '#7a5636'; x.fillRect(0, 0, Wc, H); for (let i = 0; i < Wc; i += 18) { x.fillStyle = i % 36 ? '#6b4a2e' : '#8a6442'; x.fillRect(i, 0, 10, H); } }
  else if (light) { x.fillStyle = '#f5f6f3'; x.fillRect(0, 0, Wc, H); }
  else {
    const gr = x.createLinearGradient(0, 0, Wc, H);
    if (skin === 'winter') { gr.addColorStop(0, '#0b2e22'); gr.addColorStop(1, '#14523a'); } else { gr.addColorStop(0, '#063d24'); gr.addColorStop(0.6, '#0b6b3a'); gr.addColorStop(1, '#16a35a'); }
    x.fillStyle = gr; x.fillRect(0, 0, Wc, H);
    if (shards && skin !== 'winter') for (let i = 0; i < Math.max(3, Wc / 140); i++) {
      const cx = r() * Wc, cy = r() * H, s = 40 + r() * 120;
      x.fillStyle = ['rgba(255,255,255,.9)', 'rgba(120,240,170,.55)', 'rgba(10,40,25,.6)', 'rgba(40,200,110,.7)'][i % 4];
      x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + s * (r() - 0.2), cy - s * r()); x.lineTo(cx + s * r(), cy + s * (r() - 0.3)); x.closePath(); x.fill();
    }
    if (skin === 'winter') {
      for (let i = 0; i < Wc / 40; i++) {
        const px = r() * Wc, ph = 40 + r() * 90; x.fillStyle = 'rgba(220,240,230,.18)';
        x.beginPath(); x.moveTo(px, H); x.lineTo(px + ph * 0.35, H - ph); x.lineTo(px + ph * 0.7, H); x.closePath(); x.fill();
      }
      for (let i = 0; i < Wc / 6; i++) { x.fillStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.arc(r() * Wc, r() * H, 1 + r() * 2, 0, 7); x.fill(); }
    }
  }
  x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillStyle = vip ? '#e0bd62' : light ? '#0b5a34' : (skin === 'winter' ? '#f3ead5' : '#ffffff');
  if (holes) {
    x.font = '700 40px "IBM Plex Sans Arabic", sans-serif'; x.fillText(text, Wc / 2, 34);
    for (let i = 0; i < 6; i++) { const cx = Wc * (0.22 + (i % 3) * 0.28), cy = H * (i < 3 ? 0.45 : 0.78); x.fillStyle = ['#e23b3b', '#2fbf6a', '#e0479a'][i % 3]; x.beginPath(); x.arc(cx, cy, 34, 0, 7); x.fill(); x.fillStyle = '#0a1f15'; x.beginPath(); x.arc(cx, cy, 24, 0, 7); x.fill(); }
  } else if (vertical) {
    x.save(); x.translate(Wc / 2, H / 2); x.rotate(-Math.PI / 2); x.font = `700 ${Math.round(Wc * 0.42)}px "IBM Plex Sans Arabic", sans-serif`; x.fillText(text, 0, 0); x.restore();
  } else if (text) {
    const fs = Math.min(H * (sub ? 0.36 : 0.46), (Wc * 0.8) / Math.max(4, text.length * 0.55));
    x.font = `700 ${Math.round(fs)}px "IBM Plex Sans Arabic", sans-serif`;
    x.fillText(text, Wc / 2, sub ? H * 0.4 : H / 2);
    if (sub) { x.font = `500 ${Math.round(fs * 0.45)}px "IBM Plex Sans Arabic", sans-serif`; x.globalAlpha = 0.85; x.fillText(sub, Wc / 2, H * 0.76); x.globalAlpha = 1; }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function makeTextures(THREE) {
  const mk = (w, h, draw, rep = [1, 1]) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h, rand(w + h)); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); return t; };
  return {
    wood: mk(128, 128, (x, w, h, r) => { x.fillStyle = '#b98a5a'; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 16) { x.fillStyle = r() < 0.5 ? '#a8794c' : '#c99c6a'; x.fillRect(i, 0, 14, h); } }, [2, 2]),
    rug: mk(128, 128, (x, w, h) => { x.fillStyle = '#8a1f22'; x.fillRect(0, 0, w, h); x.strokeStyle = '#d9b37a'; x.lineWidth = 6; x.strokeRect(10, 10, w - 20, h - 20); x.fillStyle = '#1d2f5c'; x.fillRect(30, 30, w - 60, h - 60); x.strokeStyle = '#d9b37a'; x.lineWidth = 3; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(w / 2, 36 + i * 4); x.lineTo(w - 40, h / 2); x.lineTo(w / 2, h - 40); x.lineTo(40, h / 2); x.closePath(); x.stroke(); } }),
    snowScene: mk(512, 288, (x, w, h, r) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9cc6e6'); gr.addColorStop(1, '#eaf3fa'); x.fillStyle = gr; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { const px = r() * w, ph = 40 + r() * 90; x.fillStyle = '#2f5a48'; x.beginPath(); x.moveTo(px, h - 30); x.lineTo(px + ph * 0.3, h - 30 - ph); x.lineTo(px + ph * 0.6, h - 30); x.closePath(); x.fill(); } x.fillStyle = '#f6fafd'; x.fillRect(0, h - 34, w, 34); }),
    dart: mk(256, 256, (x, w) => { const cx = w / 2; for (let i = 10; i > 0; i--) { x.fillStyle = i % 2 ? '#e23b3b' : '#f4f2ec'; x.beginPath(); x.arc(cx, cx, i * 12, 0, 7); x.fill(); } x.fillStyle = '#2fbf6a'; x.beginPath(); x.arc(cx, cx, 12, 0, 7); x.fill(); }),
  };
}
function rand(seed) { let a = seed | 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
