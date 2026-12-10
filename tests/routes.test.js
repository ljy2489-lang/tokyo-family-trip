import test from 'node:test';
import assert from 'node:assert/strict';
import {ROUTES} from '../data/routes.js';
import {ATTRACTIONS} from '../data/attractions.js';
import {RESTAURANTS} from '../data/restaurants.js';
import {makeDays} from '../data/trip.js';
import {travel,computeDay,budget} from '../engine.js';
for(const variant of ['kinshicho','ginza']){
 const places=Object.fromEntries([...ATTRACTIONS,...RESTAURANTS].map(p=>[p.id,p]));
 places.hotel={...places[variant==='ginza'?'ginzaHotel':'hotel'],id:'hotel'};
 for(const id of ['narita2','narita3','incheon'])places[id]={...places[id],category:'airport'};
 test(`${variant}: stored rail routes never use roads and flights use no surface geometry`,()=>{
  for(const [key,r] of Object.entries(ROUTES[variant])){
   if(/:(metro|jr|flight)$/.test(key)){assert.equal(r.geometry,null);assert.notEqual(r.kind,'road');}
   if(r.geometry){assert.ok(r.geometry.length>=2);assert.ok(['road','walk'].includes(r.kind));assert.ok(r.km>=0);assert.ok(r.source.startsWith('https://routing.openstreetmap.de/'));}
  }
  assert.equal(ROUTES[variant]['incheon>narita2:flight'].minutes,135);
 });
 test(`${variant}: default day4 uses actual road route and surfaces the 08:00 target if late`,()=>{
  const r=ROUTES[variant]['hotel>narita3:van'];assert.equal(r.kind,'road');assert.ok(r.km>40);
  const result=computeDay(makeDays(variant)[3],places,ROUTES[variant]);assert.ok(result.rows.find(x=>x.place.id==='narita3').travel.geometry.length>10);
  const airport=result.rows.find(x=>x.place.id==='narita3');if(airport.start>480)assert.ok(result.warnings.some(w=>w.includes('08:00')));
 });
 test(`${variant}: changed sequence has an honest fallback when no path is saved`,()=>{
  const t=travel(places.meiji,places.narita3,'metro',ROUTES[variant]);assert.equal(t.known,false);assert.equal(t.geometry,null);assert.equal(t.km,null);
 });
 test(`${variant}: scheduled rest counts and exterior skytree has no admission-slot warning`,()=>{
  const day2=computeDay(makeDays(variant)[1],places,ROUTES[variant]);assert.ok(day2.intensity.restMinutes>=120);
  assert.ok(!computeDay(makeDays(variant)[0],places,ROUTES[variant]).warnings.some(w=>w.includes('스카이트리 16:30')));
 });
 test(`${variant}: unquoted airport travel remains missing and cafe is separate from admission`,()=>{
  const x=budget(makeDays(variant),places,ROUTES[variant],{airportOneWay:null,baseKRW:0,skyTicket:3400});
  assert.ok(x.missing.some(w=>w.includes('van')));assert.ok(x.cafe.min>=10800);assert.equal(x.baseKRW,0);
 });
}
