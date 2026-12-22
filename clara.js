// ECOS · Clara (compañera), escenas vivas y SDK reales de anuncios.
const E = window.ECOS || {};
const $ = id => document.getElementById(id);
const es = () => (E.lang?.() || 'es') === 'es';
const st = () => { try { return E.S } catch (e) { return null } };
const sfx = k => { try { E.sfx?.(k) } catch (e) { } };

/* ================= CLARA ================= */
// [expresión, es, en]   expresiones: h feliz · s asustada · t triste · j broma · w pensativa
const C = {
 intro: [['h', '¡Eh! ¡Tú! Sí, tú… ¿me oyes? ¡Por fin alguien me oye! Me llamo Clara. Tengo diez años… creo.', 'Hey! You! Yes, you… can you hear me? Finally someone can hear me! I’m Clara. I’m ten… I think.'],
  ['w', 'No sé cómo he llegado aquí. Lo último que recuerdo es un verano, olor a crema solar y una cinta de casete. Luego… esta casa.', 'I don’t know how I got here. The last thing I remember is a summer, the smell of suncream and a cassette tape. Then… this house.'],
  ['h', 'Vamos juntas. Tú tocas las cosas y yo… yo opino. Que se me da muy bien.', 'Let’s go together. You touch things and I… give my opinion. I’m very good at it.']],
 scene: {
  hall_1890: ['j', '¡Hala! ¿Es la misma casa? Si hasta huele a nuevo. ¿Y la tele? ¿Dónde ponen la tele aquí?', 'Whoa! Is this the same house? It even smells new. And the TV? Where do they put the TV here?'],
  garden_1890: ['w', 'Un jardín recién plantado… Mi abuela decía que plantar un árbol es escribir una carta al futuro.', 'A freshly planted garden… My grandma used to say planting a tree is writing a letter to the future.'],
  library_1890: ['j', 'Cuántos libros… y ni un tebeo. Qué siglo más triste.', 'So many books… and not a single comic. What a sad century.'],
  basement_1890: ['s', 'Un reloj gigante… Me da un escalofrío. Como si me estuviera mirando.', 'A giant clock… It gives me the shivers. As if it were watching me.'],
  hall_1955: ['w', '¡Nochebuena! Mira el árbol… Me recuerda a una casa con un teléfono rojo. No sé por qué.', 'Christmas Eve! Look at the tree… It reminds me of a house with a red phone. I don’t know why.'],
  library_1955: ['h', 'Una radio de válvulas. Mi padre tenía una igual en el pueblo. Dale vueltas al dial, a ver qué pillamos.', 'A valve radio. My dad had one just like it in the village. Turn the dial, let’s see what we catch.'],
  garden_1955: ['h', '¡Nieve! Nunca he visto nevar de verdad. Bueno… creo que no. Ya no estoy segura de nada.', 'Snow! I’ve never seen real snow. Well… I don’t think so. I’m not sure of anything anymore.'],
  basement_1955: ['s', 'Aquí abajo huele a aceite de reloj y a algo quemado… No me gusta este sitio.', 'It smells of clock oil and something burnt down here… I don’t like this place.'],
  hall_2025: ['t', 'Odio esta época. Todo está roto y nadie se acuerda de nadie.', 'I hate this era. Everything’s broken and nobody remembers anybody.'],
  library_2025: ['s', 'Hay un diario en el suelo. Léelo tú, que a mí me da miedo lo que ponga.', 'There’s a diary on the floor. You read it, I’m scared of what it says.'],
  garden_2025: ['t', 'Llueve sobre todo lo que se olvida…', 'It rains on everything that gets forgotten…'],
  basement_2025: ['s', 'No. No, no, no. Aquí abajo hay agua negra y algo respira. Vámonos.', 'No. No, no, no. There’s black water down here and something is breathing. Let’s go.'],
  hall_2090: ['h', '¡El futuro! ¿Hay coches que vuelan? ¡HAY COCHES QUE VUELAN!', 'The future! Are there flying cars? THERE ARE FLYING CARS!'],
  library_2090: ['w', 'Los libros son de luz… ¿Y si mi nombre está en alguno? Busca «Clara». Bueno, no. Mejor no.', 'The books are made of light… What if my name is in one? Search “Clara”. Actually, no. Better not.'],
  garden_2090: ['w', 'Una cúpula para proteger un árbol… Alguien quiso mucho a ese árbol.', 'A dome to protect a tree… Someone loved that tree very much.'],
  basement_2090: ['s', 'Este reloj… sé que lo he visto antes. Por favor, ten cuidado.', 'This clock… I know I’ve seen it before. Please, be careful.']
 },
 item: { seeds: ['j', '¿Semillas? Plántalas. Venga, que en el futuro nos lo agradecerán.', 'Seeds? Plant them. Go on, the future will thank us.'], magnet: ['j', '¡Un imán! En mis tiempos los teníamos en la nevera con forma de fruta.', 'A magnet! In my day we had them on the fridge shaped like fruit.'], gear: ['h', 'Brilla como una moneda de cinco duros recién salida.', 'It shines like a brand-new coin.'], carta: ['t', 'Una carta… Huele a lavanda. Como mi abuela. ¿Por qué me acuerdo de eso?', 'A letter… It smells of lavender. Like my grandma. Why do I remember that?'] },
 unlock: { '1955': ['h', '¡Una época nueva! Bueno, vieja. Ya me entiendes.', 'A new era! Well, an old one. You know what I mean.'], '2090': ['j', '¿2090? Yo ahí tendría… ¿cuántos? Mejor no hago la cuenta.', '2090? I’d be… how old? Better not do the maths.'] },
 mg: { wind: ['h', '¡Dale, dale, más rápido!', 'Go on, go on, faster!'], scratch: ['j', 'Qué asco de musgo. Frota, frota.', 'Yuck, moss. Rub, rub.'], flash: ['s', 'Mueve la luz despacio. Si ves algo raro, no me lo digas.', 'Move the light slowly. If you see anything weird, don’t tell me.'], simon: ['h', '¡Esto es como un juego de mi época! Tú puedes.', 'This is like a game from my time! You can do it.'], fish: ['h', '¡Ahí, ahí! ¡Que se escapa!', 'There, there! It’s getting away!'], clk: ['s', 'Las doce menos cinco… ¿Por qué me tiemblan las manos?', 'Five to midnight… Why are my hands shaking?'], echo: ['w', '¿Lo has oído? Hay recuerdos atrapados en esta casa… como yo.', 'Did you hear that? There are memories trapped in this house… like me.'], grow: ['h', '¡Míralo crecer! ¡Lo hemos hecho nosotras!', 'Look at it grow! We did that!'] },
 nouse: [['j', 'Eso ahí no pega ni con cola.', 'That doesn’t go there, not even with glue.'], ['j', 'Ni de broma. Prueba otra cosa.', 'No way. Try something else.']],
 girl: [['s', '¿La has visto? ¡No era yo! Te lo juro… creo.', 'Did you see her? It wasn’t me! I swear… I think.'], ['s', 'Otra vez esa niña… Nos está siguiendo.', 'That girl again… She’s following us.']],
 idle: [['w', '¿Sabes qué echo de menos? Los polos de limón del quiosco.', 'You know what I miss? The lemon ice lollies from the kiosk.'], ['j', 'Si te aburres, desliza el dedo por los años del reloj. A mí me marea, pero mola.', 'If you’re bored, slide your finger across the years on the watch. It makes me dizzy, but it’s cool.'], ['w', 'Mi mejor amiga y yo grabábamos canciones de la radio en cintas. Siempre se colaba el locutor.', 'My best friend and I used to tape songs off the radio. The DJ always talked over the end.'], ['t', 'A veces se me olvidan palabras. Hace un rato no me acordaba de cómo se llamaba mi calle.', 'Sometimes I forget words. A while ago I couldn’t remember the name of my street.'], ['h', '¿Has jugado alguna vez a la goma en el patio? Yo era la campeona del barrio. Eso sí lo recuerdo.', 'Have you ever played elastics in the schoolyard? I was the neighbourhood champion. That I do remember.']],
 fade: [['t', 'Oye… ¿cómo me llamaba yo? Ah, sí. Clara. Qué tonta.', 'Hey… what was my name? Oh, right. Clara. Silly me.'], ['t', 'Intento acordarme de la cara de mi madre y solo veo una luz… ¿Es normal?', 'I try to remember my mum’s face and I only see a light… Is that normal?']],
 twist: ['t', 'Entonces… tú también eras una niña perdida. Como yo.', 'So… you were a lost girl too. Like me.'],
 finale: [['t', 'Pase lo que pase… gracias por oírme. Nadie me había oído en mucho tiempo.', 'Whatever happens… thank you for hearing me. Nobody had heard me in a long time.'], ['w', 'Si me olvidas… búscame en un verano. Uno de esos que nadie recuerda.', 'If you forget me… look for me in a summer. One of those nobody remembers.']],
 tap: [['w', 'Yo que tú pensaría en esto: ', 'If I were you I’d think about this: '], ['j', '¿Una pista? Vale, pero no se lo digas a nadie: ', 'A hint? Fine, but don’t tell anyone: ']]
};
let said = {}; try { said = JSON.parse(localStorage.getItem('ecos-clara') || '{}') } catch (e) { }
const mark = k => { said[k] = 1; try { localStorage.setItem('ecos-clara', JSON.stringify(said)) } catch (e) { } };
let on = false, q = [], busy = false, lastT = Date.now(), typing = 0;
const FACE = ex => { const eye = ex === 's' ? '<circle cx="23" cy="30" r="3.4"/><circle cx="41" cy="30" r="3.4"/>' : ex === 'j' ? '<path d="M19 30q4-4 8 0" stroke="#2a1a10" stroke-width="2.4" fill="none"/><circle cx="41" cy="30" r="2.6"/>' : ex === 't' ? '<path d="M19 31q4 2 8 0M37 31q4 2 8 0" stroke="#2a1a10" stroke-width="2.4" fill="none"/>' : '<circle cx="23" cy="30" r="2.6"/><circle cx="41" cy="30" r="2.6"/>';
 const mouth = ex === 's' ? '<ellipse cx="32" cy="43" rx="3" ry="4" fill="#7a2a2a"/>' : ex === 't' ? '<path d="M26 45q6-4 12 0" stroke="#7a2a2a" stroke-width="2.4" fill="none"/>' : '<path d="M25 41q7 6 14 0" stroke="#7a2a2a" stroke-width="2.4" fill="none"/>';
 return `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill="#1b2a3a"/><path d="M10 34c0-18 9-26 22-26s22 8 22 26c0 6-2 12-4 16H14c-2-4-4-10-4-16z" fill="#5a3416"/><ellipse cx="32" cy="35" rx="15" ry="17" fill="#f3d2b3"/><path d="M17 26c4-8 26-10 30 0-6-4-24-4-30 0z" fill="#5a3416"/><g fill="#2a1a10">${eye}</g>${mouth}<circle cx="21" cy="38" r="3" fill="#f0a0a0" opacity=".5"/><circle cx="43" cy="38" r="3" fill="#f0a0a0" opacity=".5"/><path d="M47 14l6-4 2 7z" fill="#d23"/></svg>` };
function ui() {
 let c = $('clara'); if (c) return c; c = document.createElement('div'); c.id = 'clara'; c.hidden = true;
 c.innerHTML = `<button class="cAv" aria-label="Clara"></button><div class="cBub"><b>Clara</b><span></span></div>`; document.body.appendChild(c);
 c.querySelector('.cAv').onclick = () => { sfx('blip'); const g = $('goal')?.textContent?.replace(/^🎯\s*\S+\s*/, '') || ''; const t = C.tap[Math.random() * C.tap.length | 0]; if (g && Math.random() < .7) talk([t[0], t[1] + '«' + g + '»', t[2] + '“' + g + '”'], true); else talk(C.idle[Math.random() * C.idle.length | 0], true) };
 return c;
}
function talk(line, now) { if (!on || !line || blocked()) return; if (now) q.unshift(line); else q.push(line); if (q.length > 6) q.length = 6; if (!busy) next() }
function next() {
 if (blocked()) { busy = false; q = []; $('clara')?.classList.remove('talk'); return }
 if (!$('dlg')?.hidden || !$('coach')?.hidden) { busy = true; setTimeout(next, 700); return }
 const line = q.shift(); const c = ui(); if (!line) { busy = false; c.classList.remove('talk'); return } busy = true; c.hidden = false;
 const [ex, a, b] = line, txt = es() ? a : b; c.querySelector('.cAv').innerHTML = FACE(ex); c.className = 'talk ' + ex; const sp = c.querySelector('.cBub span'); sp.textContent = ''; let i = 0;
 clearInterval(typing); typing = setInterval(() => { sp.textContent = txt.slice(0, ++i); if (i % 4 === 0) blip(ex); if (i >= txt.length) { clearInterval(typing); setTimeout(next, Math.min(7000, 2200 + txt.length * 45)) } }, 28);
 lastT = Date.now();
}
let AC0 = null; function blip(ex) { try { const a = E.audio?.(); if (!a || E.muted?.()) return; const { AC, master } = a, t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = (ex === 's' ? 620 : ex === 't' ? 420 : 520) + Math.random() * 120; g.gain.setValueAtTime(.025, t); g.gain.exponentialRampToValueAtTime(.0001, t + .06); o.connect(g); g.connect(master); o.start(t); o.stop(t + .07) } catch (e) { } }
function blocked() { return E.ads?.busy || !$('title')?.hidden || !$('cine')?.hidden || window.C2?.on }
document.addEventListener('ecos', ev => {
 const d = ev.detail || {}, S = st(); if (!S) return;
 if (d.t === 'ready' || (!on && S.on && S.f?.watch && !S.cold && S.gv)) { if (!on) { on = true; ui(); if (!said.intro) { mark('intro'); C.intro.forEach(l => talk(l)) } } }
 if (!on || window.C2?.on) return;
 if (d.t === 'scene') { const k = d.room + '_' + d.era; if (C.scene[k] && !said['s_' + k]) { mark('s_' + k); setTimeout(() => talk(C.scene[k]), 900) } }
 if (d.t === 'item' && C.item[d.i] && !said['i_' + d.i]) { mark('i_' + d.i); setTimeout(() => talk(C.item[d.i]), 1200) }
 if (d.t === 'unlock' && C.unlock[d.y] && !said['u_' + d.y]) { mark('u_' + d.y); setTimeout(() => talk(C.unlock[d.y]), 2600) }
 if (d.t === 'mg') { const k = (d.cls || '').split(' ')[1]; if (C.mg[k] && !said['m_' + k]) { mark('m_' + k); talk(C.mg[k], true) } }
 if (d.t === 'nouse') talk(C.nouse[Math.random() * C.nouse.length | 0], true);
 if (d.t === 'girl') setTimeout(() => talk(C.girl[Math.random() * C.girl.length | 0], true), 1400);
 if (d.t === 'twist' && !said.twist) { mark('twist'); $('clara') && ($('clara').hidden = true) }
 if (d.t === 'finale') { if (!said.tw2) { mark('tw2'); talk(C.twist, true) } if (!said.fin) { mark('fin'); C.finale.forEach(l => talk(l)) } }
 const n = Object.values(S.f || {}).filter(Boolean).length; if (n >= 8 && !said.fade0) { mark('fade0'); setTimeout(() => talk(C.fade[0]), 4000) } if (n >= 13 && !said.fade1) { mark('fade1'); setTimeout(() => talk(C.fade[1]), 4000) }
});
setInterval(() => { const S = st(); if (!on || !S || blocked() || busy || !$('mg')?.hidden || !$('dlg')?.hidden) return; if (Date.now() - lastT > 42000) talk(C.idle[Math.random() * C.idle.length | 0]) }, 5000);
setInterval(() => { const c = $('clara'), m = $('mg'); if (c) c.style.display = (blocked() || (!m.hidden && /twist|photo|chat|grow/.test(m.className))) ? 'none' : '' }, 400);
// al cargar una partida ya empezada
setTimeout(() => { const S = st(); if (S?.on && S.f?.watch && !S.cold) { on = true; ui() } }, 3000);

/* ================= ESCENAS VIVAS ================= */
const SIL = {
 man: '<path d="M30 8c6 0 10 5 10 11s-4 10-10 10-10-4-10-10 4-11 10-11zM16 34h28l6 46-6 2-4 60H32l-2-44-2 44H20l-4-60-6-2z"/>',
 woman: '<path d="M30 8c6 0 10 5 10 11s-4 10-10 10-10-4-10-10 4-11 10-11zM18 34h24l4 26 12 82H2l12-82z"/>',
 kid: '<path d="M30 40c5 0 8 4 8 9s-3 8-8 8-8-3-8-8 3-9 8-9zM20 60h20l4 40-4 2-2 40h-6l-2-32-2 32h-6l-2-40-4-2z"/>'
};
const WALK = { '1890': [['woman', '#1a0f08', .55], ['man', '#1a0f08', .5]], '1955': [['man', '#1a0f08', .5], ['kid', '#1a0f08', .5], ['woman', '#1a0f08', .5]], '2090': [['man', '#3cf2ff', .45], ['woman', '#ff3dc8', .4], ['kid', '#3cf2ff', .4]], '2025': [['kid', '#000', .35]] };
function walker() {
 const S = st(); if (!S || !S.on || blocked() || !$('mg')?.hidden || !$('dlg')?.hidden || E.soft?.()) return;
 if (S.room === 'basement' && S.era !== '2090') return;
 const v = document.querySelector('#c2 .v:last-of-type'); if (!v) return;
 const pool = WALK[S.era] || []; if (!pool.length || (S.era === '2025' && Math.random() < .7)) return;
 const [k, col, op] = pool[Math.random() * pool.length | 0], dir = Math.random() < .5 ? 1 : -1, y = 62 + Math.random() * 10, sc = .8 + Math.random() * .35;
 const w = document.createElement('i'); w.className = 'walker' + (S.era === '2090' ? ' holo' : '') + (S.era === '2025' ? ' dread' : ''); w.style.cssText = `top:${y}%;--o:${op};--c:${col};--s:${sc};--d:${dir};animation-duration:${S.era === '2025' ? 3.5 : 11 + Math.random() * 6}s`;
 w.innerHTML = `<svg viewBox="0 0 60 150" style="transform:scaleX(${dir})"><g fill="${col}">${SIL[k]}</g></svg>`; v.appendChild(w); setTimeout(() => w.remove(), 18000);
 if (S.era === '2025') { sfx('static') }
}
function sweep() {
 const S = st(); if (!S || !S.on || blocked() || E.soft?.()) return; if (!['1955', '2025'].includes(S.era) || S.room === 'basement') return;
 const v = document.querySelector('#c2 .v:last-of-type'); if (!v) return; const l = document.createElement('i'); l.className = 'sweep'; v.appendChild(l); setTimeout(() => l.remove(), 4200);
}
setInterval(() => { if (Math.random() < .55) walker() }, 16000);
setInterval(() => { if (Math.random() < .5) sweep() }, 21000);

/* ================= ANUNCIOS REALES (SDK oficiales) ================= */
// Solo se cargan si el juego está alojado en CrazyGames o Poki. En cualquier otra web: sin anuncios.
(function () {
 const h = location.hostname, ref = document.referrer || '';
 const load = src => new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s) });
 if (/crazygames\./.test(h) || /crazygames\./.test(ref)) {
  load('https://sdk.crazygames.com/crazygames-sdk-v3.js').then(() => window.CrazyGames?.SDK?.init?.()).catch(() => { });
 } else if (/poki\./.test(h) || /poki-gdn|poki\./.test(ref)) {
  load('https://game-cdn.poki.com/scripts/v2/poki-sdk.js').then(() => window.PokiSDK?.init?.()).then(() => { try { window.PokiSDK?.gameLoadingFinished?.() } catch (e) { } }).catch(() => { });
 }
})();
