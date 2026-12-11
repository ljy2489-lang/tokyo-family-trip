export const CHECKED = '2026-12-10';
export const DAYS = [
  {id:'d1',date:'2027-02-07',title:'아사쿠사, 전통과 빛',short:'아사쿠사 · 스카이트리',color:'#527D65',theme:'전통문화 · 랜드마크 야경 · 가족 쇼핑'},
  {id:'d2',date:'2027-02-08',title:'숲에서 도시의 하늘까지',short:'메이지신궁 · 시부야',color:'#426E9C',theme:'숲 산책 · 패션 · 일몰 전망대'},
  {id:'d3',date:'2027-02-09',title:'긴자의 하루, 도쿄의 밤',short:'츠키지 · 긴자 · 도쿄타워',color:'#9E6428',theme:'먹거리 · 백화점 · 아기용품'},
  {id:'d4',date:'2027-02-10',title:'다시, 우리 집으로',short:'나리타 · 인천',color:'#7A8186',theme:'여유 있게 공항으로'},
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
 [s('d1-icn','incheon','07:00',170,'walk','출국 수속·수하물·간단한 아침. 모든 항공 시각은 해당 공항 현지 시간.'),s('d1-nrt','narita2','12:05',85,'flight','09:50 인천 T1 출발 → 12:05 나리타 T2 도착. 입국·수하물·간단한 점심.',''),s('d1-checkin','hotel','15:00',60,'van','15:00~15:30 체크인 목표. 아기 수유·기저귀·가족 휴식. 공항 차량은 사전 견적 필요.'),s('d1-kami','kaminarimon','16:00',10,'taxi','지연 시 센소지 외관 위주로 단축 제안'),s('d1-naka','nakamise','16:10',20,'walk','상점 마감 시각 확인'),s('d1-senso','sensoji','16:30',25,'walk','겨울 본당 마감 전 도착 여부 확인. 외관 관광 가능'),s('d1-meal','imahan','17:00',75,'walk','성인 6+아기 1 예약·1층 좌석 확인. 충분히 익힌 고기, 날달걀 제외'),s('d1-sky','skytree','18:30',20,'taxi','전망대 입장 없이 외관 야경'),s('d1-sola','solamachi','18:50',60,'walk','수유·기저귀·카페 휴식 포함'),s('d1-end','hotel','20:00',0,'taxi','호텔 복귀·취침')],
 [s('d2-breakfast','hotel','08:00',60,'walk','호텔 조식 포함 여부 확인'),s('d2-depart','hotel','09:30',0,'walk',ginza?'신바시 긴자선 → 오모테산도 치요다선 → 메이지진구마에. 환승 1회, 역내 엘리베이터 확인':'긴시초 한조몬선 → 오모테산도 치요다선 → 메이지진구마에. 긴 도보 대신 환승 1회'),s('d2-meiji','meiji','10:20',70,'metro','자갈길·본전 왕복 도보. 피곤하면 입구 산책으로 단축'),s('d2-lunch','jangara','11:40',60,'walk','좁은 매장·대기. 7인 좌석이 어려우면 대체 식당으로 변경'),s('d2-hara','harajuku','12:40',60,'walk','다케시타 또는 오모테산도 한 구역 중심'),s('d2-rest','omotesando','13:40',60,'walk','카페·아기 낮잠·임산부 휴식', {isRest:true,costYen:900}),s('d2-hachi','hachiko','15:00',30,'taxi','JR 야마노테선 1정거장 대안(72시간권 불가)'),s('d2-shop','shibuya','15:30',50,'walk','스크램블 스퀘어 한 건물 위주 쇼핑'),s('d2-sky','sky','16:30',90,'walk','핵심 사전 예약. 17:15 전후 일몰은 계획값, 실제 일몰·슬롯 재확인'),s('d2-dinner','d47','18:15',75,'walk','지역별 제철 정식. 6인+아기 좌석 확인'),s('d2-end','hotel','20:15',0,'metro',ginza?'시부야 → 신바시 긴자선 직통 후 호텔 도보':'시부야 → 긴시초 한조몬선 직통 후 호텔 도보')],
 [s('d3-depart','hotel','09:00',0,'walk'),s('d3-market','tsukiji','09:30',30,ginza?'walk':'taxi','혼잡한 시장은 유모차와 일행 이동 주의'),s('d3-brunch','sushizanmai','10:00',60,'walk','임산부는 충분히 익힌 새우·붕장어·계란 등 메뉴 확인'),s('d3-ginza','ginza','11:15',90,'taxi','백화점·브랜드를 한두 곳만 선택'),s('d3-lunch','keitei','13:00',60,'walk','마츠야 8층. 예약 불가 안내, 대기 확인'),s('d3-rest','matsuya','14:00',60,'walk','수유·이유식·아기 낮잠·임산부 휴식',{isRest:true,costYen:900}),s('d3-zojo','zojoji','16:00',25,'taxi','15:30 전후 출발. 폐문 시 외관 사진으로 전환'),s('d3-shiba','shiba','16:30',25,'walk','유모차 가능한 포장길 위주'),s('d3-tower','tower','17:00',20,'walk','전망대 입장 없이 외관·야경'),s('d3-aka','akachan','18:15',75,'taxi','18:00~18:15 도착 목표. 60~90분 쇼핑. 편집에서 다른 날로 이동 가능'),s('d3-dinner','kotegaeshi','19:30',60,'walk','철판과 아기 거리 확보. 대안: 같은 건물 오오토야'),s('d3-end','hotel',ginza?'21:00':'20:45',0,ginza?'taxi':'walk','귀국 짐 정리. 피로 누적 시 쇼핑·식사 단축 제안')],
 [s('d4-wake','hotel','05:30',40,'walk','기상·아기 준비·마지막 짐 확인'),s('d4-checkout','hotel','06:10',10,'walk','체크아웃'),s('d4-nrt','narita3','08:00',60,'van','06:20 차량 출발 계획. T3 08:00 도착 목표. 철도 변경 시 T2역→T3 도보 약 13분에 여유 추가'),s('d4-breakfast','narita3','09:00',60,'walk','공항 아침. 체크인·보안검색·탑승 마감은 항공사 확인',{costYen:1200}),s('d4-icn','incheon','14:15',0,'flight','11:20 나리타 T3 출발 → 14:15 인천 T1 도착')]
 ][i]}));
 return ginza?upgradeToyosuPlan(days):days;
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
 ['priority','공항 왕복 교통편 예약','6명+아기+짐 수용 차량, 아기 카시트, T2 도착/T3 출발. 열차 선택 시 실제 날짜 첫차·직통 여부 확인','https://www.narita-airport.jp/en/access/'],
 ['priority','시부야 스카이 2/8 16:30 예약','현재 공식 안내는 2주 전 판매. 2027-01-25 전후 판매 조건·시각 재확인. 6인 입장권과 영유아 규정 확인','https://www.shibuya-scramble-square.com/sky/ticket/'],
 ['priority','이마한 6인+아기 좌석 예약','아기 동반은 1층 안내 확인. 저녁 메뉴·가격·서비스료·취소 규정 확인','https://www.asakusaimahan.co.jp/'],
 ['priority','임산부 항공사 탑승 규정 확인','운항 항공사·임신 주수별 진단서/동의서 및 보험 보장 조건 확인. 항공사 미지정으로 규정 미확정',''],
 ['priority','호텔 아기 침대·조식·객실 확인','3객실, 아기 동반 정원, 엘리베이터·짐 보관·체크인 확인',''],
 ...['성인 6명 여권','아기 여권','항공권 예약 확인·아기 항공료','호텔 예약 확인','여행자보험','eSIM 또는 로밍','엔화 환전','해외 결제 카드'].map(x=>['departure',x,'유효기간·예약 명의·이용 조건 확인','']),
 ['departure','비짓재팬웹 등록','공식 사이트에서 입국·세관 준비. 가족/아기 등록 방법 확인','https://www.vjw.digital.go.jp/'],
 ...['유모차','아기띠','기저귀','물티슈','이유식','분유','젖병','보온병','여벌 옷','아기 상비약','담요','보조배터리','일본 110V 플러그·충전기'].map(x=>['baby',x,'기내 반입·현지 조달량·항공사 수하물 규정 확인','']),
 ['booking','지하철 72시간권 구매 여부 결정','현재 성인 2,000엔. JR·유리카모메·스카이라이너 제외. 적은 탑승 횟수면 IC카드가 저렴할 수 있음','https://www.tokyometro.jp/lang_en/ticket/value/travel/index.html'],
 ['booking','방문 전 영업·예약 재확인','2027년 2월 임시 휴무·메뉴·가격·유아 의자 확인',''],
];
