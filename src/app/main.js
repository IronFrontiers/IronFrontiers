import {project} from '../core/grid.js';
const canvas=document.querySelector('#world'),ctx=canvas.getContext('2d');
for(let y=0;y<8;y++)for(let x=0;x<8;x++){
  const p=project({x,y});const sx=p.x+320,sy=p.y+24;
  ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+32,sy+16);ctx.lineTo(sx,sy+32);ctx.lineTo(sx-32,sy+16);ctx.closePath();
  ctx.fillStyle=(x+y)%2?'#62734c':'#71835a';ctx.fill();ctx.strokeStyle='#29392b';ctx.stroke();
}
document.querySelector('#status').textContent='v0.0.1 • Isometric projection preview';
