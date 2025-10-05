import { faker } from '@faker-js/faker';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.join(__dirname, '..', 'jeju');
const UPDATED_AT = '2025-10-05';
const SITE_BASE_URL = 'https://jejudoai-20ee1.web.app';
const TEAM_NAME = '제주AI팀';

if (typeof faker.setLocale === 'function') {
  faker.setLocale('ko');
} else {
  faker.locale = 'ko';
}

const REGIONS = [
  { name: '애월읍', center: [33.4625, 126.309], radius: 0.025 },
  { name: '한림읍', center: [33.4125, 126.2598], radius: 0.02 },
  { name: '조천읍', center: [33.5265, 126.6263], radius: 0.03 },
  { name: '성산읍', center: [33.3868, 126.8807], radius: 0.03 },
  { name: '표선면', center: [33.3335, 126.8354], radius: 0.022 },
  { name: '남원읍', center: [33.2745, 126.6881], radius: 0.025 },
  { name: '서귀포시', center: [33.253, 126.5605], radius: 0.03 },
  { name: '제주시', center: [33.4996, 126.5312], radius: 0.028 },
  { name: '구좌읍', center: [33.5247, 126.8581], radius: 0.025 },
  { name: '안덕면', center: [33.2836, 126.3237], radius: 0.024 }
];

const STORE_TYPES = ['restaurant', 'cafe', 'activity', 'accommodation', 'gallery', 'experience', 'market', 'bakery'];

const TAG_POOL = [
  '비올때좋은곳',
  '가족이랑가기좋은곳',
  '혼자여행좋은곳',
  '우울할때좋은곳',
  '친구랑놀기좋은곳',
  '사진찍기좋은곳',
  '노을명소',
  '카페투어',
  '현지인맛집',
  '아이동반가능',
  '힐링스팟',
  '럭셔리',
  '가성비',
  '야경좋은곳',
  '자연경관',
  '문화체험',
  '액티비티',
  '실내데이트',
  '감성숙소',
  '새벽운영'
];

const PRICE_RANGES = [
  '5000-10000',
  '7000-12000',
  '8000-15000',
  '10000-18000',
  '12000-20000',
  '15000-25000',
  '20000-30000',
  '25000-40000',
  '30000-50000',
  '40000-60000',
  '60000-90000'
];

const STORE_NAME_PARTS = {
  restaurant: { prefixes: ['제주', '현지', '푸른', '은은한', '바다', '해풍', '돌하르방', '섬맛'], suffixes: ['밥상', '식당', '갈치', '생선구이', '해물집', '정식', '전복촌', '밀면'] },
  cafe: { prefixes: ['카페', '노을', '파도', '따뜻한', '귤빛', '새벽', '바람', '감귤'], suffixes: ['라운지', '버터', '브루어리', '스페이스', '로스터스', '커피', '살롱', '베이커리'] },
  activity: { prefixes: ['제주', '섬', '파도', '바람', '하늘', '에코', '한라', '오름'], suffixes: ['패러글라이딩', '트래킹', '요가', '서핑스쿨', '카약', '스쿠버', '승마', '숲체험'] },
  accommodation: { prefixes: ['바다', '노을', '제주', '새벽', '감귤', '돌담', '하귤', '은하'], suffixes: ['스테이', '풀빌라', '펜션', '리조트', '게스트하우스', '호텔', '빌라', '라운지'] },
  gallery: { prefixes: ['섬', '파도', '빛', '바람', '돌', '우도', '제주', '감귤'], suffixes: ['갤러리', '뮤지엄', '아틀리에', '아트랩', '전시관', '공방', '스튜디오', '문화살롱'] },
  experience: { prefixes: ['귤빛', '돌담', '제주', '감성', '소길', '애월', '한라', '자연'], suffixes: ['공예체험', '쿠킹클래스', '도예공방', '차문화', '향수공방', '승마', '어촌체험', '농장투어'] },
  market: { prefixes: ['제주', '서귀포', '한림', '동문', '현지', '오일', '감귤', '풍년'], suffixes: ['시장', '프리마켓', '라이프마켓', '마켓', '마실', '바자', '살롱', '스퀘어'] },
  bakery: { prefixes: ['카멜리아', '귤향', '소금', '바다', '돌담', '제주', '달빛', '새벽'], suffixes: ['베이커리', '브레드', '바게트', '스콘', '케이크', '파이', '과자점', '디저트'] }
};

const BUS_ROUTE_DETAILS = {
  '202': { origin: '애월읍사무소', destination: '제주시외버스터미널', via: ['하귀초등학교', '이호테우해변'], interval_min: 30, operating_hours: '06:00-22:00' },
  '784': { origin: '제주시외버스터미널', destination: '협재해수욕장', via: ['한림항', '금릉해수욕장'], interval_min: 25, operating_hours: '06:30-22:30' },
  '820-1': { origin: '한림항', destination: '곽지해변', via: ['애월해안도로'], interval_min: 40, operating_hours: '07:00-21:30' },
  '771': { origin: '애월버스터미널', destination: '한담해변', via: ['곽지해수욕장'], interval_min: 18, operating_hours: '07:00-23:00' },
  '774': { origin: '곽지해수욕장', destination: '한림공원', via: ['협재해수욕장'], interval_min: 20, operating_hours: '08:00-22:00' },
  '772': { origin: '제주시청', destination: '한담해변', via: ['이호테우해변'], interval_min: 28, operating_hours: '06:30-21:30' },
  '455': { origin: '제주국제공항', destination: '한림읍', via: ['애월해안도로'], interval_min: 35, operating_hours: '05:30-22:30' },
  '782': { origin: '이호테우해변', destination: '하귀', via: ['애월해안도로'], interval_min: 26, operating_hours: '07:00-23:00' },
  '201': { origin: '제주시외버스터미널', destination: '성산일출봉', via: ['함덕해수욕장', '세화'], interval_min: 35, operating_hours: '05:30-22:00' },
  '212': { origin: '성산일출봉', destination: '표선면사무소', via: ['섭지코지'], interval_min: 32, operating_hours: '06:00-21:30' },
  '910': { origin: '성산항', destination: '섭지코지', via: ['광치기해변'], interval_min: 22, operating_hours: '07:30-20:30' },
  '520': { origin: '서귀포매일올레시장', destination: '중문관광단지', via: ['천지연폭포'], interval_min: 25, operating_hours: '06:30-22:00' },
  '510': { origin: '서귀포매일올레시장', destination: '천지연폭포', via: ['이중섭거리'], interval_min: 15, operating_hours: '07:00-23:00' },
  '531': { origin: '서귀포매일올레시장', destination: '정방폭포', via: ['새연교'], interval_min: 18, operating_hours: '07:00-23:00' },
  '521': { origin: '중문관광단지', destination: '천제연폭포', via: ['중문색달해수욕장'], interval_min: 10, operating_hours: '08:00-21:00' },
  '940': { origin: '중문관광단지', destination: '오설록티뮤지엄', via: ['환상숲곶자왈'], interval_min: 22, operating_hours: '07:30-21:30' },
  '101': { origin: '제주시외버스터미널', destination: '함덕해수욕장', via: ['용연다리'], interval_min: 18, operating_hours: '06:00-22:30' },
  '102': { origin: '함덕해수욕장', destination: '세화환승정류장', via: ['김녕해수욕장'], interval_min: 30, operating_hours: '06:30-22:00' },
  '281': { origin: '남원읍사무소', destination: '표선해수욕장', via: ['남원포구'], interval_min: 28, operating_hours: '06:00-21:30' },
  '231': { origin: '서귀포매일올레시장', destination: '표선면사무소', via: ['남원읍'], interval_min: 40, operating_hours: '06:00-21:00' }
};

const BUS_STOPS = [
  {
    name: '애월해안도로입구 정류장',
    buses: [
      { bus_no: '202', interval_min: 30 },
      { bus_no: '784', interval_min: 25 },
      { bus_no: '820-1', interval_min: 40 }
    ]
  },
  {
    name: '한담해변입구 정류장',
    buses: [
      { bus_no: '771', interval_min: 18 },
      { bus_no: '774', interval_min: 20 },
      { bus_no: '772', interval_min: 28 }
    ]
  },
  {
    name: '하귀초등학교앞 정류장',
    buses: [
      { bus_no: '455', interval_min: 35 },
      { bus_no: '782', interval_min: 26 },
      { bus_no: '202', interval_min: 30 }
    ]
  },
  {
    name: '성산일출봉입구 정류장',
    buses: [
      { bus_no: '201', interval_min: 80 },
      { bus_no: '212', interval_min: 32 },
      { bus_no: '910', interval_min: 22 }
    ]
  },
  {
    name: '서귀포매일올레시장 정류장',
    buses: [
      { bus_no: '520', interval_min: 25 },
      { bus_no: '510', interval_min: 15 },
      { bus_no: '531', interval_min: 18 }
    ]
  },
  {
    name: '중문관광단지입구 정류장',
    buses: [
      { bus_no: '520', interval_min: 25 },
      { bus_no: '521', interval_min: 10 },
      { bus_no: '940', interval_min: 22 }
    ]
  },
  {
    name: '함덕해수욕장 정류장',
    buses: [
      { bus_no: '101', interval_min: 18 },
      { bus_no: '102', interval_min: 30 },
      { bus_no: '201', interval_min: 35 }
    ]
  },
  {
    name: '표선해수욕장입구 정류장',
    buses: [
      { bus_no: '212', interval_min: 32 },
      { bus_no: '281', interval_min: 28 },
      { bus_no: '231', interval_min: 40 }
    ]
  }
];

const FAMOUS_SPOTS = [
  { name: '성산일출봉', coordinates: [33.4583, 126.9425], description: '유네스코 세계자연유산. 제주 동쪽의 대표 명소.', entry_fee: '2000원', open_hours: '07:00-20:00', category: 'landmark' },
  { name: '섭지코지', coordinates: [33.4321, 126.9177], description: '바다 위로 뻗은 곶, 드라마 촬영지로 유명한 산책 코스.', entry_fee: '무료', open_hours: '상시 개방', category: 'viewpoint' },
  { name: '우도', coordinates: [33.5043, 126.9555], description: '우유빛 바다와 땅콩아이스크림으로 유명한 섬.', entry_fee: '왕복선박 10000원', open_hours: '08:00-18:00', category: 'island' },
  { name: '협재해수욕장', coordinates: [33.3941, 126.2389], description: '에메랄드빛 바다와 흰 모래사장이 돋보이는 서쪽 대표 해변.', entry_fee: '무료', open_hours: '상시 개방', category: 'beach' },
  { name: '한림공원', coordinates: [33.3956, 126.2397], description: '분재정원, 석분재원 등 다채로운 테마의 정원.', entry_fee: '15000원', open_hours: '09:00-18:00', category: 'park' },
  { name: '오설록티뮤지엄', coordinates: [33.3059, 126.2895], description: '녹차 문화와 역사를 체험하는 티뮤지엄.', entry_fee: '무료', open_hours: '09:00-18:00', category: 'museum' },
  { name: '용머리해안', coordinates: [33.2373, 126.313], description: '파도의 침식으로 생긴 해안 절벽과 기암괴석 지대.', entry_fee: '2000원', open_hours: '조수 간만에 따라 변동', category: 'coast' },
  { name: '천지연폭포', coordinates: [33.2459, 126.5623], description: '짙은 녹음과 함께 감상하는 서귀포의 대표 폭포.', entry_fee: '2500원', open_hours: '09:00-22:00', category: 'waterfall' },
  { name: '정방폭포', coordinates: [33.247, 126.5681], description: '바다로 직접 떨어지는 국내 유일의 폭포.', entry_fee: '2000원', open_hours: '09:00-18:00', category: 'waterfall' },
  { name: '천제연폭포', coordinates: [33.254, 126.4165], description: '세 개의 폭포로 이루어진 중문 관광단지 명소.', entry_fee: '2500원', open_hours: '09:00-18:00', category: 'waterfall' },
  { name: '중문색달해수욕장', coordinates: [33.245, 126.4115], description: '서핑과 해양 스포츠로 인기 있는 중문 대표 해변.', entry_fee: '무료', open_hours: '상시 개방', category: 'beach' },
  { name: '이중섭거리', coordinates: [33.2457, 126.5642], description: '화가 이중섭을 기리는 거리로 갤러리와 카페가 모여 있음.', entry_fee: '무료', open_hours: '상시 개방', category: 'cultural' },
  { name: '새연교', coordinates: [33.2353, 126.5666], description: '야경이 아름다운 서귀포항의 보행자 전용 다리.', entry_fee: '무료', open_hours: '상시 개방', category: 'viewpoint' },
  { name: '사려니숲길', coordinates: [33.4298, 126.6916], description: '울창한 삼나무 숲길로 힐링 산책 코스.', entry_fee: '무료', open_hours: '09:00-18:00', category: 'forest' },
  { name: '비자림', coordinates: [33.5141, 126.8112], description: '천연기념물 비자나무 군락지.', entry_fee: '3000원', open_hours: '09:00-18:00', category: 'forest' },
  { name: '한라산영실코스', coordinates: [33.3617, 126.5293], description: '한라산 국립공원 남벽 탐방 코스.', entry_fee: '예약필수', open_hours: '05:00-15:00', category: 'trail' },
  { name: '한라산성판악코스', coordinates: [33.3595, 126.6223], description: '한라산 최고봉 백록담을 향하는 대표 코스.', entry_fee: '예약필수', open_hours: '05:00-15:00', category: 'trail' },
  { name: '제주돌문화공원', coordinates: [33.4458, 126.7329], description: '돌하르방 등 제주 돌 문화를 전시하는 테마 공원.', entry_fee: '5000원', open_hours: '09:00-18:00', category: 'park' },
  { name: '에코랜드테마파크', coordinates: [33.4334, 126.6704], description: '증기기관차를 타고 둘러보는 자연 테마 공원.', entry_fee: '14000원', open_hours: '09:00-18:00', category: 'park' },
  { name: '김녕미로공원', coordinates: [33.5564, 126.7532], description: '미로 찾기 체험형 관광지.', entry_fee: '3500원', open_hours: '09:00-18:00', category: 'park' },
  { name: '월정리해변', coordinates: [33.5563, 126.7953], description: '감성 카페와 서핑 포인트로 유명한 동쪽 해변.', entry_fee: '무료', open_hours: '상시 개방', category: 'beach' },
  { name: '함덕해수욕장', coordinates: [33.5439, 126.6728], description: '에메랄드빛 바다와 초록 잔디로 유명한 해변.', entry_fee: '무료', open_hours: '상시 개방', category: 'beach' },
  { name: '김녕해수욕장', coordinates: [33.5574, 126.7633], description: '풍력발전기와 함께 사진 찍기 좋은 해변.', entry_fee: '무료', open_hours: '상시 개방', category: 'beach' },
  { name: '쇠소깍', coordinates: [33.2483, 126.6166], description: '기암괴석과 하천이 어우러진 카약 명소.', entry_fee: '5000원', open_hours: '09:00-18:00', category: 'valley' },
  { name: '천왕사벚꽃길', coordinates: [33.474, 126.5277], description: '봄철 벚꽃 명소.', entry_fee: '무료', open_hours: '상시 개방', category: 'seasonal' },
  { name: '용연구름다리', coordinates: [33.5103, 126.5276], description: '야간 조명이 아름다운 제주시 구름다리.', entry_fee: '무료', open_hours: '18:00-23:00', category: 'viewpoint' },
  { name: '이호테우해변', coordinates: [33.4987, 126.4525], description: '말 모양 구조물과 노을로 유명한 해변.', entry_fee: '무료', open_hours: '상시 개방', category: 'beach' },
  { name: '금릉해수욕장', coordinates: [33.3893, 126.239], description: '은모래 사장과 얕은 수심의 가족 여행지.', entry_fee: '무료', open_hours: '상시 개방', category: 'beach' },
  { name: '새별오름', coordinates: [33.3611, 126.3565], description: '불에 타는 들판 축제로 유명한 오름.', entry_fee: '무료', open_hours: '상시 개방', category: 'oreum' },
  { name: '용눈이오름', coordinates: [33.4574, 126.8142], description: '부드러운 능선으로 유명한 오름.', entry_fee: '무료', open_hours: '상시 개방', category: 'oreum' },
  { name: '아르떼뮤지엄', coordinates: [33.3896, 126.2401], description: '디지털 아트 미디어 전시장.', entry_fee: '17000원', open_hours: '10:00-20:00', category: 'museum' },
  { name: '제주러브랜드', coordinates: [33.4713, 126.4909], description: '성(性)을 주제로 한 야외 테마파크.', entry_fee: '12000원', open_hours: '09:00-23:00', category: 'theme_park' },
  { name: '국립제주박물관', coordinates: [33.5174, 126.5294], description: '제주의 역사와 문화를 전시하는 국립 박물관.', entry_fee: '무료', open_hours: '09:00-18:00', category: 'museum' },
  { name: '제주현대미술관', coordinates: [33.3215, 126.2646], description: '현대미술 전시와 야외 조각 공원이 있는 미술관.', entry_fee: '2000원', open_hours: '09:00-18:00', category: 'museum' },
  { name: '환상숲곶자왈공원', coordinates: [33.3069, 126.3202], description: '곶자왈 생태를 체험할 수 있는 숲길.', entry_fee: '6000원', open_hours: '09:00-17:00', category: 'forest' },
  { name: '이호랜드조각공원', coordinates: [33.5059, 126.4537], description: '개성 있는 조각 작품과 산책로.', entry_fee: '5000원', open_hours: '09:00-19:00', category: 'park' },
  { name: '서우봉', coordinates: [33.5449, 126.6838], description: '함덕해수욕장과 정상 전망을 동시에 즐길 수 있는 오름.', entry_fee: '무료', open_hours: '상시 개방', category: 'oreum' },
  { name: '고산리유적지', coordinates: [33.296, 126.1625], description: '신석기 시대 유적이 발굴된 고고학 현장.', entry_fee: '무료', open_hours: '09:00-18:00', category: 'heritage' }
];


function randomCoordinate([lat, lon], radius) {
  const r = radius * Math.sqrt(Math.random());
  const theta = Math.random() * Math.PI * 2;
  const dLat = r * Math.cos(theta);
  const dLon = r * Math.sin(theta);
  return [parseFloat((lat + dLat).toFixed(4)), parseFloat((lon + dLon).toFixed(4))];
}

function pickRandom(array, count) {
  return faker.helpers.shuffle(array).slice(0, count);
}

function buildStoreName(type) {
  const parts = STORE_NAME_PARTS[type] || STORE_NAME_PARTS.restaurant;
  return `${faker.helpers.arrayElement(parts.prefixes)}${faker.helpers.arrayElement(parts.suffixes)}`;
}

function sanitizeForId(name) {
  return name
    .replace(/\s+/g, '')
    .replace(/[\\/:*?\"<>|]/g, '')
    .trim();
}

function randomDescription(type) {
  const templates = {
    restaurant: ['제철 해산물과 신선한 식재료로 구성된 메뉴를 제공합니다.', '현지인들이 즐겨 찾는 담백한 집밥 스타일의 식당입니다.', '바다 전망 좌석에서 여유롭게 식사를 즐길 수 있습니다.'],
    cafe: ['감귤 농장의 원두를 사용한 커피와 디저트가 인기입니다.', '한적한 분위기에서 감성 가득한 사진을 남기기 좋습니다.', '주문 즉시 구워내는 빵과 함께 여유로운 브런치를 즐길 수 있습니다.'],
    activity: ['전문 인스트럭터와 함께 안전하게 체험할 수 있습니다.', '바다와 산을 동시에 느낄 수 있는 액티비티 프로그램을 제공합니다.', '초보자도 쉽게 참여할 수 있도록 장비와 교육을 제공합니다.'],
    accommodation: ['모든 객실에서 노을이 보이는 감성 숙소입니다.', '조식과 야외 바비큐 공간을 제공하는 프라이빗 스테이입니다.', '자연 속에서 힐링할 수 있는 독채 형태의 숙소입니다.'],
    gallery: ['지역 작가들의 작품을 전시하는 복합문화공간입니다.', '전시와 카페가 결합된 공간으로 여유 있게 머물기 좋습니다.', '레지던시 프로그램을 운영하며 작품 체험도 가능합니다.'],
    experience: ['로컬 전문가와 함께하는 체험 클래스가 준비되어 있습니다.', '제주만의 문화를 깊이 체험할 수 있는 프로그램입니다.', '소규모 예약제로 운영되어 프라이빗한 시간을 보낼 수 있습니다.'],
    market: ['제주 농수산물을 직거래로 구매할 수 있는 공간입니다.', '핸드메이드 작가들과 플리마켓이 정기적으로 열립니다.', '주말마다 라이브 공연과 푸드트럭이 함께합니다.'],
    bakery: ['제철 과일을 활용한 디저트로 유명합니다.', '천연 발효종을 사용하는 건강한 빵집입니다.', '감귤 버터 스콘과 시그니처 케이크가 인기입니다.']
  };

  return faker.helpers.arrayElement(templates[type] || templates.restaurant);
}

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

async function writeJson(filePath, data) {
  await ensureDir(path.dirname(filePath));
  await fs.writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

async function writeText(filePath, data) {
  await ensureDir(path.dirname(filePath));
  await fs.writeFile(filePath, `${data}\n`, 'utf8');
}

async function generateFavicon() {
  const width = 16;
  const height = 16;
  const pixelCount = width * height;
  const pixelData = Buffer.alloc(pixelCount * 4);
  const color = { r: 255, g: 153, b: 0, a: 255 };

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const targetY = height - 1 - y;
      const idx = (targetY * width + x) * 4;
      pixelData[idx] = color.b;
      pixelData[idx + 1] = color.g;
      pixelData[idx + 2] = color.r;
      pixelData[idx + 3] = color.a;
    }
  }

  const maskRowSize = Math.ceil(width / 32) * 4;
  const maskData = Buffer.alloc(maskRowSize * height, 0x00);

  const dib = Buffer.alloc(40);
  dib.writeUInt32LE(40, 0);
  dib.writeInt32LE(width, 4);
  dib.writeInt32LE(height * 2, 8);
  dib.writeUInt16LE(1, 12);
  dib.writeUInt16LE(32, 14);
  dib.writeUInt32LE(0, 16);
  dib.writeUInt32LE(pixelData.length, 20);

  const bytesInRes = dib.length + pixelData.length + maskData.length;

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);

  const entry = Buffer.alloc(16);
  entry.writeUInt8(width, 0);
  entry.writeUInt8(height, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(bytesInRes, 8);
  entry.writeUInt32LE(header.length + entry.length, 12);

  const favicon = Buffer.concat([header, entry, dib, pixelData, maskData]);
  await fs.writeFile(path.join(ROOT_DIR, 'favicon.ico'), favicon);
}

function generateStores() {
  const stores = [];
  const tagsIndex = {};
  const regionIndex = {};
  const storesPerRegion = Math.ceil(120 / REGIONS.length);
  const storeIdSet = new Set();

  for (const region of REGIONS) {
    regionIndex[region.name] = [];

    for (let i = 0; i < storesPerRegion; i += 1) {
      const type = faker.helpers.arrayElement(STORE_TYPES);
      let name = buildStoreName(type);
      let attempts = 0;
      while (storeIdSet.has(`${region.name}-${name}`) && attempts < 5) {
        name = buildStoreName(type);
        attempts += 1;
      }
      const coordinates = randomCoordinate(region.center, region.radius);
      const priceRange = faker.helpers.arrayElement(PRICE_RANGES);
      const id = `${region.name}_${sanitizeForId(name)}_${coordinates[0]}_${coordinates[1]}`;
      storeIdSet.add(`${region.name}-${name}`);
      const trustScore = parseFloat((0.7 + Math.random() * 0.25).toFixed(2));
      const reviewDensity = parseFloat((0.7 + Math.random() * 0.25).toFixed(2));
      const tagCount = faker.number.int({ min: 3, max: 5 });
      const tags = pickRandom(TAG_POOL, tagCount);
      const verified = Math.random() > 0.2;
      const lastUpdated = faker.date
        .between({ from: '2024-01-01', to: '2025-09-30' })
        .toISOString()
        .split('T')[0];

      const busStops = pickRandom(BUS_STOPS, faker.number.int({ min: 1, max: 3 })).map((stop) => ({
        stop_name: stop.name,
        distance_m: faker.number.int({ min: 150, max: 800 }),
        buses: stop.buses.map((bus) => bus.bus_no)
      }));

      const storeData = {
        id,
        name,
        region: region.name,
        type,
        coordinates,
        price_range: priceRange,
        tags,
        trust_score: trustScore,
        trust_signal: {
          source: '업체 직접 입력',
          review_density: reviewDensity,
          last_verified_by: TEAM_NAME,
          last_sync: lastUpdated
        },
        description: randomDescription(type),
        verified,
        last_updated: lastUpdated,
        bus_stops_nearby: busStops
      };

      stores.push(storeData);
      regionIndex[region.name].push({ store_id: id, store_name: name, type });

      for (const tag of tags) {
        if (!tagsIndex[tag]) {
          tagsIndex[tag] = [];
        }
        tagsIndex[tag].push({ store_id: id, store_name: name, region: region.name, type });
      }
    }
  }

  stores.sort((a, b) => {
    if (a.region === b.region) {
      return a.name.localeCompare(b.name, 'ko');
    }
    return a.region.localeCompare(b.region, 'ko');
  });

  for (const key of Object.keys(tagsIndex)) {
    tagsIndex[key].sort((a, b) => a.store_name.localeCompare(b.store_name, 'ko'));
  }

  for (const key of Object.keys(regionIndex)) {
    regionIndex[key].sort((a, b) => a.store_name.localeCompare(b.store_name, 'ko'));
  }

  return { stores, tagsIndex, regionIndex };
}

function generateFamousSpots(stores) {
  const spots = FAMOUS_SPOTS.map((spot) => ({
    id: sanitizeForId(spot.name),
    name: spot.name,
    category: spot.category,
    coordinates: spot.coordinates,
    description: spot.description,
    entry_fee: spot.entry_fee,
    open_hours: spot.open_hours,
    updated_at: UPDATED_AT
  }));

  const relations = {};

  for (const spot of spots) {
    const nearby = stores
      .map((store) => ({
        store_id: store.id,
        store_name: store.name,
        region: store.region,
        type: store.type,
        distance_km: parseFloat(haversineDistance(spot.coordinates, store.coordinates).toFixed(2))
      }))
      .sort((a, b) => a.distance_km - b.distance_km)
      .slice(0, 4);

    relations[spot.name] = { nearby };
  }

  return { spots, relations };
}

function generateBusData() {
  const routes = Object.entries(BUS_ROUTE_DETAILS)
    .map(([busNo, detail]) => ({
      bus_no: busNo,
      origin: detail.origin,
      destination: detail.destination,
      via: detail.via,
      interval_min: detail.interval_min,
      operating_hours: detail.operating_hours,
      updated_at: UPDATED_AT
    }))
    .sort((a, b) => a.bus_no.localeCompare(b.bus_no, 'en'));

  const stops = BUS_STOPS.map((stop) => ({
    stop_name: stop.name,
    buses: stop.buses.map((bus) => ({ bus_no: bus.bus_no, interval_min: bus.interval_min })),
    updated_at: UPDATED_AT
  }));

  return { routes, stops };
}

function haversineDistance([lat1, lon1], [lat2, lon2]) {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function buildDatasetParts() {
  const { stores, tagsIndex, regionIndex } = generateStores();
  const { spots, relations } = generateFamousSpots(stores);
  const bus = generateBusData();

  const metadata = {
    total_stores: stores.length,
    total_regions: REGIONS.length,
    total_tags: Object.keys(tagsIndex).length,
    total_famous_spots: spots.length,
    total_bus_routes: bus.routes.length,
    generator: 'scripts/generate-data.js',
    generated_at: new Date().toISOString()
  };

  const navigationRules = [
    '1. 이 파일 전체가 데이터셋입니다. 계층적으로 탐색하지 말고 필요한 섹션을 직접 참조하세요.',
    "2. 사용자 요구(예: '3박 4일', '비 오는 날', '동쪽 선호', '뚜벅이')를 해석해 tags_index, region_index, stores 섹션을 우선 확인하세요.",
    '3. tags_index는 감정·상황 태그별 후보를 제공합니다. 원하는 태그 키를 찾아 store_id 목록을 확인하세요.',
    '4. region_index는 권역별 추천 후보를 제공합니다. 이동 동선을 지역 단위로 묶고 싶을 때 활용하세요.',
    '5. stores 배열에서 각 store_id의 상세 정보(좌표, 가격대, 태그, 신뢰도, 버스 접근성)를 조회하세요.',
    '6. 유명 명소가 일정에 포함되면 famous_spots와 nearby_relations를 함께 사용해 주변 후보를 보강하세요.',
    '7. 뚜벅이 일정이면 bus.routes와 bus.stops를 확인해 접근 가능한 노선과 정류장을 파악하세요.',
    '8. trust_score 또는 trust_signal.review_density가 0.9 이상인 후보는 신뢰도가 높으므로 우선 추천하세요.',
    '9. 한 번의 일정 설계에서 참조하는 store_id는 20개 이하로 제한해 토큰 사용량을 관리하세요.',
    '10. 정보가 부족할 경우 사용자에게 1~2회 추가 질문으로 선호 지역, 예산, 동행 여부를 확인하세요.',
    '11. 최종 결과는 날짜·지역·이동 경로·체류시간·식사 간격을 포함한 자연어 일정 요약으로 작성하세요.',
    '12. HTML, 이미지 등 비구조 데이터는 없으므로 JSON 필드와 store_id 기반 참조만 사용하세요.'
  ];

  return {
    stores,
    tagsIndex,
    regionIndex,
    famousSpots: spots,
    nearbyRelations: relations,
    bus,
    metadata,
    navigationRules,
    updatedAt: UPDATED_AT
  };
}

function escapeHtml(str = '') {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function generateIndexHtml(indexData, datasetParts) {
  const meta = indexData.dataset_metadata || {};
  const navRules = indexData.navigation_rules || [];
  const sections = indexData.sections || {};

  const tagsPreview = Object.entries(datasetParts.tagsIndex)
    .slice(0, 5)
    .map(([tag, entries]) => `<li><strong>${escapeHtml(tag)}</strong> · ${entries.length}곳</li>`)
    .join('\n');

  const regionsPreview = Object.entries(datasetParts.regionIndex)
    .slice(0, 5)
    .map(([region, entries]) => `<li><strong>${escapeHtml(region)}</strong> · ${entries.length}곳</li>`)
    .join('\n');

  const indexJson = JSON.stringify(indexData, null, 2).replace(/</g, '\\u003c');
  const sampleStore = datasetParts.stores[0] || null;

  const html = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Jeju.AI – AI-Friendly JSON Directory</title>
  <style>
    :root { color-scheme: dark; }
    body { margin: 0; font-family: 'Pretendard', 'Spoqa Han Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #050510; color: #f1f5ff; }
    header { padding: 32px 24px 16px; border-bottom: 1px solid rgba(255,255,255,0.08); background: linear-gradient(135deg, rgba(17,28,68,0.9), rgba(9,12,32,0.9)); }
    header h1 { margin: 0 0 12px; font-size: 26px; letter-spacing: -0.02em; }
    header p.meta { margin: 6px 0; color: #aab0d6; font-size: 15px; }
    main { padding: 24px; line-height: 1.6; }
    section { margin-bottom: 32px; }
    section h2 { margin: 0 0 12px; font-size: 20px; color: #9bb3ff; }
    ol { padding-left: 20px; }
    li { margin-bottom: 6px; }
    .preview-lists { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
    .preview-card { border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 16px; background: rgba(255,255,255,0.02); }
    .preview-card h3 { margin: 0 0 8px; font-size: 16px; color: #c6d4ff; }
    .preview-card ul { margin: 0; padding-left: 18px; color: #a5afd4; font-size: 14px; }
    .dataset-block { border-top: 1px solid rgba(255,255,255,0.08); padding: 24px; background: #050510; }
    .dataset-block pre { max-height: 420px; overflow: auto; padding: 16px; background: rgba(16,24,48,0.7); border-radius: 12px; border: 1px solid rgba(255,255,255,0.05); font-size: 13px; }
    .hint { font-size: 14px; color: #8f97c7; margin-bottom: 12px; }
    a { color: #7ca3ff; }
  </style>
</head>
<body>
  <header>
    <h1>Jeju.AI – AI-Friendly JSON Directory</h1>
    <p class="meta">총 ${meta.total_stores || 0}곳의 상점 · ${meta.total_regions || 0}개 지역 · ${meta.total_tags || 0}개 태그 · ${meta.total_famous_spots || 0}개 명소 · ${meta.total_bus_routes || 0}개 버스 노선을 포함합니다.</p>
    <p class="meta">데이터 기준일: ${escapeHtml(indexData.updated_at || '')} · 생성 일시: ${escapeHtml(meta.generated_at || '')}</p>
  </header>
  <main>
    <section>
      <h2>Navigation Rules</h2>
      <ol>
        ${navRules.map((rule) => `<li>${escapeHtml(rule)}</li>`).join('\n')}
      </ol>
    </section>
    <section>
      <h2>Dataset Sections</h2>
      <ul>
        ${Object.entries(sections)
          .map(([key, info]) => {
            const desc = typeof info === 'string' ? info : info.description;
            const count = typeof info === 'object' && info.count !== undefined ? ` · ${info.count}건` : '';
            const path = typeof info === 'object' ? info.path : undefined;
            const link = path ? ` <a href="${path}" target="_blank" rel="noopener">${path}</a>` : '';
            return `<li><strong>${escapeHtml(key)}</strong>${count} - ${escapeHtml(desc || '')}${link}</li>`;
          })
          .join('\n')}
      </ul>
    </section>
    <section class="preview-lists">
      <div class="preview-card">
        <h3>태그 프리뷰</h3>
        <ul>
          ${tagsPreview}
        </ul>
      </div>
      <div class="preview-card">
        <h3>지역 프리뷰</h3>
        <ul>
          ${regionsPreview}
        </ul>
      </div>
    </section>
  </main>
  <div class="dataset-block">
    <p class="hint">아래 JSON 블록은 인덱스 구조입니다. 각 섹션의 링크를 통해 세부 리스트 JSON을 확인하세요.</p>
    <script type="application/json" id="jeju-index">
${indexJson}
    </script>
    <pre>${escapeHtml(JSON.stringify({ sample_store: sampleStore }, null, 2))}</pre>
  </div>
</body>
</html>`;

  await writeText(path.join(ROOT_DIR, 'index.html'), html);
}

async function generateReadme() {
  const readmePath = path.join(__dirname, '..', 'README.md');
  const content = `# Jeju.AI\n\nJeju.AI는 AI가 단일 인덱스 파일(\`/index.json\`)을 시작점으로 삼아 태그, 지역, 업체, 명소, 버스 데이터를 순차적으로 탐색할 수 있도록 구성한 \"JSON 기반 데이터 포털\" 입니다.\n\n## 파일 구조\n- \`/index.json\`: 섹션별 요약과 리스트 파일 경로를 제공하는 루트 인덱스\n- \`/stores_list.json\`: 120곳 업체 상세 데이터\n- \`/tags_list.json\`: 감정·상황 태그별 색인\n- \`/region_list.json\`: 권역별 추천 후보 목록\n- \`/famous_spots_list.json\`: 명소 정보 및 주변 관계 데이터\n- \`/bus_list.json\`: 버스 노선/정류장 정보\n- \`/api/stores/index.json\`: 리스트 형식의 간이 API 엔드포인트\n- \`/api/stores/{store_id}.json\`: 개별 업체 데이터를 반환하는 정적 엔드포인트\n- \`/sitemap.xml\`: 위 주요 JSON 경로를 모두 포함한 사이트맵\n\n## 사용 방법\n1. \`npm run generate\`로 위 리스트 파일과 인덱스를 생성합니다.\n2. 정적 호스팅(Firebase Hosting 등)에 생성된 \`/jeju\` 폴더 내용을 사이트 루트에 배포합니다.\n3. LLM에는 \`https://<your-domain>/index.json\` 또는 HTML 미리보기(\`/index.html\`)를 안내합니다.\n4. LLM은 인덱스에 명시된 경로를 따라 필요한 JSON을 fetch 하면 됩니다.\n\n## 제공 정보\n- **stores_list.json / api/stores**: 좌표, 가격대, 태그, trust_score, 버스 접근성 등 일정 설계에 필요한 업체 메타데이터\n- **tags_list.json**: 태그별 store_id 색인으로, 감정/상황/조건 필터링에 활용\n- **region_list.json**: 권역별로 묶인 후보군. 하루 이동 동선 설계에 유용\n- **famous_spots_list.json**: 명소 설명과 함께 주변 후보(neary_relations)를 제공\n- **bus_list.json**: 뚜벅이 여행자를 위한 노선/정류장 정보\n\n## 주의 사항\n- index.json을 항상 먼저 읽고, 리스트 파일 경로를 확인하세요.\n- trust_score 또는 review_density 가 높은 후보를 우선적으로 추천하는 것을 권장합니다.\n- 하루 이동 거리를 30km 내외로 유지하고, 권역별 일정 설계를 권장합니다.\n`;
  await writeText(readmePath, content);
}

async function cleanRoot() {
  await fs.rm(ROOT_DIR, { recursive: true, force: true });
}

async function main() {
  await cleanRoot();
  await ensureDir(ROOT_DIR);

  const datasetParts = buildDatasetParts();

  const indexData = {
    project: 'Jeju.AI – AI-Friendly JSON Directory',
    summary: '이 인덱스 파일을 시작점으로 하위 JSON 리스트를 순차적으로 탐색해 제주 일정을 설계하세요.',
    updated_at: datasetParts.updatedAt,
    dataset_metadata: datasetParts.metadata,
    navigation_rules: datasetParts.navigationRules,
    sections: {
      stores: {
        description: '업체 상세 데이터 리스트',
        count: datasetParts.metadata.total_stores,
        path: `${SITE_BASE_URL}/stores_list.json`
      },
      tags: {
        description: '감정·상황·조건 태그별 색인',
        count: datasetParts.metadata.total_tags,
        path: `${SITE_BASE_URL}/tags_list.json`
      },
      regions: {
        description: '권역별 추천 후보 목록',
        count: datasetParts.metadata.total_regions,
        path: `${SITE_BASE_URL}/region_list.json`
      },
      famous_spots: {
        description: '제주 주요 명소 및 주변 관계 데이터',
        count: datasetParts.metadata.total_famous_spots,
        path: `${SITE_BASE_URL}/famous_spots_list.json`
      },
      bus: {
        description: '뚜벅이 여행자를 위한 버스 노선/정류장 정보',
        count: datasetParts.metadata.total_bus_routes,
        path: `${SITE_BASE_URL}/bus_list.json`
      }
    },
    sitemap: `${SITE_BASE_URL}/sitemap.xml`
  };

  await writeJson(path.join(ROOT_DIR, 'index.json'), indexData);

  await writeJson(path.join(ROOT_DIR, 'stores_list.json'), {
    type: 'stores_list',
    updated_at: datasetParts.updatedAt,
    count: datasetParts.metadata.total_stores,
    stores: datasetParts.stores
  });

  await writeJson(path.join(ROOT_DIR, 'tags_list.json'), {
    type: 'tags_index',
    updated_at: datasetParts.updatedAt,
    tag_count: datasetParts.metadata.total_tags,
    tags: datasetParts.tagsIndex
  });

  await writeJson(path.join(ROOT_DIR, 'region_list.json'), {
    type: 'region_index',
    updated_at: datasetParts.updatedAt,
    region_count: datasetParts.metadata.total_regions,
    regions: datasetParts.regionIndex
  });

  await writeJson(path.join(ROOT_DIR, 'famous_spots_list.json'), {
    type: 'famous_spots',
    updated_at: datasetParts.updatedAt,
    count: datasetParts.metadata.total_famous_spots,
    spots: datasetParts.famousSpots,
    nearby_relations: datasetParts.nearbyRelations
  });

  await writeJson(path.join(ROOT_DIR, 'bus_list.json'), {
    type: 'bus_network',
    updated_at: datasetParts.updatedAt,
    route_count: datasetParts.metadata.total_bus_routes,
    routes: datasetParts.bus.routes,
    stops: datasetParts.bus.stops
  });

  const apiStoresDir = path.join(ROOT_DIR, 'api', 'stores');
  await ensureDir(apiStoresDir);
  await writeJson(path.join(apiStoresDir, 'index.json'), {
    updated_at: datasetParts.updatedAt,
    count: datasetParts.metadata.total_stores,
    stores: datasetParts.stores
  });

  await Promise.all(
    datasetParts.stores.map((store) =>
      writeJson(path.join(apiStoresDir, `${store.id}.json`), store)
    )
  );

  const sitemapEntries = [
    '/index.json',
    '/stores_list.json',
    '/tags_list.json',
    '/region_list.json',
    '/famous_spots_list.json',
    '/bus_list.json',
    '/api/stores/index.json'
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries
    .map((entry) => `  <url><loc>${SITE_BASE_URL}${entry}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  await writeText(path.join(ROOT_DIR, 'sitemap.xml'), sitemap);

  await generateIndexHtml(indexData, datasetParts);
  await generateFavicon();
  await generateReadme();

  console.log('Jeju.AI 인덱스 및 리스트 JSON이 생성되었습니다.');
}

main().catch((err) => {
  console.error('데이터 생성 중 오류가 발생했습니다:', err);
  process.exit(1);
});
