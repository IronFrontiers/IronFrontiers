import test from 'node:test';
import assert from 'node:assert/strict';
import {chunkOf,project,unproject} from '../src/core/grid.js';
import {createClock} from '../src/simulation/clock.js';
test('projection round trip',()=>{for(const p of [{x:0,y:0},{x:-5,y:12},{x:31,y:9}])assert.deepEqual(unproject(project(p)),p);});
test('negative chunk boundaries',()=>{assert.deepEqual(chunkOf({x:-1,y:32}),{x:-1,y:1});});
test('fixed steps and remainder',()=>{const c=createClock(), ticks=[]; c.advance(49,t=>ticks.push(t));c.advance(101,t=>ticks.push(t));assert.deepEqual(ticks,[1,2,3]);});
test('catch-up is bounded',()=>{const c=createClock();assert.equal(c.advance(100000,()=>{}),5);assert.equal(c.tick,5);});
test('invalid inputs rejected',()=>{assert.throws(()=>chunkOf({x:0.1,y:0}));assert.throws(()=>createClock().advance(-1,()=>{}));});
