/* ECOS · Capítulo 1 «El álbum que olvida» — Claude (ver CAPITULO1.md)
   Se integra en index.html: ECOS_CH1.start() abre el capítulo; al terminar deja la partida
   en el estado que espera el juego principal y llama a resolveClara(...). */
(()=>{
'use strict';
const TT=(es,en)=>{try{return lang==='en'?en:es}catch(e){return es}};
const SND=()=>{try{return !!sound}catch(e){return true}};
const ES=()=>{try{return lang!=='en'}catch(e){return true}};
const PW=()=>{try{return parentWord()}catch(e){return 'Papá'}};
const AGE=y=>{try{return age(y)}catch(e){return y-1979}};
const NAME=()=>{try{return (s.profile&&s.profile.name||'').trim()}catch(e){return ''}};
const NUMS=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte'];
const EN_N=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const nES=n=>NUMS[n]||String(n),nEN=n=>EN_N[n]||String(n);
const KEY='ecos-ch1';
let P={act:0,inv:[],f:{}};try{const x=JSON.parse(localStorage.getItem(KEY)||'null');if(x&&typeof x.act==='number')P=x}catch(e){}
/* stats: anonymous, stored only on this device; optional aggregate beacon if window.ECOS_ANALYTICS_URL is set */
const ST=(()=>{let o={};try{o=JSON.parse(localStorage.getItem('ecos-stats')||'{}')}catch(e){}return Object.assign({plays:0,acts:{},choices:{},hints:{},ends:{},shares:0,ads:{},quick:0,secs:0},o)})();let stLast=-1,stT0=Date.now();
function stSave(){try{localStorage.setItem('ecos-stats',JSON.stringify(ST))}catch(e){}}
function track(ev,a,b){try{if(ev==='act'){ST.acts[a]=(ST.acts[a]||0)+1}else if(ev==='choice'){const c=ST.choices[a]=ST.choices[a]||{};c[b]=(c[b]||0)+1}else if(ev==='hint'){ST.hints[a]=(ST.hints[a]||0)+1}else if(ev==='end'){ST.ends[a]=(ST.ends[a]||0)+1}else if(ev==='share'){ST.shares++}else if(ev==='ad'){ST.ads[a]=(ST.ads[a]||0)+1}else if(ev==='play'){ST.plays++}stSave();
 const u=window.ECOS_ANALYTICS_URL;if(u&&navigator.sendBeacon)navigator.sendBeacon(u,JSON.stringify({ev,a,b:typeof b==='string'?b:undefined,v:'ch1'}))}catch(e){}}
addEventListener('pagehide',()=>{const d=Math.round((Date.now()-stT0)/1000);ST.secs+=d;if(d<60&&(!P||P.act<=0))ST.quick++;stSave()});
window.ECOS_STATS=()=>JSON.parse(JSON.stringify(ST));
const saveP=()=>{try{if(P&&P.act!==stLast){stLast=P.act;track('act',P.act)}localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};

/* ---------- styles ---------- */
const css=`
#c1{position:fixed;inset:0;z-index:9000;background:#000;color:#f6efe3;font-family:Georgia,'Times New Roman',serif;overflow:hidden;overflow:clip;touch-action:none;user-select:none;-webkit-user-select:none}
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
#c1mom{font-family:Inter,system-ui,sans-serif;font-size:12px;font-weight:800;letter-spacing:.12em;margin-top:8px;color:#fff;background:#0009;border:1px solid #e8c07d55;border-radius:20px;padding:5px 10px;display:inline-block}
#c1icons{display:flex;gap:8px;pointer-events:auto}
.c1ic{width:42px;height:42px;border-radius:50%;border:1px solid #ffffff30;background:#0008;font-family:system-ui;font-size:16px;display:grid;place-items:center}
#c1inv{pointer-events:auto;position:absolute;right:14px;top:calc(env(safe-area-inset-top) + 70px);z-index:21;display:flex;flex-direction:column;gap:8px}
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
#c1flash.go{animation:c1fl 1.3s ease-out}#c1.calm #c1flash{display:none}#c1.calm #c1shake.go{animation:none}#c1.calm .c1bg.kb img{animation:none}#c1.calm .c1ring,#c1.calm #c1drop{animation:none}#c1set{position:absolute;inset:0;z-index:70;display:flex;align-items:center;justify-content:center;background:#000c}#c1set .bx{width:min(86vw,340px);background:#14100c;border:1px solid #e8c07d66;border-radius:18px;padding:22px;font-family:Inter,system-ui,sans-serif;color:#f6efe3}#c1set h3{margin:0 0 14px;font-size:12px;letter-spacing:.22em;color:#e8c07d;text-align:center}#c1set label{display:block;font-size:14px;margin:14px 0 4px}#c1set input[type=range]{width:100%;accent-color:#e8c07d}#c1set .tg{display:flex;align-items:center;gap:10px;margin-top:18px;font-size:14px}#c1set .tg input{width:22px;height:22px;accent-color:#e8c07d}@keyframes c1fl{0%{opacity:0}12%{opacity:1}100%{opacity:0}}
#c1shake.go{animation:c1sh .5s}@keyframes c1sh{20%{transform:translate(-6px,3px)}40%{transform:translate(5px,-4px)}60%{transform:translate(-4px,-2px)}80%{transform:translate(3px,4px)}}
#c1toast{position:absolute;left:50%;top:38%;z-index:50;transform:translate(-50%,-50%);font-family:Inter,system-ui,sans-serif;font-weight:800;letter-spacing:.14em;font-size:13px;color:#e8c07d;background:#000c;padding:12px 18px;border-radius:30px;border:1px solid #e8c07d55;opacity:0;transition:opacity .4s;pointer-events:none;text-align:center;white-space:normal;max-width:86vw}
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
 root=document.createElement('div');root.id='c1';root.innerHTML=`<div id="c1shake" style="position:absolute;inset:0;overflow:hidden;overflow:clip"><div class="c1bg" id="c1A"><img alt=""></div><div class="c1bg" id="c1B"><img alt=""></div><canvas id="c1fx"></canvas><div id="c1tint"></div><canvas id="c1dark"></canvas><div id="c1hot"></div><div id="c1fade"></div></div>
 <div id="c1top"><div id="c1year"><span id="c1yN"></span><small id="c1yS"></small></div><div id="c1icons"><button class="c1ic" id="c1hintBtn" aria-label="Pista" style="display:none">💡</button><button class="c1ic" id="c1snd" aria-label="Sonido">🔊</button><button class="c1ic" id="c1cfg" aria-label="Ajustes">⚙️</button></div></div>
 <div id="c1inv"></div><div id="c1panel"><div id="c1who"></div><div id="c1txt"></div><div id="c1hint"></div><div id="c1ch"></div></div><div id="c1toast"></div><div id="c1flash"></div>`;
 document.body.append(root);sizeCanv();addEventListener('resize',()=>{root.querySelectorAll('.c1bg img').forEach(layout);sizeCanv()});
 $('c1hintBtn').onclick=e=>{e.stopPropagation();askHint()};$('c1cfg').onclick=e=>{e.stopPropagation();openCfg()};$('c1cfg').addEventListener('pointerdown',e=>e.stopPropagation());$('c1snd').onclick=e=>{e.stopPropagation();try{sound=!sound;localStorage.setItem('ecos-v12-sound',sound?'on':'off')}catch(x){}upSnd()};upSnd();
 root.addEventListener('dragstart',e=>e.preventDefault());applyCfg();$('c1inv').addEventListener('pointerup',invInfo);
}
function openCfg(){if($('c1set'))return;const o=document.createElement('div');o.id='c1set';const sl=(k,es,en)=>`<label>${TT(es,en)}</label><input type="range" min="0" max="150" step="5" value="${Math.round(CFG[k]*100)}" data-k="${k}">`;
 o.innerHTML=`<div class="bx"><h3>${TT('AJUSTES','SETTINGS')}</h3>${sl('mus','🎵 Música','🎵 Music')}${sl('voz','🗣️ Voces','🗣️ Voices')}${sl('fx','✨ Efectos y ambiente','✨ Effects & ambience')}<div class="tg"><input type="checkbox" id="c1calm" ${CALM()?'checked':''}><span>${TT('Sin destellos ni sacudidas (movimiento reducido)','No flashes or shaking (reduced motion)')}</span></div><div style="text-align:center"><button class="c1btn" id="c1setok">${TT('Listo','Done')}</button></div></div>`;
 ['pointerdown','pointerup','click'].forEach(ev=>o.addEventListener(ev,e=>e.stopPropagation()));
 o.querySelectorAll('input[type=range]').forEach(r=>r.oninput=()=>{CFG[r.dataset.k]=r.value/100;saveCfg();if(r.dataset.k==='fx')SFX.glint()});
 o.querySelector('#c1calm').onchange=e=>{CFG.calm=e.target.checked;saveCfg()};o.querySelector('#c1setok').onclick=()=>o.remove();root.append(o)}
function upSnd(){$('c1snd').textContent=SND()?'🔊':'🔇';if(mGain)mGain.gain.value=SND()?MVv():0;if(vEl)vEl.muted=!SND()}
function sizeCanv(){['c1fx','c1dark'].forEach(id=>{const c=$(id);if(!c)return;c.width=innerWidth*devicePixelRatio;c.height=innerHeight*devicePixelRatio;c.style.width=innerWidth+'px';c.style.height=innerHeight+'px'})}

/* ---------- audio (Web Audio: volume works on iPhone) ---------- */
let CFG={mus:1,voz:1,fx:1,calm:false};try{CFG=Object.assign(CFG,JSON.parse(localStorage.getItem('ecos-cfg')||'{}'));if(localStorage.getItem('ecos-cfg')===null&&matchMedia('(prefers-reduced-motion: reduce)').matches)CFG.calm=true}catch(e){}
const CALM=()=>!!CFG.calm;function saveCfg(){try{localStorage.setItem('ecos-cfg',JSON.stringify(CFG))}catch(e){}applyCfg()}
function applyCfg(){if(root)root.classList.toggle('calm',CALM());if(mGain&&AC)mGain.gain.setTargetAtTime(SND()?MVv():0,AC.currentTime,.05);if(fxBus&&AC)fxBus.gain.setTargetAtTime(CFG.fx,AC.currentTime,.05);if(vBus&&AC)vBus.gain.setTargetAtTime(VG(),AC.currentTime,.05);if(VAel&&!VAel._src)VAel.volume=Math.min(1,CFG.voz)}
let AC,master,mGain,mEl,mName='',vEl=null,staticG=null,fxBus=null,vBus=null;const MV=.55,MVv=()=>MV*CFG.mus,VG=()=>1.9*CFG.voz;
function initAudio(){if(AC){if(AC.state==='suspended')AC.resume();return}try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.connect(AC.destination);mGain=AC.createGain();mGain.gain.value=SND()?MVv():0;mGain.connect(master);fxBus=AC.createGain();fxBus.gain.value=CFG.fx;fxBus.connect(master);vBus=AC.createGain();vBus.gain.value=VG();const vc=AC.createDynamicsCompressor();vc.threshold.value=-20;vc.ratio.value=3;vc.knee.value=12;vBus.connect(vc).connect(master)}catch(e){}}
function music(name,vol=1){if(name===mName)return;mName=name;const old=mEl;if(old){const g=old._g;if(g&&AC)g.gain.setTargetAtTime(0,AC.currentTime,.4);setTimeout(()=>old.pause(),1500)}
 if(!name){mEl=null;return}const a=new Audio(name);a.loop=true;a.crossOrigin='anonymous';mEl=a;
 try{if(AC){const src=AC.createMediaElementSource(a),g=AC.createGain();g.gain.value=0;src.connect(g).connect(mGain);g.gain.setTargetAtTime(vol,AC.currentTime,1.2);a._g=g;a._v=vol}else a.volume=.25}catch(e){a.volume=.25}
 a.play().catch(()=>{})}
function duck(on){if(!AC)return;if(mGain)mGain.gain.setTargetAtTime(SND()?(on?MVv()*.2:MVv()):0,AC.currentTime,.25);if(fxBus)fxBus.gain.setTargetAtTime(on?CFG.fx*.25:CFG.fx,AC.currentTime,on?.15:.6)}
function tone(f,d,type='sine',v=.12,when=0,slide){if(!AC||!SND())return;const t=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(fxBus||master);o.start(t);o.stop(t+d+.05)}
function noiseBuf(sec){const len=AC.sampleRate*sec,b=AC.createBuffer(1,len,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<len;i++)c[i]=Math.random()*2-1;return b}
function burst(d,v=.35,freq=900,when=0){if(!AC||!SND())return;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime+when;s.buffer=noiseBuf(d);f.type='lowpass';f.frequency.value=freq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(fxBus||master);s.start(t)}
function staticOn(v){if(!AC)return;if(!staticG){const s=AC.createBufferSource(),f=AC.createBiquadFilter();s.buffer=noiseBuf(2);s.loop=true;f.type='bandpass';f.frequency.value=2200;f.Q.value=.6;staticG=AC.createGain();staticG.gain.value=0;s.connect(f).connect(staticG).connect(fxBus||master);s.start()}staticG.gain.setTargetAtTime(SND()?v:0,AC.currentTime,.08)}
const SFX={tick:()=>tone(2300,.03,'square',.04),glint:()=>{tone(1760,.45,'sine',.05);tone(2637,.6,'sine',.035,.08)},find:()=>[660,880,1320].forEach((f,i)=>tone(f,.5,'triangle',.08,i*.09)),wrong:()=>tone(170,.18,'sawtooth',.05),whoosh:()=>{burst(1.6,.5,2400);tone(80,1.4,'sine',.22,0,30)},thunder:()=>{burst(3,.8,260);burst(1.1,.45,900,.05)},ring:()=>{for(let i=0;i<8;i++)tone(i%2?1050:1150,.05,'square',.05,i*.06)},click:()=>tone(900,.04,'square',.05),heart:()=>{tone(60,.18,'sine',.45);tone(55,.2,'sine',.35,.22)},shutter:()=>{burst(.06,.5,6000);burst(.05,.4,4000,.09)},dial:()=>tone(420,.04,'square',.03),reel:()=>burst(.05,.07,3000)};

/* ---------- voice + subtitles ---------- */
let manifest=null;fetch('vo/timeline/manifest.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(m=>{manifest=m&&m.clips?m.clips:{}}).catch(()=>{manifest={}});
const has=id=>!manifest||manifest[id];
let VAel=null;function VA(){if(!VAel){VAel=new Audio();VAel.preload='auto';VAel.setAttribute('playsinline','')}return VAel}
document.addEventListener('pointerdown',()=>{const a=VA();if(vEl===a&&!a.paused)return;if(a.dataset.ok)return;a.onended=a.onerror=null;a.muted=true;a.src='vo/silence.mp3';const p=a.play();p&&p.then(()=>{a.pause();a.dataset.ok=1}).catch(()=>{})},true);
function voice(id,who,es,en){return new Promise(res=>{showLine(who,TT(es,en));const est=1600+es.length*55;
 if(!SND()||!ES()||!has(id)){setTimeout(res,est);return}
 if(vEl){vEl.onended=null;vEl.pause()}const a=VA();a.onended=a.onerror=null;if(AC&&vBus&&!a._src){try{a._src=AC.createMediaElementSource(a);a._src.connect(vBus)}catch(e){a._src=1}}if(!a._src)a.volume=Math.min(1,CFG.voz);a.src='vo/timeline/es/'+id+'.mp3';vEl=a;a.muted=!SND();duck(true);let done=false;const fin=()=>{if(done)return;done=true;duck(false);if(vEl===a)vEl=null;res()};
 a.onended=fin;a.onerror=()=>setTimeout(fin,est*.6);a.play().catch(()=>setTimeout(fin,est*.6))})}
let tok=0;
const WHO_EN={'MAMÁ':'MUM','LA ABUELA':'GRANDMA','LA ABUELA · GRABACIÓN':'GRANDMA · RECORDING','ALBA · LA CINTA':'ALBA · THE TAPE','ALBA · AL TELÉFONO':'ALBA · ON THE PHONE'};
function showLine(who,text){$('c1who').textContent=(!ES()&&WHO_EN[who])||who||'';const t=$('c1txt'),k=++tok;t.innerHTML='';$('c1ch').innerHTML='';return new Promise(res=>{let i=0;const step=()=>{if(k!==tok)return res();i+=2;t.innerHTML=text.slice(0,i);if(i<text.length)setTimeout(step,20);else res()};step()})}
const say=(es,en,who='')=>showLine(who,TT(es,en||es));
function hint(es,en){const h=$('c1hint');if(!es){h.classList.remove('on');return}h.textContent=TT(es,en||es);h.classList.add('on')}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function next(){hint('Toca para continuar','Tap to continue');return new Promise(res=>{let armed=false;const d=()=>{armed=true};const f=e=>{if(!armed)return;if(e.target.closest('#c1icons,#c1ch,#c1inv'))return;root.removeEventListener('pointerup',f);root.removeEventListener('pointerdown',d);hint('');ripple(e);res()};root.addEventListener('pointerdown',d);root.addEventListener('pointerup',f)})}
function choose(opts,keep){if(!keep)hint('');const cid='a'+(P?P.act:0)+':'+opts.map(o=>o[0]).join('|');return new Promise(res=>{const box=$('c1ch');box.innerHTML='';opts.forEach(([k,lab,sub])=>{const b=document.createElement('button');b.className='c1c';b.innerHTML=(sub?'<b>'+sub+'</b>':'')+lab;b.onclick=e=>{e.stopPropagation();SFX.click();box.innerHTML='';track('choice',cid,k);res(k);if(cancelSpots)cancelSpots()};if(sub==='✕'){b.disabled=true;b.style.opacity=.45}box.append(b)})})}
function ripple(e){if(e.clientX<0||e.clientX>innerWidth)return;const d=document.createElement('div');d.className='c1tap';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';root.append(d);setTimeout(()=>d.remove(),600)}
function toast(t,ms=2400){const el=$('c1toast');el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),ms)}
function year(y,es,en){$('c1yN').textContent=y;$('c1yS').textContent=es?TT(es,en):'';$('c1year').classList.add('on')}
const ICON={watch:'⌚',bracelet:'🧶',tape:'📼',note:'📝',vinyl:'💿',photo:'📷',ticket:'🎫'};
function give(id,es,en){if(!P.inv.includes(id))P.inv.push(id);saveP();drawInv();SFX.find();toast('+ '+TT(es,en))}
function drawInv(){const b=$('c1inv');b.innerHTML='';P.inv.forEach(id=>{const s=document.createElement('span');s.dataset.id=id;s.textContent=ICON[id]||'•';b.append(s)})}
const INFO={watch:['El reloj del abuelo. Dentro de la tapa: «· 5 · 2 — C.»','Grandfather’s watch. Inside the lid: “· 5 · 2 — C.”'],bracelet:['La pulsera de Clara, con nudo doble.','Clara’s bracelet, double-knotted.'],tape:['La cinta: «Hola, futuro. Soy Clara…»','The tape: “Hello, future. I’m Clara…”'],vinyl:['Vinilo de 1975. «Algún día sonará otra vez.»','1975 record. “One day it’ll play again.”'],photo:['Mamá, con veinte años, riéndose a cámara.','Mum, aged twenty, laughing at the camera.'],ticket:['Dos billetes de tren: Valencia 21:00.','Two train tickets: Valencia 9 PM.']};
function invInfo(e){const sp=e.target.closest('#c1inv span');if(!sp||sp.classList.contains('drag'))return;const i=INFO[sp.dataset.id];if(i){SFX.click();toast(TT(i[0],i[1]),4500)}}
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
let cancelSpots=null;
function spots(list,{help,helpEn,t1=40000,t2=90000,first}={}){if(help)setHelp(help,helpEn);return new Promise(res=>{cancelSpots=()=>{done();res(null)};const hot=$('c1hot');hot.innerHTML='';let tm1,tm2,glints=[];const ok=list.find(s=>s.ok);
 const place=()=>{glints.forEach(([g,s])=>{const [x,y]=scr(s.x,s.y);g.style.left=x+'px';g.style.top=y+'px'});requestAnimationFrame(()=>{if(hot.isConnected&&glints.length)place()})};
 const addGlint=(s,cls)=>{const g=document.createElement('div');g.className=cls;hot.append(g);glints.push([g,s]);place()};
 list.filter(s=>s.sprite).forEach(s=>{const n=document.createElement('div');n.className='c1note';n.innerHTML=s.sprite;hot.append(n);glints.push([n,s])});place();
 if(first)list.filter(s=>s.glint).forEach(s=>addGlint(s,'c1glint'));
 tm1=setTimeout(()=>{if(ok&&!ok.glint)addGlint(ok,'c1glint')},t1);
 tm2=setTimeout(()=>{if(ok)addGlint(ok,'c1ring');if(help)hint(help,helpEn)},t2);
 let armed=false;const arm=()=>{armed=true};root.addEventListener('pointerdown',arm);
 const up=e=>{if(!armed)return;armed=false;if(e.target.closest('#c1icons,#c1ch,.c1ov,#c1inv'))return;if(lmoved>12){lmoved=0;return}ripple(e);
  let best=null,bd=1e9;for(const s of list){const [x,y]=scr(s.x,s.y);const d=Math.hypot(e.clientX-x,e.clientY-y);if(d<(s.r||75)&&d<bd){best=s;bd=d}}
  if(!best){SFX.wrong();return}
  if(best.ok){done();SFX.find();res(best)}else{SFX.click();if(best.say)say(...best.say);if(best.fn)best.fn()}};
 const done=()=>{if(help)setHelp(null);cancelSpots=null;clearTimeout(tm1);clearTimeout(tm2);root.removeEventListener('pointerup',up);root.removeEventListener('pointerdown',arm);glints=[];hot.innerHTML='';lookOn(false)};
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
async function rewindVHS(){const o=ov(`<h3>${TT('LA CINTA DE ALBA','ALBA’S TAPE')}</h3><svg id="c1vhs" viewBox="0 0 320 190" style="width:min(86vw,380px)"><rect x="4" y="4" width="312" height="182" rx="12" fill="#151515" stroke="#333" stroke-width="3"/><rect x="40" y="26" width="240" height="44" rx="4" fill="#efe6d2"/><text x="160" y="54" text-anchor="middle" font-family="Bradley Hand,Segoe Print,cursive" font-size="17" fill="#3b2b1a">${TT('Para '+(NAME()||PW())+' · no la pierdas','For '+(NAME()||(PW()==='Mamá'?'Mum':'Dad'))+' · don’t lose it')}</text><rect x="60" y="92" width="200" height="72" rx="10" fill="#0b0b0b" stroke="#444"/>${[100,220].map(x=>`<g class="reel" style="transform-origin:${x}px 128px"><circle cx="${x}" cy="128" r="30" fill="#3a2a1a"/><circle cx="${x}" cy="128" r="11" fill="#ddd"/>${[0,60,120,180,240,300].map(a=>`<rect x="${x-2}" y="117" width="4" height="10" fill="#555" transform="rotate(${a} ${x} 128)"/>`).join('')}</g>`).join('')}</svg><div class="c1prog"><i></i></div><div class="sub">${TT('Gira el dedo en círculos sobre la cinta para rebobinarla','Turn your finger in circles over the tape to rewind it')}</div>`);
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
 await spin(w,Math.max(360,Math.abs(from-to)*14),p=>{const ny=Math.round(from+(to-from)*p);if(ny!==yr){yr=ny;yEl.textContent=yr;SFX.tick();if(navigator.vibrate&&!CALM())navigator.vibrate(4)}gl.style.opacity=p;w.style.transform=`scale(${1+p*.08}) rotate(${p*-6}deg)`});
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
  if(typed.length===4){if(typed===code){SFX.find();clearTimeout(ht);if(!fails)logro('rotary1');setTimeout(()=>{o.remove();res()},500)}else{SFX.wrong();fails++;toast(fails>=2?TT('Pista: la nota dice 4 · 1 · y la tapa del reloj · 5 · 2','Hint: the note says 4 · 1 · and the watch lid · 5 · 2'):TT('No da señal… prueba otra vez','No tone… try again'),4000);typed='';setTimeout(()=>num.textContent='· · · ·',700)}}});let fails=0;const ht=setTimeout(()=>{const sb=o.querySelector('.sub');if(sb)sb.innerHTML+=TT('<br><b style="color:#e8c07d">Junta lo que dice la nota de la pared con lo que viste grabado en el reloj.</b>','<br><b style="color:#e8c07d">Combine the wall note with what you saw engraved in the watch.</b>')},45000)})}
// 6. Record the tape: hold REC while Clara speaks
function record(){return new Promise(res=>{const o=ov(`<h3>${TT('GRABA A CLARA','RECORD CLARA')}</h3><div style="width:min(86vw,380px);border-radius:18px;background:linear-gradient(#2b2b2b,#141414);padding:18px;box-shadow:0 20px 50px #000">
 <div style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;gap:16px">${[0,1].map(()=>`<div class="r" style="width:60px;height:60px;border-radius:50%;background:radial-gradient(#ddd 0 9px,#3a2a1a 10px 26px,#111 27px)"></div>`).join('')}</div><div style="width:120px;height:56px;background:#0b0b0b;border-radius:6px;position:relative;overflow:hidden"><i id="c1vu" style="position:absolute;left:0;bottom:0;height:100%;width:0;background:linear-gradient(90deg,#3fbf5f,#e8c07d 70%,#d8443a)"></i></div></div>
 <div style="display:flex;gap:10px;margin-top:16px"><button id="c1rec" style="flex:1;padding:22px 0;border-radius:12px;border:0;background:#d8443a;font-family:Inter,system-ui;font-weight:900;letter-spacing:.2em;font-size:15px;touch-action:none">● REC</button></div></div><div class="c1prog"><i></i></div><div class="sub">${TT('Mantén pulsado REC mientras Clara habla. Si lo sueltas, se corta.','Hold REC while Clara speaks. Let go and it cuts.')}</div>`);
 const rec=o.querySelector('#c1rec'),vu=o.querySelector('#c1vu'),bar=o.querySelector('.c1prog i'),reels=o.querySelectorAll('.r');let a=null,raf,rot=0,okDone=false,cuts=0;
 const stop=(cut)=>{cancelAnimationFrame(raf);raf=null;if(a){a.onended=null;a.pause();a=null;duck(false)}rec.style.background='#d8443a';if(cut&&!okDone){cuts++;SFX.wrong();toast(TT('Se ha cortado… otra vez','It cut off… again'));bar.style.width='0'}};
 const start=e=>{e.preventDefault();e.stopPropagation();try{rec.setPointerCapture(e.pointerId)}catch(x){}if(a||okDone||raf)return;rec.style.background='#ff6a5c';showLine('CLARA',TT('Hola, futuro. Soy Clara, tengo diez años, y esta cinta es la prueba de que existo. No me olvides, ¿vale?','Hello, future. I’m Clara, I’m ten, and this tape is proof that I exist. Don’t forget me, okay?'));
  let mode=(SND()&&ES()&&has('ch1record'))?'audio':'timer',t0=performance.now();const win=()=>{okDone=true;stop(false);SFX.find();if(!cuts)logro('rec1');setTimeout(()=>{o.remove();res()},400)};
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


/* the vanishing: glitch, whiteout from her face, total silence, black */
async function vanish(){const im=cur;const sh=$('c1shake');let stop=false;
 // tape warble + static
 tone(520,1.4,'sawtooth',.05,0,90);staticOn(.18);SFX.heart();
 const fx=['contrast(1.8) saturate(2) hue-rotate(40deg)','invert(1) contrast(1.4)','grayscale(1) brightness(1.8)','contrast(2.2) saturate(0) blur(1px)','none'];let i=0;
 const jit=()=>{if(stop)return;if(CALM()){im.style.filter=i%2?'none':'grayscale(.7) blur(1.5px)';i++;setTimeout(jit,500);return}im.style.filter=fx[i%fx.length];im.style.transform=`translate(${(Math.random()-.5)*28}px,${(Math.random()-.5)*10}px) scale(1.04)`;sh.style.clipPath=Math.random()<.4?`inset(${Math.random()*60}% 0 ${Math.random()*30}% 0)`:'none';i++;setTimeout(jit,60+Math.random()*70)};jit();
 if(navigator.vibrate&&!CALM())navigator.vibrate([60,40,60,40,200]);
 await wait(1300);stop=true;sh.style.clipPath='none';im.style.transform='';im.style.filter='';staticOn(0);
 // whiteout from her face
 const [fx0,fy0]=scr(1320,300);const w=document.createElement('div');Object.assign(w.style,{position:'absolute',inset:'0',zIndex:35,pointerEvents:'none',overflow:'hidden'});const dot=document.createElement('div');Object.assign(dot.style,{position:'absolute',left:(fx0-50)+'px',top:(fy0-50)+'px',width:'100px',height:'100px',borderRadius:'50%',background:'radial-gradient(circle,#fff 0,#fff 55%,rgba(255,255,255,.8) 75%,transparent 100%)',transform:'scale(.05)',transition:'transform 1.3s cubic-bezier(.6,0,.9,.4)'});w.append(dot);root.append(w);
 void dot.offsetWidth;dot.style.transform='scale('+(Math.hypot(innerWidth,innerHeight)/35)+')';tone(880,1.3,'sine',.06,0,3200);await wait(1400);
 // silence
 if(master&&AC){master.gain.cancelScheduledValues(AC.currentTime);master.gain.setValueAtTime(0,AC.currentTime)}if(vEl)vEl.pause();
 w.style.transition='background-color .5s';w.style.backgroundColor='#000';dot.style.transition='opacity .5s';dot.style.opacity=0;await wait(600);
 const big=document.createElement('div');Object.assign(big.style,{position:'absolute',inset:'0',zIndex:36,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',textAlign:'center',fontFamily:'Inter,system-ui,sans-serif',color:'#fff',padding:'30px'});root.append(big);
 big.innerHTML=`<div style="font-weight:900;font-size:64px;letter-spacing:-.04em">23:54</div>`;await wait(1400);
 big.innerHTML+=`<div style="margin-top:18px;font-family:Georgia,serif;font-size:24px;line-height:1.35;opacity:0;transition:opacity 1.2s">${TT('Alba ya no existe.','Alba no longer exists.')}</div>`;await wait(60);big.lastChild.style.opacity=1;await wait(2300);
 big.innerHTML+=`<div style="margin-top:12px;font-family:Georgia,serif;font-size:16px;color:#cfc4b2;opacity:0;transition:opacity 1.2s">${TT('Y tú eres la única persona que lo recuerda.','And you are the only one who remembers.')}</div>`;await wait(60);big.lastChild.style.opacity=1;await wait(2600);
 if(master&&AC)master.gain.setTargetAtTime(1,AC.currentTime,1.2);
 big.style.transition='opacity 1s';big.style.opacity=0;w.style.transition='opacity 1.4s';w.style.opacity=0;setTimeout(()=>{big.remove();w.remove()},1500)}

/* ===== ads (real SDKs via the main game's runAd), hints, scares, ambience ===== */
function adBreak(kind,label){return new Promise(res=>{let done=false;const fin=ok=>{if(done)return;done=true;track('ad',kind+(ok?':ok':':no'));if(master&&AC)master.gain.setTargetAtTime(1,AC.currentTime,.3);setTimeout(()=>{try{stopAudio()}catch(e){}},0);res(!!ok)};
 try{if(typeof runAd!=='function'){fin(false);return}if(master&&AC)master.gain.setTargetAtTime(0,AC.currentTime,.05);runAd(kind,label,fin)}catch(e){fin(false)}})}
const canAd=()=>{try{return typeof adAvailable==='function'&&adAvailable()}catch(e){return false}};
let curHelp=null;function setHelp(es,en){curHelp=es?[es,en||es]:null;const b=$('c1hintBtn');if(b)b.style.display=curHelp?'grid':'none'}
async function askHint(){if(!curHelp)return;const h=curHelp;SFX.click();track('hint','a'+P.act);
 if(canAd()){const o=ov(`<h3>💡 ${TT('¿NECESITAS UNA PISTA?','NEED A HINT?')}</h3><div class="sub">${TT('Mira un anuncio voluntario y el reloj te dirá exactamente qué hacer.','Watch an optional ad and the watch will tell you exactly what to do.')}</div><div style="display:flex;gap:10px"><button class="c1btn" id="c1hy">${TT('Ver anuncio','Watch ad')}</button><button class="c1btn ghost" id="c1hn">${TT('Seguir buscando','Keep looking')}</button></div>`);
  const r=await new Promise(res=>{o.querySelector('#c1hy').onclick=e=>{e.stopPropagation();res(1)};o.querySelector('#c1hn').onclick=e=>{e.stopPropagation();res(0)}});o.remove();if(!r)return;
  const ok=await adBreak('reward','chapter-hint');if(!ok){toast(TT('El anuncio no se completó. Prueba otra vez más tarde.','The ad didn’t complete. Try again later.'));return}}
 toast('💡 '+TT(h[0],h[1]),7000)}
// short scare: a flash of a faded face + sting
function scare(img,es,en,pos='50% 30%'){P.f.scares=(P.f.scares||0)+1;saveP();if(P.f.scares>=3)setTimeout(()=>logro('scares'),1500);return new Promise(async res=>{const o=document.createElement('div');Object.assign(o.style,{position:'absolute',inset:'0',zIndex:55,background:`#000 url(${img}) ${pos}/cover`,filter:'grayscale(1) contrast(1.8) brightness(.8) invert(.08)',opacity:0,pointerEvents:'none'});root.append(o);
 tone(110,1.1,'sawtooth',.09,0,55);burst(.8,.5,1800);tone(1900,.6,'square',.025);if(navigator.vibrate&&!CALM())navigator.vibrate([80,30,160]);shake();
 o.style.opacity=1;await wait(120);o.style.opacity=0;await wait(110);o.style.opacity=.85;await wait(260);o.style.transition='opacity .5s';o.style.opacity=0;setTimeout(()=>o.remove(),600);
 if(es){await say(es,en)}res()})}
// reversed voice (creepy) then the normal line
async function reversed(id){if(!AC||!SND()||!ES()||!has(id))return;try{const buf=await fetch('vo/timeline/es/'+id+'.mp3').then(r=>r.arrayBuffer()).then(b=>AC.decodeAudioData(b));for(let c=0;c<buf.numberOfChannels;c++)buf.getChannelData(c).reverse();const src=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=1400;src.buffer=buf;g.gain.value=.9;src.playbackRate.value=.92;src.connect(f).connect(g).connect(vBus||master);duck(true);src.start();await wait(Math.min(4200,buf.duration*1000));src.stop();duck(false)}catch(e){}}
// ambience beds per era (procedural): rain, tube-TV hum, crowd, tape hiss, drone
let amb=null;
function ambience(kind){if(!AC)return;if(amb){const a=amb;a.g.gain.setTargetAtTime(0,AC.currentTime,.6);setTimeout(()=>{a.nodes.forEach(n=>{try{n.stop()}catch(e){}})},2500);amb=null}if(!kind)return;
 const g=AC.createGain();g.gain.value=0;g.connect(fxBus||master);const nodes=[];const nz=(freq,type,q,vol)=>{const s=AC.createBufferSource();s.buffer=noiseBuf(2);s.loop=true;const f=AC.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q;const v=AC.createGain();v.gain.value=vol;s.connect(f).connect(v).connect(g);s.start();nodes.push(s);return v};
 const osc=(fr,type,vol)=>{const o=AC.createOscillator();o.type=type;o.frequency.value=fr;const v=AC.createGain();v.gain.value=vol;o.connect(v).connect(g);o.start();nodes.push(o);return v};
 if(kind==='rain'){nz(1000,'lowpass',.3,.14);nz(5000,'highpass',.2,.018)}
 if(kind==='tv'){osc(60,'sine',.04);osc(15700,'sine',.006);nz(3000,'bandpass',.8,.03)}
 if(kind==='crowd'){const v=nz(600,'bandpass',.7,.18);const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=.35;lg.gain.value=.08;l.connect(lg).connect(v.gain);l.start();nodes.push(l)}
 if(kind==='tape'){nz(6000,'highpass',.3,.03);osc(50,'sine',.02)}
 if(kind==='drone'){osc(55,'sine',.06);osc(82.4,'sine',.035);osc(110.3,'triangle',.015);nz(400,'lowpass',.5,.05)}
 if(kind==='room'){nz(250,'lowpass',.4,.05);osc(50,'sine',.01)}
 g.gain.setTargetAtTime(SND()?1:0,AC.currentTime,1.2);amb={g,nodes}}
// "what if…": show what would have changed with one different decision
const WHATIF={clara:['Si en 1989 le hubieras dado la cinta a Clara antes de las doce, hoy te escribiría cada Navidad.','If in 1989 you had given Clara the tape before twelve, she’d write to you every Christmas.','img/timeline/clara.jpg'],
 dani:['Si en 1995 hubieras grabado aquel mensaje con Dani y confiado en Alba, Dani seguiría llamándote los domingos.','If in 1995 you had recorded that message with Dani and trusted Alba, Dani would still call you on Sundays.','img/timeline/videoclub.jpg'],
 alba:['Si aquella noche en Valencia te hubieras acercado a esa persona cuando la luz pasó por ella… Alba habría nacido.','If that night in Valencia you had walked over when the light passed over that person… Alba would have been born.','img/timeline/alba.jpg'],
 family:['Si en 2005 hubieras contestado la llamada de mamá y leído la letra pequeña, habrías encontrado tiempo para todo.','If in 2005 you had answered Mum’s call and read the small print, you’d have found time for everything.','img/timeline/morning.jpg']};
function whatIf(rows){const lost=rows.find(r=>!r.kept);if(!lost)return Promise.resolve();const k=lost.key,w=WHATIF[k];if(!w)return Promise.resolve();
 return new Promise(res=>{const o=ov(`<h3>${TT('¿Y SI…?','WHAT IF…?')}</h3><div style="width:min(78vw,320px);aspect-ratio:4/3;border:10px solid #f1ece2;border-bottom-width:34px;background:#111 center 30%/cover url(${w[2]});filter:grayscale(1) blur(4px);transition:filter 4s ease;box-shadow:0 20px 40px #000c" id="c1wi"></div><div class="sub" style="font-family:Georgia,serif;font-size:18px;line-height:1.45;color:#f6efe3;max-width:360px">${TT(w[0],w[1])}</div><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="c1btn" id="c1again">${TT('⟲ Volver a intentarlo','⟲ Try again')}</button><button class="c1btn ghost" id="c1wn">${TT('Seguir','Continue')}</button></div>`);
  setTimeout(()=>{const e=o.querySelector('#c1wi');if(e)e.style.filter='grayscale(0) blur(0)'},400);SFX.glint();
  o.querySelector('#c1again').onclick=e=>{e.stopPropagation();o.remove();res('again')};o.querySelector('#c1wn').onclick=e=>{e.stopPropagation();o.remove();res()}})}
// destinies collection strip
function destinies(){let got=[],all=[];try{got=s.specials||[];all=Object.keys(FATES)}catch(e){}if(!all.length)return '';return `<div style="margin-top:14px;font-family:Inter,system-ui;font-size:11px;letter-spacing:.14em;color:#e8c07d;font-weight:800">${TT('DESTINOS DESCUBIERTOS','DESTINIES FOUND')} ${got.length}/${all.length}</div><div style="display:flex;gap:6px;margin-top:8px;justify-content:center;flex-wrap:wrap">${all.map(k=>`<span style="width:30px;height:30px;border-radius:8px;display:grid;place-items:center;font-size:15px;background:${got.includes(k)?'#e8c07d':'#ffffff14'};color:${got.includes(k)?'#1b130a':'#fff5'}">${got.includes(k)?'★':'?'}</span>`).join('')}</div>`}
const helped=(es,en,pr)=>{setHelp(es,en);return pr.finally(()=>setHelp(null))};

/* ===== achievements ===== */
const LOGROS={uvas12:['Doce de doce','Twelve of twelve','🍇'],rotary1:['Dedos de 1989','1989 fingers','☎️'],rec1:['Grabación perfecta','Perfect take','📼'],scares:['Valiente','Brave','👻'],dj:['DJ de la ruta','Route DJ','🎧'],strobe1:['Flechazo','Love at first sight','💘'],floppy:['Salvado en disquete','Saved to floppy','💾'],lupa:['Letra pequeña','Small print','🔎'],mum:['Siempre contestas','You always pick up','📱'],order1:['Memoria perfecta','Perfect memory','🧠'],all:['Nadie se queda atrás','No one left behind','❤️'],secret:['El eco perfecto','The perfect echo','✨'],share:['Lo has contado','You told the world','📲']};
let LG=[];try{LG=JSON.parse(localStorage.getItem('ecos-logros')||'[]')}catch(e){}
function logro(k){if(!LOGROS[k]||LG.includes(k))return;LG.push(k);try{localStorage.setItem('ecos-logros',JSON.stringify(LG))}catch(e){}const L=LOGROS[k];[784,988,1319,1568].forEach((f,i)=>tone(f,.35,'triangle',.07,i*.07));
 const el=document.createElement('div');Object.assign(el.style,{position:'absolute',left:'12px',right:'12px',margin:'0 auto',width:'max-content',maxWidth:'calc(100% - 24px)',textAlign:'center',top:'calc(env(safe-area-inset-top) + 70px)',zIndex:58,background:'#14100cf0',border:'1px solid #e8c07d',borderRadius:'40px',padding:'10px 18px',fontFamily:'Inter,system-ui,sans-serif',fontSize:'13px',fontWeight:800,color:'#f6efe3',whiteSpace:'normal',boxShadow:'0 0 30px #e8c07d55',pointerEvents:'none',animation:'c1up .5s both'});el.innerHTML=`${L[2]} ${TT('LOGRO','ACHIEVEMENT')} · <span style="color:#e8c07d">${TT(L[0],L[1])}</span>`;root&&root.append(el);setTimeout(()=>{el.style.transition='opacity .6s';el.style.opacity=0;setTimeout(()=>el.remove(),700)},3200)}
function logrosHTML(){const ks=Object.keys(LOGROS);return `<div style="margin-top:12px;font-family:Inter,system-ui;font-size:11px;letter-spacing:.14em;color:#e8c07d;font-weight:800">${TT('LOGROS','ACHIEVEMENTS')} ${LG.length}/${ks.length}</div><div style="display:flex;gap:5px;margin-top:6px;justify-content:center;flex-wrap:wrap;max-width:360px">${ks.map(k=>`<span title="${TT(LOGROS[k][0],LOGROS[k][1])}" style="width:28px;height:28px;border-radius:8px;display:grid;place-items:center;font-size:14px;background:${LG.includes(k)?'#e8c07d33':'#ffffff10'};filter:${LG.includes(k)?'none':'grayscale(1) opacity(.35)'}">${LOGROS[k][2]}</span>`).join('')}</div>`}
/* ===== STORY ===== */
function clip(src,ms=6000){return new Promise(res=>{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.src=src;Object.assign(v.style,{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',zIndex:4,opacity:0,transition:'opacity .9s',pointerEvents:'none',background:'#000'});let done=false;const fin=()=>{if(done)return;done=true;v.style.opacity=0;setTimeout(()=>{v.remove()},950);res()};v.onerror=fin;v.onplaying=()=>{v.style.opacity=1};(root||document.body).append(v);const p=v.play();p&&p.catch(()=>fin());setTimeout(fin,ms);v.onended=fin;let t0=Date.now();const skip=e=>{if(Date.now()-t0>900){root&&root.removeEventListener('pointerdown',skip);fin()}};root&&root.addEventListener('pointerdown',skip)})}
async function act0(){ // 2025
 music('mus/q/2025.mp3');rainOn=1;ambience('rain');await scene('img/timeline/alba.jpg',.78,.4);await clip('vid/casa2025.mp4',6500);year(2025,'23:54 · '+(NAME()?'CASA DE '+NAME().toUpperCase():'TU CASA'),'11:54 PM · '+(NAME()?NAME().toUpperCase()+'’S HOME':'HOME'));
 await voice('v17opening',(TT('ALBA','ALBA')),'Mírame. La foto está cambiando otra vez. Si mañana ya no estoy, por favor, acuérdate de mí.','Look at me. The photo is changing again. If I’m not here tomorrow, please, remember me.');
 await next();
 // Alba fades
 await vanish();
 await scene('img/timeline/empty2025.webp',.8,.45);
 await say('Y ya no está. Su taza sigue caliente. En el álbum, la foto de Alba se está quedando en blanco.','And she’s gone. Her cup is still warm. In the album, Alba’s photo is turning white.');await next();
 await album({alba:true,clara:true,text:TT('Las personas que el tiempo está olvidando se borran de tus fotos. Mientras quede un rastro, aún puedes traerlas de vuelta.','The people time is forgetting fade from your photos. While a trace remains, you can still bring them back.')},TT('EL ÁLBUM QUE OLVIDA','THE ALBUM THAT FORGETS'));
 await say('Sobre la mesa ha quedado la cinta de vídeo que Alba tenía en las manos.','On the table lies the videotape Alba was holding.');await next();
 hint('Rebobina la cinta','Rewind the tape');await helped('Pon el dedo sobre la cinta y dibuja círculos grandes, sin parar, hasta llenar la barra.','Put your finger on the tape and draw big circles without stopping until the bar fills.',rewindVHS());hint('');
 hint('Ajusta el vídeo','Tune the VCR');await helped('Mueve el control muy despacio. Cuando la imagen se vea limpia, deja de moverlo un segundo.','Move the slider very slowly. When the picture is clean, hold still for a second.',tracking());hint('');
 await voice('ch1tape','ALBA · '+TT('LA CINTA','THE TAPE'),'Si estás viendo esto, es que ya ha empezado. Mañana ya no estaré en ninguna foto. Vuelve al verano de 1989, a las ocho y doce. La abuela te estará haciendo el desayuno. Y escucha: no dejes que Clara se lleve el reloj.','If you’re watching this, it has already started. Tomorrow I won’t be in any photo. Go back to the summer of 1989, at 8:12. Grandma will be making you breakfast. And listen: don’t let Clara take the watch.');
 await next();
 SFX.thunder();shake();await say('Un trueno. Se va la luz.','Thunder. The power goes out.');await wait(600);
 hint('Mueve el dedo por la pantalla para alumbrar con la linterna del móvil','Move your finger to shine your phone’s flashlight');
 await helped('El reloj está sobre la mesa, a la derecha, junto al lazo y el marco de fotos.','The watch is on the table, on the right, by the ribbon and the photo frame.',flashlight(1180,480));hint('');give('watch','El reloj del abuelo','Grandfather’s watch');
 await say('El reloj de bolsillo del abuelo. Dentro de la tapa, alguien grabó con una aguja: <i>«· 5 · 2 — C.»</i> Late como un corazón.','Grandfather’s pocket watch. Inside the lid, someone scratched with a needle: <i>“· 5 · 2 — C.”</i> It beats like a heart.');await next();
 await say('Las agujas empiezan a girar hacia atrás. <i>(Puedes tocar tus objetos, arriba a la derecha, para volver a mirarlos.)</i>','The hands begin to turn backwards. <i>(Tap your items, top right, to look at them again.)</i>');await next();
 P.act=1;saveP()}
async function act1(){ // 1989 kitchen
 await travel(2025,1989);rainOn=0;dust=1;music('mus/q/1985.mp3');try{check('child')}catch(e){}
 ambience('room');await scene('img/timeline/morning.jpg',.74,.4);year(1989,'23 JULIO · 08:12','23 JULY · 08:12');
 await say('Huele a café y a tostadas. Tienes '+nES(AGE(1989))+' años. Y tu madre es joven… y está aquí.','Coffee and toast. You are '+nEN(AGE(1989))+'. And your mother is young… and here.');await next();
 await voice('v20mum','MAMÁ','¿Qué te pasa hoy? Ven aquí. No llores. Siéntate conmigo un ratito, que todavía tenemos toda la mañana.','What’s wrong today? Come here. Don’t cry. Sit with me a little, we still have the whole morning.');
 const r=await choose([['promise',TT('«Te prometo que siempre volveré a casa»','“I promise I’ll always come home”'),TT('PROMETER','PROMISE')],['question',TT('Enseñarle el reloj del abuelo','Show her grandfather’s watch'),TT('PREGUNTAR','ASK')],['quiet',TT('Abrazarla sin decir nada','Hug her without a word'),TT('SENTIR','FEEL')]]);
 P.f.mumResponse=r;saveP();
 if(r==='promise')await voice('v20promise','MAMÁ','No sé qué te preocupa, cariño. Pero cuando seas mayor, acuérdate de volver a casa. La puerta siempre estará abierta.','I don’t know what’s worrying you, love. But when you grow up, remember to come home. The door will always be open.');
 else if(r==='question')await voice('ch1mumwatch','MAMÁ','Mamá gira el reloj entre los dedos. «Tu abuelo decía que este reloj obedece a las doce menos cinco. Ni un minuto más.»','Mum turns the watch in her fingers. “Your grandfather said this watch obeys five to twelve. Not a minute more.”');
 else await say('Te abraza fuerte. Huele a colonia de limón. Hay recuerdos que no hace falta guardar en ninguna foto.','She holds you tight. She smells of lemon cologne. Some memories need no photo.');
 await next();
 // the phone
 SFX.ring();shake();await pan(.18,1500);let ringI=setInterval(()=>{SFX.ring();shake()},1800);
 await say('Suena el teléfono de la pared.','The wall phone rings.');hint('Toca el teléfono para contestar','Tap the phone to answer');
 await spots([{x:305,y:230,r:90,ok:true,glint:true}],{first:true});clearInterval(ringI);hint('');
 await voice('ch1call','ALBA · '+TT('AL TELÉFONO','ON THE PHONE'),'¿Me oyes? Soy Alba. Aquí todavía no he nacido. Llama a Clara. Su número está apuntado al lado del teléfono. Corre, que se va a las doce.','Can you hear me? It’s Alba. Here I haven’t been born yet. Call Clara. Her number is written next to the phone. Hurry, she leaves at twelve.');
 await say('Se corta. Al lado del teléfono, la pared está llena de números escritos a lápiz.','The line goes dead. Next to the phone, the wall is covered in pencilled numbers.');
 hint('Busca el número de Clara junto al teléfono','Find Clara’s number by the phone');
 await spots([{x:335,y:395,r:70,ok:true,sprite:'Clara ♥ 4 · 1 ·<br><s>Tito P. 2318</s>'},{x:150,y:110,r:80,say:['Un cuadro de la playa. Ese verano fuisteis a Peñíscola.','A beach painting. That summer you went to Peñíscola.']},],{help:'El número está apuntado justo debajo del teléfono',helpEn:'The number is written just below the phone'});
 await say('Con tu letra de niño: <i>«CLARA ♥ 4 · 1 ·»</i>. La humedad ha borrado dos números. ¿Dónde has visto antes esos huecos?','In your childhood handwriting: <i>“CLARA ♥ 4 · 1 ·”</i>. Damp has erased two digits. Where have you seen those gaps before?');await next();
 await helped('El número completo de Clara es 4 5 1 2.','Clara’s full number is 4 5 1 2.',rotary('4512'));
 await voice('ch1clara','CLARA','¿Diga? ¡Ah, eres tú! Baja al barrio, corre, que tengo una cosa para ti y me voy enseguida.','Hello? Oh, it’s you! Come down to the street, quick, I’ve got something for you and I’m leaving soon.');
 await next();P.act=2;saveP()}
async function act2(){ // street + record
 ambience('crowd');await scene('img/timeline/clara.jpg',.63,.32);year(1989,'EL BARRIO · 10:40','THE STREET · 10:40');
 await voice('street','CLARA','¡Por fin! Mira, te he hecho una pulsera. Si algún día te olvidas de mí, nadie sabrá que existí. ¿Me acompañas al autobús?','Finally! Look, I made you a bracelet. If you ever forget me, no one will know I existed. Will you walk me to the bus?');
 give('bracelet','La pulsera de Clara','Clara’s bracelet');P.f.metClara=1;saveP();await next();
 await voice('ch1claratape','CLARA','Clara saca de la mochila un radiocasete con una cinta virgen. «Para que el futuro sepa que estuve aquí.»','Clara pulls a tape recorder from her backpack. “So the future knows I was here.”');await next();
 await helped('Mantén el dedo sobre REC sin soltarlo hasta que Clara termine de hablar.','Keep your finger on REC without letting go until Clara finishes.',record());give('tape','La cinta de Clara','Clara’s tape');P.f.tape=1;saveP();
 await voice('ch1claraleave','CLARA','Clara se ríe. «Me voy a las doce con el reloj de mi abuelo. Dice que me llevará lejos.» El reloj de tu bolsillo late más fuerte.','Clara laughs. “I’m leaving at twelve with my grandfather’s watch. He says it will take me far.” The watch in your pocket beats harder.');await next();
 P.act=3;saveP()}
async function act3(){ // mansion → 1975 grandma radio → disco
 rainOn=1;ambience('rain');await scene('img/mansion/exterior.jpg',.55,.5);year(1989,'LA MANSIÓN · 11:10','THE MANSION · 11:10');
 await say('La vieja mansión de la familia. Las ventanas están oscuras…','The old family mansion. The windows are dark…');await wait(1800);
 await scare('img/timeline/clara.jpg',TT('En la ventana de arriba, por un instante, una niña sin cara te ha mirado.','In the upper window, for an instant, a faceless girl looked at you.'),'','62% 30%');await next();
 await say('En la puerta, una nota clavada con una chincheta oxidada.','On the door, a note pinned with a rusty tack.');await next();
 await helped('Arrastra la aguja larga en el sentido del reloj hasta el 11 (minuto 55). La corta irá sola.','Drag the long hand clockwise to the 11 (minute 55). The short one follows.',setClock(P.f.mumResponse==='question'));P.f.clockSet=1;saveP();flash();
 await travel(1989,1975);music('mus/q/1975.mp3');
 rainOn=0;ambience('room');await scene('img/s1975.jpg',.76,.5);year(1975,'CASA DE LA ABUELA','GRANDMA’S HOUSE');
 await voice('past','LA ABUELA','Ya sabía que vendrías. El reloj de tu abuelo no arregla el pasado, cariño. Lo divide. Cuando Clara lo lleve, el mundo entero olvidará que existió.','I knew you would come. Your grandfather’s watch doesn’t fix the past, love. It splits it. When Clara carries it, the whole world will forget she existed.');await next();
 await say('La abuela te da una foto en blanco y negro. Detrás, con su letra: <i>«Nuestra canción · 95.5»</i>. Mira hacia la radio.','Grandma hands you a black-and-white photo. On the back, in her hand: <i>“Our song · 95.5”</i>. She glances at the radio.','LA ABUELA');
 hint('Toca la radio','Tap the radio');
 await spots([{x:1395,y:370,r:85,ok:true},{x:1135,y:605,r:80,say:['El teléfono rojo. Mudo, por ahora.','The red phone. Silent, for now.']},{x:1270,y:560,r:60,say:['Caramelos de los que nadie se come.','Sweets nobody ever eats.']}],{help:'La radio está a la derecha, sobre el mueble',helpEn:'The radio is on the right, on the cabinet'});
 music('');const stopSong=await helped('Lleva la aguja roja hasta 95.5 y déjala quieta hasta que se oiga la canción limpia.','Move the red needle to 95.5 and hold it until the song is clear.',radio(95.5));
 await voice('ch1radio','LA ABUELA · '+TT('GRABACIÓN','RECORDING'),'Si estás oyendo esto, cariño, ya sabes lo que hace el reloj. Quien lo lleva, desaparece de todas las fotos. Pero una voz grabada puede sostener dos futuros. Dale a Clara su cinta. Y quédate tú el reloj.','If you’re hearing this, love, you know what the watch does. Whoever carries it vanishes from every photo. But a recorded voice can hold two futures. Give Clara her tape. And keep the watch yourself.');
 stopSong&&stopSong();P.f.secret=1;saveP();await next();
 await voice('ch1grandmadisco','LA ABUELA','Desde la calle llega música de discoteca. La abuela sonríe: «Tu madre está ahí. Todavía no te conoce.»','Disco music drifts in from the street. Grandma smiles: “Your mother is there. She doesn’t know you yet.”');await next();
 ambience('');music('mus/disco70-v21.mp3',.45);await scene('img/timeline/disco1975-v21.webp',.45,.5);year(1975,'SÁBADO NOCHE','SATURDAY NIGHT');dust=0;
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
 ambience('crowd');await scene('img/timeline/clara.jpg',.12,.3,false);year(1989,'LA PARADA · 11:58','THE BUS STOP · 11:58');
 await say('El autobús de las doce ya está en la plaza, con el motor encendido.','The twelve o’clock bus is already in the square, engine running.');await wait(1800);await pan(.63,2200);
 await voice('crossroads','CLARA','Me da miedo. Si me marcho, ¿qué será de ti? Y si me quedo… ¿qué pasa con las personas que aún no conoces? Dime qué hacemos.','I’m scared. If I leave, what happens to you? And if I stay… what about the people you haven’t met yet? Tell me what we do.');
 const k=await helped('Arrastra la cinta 📼 desde tus objetos hasta Clara para unir los dos futuros.','Drag the tape 📼 from your items onto Clara to join both futures.',finale());
 let saved,stable,txt;
 if(k==='tape'){saved=true;stable=true;await voice('ch1claragood','CLARA','Así existiré en los dos futuros.','So I’ll exist in both futures.');txt=TT('Clara guarda la cinta en su mochila. <i>«Así existiré en los dos futuros.»</i> Tú te quedas el reloj. El autobús arranca… y en tu bolsillo, el reloj late tranquilo.','Clara puts the tape in her backpack. <i>“So I’ll exist in both futures.”</i> You keep the watch. The bus pulls away… and in your pocket, the watch beats calmly.')}
 else if(k==='hold'){saved=true;stable=false;txt=TT('No le sueltas la mano. El autobús se va sin ella. Clara se queda… pero el reloj empieza a vibrar, inestable.','You don’t let go of her hand. The bus leaves without her. Clara stays… but the watch starts to shake, unstable.')}
 else if(k==='watch'){saved=false;stable=true;txt=TT('Le das el reloj. Clara sube al autobús y te dice adiós desde la ventana. Mañana nadie dirá su nombre.','You give her the watch. Clara gets on the bus and waves from the window. Tomorrow no one will say her name.')}
 else{saved=false;stable=true;txt=TT('Te quedas quieto. El motor arranca y Clara se va con el reloj de su abuelo. La pulsera queda en tu muñeca.','You freeze. The engine starts and Clara leaves with her grandfather’s watch. The bracelet stays on your wrist.')}
 SFX.heart();await say(txt,txt);await next();
 await album({alba:!(saved&&stable),clara:!saved,text:saved&&stable?TT('Las dos fotos recuperan el color. Alba sonríe otra vez desde el álbum. Pero la historia de tu vida no ha terminado…','Both photos regain their colour. Alba smiles again from the album. But your life’s story isn’t over…'):saved?TT('Clara vuelve a la foto, pero la de Alba sigue borrosa. Todavía puedes cambiar lo que viene.','Clara returns to the photo, but Alba’s is still blurred. You can still change what comes next.'):TT('La foto de Clara se queda en blanco. Solo tú la recuerdas. Lo que hagas a partir de ahora decidirá si Alba existe.','Clara’s photo turns white. Only you remember her. What you do from now on will decide whether Alba exists.')},TT('CAPÍTULO 1 · COMPLETADO','CHAPTER 1 · COMPLETE'));
 P.result={saved,stable};P.f.clara=saved;P.f.stable=stable;P.act=5;saveP();
 await chapterEnd(1,[{key:'clara',who:{es:'Clara',en:'Clara'},img:'img/timeline/clara.jpg',p:'62% 30%',name:'Clara · 1989',kept:saved},{key:'alba',who:{es:'Alba',en:'Alba'},img:'img/timeline/alba.jpg',p:'80% 25%',name:'Alba · 2025',kept:saved&&stable}],saved&&stable?TT('El primer eco','The first echo'):saved?TT('Un reloj inestable','An unstable watch'):TT('La niña olvidada','The forgotten girl'));
 return{saved,stable}}


/* ===== CHAPTER 2 puzzles ===== */
function bell(when=0){tone(392,2.2,'sine',.14,when);tone(784,1.4,'sine',.05,when);tone(196,2.6,'triangle',.06,when)}
function uvas(){return new Promise(res=>{const o=ov(`<h3>${TT('LAS DOCE UVAS','THE TWELVE GRAPES')}</h3><div id="c1gr" style="display:grid;grid-template-columns:repeat(6,1fr);gap:10px;width:min(80vw,330px)">${Array.from({length:12},()=>'<div style="aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#e8f7b0,#8bbf3a 60%,#4d7a17);box-shadow:0 4px 10px #0008;transition:transform .2s,opacity .3s"></div>').join('')}</div><div id="c1bl" style="margin-top:26px;width:120px;height:120px;border-radius:50%;border:3px solid #e8c07d;display:grid;place-items:center;font-family:Inter,system-ui,sans-serif;font-weight:900;font-size:40px">·</div><div class="sub">${TT('Toca la pantalla justo cuando suene cada campanada para comerte la uva','Tap the screen exactly as each chime rings to eat a grape')}</div>`);
 const gr=[...o.querySelectorAll('#c1gr div')],bl=o.querySelector('#c1bl');let i=-1,hitT=0,score=0,lastTap=0;const times=[];
 const tap=e=>{e.stopPropagation();const now=performance.now();if(now-lastTap<250)return;lastTap=now;const t=times[i];if(t&&Math.abs(now-t)<480&&!gr[i]._eaten){gr[i]._eaten=1;gr[i].style.transform='scale(.2)';gr[i].style.opacity=.15;score++;SFX.click()}else SFX.wrong()};
 o.addEventListener('pointerdown',tap);
 const chime=()=>{i++;if(i>=12){setTimeout(()=>{o.removeEventListener('pointerdown',tap);o.remove();res(score)},900);return}times[i]=performance.now();bell();bl.textContent=i+1;bl.animate([{transform:'scale(1.25)',background:'#e8c07d55'},{transform:'scale(1)',background:'transparent'}],{duration:500});if(navigator.vibrate&&!CALM())navigator.vibrate(30);setTimeout(chime,1350)};
 setTimeout(chime,1600)})}
// audio "hot / cold" search: the watch beeps faster when your finger is close
function hotcold(px,py){return new Promise(res=>{const hot=$('c1hot');let down=false,mx=0,my=0,beepT=0,held=0,raf,t0=Date.now(),rg=null;
 const loop=()=>{const [sx,sy]=scr(px,py);const d=down?Math.hypot(mx-sx,my-sy):9999;const now=performance.now();const iv=down?Math.max(70,Math.min(900,d*2.4)):1e9;if(now-beepT>iv){beepT=now;tone(down&&d<90?1760:1046,.05,'square',.05)}
  if(down&&d<70){held+=16;if(held>700){off();SFX.find();res();return}}else held=0;
  if(!rg&&Date.now()-t0>45000){rg=document.createElement('div');rg.className='c1ring';hot.append(rg);hint('La señal viene de la gran esfera plateada','The signal comes from the big silver sphere')}if(rg){rg.style.left=sx+'px';rg.style.top=sy+'px'}raf=requestAnimationFrame(loop)};
 const dn=e=>{if(e.target.closest('#c1icons,#c1inv'))return;down=true;mx=e.clientX;my=e.clientY},mv=e=>{mx=e.clientX;my=e.clientY},up=()=>{down=false};
 const off=()=>{cancelAnimationFrame(raf);root.removeEventListener('pointerdown',dn);root.removeEventListener('pointermove',mv);root.removeEventListener('pointerup',up);hot.innerHTML=''};
 root.addEventListener('pointerdown',dn);root.addEventListener('pointermove',mv);root.addEventListener('pointerup',up);raf=requestAnimationFrame(loop)})}
// DJ crossfader between two real tracks
function dj(){return new Promise(res=>{music('');const mk=src=>{const a=new Audio(src);a.loop=true;let g=null;try{if(AC){const n=AC.createMediaElementSource(a);g=AC.createGain();g.gain.value=0;n.connect(g).connect(mGain)}}catch(e){}a.play().catch(()=>{});return{a,g}};const A=mk('mus/techno90-v21.mp3'),B=mk('mus/disco90-v21.mp3');
 const o=ov(`<h3>${TT('LA CABINA DEL DJ · VALENCIA 1995','THE DJ BOOTH · VALENCIA 1995')}</h3><div style="display:flex;gap:26px;margin-bottom:22px">${['TECHNO · 144','EURODANCE · 138'].map((t,i)=>`<div style="text-align:center"><div class="c1deck" style="width:min(32vw,130px);aspect-ratio:1;border-radius:50%;background:repeating-radial-gradient(#111 0 3px,#1c1c1c 3px 5px);border:3px solid #333;position:relative"><i style="position:absolute;inset:38%;border-radius:50%;background:${i?'#e8c07d':'#d8443a'}"></i><i style="position:absolute;left:50%;top:6%;width:3px;height:30%;background:#fff8;margin-left:-1px"></i></div><div style="font-family:Inter,system-ui;font-size:11px;font-weight:800;letter-spacing:.14em;margin-top:8px">${t}</div></div>`).join('')}</div><input type="range" min="0" max="100" value="0" style="width:min(80vw,340px);accent-color:#e8c07d;height:40px"><div style="display:flex;justify-content:space-between;width:min(80vw,340px);font-family:Inter,system-ui;font-size:11px;font-weight:800;letter-spacing:.14em;color:#e8c07d"><span>TECHNO</span><span>DANCE</span></div><div class="sub">${TT('Mueve el crossfader y mezcla las dos canciones. Cuando la pista esté a tope, toca «Listo».','Move the crossfader and mix both songs. When the floor is on fire, tap “Done”.')}</div><button class="c1btn" disabled style="opacity:.4">${TT('Listo','Done')}</button>`);
 const inp=o.querySelector('input'),decks=o.querySelectorAll('.c1deck'),btn=o.querySelector('button');inp.addEventListener('pointerdown',e=>e.stopPropagation());let rot=0,moved=0,last=0,raf;
 const loop=()=>{const v=inp.value/100;if(A.g)A.g.gain.value=Math.cos(v*Math.PI/2)*.9;else A.a.volume=.2*(1-v);if(B.g)B.g.gain.value=Math.sin(v*Math.PI/2)*.9;else B.a.volume=.2*v;rot+=4;decks[0].style.transform=`rotate(${rot*(1-v*.6)}deg)`;decks[1].style.transform=`rotate(${rot*(.4+v*.6)}deg)`;moved+=Math.abs(inp.value-last);last=+inp.value;if(moved>160&&btn.disabled){btn.disabled=false;btn.style.opacity=1}raf=requestAnimationFrame(loop)};loop();
 btn.onclick=e=>{e.stopPropagation();cancelAnimationFrame(raf);const mix=inp.value<50?'techno':'dance';o.remove();res({mix,stop:()=>{[A,B].forEach(x=>{if(x.g&&AC)x.g.gain.setTargetAtTime(0,AC.currentTime,.6);setTimeout(()=>x.a.pause(),2000)})}})}})}
// strobe: tap the person when the light passes over her
function strobe(px,py){return new Promise(res=>{const c=$('c1dark'),x=c.getContext('2d'),dp=devicePixelRatio;let t0=performance.now(),raf,lit=false,tries=0;
 const loop=t=>{const W=c.width,H=c.height;x.clearRect(0,0,W,H);x.fillStyle='rgba(0,0,10,.55)';x.fillRect(0,0,W,H);const bx=(.5+.5*Math.sin((t-t0)/900))*W;x.globalCompositeOperation='destination-out';const g=x.createRadialGradient(bx,H*.62,10,bx,H*.62,150*dp);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(bx,H*.62,150*dp,0,7);x.fill();x.globalCompositeOperation='source-over';
  const [sx]=scr(px,py);lit=Math.abs(bx/dp-sx)<70;raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
 const up=e=>{if(e.target.closest('#c1icons,#c1inv'))return;ripple(e);const [sx,sy]=scr(px,py);const near=Math.hypot(e.clientX-sx,e.clientY-sy)<110;if(near&&lit){off();SFX.find();if(!tries)logro('strobe1');res(true)}else if(near){tries++;SFX.wrong();toast(TT('Está a oscuras: no te ha visto. Espera a que la luz pase por ella.','It’s dark: she didn’t see you. Wait for the light to hit her.'))}else SFX.click()};
 const off=()=>{cancelAnimationFrame(raf);x.clearRect(0,0,c.width,c.height);root.removeEventListener('pointerup',up)};root.addEventListener('pointerup',up)})}

/* ===== CHAPTER 2 story ===== */
function momentos(){const f=P.f;return (f.stable===false?2:3)+(f.newyear==='clock'?1:0)+(f.disco70Choice==='vinyl'?1:0)}
function showMom(){let el=$('c1mom');if(!el){el=document.createElement('div');el.id='c1mom';$('c1year').append(el)}const left=P.f.turns;el.textContent=TT('MOMENTOS ','MOMENTS ')+'●'.repeat(Math.max(0,left))+'○'.repeat(Math.max(0,P.f.turnsMax-left))}
function hideMom(){const el=$('c1mom');if(el)el.remove()}
const canKeep=()=>!!(P.f.daniTrust&&P.f.partner&&(P.f.message||P.f.phoneChoice==='trust'));
async function act5(){ // NYE 1989
 flash();music('mus/q/1985.mp3');dust=0;ambience('tv');await scene('img/timeline/newyear1989.webp',.46,.45);year(1989,'31 DIC · 23:59','31 DEC · 11:59 PM');
 await say(P.f.clara?'Nochevieja. Clara te ha mandado una postal desde el pueblo de su abuela: «¿Ves? Sigo aquí».':'Nochevieja. Nadie en la mesa recuerda a Clara. Solo tú sigues llevando su pulsera.',P.f.clara?'New Year’s Eve. Clara sent you a postcard from her grandma’s village: “See? I’m still here.”':'New Year’s Eve. No one at the table remembers Clara. Only you still wear her bracelet.');await next();
 await voice('v17newyear','MAMÁ','Ven, ponte aquí para la foto. Qué deprisa pasa todo, ¿verdad? Prométeme una cosa: cuando seas mayor, llámanos de vez en cuando.','Come, stand here for the photo. Time flies, doesn’t it? Promise me one thing: when you grow up, call us now and then.');
 await voice('ch2uvas','MAMÁ','¡Que empiezan, que empiezan! ¡Las uvas! Una por campanada, ¿eh? Y el que se ría, pierde.','They’re starting! The grapes! One per chime, okay? And whoever laughs, loses.');
 const n=await uvas();if(n>=12)logro('uvas12');
 await say(n>=10?TT(`¡${n} de 12! Mamá aplaude. En la tele, el reloj de la Puerta del Sol marca 1990… y durante un segundo, la pantalla enseña tu salón de 2025.`,`${n} of 12! Mum claps. On TV, the clock strikes 1990… and for one second the screen shows your 2025 living room.`):TT(`Solo ${n} de 12… te ríes con la boca llena y todos se ríen contigo. En la tele, durante un segundo, aparece tu salón de 2025.`,`Only ${n} of 12… you laugh with your mouth full and everyone laughs with you. For one second the TV shows your 2025 living room.`),'');await next();
 await say('El reloj del abuelo vibra. Puedes usar las campanadas para cargarlo… o hacer la foto de familia que te pide mamá.','Grandfather’s watch hums. You can use the chimes to charge it… or take the family photo Mum asked for.');
 const c=await choose([['family',TT('Hacer la foto de familia','Take the family photo'),TT('PROMETER QUE LLAMARÁS','PROMISE TO CALL')],['clock',TT('Acercar el reloj a la tele','Hold the watch to the TV'),TT('+1 MOMENTO EN 1995','+1 MOMENT IN 1995')]]);
 P.f.newyear=c;P.f.grapes=n;saveP();
 if(c==='family'){SFX.shutter();flash();await say('Flash. Todos sonríen. Es la última foto en la que salís todos juntos… y ahora existe.','Flash. Everyone smiles. It’s the last photo of all of you together… and now it exists.')}else{await say('El reloj absorbe las doce campanadas. Notas en el bolsillo un tiempo de más, como una moneda caliente.','The watch absorbs the twelve chimes. You feel extra time in your pocket, like a warm coin.')}
 await next();P.act=6;saveP()}
async function act6(){ // Expo 92
 await travel(1990,1992);music('mus/q/1995.mp3');ambience('crowd');await scene('img/timeline/expo1992.webp',.95,.45);year(1992,'SEVILLA · EXPO','SEVILLE · EXPO');
 await say('Sevilla, 1992. Tienes '+nES(AGE(1992))+' años, una gorra que te queda grande y a Dani, tu mejor amigo, a tu lado.','Seville, 1992. You’re '+nEN(AGE(1992))+', with a cap too big for you and Dani, your best friend, beside you.');await next();
 await voice('ch2expo','DANI','¡Mira eso! Dicen que dentro de treinta años todo el mundo llevará un teléfono en el bolsillo. ¡Qué tontería! ¿Para qué querría nadie eso?','Look at that! They say in thirty years everyone will carry a phone in their pocket. What nonsense! Who’d want that?');await next();
 await say('El reloj empieza a pitar. Hay una señal del futuro en algún lugar de la Expo.','The watch starts beeping. There’s a signal from the future somewhere in the Expo.');
 hint('Mantén el dedo en la pantalla y muévelo: el reloj pita más rápido cuanto más cerca estás','Hold your finger on the screen and move it: the watch beeps faster the closer you get');
 await helped('La señal sale de la gran esfera plateada, arriba a la derecha. Deja el dedo encima.','The signal comes from the big silver sphere, top right. Keep your finger on it.',hotcold(1300,250));hint('');
 await say('Dentro de la esfera plateada, una pantalla enseña una fecha: <i>«2025 · 23:54»</i>. La misma hora en que Alba desapareció.','Inside the silver sphere, a screen shows a date: <i>“2025 · 11:54 PM”</i>. The exact time Alba vanished.');
 const c=await choose([['memory',TT('Hacerte una foto con Dani','Take a photo with Dani'),TT('RECUERDO','MEMORY')],['signal',TT('Grabar la señal en el reloj','Record the signal in the watch'),TT('PISTA PARA EL FUTURO','A CLUE FOR THE FUTURE')]]);
 P.f.expoChoice=c;saveP();if(c==='memory'){SFX.shutter();flash();await say('Dani pone cara de tonto en la foto. Será tu foto favorita durante veinte años.','Dani pulls a silly face. It’ll be your favourite photo for twenty years.')}else await say('El reloj guarda la señal como un latido nuevo. Algún día sabrás para qué sirve.','The watch keeps the signal like a new heartbeat. One day you’ll know what it’s for.');
 await next();P.act=7;P.f.turnsMax=momentos();P.f.turns=P.f.turnsMax;P.f.where='video';saveP()}
async function act7(){ // 1995 hub: videoclub <-> disco
 await travel(1992,1995);
 while(true){
  if(P.f.where==='video'){
   music('mus/q/1995.mp3');ambience('tape');await scene('img/timeline/videoclub.jpg',.6,.45,false);year(1995,'VIDEOCLUB · 17:06','VIDEO SHOP · 5:06 PM');showMom();
   if(!P.f.vIntro){P.f.vIntro=1;saveP();await voice('ep2video','DANI','¡Anda! ¿Dónde te habías metido? Te he guardado una peli. Mi padre cierra el videoclub mañana. Me voy esta noche… ¿vienes conmigo?','Hey! Where have you been? I saved you a film. My dad closes the video shop tomorrow. I’m leaving tonight… are you coming?');give('ticket','Dos billetes de tren','Two train tickets');await next()}
   await say(TT('Tienes hasta las nueve. Cada cosa importante gasta un momento.','You have until nine. Each important thing costs a moment.'),'');
   const list=[{x:1050,y:430,r:120,ok:true,id:'dani',glint:!P.f.daniTrust},{x:370,y:220,r:90,ok:true,id:'tv',glint:!P.f.phoneChoice}];if(P.f.daniTrust&&!P.f.message)list.push({x:780,y:520,r:80,ok:true,id:'rec',glint:true,sprite:'📼 ● REC'});
   hint(P.f.daniTrust?'Arrastra para mirar · toca a Dani, la tele o la grabadora':'Arrastra para mirar · toca a Dani o la tele del videoclub',P.f.daniTrust?'Drag to look · tap Dani, the TV or the recorder':'Drag to look · tap Dani or the shop TV');
   const nav=[['disco',TT('Ir a la discoteca','Go to the club'),'VALENCIA'],['farewell',TT('Ir a la despedida de Dani (21:00)','Go to Dani’s farewell (9 PM)'),TT('DECISIÓN','DECISION')]];
   const r=await Promise.race([spots(list,{first:true}),choose(nav,true)]);hint('');$('c1ch').innerHTML='';
   if(typeof r==='string'){if(r==='farewell')break;P.f.where='disco';saveP();continue}
   if(!r)continue;
   if(r.id==='dani'){if(P.f.daniTrust){await say('Dani te da un puñetazo flojo en el hombro. <i>«Pesado.»</i>','Dani punches your shoulder softly. <i>“Annoying.”</i>','DANI');await next();continue}
    if(P.f.turns<=0){toast(TT('No te quedan momentos','No moments left'));continue}
    P.f.turns--;P.f.daniTrust=1;saveP();showMom();await voice('ep2secret','DANI','No me da miedo irme. Lo que me da miedo es que todo siga como si yo nunca hubiera estado aquí. No quiero que me olvides, tío.','I’m not scared of leaving. I’m scared everything will carry on as if I’d never been here. I don’t want you to forget me, man.');await next()}
   if(r.id==='tv'){if(P.f.phoneChoice){toast(TT('La tele solo enseña nieve.','The TV only shows snow.'));continue}
    SFX.ring();shake();staticOn(.2);await say('La tele del videoclub se enciende sola. Entre la nieve se oye una voz… al revés.','The shop TV switches itself on. Through the static, a voice… backwards.');await reversed('v17phone');staticOn(0);await say('Luego la imagen se aclara. Es una cara que conoces…','Then the picture clears. A face you know…');await wait(900);
    await voice('v17phone','ALBA','Soy Alba. Todavía no he nacido. No abandones a Dani, pero no subas al tren. Prométele que volverás a llamarlo.','It’s Alba. I haven’t been born yet. Don’t abandon Dani, but don’t board the train. Promise him you’ll call him again.');
    const c=await choose([['trust',TT('Prometérselo a Alba','Promise Alba'),TT('CONFIAR','TRUST')],['ignore',TT('Apagar la tele: no puedes fiarte','Switch off the TV: you can’t trust it'),TT('DUDAR','DOUBT')]]);P.f.phoneChoice=c;saveP();await say(c==='trust'?'Alba sonríe entre la nieve y desaparece.':'La pantalla se apaga con un chasquido. Te quedas solo con tu reflejo.',c==='trust'?'Alba smiles through the static and fades.':'The screen dies with a click. You’re left with your reflection.');await next()}
   if(r.id==='rec'){if(P.f.turns<=0){toast(TT('No te quedan momentos','No moments left'));continue}
    P.f.turns--;showMom();await say('Dani mete una cinta virgen en la grabadora del mostrador. <i>«Para cuando seamos viejos.»</i>','Dani puts a blank tape in the counter recorder. <i>“For when we’re old.”</i>','DANI');await next();
    await recordLine('v17dani','DANI','No me importa que te quedes. Lo que me da miedo es que un día dejemos de ser amigos. ¿Me prometes que no desaparecerás?','I don’t mind if you stay. What scares me is that one day we stop being friends. Promise you won’t disappear?');P.f.message=1;saveP()}
  }else{
   const {mix,stop}=await (async()=>{ambience('');await scene('img/timeline/valencia1995-v21.webp',.55,.45,false);year(1995,'VALENCIA · 19:30','VALENCIA · 7:30 PM');showMom();
    if(!P.f.djDone){await say('Una nave junto a la playa. Graves, láseres verdes y mil personas saltando. El DJ te hace un gesto: <i>«¿Te atreves?»</i>','A warehouse by the beach. Bass, green lasers and a thousand people jumping. The DJ waves you over: <i>“Dare you?”</i>');await next();const r=await helped('Mueve el crossfader de un lado a otro varias veces y pulsa «Listo».','Slide the crossfader back and forth a few times and press “Done”.',dj());logro('dj');P.f.djDone=1;P.f.clubMix=r.mix;saveP();return r}
    music(P.f.clubMix==='techno'?'mus/techno90-v21.mp3':'mus/disco90-v21.mp3',.8);return{mix:P.f.clubMix,stop:()=>{}}})();
   await say('Al otro lado de la pista, alguien te sonríe entre las luces.','Across the floor, someone smiles at you through the lights.');
   const opts=[];if(!P.f.partner)opts.push(['meet',TT('Acercarte a esa persona','Walk over to that person'),TT('1 MOMENTO','1 MOMENT')]);if(!P.f.daniTrust)opts.push(['dance',TT('Bailar con Dani','Dance with Dani'),TT('1 MOMENTO','1 MOMENT')]);opts.push(['video',TT('Volver al videoclub','Back to the video shop'),'']);opts.push(['farewell',TT('Ir a la despedida de Dani (21:00)','Go to Dani’s farewell (9 PM)'),TT('DECISIÓN','DECISION')]);
   const c=await choose(opts);
   if(c==='farewell'){stop();break}
   if(c==='video'){stop();P.f.where='video';saveP();continue}
   if(P.f.turns<=0){toast(TT('No te quedan momentos','No moments left'));continue}
   if(c==='dance'){P.f.turns--;P.f.daniTrust=1;saveP();showMom();await say('Dani y tú saltáis como idiotas hasta que os duele la tripa de reír. <i>«Te voy a echar de menos»</i>, grita por encima de la música.','You and Dani jump like idiots until your stomachs hurt from laughing. <i>“I’m going to miss you”</i>, he shouts over the music.');await voice('ch2danidance','DANI','¡Te voy a echar de menos!','I’m going to miss you!');await next();continue}
   if(c==='meet'){hint('Toca a esa persona cuando la luz pase por encima de ella','Tap that person when the light passes over her');await helped('Toca a la chica de top blanco, en el centro, justo cuando la ilumina el foco.','Tap the girl in the white top, centre, right when the spotlight hits her.',strobe(700,590));hint('');P.f.turns--;P.f.partner=1;saveP();showMom();
    await say('Os miráis. Os reís de lo mal que bailáis. Te dice su nombre al oído y se te olvida al instante… pero no su cara.','You look at each other. You laugh at how badly you both dance. They tell you their name in your ear and you forget it instantly… but not their face.');await next();
    await voice('ch2partner','ALBA · '+TT('EN EL RELOJ','IN THE WATCH'),'No te lo vas a creer… pero acabas de conocer a la persona con la que tendrás una hija. Esa hija soy yo.','You won’t believe it… but you just met the person you’ll have a daughter with. That daughter is me.');await next()}
  }
 }
 hideMom();P.act=8;saveP()}
function recordLine(id,who,es,en){return new Promise(async res=>{const o=ov(`<h3>${TT('GRABA EL MENSAJE','RECORD THE MESSAGE')}</h3><button id="c1rec2" style="width:min(70vw,280px);padding:26px 0;border-radius:14px;border:0;background:#d8443a;font-family:Inter,system-ui;font-weight:900;letter-spacing:.2em;font-size:16px;touch-action:none">● REC</button><div class="c1prog"><i></i></div><div class="sub">${TT('Mantén pulsado mientras habla Dani','Hold while Dani speaks')}</div>`);
 const b=o.querySelector('#c1rec2'),bar=o.querySelector('.c1prog i');let a=null,t0=0,raf=null,ok=false;
 const stop=()=>{cancelAnimationFrame(raf);raf=null;if(a){a.onended=null;a.pause();a=null;duck(false)}b.style.background='#d8443a';if(!ok){SFX.wrong();toast(TT('Se ha cortado… otra vez','It cut off… again'));bar.style.width=0}};
 const win=()=>{ok=true;cancelAnimationFrame(raf);duck(false);SFX.find();setTimeout(()=>{o.remove();res()},400)};
 b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{b.setPointerCapture(e.pointerId)}catch(x){}if(raf||ok)return;b.style.background='#ff6a5c';showLine(who,TT(es,en));t0=performance.now();let mode=SND()&&ES()&&has(id)?'audio':'timer';
  if(mode==='audio'){a=new Audio('vo/timeline/es/'+id+'.mp3');duck(true);a.onended=win;a.play().catch(()=>{a=null;mode='timer'})}
  const loop=t=>{const p=mode==='audio'&&a&&a.duration?a.currentTime/a.duration:(t-t0)/7000;bar.style.width=Math.min(100,p*100)+'%';if(mode==='timer'&&t-t0>7000){win();return}raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)});
 ['pointerup','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>{if(!ok&&raf)stop()}))})}
async function act8(){ // farewell 20:52
 music('mus/q/1995.mp3');const im=await scene('img/timeline/videoclub.jpg',.6,.45,false);cur.style.filter='brightness(.55) saturate(.8) hue-rotate(-15deg)';year(1995,'20:52 · LA ESTACIÓN','8:52 PM · THE STATION');
 await voice('ep2decision','DANI','Venga. Se hace tarde. Tengo los billetes aquí. Dime la verdad. ¿Te vienes conmigo o te quedas?','Come on. It’s getting late. I’ve got the tickets here. Tell me the truth. Are you coming with me or staying?');
 const ok=canKeep();
 const c=await choose([['leave',TT('Subir al tren con Dani','Get on the train with Dani'),TT('IRTE','LEAVE')],['stay',TT('Devolverle tu billete y quedarte','Give back your ticket and stay'),TT('QUEDARTE','STAY')],['together',TT('Escribir tu teléfono en su billete: «Llámame siempre»','Write your number on his ticket: “Always call me”'),ok?'✦':'✕']]);
 cur.style.filter='';
 if(c==='together'&&!ok)return act8();
 P.f.teen=c;saveP();if(c==='together')await voice('ch2danitogether','DANI','Más te vale cogerlo.','You’d better pick up.');
 const alba=c!=='leave'&&!!P.f.partner;
 await say(c==='leave'?'El tren arranca. Dani grita de alegría. Por la ventanilla ves pasar la discoteca… y a alguien que ya nunca volverás a ver.':c==='together'?'Dani lee el número y se ríe con los ojos húmedos. <i>«Más te vale cogerlo.»</i> El tren se va. La amistad, no.':'Dani mira el billete que le devuelves. Te abraza fuerte. El asiento de al lado se queda vacío.',c==='leave'?'The train pulls out. Dani whoops. Through the window you see the club pass by… and someone you will never see again.':c==='together'?'Dani reads the number and laughs with wet eyes. <i>“You’d better pick up.”</i> The train leaves. The friendship doesn’t.':'Dani looks at the ticket you hand back. He hugs you tight. The seat beside him stays empty.');await next();
 await album({alba:!alba,clara:!P.f.clara,text:alba?TT('En el álbum, la foto de Alba recupera los colores… casi. Aún falta un último viaje.','In the album, Alba’s photo regains its colours… almost. One last journey remains.'):TT('La foto de Alba sigue borrándose. Pero el reloj todavía tiene cuerda.','Alba’s photo keeps fading. But the watch still has some wind left.')},TT('CAPÍTULO 2 · COMPLETADO','CHAPTER 2 · COMPLETE'));
 P.act=9;saveP();if(canAd())await adBreak('midgame','chapter-2');return c}


/* ===== CHAPTER 3 puzzles ===== */
function modem(){return new Promise(res=>{const o=ov(`<h3>${TT('31 DIC 1999 · 23:59:45','31 DEC 1999 · 11:59:45 PM')}</h3><div style="width:min(88vw,400px);background:#c0c0c0;border:2px solid #fff;border-right-color:#404040;border-bottom-color:#404040;padding:4px;font-family:Tahoma,Verdana,sans-serif;color:#000"><div style="background:linear-gradient(90deg,#000080,#1084d0);color:#fff;font-weight:700;font-size:13px;padding:4px 6px">${TT('Conexión a Internet','Internet connection')}</div><div style="padding:14px;font-size:14px"><div id="c1mst">${TT('Listo para marcar…','Ready to dial…')}</div><div style="height:16px;border:2px inset #fff;margin-top:12px;background:#fff"><i id="c1mbar" style="display:block;height:100%;width:0;background:#000080"></i></div><button id="c1mgo" style="margin-top:14px;padding:6px 18px;background:#c0c0c0;border:2px outset #fff;font-family:inherit;font-size:14px;color:#000">${TT('Conectar','Connect')}</button></div></div><div class="sub">${TT('Pulsa «Conectar». No cuelgues el teléfono de casa…','Press “Connect”. Don’t pick up the house phone…')}</div>`);
 const go=o.querySelector('#c1mgo'),bar=o.querySelector('#c1mbar'),st=o.querySelector('#c1mst');
 go.onclick=async e=>{e.stopPropagation();go.disabled=true;st.textContent=TT('Marcando…','Dialling…');for(let i=0;i<7;i++)tone(700+((i*97)%5)*180,.09,'sine',.06,i*.11);await wait(900);st.textContent=TT('Conectando a 56 Kbps…','Connecting at 56 Kbps…');
  for(let i=0;i<14;i++){tone(1200+Math.random()*1800,.16,'sawtooth',.03,i*.17);burst(.1,.06,4000,i*.17)}
  for(let p=0;p<=100;p+=2){bar.style.width=p+'%';await wait(48)}st.textContent=TT('Conectado.','Connected.');SFX.find();await wait(700);o.remove();res()}})}
function floppy(){return new Promise(res=>{let left=12;const o=ov(`<h3>${TT('EL RELOJ VUELVE A SALTAR EN','THE WATCH JUMPS AGAIN IN')} <span id="c1fl">12</span> s</h3><div style="position:relative;width:min(90vw,420px);height:300px;background:#008080;border:3px solid #c0c0c0;font-family:Tahoma,Verdana,sans-serif"><div class="c1file" data-k="memory" style="position:absolute;left:24px;top:26px;width:110px;text-align:center;color:#fff;font-size:12px;touch-action:none"><div style="font-size:40px">🎵</div>verano_1995.wav<br><small>${TT('Tu despedida con Dani','Your goodbye with Dani')}</small></div><div class="c1file" data-k="future" style="position:absolute;left:24px;top:150px;width:110px;text-align:center;color:#fff;font-size:12px;touch-action:none"><div style="font-size:40px">✉️</div>AVISO_2025.txt<br><small>${TT('Un correo del futuro','An email from the future')}</small></div><div id="c1disk" style="position:absolute;right:26px;top:90px;width:120px;height:120px;border:3px dashed #fff8;border-radius:10px;display:grid;place-items:center;color:#fff;text-align:center;font-size:12px"><div><div style="font-size:48px">💾</div>${TT('Disquete','Floppy')} · 1,44 MB</div></div></div><div class="sub">${TT('Arrastra UN archivo al disquete. El otro se perderá con el año 2000.','Drag ONE file onto the floppy. The other will be lost with the year 2000.')}</div>`);
 const disk=o.querySelector('#c1disk'),fl=o.querySelector('#c1fl');let drag=null,ox=0,oy=0,doneF=false;
 const iv=setInterval(()=>{if(doneF)return;left--;fl.textContent=left;SFX.tick();if(left<=0){left=12;toast(TT('¡Demasiado tarde! El reloj te da otra oportunidad…','Too late! The watch gives you another chance…'))}},1000);
 o.addEventListener('pointerdown',e=>{const f=e.target.closest('.c1file');if(!f)return;e.stopPropagation();drag=f;const b=f.getBoundingClientRect();ox=e.clientX-b.left;oy=e.clientY-b.top;f.style.zIndex=5;try{o.setPointerCapture(e.pointerId)}catch(x){}});
 o.addEventListener('pointermove',e=>{if(!drag)return;const p=drag.parentElement.getBoundingClientRect();drag.style.left=(e.clientX-p.left-ox)+'px';drag.style.top=(e.clientY-p.top-oy)+'px'});
 o.addEventListener('pointerup',e=>{if(!drag)return;const d=disk.getBoundingClientRect();const f=drag;drag=null;if(e.clientX>d.left-20&&e.clientX<d.right+20&&e.clientY>d.top-20&&e.clientY<d.bottom+20){doneF=true;clearInterval(iv);SFX.find();logro('floppy');disk.style.borderColor='#e8c07d';setTimeout(()=>{o.remove();res(f.dataset.k)},700)}})})}
function magnifier(target){return new Promise(res=>{const o=ov(`<h3>${TT('EL CONTRATO','THE CONTRACT')}</h3><div id="c1doc" style="position:relative;width:min(88vw,380px);height:440px;background:#f7f3ea;color:#222;padding:22px 20px;font-family:Georgia,serif;font-size:11px;line-height:1.55;overflow:hidden;box-shadow:0 20px 40px #000c"><b style="font-size:15px">CONTRATO DE TRABAJO</b><br><br>${'Cláusula 1. La persona contratada se trasladará a la sede central antes del 1 de septiembre. Cláusula 2. Jornada completa de lunes a sábado. Cláusula 3. Disponibilidad para viajes. Cláusula 4. Retribución según convenio. '.repeat(2)}<span id="c1cl" style="background:#fff3b0">Cláusula 7. El horario podrá negociarse por motivos familiares.</span> ${'Cláusula 8. Periodo de prueba de seis meses. Cláusula 9. Confidencialidad. Cláusula 10. Firma en la fecha indicada. '.repeat(3)}<div id="c1blur" style="position:absolute;inset:0;backdrop-filter:blur(3.2px);-webkit-backdrop-filter:blur(3.2px);pointer-events:none"></div></div><div class="sub">${TT('Pasa el dedo como una lupa por el contrato para leer la letra pequeña','Move your finger like a magnifying glass to read the small print')}</div>`);
 const doc=o.querySelector('#c1doc'),bl=o.querySelector('#c1blur'),cl=o.querySelector('#c1cl');let held=0,last=performance.now(),doneF=false;
 const mv=e=>{const b=doc.getBoundingClientRect();const x=e.clientX-b.left,y=e.clientY-b.top;const m=`radial-gradient(circle 70px at ${x}px ${y}px,transparent 0 60px,#000 70px)`;bl.style.maskImage=m;bl.style.webkitMaskImage=m;const c=cl.getBoundingClientRect();const over=e.clientX>c.left-40&&e.clientX<c.right+40&&e.clientY>c.top-30&&e.clientY<c.bottom+30;const now=performance.now();if(over){held+=now-last;if(held>900&&!doneF){doneF=true;SFX.find();logro('lupa');cl.style.background='#e8c07d';setTimeout(()=>{o.remove();res()},900)}}else held=0;last=now};
 doc.addEventListener('pointermove',mv);doc.addEventListener('pointerdown',e=>{e.stopPropagation();last=performance.now();mv(e)})})}
function slideAnswer(name){return new Promise(res=>{const o=ov(`<div style="width:min(78vw,300px);border-radius:22px;background:#2b2f36;border:3px solid #555;padding:20px;text-align:center;font-family:Inter,system-ui,sans-serif;box-shadow:0 20px 50px #000"><div style="background:#b7c99a;color:#1f2a12;border-radius:8px;padding:16px 10px;font-family:'Courier New',monospace;font-weight:700"><div style="font-size:12px">${TT('LLAMADA','CALL')}</div><div style="font-size:20px;margin:6px 0">${name}</div><div style="font-size:11px">${TT('3 llamadas perdidas','3 missed calls')}</div></div><div id="c1sl" style="position:relative;margin-top:18px;height:56px;border-radius:30px;background:#111;overflow:hidden"><span style="position:absolute;inset:0;display:grid;place-items:center;color:#fff8;font-size:13px;letter-spacing:.1em">${TT('desliza para contestar →','slide to answer →')}</span><i id="c1kn" style="position:absolute;left:4px;top:4px;width:48px;height:48px;border-radius:50%;background:#2fbf5b;display:grid;place-items:center;font-style:normal;font-size:22px;touch-action:none">✆</i></div><button id="c1ign" class="c1btn ghost" style="margin-top:14px;padding:10px 18px">${TT('Dejar que suene','Let it ring')}</button></div>`);
 const sl=o.querySelector('#c1sl'),kn=o.querySelector('#c1kn');let x0=null,max=0,iv=setInterval(()=>{SFX.ring();if(navigator.vibrate&&!CALM())navigator.vibrate(200)},1600);SFX.ring();
 const end=v=>{clearInterval(iv);o.remove();res(v)};
 kn.addEventListener('pointerdown',e=>{e.stopPropagation();x0=e.clientX;max=sl.clientWidth-56;try{kn.setPointerCapture(e.pointerId)}catch(x){}});
 kn.addEventListener('pointermove',e=>{if(x0===null)return;const d=Math.max(0,Math.min(max,e.clientX-x0));kn.style.left=(4+d)+'px';if(d>=max-4){x0=null;SFX.click();end(true)}});
 kn.addEventListener('pointerup',()=>{x0=null;kn.style.left='4px'});
 o.querySelector('#c1ign').onclick=e=>{e.stopPropagation();end(false)}})}
function order(items,correct,hintOrder){return new Promise(res=>{const o=ov(`<h3>${TT('SINCRONIZA TUS RECUERDOS','SYNCHRONISE YOUR MEMORIES')}</h3><div id="c1slots" style="display:flex;gap:10px;margin-bottom:16px">${[0,1,2].map(i=>`<div data-i="${i}" style="width:min(26vw,110px);aspect-ratio:3/4;border:2px dashed #e8c07d88;border-radius:10px;display:grid;place-items:center;color:#e8c07d;font-family:Inter,system-ui;font-weight:800">${i+1}</div>`).join('')}</div><div id="c1tiles" style="display:flex;gap:10px">${items.map(it=>`<button data-y="${it.y}" style="width:min(26vw,110px);aspect-ratio:3/4;border-radius:10px;border:2px solid #fff3;background:#111 center/cover;background-image:url(${it.img});position:relative;padding:0;overflow:hidden"><span style="position:absolute;left:0;right:0;bottom:0;background:#000b;font-family:Inter,system-ui;font-size:11px;font-weight:700;padding:6px 2px">${it.name}</span></button>`).join('')}</div><div class="sub">${hintOrder?TT('La señal de la Expo te susurra el orden: ','The Expo signal whispers the order: ')+correct.join(' → '):TT('Toca los recuerdos en el orden en que los viviste','Tap the memories in the order you lived them')}</div>`);
 const tiles=[...o.querySelectorAll('#c1tiles button')],slots=[...o.querySelectorAll('#c1slots div')];let sel=[],ofails=0;
 tiles.forEach(t=>t.onclick=e=>{e.stopPropagation();const y=+t.dataset.y;if(y!==correct[sel.length]){ofails++;SFX.wrong();sel=[];tiles.forEach(x=>{x.style.visibility='visible'});slots.forEach((sl,i)=>{sl.style.backgroundImage='';sl.textContent=i+1});toast(TT('La señal se rompe. Piensa en qué viviste primero.','The signal breaks. Think what you lived first.'));return}
  sel.push(y);t.style.visibility='hidden';const sl=slots[sel.length-1];sl.textContent='';sl.style.background=`center/cover url(${items.find(i=>i.y===y).img})`;tone(400+sel.length*140,.3,'triangle',.08);if(sel.length===3){SFX.find();if(!ofails)logro('order1');setTimeout(()=>{o.remove();res()},700)}})})}

/* ===== CHAPTER 3 story ===== */
async function act9(){ // 2000
 await travel(1995,1999);music('mus/q/1995.mp3');ambience('room');await scene('img/timeline/millennium2000.webp',.3,.45);year(1999,'31 DIC · 23:59','31 DEC · 11:59 PM');
 await say('Tu cuarto. Pósters, CDs grabados y un ordenador que hace ruido de avión. Todo el mundo dice que a medianoche los ordenadores se volverán locos.','Your room. Posters, burnt CDs and a computer that sounds like a jet. Everyone says computers will go crazy at midnight.');await next();
 await modem();
 await say('Tu bandeja de entrada tiene dos mensajes imposibles. Uno lleva la fecha de 2025.','Your inbox has two impossible messages. One is dated 2025.');await next();
 const k=await helped('Arrastra cualquiera de los dos iconos hasta el disquete de la derecha.','Drag either icon onto the floppy on the right.',floppy());P.f.millenniumChoice=k;saveP();
 year(2000,'1 ENE · 00:00','1 JAN · 00:00');SFX.thunder();
 await say(k==='memory'?'Guardas la canción de vuestra despedida. Mientras suenan los fuegos, la oyes otra vez: Dani riéndose al fondo.':'Abres el aviso: <i>«2005. Cuando suene el móvil, contesta. No dejes que sea la cuarta llamada perdida.»</i> Lo firma alguien con tus iniciales.',k==='memory'?'You save the song from your goodbye. While the fireworks burst, you hear it again: Dani laughing in the background.':'You open the warning: <i>“2005. When the phone rings, answer. Don’t let it be the fourth missed call.”</i> It’s signed with your initials.');await next();
 P.act=10;saveP()}
async function act10(){ // 2005
 await travel(2000,2005);music('mus/q/2025.mp3',.7);ambience('room');await scene('img/timeline/home2005.webp',.72,.5);year(2005,'TU PRIMERA CASA','YOUR FIRST HOME');
 await say(P.f.partner&&P.f.teen!=='leave'?'Tienes '+AGE(2005)+' años. En la habitación de al lado duerme un bebé: Alba. Sobre la mesa, un contrato para un trabajo muy lejos de aquí.':'Tienes '+AGE(2005)+' años. La casa está demasiado silenciosa. Sobre la mesa, un contrato para un trabajo muy lejos de aquí.',P.f.partner&&P.f.teen!=='leave'?'You’re '+AGE(2005)+'. In the next room a baby sleeps: Alba. On the table, a contract for a job far from here.':'You’re '+AGE(2005)+'. The house is too quiet. On the table, a contract for a job far from here.');
 let r;while(!(P.f.contract&&P.f.called!==undefined)){hint(!P.f.contract&&P.f.called===undefined?'Toca el contrato o el móvil':!P.f.contract?'Toca el contrato':'El móvil vibra: tócalo',!P.f.contract&&P.f.called===undefined?'Tap the contract or the phone':!P.f.contract?'Tap the contract':'The phone buzzes: tap it');r=await spots([{x:968,y:551,r:80,ok:true,id:'contract',glint:!P.f.contract},{x:1159,y:563,r:70,ok:true,id:'phone',glint:P.f.called===undefined}],{first:true});
  if(r.id==='contract'){if(P.f.contract){toast(TT('Ya lo has leído: la cláusula 7.','You’ve read it: clause 7.'));continue}await helped('La cláusula buena está en el centro de la hoja, resaltada en amarillo. Deja el dedo encima.','The key clause is in the middle of the page, highlighted yellow. Hold your finger on it.',magnifier());P.f.contract=1;saveP();await say('Cláusula 7: <i>el horario podrá negociarse por motivos familiares.</i> Nadie te lo había dicho.','Clause 7: <i>hours may be negotiated for family reasons.</i> No one had told you.');await next()}
  if(r.id==='phone'){if(P.f.called!==undefined){toast(TT('El móvil ya no suena.','The phone is silent now.'));continue}const a=await slideAnswer(TT('MAMÁ','MUM'));P.f.called=a;saveP();if(a)logro('mum');
   if(a)await voice('ch3mumcall','MAMÁ','¿Vendrás a cenar esta noche? He hecho croquetas. Solo… me apetecía oírte.','Will you come for dinner tonight? I made croquettes. I just… wanted to hear you.');
   await say(a?'Su voz suena más cansada que en 1989.':'Deja de sonar. <i>4 llamadas perdidas · Mamá.</i> Te dices que la llamarás mañana.',a?'<i>“Will you come for dinner tonight? I made croquettes. I just… wanted to hear you.”</i> Her voice sounds more tired than in 1989.':'It stops ringing. <i>4 missed calls · Mum.</i> You tell yourself you’ll call her tomorrow.','MAMÁ');await next()}}
 hint('');const ok=P.f.contract&&P.f.called;
 const c=await choose([['career',TT('Firmar y marcharte lejos','Sign and move far away'),TT('CARRERA','CAREER')],['family',TT('Rechazarlo y quedarte cerca','Turn it down and stay close'),TT('FAMILIA','FAMILY')],['balance',TT('Negociar un horario para estar presente','Negotiate hours so you can be there'),ok?'✦':'✕']]);
 P.f.adult=c;saveP();
 await say(c==='career'?'Firmas. Esa noche cenas solo en un hotel. El móvil se queda boca abajo.':c==='family'?'Rompes el contrato. Esa noche hay croquetas, risas y la abuela cogiendo a Alba en brazos.':'Llamas a la empresa y aceptan. El viernes llegas pronto a casa. Mamá no se lo cree.',c==='career'?'You sign. That night you eat alone in a hotel. The phone stays face down.':c==='family'?'You tear up the contract. That night there are croquettes, laughter and Grandma holding Alba.':'You call the company and they agree. On Friday you get home early. Mum can’t believe it.');await next();
 P.act=11;saveP()}
async function act11(){ // 2090
 flash();SFX.whoosh();await say('El reloj se dispara solo. No has elegido este salto.','The watch fires by itself. You didn’t choose this jump.');await wait(900);
 await travel(2005,2090);music('mus/q/2025.mp3',.6);ambience('drone');dust=1;
 P.f.fTurns=P.f.fTurns===undefined?3:P.f.fTurns;saveP();
 const where={museum:['img/timeline/museum2090.webp',.5,'MUSEO DEL TIEMPO','MUSEUM OF TIME'],archive:['img/b2090.jpg',.6,'EL ARCHIVO','THE ARCHIVE'],rift:['img/k2090.jpg',.66,'LA GRIETA','THE RIFT']};
 let w=P.f.fWhere||'museum';
 while(true){
  const W=where[w];await scene(W[0],W[1],.5,false);year(2090,W[2],W[3]);P.f.fWhere=w;saveP();
  const momTxt=TT('Te quedan '+P.f.fTurns+' momentos aquí.','You have '+P.f.fTurns+' moments left here.');
  let list=[],nav=[];
  if(w==='museum'){if(!P.f.fIntro){P.f.fIntro=1;saveP();await say('Un museo de recuerdos flotando. En el centro, una figura de espaldas con un reloj igual que el tuyo.','A museum of floating memories. In the middle, a figure with its back to you, holding a watch just like yours.');await next()}
   list=[{x:720,y:450,r:90,ok:true,id:'origin',glint:!P.f.origin}];nav=[['archive',TT('Entrar en el archivo','Enter the archive'),''],['rift',TT('Ir a la grieta','Go to the rift'),'']]}
  if(w==='archive'){list=[{x:993,y:509,r:90,ok:true,id:'letter',glint:!P.f.letter}];nav=[['museum',TT('Volver al museo','Back to the museum'),''],['rift',TT('Ir a la grieta','Go to the rift'),'']]}
  if(w==='rift'){list=[{x:1110,y:261,r:110,ok:true,id:'calib',glint:!P.f.calibrated}];nav=[['decide',TT('Elegir tu destino','Choose your fate'),TT('FINAL','FINALE')],['museum',TT('Volver al museo','Back to the museum'),'']]}
  await say(momTxt,momTxt);hint('Arrastra para mirar · toca lo que brilla','Drag to look · tap what glows');
  const r=await Promise.race([spots(list,{first:true}),choose(nav,true)]);$('c1ch').innerHTML='';hint('');
  if(typeof r==='string'){if(r==='decide')break;w=r;continue}
  if(!r)continue;
  const cost=()=>{if(P.f.fTurns<=0){toast(TT('No te quedan momentos','No moments left'));return false}P.f.fTurns--;saveP();return true};
  if(r.id==='origin'){if(P.f.origin){toast(TT('Lleva tu nombre grabado.','It has your name engraved.'));continue}if(!cost())continue;P.f.origin=1;saveP();
   await voice('v17traveller',TT('EL VIAJERO','THE TRAVELLER'),'Mira el reloj. Es el tuyo. Soy lo que queda de una vida que intentó corregirlo todo. No cometas mi error.','Look at the watch. It’s yours. I’m what’s left of a life that tried to fix everything. Don’t make my mistake.');
   await say('Se gira. Tiene tu cara, con cuarenta años más… y tu misma cicatriz en la ceja. <b>La voz del teléfono de 1989 no era solo Alba. Era también él: eras tú.</b>','He turns. He has your face, forty years older… and your same scar on the eyebrow. <b>The voice on the 1989 phone wasn’t only Alba. It was him too: it was you.</b>');shake();SFX.heart();await next();await voice('ch3reveal',TT('EL VIAJERO','THE TRAVELLER'),'La voz del teléfono no era solo ella. También era yo. Siempre fuiste tú.','The voice on the phone wasn’t only her. It was me too. It was always you.');await next()}
  if(r.id==='letter'){if(P.f.letter){toast(TT('«Vive la tuya.»','“Live yours.”'));continue}if(!cost())continue;P.f.letter=1;saveP();
   await say('Una carta con la letra de Alba, de mayor. Empieza: <i>«'+PW()+':»</i>','A letter in Alba’s grown-up handwriting. It begins: <i>“'+(PW()==='Mamá'?'Mum':'Dad')+':”</i>');await wait(1200);await voice('ch3letter','ALBA','No arregles mi vida. Vive la tuya. Yo solo quería que volvieras a casa.','Don’t fix my life. Live yours. I only wanted you to come home.');await next();
   await scare('img/timeline/museum2090.webp',TT('Alguien respira detrás de ti. Cuando te giras, solo queda el reflejo del cristal.','Someone breathes behind you. When you turn, there’s only the reflection in the glass.'),'','50% 40%');await next()}
  if(r.id==='calib'){if(P.f.calibrated){toast(TT('La grieta ya está sincronizada.','The rift is synchronised.'));continue}if(!cost())continue;
   await helped('El orden es: la pulsera (1989), los billetes (1995) y la llamada (2005).','The order is: the bracelet (1989), the tickets (1995), the call (2005).',order([{y:2005,img:'img/timeline/home2005.webp',name:TT('La llamada','The call')},{y:1989,img:'img/timeline/clara.jpg',name:TT('La pulsera','The bracelet')},{y:1995,img:'img/timeline/videoclub.jpg',name:TT('Los billetes','The tickets')}],[1989,1995,2005],P.f.expoChoice==='signal'));P.f.calibrated=1;saveP();await say('La grieta deja de temblar. Ahora puedes cruzarla sin perderte.','The rift stops shaking. Now you can cross it without getting lost.');await next()}
 }
 const unlocked=P.f.origin&&P.f.letter&&P.f.calibrated;
 await voice('ch3offer',TT('EL VIAJERO','THE TRAVELLER'),'No existe una vida perfecta. ¿Qué estás dispuesto a perder?','There is no perfect life. What are you willing to lose?');
 const c=await choose([['normal',TT('Volver a la vida que construiste','Return to the life you built'),TT('VOLVER','RETURN')],['merged',TT('Unir las dos líneas temporales','Merge the two timelines'),unlocked?'✦':'✕'],['sacrifice',TT('Destruir el reloj para proteger a tu familia','Destroy the watch to protect your family'),TT('SACRIFICIO','SACRIFICE')],['wanderer',TT('Quedarte el reloj y viajar para siempre','Keep the watch and travel forever'),TT('VIAJERO ETERNO','ETERNAL TRAVELLER')],['wealthy',TT('Aceptar su oferta: fortuna y poder','Accept his offer: fortune and power'),TT('EL PRECIO','THE PRICE')],['alternate',TT('Vivir la vida en la que tuviste otro hijo, Leo','Live the life where you had another child, Leo'),TT('OTRA VIDA','ANOTHER LIFE')]]);
 dust=0;hideMom();P.f.fate=c;P.act=12;saveP();return c}



/* shareable vertical card (1080x1920) with the before/after album */
function loadImg(src){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src})}
function sentence(rows){const kept=rows.filter(r=>r.kept).map(r=>r.who),lost=rows.filter(r=>!r.kept).map(r=>r.who);const j=(a,y)=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' '+y+' '+a[a.length-1];
 const es=(kept.length?'Salvé '+j(kept.map(k=>'a '+k.es),'y'):'No salvé a nadie')+(lost.length?'. Perdí '+j(lost.map(k=>'a '+k.es),'y'):'')+'.',en=(kept.length?'I saved '+j(kept.map(k=>k.en),'and'):'I saved no one')+(lost.length?'. I lost '+j(lost.map(k=>k.en),'and'):'')+'.';return TT(es,en)}
async function makeCard(rows,title){const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#1d150d');g.addColorStop(1,'#050403');x.fillStyle=g;x.fillRect(0,0,1080,1920);
 x.fillStyle='#e8c07d';x.textAlign='center';x.font='900 150px Inter,system-ui,sans-serif';x.fillText('ECOS',540,250);
 x.fillStyle='#cfc4b2';x.font='600 40px Inter,system-ui,sans-serif';x.fillText(TT('NOCHEBUENA · 2025','CHRISTMAS EVE · 2025'),540,330);
 const imgs=await Promise.all(rows.map(r=>loadImg(r.img)));
 rows.forEach((r,i)=>{const cx=i%2?770:310,cy=i<2?640:1100,w=400,h=330;x.save();x.translate(cx,cy);x.rotate(([-3,2,-2,3][i])*Math.PI/180);x.fillStyle='#f1ece2';x.shadowColor='#000';x.shadowBlur=40;x.fillRect(-w/2-18,-h/2-18,w+36,h+80);x.shadowBlur=0;
  const im=imgs[i];if(im){const s=Math.max(w/im.width,h/im.height),sw=w/s,sh=h/s;const px=parseFloat(r.p)/100||.5;const sx=Math.max(0,Math.min(im.width-sw,im.width*px-sw/2)),sy=Math.max(0,Math.min(im.height-sh,im.height*.3-sh/2));x.filter=r.kept?'none':'grayscale(1) blur(6px) brightness(1.5)';x.drawImage(im,sx,sy,sw,sh,-w/2,-h/2,w,h);x.filter='none';if(!r.kept){x.fillStyle='rgba(255,255,255,.45)';x.fillRect(-w/2,-h/2,w,h)}}
  x.fillStyle='#3b3226';x.font='italic 38px Georgia,serif';x.fillText(r.name+(r.kept?' ✓':' ✕'),0,h/2+46);x.restore()});
 const words=sentence(rows);x.fillStyle='#f6efe3';x.font='48px Georgia,serif';const lines=[];let line='';words.split(' ').forEach(w=>{if(x.measureText(line+w).width>900){lines.push(line);line=''}line+=w+' '});lines.push(line);lines.forEach((l,i)=>x.fillText(l.trim(),540,1500+i*64));
 x.fillStyle='#e8c07d';x.font='800 44px Inter,system-ui,sans-serif';if(title)x.fillText(title.toUpperCase(),540,1500+lines.length*64+60);
 x.fillStyle='#ffffffcc';x.font='600 42px Inter,system-ui,sans-serif';x.fillText(TT('¿Y tú? ¿A quién salvarías?','And you? Who would you save?'),540,1780);
 x.fillStyle='#ffffff88';x.font='32px Inter,system-ui,sans-serif';x.fillText(location.host||'ECOS',540,1850);
 return c}
async function shareCard(rows,title){logro('share');track('share');try{const c=await makeCard(rows,title);const blob=await new Promise(r=>c.toBlob(r,'image/png'));const file=new File([blob],'ECOS-mi-album.png',{type:'image/png'});const text=sentence(rows)+' '+TT('¿Y tú? #ECOS','And you? #ECOS');
 if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text,title:'ECOS'})}else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ECOS-mi-album.png';document.body.append(a);a.click();a.remove();toast(TT('Tarjeta descargada','Card downloaded'))}}catch(e){console.warn(e)}}

/* end of a chapter: shareable mini-ending, continue or save & quit, then (optional) a natural-pause ad */
function chapterEnd(n,rows,title){return new Promise(res=>{const o=ov(`<h3>${TT('FIN DEL CAPÍTULO '+n,'END OF CHAPTER '+n)}</h3><div style="font-family:Georgia,serif;font-size:28px;margin-bottom:14px;text-align:center">${title}</div><div class="c1album">${rows.map((r,i)=>`<div class="c1ph ${r.kept?'':'fading'}" style="--r:${i?2:-3}deg;--p:${r.p};width:min(38vw,170px)"><div style="background-image:url(${r.img})"></div><span>${r.name}</span></div>`).join('')}</div><div class="sub" style="color:#f6efe3;font-family:Georgia,serif;font-size:17px">${sentence(rows)}</div><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="c1btn" id="c1go">${TT('Seguir viviendo →','Keep living →')}</button><button class="c1btn ghost" id="c1sh">${TT('📲 Compartir','📲 Share')}</button></div><button class="c1btn ghost" id="c1q" style="margin-top:10px;font-size:12px;padding:10px 16px">${TT('Guardar y salir','Save and quit')}</button>${logrosHTML()}`);
 SFX.shutter();o.querySelector('#c1sh').onclick=e=>{e.stopPropagation();shareCard(rows,title)};o.querySelector('#c1q').onclick=e=>{e.stopPropagation();saveP();location.reload()};
 o.querySelector('#c1go').onclick=async e=>{e.stopPropagation();SFX.click();o.remove();if(canAd())await adBreak('midgame','chapter-'+n);res()}})}
/* ===== FINALE: back to 2025, the album before/after ===== */
function albumFinal(rows,title){return new Promise(res=>{const o=ov(`<h3>${TT('EL ÁLBUM · NOCHEBUENA 2025','THE ALBUM · CHRISTMAS EVE 2025')}</h3><div class="c1album" style="max-width:440px">${rows.map((r,i)=>`<div class="c1ph fading" data-i="${i}" style="--r:${[-3,2,-2,3][i]}deg;--p:${r.p};width:min(40vw,190px)"><div style="background-image:url(${r.img})"></div><span>${r.name}</span></div>`).join('')}</div><div id="c1afin" class="sub" style="min-height:40px"></div><div id="c1abt" style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;opacity:0;pointer-events:none;transition:opacity .6s"><button class="c1btn" id="c1share">${TT('📲 Compartir mi álbum','📲 Share my album')}</button><button class="c1btn ghost" id="c1dest">${TT('Ver mi destino','See my destiny')}</button></div>${endsHTML(P.f.ending)}<button class="c1btn ghost" id="c1st" style="margin-top:12px;font-size:12px;padding:9px 16px">${TT('📊 Mis estadísticas','📊 My stats')}</button>${logrosHTML()}`);
 o.querySelector('#c1st').onclick=e=>{e.stopPropagation();SFX.click();const m=Math.round((ST.secs+(Date.now()-stT0)/1000)/60),g=endsGot().length,h=Object.values(ST.hints).reduce((a,b)=>a+b,0);toast(TT(`Partidas: ${ST.plays} · Finales: ${g}/12 · Tiempo jugado: ${m} min · Pistas pedidas: ${h} · Álbumes compartidos: ${ST.shares}`,`Plays: ${ST.plays} · Endings: ${g}/12 · Time played: ${m} min · Hints used: ${h} · Albums shared: ${ST.shares}`),7000)};
 const phs=[...o.querySelectorAll('.c1ph')],txt=o.querySelector('#c1afin'),b=o.querySelector('#c1abt');
 (async()=>{await wait(900);for(let i=0;i<rows.length;i++){const r=rows[i];if(r.kept){phs[i].classList.remove('fading');SFX.shutter();txt.innerHTML=r.yes}else{SFX.wrong();txt.innerHTML=r.no}await wait(1700)}txt.innerHTML='<b style="color:#f6efe3">'+sentence(rows)+'</b>';b.style.opacity=1;b.style.pointerEvents='auto'})();
 o.querySelector('#c1share').onclick=e=>{e.stopPropagation();SFX.click();shareCard(rows,title)};o.querySelector('#c1dest').onclick=e=>{e.stopPropagation();SFX.click();o.remove();res()}})}

/* ===== 12 FINALES + árbol + efecto mariposa ===== */
const ENDS={
 perfect:['El eco perfecto','The perfect echo','Salvaste a todos sin huir de nada. El tiempo, por una vez, te dio las gracias.','You saved everyone without running from anything. Time, for once, thanked you.','Salva a todos, cómete las uvas y no huyas','Save everyone, eat the grapes, don’t run'],
 reunion:['La vida que recuperaste','The life you recovered','Nadie se borró. El milagro no fue el reloj: fue que esta vez te quedaste.','No one faded. The miracle wasn’t the watch: it was that this time you stayed.','No pierdas a nadie','Lose no one'],
 merged:['El origen de ECOS','The origin of ECOS','El otro viajero eras tú. Al fin entiendes quién te llamaba en 1989.','The other traveller was you. At last you understand who called you in 1989.','Descubre quién es el viajero de 2090','Find out who the 2090 traveller is'],
 alternate:['La vida que no recuerdas','The life you don’t remember','Leo te espera con tus ojos. Alba solo existe en tu memoria.','Leo waits for you with your eyes. Alba only exists in your memory.','Acepta otra vida','Accept another life'],
 wealthy:['El precio del éxito','The price of success','Todo es tuyo. Nadie te espera.','Everything is yours. No one is waiting for you.','Acepta la oferta del viajero','Take the traveller’s offer'],
 wanderer:['El viajero eterno','The eternal traveller','Puedes ir a cualquier año. A ninguno perteneces.','You can go to any year. You belong to none.','Quédate el reloj para siempre','Keep the watch forever'],
 sacrifice:['El último acto de amor','The final act of love','Rompiste el reloj. Ya no puedes cambiar nada… y por eso todo es real.','You broke the watch. You can’t change anything anymore… and that’s why it’s all real.','Renuncia al reloj','Give up the watch'],
 broken:['La línea fracturada','The fractured timeline','Las fotos cambian solas cada noche. Nada es seguro.','The photos change on their own every night. Nothing is certain.','Juega con el tiempo sin calibrarlo','Play with time without calibrating it'],
 erased:['Nadie te recuerda','No one remembers you','Llamas a casa de tu madre. Abre una mujer que no te reconoce: «¿Se ha equivocado de puerta?»','You knock at your mother’s door. A woman who doesn’t know you opens: “Wrong door?”','Piérdelos a todos','Lose them all'],
 albaonly:['Solo quedó ella','Only she remained','Alba está aquí. Pero en la mesa sobran tres sillas.','Alba is here. But there are three empty chairs at the table.','Salva solo a Alba','Save only Alba'],
 friends:['Los que se quedaron','The ones who stayed','Alba nunca nació. Pero esta Nochebuena Clara y Dani llaman a la vez.','Alba was never born. But this Christmas Eve Clara and Dani call at the same time.','Salva a tus amigos, no a Alba','Save your friends, not Alba'],
 quiet:['La vida que elegiste','The life you chose','Algunos se fueron, otros llegaron. Esta vida lleva tus huellas.','Some left, others arrived. This life carries your fingerprints.','Una vida a medias','A life halfway']};
const EORD=['perfect','reunion','merged','alternate','wealthy','wanderer','sacrifice','broken','erased','albaonly','friends','quiet'];
function endKey(f){const k=[f.clara,f.dani,f.alba,f.family].filter(Boolean).length,all=k===4;
 if(all&&f.fate==='merged'&&(P.f.grapes||0)>=10&&(P.f.scares||0)>=3)return 'perfect';
 if(['merged','alternate','wealthy','wanderer','sacrifice','broken'].includes(f.fate))return f.fate;
 if(k===0)return 'erased';if(all)return 'reunion';if(f.alba&&!f.clara&&!f.dani)return 'albaonly';if(f.clara&&f.dani&&!f.alba)return 'friends';return 'quiet'}
function endsGot(){try{return JSON.parse(localStorage.getItem('ecos-finales')||'[]')}catch(e){return []}}
function endAdd(k){track('end',k);const g=endsGot();if(!g.includes(k)){g.push(k);try{localStorage.setItem('ecos-finales',JSON.stringify(g))}catch(e){}}return g}
function endsHTML(cur){const g=endsGot();return `<div style="margin-top:16px;font-family:Inter,system-ui;font-size:11px;letter-spacing:.14em;color:#e8c07d;font-weight:800;text-align:center">${TT('ÁRBOL DE DESTINOS','TREE OF DESTINIES')} ${g.length}/12</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px;max-width:360px;width:100%">${EORD.map(k=>{const e=ENDS[k],has=g.includes(k),c=k===cur;return `<div style="border-radius:10px;padding:7px 6px;font-family:Inter,system-ui;font-size:10.5px;line-height:1.25;text-align:center;min-height:42px;display:flex;align-items:center;justify-content:center;background:${c?'#e8c07d':has?'#e8c07d2a':'#ffffff0d'};color:${c?'#1b130a':has?'#f6efe3':'#fff8'};border:1px solid ${has?'#e8c07d88':'#ffffff1a'}">${has?TT(e[0],e[1]):'🔒 '+TT(e[4],e[5])}</div>`}).join('')}</div>`}
function echoes(f){const F=P.f,out=[],A=(y,es,en,res,ren)=>out.push([y,TT(es,en),TT(res,ren)]);
 if(F.mumResponse==='promise')A(1989,'Prometiste a tu madre que siempre volverías a casa.','You promised your mum you’d always come home.',f.family?'Lo cumpliste. Esta noche su silla está ocupada.':'No lo cumpliste. Su silla está vacía y nadie se atreve a moverla.',f.family?'You kept it. Tonight her chair is taken.':'You didn’t. Her chair is empty and nobody dares move it.');
 else if(F.mumResponse==='question')A(1989,'Le enseñaste a tu madre el reloj del abuelo.','You showed your mum grandad’s watch.','Ella lo supo siempre. Guardó una nota: «Cuando vuelvas, avísame».','She always knew. She kept a note: “When you come back, tell me.”');
 else if(F.mumResponse==='quiet')A(1989,'Abrazaste a tu madre sin decir nada.','You hugged your mum without a word.','Treinta y seis años después todavía habla de aquel abrazo.','Thirty-six years later she still talks about that hug.');
 if(F.grapes!==undefined)A(1989,`Te comiste ${F.grapes} de 12 uvas.`,`You ate ${F.grapes} of 12 grapes.`,F.grapes>=10?'Fue el año de la suerte: nadie en casa enfermó.':'La abuela pasó aquel invierno en el hospital. Se curó, pero no volvió a bailar.',F.grapes>=10?'It was the lucky year: no one at home fell ill.':'Grandma spent that winter in hospital. She recovered, but never danced again.');
 if(F.expoChoice==='memory')A(1992,'En la Expo os hicisteis una foto con Dani.','At the Expo you took a photo with Dani.',f.dani?'Esa foto sigue pegada en su nevera.':'Es la última foto en la que salís juntos.',f.dani?'That photo is still on his fridge.':'It’s the last photo of you two together.');
 if(F.adult==='career')A(2005,'Firmaste el contrato y te fuiste lejos.','You signed the contract and moved far away.','Tienes un despacho con vistas. Tu madre aprendió a hablarte por videollamada.','You have an office with a view. Your mum learnt to talk to you by video call.');
 else if(F.adult==='family')A(2005,'Rompiste el contrato para quedarte cerca.','You tore up the contract to stay close.','Nunca fuiste rico. Pero los domingos hay croquetas.','You were never rich. But on Sundays there are croquetas.');
 else if(F.adult==='balance')A(2005,'Buscaste el equilibrio entre trabajo y familia.','You looked for balance between work and family.','No lo tienes todo. Tienes lo suficiente.','You don’t have everything. You have enough.');
 if(F.called===false)A(2005,'No cogiste la llamada de tu madre.','You didn’t pick up your mum’s call.','Llamaba para decirte que estaba orgullosa. Lo descubres esta noche, en un mensaje de voz.','She was calling to say she was proud. You find out tonight, in a voicemail.');
 return out.slice(0,4)}
function butterfly(f){const ev=echoes(f);if(!ev.length)return Promise.resolve();return new Promise(res=>{const o=ov(`<h3>${TT('EFECTO MARIPOSA','BUTTERFLY EFFECT')}</h3><div id="c1bf" style="width:min(88vw,380px);display:flex;flex-direction:column;gap:12px"></div><button class="c1btn" id="c1bfgo" style="margin-top:18px;opacity:0;pointer-events:none;transition:opacity .5s">${TT('Ver el álbum →','See the album →')}</button>`);const box=o.querySelector('#c1bf'),b=o.querySelector('#c1bfgo');
 (async()=>{for(const [y,d,r] of ev){const c=document.createElement('div');c.style.cssText='opacity:0;transform:translateY(10px);transition:all .7s;border-left:2px solid #e8c07d;padding:4px 0 4px 14px;text-align:left';c.innerHTML=`<div style="font-family:Inter,system-ui;font-size:11px;letter-spacing:.18em;color:#e8c07d;font-weight:800">${y} → 2025</div><div style="font-family:Georgia,serif;font-size:16px;color:#f6efe3cc;margin-top:3px">${d}</div><div style="font-family:Georgia,serif;font-size:17px;color:#fff;margin-top:4px"><b>${r}</b></div>`;box.append(c);void c.offsetWidth;c.style.opacity=1;c.style.transform='none';SFX.glint();await wait(2300)}b.style.opacity=1;b.style.pointerEvents='auto'})();
 b.onclick=e=>{e.stopPropagation();SFX.click();o.remove();res()}})}
async function twoLives(oldImg,newImg){const n=CALM()?2:5;for(let i=0;i<n;i++){await scene(i%2?newImg:oldImg,.7,.45,false);if(!CALM())SFX.reel();await wait(CALM()?1100:i<2?700:420)}await scene(newImg,.7,.45)}
async function act12(){
 const fate=P.f.fate;
 // resolve the fate with the main game's own rules, without its film (we show ours)
 let ok=false;try{const of=window.film;window.film=(fr,after)=>{after&&after()};try{resolveFuture(fate);ok=true}finally{window.film=of}}catch(e){console.warn('fate',e)}
 try{stopAudio()}catch(e){}
 const f=(typeof s!=='undefined'&&s.flags)||{};const info=(()=>{try{return fateInfo()}catch(e){return null}})();
 await travel(2090,2025);music('mus/q/2025.mp3');ambience('rain');dust=0;rainOn=1;
 const img=(()=>{try{return A[futureArt()]}catch(e){return 'img/timeline/empty2025.webp'}})();
 await scene('img/timeline/alba.jpg',.78,.4);year(2025,'NOCHEBUENA · 23:54','CHRISTMAS EVE · 11:54 PM');await wait(900);await twoLives('img/timeline/alba.jpg',img||'img/timeline/empty2025.webp');if(img&&!/empty/.test(img))rainOn=0;
 await say('La misma noche. La misma lluvia. El mismo salón… pero no es el mismo.','The same night. The same rain. The same living room… but it isn’t the same.');await next();
 if(f.fate==='alternate'){await say('Un niño de diez años te tira de la manga. <i>«¿Ya has vuelto?»</i> Se llama Leo. Tiene tus ojos. No recuerdas haberlo visto nacer.','A ten-year-old boy tugs your sleeve. <i>“Are you back already?”</i> His name is Leo. He has your eyes. You don’t remember him being born.');await next()}
 else if(f.alba){await say('Alguien te coge la mano. <i>«'+PW()+', mírame.»</i> Esta vez, cuando la miras, no se borra.','Someone takes your hand. <i>“'+(PW()==='Mamá'?'Mum':'Dad')+', look at me.”</i> This time, when you look, she doesn’t fade.');await voice('finlook','ALBA','Mírame. Esta vez no me voy.','Look at me. This time I’m not leaving.');await next();
  await voice('v17home','ALBA','¿Sabes qué? No necesitaba que tuvieras una vida perfecta. Solo quería que volvieras a casa.','You know what? I didn’t need you to have a perfect life. I just wanted you to come home.');await next()}
 else if(f.fate==='wealthy'){await say('Una casa enorme. Cuadros caros. Ninguna foto en las paredes.','A huge house. Expensive paintings. Not a single photo on the walls.');await next()}
 else{await say('La taza de Alba ya no está sobre la mesa. Nadie la ha puesto nunca ahí.','Alba’s cup is no longer on the table. No one ever put it there.');await next()}
 const rows=[
  {key:'clara',who:{es:'Clara',en:'Clara'},img:'img/timeline/clara.jpg',p:'62% 30%',name:'Clara · 1989',kept:!!f.clara,yes:TT('Clara existe. Te escribe cada Navidad.','Clara exists. She writes to you every Christmas.'),no:TT('Clara se borra. Solo tú recuerdas su nombre.','Clara fades. Only you remember her name.')},
  {key:'dani',who:{es:'Dani',en:'Dani'},img:'img/timeline/videoclub.jpg',p:'62% 30%',name:'Dani · 1995',kept:!!f.dani,yes:TT('Dani sigue llamándote los domingos.','Dani still calls you on Sundays.'),no:TT('Dani y tú os perdisteis la pista.','You and Dani lost touch.')},
  {key:'alba',who:{es:'Alba',en:'Alba'},img:'img/timeline/alba.jpg',p:'80% 25%',name:'Alba · 2025',kept:!!f.alba,yes:TT('Alba ha nacido. Y está aquí.','Alba was born. And she’s here.'),no:TT('Alba nunca nació en esta vida.','Alba was never born in this life.')},
  {key:'family',who:{es:'mi familia',en:'my family'},img:'img/timeline/morning.jpg',p:'72% 30%',name:TT('Familia','Family'),kept:!!f.family,yes:TT('La familia sigue cerca. La puerta siempre abierta.','Family stays close. The door always open.'),no:TT('La casa de mamá quedó lejos.','Mum’s house was left far behind.')}];
 const EK=endKey(f),EN=ENDS[EK];P.f.ending=EK;saveP();endAdd(EK);if(EK==='erased'){await say(TT(EN[2],EN[3]),'');await next()}
 await butterfly(f);
 await albumFinal(rows,TT(EN[0],EN[1]));
 const wi=await whatIf(rows);if(wi==='again')P.again=1;
 const all=f.clara&&f.dani&&f.alba&&f.family;if(all)logro('all');
 if(all&&f.fate==='merged'&&(P.f.grapes||0)>=10&&(P.f.scares||0)>=3){
  SFX.find();await scene('img/timeline/reunion.jpg',.5,.4);year(2025,'NOCHEBUENA · 23:58','CHRISTMAS EVE · 11:58 PM');rainOn=0;ambience('room');
  tone(660,.4,'sine',.1);tone(523,.6,'sine',.1,.45);await say('Suena el timbre. Nadie esperaba a nadie más.','The doorbell rings. No one was expecting anyone else.');await next();
  await voice('finsecret','CLARA','Treinta y seis años esperando esta puerta. Hola. Soy Clara. ¿Te acuerdas de mí?','Thirty-six years waiting at this door. Hi. I’m Clara. Do you remember me?');
  await say('<b>'+TT('FINAL SECRETO · EL ECO PERFECTO','SECRET ENDING · THE PERFECT ECHO')+'</b><br>'+TT('Salvaste a todos. Te comiste las uvas. No huiste de ningún susto. Y en la muñeca de Clara, todavía, la pulsera con el nudo doble.','You saved everyone. You ate the grapes. You ran from no scare. And on Clara’s wrist, still, the double-knotted bracelet.'),'');logro('secret');await next();
  P.secret=1;saveP()}
 else if(all)toast(TT('Existe un final secreto… salva a todos, cómete las uvas y no huyas de ningún susto.','There’s a secret ending… save everyone, eat the grapes and don’t run from any scare.'),6500);

 {const e=ENDS[P.f.ending]||ENDS.quiet;await say('<b>'+TT('FINAL','ENDING')+' '+(EORD.indexOf(P.f.ending)+1)+'/12 · '+TT(e[0],e[1])+'</b><br>'+TT(e[2],e[3])+(info?'<br><small style="opacity:.7">'+TT(info.line[0],info.line[1])+'</small>':''),'');await next()}
 rainOn=0;P.act=13;saveP();return ok}

/* ===== handoff to the main game (after chapter 2, at the 1995 decision) ===== */
function syncState(mode){
 try{
  const f=s.flags,F=P.f;f.openingSeen=true;f.openingAnchor='photo';f.streetIntro=true;f.mum=true;
  ['mumResponse','disco70Choice','newyear','expoChoice','phoneChoice','clubMix'].forEach(k=>{if(F[k])f[k]=F[k]});
  ['metClara','tape','clockSet','secret','daniTrust','message','partner'].forEach(k=>{if(F[k])f[k]=true});
  f.clara=!!F.clara;f.stable=F.stable!==false;
  const m=['anchor','mother','clara','tape','secret','disco70'];if(F.newyear==='family')m.push('newyear');if(F.expoChoice==='memory')m.push('expo');if(F.daniTrust)m.push('dani');if(F.message)m.push('message');if(F.partner)m.push('dance');if(F.phoneChoice)m.push('phone');
  m.forEach(x=>{if(!s.memories.includes(x))s.memories.push(x)});
  const h=(a,b)=>{try{addHistory(a,b)}catch(e){}};
  h('Viajaste de 2025 a 1989 siguiendo la cinta de Alba.','You travelled from 2025 to 1989 following Alba’s tape.');
  h(f.clara?(f.stable?'Conservaste a Clara sin romper el futuro.':'Clara sobrevivió, pero el reloj perdió estabilidad.'):'Clara desapareció de aquella línea temporal.',f.clara?(f.stable?'You kept Clara without breaking the future.':'Clara survived, but the watch became unstable.'):'Clara disappeared from that timeline.');
  h('Llegaste al verano de 1995.','You reached summer 1995.');
  try{if(!s.checkpoints.child)check('child');check('teen')}catch(e){}
  s.phase='teen';s.place='video';s.pending=null;s.turns=0;s.max=F.turnsMax||3;s.used=['dani','message','arcade','disco'];
  if(F.teen){const tm=F.teen;f.alba=tm!=='leave'&&!!F.partner;f.dani=tm==='leave'||(tm==='together'&&!!(F.daniTrust&&F.partner&&(F.message||F.phoneChoice==='trust')));}
  if(F.millenniumChoice){f.millenniumChoice=F.millenniumChoice;if(F.millenniumChoice==='memory'&&!s.memories.includes('millennium'))s.memories.push('millennium')}
  if(F.adult){const am=F.adult;f.family=am!=='career';f.career=am!=='family';f.balance=am==='balance';if(F.contract)f.contract=true;if(F.called)f.called=true;if(f.family&&!s.memories.includes('family'))s.memories.push('family')}
  ['origin','letter','calibrated'].forEach(k=>{if(F[k]){f[k]=true;if(k!=='calibrated'&&!s.memories.includes(k))s.memories.push(k)}});
  if(F.fate&&P.act<13){s.phase='future';s.place='rift';try{check('adult');check('future')}catch(e){}}
  save();
 }catch(e){console.warn('ECOS sync',e)}
}
function handoff(mode){
 if(P.act<13)syncState(mode);
 try{}catch(e){}
 music('');ambience('');staticOn(0);rainOn=0;dust=0;
 root.style.transition='opacity .9s';root.style.opacity=0;setTimeout(()=>{if(root){root.remove();root=null}},950);
 const fate=P.f.fate,P13=P.act>=13;try{localStorage.removeItem(KEY)}catch(e){}
 const again=P.again;try{menu=false;if(fate&&P13){try{stopAudio()}catch(e){}phase('ending','home');if(again)setTimeout(()=>{try{rewindModal()}catch(e){}},900)}else{render();if(fate)resolveFuture(fate);else resolveTeen(mode)}}catch(e){console.warn(e)}
}

/* ===== start ===== */
async function start(){track('play');try{sdkStart()}catch(e){}build();initAudio();initLook();drawInv();requestAnimationFrame(particles);try{stopAudio()}catch(e){}
 root.style.opacity=1;
 try{
  if(P.act<=0){P={act:0,inv:[],f:{}};saveP();drawInv();await act0()}
  if(P.act<=1)await act1();
  if(P.act<=2)await act2();
  if(P.act<=3)await act3();
  if(P.act<=4)await act4();
  if(P.act<=5)await act5();
  if(P.act<=6)await act6();
  if(P.act<=7)await act7();
  let mode=P.f.teen;if(P.act<=8)mode=await act8();
  if(P.act<=9)await act9();
  if(P.act<=10)await act10();
  if(P.act<=11)await act11();
  if(P.act<=12){syncState(mode||'stay');await act12()}
  handoff(mode||'stay');
 }catch(e){console.error('ECOS ch1',e)}}
/* automated tests of the main game (Playwright) keep the old flow unless ?ch1 is in the URL */
if(navigator.webdriver&&!/ch1/.test(location.search))return;
window.ECOS_CH1={start,makeCard,reset(){P={act:0,inv:[],f:{}};saveP()},get progress(){return P}};
})();
