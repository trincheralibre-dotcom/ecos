const vm=require('vm'),fs=require('fs');const el=()=>({hidden:true,children:[],style:{},dataset:{},classList:{add(){},remove(){}},addEventListener(){},append(...a){this.children.push(...a)},replaceChildren(...a){this.children=a},querySelector(){return null},setAttribute(){},getAttribute(){return null},focus(){}});
let elements={},timers=new Map(),seq=0;let ctx={console,document:{body:el(),hidden:false,getElementById(id){return elements[id]||(elements[id]=el())},querySelector(){return null},addEventListener(){},createElement:el,head:el()},window:{addEventListener(){}},localStorage:{getItem(){return null},setItem(){}},location:{hostname:'localhost'},navigator:{},setTimeout(fn,ms){timers.set(++seq,{fn,ms});return seq},clearTimeout(id){timers.delete(id)},setInterval,clearInterval,Intl,Math,URL,matchMedia:()=>({matches:false})};vm.createContext(ctx);
vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>\n').at(-1).split('</script>')[0].replace('render();initPlatform();',''),ctx);
vm.runInContext(`
function assert(x,m){if(!x)throw Error(m)}
sound=false;let finished=0;
const frames=[F('alba',2025,pair('a','a'),pair('a','a'),pair('a','a')),F('clara',1989,pair('b','b'),pair('b','b'),pair('b','b'))];
function controls(){return $('film').children.at(-1).children.at(-1).children}
film(frames,()=>finished++,{auto:true});assert(!$('film').hidden,'visible');assert(controls()[1].disabled,'previous blocked on first');assert(controls()[2].textContent==='Pausar avance','auto toggle');controls()[2].onclick();assert(controls()[2].textContent==='Modo cine','pause');controls()[0].onclick();assert(!controls()[1].disabled,'second');controls()[1].onclick();assert(controls()[1].disabled,'previous');controls()[0].onclick();controls()[0].onclick();assert(finished===1&&$('film').hidden,'finish once');assert(readingTime(frames[0])>=6500,'reading time');
s=fresh();s.flags={clara:true,dani:false,alba:true,family:true};assert(inviteText(true).includes('?reto=1011'),'challenge code');assert(!inviteText(false).includes('?reto='),'generic invite');
console.log('PASS cinema controls, forward/back, pause, clean finish, safe reading time, share links');
`,ctx);
