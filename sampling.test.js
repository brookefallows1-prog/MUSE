import {test} from 'node:test';import assert from 'node:assert/strict';import {processSample,samplingState,extra} from './sampling.js';import {fresh} from './core.js';import {upgrade,instruments} from './engine.js';
const e={start:0,end:1,pitch:0,stretch:1,reverse:false};const data=Array.from({length:2400},(_,i)=>Math.sin(i*.1));
test('legacy project migration',()=>{const p=fresh();assert.deepEqual(upgrade(p).steps,p.steps);assert.equal(upgrade(p).sampling.slots.length,5)});
test('six additional instruments',()=>{for(const instrument of extra)assert.equal(upgrade({...fresh(),sound:{instrument}}).sound.instrument,instrument);assert.equal(instruments.length,14)});
test('trim and reverse preserve source',()=>{const a=[.1,.2,.3,.4];const b=processSample(a,24000,{...e,start:.25,end:.75,reverse:true});assert.ok(Math.abs(b[0]-.3)<1e-6);assert.deepEqual(a,[.1,.2,.3,.4])});
test('stretch duration and finite output',()=>{for(const pitch of [-24,0,24])for(const stretch of [.5,1,2]){const b=processSample(data,24000,{...e,pitch,stretch});assert.equal(b.length,Math.round(data.length*stretch));assert.ok(b.every(Number.isFinite));assert.ok(b.some(x=>Math.abs(x)>.1))}});
test('sample backup round trip',()=>{const p=upgrade(fresh());p.sampling.assets.push({id:'a',name:'clip',rate:24000,data});p.sampling.slots[0]={...e,id:'a'};assert.deepEqual(upgrade(JSON.parse(JSON.stringify(p))).sampling,p.sampling)});
test('reject invalid sample data',()=>{assert.equal(samplingState({sampling:{assets:[{id:'a',name:'a',rate:24000,data:[2]}]}}).sampling.assets.length,0)});
