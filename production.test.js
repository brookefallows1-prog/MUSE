import {test} from 'node:test';import assert from 'node:assert/strict';import {interfaces,block,transform,productionState} from './production.js';import {fresh} from './core.js';import {upgrade} from './engine.js';
test('seven distinct interfaces',()=>assert.equal(new Set(interfaces).size,7));
test('block edits shared steps',()=>{const p=fresh();block(p,0,0);assert.deepEqual(p.steps[0].slice(0,4),[false,false,false,false]);block(p,0,0);assert.ok(p.steps[0].slice(0,4).every(Boolean))});
test('trim reverse preserves source',()=>{const d=Float32Array.from({length:1000},(_,i)=>i);const o=transform(d,{start:.2,end:.8,reverse:true});assert.equal(o.length,600);assert.equal(o[100],699);assert.equal(d[200],200)});
test('production settings survive backup',()=>{const p=upgrade(fresh());p.production.wave[0]={start:.2,end:.8,reverse:true};p.production.bars=8;assert.deepEqual(upgrade(JSON.parse(JSON.stringify(p))),p)});
test('invalid edits sanitized',()=>assert.deepEqual(productionState({production:{bars:999,wave:[{start:1,end:0}]}}).production,{bars:4,wave:[null,null,null,null,null]}));
