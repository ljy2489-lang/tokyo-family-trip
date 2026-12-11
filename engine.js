/** Pure planning calculations. All unsourced estimates remain explicitly unknown. */
export const clone = value => structuredClone(value);
export function toMin(value) {
 if (typeof value === 'number') return value;
 const m=/^(\d{1,3}):([0-5]\d)$/.exec(String(value??''));
 return m ? Number(m[1])*60+Number(m[2]) : 0;
}
export function fmt(value) { const n=Math.max(0,Math.round(Number(value)||0)); return `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`; }
export function googleDirections(a,b,mode='walk') {
 const query=p=>Number.isFinite(p?.lat)&&Number.isFinite(p?.lng)?`${p.lat},${p.lng}`:p?.name||'';
 const m={walk:'walking',taxi:'driving',van:'driving',metro:'transit',jr:'transit',skyliner:'transit',flight:'transit'}[mode]||'transit';
 return `https://www.google.com/maps/dir/?api=1&hl=ko&origin=${encodeURIComponent(query(a))}&destination=${encodeURIComponent(query(b))}&travelmode=${m}`;
}
function directDistance(a,b) {
 if (![a?.lat,a?.lng,b?.lat,b?.lng].every(Number.isFinite)) return null;
 const rad=x=>x*Math.PI/180, dlat=rad(b.lat-a.lat),dlng=rad(b.lng-a.lng);
 const h=Math.sin(dlat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dlng/2)**2;
 return 6371*2*Math.atan2(Math.sqrt(h),Math.sqrt(Math.max(0,1-h)));
}
export function travel(a,b,mode='walk',routes={}) {
 if (!a||!b||a.id===b.id) return {minutes:0,km:0,directKm:0,fareYen:0,transfers:0,geometry:null,kind:mode==='walk'?'walk':'schematic',mode,known:true,estimated:false,label:'이동 없음'};
 if(mode==='airport')return {minutes:90,km:null,directKm:directDistance(a,b),fareYen:null,transfers:0,geometry:null,kind:'schematic',mode,known:false,estimated:true,label:'공항 이동수단 미정 · 90분은 계획용 여유. 실제 노선·시간·요금 별도 선택'};
 let found=routes[`${a.id}>${b.id}:${mode}`],reverse=false;
 if (!found&&['walk','taxi'].includes(mode)) { found=routes[`${b.id}>${a.id}:${mode}`]; reverse=!!found; }
 if (found && Number.isFinite(found.minutes)) {
  const out=clone(found);
  // Driving geometry must never masquerade as a railway route.
  if (['metro','jr','skyliner','flight'].includes(mode) && out.kind==='road') {out.kind='schematic';out.geometry=null;}
  if (reverse && out.geometry) out.geometry.reverse();
  return {...out,mode,known:true,estimated:found.verified!==true,km:Number.isFinite(out.km)?out.km:null,transfers:out.transfers||0,label:out.label||out.line||'저장된 경로 · 계획값'};
 }
 const directKm=directDistance(a,b);
 const walk=mode==='walk', road=['taxi','van'].includes(mode);
 const minutes=directKm===null?0:Math.ceil(directKm*1.4/(walk?3:road?15:25)*60+(walk?0:road?15:20));
 return {minutes,km:null,directKm,fareYen:null,transfers:0,geometry:null,kind:'schematic',mode,known:false,estimated:true,status:'unverified',label:`거리 미확인${directKm===null?'':`(직선 ${directKm.toFixed(1)}km)`} · 이동시간은 임시 계획값`};
}
const restCategory=(p,stop)=>stop?.isRest===true||['rest','cafe','hotel','break'].includes(p?.category)||['hotel','ginzaHotel'].includes(p?.id);
export function computeDay(day,places,routes={}) {
 const rows=[],warnings=[];
 for (const stop of day.stops||[]) {
  if (stop.cancelled) continue;
  const place=places[stop.placeId];
  if (!place) {warnings.push(`장소 미확인: ${stop.placeId}`);continue;}
  const previous=rows.at(-1),incoming=previous?travel(previous.place,place,stop.mode||'walk',routes):travel(place,place,stop.mode||'walk',routes);
  const planned=toMin(stop.time),arrive=previous?previous.depart+incoming.minutes:planned,start=Math.max(planned,arrive),depart=start+Math.max(0,Number(stop.stay)||0),late=Math.max(0,start-planned);
  rows.push({stop,place,arrive,start,depart,travel:incoming,late});
  if(late) warnings.push(`${place.name}: 목표 ${fmt(planned)}보다 ${late}분 늦음`);
  if(previous&&!incoming.known) warnings.push(`${previous.place.name} → ${place.name}: ${incoming.label}`);
  const airportTarget=Number.isFinite(day.airportTarget)?day.airportTarget:480;
  if (place.category==='airport' && /나리타|narita/i.test(place.name) && (day.date==='2027-02-10'||/4$/.test(String(day.id))) && start>airportTarget) warnings.push(`나리타 제3터미널 ${fmt(airportTarget)} 도착 목표 초과 (${fmt(start)} 도착)`);
  if (/시부야\s*스카이|shibuya\s*sky/i.test(place.name) && start>990) warnings.push(`${place.name} 16:30 입장 목표 초과 (${fmt(start)} 시작)`);
 }
 let continuous=0,continuousWarned=false;
 for(const row of rows){ if(restCategory(row.place,row.stop)&&row.stop.stay>=20){continuous=0;continuousWarned=false;}else{continuous+=Math.max(0,row.stop.stay||0)+row.travel.minutes;if(continuous>=180&&!continuousWarned){warnings.push('휴식 없이 연속 활동 180분 이상: 영아 수유·기저귀 교체 휴식 확보');continuousWarned=true;}} }
 const effort=intensity(rows);
 if(effort.activeMinutes>=240&&effort.restMinutes<50)warnings.push(`활동이 많은 날: 휴식 ${effort.restMinutes}분, 최소 50분 확보 권장`);
 return {rows,warnings,intensity:effort};
}
export function intensity(rows) {
 let walkKm=0,walkUnknown=false,restMinutes=0,activeMinutes=0,transfers=0;
 for(const row of rows){const t=row.travel||{};if(t.mode==='walk'){if(t.known&&Number.isFinite(t.km))walkKm+=t.km;else if(!t.known)walkUnknown=true;}transfers+=Number(t.transfers)||0;const stay=Math.max(0,Number(row.stop?.stay)||0);if(restCategory(row.place,row.stop))restMinutes+=stay;else activeMinutes+=stay;activeMinutes+=Number(t.minutes)||0;}
 walkKm=Math.round(walkKm*100)/100;
 return {walkKm,walkUnknown,steps:Math.round(walkKm*1400),level:walkKm>=6||activeMinutes>=480||transfers>=4?'높음':walkKm>=3||activeMinutes>=300||transfers>=2?'보통':'여유',restMinutes,activeMinutes,transfers};
}
export function expenseTotals(expenses=[],rate=9.5,adults=6) {
 const original={JPY:0,KRW:0},missing=[];
 for(const expense of expenses){if(expense.cancelled)continue;const currency=String(expense.currency||'JPY').toUpperCase(),amount=Number(expense.amount??expense.amountYen);if(!['JPY','KRW'].includes(currency)||!Number.isFinite(amount)){missing.push(expense.label||expense.name||expense.id||'미입력 지출');continue;}original[currency]+=amount;}
 const safeRate=Number(rate)>0?Number(rate):9.5,jpy=original.JPY+original.KRW/safeRate,krw=original.JPY*safeRate+original.KRW;
 return {original,jpy,krw:Math.round(krw),yen:jpy,totalJPY:jpy,totalKRW:Math.round(krw),perAdultJPY:jpy/adults,perAdultKRW:Math.round(krw/adults),missing,subtotal:missing.length>0};
}
function range(value,fallback=[0,0]) {
 if(Array.isArray(value))return [Number(value[0])||0,Number(value[1]??value[0])||0];
 if(value&&typeof value==='object')return [Number(value.min)||0,Number(value.max??value.min)||0];
 if(Number.isFinite(value))return [value,value];return fallback;
}
export function budget(days,places,routes={},settings={}) {
 const adults=Number(settings.adults)||6,rate=Number(settings.rate)>0?Number(settings.rate):9.5,baseKRW=Number(settings.baseKRW??3280458),missing=[];
 const food={min:0,max:0},cafe={min:0,max:0},admission={min:0,max:0};
 const transport={rail:{knownYen:0,missing:[],assumptions:[]},taxi:{knownYen:0,missing:[],assumptions:[]},mixed:{knownYen:0,missing:[],assumptions:[]}};
 const configured=value=>value!=null&&value!==''&&Number.isFinite(Number(value))&&Number(value)>=0;
 const addFare=(scenario,a,b,mode,airportLeg=false)=>{
  const t=travel(a,b,mode,routes);let value=t.fareYen;
  if(!Number.isFinite(value)){
   const override=airportLeg?(['metro','jr','skyliner'].includes(mode)?settings.railAirportPerAdult:null):mode==='taxi'?settings.taxiPerCar:['metro','jr'].includes(mode)?settings.railPerAdult:null;
   if(configured(override)){
    value=Number(override);
    scenario.assumptions.push(`${a.name} → ${b.name}: ${airportLeg?'공항 철도':mode==='taxi'?'택시 1대':'철도 성인 1명'} ¥${value.toLocaleString('en-US')} 계획 예산 · 실제 요금 미확인`);
   }
  }
  if(!Number.isFinite(value)){scenario.missing.push(`${a.name} → ${b.name} ${mode} 요금`);return;}
  const partyFare=value*(mode==='taxi'?Math.ceil(adults/3):['metro','jr','skyliner'].includes(mode)?adults:1);
  scenario.knownYen+=partyFare;
  if(t.pass===true&&['metro','jr'].includes(mode))scenario.coveredYen=(scenario.coveredYen||0)+partyFare;
 };
 for(const day of days){
  const rows=computeDay(day,places,routes).rows;
  let meals=0;
  for(let i=0;i<rows.length;i++){
   const {stop,place}=rows[i];
   if(['meal','food','restaurant','lunch','dinner'].includes(place.category)||place.mealRange&&place.category!=='cafe'){
    const r=range(place.mealRange);food.min+=r[0]*adults;food.max+=r[1]*adults;meals++;if(!place.mealRange)missing.push(`${place.name} 식비`);
   }else if(place.category==='cafe'){const r=range(place.mealRange);cafe.min+=r[0]*adults;cafe.max+=r[1]*adults;if(!place.mealRange)missing.push(`${place.name} 카페 비용`);}
   const foodCost=stop.costYen!=null&&(stop.isRest||stop.meal||/breakfast|lunch|dinner|meal/.test(stop.id||''));
   if(foodCost&&!place.mealRange){const target=stop.isRest?cafe:food;target.min+=Number(stop.costYen)*adults;target.max+=Number(stop.costYen)*adults;}
   const ticket=(!foodCost?stop.costYen:null)??place.admissionYen??(/시부야\s*스카이|shibuya\s*sky/i.test(place.name)?settings.skyTicket:null);
   if(Number.isFinite(ticket)){admission.min+=ticket*adults;admission.max+=ticket*adults;}else if(['sight','attraction','museum','observation'].includes(place.category))missing.push(`${place.name} 입장료`);
   if(i){const prev=rows[i-1].place,mode=stop.mode||'walk';if(mode==='flight'||mode==='walk')continue;
    const airportLeg=prev.category==='airport'||place.category==='airport'||/^(narita|incheon)/.test(prev.id)||/^(narita|incheon)/.test(place.id);
    if(airportLeg&&settings.airportOneWay!=null&&settings.airportOneWay!==''&&Number.isFinite(Number(settings.airportOneWay))){for(const scenario of Object.values(transport))scenario.knownYen+=Number(settings.airportOneWay);continue;}
    addFare(transport.rail,prev,place,mode==='jr'?'jr':'metro',airportLeg);addFare(transport.taxi,prev,place,'taxi',airportLeg);addFare(transport.mixed,prev,place,mode,airportLeg);
   }
  }
  if(!meals)missing.push(`${day.date||day.id||'해당일'} 식사 예산 미입력`);
 }
 for(const [name,scenario] of Object.entries(transport)){
  if(scenario.coveredYen&&Number(settings.subwayPass)>0){scenario.passYen=Math.min(scenario.coveredYen,Number(settings.subwayPass)*adults);scenario.knownYen+=scenario.passYen-scenario.coveredYen;}
  scenario.yen=scenario.knownYen;scenario.krw=Math.round(scenario.knownYen*rate);scenario.min=scenario.knownYen;scenario.max=scenario.knownYen;scenario.subtotal=scenario.missing.length>0;missing.push(...scenario.missing.map(x=>`${name}: ${x}`));
 }
 const shopping=Number(settings.shopping)||0,selected=transport[settings.transportScenario||'mixed']||transport.mixed;
 const yen={min:food.min+cafe.min+admission.min+selected.knownYen+shopping,max:food.max+cafe.max+admission.max+selected.knownYen+shopping};
 const krw={min:Math.round(yen.min*rate)+baseKRW,max:Math.round(yen.max*rate)+baseKRW};
 return {yen,krw,food,cafe,admission,transport,shopping,baseKRW,rate,adults,missing:[...new Set(missing)],subtotal:missing.length>0,totalYen:yen,totalKRW:krw};
}
