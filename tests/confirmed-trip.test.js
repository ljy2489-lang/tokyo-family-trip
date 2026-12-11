import test from 'node:test';
import assert from 'node:assert/strict';
import * as trip from '../data/trip.js';
test('confirmed Cheongju flights and hotel breakfasts replace early-return plan',()=>{
 const days=trip.makeDays('ginza');
 assert.equal(days[0].stops.find(s=>s.id==='d1-icn').placeId,'cheongju');
 assert.equal(days[0].stops.find(s=>s.id==='d1-nrt').time,'11:55');
 assert.equal(days[0].stops.find(s=>s.id==='d1-nrt').placeId,'narita3');
 assert.equal(days[3].stops.find(s=>s.id==='d4-checkout').time,'11:00');
 assert.equal(days[3].stops.find(s=>s.id==='d4-icn').time,'21:30');
 assert.equal(days[3].stops.find(s=>s.id==='d4-icn').placeId,'cheongju');
 assert.ok(days[3].stops.some(s=>s.placeId==='keitei'));
 assert.ok(!days[2].stops.some(s=>s.placeId==='keitei'));
 for(const i of [1,2,3])assert.ok(days[i].stops.some(s=>s.placeId==='hotel'&&/조식/.test(s.note)));
 assert.ok(days[3].airportTarget===960);
});
test('flight migration preserves custom activity, expenses-independent data and shopping edits',()=>{
 assert.equal(typeof trip.upgradeConfirmedTrip,'function');
 const days=trip.makeDays('ginza');days[0].stops.find(s=>s.id==='d1-nrt').time='12:05';
 days[2].stops.find(s=>s.id==='d3-aka').time='19:00';
 days[3].stops.push({id:'family-custom',placeId:'ginza',time:'12:30',stay:20,mode:'walk',note:'가족 메모',done:true});
 const out=trip.upgradeConfirmedTrip(days,'ginza');
 assert.equal(out[0].stops.find(s=>s.id==='d1-nrt').time,'11:55');
 assert.equal(out[2].stops.find(s=>s.id==='d3-aka').time,'19:00');
 assert.equal(out[3].stops.find(s=>s.id==='family-custom').done,true);
 assert.deepEqual(trip.upgradeConfirmedTrip(out,'ginza'),out);
 assert.equal(days[0].stops.find(s=>s.id==='d1-nrt').time,'12:05');
});
