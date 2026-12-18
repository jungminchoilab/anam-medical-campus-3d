# 고려대학교 의과대학 안암캠퍼스 3D 지도

[**한국어 지도**](https://jungminchoilab.github.io/anam-medical-campus-3d/) · [**English map**](https://jungminchoilab.github.io/anam-medical-campus-3d/?lang=en) · [안암병원 전경](docs/hospital-view.jpg)

[![고려대학교 의대 안암캠퍼스 3D 지도](docs/preview.jpg)](https://jungminchoilab.github.io/anam-medical-campus-3d/)

서울 성북구 고려대로 73 일대의 의과대학과 안암병원, 교통시설 14곳을 담은 비공식 안내 지도입니다. HTML 파일은 인터넷 연결 없이 열립니다. 기관 홈페이지와 자료 출처 링크는 온라인에서 이용할 수 있습니다. WebGL 2가 지원되지 않으면 2D로 열립니다.

## 이용 방법

- 첫 화면의 의과대학 본관과 문숙의학관 안내에서 유광사홀과 윤병주홀을 바로 선택할 수 있습니다. 제1의학관을 포함한 건물별 상세 안내에서 층과 시설을 확인할 수 있습니다.
- 3D에서 안암병원 A관(신관)이나 B관(본관)을 선택하면 두 건물을 정문 방향에서 볼 수 있습니다. 병원 모형은 사진 및 층별안내를 참고한 근사 표현입니다.
- 오른쪽 상단 **한 / EN** 버튼으로 언어를 전환합니다. 영어로 시작하려면 파일 주소 끝에 `?lang=en`을 붙입니다. 일부 영문명은 길 안내용 번역이나 약칭입니다.
- 검색창에서 건물과 시설을 찾거나 오른쪽 목록 버튼으로 전체 장소를 확인합니다. 하단 버튼으로 의대·연구, 병원, 교통·주차, 야외 공간을 구분해 볼 수 있습니다.
- 드래그로 이동하고 마우스 휠이나 두 손가락으로 확대합니다. 마우스 오른쪽 버튼으로 끌거나 화면에서 두 손가락을 돌려 회전합니다. 오른쪽 전체 보기 버튼으로 돌아옵니다.
- 장소를 누르고 **도보 경로**를 선택하면 안암역 1번 출구에서 해당 건물 근처까지의 경로가 표시됩니다. 출발지와 도착지를 바꿀 수 있으며 그래프를 짚으면 지도에 그 지점이 표시됩니다.
- **지형** 모드에서 추정 지면 고도와 5 m 간격 등고선을 확인할 수 있습니다. 높이 강조는 실제 거리와 예상 소요 시간에 영향을 주지 않습니다.

## 범위와 한계

건물 윤곽과 배치도를 바탕으로 높이, 외관, 연결 통로, 수목, 주변 건물, 주차장과 도로를 단순화했습니다. 시설 위치는 건물 단위로 안내합니다. 실내 호실 좌표나 실제 출입구를 측량한 자료가 아닙니다. 병원 내 진료과 위치는 [안암병원 층별안내](https://anam.kumc.or.kr/kr/service-guide/floor-guide.do)를 확인하세요.

경로는 추정한 보행망에서 평면 거리가 가장 짧은 연결을 찾습니다. 도보 시간은 분당 70 m로 환산해 분 단위로 올립니다. 계단, 경사에 따른 속도 차이, 공사, 개방 시간과 출입 제한은 반영하지 않았습니다. 실제 방문 시 현장 표지와 방문 부서의 안내를 따르세요.

## 소스 수정과 빌드

GitHub Pages는 `main` 브랜치의 `docs` 폴더를 게시합니다. 로컬에서는 `docs/index.html`을 브라우저에서 바로 열 수 있습니다. 변경사항을 게시하려면 수정한 소스와 다시 빌드한 HTML을 함께 커밋하세요.

Node.js와 npm을 설치한 환경에서 압축을 풀고 아래 명령을 실행합니다. 의존성 설치에는 인터넷 연결이 필요할 수 있습니다.

```sh
cd src
npm ci
node build.cjs
node routes.cjs
node check.cjs
node test.cjs
```

빌드 결과는 `docs/index.html`에 저장됩니다. 미리보기 이미지는 빌드 시 자동 갱신되지 않습니다. 마지막 명령은 설치된 Google Chrome을 사용해 데스크톱과 모바일 크기에서 오프라인 검색, 경로, 한영 전환, WebGL 2 지원 및 미지원 상태를 점검합니다.

| 파일 | 수정할 내용 |
| --- | --- |
| src/data.js | 장소별 한영 명칭과 설명, 층별 시설, 검색어, 보행 경유점 |
| src/language.js · src/page.html | 화면 문구, 도움말, 한영 전환 |
| src/room-guides.js | 첫 화면의 시설 안내와 연결선 |
| src/style.css · src/icons.js | 화면 스타일과 아이콘 |
| src/main.js | 선택, 검색, 이동, 길찾기와 고도 그래프 |
| src/hospital.js | 안암병원 A관·B관의 층별 외형, 유리 외벽, 옥상과 주차장 상부 |
| src/models.js · src/landscape.js | 입체 건물과 주변 환경 |
| src/world.js · src/flat.js | 3D 카메라, 좌표 투영, 2D 대체 화면 |
| src/footprints.json · src/heights.json | 가공한 지도 윤곽과 5 m 격자 표고 |
| src/extract.py · src/elevation.py | 원자료를 다시 가공할 때 사용하는 선택 도구 |

좌표 원점은 동경 127.0265도, 북위 37.587도입니다. x는 동쪽, z는 남쪽으로 증가하며 단위는 미터입니다. 지면 높이는 해발 미터로 저장합니다. 건물과 시설 데이터만 바꾸는 경우 아래 원자료를 받을 필요가 없습니다.

## 참고 자료와 이용 조건

- [고대의대 교우회 행사 안내](https://kuma.or.kr/44/?bmode=view&idx=138780120)에서 문숙의학관 1층 윤병주홀 명칭을 확인했습니다. 영문명 Yoon Byung-ju Hall은 지도용 음역입니다.
- [정림건축 메디컴플렉스 준공 사진](https://junglim.com/korea-univ-anam-hospital-medicomplex/)과 [안암병원 전경 및 층별 배치](https://anam.kumc.or.kr/kr/service-guide/floor-guide.do)를 참고해 본관과 신관을 구분했습니다. 전경 사진은 소스에 포함하지 않았습니다.
- [고려대학교 보건학협동과정 의대 건물 약도 16~18쪽](https://phealth.korea.ac.kr/phealth/community/notice.do?articleNo=342026&attachNo=246529&mode=download#page=16)과 [의과대학](https://medicine.korea.ac.kr/) 자료를 시설 배치와 층별 안내에 참고했습니다. [안암병원 층별안내](https://anam.kumc.or.kr/kr/service-guide/floor-guide.do)를 병원 A관과 B관의 구분에 참고했습니다.
- [OpenStreetMap 기여자](https://www.openstreetmap.org/copyright)의 [안암동 일대 지도](https://www.openstreetmap.org/#map=18/37.5877/127.0270)를 가공했습니다. 가공된 공간 데이터는 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 조건으로 지도 정보에서 내려받을 수 있습니다. [원본 지도 범위](https://api.openstreetmap.org/api/0.6/map.json?bbox=127.0225,37.583,127.0316,37.591)를 저장한 뒤 `python3 extract.py osm.json`으로 다시 가공할 수 있습니다. 최신 지도에서 건물 식별자가 바뀌면 매핑을 점검하세요.
- [서울 열린데이터광장 등고선·표고점 자료](https://data.seoul.go.kr/dataList/OA-22241/F/1/datasetView.do)를 보간했습니다. 재처리하려면 원본 압축 파일을 src/seoul.zip으로 두고 pyproj, NumPy, SciPy 설치 후 `python3 elevation.py`를 실행합니다.
- 화면은 기존 메디사이언스파크 지도와 같은 형식입니다. KU 방패는 지도용 그래픽입니다. Three.js 라이선스는 THREE-LICENSE.txt와 지도 정보에 있습니다.
