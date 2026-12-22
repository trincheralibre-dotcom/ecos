// Keeps the scene inside the viewport; its hit areas share the same camera transform.
const root=document.documentElement;
const topBar=document.getElementById('top'),hud=document.getElementById('hud');
function resizeGame(){
 const t=topBar.getBoundingClientRect().height, b=hud.getBoundingClientRect().height;
 root.style.setProperty('--stage-top',Math.ceil(t)+'px');
 root.style.setProperty('--stage-bottom',Math.ceil(b)+'px');
}
const ro=new ResizeObserver(resizeGame);ro.observe(topBar);ro.observe(hud);resizeGame();
window.addEventListener('resize',resizeGame);
document.getElementById('say').setAttribute('role','status');
document.getElementById('say').setAttribute('aria-live','polite');
document.getElementById('dlg').setAttribute('role','dialog');
document.getElementById('dlg').setAttribute('aria-modal','true');
document.getElementById('end').setAttribute('role','dialog');
document.getElementById('end').setAttribute('aria-modal','true');
const title=document.getElementById('title');
const gameRegions=[topBar,hud,document.getElementById('stage')];
function titleState(){gameRegions.forEach(x=>x.inert=!title.hidden)}
new MutationObserver(titleState).observe(title,{attributes:true,attributeFilter:['hidden']});
titleState();
