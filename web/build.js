import {D,defs,key,terrain,place,fresh} from './engine.js';
export const LIMIT=256, WORLD=1000000, MAX_ENTITIES=20000;
export function extendRoute(route,target){
 const p=route.map(a=>[...a]); if(!p.length)return [target];
 let [x,y]=p.at(-1); if(!target.every(n=>Number.isSafeInteger(n)&&Math.abs(n)<=WORLD))return p;
 while((x!==target[0]||y!==target[1])&&p.length<LIMIT){
  if(Math.abs(target[0]-x)>=Math.abs(target[1]-y)&&x!==target[0])x+=Math.sign(target[0]-x);else y+=Math.sign(target[1]-y);
  const old=p.findIndex(a=>a[0]===x&&a[1]===y);
  if(old>=0)p.splice(old+1);else p.push([x,y]);
 }
 return p;
}
export function plan(s,route,type,dir=0){
 if(!Object.hasOwn(defs,type)||!Number.isInteger(dir)||dir<0||dir>3||!route.length||route.length>LIMIT)return {ok:false,tiles:[],cost:0};
 let cost=0,ok=true,newCount=0;const seen=new Set(),tiles=[];
 for(let i=0;i<route.length;i++){
  const [x,y]=route[i],next=route[i+1],prev=route[i-1],k=key(x,y),e=s.entities[k],t=terrain(x,y);
  const a=next?D.findIndex(d=>d[0]===next[0]-x&&d[1]===next[1]-y):prev?D.findIndex(d=>d[0]===x-prev[0]&&d[1]===y-prev[1]):dir;
  const belt=['belt','fast'].includes(type),existing=e&&belt&&['belt','fast'].includes(e.type);
  const valid=Number.isSafeInteger(x)&&Number.isSafeInteger(y)&&Math.abs(x)<=WORLD&&Math.abs(y)<=WORLD&&!seen.has(k)&&a>=0&&(existing||!e&&!['water','tree','void'].includes(t)&&(type!=='mine'||['iron','copper'].includes(t)));
  seen.add(k);ok&&=!!valid;if(valid){cost+=existing?Math.max(0,defs[type][1]-defs[e.type][1]):defs[type][1];if(!existing)newCount++}
  tiles.push({x,y,dir:a<0?dir:a,valid:!!valid});
 }
 return {ok:ok&&cost<=s.cash&&Object.keys(s.entities).length+newCount<=MAX_ENTITIES,tiles,cost};
}
export function commitRoute(s,route,type,dir){const p=plan(s,route,type,dir);if(!p.ok)return false;for(const t of p.tiles){const e=s.entities[key(t.x,t.y)];if(e){s.cash-=Math.max(0,defs[type][1]-defs[e.type][1]);e.type=type;e.dir=t.dir}else place(s,t.x,t.y,type,t.dir)}return true}
const items=new Set(['iron','copper','ironplate','copperplate']);
const int=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
export function readSave(raw){
 if(typeof raw!=='string'||raw.length>6000000)return null;
 try{const v=JSON.parse(raw);if(!v||v.version!==1||!['cash','tech','sold','tick','seq'].every(k=>int(v[k],Number.MAX_SAFE_INTEGER))||!v.entities||Array.isArray(v.entities)||typeof v.entities!=='object')return null;
 const entries=Object.entries(v.entities);if(entries.length>MAX_ENTITIES)return null;
 const s=fresh(),ids=new Set();for(const k of ['cash','tech','sold','tick','seq'])s[k]=v[k];
 for(const [k,e] of entries){if(!e||!Object.hasOwn(defs,e.type)||!Number.isSafeInteger(e.x)||!Number.isSafeInteger(e.y)||Math.abs(e.x)>WORLD||Math.abs(e.y)>WORLD||k!==key(e.x,e.y)||!int(e.id,s.seq)||e.id===0||ids.has(e.id)||!int(e.dir,3)||!int(e.credit,120)||!int(e.work,119)||!int(e.cursor,1)||!int(e.last,s.seq)||!['buf','out'].every(k=>Array.isArray(e[k])&&e[k].length<=4&&e[k].every(a=>items.has(a)))||e.type==='mine'&&!['iron','copper'].includes(terrain(e.x,e.y))||['water','tree','void'].includes(terrain(e.x,e.y)))return null;ids.add(e.id);s.entities[k]={id:e.id,x:e.x,y:e.y,type:e.type,dir:e.dir,buf:[...e.buf],out:[...e.out],credit:e.credit,work:e.work,cursor:e.cursor,last:e.last};}
 return s;}catch{return null}
}
