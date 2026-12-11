import {makeDays} from '../data/trip.js';
import {ATTRACTIONS} from '../data/attractions.js';
import {RESTAURANTS} from '../data/restaurants.js';
const places=Object.fromEntries([...ATTRACTIONS,...RESTAURANTS].map(p=>[p.id,p]));
const labels={'d1-icn':'청주공항 도착 · 출국 수속','d1-nrt':'나리타T3 도착 · 입국·짐·공항 점심','d1-checkin':'호텔 체크인 · 수유·가족 휴식','d1-sola':'소라마치 쇼핑 · 수유·기저귀','d1-sky':'스카이트리 외관 야경','d1-end':'호텔 복귀','d2-breakfast':'호텔 조식','d2-depart':'호텔 출발 · 지하철','d2-hara':'오모카도·메이지진구마에 주변 쇼핑','d2-rest':'카페 · 아기 낮잠·가족 휴식','d2-end':'호텔 복귀','d3-breakfast':'호텔 조식','d3-depart':'호텔 출발','d3-ginza':'긴자 쇼핑 · 백화점 한 곳 중심','d3-rest':'카페 · 수유·이유식·낮잠','d3-end':'호텔 복귀 · 귀국 짐 정리','d4-wake':'호텔 조식','d4-checkout':'체크아웃 · 프런트에 짐 보관','d4-shopping':'긴자 주변 쇼핑 · 카페','d4-bags':'호텔에서 짐 찾기 · 아기 준비','d4-transfer':'공항으로 출발 계획 · 교통편 미정','d4-nrt':'나리타T3 도착 목표 · 수속·이른 저녁','d4-icn':'청주공항 도착'};
const result=makeDays('ginza').map(d=>d.stops.flatMap(s=>{
 const p=places[s.placeId],text=labels[s.id]||p.name,category=s.isRest?'rest':s.placeId==='hotel'||p.category==='airport'?'neutral':p.category;
 const out=[[s.time,text,category]];
 if(s.id==='d1-nrt')out.unshift(['09:45','RF322 · 청주공항 출발','neutral']);
 if(s.id==='d4-icn')out.unshift(['18:55','RF323 · 나리타T3 출발','neutral']);
 return out;
}));
console.log(JSON.stringify(result));
