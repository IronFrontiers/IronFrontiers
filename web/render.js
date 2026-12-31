import {D,key,terrain} from './engine.js';
export function renderer(c){
 const g=c.getContext('2d',{alpha:false});
 let w=1,h=1,z=1,cx=6,cy=5;
 const hash=(x,y)=>((Math.imul(x^1234,374761393)^Math.imul(y,668265263))>>>0)/4294967296;
 const colors={grass:'#91a477',water:'#699ba5',iron:'#929e99',copper:'#b59a79',tree:'#81966d',void:'#34463d'};
 const project=(x,y)=>[w/2+(x-cx-y+cy)*22*z,h*.48+(x-cx+y-cy)*11*z];
 function unproject(x,y){const a=(x-w/2)/(22*z),b=(y-h*.48)/(11*z);return [cx+(a+b)/2,cy+(b-a)/2]}
 function poly(p,col,stroke){g.beginPath();p.forEach((v,i)=>i?g.lineTo(...v):g.moveTo(...v));g.closePath();g.fillStyle=col;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=.7;g.stroke()}}
 function diamond(x,y,a,b,col,stroke){poly([[x,y-b],[x+a,y],[x,y+b],[x-a,y]],col,stroke)}
 function block(x,y,a,b,H,top,left,right){poly([[x-a,y],[x,y+b],[x,y+b-H],[x-a,y-H]],left);poly([[x,y+b],[x+a,y],[x+a,y-H],[x,y+b-H]],right);diamond(x,y-H,a,b,top,'#364c43')}
 function line(x,y,xx,yy,col,width){g.strokeStyle=col;g.lineWidth=width;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(xx,yy);g.stroke()}
 function dot(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function vector(d){return [(D[d][0]-D[d][1])*22*z,(D[d][0]+D[d][1])*11*z]}
 function arrow(x,y,d,col){const [a,b]=vector(d);line(x-a*.32,y-b*.32,x+a*.38,y+b*.38,col,2*z);let n=Math.hypot(a,b),ux=a/n,uy=b/n;poly([[x+a*.48,y+b*.48],[x+a*.16-uy*4*z,y+b*.16+ux*4*z],[x+a*.16+uy*4*z,y+b*.16-ux*4*z]],col)}
 function ports(x,y,e){const ds=e.type==='split'?[(e.dir+1)%4,(e.dir+3)%4]:e.type==='depot'?[]:[e.dir];for(const d of ds){const [a,b]=vector(d);arrow(x+a*.35,y+b*.35,d,'#ffe19a')}if(['smelt','split','merge','depot'].includes(e.type)){let ins=e.type==='merge'?[(e.dir+1)%4,(e.dir+3)%4]:[(e.dir+2)%4];for(const d of ins){let [a,b]=vector(d);arrow(x+a*.4,y+b*.4,(d+2)%4,'#a8e7ee')}}}
 function machine(x,y,e,t,ghost=false){
 const A=22*z,B=11*z,active=!ghost&&(e.type==='mine'?e.out.length<4:e.type==='smelt'?e.buf.length>0&&e.out.length<4:e.buf.length>0),blocked=!ghost&&(e.buf.length>=4||e.out.length>=4);
 if(['belt','fast','split','merge'].includes(e.type)){
  diamond(x,y,A*.94,B*.94,'#263b37');const ds=e.type==='split'?[(e.dir+1)%4,(e.dir+3)%4]:[e.dir];
  for(const d of ds){const [a,b]=vector(d);line(x,y,x+a*.48,y+b*.48,'#81928b',10*z);line(x,y,x+a*.48,y+b*.48,e.type==='fast'?'#537c8c':'#495b54',7*z)}
  let ins=e.type==='merge'?[(e.dir+1)%4,(e.dir+3)%4]:e.type==='split'?[(e.dir+2)%4]:e.inputs?.length?e.inputs:[(e.dir+2)%4];for(const d of ins){let [a,b]=vector(d);line(x,y,x+a*.48,y+b*.48,'#81928b',10*z);line(x,y,x+a*.48,y+b*.48,'#495b54',7*z)}
  if(e.type==='split'||e.type==='merge'){block(x,y,10*z,5*z,5*z,e.type==='split'?'#c5a36b':'#83aaa6','#68766b','#4a6058')}
  for(const d of ds)arrow(x,y,d,'#e7d29d');
  if(!ghost)for(let i=0;i<Math.min(3,e.buf.length);i++){let [a,b]=vector(ds[i%ds.length]);let f=blocked?.28-i*.16:((t*.0008*(e.type==='fast'?2:1)+i*.29)%1)-.5;diamond(x+a*f,y+b*f-2*z,3.8*z,2.4*z,e.buf[i].endsWith('plate')?'#f0c77d':'#d7e0d8','#62736a')}
 }else{
  diamond(x+3*z,y+3*z,A*.99,B*.99,'#263c3066');block(x,y,A*.88,B*.88,5*z,'#89998c','#607263','#465b51');
  if(e.type==='mine'){block(x,y-3*z,14*z,7*z,13*z,'#b5c3bb','#82938a','#526d64');block(x-5*z,y-10*z,5*z,3*z,10*z,'#d7b778','#9a8256','#746143');let a=active?t*.009:0;dot(x+4*z,y-11*z,5*z,'#344e46');line(x+4*z-Math.cos(a)*4*z,y-11*z-Math.sin(a)*3*z,x+4*z+Math.cos(a)*4*z,y-11*z+Math.sin(a)*3*z,'#d1ddd2',2*z)}
  if(e.type==='smelt'){block(x,y,15*z,8*z,18*z,'#b58e69','#896e55','#624e42');block(x-7*z,y-10*z,4*z,2.5*z,16*z,'#9baba2','#65796e','#405b51');diamond(x+4*z,y-13*z,7*z,4*z,active?'#ffbb64':'#604f45');line(x+3*z,y+2*z,x+10*z,y-2*z,active?'#f6a14e':'#564b40',3*z)}
  if(e.type==='depot'){block(x,y,19*z,9*z,15*z,'#ddc18a','#a59673','#7b735d');for(let i=0;i<3;i++)line(x-13*z+i*8*z,y-16*z+i*4*z,x-4*z+i*8*z,y-20*z+i*4*z,'#a48c60',1.6*z);block(x+7*z,y+3*z,6*z,3*z,5*z,'#879a91','#6b7b71','#465d52')}
  dot(x+10*z,y-8*z,2.4*z,blocked?'#ed945f':active?'#c3ee9c':'#80958b');
  if(active&&z>.65&&!ghost)for(let i=0;i<4;i++){let f=((t*.00065+i*.25+hash(e.x,e.y))%1);g.globalAlpha=(1-f)*.38;dot(x+(e.type==='smelt'?-7:4)*z+Math.sin(i*7+f*3)*7*z,y-(e.type==='smelt'?29:13)*z-f*20*z,(1+f*3)*z,e.type==='smelt'?'#d4d9ce':'#c3b292');g.globalAlpha=1}
 }
 if(ghost)ports(x,y,e);
 }
 return {
 resize(){const r=c.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);w=Math.max(1,r.width);h=Math.max(1,r.height);c.width=Math.round(w*d);c.height=Math.round(h*d);g.setTransform(d,0,0,d,0,0)},
 tile(x,y){return unproject(x,y).map(Math.round)},
 pan(dx,dy){cx=Math.max(-999980,Math.min(999980,cx-dx/(44*z)-dy/(22*z)));cy=Math.max(-999980,Math.min(999980,cy+dx/(44*z)-dy/(22*z)))},
 zoom(f){z=Math.max(.55,Math.min(2.4,z*f))},
 home(){cx=6;cy=5;z=1},
 draw(s,t,preview,mode,selection){
  g.fillStyle='#84976e';g.fillRect(0,0,w,h);const corners=[[0,0],[w,0],[0,h],[w,h]].map(p=>unproject(...p));
  const minX=Math.floor(Math.min(...corners.map(p=>p[0])))-3,maxX=Math.ceil(Math.max(...corners.map(p=>p[0])))+3,minY=Math.floor(Math.min(...corners.map(p=>p[1])))-3,maxY=Math.ceil(Math.max(...corners.map(p=>p[1])))+3;
  const tiles=[];for(let sum=minX+minY;sum<=maxX+maxY;sum++)for(let x=Math.max(minX,sum-maxY);x<=Math.min(maxX,sum-minY);x++){let y=sum-x,[a,b]=project(x,y);if(a<-60||a>w+60||b<-60||b>h+60)continue;let type=terrain(x,y),e=s.entities[key(x,y)];tiles.push({x,y,a,b,type,e});diamond(a,b,22*z,11*z,colors[type],'#4c654b44');if(['iron','copper'].includes(type))for(let i=0;i<3;i++)diamond(a+(hash(x+i,y)-.5)*22*z,b+(hash(x,y+i)-.5)*10*z,3*z,2*z,type==='iron'?'#c8d0ca':'#d4a176');if(type==='water')line(a-5*z,b,a+5*z,b,'#afd0cf55',z)}
  for(const {x,y,a,b,type,e} of tiles){if(type==='tree'&&!e){line(a,b,a,b-15*z,'#78674e',3*z);poly([[a,b-32*z],[a-11*z,b-6*z],[a,b+2*z],[a+11*z,b-6*z]],'#43694a');poly([[a,b-32*z],[a,b+2*z],[a+11*z,b-6*z]],'#34533e')}if(e){let inputs=[];for(let d=0;d<4;d++){const v=s.entities[key(x+D[d][0],y+D[d][1])];if(v&&v.type!=='depot'&&(v.type==='split'?[(v.dir+1)%4,(v.dir+3)%4].includes((d+2)%4):v.dir===(d+2)%4))inputs.push(d)}machine(a,b,{...e,inputs},t);if(selection&&selection[0]===x&&selection[1]===y)ports(a,b,e)}}
  if(preview)for(const e of preview.tiles){let [a,b]=project(e.x,e.y);diamond(a,b,22*z,11*z,preview.ok?'#85d5a477':'#ea827577',preview.ok?'#b9f4c9':'#ffb2a1');g.globalAlpha=.68;machine(a,b,{...e,type:mode,buf:[],out:[]},t,true);g.globalAlpha=1}
 }
 };
}
