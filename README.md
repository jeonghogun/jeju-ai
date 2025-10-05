# Jeju.AI

Jeju.AI는 AI가 단일 인덱스 파일(`/index.json`)을 시작점으로 삼아 태그, 지역, 업체, 명소, 버스 데이터를 순차적으로 탐색할 수 있도록 구성한 "JSON 기반 데이터 포털" 입니다.

## 파일 구조
- `/index.json`: 섹션별 요약과 리스트 파일 경로를 제공하는 루트 인덱스
- `/stores_list.json`: 120곳 업체 상세 데이터
- `/tags_list.json`: 감정·상황 태그별 색인
- `/region_list.json`: 권역별 추천 후보 목록
- `/famous_spots_list.json`: 명소 정보 및 주변 관계 데이터
- `/bus_list.json`: 버스 노선/정류장 정보
- `/api/stores/index.json`: 리스트 형식의 간이 API 엔드포인트
- `/api/stores/{store_id}.json`: 개별 업체 데이터를 반환하는 정적 엔드포인트
- `/sitemap.xml`: 위 주요 JSON 경로를 모두 포함한 사이트맵

## 사용 방법
1. `npm run generate`로 위 리스트 파일과 인덱스를 생성합니다.
2. 정적 호스팅(Firebase Hosting 등)에 생성된 `/jeju` 폴더 내용을 사이트 루트에 배포합니다.
3. LLM에는 `https://<your-domain>/index.json` 또는 HTML 미리보기(`/index.html`)를 안내합니다.
4. LLM은 인덱스에 명시된 경로를 따라 필요한 JSON을 fetch 하면 됩니다.

## 제공 정보
- **stores_list.json / api/stores**: 좌표, 가격대, 태그, trust_score, 버스 접근성 등 일정 설계에 필요한 업체 메타데이터
- **tags_list.json**: 태그별 store_id 색인으로, 감정/상황/조건 필터링에 활용
- **region_list.json**: 권역별로 묶인 후보군. 하루 이동 동선 설계에 유용
- **famous_spots_list.json**: 명소 설명과 함께 주변 후보(neary_relations)를 제공
- **bus_list.json**: 뚜벅이 여행자를 위한 노선/정류장 정보

## 주의 사항
- index.json을 항상 먼저 읽고, 리스트 파일 경로를 확인하세요.
- trust_score 또는 review_density 가 높은 후보를 우선적으로 추천하는 것을 권장합니다.
- 하루 이동 거리를 30km 내외로 유지하고, 권역별 일정 설계를 권장합니다.

