# 2026-12-11 아기 동반 식사·동선 갱신

긴자 앱만 일정 변경. 사용자 승인: 중식 제외, 아기 동반 가능, Google 참고 평점4점 이상, 관광 동선 유지.

- DAY1 센소지→택시→17:45 빈쵸 소라마치6층→쇼핑·수유→스카이트리 외관 야경→20:45 호텔.
- DAY2 메이지신궁→12시 빌즈 오모테산도→같은 건물·주변 쇼핑→14시 낮잠60분→택시→시부야→16:30 스카이→18:15 d47.
- DAY3 츠키지·11시 스시잔마이→긴자 쇼핑·13:30 낮잠→조조지·시바공원·도쿄타워→택시→18시 버바검프→19:30 같은 라라포트1관3층 아카짱혼포→21시 호텔.
- DAY4 호텔 조식·11시 퇴실·짐보관→12시 케이테이→긴자 주변→14시 짐찾기→공항 이동. RF323 18:55 그대로.

## 출처·정확성

공식 시설·주소 출처는 data/family-restaurants.js에, Google 재게시 참고 평점/리뷰 수/장단점은 data/restaurant-reviews.js에 기록. 구글맵 실시간 직접 조회 수치로 표시하지 않음. 최신 메뉴별 가격 미확인은 null, 식비는 명시된 계획 범위. 2027년2월 특별영업·7인 좌석·유모차 배치는 사전 문의. 예약을 실행하지 않음.

빌즈: https://www.billsjapan.com/jp/locations/omotesando 및 一休 유아 의자 안내. 빈쵸: https://hitsumabushi.co.jp/store_details/Solamachi 공식 어린이 메뉴·의자·예약. 버바검프: https://lalaport-toyosu.bubbagump.jp/ 및 라라포트 공식 키즈체어·메뉴·예약 안내.

신규 지상 경로는 tools/build-family-routes.mjs로 OSM routed-foot/routed-car 조회. 건물 좌표 기준으로 출입구·엘리베이터 미확인. 같은 건물 실내 연결은 geometry/km=null, 이동10분은 계획값. 철도는 도로로 대체하지 않음.

기존 저장 일정은 familyMealsRevision=1에서 한 번만 갱신. daysBeforeFamilyMeals에 사본을 보관하며 지출·체크리스트·완료상태·다른 날짜로 옮긴 쇼핑과 사용자 선택 식당을 유지. 기존 메모는 noteBeforeFamilyMeals에도 보관. 일본어 정식 명칭으로 Google Maps 검색 링크 제공.

일정표 PNG는 tools/itinerary-data.mjs에서 앱과 같은 makeDays('ginza') 데이터를 읽어 생성.
