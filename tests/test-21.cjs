const vm=require('vm'),fs=require('fs');const el=()=>({hidden:true,children:[],style:{},dataset:{},classList:{add(){},remove(){}},addEventListener(){},append(...a){this.children.push(...a)},replaceChildren(...a){this.children=a},querySelector(){return null},setAttribute(){},getAttribute(){return null},focus(){}});
let elements={};const ctx={console,document:{getElementById(id){return elements[id]||(elements[id]=el())},querySelector(){return null},addEventListener(){},createElement:el,head:el()},window:{addEventListener(){}},localStorage:{getItem(){return null},setItem(){}},location:{hostname:'localhost'},navigator:{},setTimeout,clearTimeout,setInterval,clearInterval,Intl,Math,URL};vm.createContext(ctx);
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>\n').at(-1).split('</script>')[0].replace('render();initPlatform();',''),ctx);
vm.runInContext(`
render=()=>{};flash=()=>{};film=(frames,next)=>next?.();close=()=>{};stopAudio=()=>{};playVoice=()=>{};playMusic=()=>{};sdkStart=()=>{};sdkStop=()=>{};notice=()=>{};menu=false;
function assert(ok,msg){if(!ok)throw Error(msg)}
for(const option of ['family','clock']){
 s=fresh();phase('child','bus',1);resolveClara(true,false);assert(s.phase==='newyear','new year');chooseNewYear(option);assert(s.phase==='expo','expo');chooseExpo('signal');assert(s.phase==='teen'&&s.turns===(option==='clock'?3:2),'teen turns');
 s.place='disco';resolveDisco('partner');assert(s.flags.partner&&s.used.includes('arcade')&&s.memories.includes('dance'),'disco');
 s.flags.daniTrust=true;s.flags.phoneChoice='trust';assert(canKeepDani(),'phone unlock');resolveTeen('together');assert(s.flags.alba&&s.flags.dani&&s.phase==='millennium','millennium');
 chooseMillennium('future');assert(s.phase==='adult'&&s.turns===3,'adult turns');finishAdult('family');assert(s.phase==='future','future');resolveFuture('wealthy');assert(s.phase==='return'&&futureArt()==='wealth','wealth future');
}
s=fresh();s.flags={clara:true,dani:true,alba:true,family:true};resolveFuture('normal');assert(futureArt()==='familyFuture','family future');
let ids=new Set();for(let m=0;m<16;m++){s=fresh();s.flags={clara:!!(m&1),dani:!!(m&2),alba:!!(m&4),family:!!(m&8)};phase('future','museum',3);resolveFuture('normal');ids.add(endID());}assert(ids.size===16,'core outcomes');
let n=0;runAd('midgame','test',ok=>{assert(!ok,'no platform');n++});assert(n===1,'ad fallback');
platformReady='crazygames';window.CrazyGames={SDK:{ad:{requestAd:(kind,c)=>{c.adStarted();c.adError();c.adFinished()}}}};runAd('reward','test',ok=>{assert(!ok,'no reward on failure');n++});assert(n===2&&!adBusy,'ad error safe');
window.CrazyGames.SDK.ad.requestAd=(kind,c)=>c.adFinished();runAd('reward','test',ok=>{assert(ok,'reward grant');n++});assert(n===3&&!adBusy,'reward done');
console.log('PASS newyear both paths, Expo, disco, phone, millennium, distinct futures, 16 outcome combinations, ad success/failure/no provider');
`,ctx)
vm.runInContext(`
platformReady='';menu=false;
let reachable=new Set();
for(const clara of [true,false]){
 for(const route of ['leave','stay-alone','stay-partner','together']){
  for(const family of [true,false]){
   s=fresh();openingAnchor('photo');assert(s.phase==='child'&&s.memories.includes('anchor'),'direct start');
   if(clara){spend('meet','metClara','clara','meet','meet');spend('tape','tape','tape','tape','tape');spend('mansion','clockSet',null,'clock','clock');s.flags.secret=true}
   resolveClara(clara,true);chooseNewYear('clock');chooseExpo('memory');
   assert(s.turns===4,'bonus action');
   if(route==='stay-partner'||route==='together'){s.place='disco';resolveDisco('partner')}
   if(route==='together'){spend('dani','daniTrust','dani','talk','talk');spend('message','message','message','tape','tape');assert(canKeepDani(),'together unlock')}
   resolveTeen(route==='leave'?'leave':route==='together'?'together':'stay');
   chooseMillennium('memory');finishAdult(family?'family':'career');resolveFuture('normal');assert(s.phase==='return','normal return');reachable.add(endID());
  }
 }
}
assert(reachable.size===16,'16 paths reachable by actions');
const immediate=film;let later;film=(frames,next)=>{later=next};s=fresh();phase('child','bus',2);resolveClara(true,false);assert(s.pending==='newyear','persist decision');resolveClara(false,true);assert(s.flags.clara===true,'duplicate choice blocked');
s=JSON.parse(JSON.stringify(s));resumePending();assert(s.phase==='newyear'&&!s.pending,'resume after reload');film=immediate;
for(const k of ['wealthy','wanderer','sacrifice','merged']){s=fresh();phase('future','museum',3);resolveFuture(k);assert(s.specials.includes(k)&&s.phase==='return',k)}
s=fresh();startFuture();fracture();assert(s.phase==='fracture'&&s.specials.includes('broken'),'fracture');restore('future');assert(s.phase==='future'&&!s.pending&&s.failures===1,'retry');
console.log('PASS 16 reachable paths, durable transition after reload, duplicate-choice prevention, all special branches and rewind')
`,ctx)
vm.runInContext(`
s=fresh();phase('child','kitchen',4);s.flags.mum=true;resolveMother('question');assert(s.flags.mumResponse==='question','mother answer');resolveMother('promise');assert(s.flags.mumResponse==='question','mother cannot overwrite');s=fresh();phase('child','kitchen',3);s.flags.mum=true;resolveMother('promise');assert(s.flags.mumResponse==='promise','promise');s=fresh();phase('future','portal',3);s.flags.alba=true;s.flags.dani=true;s.flags.clara=true;s.flags.family=false;resolveFuture('alternate');assert(s.phase==='return'&&s.flags.alba===false&&s.flags.family===true&&s.flags.alternateChild,'alternate consequences');assert(futureArt()==='alternate'&&fateKey()==='alternate'&&s.specials.includes('alternate')&&Object.keys(FATES).length===8,'alternate special ending');console.log('PASS mother responses, one-time choice, alternate child and eighth special fate')
`,ctx)
vm.runInContext(`
s=fresh();phase('grandma','club',2);chooseDisco70('vinyl');assert(s.flags.disco70Choice==='vinyl'&&s.memories.includes('disco70'),'disco vinyl');chooseDisco70('photo');assert(s.flags.disco70Choice==='vinyl','disco choice cannot change');assert(teenTurns()===4,'vinyl extra turn');
s=fresh();phase('grandma','club',2);chooseDisco70('photo');assert(s.flags.disco70Choice==='photo'&&teenTurns()===3,'photo branch');
s=fresh();s.legacy={choice:'mum',run:1};s.run=2;phase('child','kitchen',0);assert(!canUseLegacy('mum'),'must read letter');legacyRead();assert(canUseLegacy('mum'),'letter read');assert(spend('mum','mum','mother','a','b'),'free action even at zero');assert(s.turns===0&&s.flags.legacyUsed&&!canUseLegacy('mum'),'single use');
s=fresh();s.legacy={choice:'tape',run:1};check('child');restore('child');assert(s.legacy.choice==='tape'&&s.run===2,'letter persists after rewind');assert(!canUseLegacy('meet'),'only selected action');
s=fresh();s.flags={clara:true,dani:true,alba:false,family:true,fate:'alternate'};assert(inviteText(true).includes('reto=1101&destino=alternate'),'exact challenge');assert(!inviteText(false).includes('destino='),'no challenge in general invite');
console.log('PASS 1975 disco choices, future action, replay letter, durable rewind, exact fate challenge');
`,ctx)
