import test from 'node:test';
import assert from 'node:assert/strict';
import {demo,step,fresh,place,key} from '../web/engine.js';
test('demo exports 60 plates per simulated minute after warmup',()=>{let s=demo();for(let i=0;i<240;i++)step(s);let sold=s.sold,tech=s.tech;for(let i=0;i<120;i++)step(s);assert.equal(s.sold-sold,60);assert.equal(s.tech-tech,120)});
test('blocked output has finite buffers',()=>{let s=demo();delete s.entities[key(10,5)];for(let i=0;i<500;i++)step(s);assert.equal(s.sold,0);for(let e of Object.values(s.entities)){assert.ok(e.buf.length<=4);assert.ok(e.out.length<=4)}});
test('invalid placement does not charge',()=>{let s=fresh();assert.equal(place(s,0,0,'mine'),false);assert.equal(s.cash,1500)});
test('serialized state replays deterministically',()=>{let s=demo();for(let i=0;i<100;i++)step(s);let copy=JSON.parse(JSON.stringify(s));for(let i=0;i<100;i++){step(s);step(copy)}assert.deepEqual(s,copy)});
