import test from 'node:test';
import assert from 'node:assert/strict';
import { travel, computeDay, expenseTotals, budget, intensity, toMin, fmt } from '../engine.js';

const places = {
 a:{id:'a',name:'호텔',lat:35.7,lng:139.7,category:'hotel'},
 b:{id:'b',name:'관광',lat:35.71,lng:139.72,category:'sight',admissionYen:1000},
 c:{id:'c',name:'카페',lat:35.72,lng:139.73,category:'cafe',mealRange:[500,1000]},
 airport:{id:'airport',name:'나리타공항 제3터미널',lat:35.77,lng:140.39,category:'airport'}
};
const routes={'a>b:taxi':{minutes:20,km:4,fareYen:2000,geometry:[[35.7,139.7],[35.71,139.72]],kind:'road'},'a>b:metro':{minutes:25,km:5,fareYen:200,transfers:1,geometry:null,kind:'schematic'}};
test('rail never borrows a road route or draws an invented geometry',()=>{
 const t=travel(places.a,places.c,'metro',routes);
 assert.equal(t.kind,'schematic'); assert.equal(t.geometry,null); assert.equal(t.km,null); assert.match(t.label,/직선/);
 assert.equal(travel(places.b,places.a,'metro',routes).known,false);
});
test('taxi reverse preserves distance and reverses a copied geometry',()=>{
 const t=travel(places.b,places.a,'taxi',routes); assert.equal(t.km,4); assert.deepEqual(t.geometry,[[35.71,139.72],[35.7,139.7]]); assert.equal(routes['a>b:taxi'].geometry[0][0],35.7);
});
test('same location costs no time or distance',()=>{assert.equal(travel(places.a,places.a,'walk',{}).minutes,0);});
test('cancelled stops are skipped and reordered stops change incoming route',()=>{
 const d={id:'d1',stops:[{id:'1',placeId:'a',time:'09:00',stay:60},{id:'2',placeId:'c',time:'09:30',stay:30,cancelled:true},{id:'3',placeId:'b',time:'10:00',stay:30,mode:'taxi'}]};
 const out=computeDay(d,places,routes); assert.equal(out.rows.length,2); assert.equal(out.rows[1].start,620); assert.equal(out.rows[1].late,20); assert.ok(out.warnings.length);
 assert.equal(computeDay({...d,stops:[d.stops[2],d.stops[0]]},places,routes).rows[0].travel.minutes,0);
});
test('day four warns when Narita target arrival is later than 08:00',()=>{
 const out=computeDay({id:'day4',date:'2027-02-10',stops:[{id:'s',placeId:'a',time:'07:30',stay:0},{id:'t',placeId:'airport',time:'08:00',stay:10,mode:'jr'}]},places,{'a>airport:jr':{minutes:90,km:70,fareYen:2000,kind:'schematic'}});
 assert.ok(out.warnings.some(x=>x.includes('08:00')));
});
test('expenses retain JPY and KRW and convert consistently',()=>{
 const x=expenseTotals([{amount:1000,currency:'JPY'},{amount:9500,currency:'KRW'}],9.5);
 assert.equal(x.jpy,2000); assert.equal(x.krw,19000); assert.equal(x.original.JPY,1000); assert.equal(x.original.KRW,9500);
});
test('six adults use two taxis, rail fares use six tickets, and unknown costs remain visible',()=>{
 const days=[{id:'d1',stops:[{id:'1',placeId:'a',time:'09:00',stay:10},{id:'2',placeId:'b',time:'10:00',stay:60,mode:'taxi'},{id:'3',placeId:'c',time:'12:00',stay:30,mode:'walk'}]}];
 const x=budget(days,places,routes,{rate:9.5,airportOneWay:0,shopping:0});
 assert.equal(x.transport.taxi.knownYen,4000); assert.equal(x.transport.rail.knownYen,1200); assert.equal(x.admission.min,6000); assert.equal(x.cafe.min,3000); assert.ok(x.missing.length>0); assert.equal(x.baseKRW,3280458); assert.equal(x.krw.min,Math.round(x.yen.min*9.5)+3280458);
});
test('unknown walking distance is not counted as actual walking',()=>{
 const rows=computeDay({stops:[{id:'1',placeId:'a',time:'09:00',stay:30},{id:'2',placeId:'b',time:'10:00',stay:30,mode:'walk'}]},places,{}).rows;
 const x=intensity(rows); assert.equal(x.walkKm,0); assert.equal(x.walkUnknown,true); assert.equal(x.steps,0);
});
test('time formatting supports next day without wrapping the schedule',()=>{assert.equal(toMin('08:05'),485); assert.equal(fmt(1500),'25:00');});
test('subway pass caps only explicitly covered fares and airport fares stay separate',()=>{
 const day={id:'d1',stops:[{id:'1',placeId:'a',time:'09:00',stay:0},{id:'2',placeId:'b',time:'10:00',stay:0,mode:'metro'},{id:'3',placeId:'airport',time:'12:00',stay:0,mode:'jr'}]};
 const r={'a>b:metro':{minutes:10,km:2,fareYen:3000,pass:true},'b>airport:jr':{minutes:50,km:50,fareYen:2000,pass:false}};
 const x=budget([day],places,r,{subwayPass:2000,rate:9.5});
 assert.equal(x.transport.rail.knownYen,24000); assert.equal(x.transport.rail.passYen,12000);
});
test('invalid amount remains missing and explicit zero is a real expense',()=>{
 const x=expenseTotals([{label:'빈 비용',amount:null,currency:'JPY'},{amount:0,currency:'JPY'}],9.5);
 assert.equal(x.missing.length,1);assert.equal(x.jpy,0);
});
test('Shibuya Sky warns when computed arrival misses 16:30 target',()=>{
 const p={...places,sky:{id:'sky',name:'시부야 스카이',category:'attraction',lat:35.65,lng:139.70}};
 const x=computeDay({stops:[{id:'1',placeId:'a',time:'15:30',stay:60},{id:'2',placeId:'sky',time:'16:30',stay:60,mode:'metro'}]},p,{'a>sky:metro':{minutes:30,fareYen:200,kind:'schematic'}});
 assert.ok(x.warnings.some(w=>w.includes('16:30 입장 목표')&&w.includes('시부야')));
});
test('editable city assumptions compare two taxi cars against six rail tickets',()=>{
 const days=[{id:'d1',stops:[{id:'1',placeId:'a',time:'09:00',stay:0},{id:'2',placeId:'b',time:'10:00',stay:0,mode:'taxi'}]}];
 const x=budget(days,places,{}, {taxiPerCar:3500,railPerAdult:300,baseKRW:0});
 assert.equal(x.transport.taxi.knownYen,7000);assert.equal(x.transport.rail.knownYen,1800);assert.equal(x.transport.mixed.knownYen,7000);
 assert.equal(x.transport.taxi.assumptions.length,1);assert.ok(x.transport.taxi.assumptions[0].includes('계획'));
});
test('city fare assumptions never price airport journeys and explicit airport rail budget is party-scaled',()=>{
 const days=[{id:'d1',stops:[{id:'1',placeId:'a',time:'06:00',stay:0},{id:'2',placeId:'airport',time:'08:00',stay:0,mode:'van'}]}];
 const settings={taxiPerCar:3500,railPerAdult:300,airportOneWay:null,baseKRW:0};
 const x=budget(days,places,{},settings);assert.equal(x.transport.taxi.knownYen,0);assert.ok(x.transport.taxi.missing.length);assert.equal(x.transport.rail.knownYen,0);
 const y=budget(days,places,{}, {...settings,railAirportPerAdult:2500});assert.equal(y.transport.rail.knownYen,15000);assert.equal(y.transport.mixed.knownYen,0);assert.ok(y.transport.rail.assumptions.length);
});
test('verified saved prices take precedence over editable planning assumptions',()=>{
 const days=[{stops:[{id:'1',placeId:'a',time:'09:00',stay:0},{id:'2',placeId:'b',time:'10:00',stay:0,mode:'taxi'}]}];
 const x=budget(days,places,routes,{taxiPerCar:3500,railPerAdult:300,baseKRW:0});assert.equal(x.transport.taxi.knownYen,4000);assert.equal(x.transport.rail.knownYen,1200);assert.equal(x.transport.taxi.assumptions.length,0);
});
