export const CHECKED = '2026-12-10';
export const DAYS = [
  {id:'d1',date:'2027-02-07',title:'아사쿠사, 전통과 빛',short:'아사쿠사 · 스카이트리',color:'#527D65',theme:'전통문화 · 랜드마크 야경 · 가족 쇼핑'},
  {id:'d2',date:'2027-02-08',title:'숲에서 도시의 하늘까지',short:'메이지신궁 · 시부야',color:'#426E9C',theme:'숲 산책 · 패션 · 일몰 전망대'},
  {id:'d3',date:'2027-02-09',title:'긴자의 하루, 도쿄의 밤',short:'츠키지 · 긴자 · 도쿄타워',color:'#9E6428',theme:'먹거리 · 백화점 · 아기용품'},
  {id:'d4',date:'2027-02-10',title:'긴자 · 공항 · 귀국',short:'긴자 · 나리타 · 청주',color:'#7A8186',theme:'호텔 조식 · 짐 보관 · 오후 공항 이동',airportTarget:960},
];
export const THEMES={sight:{name:'관광·산책',color:'#527D65',icon:'tree-pine'},night:{name:'야경·랜드마크',color:'#182B40',icon:'sparkles'},food:{name:'음식·카페',color:'#9E6428',icon:'utensils'},shopping:{name:'쇼핑',color:'#8874A4',icon:'shopping-bag'},neutral:{name:'교통·숙소·휴식',color:'#5F666B',icon:'coffee'}};
export const VARIANTS={
 kinshicho:{id:'kinshicho',label:'긴시초 베이스',hotelName:'케이세이 리치몬드 호텔 도쿄 긴시초',hotelId:'hotel',baseKRW:3280458,perAdult:546743,rating:'트립닷컴 참고 9.1/10 · 사용자 제공',airportStation:'긴시초',subtitle:'도쿄의 동쪽에서 시작하는 가족의 나흘'},
 ginza:{id:'ginza',label:'긴자 베이스',hotelName:'긴자 인터내셔널 호텔',hotelId:'ginzaHotel',baseKRW:3768774,perAdult:628129,rating:'제공 상품 참고 9.1/10 · 리뷰 743개 · 실시간 미확인',airportStation:'신바시',subtitle:'긴자의 골목에서 시작하는 가족의 나흘'},
};
const s=(id,placeId,time,stay,mode='walk',note='',extra={})=>({id,placeId,time,stay,mode,note,...extra});
export function makeDays(variant){
 const ginza=variant==='ginza';
 const days=DAYS.map((d,i)=>({...d,stops:[
 [s('d1-icn','cheongju','07:00',165,'walk','출국 수속·수하물·간단한 아침. 모든 항공 시각은 해당 공항 현지 시간.'),s('d1-nrt','narita3','11:55',85,'flight','RF322 청주 09:45 출발 → 나리타 T3 11:55 도착. 입국·수하물·간단한 점심.',''),s('d1-checkin','hotel','15:00',60,'van','15:00~15:30 체크인 목표. 아기 수유·기저귀·가족 휴식. 공항 차량은 사전 견적 필요.'),s('d1-kami','kaminarimon','16:00',10,'taxi','지연 시 센소지 외관 위주로 단축 제안'),s('d1-naka','nakamise','16:10',20,'walk','상점 마감 시각 확인'),s('d1-senso','sensoji','16:30',25,'walk','겨울 본당 마감 전 도착 여부 확인. 외관 관광 가능'),s('d1-meal','imahan','17:00',75,'walk','성인 6+아기 1 예약·1층 좌석 확인. 충분히 익힌 고기, 날달걀 제외'),s('d1-sky','skytree','18:30',20,'taxi','전망대 입장 없이 외관 야경'),s('d1-sola','solamachi','18:50',60,'walk','수유·기저귀·카페 휴식 포함'),s('d1-end','hotel','20:00',0,'taxi','호텔 복귀·취침')],
 [s('d2-breakfast','hotel','08:00',60,'walk','호텔 조식 포함 여부 확인'),s('d2-depart','hotel','09:30',0,'walk',ginza?'신바시 긴자선 → 오모테산도 치요다선 → 메이지진구마에. 환승 1회, 역내 엘리베이터 확인':'긴시초 한조몬선 → 오모테산도 치요다선 → 메이지진구마에. 긴 도보 대신 환승 1회'),s('d2-meiji','meiji','10:20',70,'metro','자갈길·본전 왕복 도보. 피곤하면 입구 산책으로 단축'),s('d2-lunch','jangara','11:40',60,'walk','좁은 매장·대기. 7인 좌석이 어려우면 대체 식당으로 변경'),s('d2-hara','harajuku','12:40',60,'walk','다케시타 또는 오모테산도 한 구역 중심'),s('d2-rest','omotesando','13:40',60,'walk','카페·아기 낮잠·임산부 휴식', {isRest:true,costYen:900}),s('d2-hachi','hachiko','15:00',30,'taxi','JR 야마노테선 1정거장 대안(72시간권 불가)'),s('d2-shop','shibuya','15:30',50,'walk','스크램블 스퀘어 한 건물 위주 쇼핑'),s('d2-sky','sky','16:30',90,'walk','핵심 사전 예약. 17:15 전후 일몰은 계획값, 실제 일몰·슬롯 재확인'),s('d2-dinner','d47','18:15',75,'walk','지역별 제철 정식. 6인+아기 좌석 확인'),s('d2-end','hotel','20:15',0,'metro',ginza?'시부야 → 신바시 긴자선 직통 후 호텔 도보':'시부야 → 긴시초 한조몬선 직통 후 호텔 도보')],
 [s('d3-depart','hotel','09:00',0,'walk'),s('d3-market','tsukiji','09:30',30,ginza?'walk':'taxi','혼잡한 시장은 유모차와 일행 이동 주의'),s('d3-brunch','sushizanmai','10:00',60,'walk','임산부는 충분히 익힌 새우·붕장어·계란 등 메뉴 확인'),s('d3-ginza','ginza','11:15',90,'taxi','백화점·브랜드를 한두 곳만 선택'),s('d3-lunch','keitei','13:00',60,'walk','마츠야 8층. 예약 불가 안내, 대기 확인'),s('d3-rest','matsuya','14:00',60,'walk','수유·이유식·아기 낮잠·임산부 휴식',{isRest:true,costYen:900}),s('d3-zojo','zojoji','16:00',25,'taxi','15:30 전후 출발. 폐문 시 외관 사진으로 전환'),s('d3-shiba','shiba','16:30',25,'walk','유모차 가능한 포장길 위주'),s('d3-tower','tower','17:00',20,'walk','전망대 입장 없이 외관·야경'),s('d3-aka','akachan','18:15',75,'taxi','18:00~18:15 도착 목표. 60~90분 쇼핑. 편집에서 다른 날로 이동 가능'),s('d3-dinner','kotegaeshi','19:30',60,'walk','철판과 아기 거리 확보. 대안: 같은 건물 오오토야'),s('d3-end','hotel',ginza?'21:00':'20:45',0,ginza?'taxi':'walk','귀국 짐 정리. 피로 누적 시 쇼핑·식사 단축 제안')],
 returnDay(variant)
 ][i]}));
 return upgradeFamilyMeals(upgradeConfirmedTrip(ginza?upgradeToyosuPlan(days):days,variant),variant);
}
// Apply once to saved plans, preserving custom places/times, moved shopping and completion.
export function upgradeFamilyMeals(days,variant){
 const out=structuredClone(days);if(variant!=='ginza')return out;
 const changes={
  'd1-checkin':{stay:45},
  'd1-kami':{time:'16:15'},'d1-naka':{time:'16:30',stay:15},'d1-senso':{time:'16:55',stay:20,note:'본당 관람 마감 여부 확인. 늦으면 경내·외관 위주로 짧게 관광.'},
  'd1-meal':{placeId:'bincho-solamachi',time:'17:45',stay:75,mode:'taxi',note:'센소지 → 소라마치로 택시 2대 이동. 빈쵸 6층 · 성인6+아기1, 유아 의자·좌석 예약 확인.'},
  'd1-sola':{time:'19:15',stay:20,mode:'walk',note:'같은 쇼핑몰에서 수유·기저귀·짧은 쇼핑. 피곤하면 바로 호텔로.'},
  'd1-sky':{time:'19:45',stay:20,mode:'walk',note:'식사 후 스카이트리 외관 야경. 전망대 입장 없음.'},'d1-end':{time:'20:45'},
  'd2-meiji':{stay:60},'d2-lunch':{placeId:'bills-omotesando',time:'12:00',stay:75,note:'메이지신궁 남쪽 입구로 돌아와 오모카도7층 빌즈에서 점심. 6인+아기·유아 의자 예약 문의.'},
  'd2-hara':{placeId:'omokado',time:'13:30',stay:30,note:'점심 먹은 건물과 메이지진구마에 주변 위주 쇼핑. 다케시타거리 왕복은 생략 가능.'},
  'd2-rest':{placeId:'omokado',time:'14:00',stay:60,note:'하라주쿠역 쪽으로 되돌아가지 않고 근처 실내 카페에서 낮잠·수유·임산부 휴식. 좌석 현장 선택.'},
  'd2-hachi':{time:'15:30',stay:15},'d2-shop':{time:'15:50',stay:20},
  'd3-depart':{time:'09:30'},'d3-market':{time:'10:00',stay:40},'d3-ginza':{time:'12:30',stay:45},'d3-rest':{time:'13:30',stay:60},
  'd3-zojo':{time:'15:15',stay:25,note:'긴자에서 택시 2대. 조조지·시바공원·도쿄타워를 한 구역으로 묶어 짧게 관광.'},
  'd3-shiba':{time:'16:00',stay:25},'d3-tower':{time:'16:45',stay:30,note:'외관 사진·해 질 무렵 풍경. 아기 컨디션에 따라 산책 단축.'},
  'd3-dinner':{placeId:'bubbagump-toyosu',time:'18:00',stay:75,mode:'taxi',note:'도쿄타워 → 라라포트 도요스 택시 2대. 쇼핑 전에 저녁 · 키즈체어·6인+아기 좌석 예약 문의.'},
  'd3-aka':{time:'19:30',stay:60,mode:'walk',note:'저녁 뒤 같은 라라포트1관3층에서 아기용품 쇼핑. 최소 필요한 물품부터, 피곤하면 단축.'},
  'd3-end':{time:'21:00',note:'택시 2대로 호텔 복귀·귀국 짐 정리.'},
  'd4-shopping':{time:'13:15',stay:30}
 };
 // Only replace superseded default restaurants, not a family's individually chosen restaurant.
 const allowed={'d1-meal':['imahan','bincho-solamachi'],'d2-lunch':['jangara','bills-omotesando'],'d3-dinner':['toyosu-dinner','kotegaeshi','bubbagump-toyosu'],'d2-hara':['harajuku','omokado'],'d2-rest':['omotesando','omokado']};
 const oldTimes={'d1-kami':['16:00'],'d1-naka':['16:10'],'d1-senso':['16:30'],'d1-meal':['17:00'],'d1-sola':['18:50'],'d1-sky':['18:30'],'d1-end':['20:00'],'d2-lunch':['11:40'],'d2-hara':['12:40'],'d2-rest':['13:40'],'d2-hachi':['15:00'],'d2-shop':['15:30'],'d3-depart':['09:00'],'d3-market':['09:30'],'d3-ginza':['12:30'],'d3-rest':['14:00'],'d3-zojo':['16:00'],'d3-shiba':['16:30'],'d3-tower':['17:00'],'d3-dinner':['19:30'],'d3-aka':['18:15'],'d3-end':['21:00'],'d4-shopping':['13:00']};
 for(const day of out){
  for(const stop of day.stops){
   const c=changes[stop.id];if(!c)continue;
   const expectedDay=stop.id.slice(0,2);if(day.id!==expectedDay)continue;
   if(allowed[stop.id]&&!allowed[stop.id].includes(stop.placeId))continue;
   if(c.placeId===stop.placeId)continue;
   const patch={...c};if(patch.time&&oldTimes[stop.id]&&!oldTimes[stop.id].includes(stop.time))delete patch.time;
   const previousNote=stop.note;if(previousNote&&patch.note&&previousNote!==patch.note)stop.noteBeforeFamilyMeals=previousNote;Object.assign(stop,patch);
   if(previousNote&&previousNote!==c.note&&!/^(센소지|메이지신궁|도쿄타워|같은 쇼핑몰|식사 후|점심 먹은|하라주쿠역|긴자에서|저녁 뒤|택시 2대|本堂)/.test(previousNote)&&/가족 메모|우리 가족/.test(previousNote))stop.note+=' · '+previousNote;
  }
  if(day.id==='d1'){
   const meal=day.stops.find(s=>s.id==='d1-meal');
   if(meal?.placeId==='bincho-solamachi'){const sky=day.stops.findIndex(s=>s.id==='d1-sky'),sola=day.stops.findIndex(s=>s.id==='d1-sola');if(sky>=0&&sola>sky){const [item]=day.stops.splice(sola,1);day.stops.splice(sky,0,item);}}
  }
  if(day.id==='d3'){
   const dinner=day.stops.findIndex(s=>s.id==='d3-dinner'),shop=day.stops.findIndex(s=>s.id==='d3-aka');
   if(dinner>=0&&shop>=0&&shop<dinner&&day.stops[dinner].placeId==='bubbagump-toyosu'){const [item]=day.stops.splice(dinner,1);day.stops.splice(shop,0,item);}
  }
 }
 return out;
}
export const FLIGHTS={outbound:{number:'RF322',from:'청주',to:'나리타 T3',departure:'09:45',arrival:'11:55',minutes:130},inbound:{number:'RF323',from:'나리타 T3',to:'청주',departure:'18:55',arrival:'21:30',minutes:155}};
const returnDay=variant=>[
 s('d4-wake','hotel','08:00',60,'walk','호텔 조식'),
 s('d4-checkout','hotel','11:00',30,'walk',variant==='ginza'?'체크아웃 · 3층 프런트에 당일 짐 보관. 수령 예정 시각을 전달.':'체크아웃 · 프런트에 당일 짐 보관 문의'),
 s('d4-lunch',variant==='ginza'?'keitei':'hotel','12:00',60,'walk',variant==='ginza'?'케이테이 돈카츠 점심 · 마츠야8층, 예약 불가. 대기는 가족 컨디션에 따라 판단.':'호텔 주변 점심 · 식당 미정'),
 s('d4-shopping',variant==='ginza'?'ginza':'kinshicho','13:00',60,'walk','숙소 주변 가벼운 쇼핑·카페. 먼 지역으로 이동하지 않기'),
 s('d4-bags','hotel','14:00',30,'walk','보관한 짐 찾기 · 수유·기저귀·출발 준비'),
 s('d4-transfer','hotel','14:30',0,'walk','공항으로 출발하는 계획 시각. 버스·직통열차·전용차 중 교통편 미확정. 실제 편에 맞춰 조정.'),
 s('d4-nrt','narita3','16:00',175,'airport','나리타 T3 16시 전후 도착 목표 · RF323 18:55 출발. 수속·보안검색·이른 저녁. 교통 정체와 항공사 마감 고려.'),
 s('d4-icn','cheongju','21:30',0,'flight','RF323 · 나리타 T3 18:55 → 청주 21:30. 예약 화면 확인. 항공사 수속 마감은 별도 확인.')
];
export function upgradeConfirmedTrip(days,variant){
 const out=structuredClone(days);
 for(const day of out)for(const stop of day.stops){
  if(stop.id==='d1-icn')Object.assign(stop,{placeId:'cheongju',time:'07:00',stay:165,note:'청주공항 출국 수속·간단한 아침 · RF322 09:45 출발. 아기 수하물·유모차 위탁 확인.'});
  if(stop.id==='d1-nrt')Object.assign(stop,{placeId:'narita3',time:'11:55',stay:85,note:'RF322 · 청주 09:45 → 나리타 11:55. 현재 Aero K 나리타 T3 이용 안내, 여행 전 재확인.'});
  if(stop.id==='d1-checkin')Object.assign(stop,{mode:'airport',note:'15시 전후 호텔 도착·체크인 계획. 공항 이동수단은 아직 미확정.'});
  if(stop.id==='d2-breakfast'&&variant==='ginza')stop.note='호텔 조식';
 }
 const third=out.find(d=>d.id==='d3'),last=out.find(d=>d.id==='d4');
 if(variant==='ginza'&&third){
  if(!third.stops.some(s=>s.id==='d3-breakfast'))third.stops.unshift(s('d3-breakfast','hotel','08:00',60,'walk','호텔 조식'));
  const sushi=third.stops.find(s=>s.id==='d3-brunch');if(sushi&&sushi.time==='10:00')Object.assign(sushi,{time:'11:00',note:'호텔 조식 후 초밥 점심. 테이블석·유아 의자·일행 분리 착석 여부 확인.'});
  const shopping=third.stops.find(s=>s.id==='d3-ginza');if(shopping&&shopping.time==='11:15')shopping.time='12:30';
 }
 if(last){
  const original=new Map(last.stops.map(s=>[s.id,s]));
  const oldMeal=variant==='ginza'?third?.stops.find(s=>s.id==='d3-lunch'&&s.placeId==='keitei'):null;
  if(oldMeal)third.stops=third.stops.filter(s=>s!==oldMeal);
  const core=new Set(['d4-wake','d4-checkout','d4-breakfast','d4-nrt','d4-icn','d4-lunch','d4-shopping','d4-bags','d4-transfer']);
  const extra=last.stops.filter(s=>!core.has(s.id));
  last.stops=returnDay(variant).map(s=>{const old=original.get(s.id)||(s.id==='d4-lunch'?oldMeal:null);return old?{...s,...Object.fromEntries(['done','cancelled'].filter(k=>k in old).map(k=>[k,old[k]]))}:s;});
  last.stops.push(...extra);last.stops.sort((a,b)=>a.time.localeCompare(b.time));last.airportTarget=960;
 }
 return out;
}
// Preserve local edits while replacing the two superseded default locations.
export function upgradeToyosuPlan(days){
 return days.map(day=>({...day,stops:day.stops.map(stop=>{
  if(stop.id==='d3-aka'&&stop.placeId==='akachan')return {...stop,placeId:'akachan-toyosu',note:'라라포트 도요스 3층 · 60~90분 쇼핑. '+(/18:00~18:15/.test(stop.note||'')?'':stop.note||'')};
  if(stop.id==='d3-dinner'&&stop.placeId==='kotegaeshi')return {...stop,placeId:'toyosu-dinner',note:'라라포트 도요스에서 저녁 식사 · 식당 미정. '+(/철판과 아기/.test(stop.note||'')?'':stop.note||'')};
  return {...stop};
 })}));
}
export const HOTEL_COMPARISON=[{name:'JAL 시티 도요스',per:529858,total:3179148},{name:'케이세이 리치몬드 긴시초',per:546743,total:3280458},{name:'빌라 폰테인 시오도메',per:632072,total:3792432},{name:'도쿄 돔 호텔',per:663915,total:3983490},{name:'긴자 인터내셔널',per:628129,total:3768774}];
export const PREP=[
 ['priority','공항 왕복 교통편 예약','6명+아기+짐 수용 차량, 아기 카시트, 나리타 T3 도착·출발. RF322 11:55 도착 / RF323 18:55 출발. 귀국일 16시 전후 공항 도착 목표','https://www.narita-airport.jp/en/access/'],
 ['priority','시부야 스카이 2/8 16:30 예약','현재 공식 안내는 2주 전 판매. 2027-01-25 전후 판매 조건·시각 재확인. 6인 입장권과 영유아 규정 확인','https://www.shibuya-scramble-square.com/sky/ticket/'],
 ['priority','식당 6인+아기 좌석 확인','일정 속 식당의 단체 좌석·유아 의자·유모차·이유식·취소 조건 확인. 예약 가능한 곳은 미리 예약',''],
 ['priority','임산부 항공사 탑승 규정 확인','에어로케이 RF322/RF323. 임신 주수별 진단서·동의서 및 보험 보장 조건은 항공사에 확인',''],
 ['priority','호텔 아기 침대·조식·객실 확인','긴자 인터내셔널: 금연 스탠더드 더블룸3개, 조식은 호텔 이용. 11시 체크아웃·당일 짐 보관 가능. 아기 침구·엘리베이터 확인',''],
 ...['성인 6명 여권','아기 여권','항공권 예약 확인·아기 항공료','호텔 예약 확인','여행자보험','eSIM 또는 로밍','엔화 환전','해외 결제 카드'].map(x=>['departure',x,'유효기간·예약 명의·이용 조건 확인','']),
 ['departure','비짓재팬웹 등록','공식 사이트에서 입국·세관 준비. 가족/아기 등록 방법 확인','https://www.vjw.digital.go.jp/'],
 ...['유모차','아기띠','기저귀','물티슈','이유식','분유','젖병','보온병','여벌 옷','아기 상비약','담요','보조배터리','일본 110V 플러그·충전기'].map(x=>['baby',x,'기내 반입·현지 조달량·항공사 수하물 규정 확인','']),
 ['booking','지하철 72시간권 구매 여부 결정','현재 성인 2,000엔. JR·유리카모메·스카이라이너 제외. 적은 탑승 횟수면 IC카드가 저렴할 수 있음','https://www.tokyometro.jp/lang_en/ticket/value/travel/index.html'],
 ['booking','방문 전 영업·예약 재확인','2027년 2월 임시 휴무·메뉴·가격·유아 의자 확인',''],
];
