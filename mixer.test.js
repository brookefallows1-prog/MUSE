import test from 'node:test';import assert from 'node:assert/strict';import {fresh} from './core.js';import {upgrade} from './engine.js';import {audible,peakDb,triggerDuck} from './mixer.js';
test('legacy mixer defaults preserve data',()=>{const p=fresh(),q=upgrade(p);assert.deepEqual(q.steps,p.steps);assert.equal(q.mix.channels.length,7);assert.equal(q.mix.channels[0].gain,1)});
test('mixer round trip',()=>{const p=upgrade(fresh());p.mix.channels[3].pan=-.5;assert.deepEqual(upgrade(JSON.parse(JSON.stringify(p))).mix,p.mix)});
test('reject invalid EQ',()=>{const p=upgrade(fresh());p.mix.channels[0].low=99;assert.throws(()=>upgrade(p))});
test('solo and mute',()=>{const p=upgrade(fresh());p.mix.channels[2].solo=true;assert.equal(audible(p.mix,0),false);assert.equal(audible(p.mix,2),true);p.mix.channels[2].mute=true;assert.equal(audible(p.mix,2),false)});
test('meter reads actual samples',()=>{assert.ok(Math.abs(peakDb({fftSize:2,getFloatTimeDomainData:a=>a.set([.5,-.5])})+6.0206)<.001)});
test('kick duck envelope',()=>{const p=upgrade(fresh());p.mix.channels[3].duck=1;const calls=[];const g={cancelScheduledValues:()=>{},setValueAtTime:(...a)=>calls.push(a),linearRampToValueAtTime:(...a)=>calls.push(a)};triggerDuck({channels:Array.from({length:7},()=>({duck:{gain:g}}))},p,2);assert.ok(Math.abs(calls[0][0]-.1)<1e-8);assert.deepEqual(calls[1],[1,2.18])});
