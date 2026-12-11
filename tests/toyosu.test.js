import test from 'node:test';
import assert from 'node:assert/strict';
import * as trip from '../data/trip.js';
import {ATTRACTIONS} from '../data/attractions.js';
import {ROUTES} from '../data/routes.js';

test('Ginza shopping and dinner stay in Toyosu; Kinshicho version retains its local shop',()=>{
 const ginza=trip.makeDays('ginza')[2].stops;
 assert.equal(ginza.find(s=>s.id==='d3-aka').placeId,'akachan-toyosu');
 assert.equal(ginza.find(s=>s.id==='d3-dinner').placeId,'bubbagump-toyosu');
 assert.equal(trip.makeDays('kinshicho')[2].stops.find(s=>s.id==='d3-aka').placeId,'akachan');
 assert.ok(ATTRACTIONS.find(p=>p.id==='akachan-toyosu').official.endsWith('/275'));
 assert.ok(ROUTES.ginza['tower>akachan-toyosu:taxi'].geometry.length>10);
 assert.ok(ROUTES.ginza['toyosu-dinner>hotel:taxi'].geometry.length>10);
});
test('saved-plan upgrade preserves dates, times, completion and custom restaurant choices',()=>{
 assert.equal(typeof trip.upgradeToyosuPlan,'function');
 const days=trip.makeDays('kinshicho');const shop=days[2].stops.splice(9,1)[0];
 shop.time='19:05';shop.done=true;shop.note='우리 가족 메모';days[0].stops.push(shop);
 days[2].stops.find(s=>s.id==='d3-dinner').placeId='keitei';
 const out=trip.upgradeToyosuPlan(days);const moved=out[0].stops.at(-1);
 assert.equal(moved.placeId,'akachan-toyosu');assert.equal(moved.time,'19:05');assert.equal(moved.done,true);assert.match(moved.note,/우리 가족 메모/);
 assert.equal(out[2].stops.find(s=>s.id==='d3-dinner').placeId,'keitei');
 assert.equal(shop.placeId,'akachan');
 assert.deepEqual(trip.upgradeToyosuPlan(out),out);
});
