// The sound of the event (client, 2026-11-29: people and effects, no music, changing from place to place). Everything is
// made in the browser with the Web Audio API, so there are no sound files: a murmur of the crowd, the babble of people
// close by, children's voices, applause, a referee's whistle, balls struck, padel shots, a crackling fire, cups at the
// counters, food sizzling, runners' steps and cheering, traffic on the roads, birds by day and crickets at night.
// Each slide sets its own mix; the nearer the camera, the louder. Off until the viewer turns it on (browsers ask for it).

const MIX = {   // per place: how much of each sound
  park: { crowd: 0.15, birds: 1, traffic: 0.35 },
  overview: { crowd: 0.7, babble: 0.3, kids: 0.3, traffic: 0.3, birds: 0.4 },
  arrival: { traffic: 1, crowd: 0.2 }, fork: { traffic: 1, crowd: 0.2 }, parking: { traffic: 0.8, crowd: 0.4, babble: 0.2 },
  entrance: { crowd: 0.9, babble: 0.8, traffic: 0.3 }, vip: { crowd: 0.6, babble: 0.6, applause: 0.15 },
  foodtrucks: { crowd: 0.8, babble: 0.8, sizzle: 1, clink: 0.6 }, market: { crowd: 0.8, babble: 1, clink: 0.8 },
  kids: { kids: 1, crowd: 0.5, babble: 0.4, applause: 0.1 }, workshops: { kids: 0.7, babble: 0.6, crowd: 0.4 },
  padel: { pock: 1, crowd: 0.6, applause: 0.3, whistle: 0.2 }, football: { ball: 1, whistle: 1, crowd: 0.8, cheer: 0.5 },
  games: { ball: 0.4, kids: 0.7, crowd: 0.6, clink: 0.3 }, fitness: { kids: 0.6, pock: 0.7, crowd: 0.6, ball: 0.3 },
  baloot: { babble: 0.9, crowd: 0.5, clink: 0.4 }, jackaroo: { babble: 0.9, crowd: 0.5, clink: 0.4 },
  stage: { applause: 1, crowd: 0.9, cheer: 0.6, babble: 0.3 }, camp: { fire: 1, babble: 0.5, clink: 0.5 },
  tents: { babble: 0.6, crowd: 0.4, kids: 0.3, fire: 0.3 }, team: { crowd: 0.7, babble: 0.7 },
  marathon: { steps: 1, cheer: 1, crowd: 0.7, applause: 0.4 }, plan: { crowd: 0.5, babble: 0.3, traffic: 0.2 },
};

export function createSoundscape(api, button) {
  let ctx = null, on = false, master, layers = {}, timer = 0, mix = MIX.park, shots = {};
  const want = {};
  function start() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const comp = ctx.createDynamicsCompressor(); comp.connect(master);
    // white noise, two seconds, looped by every noise layer at its own speed
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const noise = (rate = 1) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate; s.start(0, Math.random() * 2); return s; };
    const filter = (type, f, q = 0.7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
    const bus = (name) => { const gn = ctx.createGain(); gn.gain.value = 0; gn.connect(comp); layers[name] = gn; return gn; };
    // the crowd: a wide murmur that breathes slowly
    { const g = bus('crowd'); const a = filter('bandpass', 520, 0.6), b = filter('lowpass', 1600); noise(0.93).connect(a).connect(b);
      const amp = ctx.createGain(); amp.gain.value = 0.55; b.connect(amp).connect(g);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.13; const lg = ctx.createGain(); lg.gain.value = 0.18; lfo.connect(lg).connect(amp.gain); lfo.start(); }
    // people talking close by: voice-band noise, its loudness flickering at the pace of syllables
    { const g = bus('babble'); const a = filter('bandpass', 950, 1.4), b = filter('bandpass', 2100, 1.2);
      const amp = ctx.createGain(); amp.gain.value = 0.25; noise(1.07).connect(a); noise(0.97).connect(b); a.connect(amp); b.connect(amp); amp.connect(g);
      for (const [f, k] of [[4.3, 0.12], [6.1, 0.09], [2.7, 0.08]]) { const o = ctx.createOscillator(); o.frequency.value = f; const og = ctx.createGain(); og.gain.value = k; o.connect(og).connect(amp.gain); o.start(); } }
    // traffic: a low rumble
    { const g = bus('traffic'); const a = filter('lowpass', 170, 0.5); const amp = ctx.createGain(); amp.gain.value = 1.4; noise(0.5).connect(a).connect(amp).connect(g); }
    // food sizzling
    { const g = bus('sizzle'); const a = filter('highpass', 3800); const amp = ctx.createGain(); amp.gain.value = 0.12; noise(1.3).connect(a).connect(amp).connect(g);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 7; const lg = ctx.createGain(); lg.gain.value = 0.05; lfo.connect(lg).connect(amp.gain); lfo.start(); }
    for (const n of ['kids', 'applause', 'whistle', 'ball', 'pock', 'fire', 'clink', 'cheer', 'steps', 'birds', 'crickets']) bus(n);
    // one-off sounds, played into their layer
    const env = (node, t, a, peak, rel) => { const gn = ctx.createGain(); gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(peak, t + a); gn.gain.exponentialRampToValueAtTime(0.0001, t + a + rel); node.connect(gn); return gn; };
    const shot = {
      kids(t) {   // a child's call: a voice that glides up and down
        const o = ctx.createOscillator(); o.type = 'triangle'; const f0 = 480 + Math.random() * 380, dur = 0.18 + Math.random() * 0.4;
        o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f0 * (1.2 + Math.random() * 0.5), t + dur * 0.5); o.frequency.linearRampToValueAtTime(f0 * 0.9, t + dur);
        const vib = ctx.createOscillator(); vib.frequency.value = 7; const vg = ctx.createGain(); vg.gain.value = 14; vib.connect(vg).connect(o.frequency); vib.start(t); vib.stop(t + dur + 0.1);
        const f = filter('bandpass', 1400, 1.2); o.connect(f); env(f, t, 0.03, 0.14, dur).connect(layers.kids); o.start(t); o.stop(t + dur + 0.1);
      },
      applause(t) {   // many hands: a burst of short clicks
        const n = 40 + Math.floor(Math.random() * 60), len = 1.5 + Math.random() * 2;
        for (let k = 0; k < n; k++) { const s = noise(1 + Math.random()); const f = filter('bandpass', 1500 + Math.random() * 2000, 1.5); s.connect(f); const tt = t + Math.random() * len; env(f, tt, 0.002, 0.25, 0.03).connect(layers.applause); s.stop(tt + 0.06); }
      },
      cheer(t) {   // a swell of voices
        const s = noise(0.9), f = filter('bandpass', 900, 0.8); s.connect(f); const gn = ctx.createGain(); gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(0.5, t + 0.5); gn.gain.linearRampToValueAtTime(0, t + 2.2); f.connect(gn).connect(layers.cheer); s.stop(t + 2.3);
      },
      whistle(t) {
        const o = ctx.createOscillator(); o.frequency.value = 2900; const tr = ctx.createOscillator(); tr.frequency.value = 32; const tg = ctx.createGain(); tg.gain.value = 120; tr.connect(tg).connect(o.frequency);
        const dur = Math.random() < 0.5 ? 0.35 : 0.9; env(o, t, 0.01, 0.12, dur).connect(layers.whistle); o.start(t); tr.start(t); o.stop(t + dur + 0.1); tr.stop(t + dur + 0.1);
      },
      ball(t) {   // a kick: a short low thump
        const o = ctx.createOscillator(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(60, t + 0.12); env(o, t, 0.003, 0.6, 0.14).connect(layers.ball); o.start(t); o.stop(t + 0.2);
      },
      pock(t) {   // a padel or table-tennis shot
        const s = noise(1.2), f = filter('bandpass', 1700 + Math.random() * 600, 4); s.connect(f); env(f, t, 0.001, 0.9, 0.05).connect(layers.pock); s.stop(t + 0.08);
      },
      fire(t) { const s = noise(1.5), f = filter('highpass', 2500); s.connect(f); env(f, t, 0.001, 0.25 + Math.random() * 0.4, 0.012 + Math.random() * 0.02).connect(layers.fire); s.stop(t + 0.05); },
      clink(t) { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 2300 + Math.random() * 1400; env(o, t, 0.001, 0.08, 0.25).connect(layers.clink); o.start(t); o.stop(t + 0.3); },
      steps(t) { for (let k = 0; k < 6; k++) { const tt = t + k * 0.09 + Math.random() * 0.05, o = ctx.createOscillator(); o.frequency.setValueAtTime(95 + Math.random() * 40, tt); o.frequency.exponentialRampToValueAtTime(50, tt + 0.06); env(o, tt, 0.002, 0.3, 0.07).connect(layers.steps); o.start(tt); o.stop(tt + 0.1); } },
      birds(t) {
        const n = 2 + Math.floor(Math.random() * 4);
        for (let k = 0; k < n; k++) { const tt = t + k * 0.13, o = ctx.createOscillator(); const f0 = 3000 + Math.random() * 2200; o.frequency.setValueAtTime(f0, tt); o.frequency.exponentialRampToValueAtTime(f0 * (0.7 + Math.random() * 0.6), tt + 0.08); env(o, tt, 0.005, 0.05, 0.09).connect(layers.birds); o.start(tt); o.stop(tt + 0.12); }
      },
      crickets(t) { for (let k = 0; k < 8; k++) { const tt = t + k * 0.045, o = ctx.createOscillator(); o.frequency.value = 4400; env(o, tt, 0.004, 0.03, 0.02).connect(layers.crickets); o.start(tt); o.stop(tt + 0.04); } },
    };
    shots = shot;
    const RATE = { kids: 2.2, applause: 0.09, cheer: 0.12, whistle: 0.07, ball: 0.7, pock: 1.4, fire: 9, clink: 1.2, steps: 4, birds: 0.5, crickets: 2 };   // per second at full weight
    timer = setInterval(() => {
      if (!on) return;
      const now = ctx.currentTime, night = api.isNight();
      // the nearer the camera, the louder (full at street level, a quarter from high above)
      const dist = api.camera.position.distanceTo(api.controls.target), near = Math.max(0.25, Math.min(1, 55 / (dist + 15)));
      const target = { ...mix, birds: night ? 0 : (mix.birds ?? 0.25), crickets: night ? 0.6 : 0 };
      for (const [name, gn] of Object.entries(layers)) {
        const w = (target[name] || 0) * (['traffic', 'birds', 'crickets'].includes(name) ? 1 : near);
        gn.gain.setTargetAtTime(w * (name === 'crowd' ? 0.7 : name === 'traffic' ? 0.35 : 1), now, 0.6);
        if (shot[name] && w > 0.02 && Math.random() < RATE[name] * w * 0.12) shot[name](now + Math.random() * 0.1);
      }
    }, 120);
  }
  function toggle() {
    if (!ctx) start();
    on = !on;
    if (on) ctx.resume();
    master.gain.setTargetAtTime(on ? 0.8 : 0, ctx.currentTime, 0.4);
    if (button) { button.setAttribute('aria-pressed', String(on)); button.innerHTML = on ? '🔊<span class="lbl"> الصوت</span>' : '🔈<span class="lbl"> الصوت</span>'; }
  }
  button?.addEventListener('click', toggle);
  return {
    // the mix of a slide: its place (zone or id) in an event, or the quiet park
    place(stop, event) {
      const key = stop?.zone || (stop?.id || '').replace(/^(ruh|winter)-/, '');
      mix = event ? MIX[key] || MIX.overview : MIX.park;
    },
    // the moment the drone arrives over a place: a burst of its own sounds (applause at the stage, a whistle at the
    // football, shots at the padel, children at their area, cheering at the finish…)
    cue(stop, event) {
      if (!on || !ctx || !event) return;
      const key = stop?.zone || (stop?.id || '').replace(/^(ruh|winter)-/, '');
      const CUE = { stage: [['applause', 3], ['cheer', 1]], football: [['whistle', 1], ['ball', 3], ['cheer', 1]], padel: [['pock', 5], ['applause', 1]], kids: [['kids', 4]],
        games: [['ball', 2], ['kids', 2]], fitness: [['pock', 3], ['kids', 2]], market: [['clink', 4]], foodtrucks: [['clink', 3]], camp: [['fire', 8], ['clink', 2]],
        marathon: [['cheer', 2], ['steps', 4], ['applause', 1]], entrance: [['applause', 1]], vip: [['applause', 1]], baloot: [['clink', 2]], jackaroo: [['clink', 2]] }[key] || [];
      const now = ctx.currentTime;
      for (const [name, n] of CUE) for (let k = 0; k < n; k++) shots[name]?.(now + 0.15 + k * 0.45 + Math.random() * 0.2);
    },
    toggle,
  };
}
