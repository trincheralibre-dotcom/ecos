// ECOS · capa de miedo y suspense
// Tensión que sube con la historia: reloj hacia las 23:55, latidos, crujidos,
// susurros, apagones y apariciones que se desvanecen.
const E = window.ECOS;
const $ = i => document.getElementById(i);
const L = () => E.lang();

const W = {
 es: ['…¿has vuelto?…', '…no mires atrás…', '…te estábamos esperando…', '…23:55…', '…no la dejes sola…', '…Aurora…', '…sigue el tic-tac…', '…ya es casi la hora…'],
 en: ['…you came back?…', '…don’t look behind you…', '…we were waiting for you…', '…11:55…', '…don’t leave her alone…', '…Aurora…', '…follow the ticking…', '…it’s almost time…']
};
const EV = {
 es: { girl: 'Por el rabillo del ojo ves a una niña junto a la puerta de hierro. Parpadeas. Ya no está.', steps: 'Pasos en el piso de arriba. Lentos. Se detienen justo encima de ti.', cut: 'Se va la luz un instante. Cuando vuelve, el reloj de pie ha avanzado un minuto.', basement: 'Al abrirse el sótano, todas las luces de la casa parpadean a la vez. Desde abajo sube un tic-tac enorme.', vhs: 'Por un instante, en la nieve de la pantalla, una cara te mira. Luego, solo estática.', near: 'Son casi las 23:55. El tic-tac llena la casa.' },
 en: { girl: 'Out of the corner of your eye you see a little girl by the iron door. You blink. She’s gone.', steps: 'Footsteps upstairs. Slow. They stop right above you.', cut: 'The lights die for a moment. When they return, the grandfather clock has moved on a minute.', basement: 'As the basement opens, every light in the house flickers at once. A huge ticking rises from below.', vhs: 'For an instant, in the static, a face looks at you. Then, only snow.', near: 'It is almost 11:55. The ticking fills the house.' }
};

// Lugares donde puede aparecer una figura (en % de la imagen de cada escena)
const SPOTS = {
 hall_2025: [[9, 89, 1.35], [49, 73, .9], [73, 62, .8]], hall_1890: [[9, 91, 1.35], [50, 72, .9]], hall_1955: [[9, 91, 1.35]], hall_2090: [[56, 74, .9]],
 library_2025: [[63, 72, .85]], library_1890: [[63, 72, .85]], garden_2025: [[60, 62, .7]], garden_1890: [[61, 62, .7]], basement_2025: [[33, 58, .7]], basement_1890: [[33, 58, .7]], basement_1955: [[33, 58, .7]], salon_1975: [[7, 97, 1.5]], salon_1985: [[7, 97, 1.5], [64, 62, .7]], salon_1995: [[40, 63, .9]], video_1995: [[60, 60, .9]], arcade_1985: [[70, 57, .8]]
};
const FIG = (glitch) => `<svg viewBox="0 0 60 150"><defs><radialGradient id="fg" cx=".5" cy=".3"><stop offset="0" stop-color="${glitch ? '#3cf2ff' : '#0b0a0c'}" stop-opacity="${glitch ? .7 : .95}"/><stop offset="1" stop-color="${glitch ? '#3cf2ff' : '#000'}" stop-opacity="${glitch ? .2 : .8}"/></radialGradient></defs>
 <path d="M30 6c9 0 14 7 14 16 0 6-2 10-4 13 6 2 11 7 13 15l6 80c0 6-6 10-29 10S1 136 1 130l6-80c2-8 7-13 13-15-2-3-4-7-4-13C16 13 21 6 30 6z" fill="url(#fg)"/>
 <path d="M17 20c-3 12-1 26 2 34M43 20c3 12 1 26-2 34" stroke="${glitch ? '#3cf2ff' : '#000'}" stroke-width="5" fill="none" opacity=".8"/>
 <circle cx="25" cy="22" r="1.3" fill="#fff" opacity=".85"/><circle cx="35" cy="22" r="1.3" fill="#fff" opacity=".85"/></svg>`;

let A = null, drone = null, last = {}, nextEv = 0, busy = false, done = {};
try { done = JSON.parse(localStorage.getItem('ecos-fear')) || {} } catch (e) { }
const saveDone = () => { try { localStorage.setItem('ecos-fear', JSON.stringify(done)) } catch (e) { } };

/* ---------- AUDIO ---------- */
function au() { const a = E.audio?.(); if (a && !A) A = a; return A }
function env(g, t, a, peak, r) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + r) }
function noiseShot(t, { type = 'bandpass', f = 800, q = 1, a = .01, peak = .2, r = .3, sweep } = {}) { const { AC, master, noise } = A; const s = AC.createBufferSource(); s.buffer = noise; const fl = AC.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q; if (sweep) fl.frequency.exponentialRampToValueAtTime(sweep, t + a + r); const g = AC.createGain(); env(g, t, a, peak, r); s.connect(fl); fl.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + a + r + .1) }
function thump(t, f = 55, peak = .5, r = .25) { const { AC, master } = A; const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(f * 1.6, t); o.frequency.exponentialRampToValueAtTime(f, t + .08); env(g, t, .005, peak, r); o.connect(g); g.connect(master); o.start(t); o.stop(t + r + .1) }
const SND = {
 heart(n = 4, tempo = .9) { const t = A.AC.currentTime; for (let i = 0; i < n; i++) { thump(t + i * tempo, 48, .55); thump(t + i * tempo + .22, 44, .35) } },
 steps() { const t = A.AC.currentTime; for (let i = 0; i < 5; i++) { const tt = t + i * .62; thump(tt, 70, .22, .18); noiseShot(tt, { type: 'lowpass', f: 400, peak: .12, r: .12 }) } },
 creak() { const t = A.AC.currentTime; noiseShot(t, { f: 380, q: 18, a: .3, peak: .35, r: 1.4, sweep: 260 }); noiseShot(t + .6, { f: 520, q: 22, a: .2, peak: .22, r: .9, sweep: 700 }) },
 whisper() { const t = A.AC.currentTime; for (let i = 0; i < 7; i++) noiseShot(t + i * .16 + Math.random() * .08, { type: 'bandpass', f: 1800 + Math.random() * 2200, q: 6, a: .05, peak: .09, r: .18 }) },
 cut() { const t = A.AC.currentTime; noiseShot(t, { type: 'lowpass', f: 180, peak: .5, r: .5 }); const { AC, master } = A, o = AC.createOscillator(), g = AC.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(30, t + .6); env(g, t, .01, .12, .6); o.connect(g); g.connect(master); o.start(t); o.stop(t + .8) },
 sting() { const t = A.AC.currentTime; const { AC, master } = A;[0, 1, 6, 11].forEach(k => { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sawtooth'; o.frequency.value = 220 * 2 ** (k / 12); const fl = AC.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.setValueAtTime(400, t); fl.frequency.exponentialRampToValueAtTime(3000, t + .3); env(g, t, .02, .06, 1.6); o.connect(fl); fl.connect(g); g.connect(master); o.start(t); o.stop(t + 1.8) }); noiseShot(t, { type: 'highpass', f: 3000, peak: .15, r: 1 }) },
 tick(k = 1) { const t = A.AC.currentTime; for (let i = 0; i < 6; i++) { noiseShot(t + i * .5, { type: 'bandpass', f: i % 2 ? 2400 : 1900, q: 12, a: .002, peak: .12 * k, r: .05 }) } }
};
function play(n, ...a) { if (!au() || E.muted?.()) return; try { SND[n](...a) } catch (e) { } }
function setDrone(level) {
 if (!au() || E.muted?.()) return; const { AC, master } = A;
 if (!drone) { const g = AC.createGain(); g.gain.value = 0; g.connect(master); const fl = AC.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 160; fl.connect(g);
  [41, 41.6, 61.7].forEach(f => { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(fl); o.start() });
  const lfo = AC.createOscillator(), lg = AC.createGain(); lfo.frequency.value = .07; lg.gain.value = 70; lfo.connect(lg); lg.connect(fl.frequency); lfo.start(); drone = g }
 drone.gain.setTargetAtTime(level, AC.currentTime, 1.5)
}

/* ---------- VISUAL ---------- */
function layer() { let d = $('fear'); if (!d) { d = document.createElement('div'); d.id = 'fear'; d.innerHTML = '<i class="fl"></i><i class="red"></i><b class="wh"></b>'; $('stage').appendChild(d) } return d }
function flicker(hard) { const f = layer().querySelector('.fl'); f.className = 'fl ' + (hard ? 'hard' : 'soft'); void f.offsetWidth; f.classList.add('go') }
function pulseRed() { const r = layer().querySelector('.red'); r.classList.remove('go'); void r.offsetWidth; r.classList.add('go') }
function whisperText(txt) { const w = layer().querySelector('.wh'); w.textContent = txt; w.classList.remove('go'); void w.offsetWidth; w.classList.add('go') }
function apparition(key, glitch, idx) { const sp = SPOTS[key]; const v = document.querySelector('#c2:not([hidden]) .v:last-of-type'); if (!sp || !v) return false; const [x, y, s] = sp[idx ?? (Math.random() * sp.length | 0)]; const g = document.createElement('i'); g.className = 'ghost' + (glitch ? ' gl2' : ''); g.style.cssText = `left:${x}%;top:${y}%;--s:${s}`; g.innerHTML = FIG(glitch); v.appendChild(g); setTimeout(() => g.remove(), 2600); return true }

/* ---------- LOGIC ---------- */
const lvl = () => E.state?.().fear ?? 2; // 0 apagado, 1 suave, 2 intenso
function tension(st) { // 0..1
 if (st.c2) return st.era === '1995' ? .55 : st.era === '1985' ? .35 : .3;
 const base = { 2025: .6, 1890: .35, 1955: .12, 2090: .3 }[st.era] ?? .3; return Math.min(1, base + st.n / 14 * .4 + (st.room === 'basement' ? .2 : 0))
}
function clockHUD(st) { let c = $('tclk'); if (!c) { c = document.createElement('b'); c.id = 'tclk'; $('stage').appendChild(c) }
 if (st.c2 || st.title) { c.hidden = true; return } c.hidden = false; const m = Math.min(55, 31 + Math.round(st.n * 1.9)); c.textContent = '23:' + String(m).padStart(2, '0'); c.classList.toggle('late', m >= 48); return m }
function story(st) {
 const T = EV[L()];
 if (!st.c2 && st.room === 'hall' && st.era === '2025' && !st.flags.watch && !done.girl && st.ready > 9) { done.girl = 1; saveDone(); setTimeout(() => { flicker(true); play('cut'); setTimeout(() => { play('steps') }, 900); setTimeout(() => { if (apparition('hall_2025', false, 0)) play('sting'); E.say(T.girl, 'nar', 'n_girl') }, 2600); setTimeout(() => { whisperText(W[L()][0]); play('whisper'); E.voice?.('susurros', { over: true, vol: .7 }) }, 7600) }, 400); return true }
 if (!st.c2 && st.flags.basement && !done.basement) { done.basement = 1; saveDone(); flicker(true); play('cut'); setTimeout(() => { play('tick', 1.6); E.say(T.basement, 'nar', 'n_basement') }, 800); return true }
 if (!st.c2 && clockHUD(st) >= 52 && !done.near) { done.near = 1; saveDone(); play('heart', 6, .75); pulseRed(); E.say(T.near, 'nar', 'n_near'); return true }
 return false
}
let ready = 0;
function loop() {
 const st = E.state?.(); if (!st) return; clockHUD(st);
 const L0 = st.c2?Math.min(lvl(),1):lvl(), blocked = st.title || st.cine || st.dlg;
 if (L0 === 0 || blocked) { setDrone(0); ready = 0; return }
 if(st.c2&&st.era!=='1995'){setDrone(0);return} ready++;
 const k = tension(st); setDrone(.012 + k * .04 * L0);
 if (story({ ...st, ready })) { nextEv = Date.now() + 25000; return }
 if (Date.now() < nextEv || ready < 8) return;
 nextEv = Date.now() + (38000 - k * 18000) / L0 + Math.random() * 12000;
 const key = (st.c2 ? st.room : st.room) + '_' + st.era, r = Math.random(), T = EV[L()];
 if (st.era === '1955' && !st.c2 && r < .6) { play('whisper'); return }
 if (st.era === '2090' && !st.c2) { flicker(false); if (r < .5 && apparition(key, true)) play('whisper'); return }
 if (r < .25) { play('creak') }
 else if (r < .45) { play('steps'); if (Math.random() < .4) whisperText(T.steps) }
 else if (r < .62) { flicker(L0 === 2); play('cut'); if (!st.c2 && Math.random() < .5) whisperText(T.cut) }
 else if (r < .82) { play('whisper'); whisperText(W[L()][Math.random() * W.es.length | 0]); if (Math.random() < .3) E.voice?.('susurros', { over: true, vol: .45 }) }
 else if (L0 === 2 && apparition(key)) { play('sting'); flicker(false) }
 else play('heart', 4, .9 - k * .25);
}
window.FEAR = { vhs() { if (lvl() === 0) return; setTimeout(() => { flicker(true); pulseRed(); play('sting'); E.say(EV[L()].vhs) }, 300) }, test: { flicker, apparition, whisperText, play } };
setInterval(loop, 1000);
