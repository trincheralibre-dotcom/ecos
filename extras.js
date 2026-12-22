// ECOS · Más modos: retrato de época, Eco del día, recreativos, habla con ECO, cápsula de tu año, modo dúo.
const E = window.ECOS || {};
const $ = id => document.getElementById(id);
const L = () => (E.lang?.() || 'es');
const es = () => L() === 'es';
const sfx = k => { try { E.sfx?.(k) } catch (e) { } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v) } catch (e) { return d } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } } };
const buzz = ms => { try { navigator.vibrate?.(ms) } catch (e) { } };

/* ---------------- HUB ---------------- */
const MODES = [
 ['photo', '🖼️', ['Tu retrato de época', 'Your period portrait'], ['Tu foto en 1890, 1955 o 2090', 'Your photo in 1890, 1955 or 2090']],
 ['daily', '📅', ['El Eco del día', 'Echo of the day'], ['Adivina el año. Uno nuevo cada día', 'Guess the year. A new one daily']],
 ['arcade', '🕹️', ['Recreativos', 'Arcade'], ['Serpiente · Bloques 84 · Eco-chi', 'Snake · Blocks 84 · Eco-chi']],
 ['eco', '🤖', ['Habla con ECO', 'Talk to ECO'], ['Pregúntale lo que quieras', 'Ask it anything']],
 ['capsule', '⏳', ['La cápsula de tu año', 'Your year capsule'], ['Vuelve al año en que naciste', 'Go back to the year you were born']],
 ['duo', '👥', ['Dos relojes · dúo', 'Two clocks · duo'], ['Uno en 1955, otro en 2025', 'One in 1955, one in 2025']]
];
function hub() {
 const h = open(`<div class="xT"><b>✨ ${es() ? 'Más modos' : 'More modes'}</b><button class="xX" data-close>✕</button></div><div class="xGrid">${MODES.map(([k, ic, t, d]) => `<button class="xTile" data-m="${k}"><i>${ic}</i><b>${t[es() ? 0 : 1]}</b><span>${d[es() ? 0 : 1]}</span></button>`).join('')}</div>`);
 h.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { sfx('blip'); ({ photo, daily, arcade, eco, capsule, duo })[b.dataset.m]() });
}
function open(html) { let h = $('xh'); if (!h) { h = document.createElement('div'); h.id = 'xh'; document.body.appendChild(h) } h.hidden = false; h.innerHTML = `<div class="xIn">${html}</div>`; h.querySelectorAll('[data-close]').forEach(b => b.onclick = close); h.querySelectorAll('[data-back]').forEach(b => b.onclick = () => { stopGames(); hub() }); return h }
function close() { stopGames(); const h = $('xh'); if (h) { h.hidden = true; h.innerHTML = '' } }
const back = t => `<div class="xT"><button class="xB" data-back>‹</button><b>${t}</b><button class="xX" data-close>✕</button></div>`;

/* ---------------- 1 · RETRATO ---------------- */
function photo() {
 const h = open(back(es() ? 'Tu retrato de época' : 'Your period portrait') + `<p class="xP">${es() ? 'Elige una foto tuya (o hazte un selfie) y la mansión la convertirá en un retrato de su época.' : 'Pick a photo of yourself (or take a selfie) and the mansion will turn it into a portrait of its era.'}</p>
 <label class="xBtn big">📷 ${es() ? 'Elegir foto' : 'Choose photo'}<input type="file" accept="image/*" id="pIn" hidden></label>
 <div class="pEra">${['1890', '1955', '2090'].map((y, i) => `<button data-y="${y}" class="${i == 0 ? 'on' : ''}">${y}</button>`).join('')}</div>
 <canvas id="pCv" width="720" height="900"></canvas><div class="xRow"><button class="xBtn" id="pSave">⬇ ${es() ? 'Guardar' : 'Save'}</button><button class="xBtn" id="pShare">↗ ${es() ? 'Compartir' : 'Share'}</button><button class="xBtn" id="pHang">🏛️ ${es() ? 'Colgar en la mansión' : 'Hang in the mansion'}</button></div><p class="xS" id="pMsg"></p>`);
 const cv = $('pCv'), x = cv.getContext('2d'); let img = null, era = '1890';
 const draw = () => {
  x.fillStyle = '#111'; x.fillRect(0, 0, 720, 900);
  if (!img) { x.fillStyle = '#d9c49a'; x.font = '28px serif'; x.textAlign = 'center'; x.fillText(es() ? 'Tu retrato aparecerá aquí' : 'Your portrait will appear here', 360, 450); return }
  const pad = era === '1955' ? 40 : 70, w = 720 - pad * 2, hh = 900 - pad * 2 - (era === '1955' ? 70 : 0);
  const r = Math.max(w / img.width, hh / img.height), iw = img.width * r, ih = img.height * r;
  x.save(); x.beginPath(); x.rect(pad, pad, w, hh); x.clip(); x.drawImage(img, pad + (w - iw) / 2, pad + (hh - ih) / 2, iw, ih); x.restore();
  const d = x.getImageData(pad, pad, w, hh), p = d.data;
  for (let i = 0; i < p.length; i += 4) {
   let R = p[i], G = p[i + 1], B = p[i + 2]; const l = .3 * R + .59 * G + .11 * B;
   if (era === '1890') { R = Math.min(255, l * 1.05 + 30); G = Math.min(255, l * .88 + 18); B = l * .62; const q = 28; R = Math.round(R / q) * q; G = Math.round(G / q) * q; B = Math.round(B / q) * q; const n = (Math.random() - .5) * 18; R += n; G += n; B += n }
   else if (era === '1955') { const c = Math.max(0, Math.min(255, (l - 128) * 1.25 + 128)) + (Math.random() - .5) * 34; R = G = B = c; R += 6; B -= 6 }
   else { R = l * .25; G = Math.min(255, l * 1.05); B = Math.min(255, l * 1.25 + 30); if (((i / 4 / w) | 0) % 4 === 0) { R *= .5; G *= .5; B *= .5 } }
   p[i] = R; p[i + 1] = G; p[i + 2] = B
  }
  x.putImageData(d, pad, pad);
  if (era === '2090') { for (let k = 0; k < 7; k++) { const y = pad + Math.random() * hh, hgt = 4 + Math.random() * 14; x.drawImage(cv, pad, y, w, hgt, pad + (Math.random() - .5) * 30, y, w, hgt) } }
  const vg = x.createRadialGradient(360, 450, 200, 360, 450, 560); vg.addColorStop(0, '#0000'); vg.addColorStop(1, era === '2090' ? '#00111fcc' : '#000c'); x.fillStyle = vg; x.fillRect(pad, pad, w, hh);
  if (era === '1890') { const g = x.createLinearGradient(0, 0, 720, 900); g.addColorStop(0, '#f6d77a'); g.addColorStop(.5, '#8a5a14'); g.addColorStop(1, '#e9b55a'); x.lineWidth = 56; x.strokeStyle = g; x.strokeRect(28, 28, 664, 844); x.lineWidth = 4; x.strokeStyle = '#3a2408'; x.strokeRect(58, 58, 604, 784); x.fillStyle = '#c9a35a'; x.fillRect(260, 790, 200, 40); x.fillStyle = '#2a1a06'; x.font = 'italic 20px Georgia,serif'; x.textAlign = 'center'; x.fillText('Valcárcel · 1890', 360, 816) }
  if (era === '1955') { x.fillStyle = '#f3efe4'; x.fillRect(0, 0, 720, pad); x.fillRect(0, 0, pad, 900); x.fillRect(720 - pad, 0, pad, 900); x.fillRect(0, pad + hh, 720, 900); x.fillStyle = '#2a2a6a'; x.font = 'italic 34px "Brush Script MT",cursive'; x.textAlign = 'center'; x.fillText(es() ? 'Nochebuena, 1955' : 'Christmas Eve, 1955', 360, 860) }
  if (era === '2090') { x.shadowColor = '#3cf2ff'; x.shadowBlur = 30; x.lineWidth = 6; x.strokeStyle = '#3cf2ff'; x.strokeRect(50, 50, 620, 800); x.shadowBlur = 0; x.fillStyle = '#3cf2ff'; x.font = '18px monospace'; x.textAlign = 'left'; x.fillText('MUSEO VALCÁRCEL · ARCHIVO #047', 70, 878) }
 };
 draw();
 $('pIn').onchange = e => { const f = e.target.files[0]; if (!f) return; const u = URL.createObjectURL(f); const im = new Image(); im.onload = () => { img = im; draw(); sfx('get') }; im.src = u };
 h.querySelectorAll('[data-y]').forEach(b => b.onclick = () => { era = b.dataset.y; h.querySelectorAll('[data-y]').forEach(o => o.classList.toggle('on', o === b)); draw(); sfx('jump') });
 const blob = () => new Promise(r => cv.toBlob(r, 'image/jpeg', .9));
 $('pSave').onclick = async () => { if (!img) return; const b = await blob(); try { const dl = await window.claude?.use?.('downloads'); if (dl) { await dl.save({ filename: `ECOS_retrato_${era}.jpg`, data: b }); $('pMsg').textContent = '✓'; return } } catch (e) { } const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `ECOS_retrato_${era}.jpg`; a.click(); $('pMsg').textContent = es() ? 'Si no se descarga, mantén pulsada la imagen para guardarla.' : 'If it doesn’t download, long-press the image to save it.' };
 $('pShare').onclick = async () => { if (!img) return; const b = await blob(); const file = new File([b], `ECOS_${era}.jpg`, { type: 'image/jpeg' }); try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: 'ECOS', text: es() ? `Mi retrato de ${era} en la mansión Valcárcel · ECOS` : `My ${era} portrait at the Valcárcel mansion · ECOS` }); return } } catch (e) { } $('pSave').click() };
 $('pHang').onclick = () => { if (!img) return; const s = document.createElement('canvas'); s.width = 240; s.height = 300; s.getContext('2d').drawImage(cv, 0, 0, 240, 300); ls.set('ecos-portrait', s.toDataURL('image/jpeg', .7)); $('pMsg').textContent = es() ? 'Colgado. Si salvas a la familia… lo verás en el vestíbulo.' : 'Hung. If you save the family… you’ll see it in the hall.'; sfx('win') };
}

/* ---------------- 2 · ECO DEL DÍA ---------------- */
const DAY = [
 ['📻', 'Las primeras emisiones regulares de radio llegan a España', 'Regular radio broadcasts reach Spain', 1924],
 ['📺', 'Empiezan las emisiones regulares de televisión en España', 'Regular TV broadcasts begin in Spain', 1956],
 ['🚗', 'Sale a la calle el SEAT 600, el coche de las familias', 'The SEAT 600, the family car, hits the streets', 1957],
 ['🌕', 'El ser humano pisa la Luna por primera vez', 'Humans walk on the Moon for the first time', 1969],
 ['🎧', 'Nace el primer walkman: música en el bolsillo', 'The first Walkman: music in your pocket', 1979],
 ['🧊', 'Se inventa el famoso cubo de colores que gira', 'The famous twisting colour cube is invented', 1974],
 ['💿', 'Se lanza el disco compacto (CD) al mercado', 'The compact disc (CD) goes on sale', 1982],
 ['🧱', 'Cae el muro de Berlín', 'The Berlin Wall falls', 1989],
 ['🏅', 'Barcelona celebra sus Juegos Olímpicos', 'Barcelona hosts the Olympic Games', 1992],
 ['🌍', 'Sevilla acoge la Exposición Universal', 'Seville hosts the World Expo', 1992],
 ['🥚', 'Llega la mascota virtual de bolsillo con forma de huevo', 'The egg-shaped pocket virtual pet arrives', 1996],
 ['📱', 'Sale el móvil irrompible con el juego de la serpiente', 'The "indestructible" phone with the snake game comes out', 2000],
 ['💶', 'El euro sustituye a la peseta en los bolsillos', 'The euro replaces the peseta in people’s pockets', 2002],
 ['📲', 'Se presenta el primer teléfono táctil con una manzana', 'The first touchscreen phone with an apple is unveiled', 2007],
 ['⚽', 'España gana su primer Mundial de fútbol', 'Spain wins its first football World Cup', 2010],
 ['🗼', 'Se inaugura la torre de hierro de París', 'The iron tower of Paris is inaugurated', 1889],
 ['🚢', 'Se hunde el transatlántico «insumergible»', 'The “unsinkable” ocean liner sinks', 1912],
 ['📜', 'Se aprueba la Constitución española actual', 'Spain’s current Constitution is approved', 1978],
 ['🕹️', 'Llega a los recreativos el comecocos amarillo', 'The yellow dot-eater hits the arcades', 1980],
 ['🧩', 'Nace el juego de piezas que caen, creado en la URSS', 'The falling-blocks game is born in the USSR', 1984],
 ['🎮', 'Sale la consola portátil gris de cartuchos', 'The grey cartridge handheld console comes out', 1989],
 ['🖥️', 'Llega el sistema operativo con el botón «Inicio»', 'The operating system with the “Start” button arrives', 1995],
 ['🔎', 'Nace el buscador que acabaría siendo un verbo', 'The search engine that became a verb is born', 1998],
 ['👍', 'Se lanza la red social del «me gusta»', 'The “like” social network launches', 2004],
 ['▶️', 'Se sube el primer vídeo a la gran web de vídeos', 'The first video is uploaded to the big video site', 2005],
 ['💬', 'Nace la app de mensajes con doble check', 'The double-tick messaging app is born', 2009],
 ['🎆', 'Llega el año 2000 y el temido «efecto 2000»', 'The year 2000 and the dreaded “Y2K bug” arrive', 2000],
 ['🎞️', 'Se proyecta la primera sesión pública de cine', 'The first public film screening takes place', 1895],
 ['✈️', 'Primer vuelo a motor de la historia', 'The first powered flight in history', 1903],
 ['💡', 'Se patenta la bombilla incandescente práctica', 'The practical incandescent light bulb is patented', 1880],
 ['☎️', 'Se patenta el teléfono', 'The telephone is patented', 1876],
 ['🍭', 'Nace el famoso caramelo con palo catalán', 'The famous Catalan lollipop is born', 1958],
 ['📼', 'Los vídeos domésticos VHS llegan a las casas', 'Home VHS video recorders reach homes', 1976],
 ['🦕', 'Se estrena la película de dinosaurios clonados', 'The cloned-dinosaurs movie premieres', 1993],
 ['📞', 'Se envía el primer mensaje de texto SMS', 'The first SMS text message is sent', 1992],
 ['🏟️', 'España organiza el Mundial de fútbol (con mascota naranja)', 'Spain hosts the football World Cup (with an orange mascot)', 1982]
];
function dayIdx() { const d0 = Date.UTC(2026, 0, 1), now = new Date(), d = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - d0) / 864e5); return { n: d + 1, i: ((d * 7919) % DAY.length + DAY.length) % DAY.length } }
function daily() {
 const { n, i } = dayIdx(), it = DAY[i], key = 'ecos-daily-' + n; let st = ls.get(key, { g: [], done: false }); let guess = 1980;
 const stats = ls.get('ecos-daily-stats', { streak: 0, last: 0, wins: 0 });
 const h = open(back((es() ? 'El Eco del día #' : 'Echo of the day #') + n) + `<div class="dCard"><i>${it[0]}</i><p>${esc(es() ? it[1] : it[2])}</p></div><p class="xS">${es() ? '¿En qué año ocurrió? Tienes 6 intentos.' : 'What year did it happen? You have 6 tries.'}</p><div id="dRows"></div><div id="dIn"></div><p class="xS" id="dMsg"></p>`);
 const col = g => { const d = Math.abs(g - it[3]); return d === 0 ? '🟩' : d <= 5 ? '🟨' : d <= 15 ? '🟧' : '🟥' };
 const draw = () => {
  $('dRows').innerHTML = st.g.map(g => `<div class="dRow"><b>${g}</b><span>${col(g)}</span><span>${g === it[3] ? '✓' : g < it[3] ? (es() ? 'más tarde ⬆' : 'later ⬆') : (es() ? 'antes ⬇' : 'earlier ⬇')}</span></div>`).join('');
  if (st.done) { const win = st.g[st.g.length - 1] === it[3]; $('dIn').innerHTML = `<p class="dRes">${win ? (es() ? '¡Correcto! ' : 'Correct! ') : (es() ? 'Era ' : 'It was ')}<b>${it[3]}</b></p><button class="xBtn big" id="dShare">↗ ${es() ? 'Compartir resultado' : 'Share result'}</button><p class="xS">${es() ? 'Racha' : 'Streak'}: ${stats.streak} 🔥 · ${es() ? 'Vuelve mañana para un nuevo Eco.' : 'Come back tomorrow for a new Echo.'}</p>`;
   $('dShare').onclick = async () => { const txt = `ECOS · ${es() ? 'Eco del día' : 'Echo of the day'} #${n} ${win ? st.g.length : 'X'}/6\n${st.g.map(col).join('')}\n${location.href}`; try { if (navigator.share) await navigator.share({ text: txt }); else { await navigator.clipboard.writeText(txt); $('dMsg').textContent = es() ? 'Copiado ✓' : 'Copied ✓' } } catch (e) { } }; return }
  $('dIn').innerHTML = `<div class="dPick"><button data-d="-10">−10</button><button data-d="-1">−1</button><b id="dY">${guess}</b><button data-d="1">+1</button><button data-d="10">+10</button></div><button class="xBtn big" id="dGo">${es() ? 'Probar' : 'Guess'} (${6 - st.g.length})</button>`;
  $('dIn').querySelectorAll('[data-d]').forEach(b => b.onclick = () => { guess = Math.max(1850, Math.min(2030, guess + +b.dataset.d)); $('dY').textContent = guess; sfx('click') });
  $('dGo').onclick = () => { st.g.push(guess); const win = guess === it[3]; if (win || st.g.length >= 6) { st.done = true; if (stats.last !== n) { stats.streak = stats.last === n - 1 ? stats.streak + 1 : 1; stats.last = n; if (win) stats.wins++; ls.set('ecos-daily-stats', stats) } sfx(win ? 'win' : 'bad') } else sfx('blip'); ls.set(key, st); draw() };
 };
 draw();
}

/* ---------------- 3 · RECREATIVOS ---------------- */
let G = null; function stopGames() { if (G) { G.stop?.(); G = null } }
function arcade() {
 const h = open(back(es() ? 'Recreativos' : 'Arcade') + `<div class="aGrid"><button data-g="snake"><i>🐍</i><b>${es() ? 'Serpiente' : 'Snake'}</b><span>${es() ? 'Récord' : 'Best'}: ${ls.get('ecos-snake', 0)}</span></button><button data-g="blocks"><i>🧱</i><b>Bloques 84</b><span>${es() ? 'Récord' : 'Best'}: ${ls.get('ecos-blocks', 0)}</span></button><button data-g="pet"><i>🥚</i><b>Eco-chi</b><span>${es() ? 'Tu mascota del tiempo' : 'Your time pet'}</span></button></div>`);
 h.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { sfx('blip'); ({ snake, blocks, pet })[b.dataset.g]() });
}
const pad = () => `<div class="pad"><button data-k="L">◀</button><button data-k="U">▲</button><button data-k="D">▼</button><button data-k="R">▶</button></div>`;
function snake() {
 const h = open(back(es() ? 'Serpiente' : 'Snake') + `<p class="xS" id="sc">0</p><canvas id="cv" width="320" height="320" class="lcd"></canvas>${pad()}`);
 const x = $('cv').getContext('2d'), N = 16, C = 20; let sn = [[8, 8], [7, 8], [6, 8]], dir = [1, 0], nd = [1, 0], food = [12, 8], sc = 0, dead = false, t;
 const place = () => { do { food = [Math.random() * N | 0, Math.random() * N | 0] } while (sn.some(p => p[0] === food[0] && p[1] === food[1])) };
 const draw = () => { x.fillStyle = '#9bbc0f'; x.fillRect(0, 0, 320, 320); x.fillStyle = '#306230'; sn.forEach(p => x.fillRect(p[0] * C + 1, p[1] * C + 1, C - 2, C - 2)); x.fillStyle = '#0f380f'; x.fillRect(food[0] * C + 5, food[1] * C + 5, C - 10, C - 10); if (dead) { x.fillStyle = '#0f380fcc'; x.fillRect(0, 130, 320, 60); x.fillStyle = '#9bbc0f'; x.font = 'bold 22px monospace'; x.textAlign = 'center'; x.fillText(es() ? 'FIN · toca para jugar' : 'GAME OVER · tap', 160, 167) } };
 const step = () => { if (dead) return; if (nd[0] !== -dir[0] || nd[1] !== -dir[1]) dir = nd; const hd = [(sn[0][0] + dir[0] + N) % N, (sn[0][1] + dir[1] + N) % N]; if (sn.some(p => p[0] === hd[0] && p[1] === hd[1])) { dead = true; sfx('bad'); buzz(120); if (sc > ls.get('ecos-snake', 0)) ls.set('ecos-snake', sc); draw(); return } sn.unshift(hd); if (hd[0] === food[0] && hd[1] === food[1]) { sc++; $('sc').textContent = sc; sfx('click'); buzz(10); place(); clearInterval(t); t = setInterval(step, Math.max(70, 170 - sc * 5)) } else sn.pop(); draw() };
 const key = k => { nd = { L: [-1, 0], R: [1, 0], U: [0, -1], D: [0, 1] }[k] || nd };
 h.querySelectorAll('[data-k]').forEach(b => b.onpointerdown = e => { e.preventDefault(); key(b.dataset.k) });
 const kb = e => { const m = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D' }[e.key]; if (m) { e.preventDefault(); key(m) } }; addEventListener('keydown', kb);
 let sx, sy; $('cv').ontouchstart = e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY }; $('cv').ontouchend = e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) + Math.abs(dy) < 20) return; key(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : (dy > 0 ? 'D' : 'U')) };
 $('cv').onclick = () => { if (dead) { stopGames(); snake() } };
 t = setInterval(step, 170); draw(); G = { stop() { clearInterval(t); removeEventListener('keydown', kb) } };
}
function blocks() {
 const W = 10, H = 18, C = 18; const h = open(back('Bloques 84') + `<p class="xS" id="sc">0</p><canvas id="cv" width="${W * C}" height="${H * C}" class="lcd bl"></canvas><div class="pad"><button data-k="L">◀</button><button data-k="U">⟳</button><button data-k="D">▼</button><button data-k="R">▶</button></div>`);
 const x = $('cv').getContext('2d'); const S = [[[1, 1, 1, 1]], [[1, 1], [1, 1]], [[0, 1, 0], [1, 1, 1]], [[1, 0, 0], [1, 1, 1]], [[0, 0, 1], [1, 1, 1]], [[1, 1, 0], [0, 1, 1]], [[0, 1, 1], [1, 1, 0]]], COL = ['#3cf2ff', '#ffd257', '#ff3dc8', '#4aa8ff', '#ff9a3a', '#9fe070', '#ff5a5a'];
 let gr = Array.from({ length: H }, () => Array(W).fill(0)), pc, px, py, pk, sc = 0, dead = false, t;
 const nw = () => { pk = Math.random() * 7 | 0; pc = S[pk].map(r => r.slice()); px = (W - pc[0].length) / 2 | 0; py = 0; if (hit(pc, px, py)) { dead = true; sfx('bad'); if (sc > ls.get('ecos-blocks', 0)) ls.set('ecos-blocks', sc) } };
 const hit = (p, ox, oy) => p.some((r, y) => r.some((v, xx) => v && (oy + y >= H || ox + xx < 0 || ox + xx >= W || (oy + y >= 0 && gr[oy + y][ox + xx]))));
 const lock = () => { pc.forEach((r, y) => r.forEach((v, xx) => { if (v && py + y >= 0) gr[py + y][px + xx] = pk + 1 })); let cl = 0; gr = gr.filter(r => { if (r.every(v => v)) { cl++; return false } return true }); while (gr.length < H) gr.unshift(Array(W).fill(0)); if (cl) { sc += [0, 100, 300, 500, 800][cl]; $('sc').textContent = sc; sfx('win'); buzz(30) } else sfx('click'); nw() };
 const draw = () => { x.fillStyle = '#0b1030'; x.fillRect(0, 0, W * C, H * C); const cell = (xx, y, k) => { x.fillStyle = COL[k - 1]; x.fillRect(xx * C + 1, y * C + 1, C - 2, C - 2) }; gr.forEach((r, y) => r.forEach((v, xx) => v && cell(xx, y, v))); if (!dead) pc.forEach((r, y) => r.forEach((v, xx) => v && cell(px + xx, py + y, pk + 1))); if (dead) { x.fillStyle = '#000c'; x.fillRect(0, 140, W * C, 50); x.fillStyle = '#fff'; x.font = 'bold 16px monospace'; x.textAlign = 'center'; x.fillText(es() ? 'FIN · toca' : 'OVER · tap', W * C / 2, 170) } };
 const fall = () => { if (dead) return; if (!hit(pc, px, py + 1)) py++; else lock(); draw() };
 const key = k => { if (dead) return; if (k === 'L' && !hit(pc, px - 1, py)) px--; if (k === 'R' && !hit(pc, px + 1, py)) px++; if (k === 'D') fall(); if (k === 'U') { const r = pc[0].map((_, i) => pc.map(row => row[i]).reverse()); if (!hit(r, px, py)) pc = r } draw() };
 h.querySelectorAll('[data-k]').forEach(b => b.onpointerdown = e => { e.preventDefault(); key(b.dataset.k); buzz(5) });
 const kb = e => { const m = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D' }[e.key]; if (m) { e.preventDefault(); key(m) } }; addEventListener('keydown', kb);
 $('cv').onclick = () => { if (dead) { stopGames(); blocks() } };
 nw(); draw(); t = setInterval(fall, 520); G = { stop() { clearInterval(t); removeEventListener('keydown', kb) } };
}
function pet() {
 const now = Date.now(); let p = ls.get('ecos-pet', null); if (!p) p = { born: now, last: now, food: 80, fun: 80, rest: 80, name: 'Eco-chi' };
 const hours = (now - p.last) / 36e5; p.food = Math.max(0, p.food - hours * 6); p.fun = Math.max(0, p.fun - hours * 5); p.rest = Math.max(0, p.rest - hours * 4); p.last = now; ls.set('ecos-pet', p);
 const days = Math.floor((now - p.born) / 864e5), stage = days < 1 ? 0 : days < 3 ? 1 : days < 7 ? 2 : 3;
 const h = open(back('Eco-chi') + `<div class="petBox"><canvas id="pc" width="160" height="160"></canvas><p class="xS" id="pm"></p><div class="bars">${['food', 'fun', 'rest'].map(k => `<div><span>${{ food: '🍪', fun: '🎈', rest: '💤' }[k]}</span><i><b id="b_${k}"></b></i></div>`).join('')}</div><div class="xRow"><button class="xBtn" data-a="food">🍪 ${es() ? 'Comer' : 'Feed'}</button><button class="xBtn" data-a="fun">🎈 ${es() ? 'Jugar' : 'Play'}</button><button class="xBtn" data-a="rest">💤 ${es() ? 'Dormir' : 'Sleep'}</button></div><p class="xS">${es() ? `Edad: ${days} días · Sigue viviendo aunque cierres el juego. Vuelve a cuidarlo.` : `Age: ${days} days · It keeps living when you close the game. Come back to look after it.`}</p></div>`);
 const x = $('pc').getContext('2d'); let fr = 0, act = '';
 const mood = () => { const m = (p.food + p.fun + p.rest) / 3; return m > 66 ? 2 : m > 33 ? 1 : 0 };
 const draw = () => { fr++; x.fillStyle = '#c8d6a0'; x.fillRect(0, 0, 160, 160); const b = Math.sin(fr / 8) * 3; x.fillStyle = '#20301a'; const s = [26, 34, 42, 50][stage];
  if (stage === 0) { x.beginPath(); x.ellipse(80, 90 + b, 26, 34, 0, 0, 7); x.fill(); x.fillStyle = '#c8d6a0'; x.fillRect(66, 80 + b, 6, 6); x.fillRect(88, 80 + b, 6, 6) }
  else { x.fillRect(80 - s, 80 - s + b, s * 2, s * 2); x.fillStyle = '#c8d6a0'; const ey = 80 - s / 3 + b; x.fillRect(80 - s / 2 - 4, ey, 8, act === 'rest' ? 2 : 8); x.fillRect(80 + s / 2 - 4, ey, 8, act === 'rest' ? 2 : 8); const md = mood(); x.fillRect(80 - 10, 80 + s / 3 + b + (md === 0 ? 4 : 0), 20, 4); if (md === 2) { x.fillRect(80 - 14, 80 + s / 3 + b - 4, 4, 4); x.fillRect(80 + 10, 80 + s / 3 + b - 4, 4, 4) } if (stage >= 3) { x.fillStyle = '#20301a'; x.fillRect(80 - 4, 80 - s - 14 + b, 8, 14); x.fillRect(80 - 10, 80 - s - 20 + b, 20, 6) } }
  ['food', 'fun', 'rest'].forEach(k => $('b_' + k).style.width = p[k] + '%');
  $('pm').textContent = mood() === 2 ? (es() ? '¡Está feliz!' : 'It’s happy!') : mood() === 1 ? (es() ? 'Está bien…' : 'It’s okay…') : (es() ? 'Te echa de menos.' : 'It misses you.') };
 h.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const k = b.dataset.a; p[k] = Math.min(100, p[k] + 30); act = k; setTimeout(() => act = '', 1500); ls.set('ecos-pet', p); sfx(k === 'fun' ? 'get' : 'blip'); buzz(15) });
 const t = setInterval(draw, 60); draw(); G = { stop() { clearInterval(t) } };
}

/* ---------------- 4 · ECO ---------------- */
function eco() { close(); if (E.ecoChat) E.ecoChat(); }

/* ---------------- 5 · CÁPSULA ---------------- */
const DEC = {
 1950: [['📻', 'la radio en el centro del salón, con seriales y concursos', 'the radio at the heart of the living room, with serials and quiz shows'], ['🪀', 'peonzas, canicas y la comba en la calle', 'spinning tops, marbles and skipping rope in the street'], ['🚗', 'el primer coche familiar pequeño, cuando lo había', 'the first small family car, if you had one'], ['🎬', 'el cine de barrio con sesión doble', 'the neighbourhood cinema with double features']],
 1960: [['📺', 'la tele en blanco y negro, que se veía en casa del vecino', 'black-and-white TV, often watched at the neighbour’s'], ['🎸', 'los guateques y el tocadiscos', 'house parties and the record player'], ['🏖️', 'los primeros veranos en la playa con la sombrilla', 'the first summers at the beach with the parasol'], ['🧃', 'la merienda de pan con chocolate', 'bread-and-chocolate afternoon snacks']],
 1970: [['📺', 'dos canales, la carta de ajuste y el pase de los sábados', 'two channels, the test card and Saturday programmes'], ['🎵', 'los casetes y el radiocasete del coche', 'cassettes and the car stereo'], ['🛼', 'los patines de cuatro ruedas y la bici con timbre', 'four-wheel roller skates and the bike with a bell'], ['☎️', 'el teléfono de rueda en el pasillo', 'the rotary phone in the hallway']],
 1980: [['🕹️', 'los recreativos y las monedas de cinco duros', 'the arcades and a pocketful of coins'], ['🎧', 'el walkman y las cintas grabadas de la radio', 'the walkman and mixtapes taped off the radio'], ['📼', 'el vídeo VHS y el videoclub del barrio', 'the VHS recorder and the local video shop'], ['🧊', 'el cubo de colores que nadie terminaba', 'the colour cube nobody could finish']],
 1990: [['💾', 'el ordenador beige, los disquetes y el ruido del módem', 'the beige computer, floppy disks and the dial-up modem noise'], ['🎮', 'la primera consola de casa', 'the first home console'], ['🥚', 'la mascota virtual de bolsillo', 'the pocket virtual pet'], ['📟', 'los mensajes cortos y las tarjetas de teléfono', 'short messages and phone cards']],
 2000: [['📱', 'el móvil con tapa y el juego de la serpiente', 'the flip phone and the snake game'], ['💿', 'grabar CDs con tus canciones', 'burning CDs with your songs'], ['💬', 'el chat del ordenador con nick y estado', 'computer chat with a nickname and status'], ['💶', 'aprender a contar en euros', 'learning to count in euros']],
 2010: [['📲', 'el móvil táctil en cada bolsillo', 'a touchscreen phone in every pocket'], ['✅', 'los mensajes con doble check', 'double-tick messages'], ['🎥', 'los vídeos cortos y los primeros creadores', 'short videos and the first creators'], ['🎮', 'los juegos en la tableta', 'games on the tablet']]
};
function capsule() {
 let y = ls.get('ecos-year', 1985);
 const h = open(back(es() ? 'La cápsula de tu año' : 'Your year capsule') + `<p class="xP">${es() ? '¿En qué año naciste? La mansión abrirá una cápsula del tiempo de tu infancia.' : 'What year were you born? The mansion will open a time capsule of your childhood.'}</p><div class="dPick"><button data-d="-10">−10</button><button data-d="-1">−1</button><b id="cY">${y}</b><button data-d="1">+1</button><button data-d="10">+10</button></div><button class="xBtn big" id="cGo">⏳ ${es() ? 'Abrir mi cápsula' : 'Open my capsule'}</button><div id="cOut"></div>`);
 h.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { y = Math.max(1950, Math.min(2015, y + +b.dataset.d)); $('cY').textContent = y; sfx('click') });
 $('cGo').onclick = () => {
  ls.set('ecos-year', y); sfx('motif'); const kid = y + 6, dec = Math.max(1950, Math.min(2010, Math.floor(kid / 10) * 10)), items = DEC[dec]; const ev = DAY.filter(d => d[3] >= y && d[3] <= y + 14).sort((a, b) => a[3] - b[3]).slice(0, 4);
  $('cOut').innerHTML = `<div class="cap"><h3>${es() ? 'Cápsula' : 'Capsule'} ${y}</h3><p class="xS">${es() ? `Tu infancia fueron los años ${dec % 100 === 0 ? dec : String(dec).slice(2)}…` : `Your childhood was the ${dec}s…`}</p>${items.map(i => `<div class="ci"><i>${i[0]}</i><span>${esc(es() ? i[1] : i[2])}</span></div>`).join('')}${ev.length ? `<p class="mh">${es() ? 'Mientras crecías…' : 'While you were growing up…'}</p>` + ev.map(d => `<div class="ci"><i>${d[0]}</i><span><b>${d[3]}</b> · ${esc(es() ? d[1] : d[2])}</span></div>`).join('') : ''}<canvas id="cCv" width="720" height="960" hidden></canvas><button class="xBtn big" id="cShare">↗ ${es() ? 'Compartir mi cápsula' : 'Share my capsule'}</button></div>`;
  $('cShare').onclick = async () => { const cv = $('cCv'), x = cv.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 960); g.addColorStop(0, '#2a1a08'); g.addColorStop(1, '#0b0a0c'); x.fillStyle = g; x.fillRect(0, 0, 720, 960); x.fillStyle = '#e9b55a'; x.font = 'bold 64px Georgia,serif'; x.textAlign = 'center'; x.fillText('ECOS', 360, 110); x.fillStyle = '#fff'; x.font = 'bold 120px Georgia,serif'; x.fillText(y, 360, 260); x.font = '28px sans-serif'; x.fillStyle = '#d9c49a'; x.fillText(es() ? 'Mi cápsula del tiempo' : 'My time capsule', 360, 310); x.textAlign = 'left'; x.font = '30px sans-serif'; let yy = 400; items.concat(ev.map(d => [d[0], d[3] + ' · ' + (es() ? d[1] : d[2])])).slice(0, 7).forEach(i => { x.fillStyle = '#fff'; x.fillText(i[0], 60, yy); x.fillStyle = '#f2ead8'; const txt = (es() ? i[1] : (i[2] || i[1])); x.font = '26px sans-serif'; x.fillText(txt.length > 42 ? txt.slice(0, 41) + '…' : txt, 120, yy); x.font = '30px sans-serif'; yy += 72 }); x.textAlign = 'center'; x.fillStyle = '#e9b55a'; x.font = 'italic 26px Georgia,serif'; x.fillText(es() ? '«Cambia el pasado. Descubre las consecuencias.»' : '“Change the past. Discover the consequences.”', 360, 920);
   const b = await new Promise(r => cv.toBlob(r, 'image/jpeg', .9)); const file = new File([b], `ECOS_capsula_${y}.jpg`, { type: 'image/jpeg' }); try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text: (es() ? `Mi cápsula del tiempo de ${y} en ECOS ` : `My ${y} time capsule in ECOS `) + location.href }); return } } catch (e) { } try { const dl = await window.claude?.use?.('downloads'); if (dl) { await dl.save({ filename: `ECOS_capsula_${y}.jpg`, data: b }); return } } catch (e) { } const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `ECOS_capsula_${y}.jpg`; a.click() };
 };
}

/* ---------------- 6 · DÚO: DOS RELOJES ---------------- */
function rng(seed) { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 } }
function duoData(code) { const r = rng(code + 'ECOS'); const COLS = es() ? ['ROJA', 'VERDE', 'AZUL', 'ÁMBAR', 'VIOLETA', 'BLANCA'] : ['RED', 'GREEN', 'BLUE', 'AMBER', 'VIOLET', 'WHITE'];
 const freqs = COLS.map(() => (88 + Math.floor(r() * 200) / 10).toFixed(1)); const ci = Math.floor(r() * COLS.length); const WORDS = es() ? ['NIEVE', 'VELA', 'ÁRBOL', 'CARTA', 'RELOJ', 'NOCHE', 'AURORA', 'FUENTE'] : ['SNOW', 'CANDLE', 'TREE', 'LETTER', 'CLOCK', 'NIGHT', 'AURORA', 'FOUNTAIN']; const word = WORDS[Math.floor(r() * WORDS.length)];
 const SYM = ['☾', '✶', '⌛', '♣', '❖', '✿', '⚙', '♥']; const seq = Array.from({ length: 4 }, () => SYM[Math.floor(r() * SYM.length)]); const num = String(1000 + Math.floor(r() * 9000));
 return { COLS, freqs, ci, word, SYM, seq, num } }
function duo() {
 const h = open(back(es() ? 'Dos relojes · modo dúo' : 'Two clocks · duo mode') + `<p class="xP">${es() ? 'Para dos personas, cada una con su móvil. Una juega en <b>1955</b> y la otra en <b>2025</b>. Cada una ve cosas que la otra necesita: tenéis que hablar (en persona, por llamada o por mensajes).' : 'For two people, each on their own phone. One plays in <b>1955</b> and the other in <b>2025</b>. Each sees what the other needs: you have to talk (in person, by call or by messages).'}</p>
 <button class="xBtn big" id="dNew">✨ ${es() ? 'Crear partida' : 'Create game'}</button><p class="xS">${es() ? '…o escribe el código que te ha pasado tu compañero:' : '…or type the code your partner gave you:'}</p><div class="xRow"><input id="dCode" maxlength="4" placeholder="ABCD" class="xInp"><button class="xBtn" id="dJoin">${es() ? 'Unirme' : 'Join'}</button></div>`);
 const pick = code => { open(back(es() ? 'Código: ' + code : 'Code: ' + code) + `<p class="xP">${es() ? `Pasa este código a tu compañero: <b class="code">${code}</b><br>Ahora elegid cada uno una época distinta:` : `Give this code to your partner: <b class="code">${code}</b><br>Now each of you pick a different era:`}</p><div class="xRow"><button class="xBtn big" data-r="1955">1955</button><button class="xBtn big" data-r="2025">2025</button></div>`).querySelectorAll('[data-r]').forEach(b => b.onclick = () => duoPlay(code, b.dataset.r)) };
 $('dNew').onclick = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; let c = ''; for (let i = 0; i < 4; i++)c += A[Math.random() * A.length | 0]; pick(c) };
 $('dJoin').onclick = () => { const c = ($('dCode').value || '').toUpperCase().replace(/[^A-Z]/g, ''); if (c.length === 4) pick(c) };
}
function duoPlay(code, role) {
 const d = duoData(code); let step = ls.get('ecos-duo-' + code + role, 0);
 const save = () => ls.set('ecos-duo-' + code + role, step);
 const ok = () => { sfx('win'); buzz([30, 40, 80]); step++; save(); render() };
 const bad = () => { sfx('bad'); buzz(120) };
 const H = (es() ? `Dos relojes · ${role} · ` : `Two clocks · ${role} · `) + code;
 const render = () => {
  let body = '';
  if (role === '1955') {
   if (step === 0) body = `<div class="duoS"><h4>📻 ${es() ? 'La radio de la biblioteca' : 'The library radio'}</h4><div class="lamp" style="--c:${['#ff4a3a', '#4adf6a', '#4aa8ff', '#ffb347', '#b06aff', '#ffffff'][d.ci]}"></div><p>${es() ? `La luz de la radio es <b>${d.COLS[d.ci]}</b>. Díselo a tu compañero de 2025: él tiene la tabla de frecuencias.` : `The radio light is <b>${d.COLS[d.ci]}</b>. Tell your 2025 partner: they have the frequency chart.`}</p><div class="xRow"><input id="fIn" class="xInp" inputmode="decimal" placeholder="95.5"><button class="xBtn" id="fGo">${es() ? 'Sintonizar' : 'Tune'}</button></div></div>`;
   if (step === 1) body = `<div class="duoS"><h4>📻 ${es() ? '¡Sintonizada!' : 'Tuned in!'}</h4><p>${es() ? 'Entre interferencias, una voz deletrea una palabra. Díctasela a tu compañero de 2025:' : 'Through the static, a voice spells out a word. Read it to your 2025 partner:'}</p><p class="big">${d.word}</p><p>${es() ? 'Mientras tanto, en la puerta del sótano hay cuatro ranuras con símbolos. Tu compañero sabe el orden.' : 'Meanwhile, the basement door has four slots with symbols. Your partner knows the order.'}</p><div class="symK">${d.SYM.map(s => `<button data-s="${s}">${s}</button>`).join('')}</div><p class="seqV" id="sv"></p></div>`;
   if (step === 2) body = `<div class="duoS"><h4>🚪 ${es() ? 'La puerta se abre' : 'The door opens'}</h4><p>${es() ? 'Dentro, grabado en el gran reloj, hay un número. Díselo a tu compañero de 2025, que es quien puede ponerlo en marcha:' : 'Inside, engraved on the great clock, is a number. Tell your 2025 partner, who can start it:'}</p><p class="big">${d.num}</p><p class="xS">${es() ? 'Cuando tu compañero lo consiga, pulsa:' : 'When your partner succeeds, press:'}</p><button class="xBtn big" id="fin">✓ ${es() ? '¡Lo hemos conseguido!' : 'We did it!'}</button></div>`;
  } else {
   if (step === 0) body = `<div class="duoS"><h4>📒 ${es() ? 'El cuaderno del museo (2025)' : 'The museum notebook (2025)'}</h4><p>${es() ? 'Tu compañero de 1955 te dirá de qué color brilla su radio. Esta es la tabla del barón:' : 'Your 1955 partner will tell you the colour of their radio light. This is the baron’s chart:'}</p><table class="ft">${d.COLS.map((c, i) => `<tr><td>${c}</td><td>${d.freqs[i]}</td></tr>`).join('')}</table><p>${es() ? 'Luego él te dictará una palabra. Escríbela aquí:' : 'Then they’ll read you a word. Type it here:'}</p><div class="xRow"><input id="wIn" class="xInp" placeholder="…"><button class="xBtn" id="wGo">OK</button></div></div>`;
   if (step === 1) body = `<div class="duoS"><h4>🌳 ${es() ? 'El árbol del jardín' : 'The garden tree'}</h4><p>${es() ? 'La palabra abre la verja. En el tronco del árbol de Aurora hay cuatro símbolos grabados, en este orden. Díselos a tu compañero:' : 'The word opens the gate. On Aurora’s tree trunk four symbols are carved, in this order. Tell your partner:'}</p><p class="big">${d.seq.join(' ')}</p><p>${es() ? 'Cuando abra la puerta, te dirá un número. Ponlo en el reloj:' : 'When they open the door, they’ll tell you a number. Set it on the clock:'}</p><div class="xRow"><input id="nIn" class="xInp" inputmode="numeric" maxlength="4" placeholder="0000"><button class="xBtn" id="nGo">${es() ? 'Poner en marcha' : 'Start'}</button></div></div>`;
   if (step === 2) body = '';
  }
  if (step >= (role === '1955' ? 3 : 2)) body = `<div class="duoS win"><h4>🕰️ ${es() ? '¡El reloj vuelve a la vida!' : 'The clock comes back to life!'}</h4><p>${es() ? 'En 1955 y en 2025, a la vez, suenan las doce. Dos personas, setenta años de distancia, un mismo tic-tac. Lo habéis conseguido juntos.' : 'In 1955 and in 2025, at the same moment, midnight strikes. Two people, seventy years apart, one tick-tock. You did it together.'}</p><button class="xBtn big" id="again">${es() ? 'Otra partida' : 'Play again'}</button></div>`;
  const h = open(back(H) + body);
  const q = id => h.querySelector('#' + id);
  if (q('fGo')) q('fGo').onclick = () => { const v = parseFloat((q('fIn').value || '').replace(',', '.')); Math.abs(v - parseFloat(d.freqs[d.ci])) < .05 ? ok() : bad() };
  if (q('wGo')) q('wGo').onclick = () => { const v = (q('wIn').value || '').trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); v === d.word.normalize('NFD').replace(/[\u0300-\u036f]/g, '') ? ok() : bad() };
  if (h.querySelector('.symK')) { let s = []; h.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { s.push(b.dataset.s); sfx('click'); q('sv').textContent = s.join(' '); if (s.length === 4) { if (s.join('') === d.seq.join('')) ok(); else { bad(); s = []; setTimeout(() => q('sv') && (q('sv').textContent = ''), 500) } } }) }
  if (q('nGo')) q('nGo').onclick = () => { q('nIn').value.trim() === d.num ? ok() : bad() };
  if (q('fin')) q('fin').onclick = ok;
  if (q('again')) q('again').onclick = () => { ls.set('ecos-duo-' + code + role, 0); duo() };
 };
 render();
}

/* ---------------- arranque ---------------- */
function mount() {
 const cards = document.querySelector('#title .cards'); if (!cards || $('bX')) return;
 const b = document.createElement('button'); b.id = 'bX'; b.className = 'xmodes'; cards.after(b);
 const lab = () => b.innerHTML = `✨ ${es() ? 'Más modos' : 'More modes'} <span>${es() ? 'Retrato · Eco del día · Recreativos · Habla con ECO · Cápsula · Dúo' : 'Portrait · Daily echo · Arcade · Talk to ECO · Capsule · Duo'}</span>`;
 lab(); b.onclick = () => { sfx('blip'); hub() }; setInterval(lab, 2000);
}
mount();
window.XMODES = { hub, daily, photo };
