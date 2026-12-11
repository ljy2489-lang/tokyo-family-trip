// Official pages checked 2026-12-10. Future operating dates remain unconfirmed.
// Coordinates are approximate address/building references, not verified entrances.
import {FAMILY_RESTAURANTS} from './family-restaurants.js';
const checked = '2026-12-10';
const source = (label, url) => ({ label, url, checked });
const unknownFacilities = {
  stroller: '확인 필요', nursing: '확인 필요', toilet: '확인 필요',
  pregnant: '좌석·대기시간 및 주문할 음식은 방문 전 상담', highchair: '확인 필요',
  reservation: '확인 필요', group: '확인 필요', children: '동반 조건 확인 필요',
};
const menu = (name, price = null, status = '확인 필요') => ({ name, price, status });
const base = (record) => ({
  category: 'food', stay: 60, admission: '식비 별도', photo: null, photoCredit: null,
  history: '', highlights: [], photoSpots: [], alternatives: [],
  ...record,
  facilities: { ...unknownFacilities, ...record.facilities },
  rating: {
    value: record.score ?? null, reviews: null,
    status: record.score == null ? '평점 미수집' : '사용자 제공 참고 평점 · 실시간 미확인',
    checked: null,
  },
  notes: [
    '2027년 2월 7~10일 실제 영업·임시휴무·메뉴는 미확정. 출발 전 공식 공지를 다시 확인하세요.',
    '지도 좌표는 주소 기준 대략 위치입니다. 건물 층수와 출입구를 지도에서 재확인하세요.',
    ...(record.notes || []),
  ],
});

export const RESTAURANTS = [
  base({
    id: 'imahan', name: '아사쿠사 이마한 국제거리 본점', ja: '浅草今半 国際通り本店',
    en: 'Asakusa Imahan Kokusai-dori Honten', score: 4.5, foodType: '스키야키·샤부샤부',
    lat: 35.7147, lng: 139.7918, address: '東京都台東区西浅草3-1-12',
    description: '아사쿠사 관광 중 와규 스키야키를 먹는 후보. 점심 한정 메뉴와 일반 코스의 가격 차이가 큽니다.',
    history: '1895년 창업한 아사쿠사 스키야키 전문점.',
    highlights: ['점심 스키야키/샤부샤부 정식 ¥5,390', '일반 스키야키/샤부샤부 정식 ¥9,680부터', '어린이 동반은 1층 좌석 사전 문의'],
    hours: '11:30~21:30 (L.O.20:30, 입점 19:00까지). 현재 14:30~16:00 신규 안내 일시 중지. 점심 11:30~14:30.',
    closed: '통상 연중무휴이나 임시휴무 있음. 2027년 2월 영업은 재확인.',
    official: 'https://www.asakusaimahan.co.jp/kokusai',
    sources: [source('공식 본점·좌석·메뉴·예약', 'https://www.asakusaimahan.co.jp/kokusai'), source('국제거리 상점회 주소 안내', 'https://asakusa-kokusaidori.jp/shop/19/')],
    facilities: { reservation: '예약 조건은 공식 페이지 확인. 점심 한정 메뉴 예약 불가', group: '1층 최대 6인 테이블 있음. 가족 인원·착석은 사전 문의', children: '중학생 미만 포함 시 1층 안내. 2층 개별실·특별실과 3층 대광장은 중학생 이상 조건' },
    menus: [menu('점심 스키야키/샤부샤부 정식',5390,'공식 본점 세금 포함·2026-12-10 확인'), menu('백년 규동 (점심 하루 20식)',2200,'공식 본점 세금 포함·2026-12-10 확인'), menu('일반 시모후리 스키야키/샤부샤부 정식',9680,'공식 본점 세금 포함·서비스료 별도·2026-12-10 확인')],
    mealRange: [5390, 13310],
    notes: ['사용자 예산 ¥4,000~7,000은 일부 점심 선택에 해당. 저녁 일반 정식은 예산 초과 가능.', '1인 ¥5,500 이상 식사에는 서비스료 10% 추가. 예산 상한 ¥13,310은 ¥12,100 정식+10%를 기준으로 한 계획값이며 최대 가격이 아닙니다.', '1층 테이블은 최대 6명으로, 7명 이상 한 테이블 착석은 확인 필요.'],
  }),
  base({
    id: 'jangara', name: '규슈 장가라 하라주쿠점', ja: '九州じゃんがら 原宿店', en: 'Kyushu Jangara Harajuku',
    score: 4.6, foodType: '라멘', lat: 35.6697, lng: 139.7042, address: '東京都渋谷区神宮前1-13-21 1F',
    description: '하라주쿠역 근처 1층 라멘점. 가족 전원이 함께 앉는 좌석과 유모차 반입은 확인이 필요합니다.',
    highlights: ['공식 지점은 1층', '돈코쓰·비건 라멘 선택지', '입장 때 계산'],
    hours: '10:00~22:00 (L.O.22:00)', closed: '공식 지점 페이지에 정기휴무 명시 없음. 방문 전 확인.',
    official: 'https://kyushujangara.co.jp/shops/harajuku/',
    sources: [source('공식 하라주쿠점·메뉴', 'https://kyushujangara.co.jp/shops/harajuku/'), source('공식 폐점·업태 변경 안내', 'https://kyushujangara.co.jp/contact/qanda/')],
    menus: [menu('규슈 장가라'), menu('본샨'), menu('진한 간장 비건 라멘')], mealRange: [1000,2000], alternatives: ['yasaiya-mei'],
    notes: ['예산 ¥1,000~2,000은 사용자 제공 계획값. 최신 지점별 가격 미확인.', '과거 표기된 오모테산도(하라주쿠) 2층점은 2021년 비건 비스트로로 업태 변경. 이 항목은 1층 하라주쿠점입니다.', '좁은 좌석이나 대기 발생 가능성을 고려해 다인 가족은 테이블 좌석이 확인되는 대안도 비교하세요.'],
  }),
  base({
    id: 'd47', name: 'd47 식당', ja: 'd47食堂', en: 'd47 Shokudo', score:4.1, foodType:'일본 지역 정식',
    lat:35.6590, lng:139.7035, address:'東京都渋谷区渋谷2-21-1 渋谷ヒカリエ8F',
    description:'일본 각 지역의 식문화를 정식으로 소개하는 히카리에 8층 식당. 월별 메뉴가 바뀝니다.',
    history:'47개 도도부현의 생활과 문화를 소개하는 d47 프로젝트의 식당.',
    highlights:['히카리에 실내 식사', '지역 정식·월별 메뉴', '수요일 휴무 주의'],
    hours:'점심 11:30~16:00 (음식 L.O.15:00), 저녁 18:00~21:00 (음식 L.O.20:00). 최신 공식 공지 우선.',
    closed:'수요일. 여행 마지막 날인 2027-02-10(수)은 통상 휴무에 해당하므로 일정에서 제외 권장.',
    official:'https://www.d-department.com/ext/shop/d47.html',
    sources:[source('공식 d47 안내·예약', 'https://www.d-department.com/ext/shop/d47.html'),source('히카리에8 공식 월별 메뉴', 'https://www.hikarie8.com/d47shokudo/'),source('2026년 11~12월 공식 영업·수요 휴무', 'https://www.d-department.com/item/DD_EVENT_65393.html')],
    facilities:{reservation:'공식 페이지에 좌석 예약 링크 있음. 인원 제한 확인 필요'},
    menus:[menu('후지요시다 정식·요시다 우동',2650,'공식 12/8~1/4 메뉴 예시·2월 제공 미확정'),menu('야마가타 정식·이모니',2900,'공식 12/8~1/4 메뉴 예시·2월 제공 미확정'),menu('스즈키와 도쿄 채소 종이찜 정식',2500,'공식 12/8~1/4 메뉴 예시·2월 제공 미확정')],
    mealRange:[2500,4000], notes:['예산 ¥2,500~4,000은 계획 범위. 2027년 2월 메뉴·가격은 아직 확인되지 않았습니다.'],
  }),
  base({
    id:'sushizanmai',name:'스시잔마이 츠키지 본점',ja:'すしざんまい 本店',en:'Sushizanmai Tsukiji Honten',score:4.2,foodType:'스시·해산물',
    lat:35.6655,lng:139.7708,address:'東京都中央区築地4-11-9',description:'츠키지 장외시장 안의 본점. 어린이 보조 의자와 단체 이용이 공식 안내에 표시되어 있습니다.',
    highlights:['공식 24시간 영업 안내', '어린이 보조 의자', '회 이외 가열 조리 메뉴도 비교'],hours:'24시간 (공식 매장 목록 기준)',closed:'정기휴무 명시 없음. 임시 변경 확인 필요.',
    official:'https://www.kiyomura.co.jp/store',sources:[source('공식 본점 주소·시설·24시간 안내','https://www.kiyomura.co.jp/store'),source('공식 공통 그랜드 메뉴','https://www.kiyomura.co.jp/menu/')],
    facilities:{highchair:'어린이 의자(보조구) 있음',group:'단체 이용 표시 있음. 같은 테이블·층은 문의',children:'어린이 의자(보조구) 안내 있음'},
    menus:[menu('고코로이키 세트·국 포함',3828,'공식 공통 메뉴 세금 포함·본점 취급 재확인'),menu('해산물 지라시 덮밥·국 포함',3278,'공식 공통 메뉴 세금 포함·본점 취급 재확인'),menu('특선 스시잔마이·국 포함',5148,'공식 공통 메뉴 세금 포함·본점 취급 재확인')],
    mealRange:[2000,4000],notes:['사용자 예산 ¥2,000~4,000은 주문 구성에 따라 초과할 수 있습니다. 특선 세트는 ¥5,148.', '날생선이 부담스러우면 달걀·익힌 새우·구이 등 조리법을 직원에게 확인 후 주문하세요.'],
  }),
  base({
    id:'keitei',name:'케이테이 마츠야 긴자점',ja:'恵亭 松屋銀座店',en:'Keitei Matsuya Ginza',score:4.4,foodType:'돈카츠 정식',
    lat:35.67237,lng:139.76645,address:'東京都中央区銀座3-6-1 松屋銀座本店8F',description:'마쓰야 긴자 8층 돈카츠 식당. 공식 안내는 38석·전석 금연·예약 불가입니다.',
    highlights:['백화점 8층', '전석 금연', '좌석 예약 불가'],hours:'11:00~22:00 (L.O.21:00). 일요일·연휴 마지막 날 21:30까지 (L.O.20:30).',closed:'마쓰야 긴자 휴관일에 준함.',
    official:'https://wako-group.co.jp/shop/detai/shop_1128/',sources:[{label:'마츠야 공식 유아 의자·어린이 메뉴',url:'https://www.matsuyaginza.com/en/ginza/restaurant/keitei',checked:'2026-12-11'},source('공식 점포·시설·지도','https://wako-group.co.jp/shop/detai/shop_1128/'),source('공식 점포에서 연결된 그랜드 메뉴 PDF','https://wako-group.co.jp/wp/wp-content/uploads/2025/11/ginza_grand.pdf')],
    facilities:{highchair:'있음 (마츠야 공식)',children:'어린이 메뉴 있음 (마츠야 공식)',stroller:'직원에게 문의 (마츠야 공식)',reservation:'불가 (공식 안내)',group:'38석. 가족 동시 착석·테이블 연결은 확인 필요'},
    menus:[menu('가고시마 흑돼지 안심카츠 정식',4000,'공식 연결 메뉴 PDF 세금 포함·2026-12-10 확인'),menu('가고시마 흑돼지 등심카츠 정식',3550,'공식 연결 메뉴 PDF 세금 포함·2026-12-10 확인'),menu('안심카츠·대하 튀김 모둠',3280,'공식 연결 메뉴 PDF 세금 포함·2026-12-10 확인')],mealRange:[2500,4000],
    notes:['좌표는 공식 점포의 내장 지도 중심을 반올림한 건물 위치입니다.', '백화점 수유실·화장실 이용 층과 유모차 동선은 시설 안내에서 추가 확인하세요.'],
  }),
  base({
    id:'kotegaeshi',name:'고테가에시 아르카킷 긴시초점',ja:'こてがえし アルカキット錦糸町店',en:'Kotegaeshi Arcakit Kinshicho',score:3.6,foodType:'오코노미야키·몬자야키',
    lat:35.6975,lng:139.8136,address:'東京都墨田区錦糸2-2-1 アルカキット錦糸町10階',description:'긴시초역 북쪽 아르카킷 10층 철판요리점. 뜨거운 철판 때문에 어린이 좌석 위치와 조리 방식은 미리 문의하세요.',
    highlights:['역 북쪽 도보 1분', '공식 62석 안내', '같은 건물 정식집 대안'],hours:'11:00~22:30 (음식 L.O.21:30 / 음료 21:45)',closed:'공식 점포 페이지에 명시 없음. 아르카킷 휴관·점포 공지 확인.',
    official:'https://www.towafood-net.co.jp/shops/3000-4/',sources:[source('공식 지점 주소·영업·좌석','https://www.towafood-net.co.jp/shops/3000-4/'),source('공식 브랜드 메뉴 예시','https://www.towafood-net.co.jp/shop/pasutakan/')],
    facilities:{group:'62석. 가족 전원 같은 테이블은 확인 필요',children:'철판 가까이 앉는 자리와 어린이 의자 확인 필요'},
    menus:[menu('수제 명란 떡 몬자'),menu('돼지고기 모던야키'),menu('명란 마요 치즈 새우구이')],mealRange:[2000,3000],alternatives:['ootoya-kinshicho'],
    notes:['¥2,000~3,000은 사용자 제공 계획값. 메뉴명은 공식 브랜드 예시이며 이 지점 취급·가격은 확인 필요.'],
  }),
  base({
    id:'yasaiya-mei',name:'야사이야 메이 오모테산도 힐스점',ja:'やさい家めい 表参道ヒルズ店',en:'Yasaiya Mei Omotesando Hills',foodType:'채소 정식·소바',
    lat:35.6674,lng:139.7086,address:'東京都渋谷区神宮前4-12-10 表参道ヒルズ本館3F',description:'장가라에서 가족 테이블 식사로 바꾸고 싶을 때 비교할 정식집. 공식 시설 안내에 어린이 의자와 예약 가능 표시가 있습니다.',
    history:'2006년 오모테산도 힐스 개장과 함께 문을 연 1호점.',highlights:['테이블·개별실', '어린이 의자 공식 표시', '소바·덮밥·정식'],
    hours:'11:00~16:00 / 17:00~22:30 (금·토 23:00). 점심 음식 L.O.15:00 (토·일 15:30), 저녁 21:00 (금·토 21:30).',closed:'시설 휴관일에 준함.',
    official:'https://yasaiya-mei.com/1647/',sources:[source('공식 점포·테이블·개별실','https://yasaiya-mei.com/1647/'),source('공식 신메뉴 안내','https://yasaiya-mei.com/1647/news/1521/'),source('오모테산도 힐스 어린이 의자·예약 안내','https://www.omotesandohills.com/shops_restaurants/restaurants/002637.html')],
    facilities:{highchair:'차일드 시트 있음 (시설 공식 안내)',reservation:'가능. 인원·개별실 조건 문의',group:'테이블·개별실, 공식 연회 최대 10명 안내. 배치는 문의',children:'차일드 시트 안내 있음'},
    menus:[menu('채소 덴동과 하구로 소바'),menu('여섯 부위 오야코동'),menu('고베규 스키야키 덮밥')],mealRange:[2800,5000],alternatives:['jangara'],
    notes:['예산은 시설 공식 안내 점심 ¥2,800~·저녁 ¥4,000~를 참고한 계획값. 상한 보장 아님.', '점포와 시설 페이지의 평균 예산·좌석 수가 다릅니다. 구체적인 주문 가격·단체 착석은 예약 때 확인하세요.'],
  }),
  base({
    id:'ootoya-kinshicho',name:'오토야 아르카킷 긴시초점',ja:'大戸屋ごはん処 アルカキット錦糸町店',en:'Ootoya Arcakit Kinshicho',foodType:'가정식 정식',
    lat:35.6975,lng:139.8136,address:'東京都墨田区錦糸2-2-1 アルカキット錦糸町10F',description:'고테가에시와 같은 건물 10층의 정식집 대안. 밥·생선·닭고기 등 주문 선택지가 있고, 가족 테이블 확보는 사전 확인이 필요합니다.',
    highlights:['고테가에시와 같은 10층', '전석 금연 안내', '공식 지점별 메뉴·가격 공개'],hours:'11:00~22:30 (L.O. 폐점 60분 전)',closed:'공식 점포 페이지에 명시 없음. 시설 휴관일·임시 변경 확인.',
    official:'https://store.ootoya.com/detail/27438/',sources:[source('공식 점포·영업·시설','https://store.ootoya.com/detail/27438/'),source('공식 해당 지점 메뉴','https://www.ootoya.com/menu_list/index/27438')],
    menus:[menu('닭고기와 채소 흑초 정식',1060,'공식 해당 지점 세금 포함·2026-12-10 확인'),menu('오토야 런치 정식',980,'공식 해당 지점 세금 포함·2026-12-10 확인'),menu('고등어 숯불구이 정식',1230,'공식 해당 지점 세금 포함·2026-12-10 확인')],mealRange:[980,1500],alternatives:['kotegaeshi'],
    notes:['테이블 배치·어린이 의자·유모차 입장은 공식 지점 페이지로 확인되지 않아 미확인으로 표시했습니다.'],
  }),
 ...FAMILY_RESTAURANTS.map(base),
].map(({score, ...record}) => record);
