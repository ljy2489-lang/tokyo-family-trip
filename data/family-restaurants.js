// Checked 2026-12-11. Coordinates are building references; February service is unconfirmed.
const src=(label,url)=>({label,url,checked:'2026-12-11'});
const menus=names=>names.map(name=>({name,price:null,status:'메뉴 예시 · 최신 가격·2027년 제공 여부 확인 필요'}));
export const FAMILY_RESTAURANTS=[
 {id:'bincho-solamachi',name:'히츠마부시 빈쵸 소라마치점',ja:'ひつまぶし名古屋備長 東京スカイツリータウンソラマチ店',en:'Hitsumabushi Bincho Tokyo Solamachi',foodType:'장어덮밥·히츠마부시',lat:35.7104,lng:139.813,address:'東京都墨田区押上1-1-2 東京ソラマチ6F',
 description:'센소지 관광 후 택시로 소라마치에 도착해 장어덮밥을 먹고, 같은 건물 쇼핑과 스카이트리 야경을 이어가는 식당.',highlights:['소라마치6층','어린이 메뉴·유아 의자 공식 안내','성인6+아기1 단체 좌석 문의'],hours:'최신 영업시간은 공식 매장 페이지의 Google Maps 안내 확인',closed:'2027년2월 영업·임시휴무 미확정',official:'https://hitsumabushi.co.jp/store_details/Solamachi',
 sources:[src('공식 매장·어린이 메뉴·의자','https://hitsumabushi.co.jp/store_details/Solamachi'),src('공식 예약·5인 이상 단체 문의','https://hitsumabushi.co.jp/reservation/')],
 facilities:{highchair:'있음 (공식). 아기 월령에 맞는 형태·수량 문의',children:'어린이 메뉴 있음 (공식)',reservation:'공식 WEB예약·단체 문의. 예약 완료 아님',group:'성인6명+아기1명 같은 자리 사전 문의',stroller:'유모차 반입·자리 옆 배치는 예약 시 확인',nursing:'소라마치 베이비룸 이용. 매장 내는 미확인',toilet:'소라마치 공용 화장실 이용'},menus:menus(['히츠마부시','장어덮밥','어린이 메뉴']),mealRange:[5000,7000],
 notes:['1인 ¥5,000~7,000은 식비 계획 예산이며 확인된 메뉴별 가격이 아닙니다. 음료·추가 주문 별도.','장어 잔가시·간을 고려해 아기 식사는 별도 준비.','지도는 건물 기준 대략 좌표. 6층 출입구·엘리베이터는 현장 안내 확인.']},
 {id:'bills-omotesando',name:'빌즈 오모테산도',ja:'bills 表参道',en:'bills Omotesando',foodType:'양식·브런치',lat:35.6687,lng:139.7067,address:'東京都渋谷区神宮前4-30-3 東急プラザ表参道原宿7F',
 description:'메이지신궁 남쪽 입구로 돌아온 뒤 메이지진구마에역 주변에서 점심. 식사 후 같은 건물과 주변 쇼핑·휴식을 묶어 하라주쿠역 왕복을 줄입니다.',highlights:['오모카도7층','유아 의자·연령 제한 없는 동반 안내','공식 좌석 예약 링크'],hours:'현재 매일08:30~22:00 (공식)',closed:'방문일 임시휴무·특별영업 확인',official:'https://www.billsjapan.com/jp/locations/omotesando',
 sources:[src('공식 주소·영업·예약·메뉴','https://www.billsjapan.com/jp/locations/omotesando'),src('예약 안내·연령제한 없음·유아 의자','https://restaurant.ikyu.com/102919/plan11531202/')],
 facilities:{highchair:'있음 (一休 예약 안내). 유아 의자 수량·월령 전달',children:'연령 제한 없이 동반 가능. 공식 페이지에 키즈 메뉴 항목 있음',reservation:'공식 사이트에서 좌석 예약. 6인+아기·유모차 전달',group:'테이블석 있음. 7인 일행 배치는 예약 시 확인',stroller:'7층 전용 엘리베이터·테이블 옆 공간 문의',nursing:'주변 상업시설 수유실 위치 별도 확인'},menus:menus(['리코타 핫케이크','스크램블 에그','점심 식사 메뉴 (계절별 변경)']),mealRange:[3000,5000],
 notes:['1인 ¥3,000~5,000은 점심·음료 계획 예산이며 개별 메뉴 확정 가격이 아닙니다.','호텔 조식 후 점심이므로 팬케이크만 먹는 구성보다 식사 메뉴를 우선 비교.','지도는 건물 기준 대략 좌표. 본전에서 남쪽 입구로 돌아오는 보행 시간 포함 필요.']},
 {id:'bubbagump-toyosu',name:'버바검프 쉬림프 도요스점',ja:'ババ・ガンプ・シュリンプ ららぽーと豊洲',en:'Bubba Gump Shrimp LaLaport Toyosu',foodType:'새우·미국식 양식',lat:35.654067,lng:139.792376,address:'東京都江東区豊洲2-4-9 ららぽーと豊洲1 NORTH PORT 3F',
 description:'도쿄타워에서 택시로 도요스에 이동해 먼저 저녁 식사. 아카짱혼포와 같은 라라포트1관3층에서 식사·쇼핑을 연결합니다.',highlights:['라라포트1관3층','유아 의자·어린이 메뉴·예약 공식 안내','아카짱혼포 쇼핑 전 저녁'],hours:'현재11:00~22:00 (L.O.21:00, 공식)',closed:'시설 휴관일에 준함. 2027년2월 확인 필요',official:'https://lalaport-toyosu.bubbagump.jp/',
 sources:[src('공식 매장·메뉴·예약','https://lalaport-toyosu.bubbagump.jp/'),src('공식 키즈체어·어린이 메뉴·예약','https://mitsui-shopping-park.com/gourmet/lalaport/toyosu/g0015000000033130/'),src('공식 위치·1관 NORTH PORT3층','https://mitsui-shopping-park.com/lalaport/toyosu/shopguide/701219.html')],
 facilities:{highchair:'있음 (공식). 월령에 맞는 형태와 수량 문의',children:'어린이 메뉴 있음 (공식)',reservation:'공식 TableCheck 예약 가능. 예약 완료 아님',group:'테이블 매장. 성인6+아기1 연결 좌석 예약 시 확인',stroller:'반입·테이블 옆 공간 예약 시 확인',nursing:'라라포트 공용 수유·기저귀 시설 이용, 매장 내는 미확인',toilet:'라라포트 공용 화장실 이용'},menus:menus(['슈림퍼스 넷 캐치 (새우찜)','새우 요리·사이드 플레이트','햄버거·샌드위치']),mealRange:[3000,5000],
 notes:['1인 ¥3,000~5,000은 저녁 계획 예산. 공식 시설 참고 저녁 예산은 ¥3,000~3,999이며 주문·음료에 따라 달라집니다.','새우·유제품·밀 등 알레르기, 매운 양념과 아기 식사는 별도 확인.','지도는 쇼핑몰 건물 기준 대략 좌표. 같은 층이어도 실제 매장 사이 이동 시간 필요.']}
];
