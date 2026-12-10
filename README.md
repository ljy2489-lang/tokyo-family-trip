# TOKYO FAMILY TRIP

2027년 2월 7~10일, 성인 6명+아기 1명+임산부 동행 가족여행 앱 2개.

- `/kinshicho/` 케이세이 리치몬드 긴시초 버전
- `/ginza/` 긴자 인터내셔널 호텔(銀座国際ホテル, 8-7-13 Ginza) 버전

같은 기능을 공유하지만 숙소 좌표·이동 경로·일정·예산·저장 공간·홈 화면 앱 ID는 분리되어 있습니다. 긴자 항공/숙박 비용은 사용자 제공 상품 화면 기준 1인628,129원, 6인3,768,774원입니다. 조식 포함 등 상품 조건은 예약 상세 확인이 필요합니다.

## 실행

Node.js 20 이상 권장. 앱 실행은 외부 npm 패키지 설치 없이 가능합니다:

```powershell
cd "C:\Users\user\Desktop\이진영\tokyo-family-trip"
npm run dev
```

브라우저에서 http://127.0.0.1:8790 을 열고 숙소 버전을 선택합니다. 파일 더블클릭 대신 로컬 서버가 필요합니다.

```powershell
npm test
npm run build
node tools/server.mjs --dist
```

## 배포

Vercel에서 이 폴더를 별도 프로젝트로 등록합니다. Framework: Other, Build: `npm run build`, Output: `dist`. `vercel.json` 포함. 배포 후 `/kinshicho/`, `/ginza/` 두 주소를 공유하세요. 공개 배포는 별도 GitHub Pages 저장소 `ljy2489-lang/tokyo-family-trip`에서 진행합니다. 정적 호스팅에도 `dist`를 올릴 수 있습니다. 하위 디렉터리 상대 경로를 사용합니다.

## 기능

날짜별 지도/일정/맛집/경비, 번호 마커와 상세 연동, 도보/차량 경로와 철도 개략 연결 구분, 일정 완료·취소·추가·순서/시간/체류/날짜/식당/교통 편집, 아카짱혼포 날짜 이동, 가족 휴식, 엔·원 실제 지출 CRUD, 환율·예산 수정, 준비 체크리스트, JSON 백업/복원, 위치 버튼, PWA.

아이폰: Safari → 공유 → 홈 화면에 추가. 두 버전 각각 설치할 수 있습니다. 온라인으로 한 번 열어 Service Worker 설치를 완료하면 일정/식당/준비물/지출은 오프라인에서도 보입니다. OSM 타일은 저장하지 않으며 지도·원격 사진·외부 길찾기는 인터넷이 필요합니다. 사진은 원격 Commons 자료이며 개별 저작자/라이선스 표시. 파일은 이 브라우저에 저장되므로 가족 기기 간 자동 동기화는 없습니다. 저장 제한 시 알림을 표시하고 메모리로 동작합니다.

## 정확성

정보 확인일 2026-12-10. 공식 현재 요금/운영과 2027년 미확정 정보를 구분합니다. 식당 구글 평점은 제공된 참고 수치, 리뷰 수는 미확인으로 두었습니다. 시설/가격을 임의 확정하지 않았습니다. 실제 도로/보행 데이터는 OSM 기반 경로이며 실시간 정체/정확한 출입구/장애물/엘리베이터를 보장하지 않습니다. 열차는 실제 궤적이 없는 개략 연결입니다. 미확인 요금은 부분합에서 제외되며 임의 0원 확정으로 취급하지 않습니다.

`data/research.md`, 각 장소 `sources`, 사진 `photoCredit`, `docs/implementation.md` 참고. 제주 앱은 수정하지 않았습니다.

외부 API 키나 로그인·DB는 사용하지 않습니다. Leaflet 1.9.4, Lucide 0.468.0은 `vendor`에 동봉하며 라이선스는 해당 파일과 `vendor/LICENSES.md`에 있습니다.

브라우저 테스트 재실행: `npm install`, 로컬 서버 실행 후 `npm run test:e2e`. 설치된 Google Chrome을 사용하며 320/375/390px와 PC, 두 버전 저장 분리·편집·경비·오프라인을 확인합니다. 실제 아이폰 Safari 기기 테스트는 별도입니다.

## 공개 주소
- https://ljy2489-lang.github.io/tokyo-family-trip/kinshicho/
- https://ljy2489-lang.github.io/tokyo-family-trip/ginza/
- 두 버전 선택: https://ljy2489-lang.github.io/tokyo-family-trip/

GitHub Pages는 main 브랜치 루트의 정적 파일을 제공합니다(`.nojekyll`). 소스 수정 후 push하면 자동 배포됩니다. 공개 주소 브라우저 테스트는 PowerShell에서 `$env:TOKYO_BASE_URL="https://ljy2489-lang.github.io/tokyo-family-trip"` 후 `npm run test:e2e`.
