export const TICK_MS = 50;
export function createClock({maxSteps=5}={}) {
  if (!Number.isSafeInteger(maxSteps)||maxSteps<1) throw new RangeError('Invalid maxSteps');
  let remainder=0, tick=0;
  return {
    get tick(){return tick;},
    advance(elapsed,onTick){
      if (!Number.isFinite(elapsed)||elapsed<0) throw new RangeError('Invalid elapsed time');
      remainder+=Math.min(elapsed,TICK_MS*maxSteps);
      let steps=0;
      while(remainder>=TICK_MS && steps<maxSteps){
        onTick(tick+1); tick++; steps++; remainder-=TICK_MS;
      }
      return steps;
    },
    resetElapsed(){remainder=0;}
  };
}
