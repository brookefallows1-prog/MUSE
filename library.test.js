import {test} from 'node:test';import assert from 'node:assert/strict';import {catalog,packs,samples,libraryState} from './library.js';import {fresh} from './core.js';import {upgrade} from './engine.js';
test('3000 unique recipes and 30 packs',()=>{assert.equal(catalog.length,3000);assert.equal(new Set(catalog.map(a=>a.id)).size,3000);assert.equal(new Set(catalog.map(a=>a.pack)).size,30)});
test('every recipe generates finite non-silent bounded audio',()=>{for(const a of catalog){const s=samples(a,8000);let peak=0;for(const x of s){assert.ok(Number.isFinite(x));peak=Math.max(peak,Math.abs(x))}assert.ok(peak>0.001&&peak<=1,a.id)}});
test('deterministic recipe',()=>assert.deepEqual(samples(catalog[3]),samples(catalog[3])));
test('legacy migration and vault backup round trip',()=>{const p=upgrade(fresh());p.vault.favorites=[catalog[0].id];p.vault.slots[0]=catalog[0].id;assert.deepEqual(upgrade(JSON.parse(JSON.stringify(p))),p)});
test('invalid vault references removed',()=>assert.deepEqual(libraryState({vault:{favorites:['bad'],slots:['bad']}}).vault,{favorites:[],slots:Array(5).fill(null)}));
