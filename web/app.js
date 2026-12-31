import {defs,key,terrain,step,demo} from './engine.js';
import {plan,commitRoute,extendRoute,readSave} from './build.js';
import {renderer} from './render.js';
const $=s=>document.querySelector(s),c=$('canvas'),view=renderer(c),ar=['↘','↙','↖','↗'],SAVE='iron-alpha-004';
let s=demo(),mode='inspect',dir=0,run=true,gesture=null,preview=null,selection=null,dirty=true,stamp=0,acc=0;
const pointers=new Map(),isBelt=()=>mode==='belt'||mode==='fast',isBuild=()=>mode!=='inspect'&&mode!=='remove';
try{const old=readSave(localStorage.getItem(SAVE)||localStorage.getItem('iron-alpha-003'));if(old)s=old}catch{}
function msg(t){$('#info').textContent=t}
function stats(){$('#stats').textContent='₡ '+s.cash.toLocaleString('nl-NL')+'   ·   TECH '+s.tech+'   ·   EXPORT '+s.sold}
function save(){try{localStorage.setItem(SAVE,JSON.stringify(s));msg('Lokaal opgeslagen op dit apparaat.')}catch{msg('Opslaan mislukt: opslag niet beschikbaar.')}}
function inspect(tile){selection=tile;const e=s.entities[key(...tile)];msg(e?e.type+' · '+defs[e.type][0]+'/min · IN '+e.buf.length+'/4 · OUT '+e.out.length+'/4':terrain(...tile)+' · '+tile.join(', '));dirty=true}
function cancel(){if(gesture?.timer)clearTimeout(gesture.timer);gesture=null;preview=null;dirty=true}
function updatePreview(){if(!gesture||gesture.state!=='build')return;preview=plan(s,gesture.route,mode,dir);msg((preview.ok?'Plaatsing mogelijk':'Geblokkeerd of onvoldoende kapitaal')+' · '+preview.tiles.length+' tegel(s) · ₡ '+preview.cost+' · Laat los om te bouwen.');dirty=true}
function pos(e){const r=c.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function distance(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function midpoint(a,b){return [(a[0]+b[0])/2,(a[1]+b[1])/2]}
function activate(g){if(gesture!==g||g.state!=='pending'||pointers.size!==1)return;g.state='build';g.route=[g.tile];try{if(typeof navigator.vibrate==='function')navigator.vibrate(15)}catch{}c.classList.add('armed');setTimeout(()=>c.classList.remove('armed'),180);updatePreview()}
c.addEventListener('contextmenu',e=>e.preventDefault());
c.addEventListener('pointerdown',e=>{
 if(e.pointerType==='mouse'&&e.button!==0)return;e.preventDefault();const p=pos(e);pointers.set(e.pointerId,p);try{c.setPointerCapture(e.pointerId)}catch{}
 if(pointers.size>1){cancel();if(pointers.size===2){const [a,b]=[...pointers.values()];gesture={state:'pinch',distance:Math.max(1,distance(a,b)),mid:midpoint(a,b)}}return}
 const g={id:e.pointerId,start:p,last:p,tile:view.tile(...p),state:'pending',timer:null,route:[]};gesture=g;
 if(isBuild())g.timer=setTimeout(()=>activate(g),500);
});
c.addEventListener('pointermove',e=>{
 if(!pointers.has(e.pointerId))return;const p=pos(e);pointers.set(e.pointerId,p);const g=gesture;if(!g)return;
 if(g.state==='pinch'){if(pointers.size===2){const [a,b]=[...pointers.values()],d=Math.max(1,distance(a,b)),m=midpoint(a,b);view.pan(m[0]-g.mid[0],m[1]-g.mid[1]);view.zoom(d/g.distance);g.distance=d;g.mid=m;dirty=true}return}
 if(g.id!==e.pointerId)return;
 if(g.state==='pending'&&distance(g.start,p)>9){clearTimeout(g.timer);g.state='pan'}
 if(g.state==='pan'){view.pan(p[0]-g.last[0],p[1]-g.last[1]);dirty=true}
 if(g.state==='build'){const tile=view.tile(...p);g.route=isBelt()?extendRoute(g.route,tile):[tile];updatePreview()}
 g.last=p;
});
c.addEventListener('pointerup',e=>{
 if(!pointers.has(e.pointerId))return;const g=gesture;pointers.delete(e.pointerId);
 if(!g||g.state==='pinch'){cancel();return}if(g.id!==e.pointerId)return;
 if(g.state==='build'){const tile=view.tile(...pos(e));g.route=isBelt()?extendRoute(g.route,tile):[tile];if(commitRoute(s,g.route,mode,dir)){selection=g.route.at(-1);msg('Gebouwd · '+g.route.length+' tegel(s).');stats()}else msg('Route niet gebouwd. Geen kosten.')}
 else if(g.state==='pending'){const tile=view.tile(...pos(e));if(mode==='inspect')inspect(tile);else if(mode==='remove'){const k=key(...tile),a=s.entities[k];if(a&&a.type!=='depot'&&!a.buf.length&&!a.out.length){delete s.entities[k];s.cash+=Math.floor(defs[a.type][1]/2);stats();msg('Verwijderd.')}else msg('Niet verwijderbaar: depot of buffer niet leeg.')}else{selection=tile;msg('Houd 0,5 seconde vast om te bouwen.')}}cancel();
});
function interrupt(e){pointers.delete(e.pointerId);cancel()}
c.addEventListener('pointercancel',interrupt);c.addEventListener('lostpointercapture',e=>{if(pointers.has(e.pointerId))interrupt(e)});
for(const [k,label] of Object.entries({inspect:'Inspect',mine:'Mine 120',belt:'Belt I 5',fast:'Belt II 12',split:'Split 35',merge:'Merge 35',smelt:'Smelt 150',remove:'Remove'})){
 const b=document.createElement('button');b.textContent=label;b.classList.toggle('active',k===mode);b.setAttribute('aria-pressed',String(k===mode));b.onclick=()=>{cancel();mode=k;for(const v of $('#tools').children){v.classList.toggle('active',v===b);v.setAttribute('aria-pressed',String(v===b))}msg(isBuild()?'Houd 0,5 sec vast. '+(isBelt()?'Sleep voor een bandroute.':'Draai met ↻ vóór plaatsing.'):'Tik om te '+(k==='inspect'?'inspecteren':'verwijderen')+'.')};$('#tools').append(b)
}
$('#rotate').onclick=()=>{dir=(dir+1)%4;$('#rotate').textContent='↻ '+ar[dir];updatePreview();dirty=true};
$('#plus').onclick=()=>{view.zoom(1.25);dirty=true};$('#minus').onclick=()=>{view.zoom(.8);dirty=true};$('#home').onclick=()=>{view.home();dirty=true};
$('#demo').onclick=()=>{if(confirm('Huidige wereld vervangen door het voorbeeld?')){cancel();s=demo();view.home();selection=null;stats();dirty=true}};
$('#pause').onclick=()=>{run=!run;$('#pause').textContent=run?'Pauze':'Verder';acc=0;dirty=true};$('#save').onclick=save;
new ResizeObserver(()=>{view.resize();dirty=true}).observe(c);view.resize();stats();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
document.addEventListener('visibilitychange',()=>{acc=0;stamp=0;cancel();pointers.clear()});
let previous=0;
function frame(t){requestAnimationFrame(frame);const elapsed=stamp?Math.min(250,t-stamp):0;stamp=t;if(document.hidden)return;
 if(run){acc+=elapsed;while(acc>=500){step(s);acc-=500;stats();dirty=true}}
 if(dirty||run&&!reduced.matches&&t-previous>=33){view.draw(s,run&&!reduced.matches?t:0,preview,mode,selection);previous=t;dirty=false}
}
requestAnimationFrame(frame);
