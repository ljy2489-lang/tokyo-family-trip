import test from 'node:test';
import assert from 'node:assert/strict';
import {makeDays,upgradeFamilyMeals} from '../data/trip.js';
import {RESTAURANTS} from '../data/restaurants.js';
import {ATTRACTIONS} from '../data/attractions.js';
import {RESTAURANT_REVIEWS} from '../data/restaurant-reviews.js';
import {ROUTES} from '../data/routes.js';
import {computeDay} from '../engine.js';
test('six non-Chinese meals meet sourced Google threshold and fit the sightseeing order',()=>{
 const days=makeDays('ginza'),ids=days.flatMap(d=>d.stops.map(s=>s.placeId)).filter(id=>RESTAURANTS.some(p=>p.id===id));
 assert.deepEqual(ids,['bincho-solamachi','bills-omotesando','d47','sushizanmai','bubbagump-toyosu','keitei']);
 for(const id of ids){assert.ok(RESTAURANT_REVIEWS[id].value>=4);assert.equal(RESTAURANT_REVIEWS[id].provider,'Google 재게시 참고');}
 assert.ok(days[0].stops.findIndex(s=>s.id==='d1-meal')<days[0].stops.findIndex(s=>s.id==='d1-sky'));
 assert.ok(days[2].stops.findIndex(s=>s.id==='d3-dinner')<days[2].stops.findIndex(s=>s.id==='d3-aka'));
 const places=Object.fromEntries([...ATTRACTIONS,...RESTAURANTS].map(p=>[p.id,p]));places.hotel={...places.ginzaHotel,id:'hotel'};
 for(const d of days){const r=computeDay(d,places,ROUTES.ginza);assert.ok(r.rows.every(row=>row.late===0),JSON.stringify(r.rows.filter(row=>row.late).map(row=>[row.stop.id,row.late])));}
});
test('one-time family meal migration preserves custom times, notes, moved shopping and custom restaurants',()=>{
 const old=makeDays('kinshicho');old[0].stops.find(s=>s.id==='d1-meal').done=true;
 old[1].stops.find(s=>s.id==='d2-lunch').note='우리 가족 메모';
 const shop=old[2].stops.splice(old[2].stops.findIndex(s=>s.id==='d3-aka'),1)[0];shop.time='18:30';old[0].stops.push(shop);
 old[2].stops.find(s=>s.id==='d3-dinner').placeId='keitei';
 const before=structuredClone(old),out=upgradeFamilyMeals(old,'ginza');
 assert.deepEqual(old,before);assert.equal(out[0].stops.find(s=>s.id==='d1-meal').done,true);
 assert.equal(out[0].stops.find(s=>s.id==='d3-aka').time,'18:30');
 assert.equal(out[2].stops.find(s=>s.id==='d3-dinner').placeId,'keitei');
 assert.match(out[1].stops.find(s=>s.id==='d2-lunch').note,/우리 가족 메모/);
 assert.deepEqual(upgradeFamilyMeals(out,'ginza'),out);assert.deepEqual(upgradeFamilyMeals(old,'kinshicho'),old);
});
