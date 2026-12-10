// Individual Wikimedia Commons file pages verified on 2026-12-10.
// Thumbnail URLs below were observed on the verified Commons file pages.
// Exact filename Special:FilePath is the fallback for the remaining originals.
// Remote images require internet and are not bundled for offline use.
// Keep author, source and license link visible wherever a photograph is shown.
const thumbnails = {
  '2019 Tokyo Skytree.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/2019_Tokyo_Skytree.jpg/500px-2019_Tokyo_Skytree.jpg',
  'Shibuya Scramble crossing.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Shibuya_Scramble_crossing.jpg/960px-Shibuya_Scramble_crossing.jpg',
  'Mercado de pescado de Tokio 15.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Mercado_de_pescado_de_Tokio_15.jpg/960px-Mercado_de_pescado_de_Tokio_15.jpg',
  'Ginza (53027916822).jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Ginza_%2853027916822%29.jpg/500px-Ginza_%2853027916822%29.jpg',
  'Tokyo Tower ground level.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Tokyo_Tower_ground_level.jpg/960px-Tokyo_Tower_ground_level.jpg',
};
const commons = (filename, author, license, licenseUrl, caption) => ({
  url: thumbnails[filename] || `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}`,
  author,
  license,
  licenseUrl,
  source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(filename.replaceAll(' ', '_'))}`,
  caption,
  checked: '2026-12-10',
  changes: '원본 연결·화면에서 크기에 맞춰 표시',
  offline: false,
});

export const PHOTOS = {
  sensoji: commons(
    'Sensoji 20250831 083505.jpg', 'Taufik (Tofeiku)', 'CC0 1.0',
    'https://creativecommons.org/publicdomain/zero/1.0/',
    '센소지 전경 · 2025년 8월 촬영',
  ),
  skytree: commons(
    '2019 Tokyo Skytree.jpg', 'Kakidai', 'CC BY-SA 4.0',
    'https://creativecommons.org/licenses/by-sa/4.0/',
    '도쿄 스카이트리 외관 · 2019년 12월 촬영',
  ),
  meiji: commons(
    'Meiji Shrine-2.jpg', '江戸村のとくぞう', 'CC BY-SA 4.0',
    'https://creativecommons.org/licenses/by-sa/4.0/',
    '메이지 신궁 90주년 행사 당시 풍경 · 2010년 10월 촬영, 평상시와 장식이 다를 수 있음',
  ),
  shibuya: commons(
    'Shibuya Scramble crossing.jpg', 'Syced', 'CC0 1.0',
    'https://creativecommons.org/publicdomain/zero/1.0/',
    '시부야 스크램블 교차로 · 2023년 9월 촬영',
  ),
  tsukiji: commons(
    'Mercado de pescado de Tokio 15.jpg', 'ProtoplasmaKid', 'CC BY 4.0',
    'https://creativecommons.org/licenses/by/4.0/',
    '츠키지 장외시장 · 2026년 9월 촬영',
  ),
  ginza: commons(
    'Ginza (53027916822).jpg', 'Dick Thomas Johnson', 'CC BY 2.0',
    'https://creativecommons.org/licenses/by/2.0/',
    '긴자 거리 · 2023년 3월 촬영',
  ),
  tower: commons(
    'Tokyo Tower ground level.jpg', 'Joe deSousa', 'CC0 1.0',
    'https://creativecommons.org/publicdomain/zero/1.0/',
    '도쿄타워를 지상에서 바라본 풍경 · 2014년 7월 촬영',
  ),
};
