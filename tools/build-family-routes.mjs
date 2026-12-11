import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {writeFile} from 'node:fs/promises';
import {ATTRACTIONS} from '../data/attractions.js';
import {RESTAURANTS} from '../data/restaurants.js';
import {ROUTES} from '../data/routes.js';
const exec=promisify(execFile),places=Object.fromEntries([...ATTRACTIONS,...RESTAURANTS].map(p=>[p.id,p]));
places.hotel={...places.ginzaHotel,id:'hotel'};
const out={},jobs=[['hotel','kaminarimon','taxi'],['sensoji','bincho-solamachi','taxi'],['skytree','hotel','taxi'],['meiji','bills-omotesando','walk'],['omokado','hachiko','taxi'],['ginza','matsuya','walk'],['matsuya','zojoji','taxi'],['hotel','keitei','walk'],['keitei','ginza','walk'],['ginza','hotel','walk']];
for(const [from,to,mode]of jobs){
 const a=places[from],b=places[to],profile=mode==='walk'?'routed-foot/route/v1/foot':'routed-car/route/v1/driving';
 const url=`https://routing.openstreetmap.de/${profile}/${a.lng},${a.lat};${b.lng},${b.lat}?overview=full&geometries=geojson`;
 try{const {stdout}=await exec('curl.exe',['--ssl-revoke-best-effort','--connect-timeout','8','--max-time','24','-sSL',url],{maxBuffer:4000000});const data=JSON.parse(stdout),r=data.routes?.[0];if(data.code!=='Ok'||!r)throw Error(data.code||'route unavailable');
 const km=Math.round(r.distance/10)/100;out[`${from}>${to}:${mode}`]={minutes:mode==='walk'?Math.ceil(km/3*60):Math.ceil(r.duration/60)+15,km,fareYen:mode==='walk'?0:null,transfers:0,geometry:r.geometry.coordinates.map(([lng,lat])=>[lat,lng]),kind:mode==='walk'?'walk':'road',verified:false,checked:'2026-12-11',source:url,label:mode==='walk'?'OSM 도보 경로 · 시속3km 계획값':'OSM 차량 경로 · 주행+승하차·정체 여유15분',note:'주소 기준 건물 좌표 사이 경로. 출입구·엘리베이터·현장 동선은 별도 확인.'};console.log(from,to,mode,km,out[`${from}>${to}:${mode}`].minutes);
 }catch(e){console.log('UNVERIFIED',from,to,e.message.slice(0,100));}
}
// Same mall/building: no invented indoor line or measured distance.
for(const [a,b,minutes]of [['bincho-solamachi','solamachi',10],['bills-omotesando','omokado',10],['bubbagump-toyosu','akachan-toyosu',10]])out[`${a}>${b}:walk`]={minutes,km:null,fareYen:0,transfers:0,geometry:null,kind:'schematic',verified:false,checked:'2026-12-11',source:'공식 건물·층수 확인. 실내 경로·거리 미확보.',label:'같은 건물 실내 이동 · 10분은 엘리베이터·매장 이동 계획값'};
out['tower>bubbagump-toyosu:taxi']={...ROUTES.ginza['tower>akachan-toyosu:taxi'],note:'라라포트 도요스 건물까지의 차량 경로. 매장 입구는3층, 현장 동선 별도.'};
await writeFile('data/family-routes.js','// OSM surface routes and explicitly unmeasured indoor connections.\nexport const FAMILY_ROUTES = '+JSON.stringify(out,null,2)+';\n');
