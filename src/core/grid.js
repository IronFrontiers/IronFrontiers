/** @typedef {{x:number,y:number}} Point */
export const CHUNK_SIZE = 32;
/** @param {Point} p */
export function chunkOf(p) {
  if (!Number.isSafeInteger(p.x) || !Number.isSafeInteger(p.y)) throw new TypeError('Expected integer coordinates');
  return {x:Math.floor(p.x/CHUNK_SIZE),y:Math.floor(p.y/CHUNK_SIZE)};
}
/** @param {Point} p @param {number} width @param {number} height */
export function project(p,width=64,height=32) {
  return {x:(p.x-p.y)*width/2,y:(p.x+p.y)*height/2};
}
/** @param {Point} p @param {number} width @param {number} height */
export function unproject(p,width=64,height=32) {
  return {x:p.x/width+p.y/height,y:p.y/height-p.x/width};
}
