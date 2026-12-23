/* ECOS · Capítulo 1 «El álbum que olvida» — Claude (ver CAPITULO1.md)
   Se integra en index.html: ECOS_CH1.start() abre el capítulo; al terminar deja la partida
   en el estado que espera el juego principal y llama a resolveClara(...). */
(()=>{
'use strict';
const TT=(es,en)=>{try{return lang==='en'?en:es}catch(e){return es}};
const SND=()=>{try{return !!sound}catch(e){return true}};
const ES=()=>{try{return lang!=='en'}catch(e){return true}};
const PW=()=>{try{return parentWord()}catch(e){return 'Papá'}};
const KEY='ecos-ch1';
let P={act:0,inv:[],f:{}};try{const x=JSON.parse(localStorage.getItem(KEY)||'null');if(x&&typeof x.act==='number')P=x}catch(e){}
const saveP=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};

/* ---------- styles ---------- */
const css=`
#c1{position:fixed;inset:0;z-index:9000;background:#000;color:#f6efe3;font-family:Georgia,'Times New Roman',serif;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
#c1 *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
#c1 img{-webkit-user-drag:none;pointer-events:none;max-width:none}
#c1 button{font:inherit;color:inherit;cursor:pointer}
#c1 [hidden]{display:none!important}
.c1bg{position:absolute;inset:0;opacity:0;transition:opacity 1.2s ease}.c1bg.on{opacity:1}
.c1bg img{position:absolute;transform-origin:50% 50%;will-change:transform,left}
.c1bg.kb img{animation:c1kb 24s ease-out forwards}@keyframes c1kb{from{transform:scale(1.1)}to{transform:scale(1)}}
#c1tint{position:absolute;inset:0;pointer-events:none;background:linear-gradient(0deg,rgba(0,0,0,.9) 0,rgba(0,0,0,.3) 36%,transparent 58%),radial-gradient(ellipse at 50% 40%,transparent 52%,rgba(0,0,0,.55))}
#c1fade{position:absolute;inset:0;pointer-events:none;background:#000;opacity:0;transition:opacity .9s}
#c1fx,#c1dark{position:absolute;inset:0;pointer-events:none}
#c1hot{position:absolute;inset:0}
.c1glint{position:absolute;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;background:radial-gradient(circle,rgba(255,228,165,.95) 0,rgba(255,200,110,.45) 18%,transparent 62%);animation:c1gl 2.2s ease-in-out infinite;pointer-events:none}
@keyframes c1gl{0%,100%{transform:scale(.55);opacity:.45}50%{transform:scale(1.15);opacity:1}}
.c1note{position:absolute;transform:translate(-50%,-50%) rotate(-4deg);background:#f4e9c8;color:#3a2a1a;font-family:'Bradley Hand','Segoe Print',cursive;font-size:12px;line-height:1.15;padding:5px 7px;box-shadow:0 3px 8px #0008;pointer-events:none;white-space:nowrap}
.c1ring{position:absolute;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;border:2px solid #e8c07d;animation:c1rg 1.5s ease-out infinite;pointer-events:none}
@keyframes c1rg{from{transform:scale(.4);opacity:1}to{transform:scale(1.4);opacity:0}}
.c1tap{position:absolute;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;border:2px solid #fff9;animation:c1tp .55s ease-out forwards;pointer-events:none;z-index:30}
@keyframes c1tp{from{transform:scale(.3);opacity:1}to{transform:scale(1.7);opacity:0}}
#c1top{position:absolute;left:0;right:0;top:0;z-index:20;display:flex;justify-content:space-between;align-items:flex-start;padding:calc(env(safe-area-inset-top) + 14px) 16px 0;pointer-events:none}
#c1year{font-family:Inter,system-ui,sans-serif;font-weight:800;letter-spacing:-.05em;font-size:46px;line-height:1;text-shadow:0 2px 18px #000;opacity:0;transition:opacity .8s}
#c1year small{display:block;font-size:12px;letter-spacing:.22em;font-weight:700;color:#e8c07d;margin-top:6px}
#c1year.on{opacity:1}
#c1icons{display:flex;gap:8px;pointer-events:auto}
.c1ic{width:42px;height:42px;border-radius:50%;border:1px solid #ffffff30;background:#0008;font-family:system-ui;font-size:16px;display:grid;place-items:center}
#c1inv{position:absolute;right:14px;top:calc(env(safe-area-inset-top) + 70px);z-index:21;display:flex;flex-direction:column;gap:8px}
#c1inv span{width:46px;height:46px;border-radius:12px;background:#000a;border:1px solid #e8c07d66;display:grid;place-items:center;font-size:22px;animation:c1up .5s both;touch-action:none}
#c1inv span.drag{border-color:#e8c07d;box-shadow:0 0 18px #e8c07d88;animation:c1pulse 1.2s infinite}
@keyframes c1pulse{50%{transform:scale(1.12)}}
#c1panel{position:absolute;left:0;right:0;bottom:0;z-index:20;padding:0 20px calc(env(safe-area-inset-bottom) + 22px);max-width:760px;margin:0 auto;pointer-events:none}
#c1who{font-family:Inter,system-ui,sans-serif;font-size:12px;font-weight:800;letter-spacing:.2em;color:#e8c07d;text-transform:uppercase;margin-bottom:8px;min-height:14px}
#c1txt{font-size:20px;line-height:1.38;text-shadow:0 2px 12px #000;min-height:54px}
#c1txt i{color:#cfc4b2}
#c1hint{margin-top:12px;font-family:Inter,system-ui,sans-serif;font-size:13px;letter-spacing:.04em;color:#fffd;display:flex;align-items:center;gap:8px;opacity:0;transition:opacity .5s}
#c1hint.on{opacity:1}
#c1hint:before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:#e8c07d;box-shadow:0 0 12px #e8c07d;animation:c1gl 1.6s infinite}
#c1ch{display:grid;gap:10px;margin-top:14px;pointer-events:auto}
.c1c{display:block;width:100%;text-align:left;padding:14px 17px;border-radius:12px;border:1px solid #e8c07d70;background:#14100cdd;font-size:17px;line-height:1.3;animation:c1up .45s ease both}
.c1c b{display:block;font-family:Inter,system-ui,sans-serif;font-size:11px;letter-spacing:.16em;color:#e8c07d;margin-bottom:3px}
.c1c:active{background:#3a2b18}
@keyframes c1up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
#c1flash{position:absolute;inset:0;z-index:60;background:#fff4d6;opacity:0;pointer-events:none}
#c1flash.go{animation:c1fl 1.3s ease-out}@keyframes c1fl{0%{opacity:0}12%{opacity:1}100%{opacity:0}}
#c1shake.go{animation:c1sh .5s}@keyframes c1sh{20%{transform:translate(-6px,3px)}40%{transform:translate(5px,-4px)}60%{transform:translate(-4px,-2px)}80%{transform:translate(3px,4px)}}
#c1toast{position:absolute;left:50%;top:38%;z-index:50;transform:translate(-50%,-50%);font-family:Inter,system-ui,sans-serif;font-weight:800;letter-spacing:.14em;font-size:13px;color:#e8c07d;background:#000c;padding:12px 18px;border-radius:30px;border:1px solid #e8c07d55;opacity:0;transition:opacity .4s;pointer-events:none;text-align:center;white-space:nowrap}
#c1toast.on{opacity:1}
.c1ov{position:absolute;inset:0;z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 45%,#1a140fcc,#000e 75%);animation:c1up .4s both;padding:20px}
.c1ov h3{font-family:Inter,system-ui,sans-serif;font-size:12px;letter-spacing:.22em;color:#e8c07d;margin:0 0 16px;font-weight:800;text-align:center}
.c1ov .sub{font-family:Inter,system-ui,sans-serif;font-size:14px;color:#fffb;margin-top:16px;text-align:center;max-width:340px;line-height:1.4}
.c1prog{width:min(70vw,300px);height:6px;border-radius:3px;background:#ffffff22;margin-top:18px;overflow:hidden}.c1prog i{display:block;height:100%;width:0;background:#e8c07d;transition:width .1s}
.c1album{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;max-width:520px}
.c1ph{width:min(40vw,200px);aspect-ratio:4/3;background:#f1ece2;padding:8px 8px 26px;box-shadow:0 14px 40px #000c;position:relative;transform:rotate(var(--r,-2deg))}
.c1ph div{width:100%;height:100%;background-size:cover;background-position:var(--p,50% 30%);transition:filter 2.5s,opacity 2.5s}
.c1ph span{position:absolute;left:0;right:0;bottom:5px;text-align:center;color:#3b3226;font-family:'Bradley Hand','Segoe Print',cursive;font-size:13px}
.c1ph.fading div{filter:blur(2.2px) grayscale(.9) brightness(1.3);opacity:.55;animation:c1fadeP 3s ease-in-out infinite alternate}@keyframes c1fadeP{to{opacity:.3;filter:blur(3.5px) grayscale(1) brightness(1.5)}}
.c1btn{margin-top:22px;font-family:Inter,system-ui,sans-serif;font-weight:800;letter-spacing:.14em;font-size:14px;padding:15px 28px;border-radius:40px;border:0;background:#e8c07d;color:#1b130a}
.c1btn.ghost{background:transparent;border:1px solid #e8c07d88;color:#f6efe3;font-weight:600;letter-spacing:.04em}
#c1timer{position:absolute;left:50%;top:calc(env(safe-area-inset-top) + 14px);transform:translateX(-50%);z-index:22;font-family:Inter,system-ui,sans-serif;font-weight:900;font-size:30px;letter-spacing:-.02em;color:#fff;background:#a3241cdd;padding:6px 16px;border-radius:30px;box-shadow:0 0 24px #d8443a99}
#c1drop{position:absolute;z-index:19;border-radius:50%;border:2px dashed #e8c07d99;pointer-events:none;animation:c1pulse 1.6s infinite}
.c1ghost{position:absolute;z-index:45;font-size:34px;pointer-events:none;filter:drop-shadow(0 0 12px #e8c07d)}
`;

/* ---------- DOM ---------- */
let root,$=id=>document.getElementById(id);
function build(){
 if(root)return;const st=document.createElement('style');st.textContent=css;document.head.append(st);
 root=document.createElement('div');root.id='c1';root.innerHTML=`<div id="c1shake" style="position:absolute;inset:0"><div class="c1bg" id="c1A"><img alt=""></div><div class="c1bg" id="c1B"><img alt=""></div><canvas id="c1fx"></canvas><div id="c1tint"></div><canvas id="c1dark"></canvas><div id="c1hot"></div><div id="c1fade"></div></div>
 <div id="c1top"><div id="c1year"><span id="c1yN"></span><small id="c1yS"></small></div><div id="c1icons"><button class="c1ic" id="c1snd" aria-label="Sonido">🔊</button></div></div>
 <div id="c1inv"></div><div id="c1panel"><div id="c1who"></div><div id="c1txt"></div><div id="c1hint"></div><div id="c1ch"></div></div><div id="c1toast"></div><div id="c1flash"></div>`;
 document.body.append(root);sizeCanv();addEventListener('resize',()=>{root.querySelectorAll('.c1bg img').forEach(layout);sizeCanv()});
 $('c1snd').onclick=e=>{e.stopPropagation();try{sound=!sound;localStorage.setItem('ecos-v12-sound',sound?'on':'off')}catch(x){}upSnd()};upSnd();
 root.addEventListener('dragstart',e=>e.preventDefault());
}
function upSnd(){$('c1snd').textContent=SND()?'🔊':'🔇';if(mGain)mGain.gain.value=SND()?MV:0;if(vEl)vEl.muted=!SND()}
function sizeCanv(){['c1fx','c1dark'].forEach(id=>{const c=$(id);if(!c)return;c.width=innerWidth*devicePixelRatio;c.height=innerHeight*devicePixelRatio;c.style.width=innerWidth+'px';c.style.height=innerHeight+'px'})}

/* ---------- audio (Web Audio: volume works on iPhone) ---------- */
let AC,master,mGain,mEl,mName='',vEl=null,staticG=null;const MV=.55;
function initAudio(){if(AC){if(AC.state==='suspended')AC.resume();return}try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.connect(AC.destination);mGain=AC.createGain();mGain.gain.value=SND()?MV:0;mGain.connect(master)}catch(e){}}
function music(name,vol=1){if(name===mName)return;mName=name;const old=mEl;if(old){const g=old._g;if(g&&AC)g.gain.setTargetAtTime(0,AC.currentTime,.4);setTimeout(()=>old.pause(),1500)}
 if(!name){mEl=null;return}const a=new Audio(name);a.loop=true;a.crossOrigin='anonymous';mEl=a;
 try{if(AC){const src=AC.createMediaElementSource(a),g=AC.createGain();g.gain.value=0;src.connect(g).connect(mGain);g.gain.setTargetAtTime(vol,AC.currentTime,1.2);a._g=g;a._v=vol}else a.volume=.25}catch(e){a.volume=.25}
 a.play().catch(()=>{})}
function duck(on){if(mGain&&AC)mGain.gain.setTargetAtTime(SND()?(on?MV*.25:MV):0,AC.currentTime,.25)}
function tone(f,d,type='sine',v=.12,when=0,slide){if(!AC||!SND())return;const t=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d+.05)}
function noiseBuf(sec){const len=AC.sampleRate*sec,b=AC.createBuffer(1,len,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<len;i++)c[i]=Math.random()*2-1;return b}
function burst(d,v=.35,freq=900,when=0){if(!AC||!SND())return;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime+when;s.buffer=noiseBuf(d);f.type='lowpass';f.frequency.value=freq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(master);s.start(t)}
function staticOn(v){if(!AC)return;if(!staticG){const s=AC.createBufferSource(),f=AC.createBiquadFilter();s.buffer=noiseBuf(2);s.loop=true;f.type='bandpass';f.frequency.value=2200;f.Q.value=.6;staticG=AC.createGain();staticG.gain.value=0;s.connect(f).connect(staticG).connect(master);s.start()}staticG.gain.setTargetAtTime(SND()?v:0,AC.currentTime,.08)}
const SFX={tick:()=>tone(2300,.03,'square',.04),glint:()=>{tone(1760,.45,'sine',.05);tone(2637,.6,'sine',.035,.08)},find:()=>[660,880,1320].forEach((f,i)=>tone(f,.5,'triangle',.08,i*.09)),wrong:()=>tone(170,.18,'sawtooth',.05),whoosh:()=>{burst(1.6,.5,2400);tone(80,1.4,'sine',.22,0,30)},thunder:()=>{burst(3,.8,260);burst(1.1,.45,900,.05)},ring:()=>{for(let i=0;i<8;i++)tone(i%2?1050:1150,.05,'square',.05,i*.06)},click:()=>tone(900,.04,'square',.05),heart:()=>{tone(60,.18,'sine',.45);tone(55,.2,'sine',.35,.22)},shutter:()=>{burst(.06,.5,6000);burst(.05,.4,4000,.09)},dial:()=>tone(420,.04,'square',.03),reel:()=>burst(.05,.07,3000)};

/* ---------- voice + subtitles ---------- */
let manifest=null;fetch('vo/timeline/manifest.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(m=>{manifest=m&&m.clips?m.clips:{}}).catch(()=>{manifest={}});
const has=id=>!manifest||manifest[id];
function voice(id,who,es,en){return new Promise(res=>{showLine(who,TT(es,en));const est=1600+es.length*55;
 if(!SND()||!ES()||!has(id)){setTimeout(res,est);return}
 if(vEl){vEl.onended=null;vEl.pause()}const a=new Audio('vo/timeline/es/'+id+'.mp3');vEl=a;a.muted=!SND();duck(true);let done=false;const fin=()=>{if(done)return;done=true;duck(false);if(vEl===a)vEl=null;res()};
 a.onended=fin;a.onerror=()=>setTimeout(fin,est*.6);a.play().catch(()=>setTimeout(fin,est*.6))})}
let tok=0;
function showLine(who,text){$('c1who').textContent=who||'';const t=$('c1txt'),k=++tok;t.innerHTML='';$('c1ch').innerHTML='';return new Promise(res=>{let i=0;const step=()=>{if(k!==tok)return res();i+=2;t.innerHTML=text.slice(0,i);if(i<text.length)setTimeout(step,20);else res()};step()})}
const say=(es,en,who='')=>showLine(who,TT(es,en));
function hint(es,en){const h=$('c1hint');if(!es){h.classList.remove('on');return}h.textContent=TT(es,en);h.classList.add('on')}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function next(){hint('Toca para continuar','Tap to continue');return new Promise(res=>{const t0=Date.now();const f=e=>{if(e.target.closest('#c1icons,#c1ch'))return;if(Date.now()-t0<350)return;root.removeEventListener('pointerup',f);hint('');ripple(e);res()};root.addEventListener('pointerup',f)})}
function choose(opts){hint('');return new Promise(res=>{const box=$('c1ch');box.innerHTML='';opts.forEach(([k,lab,sub])=>{const b=document.createElement('button');b.className='c1c';b.innerHTML=(sub?'<b>'+sub+'</b>':'')+lab;b.onclick=e=>{e.stopPropagation();SFX.click();box.innerHTML='';res(k)};box.append(b)})})}
function ripple(e){const d=document.createElement('div');d.className='c1tap';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';root.append(d);setTimeout(()=>d.remove(),600)}
function toast(t,ms=2400){const el=$('c1toast');el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),ms)}
function year(y,es,en){$('c1yN').textContent=y;$('c1yS').textContent=es?TT(es,en):'';$('c1year').classList.add('on')}
const ICON={watch:'⌚',bracelet:'🧶',tape:'📼',note:'📝',vinyl:'💿',photo:'📷'};
function give(id,es,en){if(!P.inv.includes(id))P.inv.push(id);saveP();drawInv();SFX.find();toast('+ '+TT(es,en))}
function drawInv(){const b=$('c1inv');b.innerHTML='';P.inv.forEach(id=>{const s=document.createElement('span');s.dataset.id=id;s.textContent=ICON[id]||'•';b.append(s)})}
function flash(){const f=$('c1flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');SFX.whoosh()}
function shake(){const s=$('c1shake');s.classList.remove('go');void s.offsetWidth;s.classList.add('go')}
function fadeBlack(on){$('c1fade').style.opacity=on?1:0}

/* ---------- scenes: cover layout, pan, drag-to-look ---------- */
let front='A',cur=null,look=false;
function scene(src,fx=.5,fy=.5,kb=true){return new Promise(res=>{const nb=front==='A'?'B':'A',el=$('c1'+nb),im=el.querySelector('img');
 const go=()=>{im._fx=fx;im._fy=fy;layout(im);el.classList.toggle('kb',kb);void el.offsetWidth;el.classList.add('on');$('c1'+front).classList.remove('on');front=nb;cur=im;setTimeout(res,500)};
 if(im.getAttribute('src')===src&&im.complete)go();else{im.onload=go;im.onerror=go;im.src=src}})}
function layout(im){if(!im||!im.naturalWidth)return;const W=innerWidth,H=innerHeight,s=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;const x=Math.min(0,Math.max(W-w,W/2-im._fx*w)),y=Math.min(0,Math.max(H-h,H/2-im._fy*h));Object.assign(im.style,{width:w+'px',height:h+'px',left:x+'px',top:y+'px'});im._s=s;im._x=x;im._y=y;im._w=w}
const scr=(px,py)=>[cur._x+px*cur._s,cur._y+py*cur._s];
function pan(fx,ms=1400){return new Promise(res=>{if(!cur)return res();const a=cur._fx,t0=performance.now();const st=t=>{const p=Math.min(1,(t-t0)/ms),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;cur._fx=a+(fx-a)*e;layout(cur);if(p<1)requestAnimationFrame(st);else res()};requestAnimationFrame(st)})}
// drag to look around (horizontal)
let lx=null,lmoved=0;
function lookOn(on){look=on}
function initLook(){root.addEventListener('pointerdown',e=>{if(!look||e.target.closest('#c1icons,#c1ch,.c1ov,#c1inv'))return;lx=e.clientX;lmoved=0});
 root.addEventListener('pointermove',e=>{if(lx===null||!cur)return;const dx=e.clientX-lx;lx=e.clientX;lmoved+=Math.abs(dx);if(cur._w>innerWidth){cur._fx=Math.min(1,Math.max(0,cur._fx-dx/cur._w));layout(cur)}});
 addEventListener('pointerup',()=>{lx=null})}
// hotspots in image coordinates, with progressive help
function spots(list,{help,helpEn,t1=40000,t2=90000,first}={}){return new Promise(res=>{const hot=$('c1hot');hot.innerHTML='';let tm1,tm2,glints=[];const ok=list.find(s=>s.ok);
 const place=()=>{glints.forEach(([g,s])=>{const [x,y]=scr(s.x,s.y);g.style.left=x+'px';g.style.top=y+'px'});requestAnimationFrame(()=>{if(hot.isConnected&&glints.length)place()})};
 const addGlint=(s,cls)=>{const g=document.createElement('div');g.className=cls;hot.append(g);glints.push([g,s]);place()};
 list.filter(s=>s.sprite).forEach(s=>{const n=document.createElement('div');n.className='c1note';n.innerHTML=s.sprite;hot.append(n);glints.push([n,s])});place();
 if(first)list.filter(s=>s.glint).forEach(s=>addGlint(s,'c1glint'));
 tm1=setTimeout(()=>{if(ok&&!ok.glint)addGlint(ok,'c1glint')},t1);
 tm2=setTimeout(()=>{if(ok)addGlint(ok,'c1ring');if(help)hint(help,helpEn)},t2);
 const up=e=>{if(e.target.closest('#c1icons,#c1ch,.c1ov,#c1inv'))return;if(lmoved>12){lmoved=0;return}ripple(e);
  let best=null,bd=1e9;for(const s of list){const [x,y]=scr(s.x,s.y);const d=Math.hypot(e.clientX-x,e.clientY-y);if(d<(s.r||75)&&d<bd){best=s;bd=d}}
  if(!best){SFX.wrong();return}
  if(best.ok){done();SFX.find();res(best)}else{SFX.click();if(best.say)say(...best.say);if(best.fn)best.fn()}};
 const done=()=>{clearTimeout(tm1);clearTimeout(tm2);root.removeEventListener('pointerup',up);glints=[];hot.innerHTML='';lookOn(false)};
 lookOn(true);root.addEventListener('pointerup',up)})}

/* ---------- particles ---------- */
let rainOn=0,dust=0;const drops=[],motes=[];
function particles(){const c=$('c1fx');if(!c)return;const x=c.getContext('2d'),W=c.width,H=c.height,dp=devicePixelRatio;x.clearRect(0,0,W,H);
 if(rainOn){while(drops.length<180)drops.push({x:Math.random()*W,y:Math.random()*H,v:(13+Math.random()*9)*dp,l:(10+Math.random()*14)*dp});x.strokeStyle='rgba(190,210,255,.25)';x.lineWidth=dp;x.beginPath();for(const d of drops){x.moveTo(d.x,d.y);x.lineTo(d.x-2*dp,d.y+d.l);d.y+=d.v;d.x-=1;if(d.y>H){d.y=-20;d.x=Math.random()*W*1.1}}x.stroke()}
 if(dust){while(motes.length<50)motes.push({x:Math.random()*W,y:Math.random()*H,r:(Math.random()*2+.5)*dp,vx:(Math.random()-.5)*.3,vy:-Math.random()*.25,a:Math.random()*6});for(const m of motes){m.x+=m.vx;m.y+=m.vy;m.a+=.01;if(m.y<0)m.y=H;x.fillStyle=`rgba(255,230,180,${.2+.2*Math.sin(m.a)})`;x.beginPath();x.arc(m.x,m.y,m.r,0,7);x.fill()}}
 if(root&&root.isConnected)requestAnimationFrame(particles)}

/* ---------- overlay helper ---------- */
function ov(html){const o=document.createElement('div');o.className='c1ov';o.innerHTML=html;root.append(o);return o}
function angleOf(e,el){const b=el.getBoundingClientRect();return Math.atan2(e.clientY-(b.top+b.height/2),e.clientX-(b.left+b.width/2))}
function spin(el,need,onStep){return new Promise(res=>{let last=null,acc=0,fin=false;const dn=e=>{last=angleOf(e,el)},mv=e=>{if(last===null||fin)return;const a=angleOf(e,el);let d=a-last;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;last=a;acc+=Math.min(.7,Math.abs(d));const p=Math.min(1,acc*180/Math.PI/need);onStep(p,acc);if(p>=1){fin=true;off();res()}},up=()=>{last=null};
 const off=()=>{root.removeEventListener('pointerdown',dn);root.removeEventListener('pointermove',mv);root.removeEventListener('pointerup',up)};root.addEventListener('pointerdown',dn);root.addEventListener('pointermove',mv);root.addEventListener('pointerup',up)})}

/* ===== PUZZLES ===== */
// 1. Rewind the VHS by turning the reels
async function rewindVHS(){const o=ov(`<h3>${TT('LA CINTA DE ALBA','ALBA’S TAPE')}</h3><svg id="c1vhs" viewBox="0 0 320 190" style="width:min(86vw,380px)"><rect x="4" y="4" width="312" height="182" rx="12" fill="#151515" stroke="#333" stroke-width="3"/><rect x="40" y="26" width="240" height="44" rx="4" fill="#efe6d2"/><text x="160" y="54" text-anchor="middle" font-family="Bradley Hand,Segoe Print,cursive" font-size="17" fill="#3b2b1a">${TT('Para '+PW()+' · no la pierdas','For '+(PW()==='Mamá'?'Mum':'Dad')+' · don’t lose it')}</text><rect x="60" y="92" width="200" height="72" rx="10" fill="#0b0b0b" stroke="#444"/>${[100,220].map(x=>`<g class="reel" style="transform-origin:${x}px 128px"><circle cx="${x}" cy="128" r="30" fill="#3a2a1a"/><circle cx="${x}" cy="128" r="11" fill="#ddd"/>${[0,60,120,180,240,300].map(a=>`<rect x="${x-2}" y="117" width="4" height="10" fill="#555" transform="rotate(${a} ${x} 128)"/>`).join('')}</g>`).join('')}</svg><div class="c1prog"><i></i></div><div class="sub">${TT('Gira el dedo en círculos sobre la cinta para rebobinarla','Turn your finger in circles over the tape to rewind it')}</div>`);
 const reels=o.querySelectorAll('.reel'),bar=o.querySelector('.c1prog i');let lastTick=0;
 await spin(o.querySelector('#c1vhs'),900,(p,acc)=>{reels.forEach((r,i)=>r.style.transform=`rotate(${-acc*57.3*(i?1.4:1)}deg)`);bar.style.width=p*100+'%';if(acc-lastTick>.5){lastTick=acc;SFX.reel()}});
 SFX.click();o.remove()}
// 2. Adjust the VHS tracking until picture and voice are clear
function tracking(){return new Promise(res=>{const target=58+Math.round(Math.random()*20);const o=ov(`<h3>${TT('EL VÍDEO · AJUSTA EL TRACKING','THE VCR · ADJUST TRACKING')}</h3><div style="position:relative;width:min(86vw,400px);aspect-ratio:4/3;border-radius:22px;overflow:hidden;border:10px solid #222;box-shadow:0 0 40px #000"><img src="img/timeline/alba.jpg" style="position:absolute;width:100%;height:100%;object-fit:cover;object-position:78% 30%"><canvas width="160" height="120" style="position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated"></canvas></div><input type="range" min="0" max="100" value="8" style="width:min(80vw,360px);margin-top:22px;accent-color:#e8c07d;height:34px"><div class="sub">${TT('Mueve el control hasta que la imagen y el sonido se vean claros','Slide until the picture and sound are clear')}</div>`);
 const c=o.querySelector('canvas'),x=c.getContext('2d'),inp=o.querySelector('input'),img=o.querySelector('img');let raf,held=0,doneF=false;inp.addEventListener('pointerdown',e=>e.stopPropagation());
 inp.dataset.t=target;const loop=()=>{const d=Math.abs(inp.value-target)/100,noise=Math.min(1,d*2.2);const id=x.createImageData(160,120);for(let i=0;i<id.data.length;i+=4){const v=Math.random()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=noise*255}x.putImageData(id,0,0);
  if(noise>.05){for(let k=0;k<3;k++){x.fillStyle='rgba(255,255,255,.5)';x.fillRect(0,Math.random()*120,160,1+noise*4)}}
  img.style.transform=`translateX(${(Math.random()-.5)*noise*30}px)`;staticOn(noise*.28);
  if(noise<.12){held+=16;if(held>700&&!doneF){doneF=true;staticOn(0);cancelAnimationFrame(raf);SFX.find();setTimeout(()=>{o.remove();res()},400);return}}else held=0;raf=requestAnimationFrame(loop)};loop()})}
// 3. Flashlight in the dark
function flashlight(px,py){return new Promise(res=>{const c=$('c1dark'),x=c.getContext('2d'),dp=devicePixelRatio;let mx=innerWidth*.5,my=innerHeight*.45,found=false,t0=Date.now(),last=0;const hot=$('c1hot');const g=document.createElement('div');g.className='c1glint';hot.append(g);
 const draw=()=>{if(found)return;const [sx,sy]=scr(px,py);g.style.left=sx+'px';g.style.top=sy+'px';x.globalCompositeOperation='source-over';x.clearRect(0,0,c.width,c.height);x.fillStyle='rgba(0,0,0,.95)';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-out';const r=170*dp,gr=x.createRadialGradient(mx*dp,my*dp,r*.35,mx*dp,my*dp,r);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.beginPath();x.arc(mx*dp,my*dp,r,0,7);x.fill();
  g.style.opacity=Math.hypot(mx-sx,my-sy)<150?1:0;
  if(Date.now()-t0>30000&&!hot.querySelector('.c1ring')){const rg=document.createElement('div');rg.className='c1ring';hot.append(rg);rg.style.left=sx+'px';rg.style.top=sy+'px';hint('Algo brilla sobre la mesa, junto al marco…','Something glints on the table, by the frame…')}requestAnimationFrame(draw)};draw();
 const mv=e=>{mx=e.clientX;my=e.clientY;const [sx,sy]=scr(px,py);if(Math.hypot(mx-sx,my-sy)<150&&Date.now()-last>1200){SFX.glint();last=Date.now()}};
 const dn=e=>{mv(e);const [sx,sy]=scr(px,py);if(Math.hypot(e.clientX-sx,e.clientY-sy)<70){found=true;off();SFX.find();let a=1;const fd=()=>{a-=.05;x.globalCompositeOperation='source-over';x.clearRect(0,0,c.width,c.height);if(a>0){x.fillStyle=`rgba(0,0,0,${.95*a})`;x.fillRect(0,0,c.width,c.height);requestAnimationFrame(fd)}};fd();res()}};
 const off=()=>{root.removeEventListener('pointermove',mv);root.removeEventListener('pointerdown',dn);hot.innerHTML=''};root.addEventListener('pointermove',mv);root.addEventListener('pointerdown',dn)})}
// 4. Turn the watch: years roll
async function travel(from,to){const o=ov(`<div id="c1dy" style="font-family:Inter,system-ui,sans-serif;font-weight:900;font-size:60px;letter-spacing:-.05em;text-shadow:0 0 30px #e8c07d88;margin-bottom:14px">${from}</div><div id="c1dw" style="position:relative;width:min(80vw,380px);aspect-ratio:1"><img src="img/mansion/watch.jpg" style="width:100%;height:100%;border-radius:50%"><div id="c1glow" style="position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle,#ffe6a8cc 0,#e8a84a55 45%,transparent 70%);opacity:0;mix-blend-mode:screen"></div></div><div class="sub">${TT('Gira el dedo en círculos sobre el reloj para viajar','Turn your finger in circles over the watch to travel')}</div>`);
 const yEl=o.querySelector('#c1dy'),w=o.querySelector('#c1dw'),gl=o.querySelector('#c1glow');let yr=from;
 await spin(w,Math.max(360,Math.abs(from-to)*14),p=>{const ny=Math.round(from+(to-from)*p);if(ny!==yr){yr=ny;yEl.textContent=yr;SFX.tick();if(navigator.vibrate)navigator.vibrate(4)}gl.style.opacity=p;w.style.transform=`scale(${1+p*.08}) rotate(${p*-6}deg)`});
 flash();await wait(350);o.remove()}
// 5. Rotary phone: drag each digit's hole clockwise to the finger stop
function rotary(code){return new Promise(res=>{const R=130;const STOP=.55;const holes=[1,2,3,4,5,6,7,8,9,0].map((d,i)=>{const a=STOP-(50+i*29)*Math.PI/180;return{d,a,need:(50+i*29)*Math.PI/180}});
 const o=ov(`<h3>${TT('MARCA EL NÚMERO DE CLARA','DIAL CLARA’S NUMBER')}</h3><div id="c1num" style="font-family:'Bradley Hand','Segoe Print',cursive;font-size:30px;letter-spacing:.3em;min-height:40px;color:#fff3d8">· · · ·</div><svg id="c1rot" viewBox="-160 -160 320 320" style="width:min(86vw,360px);touch-action:none"><circle r="155" fill="#7a1f1a"/><circle r="150" fill="#9a2a22"/>${holes.map(h=>`<text x="${Math.cos(h.a)*(R-2)}" y="${Math.sin(h.a)*(R-2)+7}" text-anchor="middle" font-family="Inter,system-ui" font-size="20" font-weight="800" fill="#f3e6d0">${h.d}</text>`).join('')}<g id="c1disc">${holes.map(h=>`<circle cx="${Math.cos(h.a)*R*.78}" cy="${Math.sin(h.a)*R*.78}" r="22" fill="#2a0c0a" stroke="#d8c3a0" stroke-width="2" data-d="${h.d}"/>`).join('')}<circle r="44" fill="#efe6d2"/><text y="6" text-anchor="middle" font-family="Bradley Hand,Segoe Print,cursive" font-size="15" fill="#3b2b1a">1989</text></g><path d="M ${Math.cos(STOP+.12)*152} ${Math.sin(STOP+.12)*152} L ${Math.cos(STOP+.12)*100} ${Math.sin(STOP+.12)*100}" stroke="#d8c3a0" stroke-width="7" stroke-linecap="round"/></svg><div class="sub">${TT('Mete el dedo en el agujero de cada número y arrástralo en el sentido del reloj hasta el tope','Put your finger in each number’s hole and drag it clockwise to the stop')}</div>`);
 const svg=o.querySelector('#c1rot'),disc=o.querySelector('#c1disc'),num=o.querySelector('#c1num');let typed='',drag=null;
 const ang=e=>{const b=svg.getBoundingClientRect();return Math.atan2(e.clientY-(b.top+b.height/2),e.clientX-(b.left+b.width/2))};
 svg.addEventListener('pointerdown',e=>{e.stopPropagation();const t=e.target.closest('circle[data-d]');if(!t)return;const d=+t.dataset.d,h=holes.find(x=>x.d===d);drag={d,h,last:ang(e),rot:0,need:h.need};try{svg.setPointerCapture(e.pointerId)}catch(x){}});
 svg.addEventListener('pointermove',e=>{if(!drag)return;const a=ang(e);let d=a-drag.last;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;drag.last=a;drag.rot=Math.max(0,Math.min(drag.need,drag.rot+d));disc.setAttribute('transform',`rotate(${drag.rot*57.3})`);if(Math.random()<.3)SFX.dial()});
 svg.addEventListener('pointerup',async e=>{if(!drag)return;const ok=drag.rot>=drag.need-.12,d=drag.d,r0=drag.rot;drag=null;
  // spring back with clicks
  const steps=Math.max(4,Math.round(r0*57.3/12));for(let i=steps;i>=0;i--){disc.setAttribute('transform',`rotate(${r0*57.3*i/steps})`);if(ok&&i%2===0)SFX.click();await wait(22)}
  if(!ok)return;typed+=d;num.textContent=(typed+'····').slice(0,4).split('').join(' ');
  if(typed.length===4){if(typed===code){SFX.find();setTimeout(()=>{o.remove();res()},500)}else{SFX.wrong();toast(TT('No da señal… prueba otra vez','No tone… try again'));typed='';setTimeout(()=>num.textContent='· · · ·',700)}}})})}
// 6. Record the tape: hold REC while Clara speaks
function record(){return new Promise(res=>{const o=ov(`<h3>${TT('GRABA A CLARA','RECORD CLARA')}</h3><div style="width:min(86vw,380px);border-radius:18px;background:linear-gradient(#2b2b2b,#141414);padding:18px;box-shadow:0 20px 50px #000">
 <div style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;gap:16px">${[0,1].map(()=>`<div class="r" style="width:60px;height:60px;border-radius:50%;background:radial-gradient(#ddd 0 9px,#3a2a1a 10px 26px,#111 27px)"></div>`).join('')}</div><div style="width:120px;height:56px;background:#0b0b0b;border-radius:6px;position:relative;overflow:hidden"><i id="c1vu" style="position:absolute;left:0;bottom:0;height:100%;width:0;background:linear-gradient(90deg,#3fbf5f,#e8c07d 70%,#d8443a)"></i></div></div>
 <div style="display:flex;gap:10px;margin-top:16px"><button id="c1rec" style="flex:1;padding:22px 0;border-radius:12px;border:0;background:#d8443a;font-family:Inter,system-ui;font-weight:900;letter-spacing:.2em;font-size:15px;touch-action:none">● REC</button></div></div><div class="c1prog"><i></i></div><div class="sub">${TT('Mantén pulsado REC mientras Clara habla. Si lo sueltas, se corta.','Hold REC while Clara speaks. Let go and it cuts.')}</div>`);
 const rec=o.querySelector('#c1rec'),vu=o.querySelector('#c1vu'),bar=o.querySelector('.c1prog i'),reels=o.querySelectorAll('.r');let a=null,raf,rot=0,okDone=false;
 const stop=(cut)=>{cancelAnimationFrame(raf);raf=null;if(a){a.onended=null;a.pause();a=null;duck(false)}rec.style.background='#d8443a';if(cut&&!okDone){SFX.wrong();toast(TT('Se ha cortado… otra vez','It cut off… again'));bar.style.width='0'}};
 const start=e=>{e.preventDefault();e.stopPropagation();try{rec.setPointerCapture(e.pointerId)}catch(x){}if(a||okDone||raf)return;rec.style.background='#ff6a5c';showLine('CLARA',TT('Hola, futuro. Soy Clara, tengo diez años, y esta cinta es la prueba de que existo. No me olvides, ¿vale?','Hello, future. I’m Clara, I’m ten, and this tape is proof that I exist. Don’t forget me, okay?'));
  let mode=(SND()&&ES()&&has('ch1record'))?'audio':'timer',t0=performance.now();const win=()=>{okDone=true;stop(false);SFX.find();setTimeout(()=>{o.remove();res()},400)};
  if(mode==='audio'){a=new Audio('vo/timeline/es/ch1record.mp3');duck(true);a.onended=win;a.play().catch(()=>{a=null;mode='timer';t0=performance.now()})}
  const loop=t=>{rot+=6;reels.forEach(r=>r.style.transform=`rotate(${rot}deg)`);vu.style.width=(35+Math.random()*60)+'%';const p=mode==='audio'&&a&&a.duration?a.currentTime/a.duration:(t-t0)/7000;bar.style.width=Math.min(100,p*100)+'%';if(mode==='timer'&&t-t0>7000){win();return}raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)};
 rec.addEventListener('pointerdown',start);['pointerup','pointercancel'].forEach(ev=>rec.addEventListener(ev,()=>{if(!okDone&&raf)stop(true)}))})}
// 7. Set the mansion clock to 11:55 by dragging the minute hand
function setClock(hintGhost){return new Promise(res=>{let total=11*60+10;const o=ov(`<h3>${TT('EL RELOJ DE LA MANSIÓN','THE MANSION CLOCK')}</h3><div style="font-family:'Bradley Hand','Segoe Print',cursive;font-size:18px;color:#efe1c4;margin-bottom:10px;text-align:center">${TT('«Vuelve a las 11:55» — A.','“Come back at 11:55” — A.')}</div><svg id="c1clk" viewBox="-150 -150 300 300" style="width:min(84vw,360px);touch-action:none"><circle r="146" fill="#6b4a1e"/><circle r="134" fill="#f3e8cf" stroke="#b08a4a" stroke-width="4"/>${['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].map((n,i)=>{const a=(i*30-90)*Math.PI/180;return `<text x="${Math.cos(a)*108}" y="${Math.sin(a)*108+7}" text-anchor="middle" font-family="Georgia" font-size="19" fill="#2c2014">${n}</text>`}).join('')}${hintGhost?`<line x1="0" y1="0" x2="${Math.cos((55*6-90)*Math.PI/180)*112}" y2="${Math.sin((55*6-90)*Math.PI/180)*112}" stroke="#e8c07d" stroke-width="5" stroke-dasharray="6 6" opacity=".7"/>`:''}<line id="c1hh" x1="0" y1="0" x2="0" y2="-62" stroke="#2c2014" stroke-width="8" stroke-linecap="round"/><line id="c1mh" x1="0" y1="0" x2="0" y2="-112" stroke="#2c2014" stroke-width="5" stroke-linecap="round"/><circle r="9" fill="#b08a4a"/></svg><div id="c1clkT" style="font-family:Inter,system-ui,sans-serif;font-weight:900;font-size:34px;margin-top:10px">11:10</div><div class="sub">${TT('Arrastra la aguja larga con el dedo hasta la hora de la nota'+(hintGhost?' (mamá te dejó marcada la posición)':''),'Drag the long hand to the time on the note'+(hintGhost?' (Mum marked the spot for you)':''))}</div>`);
 const svg=o.querySelector('#c1clk'),mh=o.querySelector('#c1mh'),hh=o.querySelector('#c1hh'),tt=o.querySelector('#c1clkT');let drag=false,lastA=null,held=null;
 const draw=()=>{const m=((total%60)+60)%60,h=Math.floor(total/60)%12;mh.setAttribute('transform',`rotate(${m*6})`);hh.setAttribute('transform',`rotate(${h*30+m*.5})`);tt.textContent=(Math.floor(total/60)%24)+':'+String(m).padStart(2,'0')};draw();
 const ang=e=>{const b=svg.getBoundingClientRect();return Math.atan2(e.clientY-(b.top+b.height/2),e.clientX-(b.left+b.width/2))};
 svg.addEventListener('pointerdown',e=>{e.stopPropagation();drag=true;lastA=ang(e);svg.setPointerCapture(e.pointerId)});
 svg.addEventListener('pointermove',e=>{if(!drag)return;const a=ang(e);let d=a-lastA;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;lastA=a;const before=Math.round(total);total+=d*60/(2*Math.PI);total=Math.max(10*60,Math.min(13*60,total));if(Math.round(total)!==before)SFX.tick();draw()});
 svg.addEventListener('pointerup',()=>{drag=false;const t=Math.round(total);if(t===11*60+55||t===11*60+54||t===11*60+56){total=11*60+55;draw();SFX.find();setTimeout(()=>{o.remove();res()},600)}})})}
// 8. Radio tuning with static; hold on the right frequency
function radio(freq){return new Promise(res=>{const o=ov(`<h3>${TT('LA RADIO DE LA ABUELA','GRANDMA’S RADIO')}</h3><div style="width:min(88vw,400px);border-radius:16px;background:linear-gradient(#5a3a1e,#3a2410);padding:18px 18px 22px;box-shadow:0 20px 50px #000"><div style="position:relative;height:64px;border-radius:8px;background:linear-gradient(#f3e3b9,#d9c38f);overflow:hidden"><div style="position:absolute;left:10px;right:10px;top:8px;display:flex;justify-content:space-between;font-family:Inter,system-ui;font-size:11px;font-weight:700;color:#3a2410">${[88,92,96,100,104,108].map(n=>`<span>${n}</span>`).join('')}</div><div style="position:absolute;left:10px;right:10px;bottom:10px;height:14px;background:repeating-linear-gradient(90deg,#3a2410 0 1px,transparent 1px 8px)"></div><i id="c1ndl" style="position:absolute;top:0;bottom:0;width:3px;background:#c0261c;left:10%"></i></div><input type="range" min="880" max="1080" value="900" style="width:100%;margin-top:18px;accent-color:#e8c07d;height:34px"><div id="c1mhz" style="text-align:center;font-family:Inter,system-ui;font-weight:900;font-size:26px;margin-top:8px">90.0 MHz</div></div><div class="sub">${TT('Busca la emisora de la foto: «Nuestra canción»','Find the station on the photo: “Our song”')}</div>`);
 const inp=o.querySelector('input'),ndl=o.querySelector('#c1ndl'),mhz=o.querySelector('#c1mhz');inp.addEventListener('pointerdown',e=>e.stopPropagation());let song=null,sg=null,held=0,done=false,raf;
 try{song=new Audio('mus/bolero.mp3');song.loop=true;if(AC){const s=AC.createMediaElementSource(song);sg=AC.createGain();sg.gain.value=0;s.connect(sg).connect(master)}else song.volume=0;song.play().catch(()=>{})}catch(e){}
 const loop=()=>{const v=inp.value/10,d=Math.abs(v-freq);ndl.style.left=`calc(10px + ${(v-88)/20*100}% - ${(v-88)/20*20}px)`;mhz.textContent=v.toFixed(1)+' MHz';const clear=Math.max(0,1-d/1.6);staticOn((1-clear)*.22+.02);if(sg&&AC)sg.gain.setTargetAtTime(SND()?clear*.5:0,AC.currentTime,.08);
  if(d<.25){held+=16;if(held>1200&&!done){done=true;cancelAnimationFrame(raf);staticOn(0);SFX.find();setTimeout(()=>{o.remove();res(()=>{if(song){if(sg&&AC)sg.gain.setTargetAtTime(0,AC.currentTime,1);setTimeout(()=>song.pause(),2500)}})},500);return}}else held=0;raf=requestAnimationFrame(loop)};loop()})}
// 9. Album: photos fading / restoring
function album(state,title){return new Promise(res=>{const ph=(img,p,cap,fading,r)=>`<div class="c1ph ${fading?'fading':''}" style="--r:${r}deg;--p:${p}"><div style="background-image:url(${img})"></div><span>${cap}</span></div>`;
 const o=ov(`<h3>${title}</h3><div class="c1album">${ph('img/timeline/alba.jpg','80% 25%','Alba · 2025',state.alba,-3)}${ph('img/timeline/clara.jpg','62% 30%','Clara · 1989',state.clara,2)}</div><div class="sub">${state.text}</div><button class="c1btn">${TT('Seguir','Continue')}</button>`);
 SFX.shutter();o.querySelector('button').onclick=e=>{e.stopPropagation();SFX.click();o.remove();res()}})}
// 10. Final: countdown, drag items onto Clara or hold her hand
function finale(){return new Promise(res=>{let left=45,doneF=false;const tmr=document.createElement('div');tmr.id='c1timer';tmr.textContent='0:45';root.append(tmr);
 const zone=document.createElement('div');zone.id='c1drop';root.append(zone);const [cx,cy]=scr(1053,400);const R=Math.min(150,innerWidth*.32);Object.assign(zone.style,{left:(cx-R)+'px',top:(cy-R)+'px',width:R*2+'px',height:R*2+'px'});
 const inv=$('c1inv');inv.querySelectorAll('span').forEach(s=>{if(['tape','watch','bracelet'].includes(s.dataset.id))s.classList.add('drag')});
 hint('Arrastra un objeto hasta Clara · o mantén el dedo sobre ella para cogerle la mano','Drag an item onto Clara · or hold your finger on her to take her hand');
 const iv=setInterval(()=>{if(doneF)return;left--;tmr.textContent='0:'+String(Math.max(0,left)).padStart(2,'0');SFX.tick();if(left<=10)SFX.heart();if(left<=0)end('leave')},1000);
 const end=k=>{if(doneF)return;doneF=true;clearInterval(iv);tmr.remove();zone.remove();inv.querySelectorAll('span').forEach(s=>s.classList.remove('drag'));hint('');off();res(k)};
 let g=null,dragId=null,holdT=null,holdStart=0;
 const dn=e=>{const sp=e.target.closest('#c1inv span.drag');if(sp){e.stopPropagation();dragId=sp.dataset.id;g=document.createElement('div');g.className='c1ghost';g.textContent=sp.textContent;root.append(g);mv(e);return}
  const b=zone.getBoundingClientRect();if(Math.hypot(e.clientX-(b.left+R),e.clientY-(b.top+R))<R){holdStart=Date.now();showLine('',TT('Le coges la mano…','You take her hand…'));holdT=setTimeout(()=>end('hold'),2200)}};
 const mv=e=>{if(g){g.style.left=(e.clientX-17)+'px';g.style.top=(e.clientY-40)+'px'}};
 const up=e=>{clearTimeout(holdT);if(holdStart&&Date.now()-holdStart<2200&&!doneF){showLine('CLARA',TT('¿Qué haces? ¡Que se va el autobús!','What are you doing? The bus is leaving!'))}holdStart=0;
  if(g){const b=zone.getBoundingClientRect();const inZone=Math.hypot(e.clientX-(b.left+R),e.clientY-(b.top+R))<R+20;g.remove();g=null;const id=dragId;dragId=null;if(inZone){if(id==='tape')end('tape');else if(id==='watch')end('watch');else{SFX.click();showLine('CLARA',TT('La pulsera es tuya, tonto. Era para que no me olvidaras.','The bracelet is yours, silly. It’s so you won’t forget me.'))}}}};
 const off=()=>{root.removeEventListener('pointerdown',dn,true);root.removeEventListener('pointermove',mv);root.removeEventListener('pointerup',up)};
 root.addEventListener('pointerdown',dn,true);root.addEventListener('pointermove',mv);root.addEventListener('pointerup',up)})}

/* ===== STORY ===== */
async function act0(){ // 2025
 music('mus/q/2025.mp3');rainOn=1;await scene('img/timeline/alba.jpg',.78,.4);year(2025,'23:54 · TU CASA','11:54 PM · HOME');
 await voice('v17opening',(TT('ALBA','ALBA')),'Mírame. La foto está cambiando otra vez. Si mañana ya no estoy, por favor, acuérdate de mí.','Look at me. The photo is changing again. If I’m not here tomorrow, please, remember me.');
 await next();
 // Alba fades
 const im=cur;im.style.transition='filter 3s,opacity 3s';im.style.filter='blur(6px) grayscale(1) brightness(1.4)';SFX.heart();shake();await wait(1600);
 await scene('img/timeline/empty2025.webp',.8,.45);im.style.filter='';
 await say('Y ya no está. Su taza sigue caliente. En el álbum, la foto de Alba se está quedando en blanco.','And she’s gone. Her cup is still warm. In the album, Alba’s photo is turning white.');await next();
 await album({alba:true,clara:true,text:TT('Las personas que el tiempo está olvidando se borran de tus fotos. Mientras quede un rastro, aún puedes traerlas de vuelta.','The people time is forgetting fade from your photos. While a trace remains, you can still bring them back.')},TT('EL ÁLBUM QUE OLVIDA','THE ALBUM THAT FORGETS'));
 await say('Sobre la mesa ha quedado la cinta de vídeo que Alba tenía en las manos.','On the table lies the videotape Alba was holding.');await next();
 hint('Rebobina la cinta','Rewind the tape');await rewindVHS();hint('');
 hint('Ajusta el vídeo','Tune the VCR');await tracking();hint('');
 await voice('ch1tape','ALBA · '+TT('LA CINTA','THE TAPE'),'Si estás viendo esto, es que ya ha empezado. Mañana ya no estaré en ninguna foto. Vuelve al verano de 1989, a las ocho y doce. La abuela te estará haciendo el desayuno. Y escucha: no dejes que Clara se lleve el reloj.','If you’re watching this, it has already started. Tomorrow I won’t be in any photo. Go back to the summer of 1989, at 8:12. Grandma will be making you breakfast. And listen: don’t let Clara take the watch.');
 await next();
 SFX.thunder();shake();await say('Un trueno. Se va la luz.','Thunder. The power goes out.');await wait(600);
 hint('Mueve el dedo por la pantalla para alumbrar con la linterna del móvil','Move your finger to shine your phone’s flashlight');
 await flashlight(1180,480);hint('');give('watch','El reloj del abuelo','Grandfather’s watch');
 await say('El reloj de bolsillo del abuelo. Late como un corazón. Las agujas empiezan a girar hacia atrás.','Grandfather’s pocket watch. It beats like a heart. The hands begin to turn backwards.');await next();
 P.act=1;saveP()}
async function act1(){ // 1989 kitchen
 await travel(2025,1989);rainOn=0;dust=1;music('mus/q/1985.mp3');try{check('child')}catch(e){}
 await scene('img/timeline/morning.jpg',.74,.4);year(1989,'23 JULIO · 08:12','23 JULY · 08:12');
 await say('Huele a café y a tostadas. Tienes diez años. Y tu madre es joven… y está aquí.','Coffee and toast. You are ten. And your mother is young… and here.');await next();
 await voice('v20mum','MAMÁ','¿Qué te pasa hoy? Ven aquí. No llores. Siéntate conmigo un ratito, que todavía tenemos toda la mañana.','What’s wrong today? Come here. Don’t cry. Sit with me a little, we still have the whole morning.');
 const r=await choose([['promise',TT('«Te prometo que siempre volveré a casa»','“I promise I’ll always come home”'),TT('PROMETER','PROMISE')],['question',TT('Enseñarle el reloj del abuelo','Show her grandfather’s watch'),TT('PREGUNTAR','ASK')],['quiet',TT('Abrazarla sin decir nada','Hug her without a word'),TT('SENTIR','FEEL')]]);
 P.f.mumResponse=r;saveP();
 if(r==='promise')await voice('v20promise','MAMÁ','No sé qué te preocupa, cariño. Pero cuando seas mayor, acuérdate de volver a casa. La puerta siempre estará abierta.','I don’t know what’s worrying you, love. But when you grow up, remember to come home. The door will always be open.');
 else if(r==='question')await say('Mamá gira el reloj entre los dedos. <i>«Tu abuelo decía que obedece a las doce menos cinco. Ni un minuto más.»</i> Te lo devuelve con una sonrisa rara.','Mum turns the watch in her fingers. <i>“Your grandfather said it obeys five to twelve. Not a minute more.”</i> She hands it back with a strange smile.','MAMÁ');
 else await say('Te abraza fuerte. Huele a colonia de limón. Hay recuerdos que no hace falta guardar en ninguna foto.','She holds you tight. She smells of lemon cologne. Some memories need no photo.');
 await next();
 // the phone
 SFX.ring();shake();await pan(.18,1500);let ringI=setInterval(()=>{SFX.ring();shake()},1800);
 await say('Suena el teléfono de la pared.','The wall phone rings.');hint('Toca el teléfono para contestar','Tap the phone to answer');
 await spots([{x:305,y:230,r:90,ok:true,glint:true}],{first:true});clearInterval(ringI);hint('');
 await voice('ch1call','ALBA · '+TT('AL TELÉFONO','ON THE PHONE'),'¿Me oyes? Soy Alba. Aquí todavía no he nacido. Llama a Clara. Su número está apuntado al lado del teléfono. Corre, que se va a las doce.','Can you hear me? It’s Alba. Here I haven’t been born yet. Call Clara. Her number is written next to the phone. Hurry, she leaves at twelve.');
 await say('Se corta. Al lado del teléfono, la pared está llena de números escritos a lápiz.','The line goes dead. Next to the phone, the wall is covered in pencilled numbers.');
 hint('Busca el número de Clara junto al teléfono','Find Clara’s number by the phone');
 await spots([{x:335,y:395,r:70,ok:true,sprite:'Clara ♥ ····<br>Tito P. 2318'},{x:150,y:110,r:80,say:['Un cuadro de la playa. Ese verano fuisteis a Peñíscola.','A beach painting. That summer you went to Peñíscola.']},],{help:'El número está apuntado justo debajo del teléfono',helpEn:'The number is written just below the phone'});
 await say('Con tu letra de niño: <i>«CLARA ♥ 4 5 1 2»</i>.','In your childhood handwriting: <i>“CLARA ♥ 4 5 1 2”</i>.');await wait(900);
 await rotary('4512');
 await voice('ch1clara','CLARA','¿Diga? ¡Ah, eres tú! Baja al barrio, corre, que tengo una cosa para ti y me voy enseguida.','Hello? Oh, it’s you! Come down to the street, quick, I’ve got something for you and I’m leaving soon.');
 await next();P.act=2;saveP()}
async function act2(){ // street + record
 await scene('img/timeline/clara.jpg',.63,.32);year(1989,'EL BARRIO · 10:40','THE STREET · 10:40');
 await voice('street','CLARA','¡Por fin! Mira, te he hecho una pulsera. Si algún día te olvidas de mí, nadie sabrá que existí. ¿Me acompañas al autobús?','Finally! Look, I made you a bracelet. If you ever forget me, no one will know I existed. Will you walk me to the bus?');
 give('bracelet','La pulsera de Clara','Clara’s bracelet');P.f.metClara=1;saveP();await next();
 await say('Clara saca de la mochila un radiocasete con una cinta virgen. <i>«Para que el futuro sepa que estuve aquí.»</i>','Clara pulls a tape recorder from her backpack. <i>“So the future knows I was here.”</i>','CLARA');await next();
 await record();give('tape','La cinta de Clara','Clara’s tape');P.f.tape=1;saveP();
 await say('Clara se ríe. <i>«Me voy a las doce con el reloj de mi abuelo. Dice que me llevará lejos.»</i> El reloj de tu bolsillo late más fuerte.','Clara laughs. <i>“I’m leaving at twelve with my grandfather’s watch. He says it will take me far.”</i> The watch in your pocket beats harder.','CLARA');await next();
 P.act=3;saveP()}
async function act3(){ // mansion → 1975 grandma radio → disco
 rainOn=0;await scene('img/mansion/exterior.jpg',.55,.5);year(1989,'LA MANSIÓN · 11:10','THE MANSION · 11:10');
 await say('La vieja mansión de la familia. En la puerta, una nota clavada con una chincheta oxidada.','The old family mansion. On the door, a note pinned with a rusty tack.');await next();
 await setClock(P.f.mumResponse==='question');P.f.clockSet=1;saveP();flash();
 await travel(1989,1975);music('mus/q/1975.mp3');
 await scene('img/s1975.jpg',.76,.5);year(1975,'CASA DE LA ABUELA','GRANDMA’S HOUSE');
 await voice('past','LA ABUELA','Ya sabía que vendrías. El reloj de tu abuelo no arregla el pasado, cariño. Lo divide. Cuando Clara lo lleve, el mundo entero olvidará que existió.','I knew you would come. Your grandfather’s watch doesn’t fix the past, love. It splits it. When Clara carries it, the whole world will forget she existed.');await next();
 await say('La abuela te da una foto en blanco y negro. Detrás, con su letra: <i>«Nuestra canción · 95.5»</i>. Mira hacia la radio.','Grandma hands you a black-and-white photo. On the back, in her hand: <i>“Our song · 95.5”</i>. She glances at the radio.','LA ABUELA');
 hint('Toca la radio','Tap the radio');
 await spots([{x:1395,y:370,r:85,ok:true},{x:1135,y:605,r:80,say:['El teléfono rojo. Mudo, por ahora.','The red phone. Silent, for now.']},{x:1270,y:560,r:60,say:['Caramelos de los que nadie se come.','Sweets nobody ever eats.']}],{help:'La radio está a la derecha, sobre el mueble',helpEn:'The radio is on the right, on the cabinet'});
 music('');const stopSong=await radio(95.5);
 await voice('ch1radio','LA ABUELA · '+TT('GRABACIÓN','RECORDING'),'Si estás oyendo esto, cariño, ya sabes lo que hace el reloj. Quien lo lleva, desaparece de todas las fotos. Pero una voz grabada puede sostener dos futuros. Dale a Clara su cinta. Y quédate tú el reloj.','If you’re hearing this, love, you know what the watch does. Whoever carries it vanishes from every photo. But a recorded voice can hold two futures. Give Clara her tape. And keep the watch yourself.');
 stopSong&&stopSong();P.f.secret=1;saveP();await next();
 await say('Desde la calle llega música de discoteca. La abuela sonríe: <i>«Tu madre está ahí. Todavía no te conoce.»</i>','Disco music drifts in from the street. Grandma smiles: <i>“Your mother is there. She doesn’t know you yet.”</i>','LA ABUELA');await next();
 music('mus/disco70-v21.mp3',.45);await scene('img/timeline/disco1975-v21.webp',.45,.5);year(1975,'SÁBADO NOCHE','SATURDAY NIGHT');dust=0;
 await say('Bajo la bola de espejos, tu madre baila. Tiene veinte años. Solo puedes llevarte un recuerdo de esta noche.','Under the mirror ball, your mother dances. She is twenty. You can only take one memory from tonight.');
 hint('Arrastra para mirar · toca el vinilo del DJ o a mamá bailando','Drag to look around · tap the DJ’s record or Mum dancing');
 const pick=await spots([{x:1230,y:540,r:90,ok:true,id:'vinyl',glint:true},{x:600,y:470,r:110,ok:true,id:'photo',glint:true}],{first:true});
 // spots resolves the first ok tapped
 P.f.disco70Choice=pick.id;saveP();
 if(pick.id==='vinyl'){give('vinyl','Vinilo de 1975','1975 record');await say('El DJ te guiña un ojo y te da el disco. <i>«Guárdalo. Algún día sonará otra vez.»</i>','The DJ winks and hands you the record. <i>“Keep it. One day it’ll play again.”</i>')}
 else{SFX.shutter();give('photo','Foto de mamá, 1975','Photo of Mum, 1975');await say('Un fogonazo. Tu madre se gira y se ríe a cámara, sin saber que la foto es para su hijo del futuro.','A flash. Your mother turns and laughs at the camera, not knowing the photo is for her child from the future.')}
 await next();P.act=4;saveP()}
async function act4(){ // the bus
 await travel(1975,1989);music('mus/q/1985.mp3');
 await scene('img/timeline/clara.jpg',.12,.3,false);year(1989,'LA PARADA · 11:58','THE BUS STOP · 11:58');
 await say('El autobús de las doce ya está en la plaza, con el motor encendido.','The twelve o’clock bus is already in the square, engine running.');await wait(1800);await pan(.63,2200);
 await voice('crossroads','CLARA','Me da miedo. Si me marcho, ¿qué será de ti? Y si me quedo… ¿qué pasa con las personas que aún no conoces? Dime qué hacemos.','I’m scared. If I leave, what happens to you? And if I stay… what about the people you haven’t met yet? Tell me what we do.');
 const k=await finale();
 let saved,stable,txt;
 if(k==='tape'){saved=true;stable=true;txt=TT('Clara guarda la cinta en su mochila. <i>«Así existiré en los dos futuros.»</i> Tú te quedas el reloj. El autobús arranca… y en tu bolsillo, el reloj late tranquilo.','Clara puts the tape in her backpack. <i>“So I’ll exist in both futures.”</i> You keep the watch. The bus pulls away… and in your pocket, the watch beats calmly.')}
 else if(k==='hold'){saved=true;stable=false;txt=TT('No le sueltas la mano. El autobús se va sin ella. Clara se queda… pero el reloj empieza a vibrar, inestable.','You don’t let go of her hand. The bus leaves without her. Clara stays… but the watch starts to shake, unstable.')}
 else if(k==='watch'){saved=false;stable=true;txt=TT('Le das el reloj. Clara sube al autobús y te dice adiós desde la ventana. Mañana nadie dirá su nombre.','You give her the watch. Clara gets on the bus and waves from the window. Tomorrow no one will say her name.')}
 else{saved=false;stable=true;txt=TT('Te quedas quieto. El motor arranca y Clara se va con el reloj de su abuelo. La pulsera queda en tu muñeca.','You freeze. The engine starts and Clara leaves with her grandfather’s watch. The bracelet stays on your wrist.')}
 SFX.heart();await say(txt,txt);await next();
 await album({alba:!(saved&&stable),clara:!saved,text:saved&&stable?TT('Las dos fotos recuperan el color. Alba sonríe otra vez desde el álbum. Pero la historia de tu vida no ha terminado…','Both photos regain their colour. Alba smiles again from the album. But your life’s story isn’t over…'):saved?TT('Clara vuelve a la foto, pero la de Alba sigue borrosa. Todavía puedes cambiar lo que viene.','Clara returns to the photo, but Alba’s is still blurred. You can still change what comes next.'):TT('La foto de Clara se queda en blanco. Solo tú la recuerdas. Lo que hagas a partir de ahora decidirá si Alba existe.','Clara’s photo turns white. Only you remember her. What you do from now on will decide whether Alba exists.')},TT('CAPÍTULO 1 · COMPLETADO','CHAPTER 1 · COMPLETE'));
 P.result={saved,stable};P.act=5;saveP();return{saved,stable}}

/* ===== handoff to the main game ===== */
function handoff(res){
 try{
  const f=s.flags;f.openingSeen=true;f.openingAnchor='photo';f.streetIntro=true;f.mum=true;if(P.f.mumResponse)f.mumResponse=P.f.mumResponse;if(P.f.metClara)f.metClara=true;if(P.f.tape)f.tape=true;if(P.f.clockSet)f.clockSet=true;if(P.f.secret)f.secret=true;if(P.f.disco70Choice)f.disco70Choice=P.f.disco70Choice;
  ['anchor','mother','clara','tape','secret','disco70'].forEach(m=>{if(!s.memories.includes(m))s.memories.push(m)});
  try{addHistory('Viajaste de 2025 a 1989 siguiendo la cinta de Alba.','You travelled from 2025 to 1989 following Alba’s tape.')}catch(e){}
  if(!s.checkpoints.child)try{check('child')}catch(e){}
  s.phase='child';s.place='bus';s.pending=null;s.turns=0;s.max=4;s.used=['meet','tape','mansion','mum'];save();
 }catch(e){console.warn('ECOS ch1 handoff',e)}
 music('');staticOn(0);rainOn=0;dust=0;
 root.style.transition='opacity .9s';root.style.opacity=0;setTimeout(()=>{root.remove();root=null},950);
 try{menu=false;render();resolveClara(res.saved,res.stable)}catch(e){console.warn(e)}
 try{localStorage.removeItem(KEY)}catch(e){}
}

/* ===== start ===== */
async function start(){build();initAudio();initLook();drawInv();requestAnimationFrame(particles);try{stopAudio()}catch(e){}
 root.style.opacity=1;
 try{
  if(P.act<=0){P={act:0,inv:[],f:{}};saveP();drawInv();await act0()}
  if(P.act<=1)await act1();
  if(P.act<=2)await act2();
  if(P.act<=3)await act3();
  let r=P.result;if(P.act<=4)r=await act4();
  handoff(r||{saved:false,stable:true});
 }catch(e){console.error('ECOS ch1',e)}}
/* automated tests of the main game (Playwright) keep the old flow unless ?ch1 is in the URL */
if(navigator.webdriver&&!/ch1/.test(location.search))return;
window.ECOS_CH1={start,reset(){P={act:0,inv:[],f:{}};saveP()},get progress(){return P}};
})();
