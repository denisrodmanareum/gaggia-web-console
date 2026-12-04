'use strict';
// ponytail: 레이아웃 초안용 프론트 단독 목업. 계정·데이터 전부 DEMO, 인증은 브라우저 안에서만 흉내낸다.
//           실제 서비스는 서버 로그인(세션)·서버 측 권한 검사·장비/판매 API로 교체해야 한다.

/* ───────── 아이콘 (24px 선형) ───────── */
const IC = {
  dash: '<rect x="3.5" y="3.5" width="7" height="8" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="5" rx="1.8"/><rect x="13.5" y="11.5" width="7" height="9" rx="1.8"/><rect x="3.5" y="14.5" width="7" height="6" rx="1.8"/>',
  machine: '<rect x="5" y="2.5" width="14" height="19" rx="2.2"/><path d="M8 6h5v8H8zM16 6.5v1.5M16 11v1M8 17.5h8"/>',
  bell: '<path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  box: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
  chart: '<path d="M4 20h16"/><rect x="5.5" y="11" width="3.2" height="6.5" rx="1"/><rect x="10.4" y="6" width="3.2" height="11.5" rx="1"/><rect x="15.3" y="13" width="3.2" height="4.5" rx="1"/>',
  task: '<rect x="5" y="4" width="14" height="17" rx="2.2"/><path d="M9 4V2.8h6V4M8.5 12.5l2.4 2.4 4.6-4.9"/>',
  cup: '<path d="M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3v2.2M11.5 3v2.2"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.6a6.5 6.5 0 0 1 3.5 5.4"/>',
  log: '<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  out: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l-4-4 4-4M6 12h10"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  alert: '<path d="M10.3 4.2 2.7 17.5A2 2 0 0 0 4.4 20.5h15.2a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4M12 17v.2"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  wrench: '<path d="M15 4a5 5 0 0 0-4.6 6.9L4 17.3V20h2.7l6.4-6.4A5 5 0 0 0 20 9l-3 1-2-2 1-3z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  power: '<path d="M12 3v8"/><path d="M6.3 6.8a8 8 0 1 0 11.4 0"/>',
  wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.8 16a4.5 4.5 0 0 1 6.4 0"/><circle cx="12" cy="19.2" r=".9"/>',
  won: '<path d="M4 6l3 12 3.2-9h3.6L17 18l3-12M3 10.5h18M3 14h18"/>',
  refill: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2.2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  camera: '<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3.5"/>',
  grid: '<rect x="3.5" y="3.5" width="17" height="17" rx="2.2"/><path d="M3.5 9.5h17M3.5 15h17M9.5 3.5v17M15 3.5v17"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
  route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  timer: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.5M9.5 2.5h5"/>',
  stop: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 8.5h7v7h-7z"/>',
  send: '<path d="M4 12 20 4l-5 16-3.5-6.5z"/><path d="m11.5 13.5 4-4"/>',
};
const ic = (n, s = 18, w = 1.8) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;

/* ───────── 유틸 ───────── */
let seed = 11;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const won = n => Math.round(n).toLocaleString('ko-KR') + '원';
const num = n => Math.round(n).toLocaleString('ko-KR');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const now = () => new Date().toTimeString().slice(0, 5);
const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
const today = new Date(PVMS.at).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' });   // 매출 기준일 = PVMS 조회일

/* ───────── DEMO 데이터 ───────── */
// 전국 지점: PVMS 사용 지점 목록(rct/getUseRctList, 2026-12-05 조회)에서 본사·테스트·통합 계정을 뺀 19곳
const BRANCHES = [['서울지점', '수도권', '0011'], ['수원지점', '수도권', '0021'], ['경인지점', '수도권', '0023'], ['강서지점', '수도권', '0061'], ['성남지점', '수도권', '0098'],
  ['강원지점', '강원', '0052'], ['대전지점', '충청', '0031'], ['천안지점', '충청', '0034'], ['충북지점', '충청', '0054'],
  ['대구지점', '영남', '0033'], ['구미지점', '영남', '0072'], ['울산지점', '영남', '0035'], ['부산지점', '영남', '0042'], ['창원지점', '영남', '0041'], ['진주지점', '영남', '0044'], ['거제지점', '영남', '0043'],
  ['광주지점', '호남', '0051'], ['전북지점', '호남', '0053'], ['전남지점', '호남', '0071']];
const REGIONS = ['수도권', '강원', '충청', '영남', '호남'];
const regionOf = b => BRANCHES.find(x => x[0] === b)?.[1];
// 지점 타일 지도: [열, 행] — 실제 위치를 5×8 격자로 단순화
const BR_POS = { 강서지점: [0, 0], 서울지점: [1, 0], 강원지점: [3, 0], 경인지점: [0, 1], 성남지점: [1, 1], 수원지점: [1, 2], 천안지점: [0, 3], 충북지점: [1, 3], 구미지점: [2, 3],
  대전지점: [1, 4], 대구지점: [2, 4], 전북지점: [0, 5], 울산지점: [3, 5], 광주지점: [0, 6], 진주지점: [1, 6], 창원지점: [2, 6], 부산지점: [3, 6], 전남지점: [0, 7], 거제지점: [2, 7] };
// 설치장소: PVMS 기간별판매현황(전국, mdType K428 가찌아 EW100 · K426 스마트멀티, 2026-11-05~12-04 판매 있는 장비). 이름은 화면용으로 다듬고 원래 등록명은 장비에 둔다.
const SITES = {
  S1: { client: "이마트트레이더스 의정부점", name: "이마트트레이더스 의정부점 1층직원식당", branch: '서울지점' },
  S2: { client: "쿠팡 경기광주5센터(NO FEE)", name: "쿠팡 경기광주5센터 4층", branch: '서울지점' },
  S3: { client: "마켓컬리 평택물류센터", name: "마켓컬리 평택물류센터 2층(매일유업)", branch: '수원지점' },
  S4: { client: "마켓컬리 평택물류센터", name: "마켓컬리 평택물류센터 6층(매일유업)", branch: '수원지점' },
  S5: { client: "인하대병원", name: "인하대병원 지하2층 휴게실", branch: '경인지점' },
  S6: { client: "인하대병원", name: "인하대병원 지하1층 고객지원실", branch: '경인지점' },
  S7: { client: "인하대병원", name: "인하대병원 지하1층 장례식장휴게실", branch: '경인지점' },
  S8: { client: "인하대병원", name: "인하대병원 1층 외래접수실", branch: '경인지점' },
  S9: { client: "인하대병원", name: "인하대병원 1층 입퇴원실", branch: '경인지점' },
  S10: { client: "인하대병원", name: "인하대병원 2층 휴게실", branch: '경인지점' },
  S11: { client: "인하대병원", name: "인하대병원 3층 휴게실", branch: '경인지점' },
  S12: { client: "인하대병원", name: "인하대병원 3층 소화기내시경센터", branch: '경인지점' },
  S13: { client: "인하대병원", name: "인하대병원 5층 수술실", branch: '경인지점' },
  S14: { client: "인하대병원", name: "인하대병원 8층", branch: '경인지점' },
  S15: { client: "인하대병원", name: "인하대병원 9층", branch: '경인지점' },
  S16: { client: "인하대병원", name: "인하대병원 10층", branch: '경인지점' },
  S17: { client: "인하대병원", name: "인하대병원 11층", branch: '경인지점' },
  S18: { client: "인하대병원", name: "인하대병원 15층", branch: '경인지점' },
  S19: { client: "마켓컬리 원창", name: "마켓컬리 원창 휴게실7층", branch: '경인지점' },
  S20: { client: "앰코테크놀로지코리아 송도점", name: "앰코테크놀로지코리아 송도점 A동 1층 C25", branch: '경인지점' },
  S21: { client: "앰코테크놀로지코리아 송도점", name: "앰코테크놀로지코리아 송도점 A동 6층 C05", branch: '경인지점' },
  S22: { client: "앰코테크놀로지코리아 송도점", name: "앰코테크놀로지코리아 송도점 A동 6층 C25", branch: '경인지점' },
  S23: { client: "앰코테크놀로지코리아 송도점", name: "앰코테크놀로지코리아 송도점 B동 3층 N25", branch: '경인지점' },
  S24: { client: "앰코테크놀로지코리아 송도점", name: "앰코테크놀로지코리아 송도점 B동 4층 N05", branch: '경인지점' },
  S25: { client: "앰코테크놀로지코리아 송도점", name: "앰코테크놀로지코리아 송도점 B동 6층 N05", branch: '경인지점' },
  S26: { client: "인덕원센트럴자이", name: "인덕원센트럴자이 2단지 독서실", branch: '경인지점' },
  S27: { client: "재능중학교", name: "재능중학교 1층 출입구(좌)", branch: '경인지점' },
  S28: { client: "재능중학교", name: "재능중학교 1층 출입구(우)", branch: '경인지점' },
  S29: { client: "쿠팡 인천22센터(NO FEE)", name: "쿠팡 인천22센터 1층", branch: '경인지점' },
  S30: { client: "쿠팡 인천22센터(NO FEE)", name: "쿠팡 인천22센터 7층", branch: '경인지점' },
  S31: { client: "서강대학교", name: "서강대학교 아루페관(AR관)9층", branch: '강서지점' },
  S32: { client: "농심 본사", name: "농심 본사 성무관 1층(매일유업)", branch: '강서지점' },
  S33: { client: "서강대학교", name: "서강대학교 다산관(D관)1층", branch: '강서지점' },
  S34: { client: "서강대학교", name: "서강대학교 하비에르관(X관)3층", branch: '강서지점' },
  S35: { client: "서강대학교", name: "서강대학교 엠마오관 3층", branch: '강서지점' },
  S36: { client: "일산 명지병원", name: "일산 명지병원 응급실", branch: '강서지점' },
  S37: { client: "홍익대학교", name: "홍익대학교 조형관 E동 1층 현관", branch: '강서지점' },
  S38: { client: "홍익대학교", name: "홍익대학교 제1공학관 K동 1층 관리실", branch: '강서지점' },
  S39: { client: "홍익대학교", name: "홍익대학교 인문사회관 A동 1층 현관", branch: '강서지점' },
  S40: { client: "주식회사 헥토", name: "헥토 큰길타워 3층 카페", branch: '성남지점' },
  S41: { client: "주식회사 헥토", name: "헥토 태광타워 11층 카페", branch: '성남지점' },
  S42: { client: "한국복합물류(군포)", name: "한국복합물류 J동 1층", branch: '성남지점' },
  S43: { client: "휘닉스파크(정액)", name: "휘닉스파크 블루캐니언", branch: '강원지점' },
  S44: { client: "휘닉스파크(정액)", name: "휘닉스파크 스키하우스1층", branch: '강원지점' },
  S45: { client: "휘닉스파크(정액)", name: "휘닉스파크 휘닉스빌2층", branch: '강원지점' },
  S46: { client: "DB하이텍(상우)", name: "DB하이텍 3층 휴게실", branch: '대전지점' },
  S47: { client: "한전원자력연료", name: "한전원자력연료 정문", branch: '대전지점' },
  S48: { client: "한전원자력연료", name: "한전원자력연료 2공장", branch: '대전지점' },
  S49: { client: "한전원자력연료", name: "한전원자력연료 3공장", branch: '대전지점' },
  S50: { client: "한전원자력연료", name: "한전원자력연료 연구동 휴게실", branch: '대전지점' },
  S51: { client: "한전원자력연료", name: "한전원자력연료 TSA 2층 휴게실", branch: '대전지점' },
  S52: { client: "삼성고등학교", name: "삼성고등학교 C동지하 1F", branch: '천안지점' },
  S53: { client: "삼성아산2캠퍼스", name: "삼성아산2캠퍼스 A3 4층(매일유업)", branch: '천안지점' },
  S54: { client: "삼성아산2캠퍼스", name: "삼성아산2캠퍼스 동편3층(매일유업)", branch: '천안지점' },
  S55: { client: "삼성아산2캠퍼스", name: "삼성아산2캠퍼스 정문(매일유업)", branch: '천안지점' },
  S56: { client: "쿠팡 천안8센터", name: "쿠팡 천안8센터 2층식당", branch: '천안지점' },
  S57: { client: "계명대 명교생활관", name: "계명대 명교생활관 북카페", branch: '대구지점' },
  S58: { client: "영남대학교", name: "영남대학교 중앙도서관", branch: '대구지점' },
  S59: { client: "호산대학교", name: "호산대학교 통합문화관3층", branch: '대구지점' },
  S60: { client: "안동대학교", name: "안동대학교 도서관", branch: '구미지점' },
  S61: { client: "안동대학교", name: "안동대학교 인문대", branch: '구미지점' },
  S62: { client: "HD아트센터", name: "HD아트센터 볼링장", branch: '울산지점' },
  S63: { client: "LSMNM", name: "LSMNM EVEM정문(휴게)", branch: '울산지점' },
  S64: { client: "울산대학교", name: "울산대학교 조선해양공학시험동", branch: '울산지점' },
  S65: { client: "대연고등학교", name: "대연고등학교 01", branch: '부산지점' },
  S66: { client: "대연고등학교", name: "대연고등학교 02", branch: '부산지점' },
  S67: { client: "동의고등학교", name: "동의고등학교 03", branch: '부산지점' },
  S68: { client: "해성고등학교", name: "해성고등학교 해성11", branch: '진주지점' },
  S69: { client: "해성고등학교", name: "해성고등학교 해성12", branch: '진주지점' },
  S70: { client: "삼성중공업 거제", name: "삼성중공업 거제 A식당", branch: '거제지점' },
  S71: { client: "삼성중공업 거제", name: "삼성중공업 거제 D식당(매일유업)", branch: '거제지점' },
  S72: { client: "삼성중공업 거제", name: "삼성중공업 거제 D식당 1호기", branch: '거제지점' },
  S73: { client: "삼성중공업 거제", name: "삼성중공업 거제 D식당 2호기", branch: '거제지점' },
  S74: { client: "삼성중공업 거제", name: "삼성중공업 거제 D식당 3호기", branch: '거제지점' },
  S75: { client: "삼성중공업 거제", name: "삼성중공업 거제 E식당로비(매일유업)", branch: '거제지점' },
  S76: { client: "삼성중공업 거제", name: "삼성중공업 거제 E식당로비", branch: '거제지점' },
  S77: { client: "삼성중공업 거제", name: "삼성중공업 거제 P솔로비", branch: '거제지점' },
  S78: { client: "삼성중공업 거제", name: "삼성중공업 거제 설계로비", branch: '거제지점' },
  S79: { client: "성가롤로병원", name: "성가롤로병원 응급실", branch: '광주지점' },
  S80: { client: "조선대학교", name: "조선대학교 사범대학", branch: '광주지점' },
};
const MODEL = {
  GAGGIA: { label: 'GAGGIA', name: 'GS MasterBrew W100', kind: '전자동 커피머신 · 레시피 25종' },
  멀티: { label: '스마트멀티', name: 'VendinGO-10C', kind: '6단 × 10열 · 리프트 이송' },
};
// 실제 W100 배치: 시럽 3번 칸은 비어 있다(앱 Repository.kt 기준).
const G_ITEMS = [
  ['원두 HOT', 'bean', 2000, 'g', '원두 1'], ['원두 ICE', 'bean', 2000, 'g', '원두 2'],
  ['우유 분말', 'powder', 1500, 'g', '분말 1'], ['초코 분말', 'cocoa', 1500, 'g', '분말 2'], ['복숭아 아이스티', 'peach', 1500, 'g', '분말 3'],
  ['바닐라 시럽', 'syrup-vanilla', 1000, 'ml', '시럽 1'], ['카라멜 시럽', 'syrup-caramel', 1000, 'ml', '시럽 2'],
  ['레몬 시럽', 'syrup-lemon', 1000, 'ml', '시럽 4'], ['자몽 시럽', 'syrup-grapefruit', 1000, 'ml', '시럽 5'], ['청포도 시럽', 'syrup-grape', 1000, 'ml', '시럽 6'],
  ['HOT 컵', 'cup-hot', 300, '개', '컵 1'], ['ICE 컵', 'cup-ice', 300, '개', '컵 2'],
];
// 스마트멀티 기본 배치(통합문화관3층 39칼럼, 2026-10-18) — 벤딩고 칼럼 자료가 아직 없는 새 장비에만 쓴다. 칼럼번호·상품코드·상품명·가격
const PLAN = [[1, '10098567', '롯데)ABC초코쿠키50g', 1300], [3, '10098567', '롯데)ABC초코쿠키50g', 1300], [5, '02000406', '크라운)초코하임47g', 1400], [7, '02000406', '크라운)초코하임47g', 1400], [11, '02000016', '농심)프링글스오리지널53g', 2000], [12, '02000016', '농심)프링글스오리지널53g', 2000], [13, '02000015', '농심)프링글스어니언53g', 2000], [14, '02000015', '농심)프링글스어니언53g', 2000], [15, '10097994', '오리온)다이제씬84g', 1200], [17, '02000363', '오리온)초코송이50g', 1200], [21, '10097687', '오리온)다이제미니초코78g_2P', 1300], [23, '10097687', '오리온)다이제미니초코78g_2P', 1300], [25, '02000368', '크라운)쿠크다스화이트77g', 1500], [27, '02000368', '크라운)쿠크다스화이트77g', 1500], [28, '02000802', '농심)신라면소컵65g', 1200], [31, '02000802', '농심)신라면소컵65g', 1200], [32, '02000802', '농심)신라면소컵65g', 1200], [33, '02000801', '농심)새우탕소컵67g', 1200], [34, '02000801', '농심)새우탕소컵67g', 1200], [35, '02000801', '농심)새우탕소컵67g', 1200], [36, '10101293', '이노엔)티로그납작복숭아스파클링제로355ml', 1500], [41, '10102956', '하이트)블랙보리누룽지500ml_페트', 2200], [42, '10102956', '하이트)블랙보리누룽지500ml_페트', 2200], [43, '10100520', '롯데)이프로복숭아제로500ml_페트', 1700], [44, '10100520', '롯데)이프로복숭아제로500ml_페트', 1700], [45, '10101292', '롯데)립톤제로아이스티복숭아500ml_페트', 1700], [46, '10101292', '롯데)립톤제로아이스티복숭아500ml_페트', 1700], [47, '01000166', '동아)포카리스웨트500ml_페트', 2400], [48, '01000166', '동아)포카리스웨트500ml_페트', 2400], [51, '10100664', '파미유)월넛쿠키40g', 1300], [52, '10100664', '파미유)월넛쿠키40g', 1300], [53, '10101095', '파미유)초코쿠키40g', 1300], [54, '10101095', '파미유)초코쿠키40g', 1300], [55, '10098406', '매일)허쉬초코드링크235ml_팩', 1500], [56, '10098406', '매일)허쉬초코드링크235ml_팩', 1500], [57, '10102628', '아름)약과도넛60g', 1300], [58, '10102628', '아름)약과도넛60g', 1300], [59, '10097962', '동아)박카스맛젤리50g', 1500], [60, '10097962', '동아)박카스맛젤리50g', 1500]];
// 상품 사진: 스마트멀티 앱(new-multi) BundledProductImages와 같은 상품코드 매칭 20종
const PIMG = new Set(PLAN.map(p => p[1]));
const pimg = code => (PIMG.has(code) ? `assets/p/${code}.webp` : null);
const short = n => n.replace(/^[^)]*\)/, '').replace(/\d+(g|ml).*$/, '');

// 실제 칼럼 구성: data/columns.js(벤딩고 칼럼 정보 조회) — 장비별 [칼럼, 상품, 판매가, 최대 적재량]
const VGO_HM = `${+VGO.at.slice(5, 7)}/${+VGO.at.slice(8, 10)} ${VGO.at.slice(11, 16)}`;
const colsOf = pvms => VGO.cols[pvms]?.map(([col, p, price, cap]) => [col, ...VGO.prods[p], price, cap]) ?? PLAN;
const planSlots = list => list.map(([col, code, prod, price, cap], i) => {
  const row = Math.ceil(col / 10), next = list[i + 1]?.[0];
  const end = next && Math.ceil(next / 10) === row ? next : row * 10 + 1;
  return { col, code, prod, price, short: short(prod) || prod, span: Math.min(2, end - col), capSet: cap > 0, cap: cap > 0 ? cap : /ml/.test(prod) ? 8 : /컵/.test(prod) ? 6 : 10 };
});

// [장비, 모델, 설치장소, 상태(DEMO), PVMS 설치위치 코드, PVMS 등록명]
const ROWS = [
  ["SM-001", '멀티', 'S1', 'ok', '001104790002', "스마트멀티)1층직원식당"],
  ["SM-002", '멀티', 'S2', 'ok', '001104270003', "스마트멀티)4층"],
  ["SM-003", '멀티', 'S3', 'ok', '002103080021', "2층(매일유업)"],
  ["SM-004", '멀티', 'S4', 'ok', '002103080020', "6층(매일유업)"],
  ["W100-001", 'GAGGIA', 'S5', 'ok', '002304800028', "01 지하2층 휴게실_ew100"],
  ["W100-002", 'GAGGIA', 'S6', 'ok', '002304800029', "02 지하1층 고객지원실_ew100"],
  ["W100-003", 'GAGGIA', 'S7', 'ok', '002304800030', "03 지하1층 장례식장휴게실_ew100"],
  ["W100-004", 'GAGGIA', 'S8', 'ok', '002304800031', "04 1층 외래접수실_ew100"],
  ["W100-005", 'GAGGIA', 'S9', 'ok', '002304800032', "05 1층 입퇴원실_ew100"],
  ["W100-006", 'GAGGIA', 'S10', 'err', '002304800033', "06 2층 휴게실_ew100"],
  ["W100-007", 'GAGGIA', 'S11', 'ok', '002304800034', "07 3층 휴게실_ew100"],
  ["W100-008", 'GAGGIA', 'S12', 'ok', '002304800035', "08 3층 소화기내시경센터_ew100"],
  ["W100-009", 'GAGGIA', 'S13', 'ok', '002304800036', "09 5층 수술실_ew100"],
  ["W100-010", 'GAGGIA', 'S14', 'ok', '002304800037', "10 8층_ew100"],
  ["W100-011", 'GAGGIA', 'S15', 'ok', '002304800038', "11 9층_ew100"],
  ["W100-012", 'GAGGIA', 'S16', 'ok', '002304800039', "12 10층_ew100"],
  ["W100-013", 'GAGGIA', 'S17', 'ok', '002304800040', "13 11층_ew100"],
  ["W100-014", 'GAGGIA', 'S18', 'ok', '002304800041', "14 15층_ew100"],
  ["SM-005", '멀티', 'S19', 'ok', '002304990002', "01. 휴게실7층_스마트멀티"],
  ["SM-006", '멀티', 'S20', 'warn', '002354430003', "01.A동 1층 C25_스마트멀티"],
  ["SM-007", '멀티', 'S21', 'ok', '002354430001', "02.A동 6층 C05_스마트멀티"],
  ["SM-008", '멀티', 'S22', 'ok', '002354430002', "03.A동 6층 C25_스마트멀티"],
  ["SM-009", '멀티', 'S23', 'ok', '002354430004', "04.B동 3층 N25_스마트멀티"],
  ["SM-010", '멀티', 'S24', 'ok', '002354430005', "05.B동 4층 N05_스마트멀티"],
  ["SM-011", '멀티', 'S25', 'ok', '002354430006', "06.B동 6층 N05_스마트멀티"],
  ["SM-012", '멀티', 'S26', 'ok', '002354240003', "2단지 독서실_스마트멀티"],
  ["SM-013", '멀티', 'S27', 'ok', '002354420001', "01. 1층 출입구(좌)_스마트멀티"],
  ["SM-014", '멀티', 'S28', 'warn', '002354420002', "02. 1층 출입구(우)_스마트멀티"],
  ["SM-015", '멀티', 'S29', 'ok', '002304680004', "01 1층_스마트멀티"],
  ["SM-016", '멀티', 'S30', 'ok', '002304680005', "02 7층_스마트멀티"],
  ["W100-015", 'GAGGIA', 'S31', 'ok', '006104830070', "42 아루페관(AR관)9층(GAGGIA)"],
  ["SM-017", '멀티', 'S32', 'ok', '006100742042', "10 성무관 1층(매일유업)"],
  ["SM-018", '멀티', 'S33', 'ok', '006104830065', "17 다산관(D관)1층(스마트)"],
  ["SM-019", '멀티', 'S34', 'ok', '006104830062', "63 하비에르관(X관)3층(스마트)"],
  ["SM-020", '멀티', 'S35', 'ok', '006104830072', "65 엠마오관 3층(스마트)"],
  ["SM-021", '멀티', 'S36', 'ok', '006102660007', "03 응급실(스마트 멀티)"],
  ["SM-022", '멀티', 'S37', 'ok', '006104820064', "62 조형관 E동 1층 현관(스마트)"],
  ["SM-023", '멀티', 'S38', 'ok', '006104820065', "63 제1공학관 K동 1층 관리실(스마트)"],
  ["SM-024", '멀티', 'S39', 'ok', '006104820066', "64 인문사회관 A동 1층 현관(스마트)"],
  ["SM-025", '멀티', 'S40', 'ok', '009801560001', "멀티) 큰길타워 3층 카페"],
  ["SM-026", '멀티', 'S41', 'ok', '009801560002', "멀티) 태광타워 11층 카페"],
  ["SM-027", '멀티', 'S42', 'ok', '009801550001', "멀티) 한국복합물류(군포)_J동_1층"],
  ["SM-028", '멀티', 'S43', 'ok', '005201292517', "블루캐니언_신멀티"],
  ["SM-029", '멀티', 'S44', 'ok', '005201292516', "스키하우스1층_신멀티_구)상상놀이터261117"],
  ["SM-030", '멀티', 'S45', 'ok', '005203420009', "휘닉스빌2층_신멀티_구)태기산cc261117"],
  ["SM-031", '멀티', 'S46', 'ok', '003190990009', "●3층 휴게실(스마트멀티)"],
  ["SM-032", '멀티', 'S47', 'ok', '003190980001', "(1) 정문(스마트멀티)"],
  ["SM-033", '멀티', 'S48', 'ok', '003190980003', "(3) 2공장(스마트멀티)"],
  ["SM-034", '멀티', 'S49', 'ok', '003190980004', "(4) 3공장(스마트멀티)"],
  ["SM-035", '멀티', 'S50', 'ok', '003190980005', "(5) 연구동 휴게실(스마트멀티)"],
  ["SM-036", '멀티', 'S51', 'ok', '003190980006', "(6) TSA 2층 휴게실(스마트멀티)"],
  ["SM-037", '멀티', 'S52', 'warn', '003400332035', "C동지하 1F(스마트멀티)"],
  ["SM-038", '멀티', 'S53', 'ok', '003400362417', "A3 4층(매일유업)"],
  ["SM-039", '멀티', 'S54', 'ok', '003400362416', "동편3층(매일유업)"],
  ["SM-040", '멀티', 'S55', 'ok', '003400362415', "정문(매일유업)"],
  ["SM-041", '멀티', 'S56', 'ok', '003402430002', "2층식당 스마트멀티"],
  ["W100-016", 'GAGGIA', 'S57', 'warn', '003303590009', "북카페:가찌아"],
  ["W100-017", 'GAGGIA', 'S58', 'ok', '003302120170', "중앙도서관:가찌아"],
  ["SM-042", '멀티', 'S59', 'warn', '003303900002', "통합문화관3층:스마트멀티"],
  ["W100-018", 'GAGGIA', 'S60', 'ok', '007203540043', "도서관:가찌아(당사가맹)"],
  ["W100-019", 'GAGGIA', 'S61', 'ok', '007203540042', "인문대:가찌아(당사가맹)"],
  ["SM-043", '멀티', 'S62', 'ok', '003502850001', "볼링장_S멀티"],
  ["SM-044", '멀티', 'S63', 'ok', '003502640012', "EVEM정문(휴_SM"],
  ["SM-045", '멀티', 'S64', 'off', '003500462102', "조선해양공학시험동_SM"],
  ["SM-046", '멀티', 'S65', 'ok', '004203580001', "01"],
  ["SM-047", '멀티', 'S66', 'ok', '004203580002', "02"],
  ["SM-048", '멀티', 'S67', 'ok', '004203450003', "03"],
  ["SM-049", '멀티', 'S68', 'ok', '004402270015', "해성11(신멀티)"],
  ["SM-050", '멀티', 'S69', 'ok', '004402270016', "해성12(신멀티)"],
  ["SM-051", '멀티', 'S70', 'ok', '004300133121', "A식당(신멀티)"],
  ["SM-052", '멀티', 'S71', 'ok', '004300133113', "D식당(매일유업)"],
  ["SM-053", '멀티', 'S72', 'ok', '004300133110', "D식당(신멀티1)"],
  ["SM-054", '멀티', 'S73', 'err', '004300133111', "D식당(신멀티2)"],
  ["SM-055", '멀티', 'S74', 'ok', '004300133112', "D식당(신멀티3)"],
  ["SM-056", '멀티', 'S75', 'ok', '004300133118', "E식당로비(매일유업)"],
  ["SM-057", '멀티', 'S76', 'ok', '004300133117', "E식당로비(신멀티)"],
  ["SM-058", '멀티', 'S77', 'ok', '004300133115', "P솔로비(신멀티)"],
  ["SM-059", '멀티', 'S78', 'ok', '004300133126', "설계로비(신멀티)"],
  ["W100-020", 'GAGGIA', 'S79', 'ok', '005103112057', "응급실(가찌아)"],
  ["W100-021", 'GAGGIA', 'S80', 'off', '005100692241', "사범대학(가찌아)(당사가맹)"],
];
function mkMachine([id, model, site, status, pvms, pvmsName], i) {
  const g = model === 'GAGGIA';
  let stock;
  if (g) {
    stock = G_ITEMS.map(([name, img, cap, unit, slot]) => ({ name, img, cap, unit, slot, pct: Math.round(30 + rnd() * 68) }));
    if (status === 'warn') stock[1].pct = 9;
    if (i % 3 === 0) stock[(i + 3) % stock.length].pct = 24;
  } else {
    stock = planSlots(colsOf(pvms)).map(s => ({ ...s, name: `${s.col}번 ${s.short}`, qty: Math.round(s.cap * (0.3 + rnd() * 0.7)), exp: Math.round(6 + rnd() * 80) }));
    if (status === 'warn') { [5, 6, 18].forEach(k => (stock[k].qty = 0)); stock[24].qty = 1; stock[31 % stock.length].exp = 2; }
    if (i % 3 === 0) stock[(i * 7) % stock.length].qty = 1;
    stock[(i * 5 + 3) % stock.length].exp = 1 + (i % 3);
    stock.forEach(s => (s.pct = Math.round((s.qty / s.cap) * 100)));
  }
  return {
    id, model, site, status, pvms, pvmsName, stock,
    seen: status === 'off' ? '2시간 전' : `${1 + Math.floor(rnd() * 4)}분 전`,
    cleaned: g ? (i % 4 === 1 ? '어제 22:10' : '오늘 07:40') : null,
    synced: g ? null : (VGO.cols[pvms] ? VGO_HM : '자료 없음'),   // 벤딩고 칼럼 정보 마지막 조회
    layoutCheck: pvms === '003303900002' ? '칼럼 24·26 상품 변경' : null,      // 전산 칼럼 변경 → 칸 배치 확인 필요
    installed: `20${24 + (i % 3 ? 1 : 0)}.${String(1 + ((i * 5) % 12)).padStart(2, '0')}.${String(1 + ((i * 11) % 28)).padStart(2, '0')}`,   // DEMO
    fw: g ? 'EW100 앱 1.9.3' : 'VendinGO 3.2.1',
  };
}
const MACHINES = ROWS.map(mkMachine);
const M = id => MACHINES.find(m => m.id === id);
const low = m => m.stock.reduce((a, b) => (b.pct < a.pct ? b : a));
const outs = m => m.stock.filter(s => s.qty === 0);
const exps = m => (m.model === '멀티' ? m.stock.filter(s => s.exp <= 3) : []);
const needs = m => m.stock.filter(s => s.pct < 30);
const fill = m => Math.round((sum(m.stock, s => s.qty) / sum(m.stock, s => s.cap)) * 100);   // 스마트멀티 전체 채움률
const site = m => SITES[m.site];
const isG = m => m.model === 'GAGGIA';

const LEVEL = { critical: '긴급', serious: '주의', warning: '경고' };
const STATUS_RANK = { err: 0, off: 1, warn: 2, ok: 3, new: 4 };
// 알람(DEMO): 장비 상태에서 만든다
const ALARM_OF = {
  err: m => isG(m) ? ['critical', 'alert', '추출부 장애', '브루어 동작 오류 · 판매 중지 상태'] : ['critical', 'alert', '리프트 이송 오류', '투출 실패 3회 연속 · 판매 중지'],
  off: m => ['serious', 'wifi', '통신 끊김', `마지막 수신 ${m.seen}`],
  warn: m => isG(m) ? ['warning', 'box', '재료 부족', '원두 ICE 9% · 보충 필요'] : ['warning', 'grid', '칼럼 품절', `${outs(m).length}칸 품절 · 유통기한 임박 ${exps(m).length}칸`],
};
const ALARMS = [...MACHINES].filter(m => m.status !== 'ok').sort((a, b) => STATUS_RANK[a.status] - STATUS_RANK[b.status])
  .map((m, k) => { const [lv, icon, title, msg] = ALARM_OF[m.status](m), mm = 9 * 60 + 12 - k * 17; return { t: `${String(Math.floor(mm / 60)).padStart(2, '0')}:${String(mm % 60).padStart(2, '0')}`, id: m.id, lv, icon, title, msg, ack: false }; });
MACHINES.filter(m => m.layoutCheck).forEach(m => ALARMS.push({ t: '07:52', id: m.id, lv: 'warning', icon: 'grid', title: '칼럼 변경 감지', msg: '벤딩고에서 칼럼 24·26 상품 변경 · 진열도 반영됨, 칸 배치 확인 필요', ack: false }));
MACHINES.filter(m => isG(m) && m.cleaned?.startsWith('어제')).slice(0, 2).forEach(m => ALARMS.push({ t: '어제', id: m.id, lv: 'warning', icon: 'refill', title: '세척 미실시', msg: '일일 자동세척 기록 없음', ack: true }));

const USERS = [
  { id: 'admin', pw: 'admin', name: '본사 관리자', role: 'admin', branch: '전체' },
  { id: 'mgr1', pw: '1234', name: '김현장', role: 'manager', branch: '대구지점', sites: ["S57", "S58", "S59"] },
  { id: 'mgr2', pw: '1234', name: '이현장', role: 'manager', branch: '경인지점', sites: ["S5", "S6", "S7", "S8", "S9", "S10", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S18", "S19", "S20", "S21", "S22", "S23", "S24", "S25", "S26", "S27", "S28", "S29", "S30"] },
  { id: 'mgr3', pw: '1234', name: '박현장', role: 'manager', branch: '서울지점', sites: ["S1", "S2"] },
  { id: 'mgr4', pw: '1234', name: '최현장', role: 'manager', branch: '수원지점', sites: ["S3", "S4"] },
  { id: 'mgr5', pw: '1234', name: '정현장', role: 'manager', branch: '강서지점', sites: ["S31", "S32", "S33", "S34", "S35", "S36", "S37", "S38", "S39"] },
  { id: 'mgr6', pw: '1234', name: '강현장', role: 'manager', branch: '성남지점', sites: ["S40", "S41", "S42"] },
  { id: 'mgr7', pw: '1234', name: '조현장', role: 'manager', branch: '강원지점', sites: ["S43", "S44", "S45"] },
  { id: 'mgr8', pw: '1234', name: '윤현장', role: 'manager', branch: '대전지점', sites: ["S46", "S47", "S48", "S49", "S50", "S51"] },
  { id: 'mgr9', pw: '1234', name: '장현장', role: 'manager', branch: '천안지점', sites: ["S52", "S53", "S54", "S55", "S56"] },
  { id: 'mgr10', pw: '1234', name: '임현장', role: 'manager', branch: '구미지점', sites: ["S60", "S61"] },
  { id: 'mgr11', pw: '1234', name: '한현장', role: 'manager', branch: '울산지점', sites: ["S62", "S63", "S64"] },
  { id: 'mgr12', pw: '1234', name: '오현장', role: 'manager', branch: '부산지점', sites: ["S65", "S66", "S67"] },
  { id: 'mgr13', pw: '1234', name: '서현장', role: 'manager', branch: '진주지점', sites: ["S68", "S69"] },
  { id: 'mgr14', pw: '1234', name: '신현장', role: 'manager', branch: '거제지점', sites: ["S70", "S71", "S72", "S73", "S74", "S75", "S76", "S77", "S78"] },
  { id: 'mgr15', pw: '1234', name: '권현장', role: 'manager', branch: '광주지점', sites: ["S79", "S80"] }
];
const managerOf = s => USERS.find(u => u.sites?.includes(s));

// ── 매출: PVMS 기간별판매현황 실데이터(data/pvms.js). PVMS에는 시간대별 판매가 없어 날짜 단위로만 본다
const SNAP_HM = PVMS.at.slice(11, 16);
const SD = PVMS.days.map(s => new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6))), LAST = SD.length - 1;
const dayLabel = d => `${d.getMonth() + 1}/${d.getDate()}`;
const isoDay = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const dayIdx = iso => Math.max(0, Math.min(LAST, Math.round((new Date(iso + 'T00:00') - SD[0]) / 864e5)));
const SERIES = [{ name: 'GAGGIA', color: 'var(--series-1)', g: true }, { name: '스마트멀티', color: 'var(--series-2)', g: false }];
// 장비마다 날짜별 [판매 건수, 매출]. 오늘(마지막 날)은 조회 시각까지
function attachSales(m) {
  m.rows = PVMS.sales[m.pvms] || []; m.daily = SD.map(() => [0, 0]);
  m.rows.forEach(r => { for (let k = 1; k < r.length; k += 3) { m.daily[r[k]][0] += r[k + 1]; m.daily[r[k]][1] += r[k + 2]; } });
  [m.sold, m.sales] = m.daily[LAST];
}
MACHINES.forEach(attachSales);
const periodSum = (m, a, b, i = 1) => sum(m.daily.slice(a, b + 1), d => d[i]);
const series = (ms, a, b) => SERIES.map(s => ({ ...s, values: SD.slice(a, b + 1).map((_, k) => sum(ms.filter(m => isG(m) === s.g), m => m.daily[a + k][1])) })).filter(s => s.values.some(Boolean));
const DAYS = SD.slice(-7).map(dayLabel);
const sales7 = ms => series(ms, LAST - 6, LAST);
const RECIPES = ['에스프레소', '아메리카노', '카라멜 아메리카노', '바닐라 아메리카노', '카페라떼', '카라멜 카페라떼', '바닐라 카페라떼', '카푸치노', '카페모카', '초코라떼', '복숭아티',
  '아메리카노(ICE)', '카라멜 아메리카노(ICE)', '바닐라 아메리카노(ICE)', '카페라떼(ICE)', '카라멜 카페라떼(ICE)', '바닐라 카페라떼(ICE)', '카페모카(ICE)', '복숭아 아메리카노(ICE)',
  '초코라떼(ICE)', '복숭아 아이스티(ICE)', '레몬에이드(ICE)', '청포도에이드(ICE)', '자몽에이드(ICE)', '레자몽에이드(ICE)'];
// 메뉴 사진: 기존 앱 RecipeArtwork.kt와 같은 메뉴판 칸을 잘라 씀(r-*), 단독 사진은 m-*
const RIMG = {
  '에스프레소': 'r-espresso-hot', '아메리카노': 'r-americano-hot', '카라멜 아메리카노': 'm-caramel_americano_hot', '바닐라 아메리카노': 'm-vanilla_americano_hot',
  '카페라떼': 'r-latte-hot', '카라멜 카페라떼': 'r-caramel-hot', '바닐라 카페라떼': 'r-vanilla-hot', '카푸치노': 'r-cappuccino-hot', '카페모카': 'r-mocha-hot',
  '초코라떼': 'r-chocolate-hot', '복숭아티': 'm-hot_peach_tea', '아메리카노(ICE)': 'r-americano-ice', '카라멜 아메리카노(ICE)': 'm-caramel_americano_ice',
  '바닐라 아메리카노(ICE)': 'm-vanilla_americano_ice', '카페라떼(ICE)': 'r-latte-ice', '카라멜 카페라떼(ICE)': 'r-caramel-ice', '바닐라 카페라떼(ICE)': 'r-vanilla-ice',
  '카페모카(ICE)': 'r-mocha-ice', '복숭아 아메리카노(ICE)': 'm-peach_shot', '초코라떼(ICE)': 'r-chocolate-ice', '복숭아 아이스티(ICE)': 'r-peachtea-ice',
  '레몬에이드(ICE)': 'r-lemonade-ice', '청포도에이드(ICE)': 'r-grapeade-ice', '자몽에이드(ICE)': 'r-grapefruitade-ice', '레자몽에이드(ICE)': 'm-lemon_grapefruit',
};

const TASKS = [];
MACHINES.forEach(m => {
  const n = needs(m);
  if (n.length) TASKS.push({ id: m.id, type: '보충', detail: n.slice(0, 3).map(s => `${s.name} ${isG(m) ? s.pct + '%' : s.qty + '/' + s.cap}`).join(', ') + (n.length > 3 ? ` 외 ${n.length - 3}` : ''), state: '대기' });
  if (exps(m).length) TASKS.push({ id: m.id, type: '유통기한', detail: exps(m).map(s => `${s.name} D-${s.exp}`).join(', '), state: '대기' });
  if (isG(m) && m.status !== 'off') TASKS.push({ id: m.id, type: '세척', detail: '일일 자동세척 확인', state: m.cleaned.startsWith('오늘') ? '완료' : '대기' });
});
ALARMS.filter(a => a.lv !== 'warning').forEach(a => TASKS.push({ id: a.id, type: '장애', detail: `${a.title} · ${a.msg}`, state: a.lv === 'critical' ? '진행' : '대기' }));
TASKS.forEach((t, i) => { t.no = i + 1; t.who = managerOf(M(t.id).site)?.name ?? '미배정'; });
const TTYPE = { 보충: ['warning', 'box'], 유통기한: ['serious', 'clock'], 세척: ['plain', 'refill'], 장애: ['critical', 'alert'] };
const CHANNELS = ['웹', '앱 푸시', '카카오 알림톡', '문자', '이메일'], TO = ['담당 매니저', '지점장', '본사 관리자'];
const RULES = [['재료 잔량 15% 미만', 'GAGGIA', 'critical'], ['재료 잔량 30% 미만', 'GAGGIA', 'warning'], ['일일 자동세척 미실시', 'GAGGIA', 'warning'], ['추출부·브루어 오류', 'GAGGIA', 'critical'],
  ['칼럼 품절', '스마트멀티', 'warning'], ['유통기한 D-3 이내', '스마트멀티', 'serious'], ['리프트 이송·투출 오류', '스마트멀티', 'critical'], ['결제 단말 응답 없음', '스마트멀티', 'serious'], ['통신 끊김 30분 이상', '공통', 'serious']]
  .map(([name, target, lv]) => ({ name, target, lv, on: true, ch: lv === 'critical' ? ['웹', '앱 푸시', '카카오 알림톡'] : ['웹', '앱 푸시'], to: lv === 'critical' ? ['담당 매니저', '지점장'] : ['담당 매니저'] }));
const EXTRA_PRODUCTS = [];   // 등록했지만 아직 칼럼에 배치하지 않은 상품
// 스마트멀티 전 장비 칼럼에서 상품별로 모은 목록 (배치 장비가 많은 순) + 미배치 등록 상품
function catalog() {
  const by = new Map();
  MACHINES.filter(m => !isG(m)).forEach(m => m.stock.forEach(s => {
    const p = by.get(s.code) ?? by.set(s.code, { code: s.code, prod: s.prod, lo: s.price, hi: s.price, cols: 0, cap: 0, set: new Set() }).get(s.code);
    p.lo = Math.min(p.lo, s.price); p.hi = Math.max(p.hi, s.price); p.cols++; p.set.add(m.id); if (s.capSet) p.cap = Math.max(p.cap, s.cap);
  }));
  return [...[...by.values()].map(p => ({ ...p, ms: p.set.size })).sort((a, b) => b.ms - a.ms || b.cols - a.cols || a.prod.localeCompare(b.prod)),
    ...EXTRA_PRODUCTS.map(p => ({ ...p, lo: p.price, hi: p.price, cols: 0, cap: 0, ms: 0 }))];
}
const slotsOf = code => MACHINES.filter(m => !isG(m)).flatMap(m => m.stock.filter(s => code === '전체' || s.code === code).map(s => ({ m: m.id, s })));

const AUDIT = [
  ['09:20', 'admin', 'W100-002', '원격 장애 초기화 요청 → 차단(공식 연동 전)', 'shield'],
  ['08:58', 'mgr1', '—', '로그인', 'user'],
  ['08:31', 'mgr1', 'W100-001', '보충 기록: 원두 HOT 가득 채움', 'refill'],
  ['08:02', 'admin', 'W100-001', '레시피 v7 배포 예약', 'send'],
  ['어제 18:10', 'mgr2', 'SM-001', '47번 포카리스웨트 가격 변경 요청 2,300→2,400원', 'won'],
];
const log = (who, id, what, icon = 'log') => AUDIT.unshift([now(), who, id, what, icon]);

/* ───────── 공통 조각 ───────── */
const STATUS = { ok: '정상', warn: '경고', err: '장애', off: '통신 끊김', new: '연결 대기' };
const pill = s => `<span class="pill ${s}">${STATUS[s]}</span>`;
const lv = l => `<span class="lv ${l}">${LEVEL[l]}</span>`;
const modelPill = m => (isG(m) ? '<span class="pill plain brand">GAGGIA</span>' : '<span class="pill plain orange">스마트멀티</span>');
const tone = p => (p < 15 ? 'critical' : p < 30 ? 'warning' : 'good');
const toneTxt = p => (p < 15 ? '긴급' : p < 30 ? '부족' : '충분');
const meter = (p, label = `${p}%`) => `<span class="meter"><span class="bar"><i class="${tone(p)}-f" style="width:${Math.max(p, 2)}%"></i></span><b class="num" style="font-size:12px">${label}</b></span>`;
const thumb = m => (isG(m) ? '<div class="thumb" style="background-image:url(assets/img/gaggia-machine.webp)"></div>' : '<div class="thumb multi"><img src="assets/img/multi-machine.webp" alt=""></div>');
const card = (title, body, right = '', cls = '') => `<section class="card ${cls}"><div class="ch"><h2>${title}</h2><div class="r">${right}</div></div><div class="cb">${body}</div></section>`;
const flush = (title, body, right = '') => `<section class="card"><div class="ch"><h2>${title}</h2><div class="r">${right}</div></div><div class="cb flush">${body}</div></section>`;
const legend = s => `<div class="legend">${s.map(x => `<span><i style="background:${x.color}"></i>${x.name}</span>`).join('')}</div>`;
const lowLabel = (m, s) => (isG(m) ? `${s.pct}%` : `${s.qty}/${s.cap}`);

function spark(vals, color = '#257de0') {
  const W = 96, H = 38, mx = Math.max(...vals), mn = Math.min(...vals);
  const pts = vals.map((v, i) => [(i / (vals.length - 1)) * W, H - 4 - ((v - mn) / (mx - mn || 1)) * (H - 10)]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
  const gid = 'g' + Math.round(rnd() * 1e6);
  return `<svg class="spark" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".22"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
    <path d="${d}L${W},${H}L0,${H}Z" fill="url(#${gid})"/><path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${pts.at(-1)[0] - 1}" cy="${pts.at(-1)[1]}" r="3" fill="${color}" stroke="#fff" stroke-width="1.5"/></svg>`;
}

const man = v => (v >= 1e4 ? `${+(v / 1e4).toFixed(v >= 1e6 ? 0 : 1)}만` : num(v));
const emptyBox = (msg, sub = '') => `<div class="empty-sm">${ic('chart', 22)}<b>${msg}</b>${sub ? `<span>${sub}</span>` : ''}</div>`;
function stackChart(labels, series, H = 240, thin = true) {
  const W = 680, L = 48, B = 26, T = 22, n = labels.length;
  const tot = labels.map((_, i) => sum(series, s => s.values[i])), peak = Math.max(0, ...tot);
  if (!series.length || !peak) return emptyBox('표시할 매출이 없습니다', '선택한 지점·모델에 해당 기간 판매 기록이 없습니다');
  const raw = peak / 5, p10 = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].map(x => x * p10).find(st => st >= raw), max = Math.ceil(peak / step) * step;
  const every = thin ? Math.ceil(n / 8) : 1;
  const y = v => H - B - (v / max) * (H - B - T);
  const bw = (W - L) / n, w = Math.min(40, bw * 0.46);
  let g = '';
  for (let v = 0; v <= max; v += step) { g += `<line class="gl" x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}"/><text class="ax" x="${L - 10}" y="${y(v) + 4}" text-anchor="end">${v ? man(v) : '0'}</text>`; }
  labels.forEach((lb, i) => {
    const x = L + bw * i + (bw - w) / 2; let base = 0;
    series.forEach((s, si) => {
      const y1 = y(base + s.values[i]), h = Math.max(0, y(base) - y1 - (si ? 2 : 0)), r = Math.min(5, h);
      g += si === series.length - 1
        ? `<path fill="${s.color}" d="M${x},${y1 + h}V${y1 + r}Q${x},${y1} ${x + r},${y1}H${x + w - r}Q${x + w},${y1} ${x + w},${y1 + r}V${y1 + h}Z"/>`
        : `<rect fill="${s.color}" x="${x}" y="${y1}" width="${w}" height="${h}"/>`;
      base += s.values[i];
    });
    if (i === n - 1) g += `<text class="lb" x="${x + w / 2}" y="${y(tot[i]) - 8}" text-anchor="middle">${man(tot[i])}</text>`;
    if ((n - 1 - i) % every === 0) g += `<text class="ax" x="${x + w / 2}" y="${H - 6}" text-anchor="middle">${lb}</text>`;
    g += `<rect fill="transparent" x="${L + bw * i}" y="${T}" width="${bw}" height="${H - B - T}" data-tip="${lb}\n${series.map(s => `${s.name}  ${won(s.values[i])}`).join('\n')}\n합계  ${won(tot[i])}"/>`;
  });
  const table = `<details class="tv"><summary>표로 보기</summary><table><tr><th>날짜</th>${series.map(s => `<th class="r">${s.name}</th>`).join('')}<th class="r">합계</th></tr>${labels.map((lb, i) => `<tr><td>${lb}</td>${series.map(s => `<td class="r">${won(s.values[i])}</td>`).join('')}<td class="r">${won(tot[i])}</td></tr>`).join('')}</table></details>`;
  return legend(series) + `<svg class="chart" viewBox="0 0 ${W} ${H}" style="margin-top:8px">${g}</svg>` + table;
}

const STEPS = ['#eef4fc', '#cce3fd', '#9dc8f7', '#6aabf1', '#338ced', '#2370cd', '#1757ac', '#0e3d7e'];
function heatmap(ms, a, b) {   // 지점(한 지점만 보면 장비) × 날짜 매출 — PVMS 실데이터
  const one = new Set(ms.map(m => site(m).branch)).size === 1;
  const rows = one ? ms.map(m => [m.id, [m]]) : BRANCHES.map(([br]) => [br.replace('지점', ''), ms.filter(m => site(m).branch === br)]).filter(r => r[1].length);
  const cols = SD.slice(a, b + 1), V = rows.map(([, list]) => cols.map((_, k) => sum(list, m => m.daily[a + k][1]))), max = Math.max(0, ...V.flat());
  if (!max) return emptyBox('판매 기록이 없습니다');
  const every = Math.ceil(cols.length / 10);
  return `<div class="heat" style="grid-template-columns:72px repeat(${cols.length},minmax(0,1fr))"><span></span>${cols.map((d, k) => `<span class="h">${(cols.length - 1 - k) % every ? '' : d.getDate()}</span>`).join('')}
    ${rows.map(([n], ri) => `<span>${esc(n)}</span>${V[ri].map((v, k) => `<div style="background:${v > 0 ? STEPS[Math.min(7, Math.floor((v / max) * 8))] : '#f4f6f9'}" data-tip="${esc(n)} · ${dayLabel(cols[k])}\n매출 ${won(v)}"></div>`).join('')}`).join('')}</div>
    <div class="scale">적음 ${STEPS.map(c => `<i style="background:${c}"></i>`).join('')} 많음 <span style="margin-left:auto">${one ? '장비' : '지점'} × 날짜 · 매출</span></div>`;
}

// 인기 메뉴: 전국 순위를 선택 범위·기간의 판매량 비율로 맞춘다
// PVMS 메뉴명 → 레시피 이름(메뉴 사진 연결)
const RALIAS = { '아샷추복숭아(ICE)': '복숭아 아메리카노(ICE)', 복숭아차: '복숭아티' };
const recipeOf = n => { const k = n.replace(/^[^)]*\)/, '').replace(/\s|카페/g, ''); return RECIPES.find(r => r.replace(/\s|카페/g, '') === k) ?? RALIAS[k]; };
const menuTop = (ms, a = LAST - 6, b = LAST) => {
  const acc = new Map();
  ms.forEach(m => m.rows.forEach(r => { let q = 0; for (let k = 1; k < r.length; k += 3) if (r[k] >= a && r[k] <= b) q += r[k + 1]; if (q) acc.set(r[0], [(acc.get(r[0])?.[0] || 0) + q, isG(m)]); }));
  return [...acc].filter(([, [q]]) => q > 0).sort((x, y) => y[1][0] - x[1][0]).map(([pi, [q, g]]) => { const [n, code] = PVMS.prods[pi], rn = g && recipeOf(n);
    return [g ? rn || n.replace(/^[^)]*\)/, '') : short(n) || n, g ? 'g' : 'm', q, g ? (rn && RIMG[rn] ? `assets/img/${RIMG[rn]}.webp` : null) : pimg(code)]; });
};
const rank = rows => {
  if (!rows.length) return emptyBox('판매된 메뉴가 없습니다');
  const max = rows[0][2];
  return rows.map(([n, t, v, img], i) => `<div class="rank" data-tip="${n}\n${v}건"><span class="n">${i + 1}</span><div class="ph">${img ? `<img src="${img}" alt="" style="${img.includes('/m-') ? 'max-width:100%;max-height:100%;border-radius:10px' : ''}">` : ic(t === 'g' ? 'cup' : 'box', 18)}</div>
    <div><b>${n}</b><span>${t === 'g' ? 'GAGGIA' : '스마트멀티'}</span></div><div class="bar"><i style="width:${(v / max) * 100}%;background:var(--series-${t === 'g' ? 1 : 2})"></i></div><b class="num" style="text-align:right">${v}</b></div>`).join('');
};

/* GAGGIA 용기 · 스마트멀티 진열도 */
function cans(m, canFill) {
  return `<div class="cans">${m.stock.map((s, i) => `<div class="can"><span class="slotno">${s.slot}</span><div class="img"><img src="assets/img/c-${s.img}.webp" alt=""></div><b>${s.name}</b>
    <div class="pct num" style="color:${s.pct < 15 ? 'var(--crit-ink)' : 'inherit'}">${s.pct}%</div><div class="amt num">${num((s.cap * s.pct) / 100)}${s.unit} / ${num(s.cap)}${s.unit}</div>
    <div class="bar"><i class="${tone(s.pct)}-f" style="width:${Math.max(s.pct, 2)}%"></i></div>
    ${canFill ? `<button class="btn sm" style="margin-top:10px;width:100%;justify-content:center" data-fill="${m.id}|${i}">${ic('refill', 14)} 가득 채움</button>` : `<span class="pill ${s.pct < 15 ? 'err' : s.pct < 30 ? 'warn' : 'ok'}">${toneTxt(s.pct)}</span>`}</div>${s.slot === '시럽 2' ? `<div class="can unused"><span class="slotno">시럽 3</span><div class="img"><img src="assets/img/c-syrup.webp" alt=""></div><b>미사용</b><div class="amt">비어 있는 칸</div></div>` : ''}`).join('')}</div>`;
}

function syncBar(m, admin) {
  return `<div class="sync"><div><i>${ic('refill', 14)}</i><span>칼럼 상품·가격·적재량<b>벤딩고 조회 · ${m.synced}</b></span></div>
    <div><i>${ic('grid', 14)}</i><span>칸 수·싱글/듀얼<b>웹관제 배치 설정</b></span></div>
    ${m.layoutCheck ? `<div class="chk"><i>${ic('alert', 14)}</i><span>칼럼 변경 감지<b>${m.layoutCheck} · 배치 확인</b></span></div>` : ''}
    ${admin ? `<button class="btn sm" data-sync="${m.id}">${ic('refill', 14)} 지금 동기화</button>` : ''}</div>`;
}

function planogram(m, { canFill = false, mini = false } = {}) {
  const by = Object.fromEntries(m.stock.map((s, i) => [s.col, [s, i]]));
  let rows = '';
  for (let r = 1; r <= 6; r++) {
    let cells = `<span class="no">${r}</span>`;
    for (let p = (r - 1) * 10 + 1; p <= r * 10;) {
      const hit = by[p];
      if (!hit) { let q = p; while (q <= r * 10 && !by[q]) q++; cells += `<div class="slot empty" style="grid-column:span ${q - p}">${q - p > 1 ? '미사용' : ''}</div>`; p = q; continue; }
      const [s, i] = hit, img = pimg(s.code), cls = s.qty === 0 ? 'out' : s.pct < 30 ? 'low' : '';
      const tip = `${s.col}번 칼럼 · ${s.prod}\n재고 ${s.qty}/${s.cap}${s.capSet ? '' : ' (적재량 미설정 · 기본값)'} · ${won(s.price)}\n유통기한 D-${s.exp}${canFill ? '\n누르면 가득 채움 기록' : ''}`;
      cells += `<${canFill ? 'button' : 'div'} class="slot ${cls}" style="grid-column:span ${s.span}" data-tip="${esc(tip)}" ${canFill ? `data-fill="${m.id}|${i}"` : ''}>
        <span class="cn">${s.col}</span>${s.exp <= 3 ? `<span class="ex">D-${s.exp}</span>` : ''}
        ${img ? `<img src="${img}" alt="">` : `<div class="ph">${esc(s.short.slice(0, 8))}</div>`}
        <span class="nm">${esc(s.short)}</span>
        <span class="q"><span class="bar"><i class="${s.qty === 0 ? 'critical' : tone(s.pct)}-f" style="width:${Math.max(s.pct, 3)}%"></i></span><span class="num" style="color:${s.qty === 0 ? 'var(--crit-ink)' : 'inherit'}">${s.qty === 0 ? '품절' : `${s.qty}<span class="qc">/${s.cap}</span>`}</span></span>
      </${canFill ? 'button' : 'div'}>`;
      p += s.span;
    }
    rows += `<div class="shelf">${cells}</div>`;
  }
  return `<div class="plano ${mini ? 'mini' : ''}"><div class="bar-top">${ic('grid', 16)}<b>진열도</b><span>6단 × 10열 · 활성 ${m.stock.length}칼럼</span>
    <span class="lg"><span><i style="background:var(--crit)"></i>품절</span><span><i style="background:var(--warn)"></i>부족</span><span><i style="background:var(--serious)"></i>유통기한 D-3</span></span></div>${rows}</div>`;
}

/* ───────── 상태 ───────── */
const DEFAULTS = () => ({ model: '전체', branch: '전체', status: '전체', q: '', bq: '', sq: '', pq: '', open: null, modal: null, period: '7일', alarmLv: '전체', menuTab: 'GAGGIA', region: '전체',
  stockSel: MACHINES.find(m => m.pvms === '003303900002').id, from: isoDay(SD[Math.max(0, LAST - 13)]), to: isoDay(SD[LAST]) });
const publicUser = u => { const { pw, ...safe } = u; return safe; };
// 저장된 세션은 아이디만 믿고 권한·담당 장소는 계정 목록에서 다시 읽는다(서버 구축 시 서버 세션으로 대체)
const restore = () => { try { const u = USERS.find(x => x.id === JSON.parse(sessionStorage.getItem('ew_user'))?.id && x.active !== false); return u ? publicUser(u) : null; } catch { return null; } };
const ui = { user: restore(), loginRole: 'admin', ...DEFAULTS() };
const csvCell = v => { const t = String(v ?? '');
  if (/^0\d{3,}$/.test(t)) return `"=""${t}"""`;   // PVMS 코드처럼 0으로 시작하는 숫자는 엑셀이 0을 지우지 않게
  return `"${(/^[=+\-@]/.test(t) ? "'" + t : t).replace(/"/g, '""')}"`; };   // 엑셀 수식 주입 방지
function csv(name, rows) {
  const a = Object.assign(document.createElement('a'), { download: `${name.replace(/[\\/:*?"<>|~\s·]+/g, '_')}_${isoDay(new Date())}.csv`,
    href: URL.createObjectURL(new Blob(['﻿' + rows.map(r => r.map(csvCell).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' })) });
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  log(ui.user.id, '—', `내보내기: ${name} (${rows.length - 1}행)`, 'down'); toast(`${name} 파일을 내려받았습니다`);
}
const scopeName = () => `${ui.branch === '전체' ? '전국' : ui.branch}${ui.model === '전체' ? '' : ` · ${MODEL[ui.model].label}`}`;
const emptyScope = () => `<section class="card empty">${ic('pin', 28)}<h2>${esc(scopeName())}에 관제 중인 장비가 없습니다</h2>
  <p>PVMS 최근 30일 판매 기준으로 이 범위에는 GAGGIA·스마트멀티 장비가 없습니다. 범위를 넓혀 보세요.</p>
  <div class="actions">${ui.model !== '전체' ? `<button class="btn" data-set="model" data-v="전체">모델 전체 보기</button>` : ''}${ui.branch !== '전체' ? `<button class="btn primary" data-set="branch" data-v="전체">${ic('pin', 16)} 전국 보기</button>` : ''}</div></section>`;
const scope = () => MACHINES.filter(m => (ui.user.role === 'admin' || ui.user.sites.includes(m.site)) &&
  (ui.model === '전체' || m.model === ui.model) && (ui.branch === '전체' || site(m).branch === ui.branch));
const seg = (key, opts) => `<span class="seg">${opts.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<button data-set="${key}" data-v="${v}" class="${ui[key] === v ? 'on' : ''}">${t}</button>`; }).join('')}</span>`;
const inBranch = b => MACHINES.filter(m => site(m).branch === b);
const openIn = ms => ALARMS.filter(a => !a.ack && ms.includes(M(a.id)));
const branchPick = () => ui.user.role !== 'admin' ? '' : `<label class="field bsel">${ic('pin', 15)}<select data-pick="branch" aria-label="지점 선택">
  <option value="전체">전국 전체 · ${MACHINES.length}대</option>
  ${REGIONS.map(r => `<optgroup label="${r}">${BRANCHES.filter(b => b[1] === r).map(([b]) => { const ms = inBranch(b), n = openIn(ms).length; return `<option value="${b}" ${ui.branch === b ? 'selected' : ''}>${b} · ${ms.length ? `${ms.length}대${n ? ` · 알람 ${n}` : ''}` : '장비 없음'}</option>`; }).join('')}</optgroup>`).join('')}</select></label>`;
const filters = () => `${seg('model', [['전체', '전체'], ['GAGGIA', 'GAGGIA'], ['멀티', '스마트멀티']])}${branchPick()}`;

/* ───────── 로그인 ───────── */
function loginView() {
  const demos = ui.loginRole === 'admin' ? [['admin', 'admin', '본사 관리자']] : [['mgr1', '1234', '김현장 · 대구'], ['mgr2', '1234', '이현장 · 경인']];
  return `<div class="login">
    <section class="hero"><img class="logo" src="assets/img/logo-white.png" alt="EasternWells">
      <h1>커피머신과 스마트멀티,<br><em>하나의 화면</em>에서 관제하세요</h1>
      <p class="lead">GAGGIA 전자동 커피머신과 스마트멀티 자판기의 상태·재고·매출을 실시간으로 확인하고, 현장 보충과 장애 대응을 한 흐름으로 처리합니다.</p>
      <div class="feats">
        <div class="feat">${ic('dash', 22)}<b>실시간 관제</b><span>장비 상태·알람을 한눈에</span></div>
        <div class="feat">${ic('grid', 22)}<b>진열도 재고</b><span>칼럼별 품절·유통기한</span></div>
        <div class="feat">${ic('route', 22)}<b>현장 작업</b><span>보충·세척·장애 처리 기록</span></div>
      </div>
      <footer>© EasternWells · 웹관제 v0.1 프로토타입 · 매출은 PVMS 실데이터, 장비 상태·재고는 예시입니다</footer>
    </section>
    <section class="panel"><form id="loginForm" autocomplete="on">
      <img src="assets/img/logo-blue.png" alt="" style="height:22px;width:auto;justify-self:start">
      <div><h2>로그인</h2><p class="muted" style="margin-top:6px;font-size:13px">계정 권한에 따라 관리자 또는 현장매니저 화면으로 연결됩니다.</p></div>
      <div class="seg">${[['admin', '관리자'], ['manager', '현장매니저']].map(([r, t]) => `<button type="button" data-role="${r}" class="${ui.loginRole === r ? 'on' : ''}">${t}</button>`).join('')}</div>
      <label class="field">${ic('user', 18)}<input name="uid" placeholder="아이디" autocomplete="username" required style="width:100%"></label>
      <label class="field">${ic('lock', 18)}<input name="pw" type="password" placeholder="비밀번호" autocomplete="current-password" required style="width:100%"></label>
      <div class="err" id="loginErr"></div>
      <button class="btn primary">로그인 ${ic('chev', 16)}</button>
      <div class="demo"><span class="muted">데모 계정</span>${demos.map(([u, p, t]) => `<button type="button" data-demo="${u}|${p}">${t}</button>`).join('')}</div>
    </form></section></div>`;
}

/* ───────── 관리자 ───────── */
const ADMIN_NAV = [
  ['모니터링'], ['dash', '종합 대시보드', 'dash'], ['branches', '지점 현황', 'pin'], ['machines', '장비 현황', 'machine'], ['alarms', '알람·장애', 'bell'],
  ['운영'], ['stock', '재고·진열', 'grid'], ['sales', '매출 분석', 'chart'], ['tasks', '작업 지시', 'task'],
  ['관리'], ['menus', '메뉴·상품·가격', 'cup'], ['users', '계정·권한', 'users'], ['audit', '감사 로그', 'log'], ['security', '보안·백업', 'shield'],
];

const kpi = (icon, color, title, value, unit, delta, vals, sc) => `<section class="card kpi"><div class="t"><span class="tile-ic ${color}">${ic(icon, 18)}</span>${title}${spark(vals, sc)}</div>
  <div class="v num">${value}<small>${unit}</small></div><div class="d">${delta}</div></section>`;

const mcard = m => `<button class="mcard ${m.status}" data-open="${m.id}">${thumb(m)}<div><div class="nm"><b>${m.id}</b>${pill(m.status)}</div><div class="muted" style="margin-top:3px">${esc(site(m).name)}</div></div>
  <div class="meta">${isG(m) ? `<span>최저 ${esc(low(m).name)}</span>${meter(low(m).pct)}` : `<span>${outs(m).length ? `품절 ${outs(m).length}칸 · ` : ''}부족 ${needs(m).length - outs(m).length}칸</span>${meter(fill(m))}`}<span>오늘 매출</span><b class="num">${won(m.sales)}</b></div></button>`;

const evRow = a => `<div class="ev ${a.ack ? 'ack' : ''}"><span class="dot ${a.lv}">${ic(a.icon, 18)}</span><div><b>${esc(a.title)} <span style="font-weight:500;color:var(--ink-3)">· <a href="#" data-open="${a.id}">${a.id}</a></span></b><span>${esc(a.msg)} · ${esc(site(M(a.id)).name)} · ${a.t}</span></div>
  ${a.ack ? '<span class="muted">확인됨</span>' : `<button class="btn sm" data-ack="${ALARMS.indexOf(a)}">확인</button>`}</div>`;

// 매출 기간: 오늘은 지점·장비별, 그 외는 일별 (PVMS 데이터 범위 안)
function salesPeriod(ms) {
  if (ui.period === '오늘') {   // 오늘은 지점별(한 지점이면 장비별 상위 12대)
    const one = new Set(ms.map(m => site(m).branch)).size === 1;
    const groups = one ? [...ms].sort((x, y) => y.sales - x.sales).slice(0, 12).map(m => [m.id, [m]]) : BRANCHES.map(([br]) => [br.replace('지점', ''), ms.filter(m => site(m).branch === br)]).filter(x => x[1].length);
    return { a: LAST, b: LAST, days: 1, today: true, title: one ? '장비별 오늘 매출' : '지점별 오늘 매출', label: `오늘 ${dayLabel(SD[LAST])} · ${SNAP_HM}까지`, labels: groups.map(x => x[0]),
      series: SERIES.map(s => ({ ...s, values: groups.map(([, l]) => sum(l.filter(m => isG(m) === s.g), m => m.sales)) })).filter(s => s.values.some(Boolean)) };
  }
  let a = Math.max(0, LAST - (ui.period === '30일' ? 30 : 7) + 1), b = LAST;
  if (ui.period === '기간 지정') { a = dayIdx(ui.from); b = dayIdx(ui.to); if (a > b) [a, b] = [b, a]; }
  const labels = SD.slice(a, b + 1).map(dayLabel), days = b - a + 1;
  return { a, b, days, title: '일별 매출', labels, series: series(ms, a, b),
    label: `${ui.period === '기간 지정' ? '' : `최근 ${days}일 · `}${labels[0]}~${labels.at(-1)}${b === LAST ? ` (오늘은 ${SNAP_HM}까지)` : ''}` };
}

const ADMIN = {
  dash() {
    const ms = scope(), live = ms.filter(m => m.status === 'ok' || m.status === 'warn'), open = ALARMS.filter(a => !a.ack && ms.includes(M(a.id)));
    const g = ms.filter(isG), mm = ms.filter(m => !isG(m)), s7 = sales7(ms), tot = DAYS.map((_, i) => sum(s7, s => s.values[i]));
    const priority = ms.filter(m => needs(m).length).map(m => ({ m, n: [...needs(m)].sort((x, y) => x.pct - y.pct) })).sort((a, b) => a.n[0].pct - b.n[0].pct || b.n.length - a.n.length).slice(0, 6);
    const head = `<div class="head"><div><h1>안녕하세요, ${esc(ui.user.name)}님</h1><p>${today} · ${ui.branch === '전체' ? `전국 ${BRANCHES.length}개 지점` : esc(ui.branch)} · ${ms.length}대 관제 중</p></div><div class="tools">${filters()}<button class="btn" data-export="report" ${ms.length ? '' : 'disabled'}>${ic('down', 16)} 리포트</button></div></div>`;
    if (!ms.length) return head + emptyScope();
    const modelCard = (cls, list, title) => `<section class="card model ${cls}"><div class="info">
      <div>${cls === 'gaggia' ? '<span class="pill plain brand">GAGGIA</span>' : '<span class="pill plain orange">스마트멀티</span>'}</div>
      <h3 style="margin-top:8px">${title.name}</h3><span class="muted">${title.kind}</span>
      <div class="stats"><div><b class="num">${list.filter(m => m.status === 'ok' || m.status === 'warn').length}<small style="font-size:13px;color:var(--ink-3)"> / ${list.length}</small></b><span>가동 장비</span></div>
        <div><b class="num">${man(sum(list, m => m.sales))}</b><span>오늘 매출</span></div><div><b class="num">${sum(list, m => m.sold)}</b><span>오늘 판매</span></div>
        ${cls === 'gaggia'
          ? `<div><b class="num">${list.filter(m => needs(m).length).length}</b><span>보충 필요</span></div><div><b class="num">${list.filter(m => m.cleaned?.startsWith('오늘')).length}/${list.length}</b><span>오늘 세척</span></div>`
          : `<div><b class="num">${sum(list, m => outs(m).length)}</b><span>품절 칼럼</span></div><div><b class="num">${sum(list, m => exps(m).length)}</b><span>유통기한 임박</span></div>`}
        <div><b class="num" style="color:${list.some(m => m.status === 'err') ? 'var(--crit-ink)' : 'inherit'}">${list.filter(m => m.status === 'err').length}</b><span>장애</span></div></div></div>
      <div class="pic">${cls === 'multi' ? '<img src="assets/img/multi-machine.webp" alt="">' : ''}</div></section>`;
    return `${head}
    <div class="row c-4">
      ${kpi('won', 'blue', '오늘 매출', num(sum(ms, m => m.sales)), '원', `${SNAP_HM}까지 · 어제 마감 ${won(sum(ms, m => m.daily[LAST - 1][1]))}`, tot, '#257de0')}
      ${kpi('cup', 'green', '오늘 판매', num(sum(ms, m => m.sold)), '건', `${SNAP_HM}까지 · 어제 마감 ${num(sum(ms, m => m.daily[LAST - 1][0]))}건`, SD.slice(-7).map((_, k) => sum(ms, m => m.daily[LAST - 6 + k][0])), '#0aac23')}
      ${kpi('power', 'amber', '가동률', Math.round((live.length / (ms.length || 1)) * 100), '%', `${live.length}/${ms.length}대 가동 · 장애 ${ms.filter(m => m.status === 'err').length}대`, [92, 100, 92, 92, 100, 92, 92], '#d28e05')}
      ${kpi('bell', 'red', '미처리 알람', open.length, '건', `긴급 ${open.filter(a => a.lv === 'critical').length} · 주의 ${open.filter(a => a.lv === 'serious').length} · 경고 ${open.filter(a => a.lv === 'warning').length}`, [3, 1, 4, 2, 2, 5, open.length], '#dc3c3d')}
    </div>
    <div class="row c-2-1">
      ${card('매출 추이', stackChart(DAYS, s7), `<span class="muted">최근 7일 · PVMS 실매출 · 오늘은 ${SNAP_HM}까지</span>`)}
      ${flush('실시간 알람', `<div class="feed">${open.length ? open.map(evRow).join('') : '<p class="muted" style="padding:20px">미처리 알람이 없습니다</p>'}</div>`, `<a href="#/admin/alarms" class="btn sm ghost">전체 ${ic('chev', 14)}</a>`)}
    </div>
    <div class="row c-1-1">${g.length ? modelCard('gaggia', g, MODEL.GAGGIA) : ''}${mm.length ? modelCard('multi', mm, MODEL.멀티) : ''}</div>
    ${card('장비 상태', `<div class="board">${[...ms].sort((a, b) => STATUS_RANK[a.status] - STATUS_RANK[b.status]).slice(0, 12).map(mcard).join('')}</div>${ms.length > 12 ? `<a class="more" href="#/admin/machines">문제 장비 먼저 12대 표시 · 전체 ${ms.length}대 보기 ${ic('chev', 14)}</a>` : ''}`, `<span class="pill ok">${ms.filter(m => m.status === 'ok').length}</span><span class="pill warn">${ms.filter(m => m.status === 'warn').length}</span><span class="pill err">${ms.filter(m => m.status === 'err').length}</span><span class="pill off">${ms.filter(m => m.status === 'off').length}</span>`)}
    <div class="row c-1-1">
      ${card('인기 메뉴·상품', rank(menuTop(ms).slice(0, 6)), `<span class="muted">최근 7일 · ${esc(scopeName())}</span>`)}
      ${flush('보충 우선순위', priority.length ? `<div class="tbl-wrap"><table class="prio"><tr><th>장비</th><th>가장 부족한 항목</th><th>잔량</th><th>담당</th></tr>${priority.map(({ m, n }) => `<tr class="click" data-open="${m.id}"><td><div class="idcell">${thumb(m)}<div><b>${m.id}</b><span>${esc(site(m).name)}</span></div></div></td><td>${esc(n[0].name)}${n.length > 1 ? `<div class="muted">외 ${n.length - 1}개 부족</div>` : ''}</td><td>${meter(n[0].pct, lowLabel(m, n[0]))}</td><td>${esc(managerOf(m.site)?.name ?? '-')}</td></tr>`).join('')}</table></div>` : emptyBox('보충이 필요한 장비가 없습니다'), `<a href="#/admin/stock" class="btn sm ghost">재고·진열 ${ic('chev', 14)}</a>`)}
    </div>`;
  },

  branches() {
    const q = ui.bq.trim().toLowerCase();
    const rows = BRANCHES.filter(([b, r]) => (ui.region === '전체' || r === ui.region) && (!q || [b, r, ...Object.values(SITES).filter(s => s.branch === b).map(s => s.name), ...USERS.filter(u => u.branch === b).map(u => u.name)].join(' ').toLowerCase().includes(q)))
      .map(([b, r]) => { const ms = inBranch(b).filter(m => ui.model === '전체' || m.model === ui.model), al = openIn(ms);
        return { b, r, ms, al, crit: al.filter(a => a.lv === 'critical').length, down: ms.filter(m => m.status === 'err' || m.status === 'off').length, need: ms.filter(m => needs(m).length).length,
          tasks: TASKS.filter(t => t.state !== '완료' && ms.includes(M(t.id))).length, sites: Object.values(SITES).filter(s => s.branch === b).length, mgr: USERS.filter(u => u.branch === b).map(u => u.name).join(', ') || '-' }; })
      .sort((x, y) => (y.ms.length > 0) - (x.ms.length > 0) || y.crit - x.crit || y.al.length - x.al.length || y.down - x.down);
    const reg = r => { const ms = MACHINES.filter(m => regionOf(site(m).branch) === r && (ui.model === '전체' || m.model === ui.model)), live = ms.filter(m => m.status !== 'off' && m.status !== 'err').length, al = openIn(ms).length;
      return `<button class="region ${ui.region === r ? 'on' : ''}" data-set="region" data-v="${ui.region === r ? '전체' : r}"><span>${r}</span><b class="num">${BRANCHES.filter(b => b[1] === r).length}<small> 지점</small></b>
        <div class="rs"><span>장비 <b class="num">${ms.length}</b></span><span>정상 가동 <b class="num">${ms.length ? Math.round((live / ms.length) * 100) + '%' : '-'}</b></span><span class="${al ? 'hot' : ''}">알람 <b class="num">${al}</b></span></div></button>`; };
    const state = x => !x.ms.length ? ['off', '장비 없음'] : x.crit || x.down ? ['err', '조치 필요'] : x.al.length ? ['warn', '확인 필요'] : ['ok', '정상'];
    const all = BRANCHES.map(([b, r]) => rows.find(x => x.b === b) || { b, r, ms: inBranch(b).filter(m => ui.model === '전체' || m.model === ui.model), al: [], crit: 0, down: 0, dim: true });
    all.forEach(x => { if (x.dim) { x.al = openIn(x.ms); x.crit = x.al.filter(a => a.lv === 'critical').length; x.down = x.ms.filter(m => m.status === 'err' || m.status === 'off').length; } });
    const hot = rows.filter(x => state(x)[0] === 'err' || state(x)[0] === 'warn');
    const map = `<div class="kmap">${all.map(x => { const [sc] = state(x), [c, rr] = BR_POS[x.b];
      return `<button class="tile ${sc} ${x.dim ? 'dim' : ''}" style="grid-column:${c + 1};grid-row:${rr + 1}" ${x.ms.length ? `data-branch="${x.b}"` : 'disabled'} data-tip="${x.b} · ${x.ms.length ? `${x.ms.length}대 · 미처리 알람 ${x.al.length}건` : '장비 없음'}"><b>${x.b.replace('지점', '')}</b><span class="num">${x.ms.length || '-'}</span></button>`; }).join('')}</div>
      <div class="klg"><span><i class="ok"></i>정상</span><span><i class="warn"></i>확인 필요</span><span><i class="err"></i>조치 필요</span><span><i class="off"></i>장비 없음</span></div>`;
    return `<div class="head"><div><h1>지점 현황</h1><p>PVMS 전국 ${BRANCHES.length}개 지점 중 ${new Set(MACHINES.map(m => site(m).branch)).size}곳 운영 · 거래처 ${new Set(Object.values(SITES).map(s => s.client)).size}곳 · 설치장소 ${Object.keys(SITES).length}곳 · 장비 ${MACHINES.length}대 — 문제 있는 지점이 위로 올라옵니다</p></div>
      <div class="tools">${seg('model', [['전체', '전체'], ['GAGGIA', 'GAGGIA'], ['멀티', '스마트멀티']])}<label class="field">${ic('search', 16)}<input data-q="bq" placeholder="지점 · 설치장소 · 담당자" value="${esc(ui.bq)}" style="width:240px"></label></div></div>
    <div class="regions">${REGIONS.map(reg).join('')}</div>
    <div class="row" style="grid-template-columns:minmax(0,340px) minmax(0,1fr);align-items:start">
      ${card('전국 지점 지도', map, `<span class="muted">숫자 = 장비 대수</span>`)}
      ${flush(`지금 챙겨야 할 지점 <span class="muted" style="font-size:13px">${hot.length}곳</span>`, hot.length ? `<div class="feed">${hot.slice(0, 6).map(x => { const [sc, st] = state(x); return `<button class="ev hotrow" data-branch="${x.b}"><span class="dot ${sc === 'err' ? 'critical' : 'warning'}">${ic(sc === 'err' ? 'alert' : 'bell', 18)}</span><div><b>${x.b} <span class="pill ${sc}">${st}</span></b>
        <span>${[x.crit && `긴급 알람 ${x.crit}건`, x.down && `장애·끊김 ${x.down}대`, x.al.length - x.crit && `기타 알람 ${x.al.length - x.crit}건`, x.need && `보충 필요 ${x.need}대`].filter(Boolean).join(' · ')} · 담당 ${esc(x.mgr)}</span></div>${ic('chev', 16)}</button>`; }).join('')}</div>` : `<p class="muted" style="padding:20px">모든 지점이 정상입니다</p>`)}
    </div>
    ${flush(`지점 <span class="muted" style="font-size:13px">${rows.length}곳${ui.region === '전체' ? '' : ` · ${ui.region}`}</span>`, rows.length ? `<div class="tbl-wrap"><table class="btbl"><tr><th>지점</th><th>담당</th><th class="r">설치장소</th><th class="r">장비</th><th>미처리 알람</th><th class="r">보충 필요</th><th class="r">남은 작업</th><th class="r">오늘 매출</th><th>상태</th><th></th></tr>
      ${rows.map(x => { if (!x.ms.length) return `<tr class="wait"><td><b>${x.b}</b><div class="muted">${x.r} · PVMS ${BRANCHES.find(y => y[0] === x.b)[2]}</div></td><td colspan="7" class="muted">${ui.model === '전체' ? 'GAGGIA·스마트멀티' : MODEL[ui.model].label} 설치 장비 없음 (PVMS 최근 30일 판매 기준)</td><td><span class="pill off">장비 없음</span></td><td></td></tr>`;
        const [sc, st] = state(x); return `<tr class="click" data-branch="${x.b}"><td><b>${x.b}</b><div class="muted">${x.r}</div></td><td>${esc(x.mgr)}</td><td class="r num">${x.sites}곳</td>
        <td class="r num">${x.ms.length}대 <span class="muted">(G ${x.ms.filter(isG).length} · M ${x.ms.filter(m => !isG(m)).length})</span></td>
        <td>${x.al.length ? ['critical', 'serious', 'warning'].map(l => { const n = x.al.filter(a => a.lv === l).length; return n ? `<span class="lv ${l}">${LEVEL[l]} ${n}</span>` : ''; }).join(' ') : '<span class="muted">없음</span>'}</td>
        <td class="r num">${x.need ? `${x.need}대` : '-'}</td><td class="r num">${x.tasks || '-'}</td><td class="r num"><b>${won(sum(x.ms, m => m.sales))}</b></td>
        <td><span class="pill ${sc}">${st}</span></td><td class="r"><span class="btn sm ghost">관제 보기 ${ic('chev', 14)}</span></td></tr>`; }).join('')}</table></div>` : '<p class="muted" style="padding:20px">조건에 맞는 지점이 없습니다</p>')}
    <p class="note">${ic('pin', 14)} 지점을 누르면 대시보드·장비·알람·재고·매출·작업 화면이 모두 그 지점 기준으로 바뀝니다. 위쪽 지점 선택에서 언제든 전국으로 돌아갈 수 있습니다.</p>`;
  },

  machines() {
    const ms = machineList();
    return `<div class="head"><div><h1>장비 현황</h1><p>장비를 누르면 상세·재고·원격 명령을 볼 수 있습니다</p></div><div class="tools"><button class="btn" data-export="machines" ${ms.length ? '' : 'disabled'}>${ic('down', 16)} 엑셀</button><button class="btn primary" data-modal="machine">${ic('plus', 16)} 장비 등록</button></div></div>
    <div class="head"><div class="tools" style="margin-left:0">${filters()}${seg('status', ['전체', '정상', '경고', '장애', '통신 끊김', ...(MACHINES.some(m => m.status === 'new') ? ['연결 대기'] : [])])}</div>
      <label class="field" style="margin-left:auto">${ic('search', 16)}<input data-q placeholder="장비 ID · 설치장소 · 지점 · 담당자" value="${esc(ui.q)}" style="width:260px"></label></div>
    ${flush(`장비 <span class="muted" style="font-size:13px">${ms.length}대</span>`, `<div class="tbl-wrap"><table><tr><th>장비</th><th>설치장소</th><th>상태</th><th>담당</th><th>재고</th><th class="r">오늘 판매</th><th class="r">오늘 매출</th><th>마지막 통신</th><th></th></tr>
      ${ms.length ? '' : `<tr><td colspan="9">${emptyBox(scope().length ? '조건에 맞는 장비가 없습니다' : `${esc(scopeName())}에 관제 중인 장비가 없습니다`, scope().length ? '검색어나 상태 필터를 바꿔 보세요' : '지점이나 모델 범위를 넓혀 보세요')}</td></tr>`}
      ${ms.map(m => `<tr class="click" data-open="${m.id}"><td><div class="idcell">${thumb(m)}<div><b>${m.id}</b><span>${isG(m) ? 'GAGGIA W100' : '스마트멀티 10C'}</span></div></div></td>
        <td><b style="font-weight:600">${esc(site(m).name)}</b><div class="muted">${site(m).branch}</div></td><td>${pill(m.status)}</td><td>${esc(managerOf(m.site)?.name ?? '-')}</td>
        <td>${isG(m) ? `<div class="muted" style="margin-bottom:4px">${esc(low(m).name)}</div>${meter(low(m).pct)}` : `<div class="muted" style="margin-bottom:4px">${outs(m).length ? `품절 ${outs(m).length}칸` : '품절 없음'} · 부족 ${needs(m).length - outs(m).length}칸</div>${meter(fill(m))}`}</td>
        <td class="r">${m.sold}</td><td class="r"><b>${won(m.sales)}</b></td><td><span class="muted" style="display:inline-flex;gap:5px;align-items:center">${ic(m.status === 'off' ? 'wifi' : 'clock', 14)}${m.seen}</span></td><td style="color:var(--ink-3)">${ic('chev', 16)}</td></tr>`).join('')}
    </table></div>`)}`;
  },

  alarms() {
    const sc = scope(), mine = ALARMS.filter(a => sc.includes(M(a.id))), list = mine.filter(a => ui.alarmLv === '전체' || LEVEL[a.lv] === ui.alarmLv);
    const cnt = l => mine.filter(a => a.lv === l && !a.ack).length;
    return `<div class="head"><div><h1>알람·장애</h1><p>${esc(scopeName())} · 알람은 규칙에 정한 채널로 담당자에게 함께 전달됩니다</p></div><div class="tools">${filters()}${seg('alarmLv', ['전체', '긴급', '주의', '경고'])}</div></div>
    <div class="row c-4">
      ${kpi('alert', 'red', '긴급', cnt('critical'), '건', '판매 중지 · 즉시 출동', [1, 0, 2, 1, 0, 1, cnt('critical')], '#dc3c3d')}
      ${kpi('wifi', 'orange', '주의', cnt('serious'), '건', '통신 끊김 · 결제 단말', [0, 1, 1, 0, 1, 1, cnt('serious')], '#e76624')}
      ${kpi('box', 'amber', '경고', cnt('warning'), '건', '재료 부족 · 품절 · 세척', [3, 2, 4, 3, 2, 4, cnt('warning')], '#d28e05')}
      ${kpi('check', 'green', '처리 완료', mine.filter(a => a.ack).length, '건', '오늘 기준', [4, 6, 5, 7, 6, 5, mine.filter(a => a.ack).length], '#0aac23')}
    </div>
    ${flush(`알람 이력 <span class="muted" style="font-size:13px">${list.length}건</span>`, `<div class="tbl-wrap"><table><tr><th>시각</th><th>등급</th><th>내용</th><th>장비</th><th>설치장소</th><th>담당</th><th>처리</th></tr>
      ${list.map(a => { const m = M(a.id), sent = TASKS.some(t => t.id === a.id && t.type === '장애' && t.state !== '완료'); return `<tr><td class="num">${a.t}</td><td>${lv(a.lv)}</td><td><b style="font-weight:600">${esc(a.title)}</b><div class="muted">${esc(a.msg)}</div></td><td><a href="#" data-open="${a.id}">${a.id}</a></td><td>${esc(site(m).name)}</td><td>${esc(managerOf(m.site)?.name ?? '-')}</td>
        <td>${a.ack ? '<span class="pill ok">처리됨</span>' : `<div class="actions"><button class="btn sm" data-ack="${ALARMS.indexOf(a)}">${ic('check', 14)} 확인</button>${sent ? `<span class="pill plain brand">${ic('send', 12)} 지시됨</span>` : `<button class="btn sm" data-assign="${a.id}">${ic('send', 14)} 작업 지시</button>`}</div>`}</td></tr>`; }).join('') || `<tr><td colspan="7">${emptyBox('알람이 없습니다', `${esc(scopeName())} · 선택한 등급 기준`)}</td></tr>`}
    </table></div>`)}
    ${flush('알람 규칙', `<div class="tbl-wrap"><table><tr><th>사용</th><th>규칙</th><th>대상</th><th>등급</th><th>알림 채널</th><th>받는 사람</th><th></th></tr>
      ${RULES.map((r, k) => `<tr class="${r.on ? '' : 'off-row'}"><td><button class="switch ${r.on ? 'on' : ''}" data-rule="${k}" role="switch" aria-checked="${r.on}" aria-label="${esc(r.name)} 사용"><i></i></button></td><td><b style="font-weight:600">${esc(r.name)}</b></td>
        <td>${r.target === 'GAGGIA' ? '<span class="pill plain brand">GAGGIA</span>' : r.target === '공통' ? '<span class="pill plain off">공통</span>' : '<span class="pill plain orange">스마트멀티</span>'}</td><td>${lv(r.lv)}</td>
        <td class="muted">${r.ch.join(' · ')}</td><td class="muted">${r.to.join(' · ')}</td><td class="r"><button class="btn sm ghost" data-modal="rule|${k}">수정</button></td></tr>`).join('')}</table></div>`, `<button class="btn sm" data-modal="rule">${ic('plus', 14)} 규칙 추가</button>`)}`;
  },

  stock() {
    const all = scope(), q = ui.sq.trim().toLowerCase();
    const head = `<div class="head"><div><h1>재고·진열</h1><p>GAGGIA는 재료 용기 잔량, 스마트멀티는 칼럼별 진열·재고·유통기한</p></div><div class="tools">${filters()}<button class="btn" data-modal="pick" ${all.length ? '' : 'disabled'}>${ic('route', 16)} 보충 경로표</button></div></div>`;
    if (!all.length) return head + emptyScope();
    const urgency = x => STATUS_RANK[x.status] * 100 + (isG(x) ? low(x).pct : fill(x)) - outs(x).length * 10;
    const ms = all.filter(x => !q || [x.id, site(x).name, site(x).branch].join(' ').toLowerCase().includes(q)).sort((a, b) => urgency(a) - urgency(b));
    const m = all.find(x => x.id === ui.stockSel) || ms[0] || all[0];
    const totalOut = sum(all, x => outs(x).length), totalExp = sum(all, x => exps(x).length);
    return `${head}
    <div class="summary"><div><b class="num">${all.filter(x => needs(x).length).length}<small class="muted"> 대</small></b><span>보충 필요 장비</span></div><div><b class="num" style="color:var(--crit-ink)">${totalOut}<small class="muted"> 칸</small></b><span>품절 칼럼</span></div>
      <div><b class="num" style="color:var(--serious-ink)">${totalExp}<small class="muted"> 칸</small></b><span>유통기한 D-3 이내</span></div><div><b class="num">${sum(all.filter(isG), x => x.stock.filter(s => s.pct < 30).length)}<small class="muted"> 개</small></b><span>GAGGIA 부족 재료</span></div></div>
    <div class="row c-1-2" style="grid-template-columns:320px minmax(0,1fr);align-items:start">
      <section class="card"><div class="ch"><h2>장비 <span class="muted" style="font-size:13px">${ms.length}대 · 급한 순</span></h2></div>
        <div style="padding:0 12px"><label class="field">${ic('search', 16)}<input data-q="sq" placeholder="장비 ID · 설치장소 · 지점" value="${esc(ui.sq)}" style="width:100%"></label></div>
        <div class="mlist">${ms.map(x => `<button class="${x.id === m.id ? 'on' : ''}" data-sel="${x.id}">${thumb(x)}<div><b>${x.id} ${x.status === 'ok' ? '' : `<i class="sdot ${x.status}"></i>`}</b><span>${esc(site(x).name)}</span></div>${isG(x) ? meter(low(x).pct) : meter(fill(x))}</button>`).join('') || '<p class="muted" style="padding:12px">검색 결과가 없습니다</p>'}</div></section>
      <div class="row">
        <section class="card"><div class="ch">${thumb(m)}<div><h2 style="display:flex;gap:8px;align-items:center">${m.id} ${pill(m.status)} ${modelPill(m)}</h2><span class="muted">${esc(site(m).name)} · ${site(m).branch} · 담당 ${esc(managerOf(m.site)?.name ?? '-')}</span></div>
          <div class="r"><button class="btn sm" data-open="${m.id}">상세</button></div></div>
          <div class="cb">${isG(m) ? cans(m) : syncBar(m, true) + planogram(m)}</div></section>
        ${flush(isG(m) ? '부족 재료' : '보충·확인 필요 칼럼', `<table><tr><th>${isG(m) ? '재료' : '칼럼 · 상품'}</th><th>잔량</th>${isG(m) ? '<th class="r">남은 양</th>' : '<th class="r">가격</th><th>유통기한</th>'}<th>조치</th></tr>
          ${[...m.stock].filter(s => s.pct < 40 || s.exp <= 3).sort((a, b) => a.pct - b.pct).map(s => `<tr><td><b style="font-weight:600">${esc(isG(m) ? s.name : `${s.col}번 ${s.short}`)}</b>${isG(m) ? '' : `<div class="muted">${esc(s.prod)}</div>`}</td><td>${meter(s.pct, lowLabel(m, s))}</td>
            ${isG(m) ? `<td class="r">${num((s.cap * s.pct) / 100)}${s.unit}</td>` : `<td class="r">${won(s.price)}</td><td>${s.exp <= 3 ? `<span class="lv serious">D-${s.exp}</span>` : `<span class="muted">D-${s.exp}</span>`}</td>`}
            <td>${s.qty === 0 ? '<span class="lv critical">품절 · 보충</span>' : s.exp <= 3 ? '<span class="lv serious">회수·교체</span>' : '<span class="lv warning">보충</span>'}</td></tr>`).join('') || `<tr><td colspan="5" class="muted">보충이 필요한 항목이 없습니다</td></tr>`}
        </table>`)}
      </div>
    </div>`;
  },

  sales() {
    const ms = scope();
    const head = `<div class="head"><div><h1>매출 분석</h1><p>${esc(scopeName())} · PVMS 기간별판매현황 실데이터 · ${dayLabel(SD[0])}~${dayLabel(SD[LAST])} (조회 ${dayLabel(SD[LAST])} ${SNAP_HM})</p></div><div class="tools">${seg('period', ['오늘', '7일', '30일', '기간 지정'])}
      ${ui.period === '기간 지정' ? `<span class="field range">${ic('clock', 15)}<input type="date" data-pick="from" value="${ui.from}" min="${isoDay(SD[0])}" max="${ui.to}" aria-label="시작일"><span>~</span><input type="date" data-pick="to" value="${ui.to}" min="${ui.from}" max="${isoDay(SD[LAST])}" aria-label="종료일"></span>` : ''}
      ${filters()}<button class="btn" data-export="sales" ${ms.length ? '' : 'disabled'}>${ic('down', 16)} 엑셀</button></div></div>`;
    if (!ms.length) return head + emptyScope();
    const p = salesPeriod(ms), by = g => ms.filter(m => isG(m) === g);
    const tot = sum(ms, m => periodSum(m, p.a, p.b)), sold = sum(ms, m => periodSum(m, p.a, p.b, 0));
    const per = g => { const l = by(g), t = sum(l, m => periodSum(m, p.a, p.b)), q = sum(l, m => periodSum(m, p.a, p.b, 0)); return { t, q, avg: q ? t / q : 0 }; }, G = per(true), MM = per(false);
    const spA = p.today ? LAST - 6 : Math.max(p.a, p.b - 13), sp = SD.slice(spA, p.b + 1).map((_, k) => sum(ms, m => m.daily[spA + k][1]));
    return `${head}
    <div class="row c-4">
      ${kpi('won', 'blue', '매출', num(tot), '원', p.label, sp, '#257de0')}
      ${kpi('cup', 'green', '판매', num(sold), '건', `GAGGIA ${num(G.q)} · 멀티 ${num(MM.q)}`, sp, '#0aac23')}
      ${kpi('chart', 'amber', '객단가', num(tot / (sold || 1)), '원', `GAGGIA ${num(G.avg)} · 멀티 ${num(MM.avg)}`, SD.slice(spA, p.b + 1).map((_, k) => { const q = sum(ms, m => m.daily[spA + k][0]); return q ? sum(ms, m => m.daily[spA + k][1]) / q : 0; }), '#d28e05')}
      ${kpi('machine', 'orange', '대당 일평균', num(tot / ms.length / p.days), '원', `${ms.length}대 · ${p.days}일 기준`, sp.map(v => v / ms.length), '#e76624')}
    </div>
    ${card(p.title, stackChart(p.labels, p.series, 220, !p.today), `<span class="muted">${p.label}</span>`)}
    <div class="row c-1-1">
      ${card(new Set(ms.map(m => site(m).branch)).size === 1 ? '장비 × 날짜 매출' : '지점 × 날짜 매출', heatmap(ms, p.today ? Math.max(0, LAST - 13) : Math.max(p.a, p.b - 30), p.b), `<span class="muted">${p.today ? '최근 14일' : p.label}</span>`)}
      ${card('인기 메뉴·상품 TOP 8', legend([{ name: 'GAGGIA', color: 'var(--series-1)' }, { name: '스마트멀티', color: 'var(--series-2)' }]) + `<div style="margin-top:8px">${rank(menuTop(ms, p.a, p.b).slice(0, 8))}</div>`, `<span class="muted">${p.label}</span>`)}
    </div>
    ${flush('장비별 매출', `<div class="tbl-wrap"><table><tr><th>장비</th><th>지점</th><th class="r">판매</th><th class="r">매출</th><th class="r">객단가</th><th>매출 비중</th></tr>
      ${ms.map(m => [m, periodSum(m, p.a, p.b, 0), periodSum(m, p.a, p.b)]).sort((x, y) => y[2] - x[2]).map(([m, q, t]) => `<tr class="click" data-open="${m.id}"><td><div class="idcell">${thumb(m)}<div><b>${m.id}</b><span>${esc(site(m).name)}</span></div></div></td><td>${site(m).branch}</td><td class="r">${num(q)}</td><td class="r"><b>${won(t)}</b></td><td class="r">${q ? won(t / q) : '-'}</td>
        <td><span class="meter"><span class="bar"><i style="width:${t > 0 && tot > 0 ? Math.max(3, Math.min(100, (t / tot) * 100 * 6)) : 0}%;background:var(--series-${isG(m) ? 1 : 2})"></i></span><b class="num" style="font-size:12px">${tot > 0 ? ((Math.max(t, 0) / tot) * 100).toFixed(1) : '0.0'}%</b></span></td></tr>`).join('')}</table></div>`, `<span class="muted">${p.label} · 매출 큰 순</span>`)}
    ${card('결제·정산', `<div class="summary"><div><b>62%</b><span>카드</span></div><div><b>27%</b><span>간편결제</span></div><div><b>8%</b><span>현금</span></div><div><b>3%</b><span>사원증</span></div></div><p class="note">${ic('clock', 14)} 결제수단 비율은 예시입니다. 일·월 정산 대사표와 현금 회수 기록이 들어갈 자리입니다.</p>`)}`;
  },

  tasks() {
    const lane = st => { const all = TASKS.filter(t => t.state === st && scope().includes(M(t.id))), ts = all.slice(0, 12); return `<div class="lane"><header>${st}<span>${all.length}</span></header>${ts.map(t => { const [tl, ti] = TTYPE[t.type]; return `<div class="tcard">
      <div class="tt">${t.type === '세척' ? `<span class="pill plain brand">${ic(ti, 12)} ${t.type}</span>` : `<span class="lv ${tl}">${ic(ti, 12)} ${t.type}</span>`}<b>${t.id}</b><span class="muted" style="margin-left:auto">#${t.no}</span></div>
      <p>${esc(t.detail)}</p><footer><span class="avatar">${esc(t.who[0])}</span>${esc(t.who)}<span style="margin-left:auto;display:inline-flex;gap:4px;align-items:center">${ic('pin', 13)}${esc(site(M(t.id)).name)}</span></footer></div>`; }).join('')}${all.length > 12 ? `<p class="muted" style="text-align:center;margin:6px 0 2px">외 ${all.length - 12}건 · 지점을 골라 좁혀 보세요</p>` : ''}</div>`; };
    return `<div class="head"><div><h1>작업 지시</h1><p>알람·재고 기준으로 자동 생성되고, 현장매니저 화면에서 처리됩니다</p></div><div class="tools">${filters()}<button class="btn primary" data-modal="task" ${scope().length ? '' : 'disabled'}>${ic('plus', 16)} 작업 지시</button></div></div>
    ${scope().length ? `<div class="kanban">${lane('대기')}${lane('진행')}${lane('완료')}</div>` : emptyScope()}`;
  },

  menus() {
    const prods = catalog(), q = ui.pq.trim(), shown = prods.filter(p => !q || p.prod.includes(q) || p.code.includes(q)), nCols = sum(prods, p => p.cols);
    const body = ui.menuTab === 'GAGGIA'
      ? `<div class="catalog">${RECIPES.map(r => { const ice = r.includes('ICE'), img = RIMG[r]; return `<div class="prod"><div class="ph ${img ? 'cover' : ''}" style="${img ? `background-image:url(assets/img/${img}.webp)` : ''}">${img ? '' : `<span class="tile-ic ${ice ? 'blue' : 'orange'}" style="width:52px;height:52px;border-radius:16px">${ic('cup', 26)}</span>`}</div>
          <div class="b"><b>${r.replace('(ICE)', '')}</b><span style="display:flex;gap:6px;align-items:center"><span class="pill plain ${ice ? 'brand' : 'orange'}">${ice ? 'ICE' : 'HOT'}</span>레시피 v7</span></div></div>`; }).join('')}</div>`
      : `<label class="field" style="max-width:320px;margin-bottom:12px">${ic('search', 16)}<input data-q="pq" value="${esc(ui.pq)}" placeholder="상품명 · 상품코드" style="width:100%"></label><div class="tbl-wrap catalog-t"><table><tr><th>상품</th><th>제조사</th><th>상품코드</th><th class="r">판매가</th><th class="r">배치 장비</th><th class="r">칼럼</th><th class="r">최대 적재량</th></tr>
          ${shown.map(p => `<tr><td><div class="idcell">${pimg(p.code) ? `<span class="thumb"><img src="${pimg(p.code)}" alt=""></span>` : `<span class="thumb none">${esc(short(p.prod).slice(0, 2))}</span>`}<div><b>${esc(short(p.prod))}</b></div></div></td><td class="muted">${esc(p.prod.match(/^([^)]*)\)/)?.[1] ?? '')}</td><td class="num">${p.code}</td>
            <td class="r num">${p.lo === p.hi ? won(p.lo) : `${won(p.lo)} ~ ${won(p.hi)}`}</td><td class="r num">${p.ms ? `${p.ms}대` : '<span class="pill plain off">칼럼 미배치</span>'}</td><td class="r num">${p.cols || '-'}</td><td class="r num">${p.cap || '-'}</td></tr>`).join('') || `<tr><td colspan="7">${emptyBox('검색 결과가 없습니다', '상품명 일부나 8자리 상품코드로 찾아 보세요')}</td></tr>`}</table></div>`;
    return `<div class="head"><div><h1>메뉴·상품·가격</h1><p>${ui.menuTab === 'GAGGIA' ? 'GAGGIA W100 레시피 25종 · 레시피는 공식 연동 후 장비로 배포' : `스마트멀티 칼럼 상품 · 벤딩고 칼럼 정보 실데이터 (조회 ${VGO_HM}) · 배치 장비가 많은 순`}</p></div>
      <div class="tools">${seg('menuTab', [['GAGGIA', 'GAGGIA 레시피'], ['멀티', '스마트멀티 상품']])}${ui.menuTab === 'GAGGIA' ? `<button class="btn" data-modal="recipe">${ic('down', 16)} 레시피 가져오기</button><button class="btn primary" data-cmd="전체|레시피 배포">${ic('send', 16)} 장비에 배포</button>` : `<button class="btn" data-modal="price">${ic('won', 16)} 일괄 가격 변경</button><button class="btn primary" data-modal="product">${ic('plus', 16)} 상품 등록</button>`}</div></div>
    ${ui.recipeDraft && ui.menuTab === 'GAGGIA' ? `<div class="banner">${ic('log', 16)}<span><b>레시피 v8 초안</b> · ${esc(ui.recipeDraft.file)}에서 ${ui.recipeDraft.n}종 가져옴 (새 메뉴 ${ui.recipeDraft.add}종) · 검토 후 「장비에 배포」로 반영됩니다</span></div>` : ''}
    ${card(ui.menuTab === 'GAGGIA' ? '레시피' : `상품 <span class="muted" style="font-size:13px">${num(prods.length)}종 · 칼럼 ${num(nCols)}개 · 스마트멀티 ${MACHINES.filter(m => !isG(m)).length}대</span>`, body)}`;
  },

  users() {
    return `<div class="head"><div><h1>계정·권한</h1><p>관리자는 전체, 현장매니저는 담당 장소의 장비만 봅니다</p></div><div class="tools"><button class="btn primary" data-modal="user">${ic('plus', 16)} 계정 추가</button></div></div>
    ${flush('계정', `<table><tr><th>사용자</th><th>권한</th><th>지점</th><th>담당 장소</th><th>장비</th><th></th></tr>
      ${USERS.map(u => `<tr class="${u.active === false ? 'off-row' : ''}"><td><div class="idcell"><span class="avatar">${esc(u.name[0])}</span><div><b>${esc(u.name)}</b><span>${esc(u.id)}</span></div></div></td>
        <td>${u.role === 'admin' ? '<span class="pill plain brand">관리자</span>' : '<span class="pill plain ok">현장매니저</span>'}${u.active === false ? ' <span class="pill off">사용 중지</span>' : ''}</td><td>${esc(u.branch)}</td>
        <td style="white-space:normal">${u.sites ? (u.sites.length > 6 ? `${u.sites.slice(0, 5).map(s => `<span class="pill plain off" style="margin:2px">${esc(SITES[s].name)}</span>`).join('')}<span class="muted"> 외 ${u.sites.length - 5}곳</span>` : u.sites.map(s => `<span class="pill plain off" style="margin:2px">${esc(SITES[s].name)}</span>`).join('')) : '<span class="muted">전체</span>'}</td>
        <td class="num">${u.sites ? MACHINES.filter(m => u.sites.includes(m.site)).length : MACHINES.length}대</td><td><button class="btn sm" data-modal="user|${esc(u.id)}">수정</button></td></tr>`).join('')}</table>`)}
    ${flush('권한 표', `<table><tr><th>기능</th><th>관리자</th><th>현장매니저</th></tr>${[['조회 범위', '전 지점 · 전 장비', '담당 장소 장비'], ['원격 명령 (재부팅·장애 초기화·판매 중지)', '가능', '불가'], ['레시피·상품·가격 변경', '가능', '불가'],
      ['보충·세척·장애 조치 기록', '조회', '가능'], ['알람 확인', '전체', '담당 장비'], ['매출', '전체 · 정산', '담당 장비 당일'], ['계정·담당 배정', '가능', '불가']].map(r => `<tr><td><b style="font-weight:600">${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>`)}`;
  },

  security() {
    const days = [...Array(7)].map((_, k) => { const d = new Date(Date.now() - k * 864e5); return `${d.getMonth() + 1}/${d.getDate()}`; });
    const sec = [['lock', '관리자 2단계 인증', 'OTP 앱 필수 · 현장매니저는 선택', 'ok', '적용'], ['timer', '세션 만료', '30분 무활동 시 자동 로그아웃', 'ok', '적용'],
      ['shield', '로그인 실패 잠금', '5회 실패 시 15분 잠금 · 관리자 알림', 'ok', '적용'], ['pin', '관리자 접속 IP 제한', '본사·지점 고정 IP만 허용', 'warn', '등록 2곳'],
      ['user', '비밀번호 정책', '10자 이상 · 90일 변경 · 이전 3개 재사용 금지', 'ok', '적용'], ['wifi', '장비 인증 토큰', '장비마다 개별 발급 · 분실 시 즉시 폐기', 'off', '연동 후'],
      ['log', '감사 로그 보관', '수정·삭제 불가 · 1년 보관', 'ok', '적용']];
    return `<div class="head"><div><h1>보안·백업</h1><p>서버 운영 기준 · 데이터와 계정을 지키는 설정과 백업 현황</p></div><div class="tools"><button class="btn" data-export="backup">${ic('down', 16)} 백업 보고서</button><button class="btn primary" data-backup>${ic('refill', 16)} 지금 백업</button></div></div>
    <div class="summary"><div><b class="num" style="color:var(--good-ink)">${ui.backupAt ?? '03:00'}</b><span>마지막 백업 · 성공</span></div><div><b class="num">30<small class="muted"> 일</small></b><span>일 백업 보관 (월 백업 12개월)</span></div>
      <div><b class="num">2<small class="muted"> 곳</small></b><span>서버 + 원격 보관소 (암호화)</span></div><div><b class="num">11/28</b><span>마지막 복구 훈련 · 42분</span></div></div>
    <div class="row c-1-1">
      ${flush('보안 설정', `<div class="secl">${sec.map(([i, k, v, s, tag]) => `<div><span class="k">${ic(i, 16)}</span><div><b>${k}</b><span>${v}</span></div><span class="pill ${s}">${tag}</span></div>`).join('')}</div>`)}
      ${flush('백업 이력', `<div class="tbl-wrap"><table><tr><th>일시</th><th>종류</th><th class="r">크기</th><th>보관 위치</th><th>결과</th></tr>
        ${days.map((d, k) => `<tr><td class="num">${d} 03:00</td><td>${k === 6 ? '전체 + 복구 검증' : '전체'}</td><td class="r num">${(1.82 - k * 0.03).toFixed(2)} GB</td><td>서버 · 원격 보관소</td><td><span class="pill ok">성공</span></td></tr>`).join('')}</table></div>
        <p class="note" style="margin:0 20px 16px">${ic('clock', 14)} 매일 03:00 전체 백업 + 1시간마다 변경분 백업. 사고 시 최대 1시간 이내 데이터로 4시간 안에 복구하는 것을 목표로 합니다.</p>`)}
    </div>
    ${card('보호 대상과 방법', `<div class="protect">${[['서버 접속', 'HTTPS(TLS 1.3)만 허용, 관리 포트는 외부 차단'], ['계정·비밀번호', '서버에서만 확인, 비밀번호는 복호화 불가 해시로 저장'],
      ['권한', '화면이 아니라 서버가 요청마다 관리자·담당 장소를 검사'], ['외부 전산 연결', 'PVMS·벤딩고 접속정보는 서버 비밀 저장소에만, 브라우저로 내려보내지 않음'],
      ['장비 연결', '장비별 인증 토큰 + 암호화 통신, 등록되지 않은 장비 거부'], ['백업 파일', '암호화 후 다른 장소에 보관, 매월 실제 복구 훈련']].map(([k, v]) => `<div><b>${k}</b><span>${v}</span></div>`).join('')}</div>
      <p class="note">${ic('shield', 14)} 현재 화면은 데모입니다. 표시된 설정은 서버 구축 시 기본값으로 적용할 항목입니다.</p>`)}`;
  },

  audit() {
    return `<div class="head"><div><h1>감사 로그</h1><p>로그인 · 원격 명령 · 가격/레시피 변경 · 보충 기록을 모두 남깁니다</p></div><div class="tools"><button class="btn" data-export="audit">${ic('down', 16)} 내보내기</button></div></div>
    ${flush('활동', `<div class="tl">${AUDIT.map(([t, who, id, what, icon]) => `<div class="it"><span class="muted num">${t}</span><span class="k">${ic(icon, 15)}</span><div><b style="font-weight:600">${esc(what)}</b><div class="muted">${who} · ${id}</div></div></div>`).join('')}</div>`)}`;
  },
};

function drawer() {
  const m = M(ui.open); if (!m) return '';
  const admin = ui.user.role === 'admin', ms = ALARMS.filter(a => a.id === m.id);
  return `<div class="scrim" data-close></div><aside class="drawer ${isG(m) ? '' : 'wide'}">
    <div class="dh">${thumb(m)}<div><h2>${m.id} ${pill(m.status)}</h2><div class="muted" style="margin-top:4px;font-size:13px">${isG(m) ? 'GAGGIA GS MasterBrew W100' : '스마트멀티 VendinGO-10C'} · ${esc(site(m).name)} · ${site(m).branch} · PVMS 「${esc(m.pvmsName)}」 ${m.pvms}</div></div><button class="iconbtn" data-close>${ic('x', 18)}</button></div>
    <div class="dbody">
      <div class="facts"><div><span>${ic('won', 13)}오늘 매출 · ${SNAP_HM}까지</span><b class="num">${won(m.sales)}</b></div><div><span>${ic('cup', 13)}오늘 판매</span><b class="num">${m.sold}건</b></div>
        ${isG(m) ? `<div><span>${ic('refill', 13)}마지막 세척</span><b>${m.cleaned}</b></div>` : `<div><span>${ic('grid', 13)}판매 가능</span><b class="num">${m.stock.length - outs(m).length}/${m.stock.length}칸</b></div>`}
        <div><span>${ic(m.status === 'off' ? 'wifi' : 'clock', 13)}마지막 통신</span><b>${m.seen}</b></div></div>
      ${card('최근 14일 매출', stackChart(SD.slice(-14).map(dayLabel), [{ name: isG(m) ? 'GAGGIA' : '스마트멀티', color: `var(--series-${isG(m) ? 1 : 2})`, values: m.daily.slice(-14).map(d => d[1]) }], 200), `<span class="muted">${SD.length}일 합계 ${won(periodSum(m, 0, LAST))} · ${num(periodSum(m, 0, LAST, 0))}건</span>`)}
      ${card(isG(m) ? '많이 팔린 메뉴' : '많이 팔린 상품', rank(menuTop([m], 0, LAST).slice(0, 5)), `<span class="muted">최근 ${SD.length}일 · PVMS</span>`)}
      ${card(isG(m) ? '재료 잔량' : '진열·재고', isG(m) ? cans(m, !admin) : syncBar(m, admin) + planogram(m, { canFill: !admin }), admin ? '' : `<span class="muted">${isG(m) ? '용기별' : '칸을 눌러'} 가득 채움 기록</span>`)}
      ${flush('최근 알람', `<div class="feed">${ms.map(evRow).join('') || '<p class="muted" style="padding:4px 20px 16px">최근 알람이 없습니다</p>'}</div>`)}
      ${card(admin ? '원격 명령' : '현장 처리', `<div class="actions">${admin
        ? [['power', '재부팅'], ['refill', '장애 초기화'], ['stop', '판매 중지'], ['send', isG(m) ? '레시피 배포' : '가격 배포']].map(([i, c]) => `<button class="btn" data-cmd="${m.id}|${c}">${ic(i, 16)} ${c}</button>`).join('')
        : [['check', isG(m) ? '세척 완료' : '유통기한 점검 완료'], ['wrench', '장애 조치 보고']].map(([i, c]) => `<button class="btn" data-done="${m.id}|${c}">${ic(i, 16)} ${c}</button>`).join('') + `<label class="btn">${ic('camera', 16)} 사진 첨부<input type="file" accept="image/*" capture="environment" data-photo="${m.id}" hidden></label>`}</div>
        ${admin ? `<p class="note">${ic('shield', 14)} 공식 장비 API 연동 전까지 원격 명령은 감사 로그에만 기록하고 실행하지 않습니다.</p>` : ''}`)}
      ${card('장비 정보', `<div class="kv">${[['모델', isG(m) ? 'GAGGIA GS MasterBrew W100 (EW100)' : '스마트멀티 VendinGO-10C'], ['PVMS 설치위치', `${m.pvms} · ${m.pvmsName}`], ['거래처 · 지점', `${site(m).client} · ${site(m).branch}`],
        ['담당', managerOf(m.site)?.name ?? '미배정'], ['설치일', `${m.installed} (DEMO)`], ['통신', `LTE 라우터 · 마지막 수신 ${m.seen}`], ['소프트웨어', m.fw], isG(m) ? ['세척', `일일 자동세척 · 마지막 ${m.cleaned}`] : ['칼럼 동기화', `PVMS · 오늘 ${m.synced}`]]
        .map(([k, v]) => `<span>${k}</span><b>${esc(v)}</b>`).join('')}</div>`)}
      ${flush('이력', `<div class="tl">${[...AUDIT.filter(a => a[2] === m.id).map(([t, who, , what, icon]) => ({ t, icon, what, who: USERS.find(u => u.id === who)?.name ?? who })),
        ...ms.map(a => ({ t: a.t, icon: a.icon, what: `알람 발생: ${a.title}${a.ack ? ' → 확인됨' : ''}`, who: '시스템' }))]
        .sort((x, y) => (y.t.startsWith('어제') ? '0' : '1' + y.t).localeCompare(x.t.startsWith('어제') ? '0' : '1' + x.t)).map(e => `<div class="it"><span class="muted num">${e.t}</span><span class="k">${ic(e.icon, 15)}</span><div><b style="font-weight:600">${esc(e.what)}</b><div class="muted">${esc(e.who)}</div></div></div>`).join('') || '<p class="muted" style="padding:4px 20px 16px">기록이 없습니다</p>'}</div>`)}
    </div></aside>`;
}

/* ───────── 내보내기 ───────── */
const machineList = () => scope().filter(m => (ui.status === '전체' || STATUS[m.status] === ui.status) && (!ui.q || [m.id, site(m).name, site(m).branch, managerOf(m.site)?.name].join(' ').toLowerCase().includes(ui.q.toLowerCase())));
const backups = () => [...Array(7)].map((_, k) => { const d = new Date(Date.now() - k * 864e5); return [`${d.getMonth() + 1}/${d.getDate()} 03:00`, k === 6 ? '전체 + 복구 검증' : '전체', `${(1.82 - k * 0.03).toFixed(2)} GB`, '서버 · 원격 보관소', '성공']; });
function pickList(ms) {
  const step = u => (u === '개' ? 10 : 100);
  return ms.map(m => ({ m, items: isG(m)
    ? m.stock.filter(s => s.pct < 40).map(s => { const q = Math.ceil((s.cap * (100 - s.pct)) / 100 / step(s.unit)) * step(s.unit); return { name: s.name, q, unit: s.unit, txt: `${num(q)}${s.unit}` }; })
    : m.stock.filter(s => s.pct < 40 || s.exp <= 3).map(s => s.exp <= 3 && s.pct >= 40 ? { name: s.short, q: s.qty, unit: '개', txt: `${s.qty}개 교체`, col: s.col } : { name: s.short, q: s.cap - s.qty, unit: '개', txt: `${s.cap - s.qty}개${s.exp <= 3 ? ' · 교체' : ''}`, col: s.col }) }))
    .filter(x => x.items.length).sort((a, b) => site(a.m).branch.localeCompare(site(b.m).branch, 'ko') || site(a.m).name.localeCompare(site(b.m).name, 'ko'));
}
const loadOf = L => [...L.flatMap(x => x.items).reduce((acc, it) => acc.set(it.name + '|' + it.unit, (acc.get(it.name + '|' + it.unit) || 0) + it.q), new Map())].map(([k, q]) => [...k.split('|'), q]).sort((a, b) => a[0].localeCompare(b[0], 'ko'));
const EXPORTS = {
  machines: () => csv('장비현황', [['장비', '모델', '지점', '거래처', '설치장소', 'PVMS 코드', 'PVMS 등록명', '상태', '담당', '오늘 판매', '오늘 매출', '마지막 통신'],
    ...machineList().map(m => [m.id, MODEL[m.model].label, site(m).branch, site(m).client, site(m).name, m.pvms, m.pvmsName, STATUS[m.status], managerOf(m.site)?.name ?? '', m.sold, m.sales, m.seen])]),
  sales: () => { const ms = scope(), p = salesPeriod(ms);
    csv(`매출_${p.today ? '오늘' : p.labels[0] + '-' + p.labels.at(-1)}`, [[p.today ? '구분' : '날짜', ...p.series.map(s => s.name), '합계'], ...p.labels.map((l, i) => [l, ...p.series.map(s => s.values[i]), sum(p.series, s => s.values[i])]),
      [], ['장비', '지점', '설치장소', 'PVMS 코드', '판매', '매출'], ...ms.map(m => [m.id, site(m).branch, site(m).name, m.pvms, periodSum(m, p.a, p.b, 0), periodSum(m, p.a, p.b)])]); },
  report: () => { const ms = scope();
    csv(`운영리포트_${scopeName()}`, [['지점', '장비', '모델', '설치장소', '상태', '미처리 알람', '보충 필요', '품절 칼럼', '유통기한 D-3', '오늘 판매', '오늘 매출'],
      ...ms.map(m => [site(m).branch, m.id, MODEL[m.model].label, site(m).name, STATUS[m.status], openIn([m]).length, needs(m).length, outs(m).length, exps(m).length, m.sold, m.sales]),
      ['합계', `${ms.length}대`, '', '', '', openIn(ms).length, sum(ms, m => needs(m).length), sum(ms, m => outs(m).length), sum(ms, m => exps(m).length), sum(ms, m => m.sold), sum(ms, m => m.sales)]]); },
  audit: () => csv('감사로그', [['시각', '사용자', '장비', '내용'], ...AUDIT.map(a => a.slice(0, 4))]),
  backup: () => csv('백업보고서', [['일시', '종류', '크기', '보관 위치', '결과'], ...backups()]),
  pick: () => { const L = pickList(scope());
    csv('보충경로표', [['순서', '지점', '장비', '설치장소', '재료·상품', '칼럼', '수량'], ...L.flatMap((x, i) => x.items.map(it => [i + 1, site(x.m).branch, x.m.id, site(x.m).name, it.name, it.col ?? '', it.txt])),
      [], ['상차 합계', '', '', '', '품목', '단위', '수량'], ...loadOf(L).map(([n, u, q]) => ['', '', '', '', n, u, q])]); },
};

/* ───────── 입력 창(모달) ───────── */
const fld = (label, html, hint = '') => `<label class="mf"><span>${label}</span>${html}${hint ? `<small>${hint}</small>` : ''}</label>`;
const inp = (name, attrs = '') => `<input name="${name}" value="${esc(ui.modal[name] ?? '')}" autocomplete="off" ${attrs}>`;
const sel = (name, opts, re = false) => `<select name="${name}" ${re ? 'data-re' : ''}>${opts.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}" ${String(ui.modal[name]) === String(v) ? 'selected' : ''}>${esc(t)}</option>`; }).join('')}</select>`;
const checks = (name, opts) => `<div class="chips">${opts.map(([v, t]) => `<label class="chip"><input type="checkbox" data-arr="${name}" data-re value="${esc(v)}" ${ui.modal[name].includes(v) ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>`;
const foot = (ok = '저장', off = false, left = '') => `${left}<span style="flex:1"></span><button type="button" class="btn" data-mclose>취소</button><button class="btn primary" ${off ? 'disabled' : ''}>${ok}</button>`;
const shell = (title, sub, body, ft, wide = false) => `<div class="scrim mscrim" data-mclose></div><div class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-label="${title}">
  <form id="mform" novalidate><header><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button type="button" class="iconbtn" data-mclose title="닫기">${ic('x', 18)}</button></header>
  <div class="mb">${body}</div>${ui.modal.err ? `<div class="err" role="alert">${ic('alert', 15)} ${esc(ui.modal.err)}</div>` : ''}<footer>${ft}</footer></form></div>`;

const MODAL_OPEN = {
  user: id => { const u = USERS.find(x => x.id === id); return u ? { edit: u.id, name: u.name, id: u.id, role: u.role, branch: u.role === 'admin' ? '대구지점' : u.branch, sites: [...(u.sites || [])], active: u.active !== false }
    : { name: '', id: '', role: 'manager', branch: ui.branch === '전체' ? '대구지점' : ui.branch, sites: [], active: true }; },
  machine: () => ({ model: ui.model === '멀티' ? '멀티' : 'GAGGIA', pvms: '', pvmsName: '', siteKey: '', client: '', siteName: '' }),
  task: () => ({ mid: (scope().find(m => m.id === ui.open) || scope()[0]).id, type: '보충', detail: '' }),
  rule: k => { const r = RULES[k]; return r ? { edit: +k, name: r.name, target: r.target, lv: r.lv, ch: [...r.ch], to: [...r.to] } : { name: '', target: 'GAGGIA', lv: 'warning', ch: ['웹', '앱 푸시'], to: ['담당 매니저'] }; },
  recipe: () => ({ file: '', rows: null }),
  price: () => ({ code: '전체', mode: 'plus', val: 100 }),
  product: () => ({ code: '', prod: '', price: 1500 }),
  pick: () => ({}),
};
const MODAL = {
  user() {
    const f = ui.modal, sitesIn = Object.entries(SITES).filter(([, s]) => s.branch === f.branch), mgr = f.role === 'manager';
    return shell(f.edit ? '계정 수정' : '계정 추가', f.edit ? `${esc(f.edit)} · 아이디는 바꿀 수 없습니다` : '현장매니저는 고른 설치장소의 장비만 봅니다',
      `<div class="mgrid">${fld('이름', inp('name', 'maxlength="20"'))}${fld('아이디', inp('id', `maxlength="20" ${f.edit ? 'readonly' : ''}`), f.edit ? '' : '영문 소문자·숫자·_ 3~20자')}
        ${fld('권한', sel('role', [['manager', '현장매니저'], ['admin', '관리자']], true))}${mgr ? fld('지점', sel('branch', BRANCHES.map(b => b[0]), true)) : fld('조회 범위', '<input value="전 지점 · 전 장비" readonly>')}</div>
      ${mgr ? fld(`담당 설치장소 <em>${f.sites.length}곳 선택</em>`, sitesIn.length ? checks('sites', sitesIn.map(([k, s]) => { const o = managerOf(k); return [k, `${s.name} · ${MACHINES.filter(m => m.site === k).length}대${o && o.id !== f.edit ? ` · 현재 ${o.name}` : ''}`]; })) : '<p class="muted">이 지점에는 관제 중인 설치장소가 없습니다</p>') : ''}
      ${f.edit && f.edit !== ui.user.id ? `<label class="chk-row"><input type="checkbox" name="active" ${f.active ? 'checked' : ''}><span><b>계정 사용</b><small>끄면 로그인이 막히고, 지금까지의 기록은 그대로 남습니다</small></span></label>` : ''}
      ${f.edit ? '' : `<p class="note">${ic('lock', 14)} 임시 비밀번호가 발급되고 첫 로그인 때 바꾸도록 안내됩니다 (DEMO 비밀번호 1234)</p>`}`, foot(f.edit ? '저장' : '계정 만들기'));
  },
  machine() {
    const f = ui.modal, br = BRANCHES.find(b => b[2] === f.pvms.slice(0, 4)), sitesIn = br ? Object.entries(SITES).filter(([, s]) => s.branch === br[0]) : [];
    return shell('장비 등록', 'PVMS 설치위치 코드로 지점을 찾아 연결합니다',
      `<div class="mgrid">${fld('모델', sel('model', [['GAGGIA', 'GAGGIA W100 (EW100)'], ['멀티', '스마트멀티 VendinGO-10C']]))}
        ${fld('PVMS 설치위치 코드', inp('pvms', 'inputmode="numeric" maxlength="12" placeholder="예: 003303590009" data-re'), br ? `<b class="ok-ink">→ ${br[0]}</b> (앞 4자리 ${br[2]})` : '12자리 숫자 · 앞 4자리가 지점 코드')}
        ${fld('PVMS 등록명', inp('pvmsName', 'maxlength="40" placeholder="예: 북카페:가찌아"'))}
        ${fld('설치장소', sel('siteKey', [['', br ? '선택하세요' : '코드를 먼저 입력하세요'], ...sitesIn.map(([k, s]) => [k, s.name]), ...(br ? [['new', '+ 새 설치장소']] : [])], true))}
        ${f.siteKey === 'new' ? fld('거래처', inp('client', 'maxlength="30" placeholder="예: 계명대 명교생활관"')) + fld('설치장소 이름', inp('siteName', 'maxlength="40" placeholder="예: 계명대 명교생활관 1층 로비"')) : ''}</div>
      <p class="note">${ic('wifi', 14)} 등록하면 「연결 대기」로 추가됩니다. 장비 앱이 발급된 인증 토큰으로 처음 접속하면 관제가 시작됩니다.</p>`, foot('등록'));
  },
  task() {
    const f = ui.modal, m = M(f.mid);
    return shell('작업 지시', '담당 현장매니저의 「오늘 할 일」에 바로 올라갑니다',
      `<div class="mgrid">${fld('장비', sel('mid', scope().map(x => [x.id, `${x.id} · ${site(x).name}`]), true))}${fld('종류', sel('type', Object.keys(TTYPE)))}</div>
      ${fld('내용', `<textarea name="detail" rows="3" maxlength="200" placeholder="예: 원두 HOT 보충, 추출부 점검">${esc(ui.modal.detail)}</textarea>`)}
      <p class="note">${ic('user', 14)} 받는 사람 <b>${esc(managerOf(m.site)?.name ?? '미배정')}</b> · ${site(m).branch} · ${esc(site(m).name)}</p>`, foot('지시 보내기'));
  },
  rule() {
    const f = ui.modal, edit = f.edit != null;
    return shell(edit ? '알람 규칙 수정' : '알람 규칙 추가', '조건이 맞으면 고른 채널로 받는 사람에게 알립니다',
      `<div class="mgrid">${fld('규칙 이름', inp('name', 'maxlength="40" placeholder="예: 원두 잔량 20% 미만"'))}${fld('대상', sel('target', ['GAGGIA', '스마트멀티', '공통']))}${fld('등급', sel('lv', [['critical', '긴급'], ['serious', '주의'], ['warning', '경고']]))}</div>
      ${fld('알림 채널', checks('ch', CHANNELS.map(c => [c, c])))}${fld('받는 사람', checks('to', TO.map(c => [c, c])))}
      <p class="note">${ic('bell', 14)} 카카오 알림톡·문자는 발신 프로필 등록 후 발송됩니다. 같은 장비의 같은 알람은 30분 안에 다시 보내지 않습니다.</p>`,
      foot(edit ? '저장' : '추가', false, edit ? `<button type="button" class="btn danger" data-rdel="${f.edit}">${ic('x', 15)} 규칙 삭제</button>` : ''));
  },
  recipe() {
    const f = ui.modal;
    return shell('레시피 가져오기', 'CSV 또는 JSON · 첫 열(또는 name 항목)이 메뉴 이름입니다',
      `<label class="drop">${ic('down', 22)}<b>${f.file ? esc(f.file) : '파일 선택'}</b><span>.csv · .json · 최대 1MB</span><input type="file" accept=".csv,.json,.txt" data-recipe hidden></label>
      ${f.rows ? `<div class="diff"><div><b class="num">${f.rows.length}</b><span>가져온 메뉴</span></div><div><b class="num" style="color:var(--good-ink)">${f.add.length}</b><span>새 메뉴</span></div><div><b class="num">${f.rows.length - f.add.length}</b><span>기존 메뉴</span></div><div><b class="num" style="color:var(--crit-ink)">${f.gone.length}</b><span>파일에 없는 기존 메뉴</span></div></div>
        ${f.add.length ? `<p class="muted">새 메뉴: ${f.add.slice(0, 8).map(esc).join(', ')}${f.add.length > 8 ? ` 외 ${f.add.length - 8}종` : ''}</p>` : ''}${f.gone.length ? `<p class="muted">빠지는 메뉴: ${f.gone.slice(0, 8).map(esc).join(', ')}${f.gone.length > 8 ? ` 외 ${f.gone.length - 8}종` : ''}</p>` : ''}` : ''}
      <p class="note">${ic('shield', 14)} 가져온 레시피는 바로 장비로 가지 않고 v8 초안으로 저장됩니다. 검토 후 「장비에 배포」로 반영하세요.</p>`, foot('초안으로 저장', !f.rows));
  },
  price() {
    const f = ui.modal, prods = catalog().filter(p => p.cols), hit = slotsOf(f.code), next = priceNext(f), kinds = prods.filter(p => f.code === '전체' || p.code === f.code);
    return shell('일괄 가격 변경', '스마트멀티 칼럼 가격 · 변경 요청은 PVMS·장비 배포 대기로 올라갑니다',
      `<div class="mgrid">${fld('상품', sel('code', [['전체', `전체 상품 (${prods.length}종)`], ...prods.map(p => [p.code, `${short(p.prod) || p.prod} · ${p.code}`])], true))}${fld('방식', sel('mode', [['plus', '올리기'], ['minus', '내리기'], ['set', '이 가격으로']], true))}
        ${fld('금액(원)', inp('val', 'type="number" min="0" max="50000" step="100" data-re'), '100원 단위 · 입력 후 다른 곳을 누르면 미리보기가 바뀝니다')}</div>
      <div class="tbl-wrap"><table><tr><th>상품</th><th class="r">칼럼</th><th class="r">현재</th><th class="r">변경 후</th></tr>${kinds.slice(0, 6).map(p => `<tr><td>${esc(short(p.prod) || p.prod)}</td><td class="r muted">${p.cols}칸</td><td class="r">${p.lo === p.hi ? won(p.lo) : `${won(p.lo)}~${won(p.hi)}`}</td><td class="r"><b>${p.lo === p.hi ? won(next(p.lo)) : `${won(next(p.lo))}~${won(next(p.hi))}`}</b></td></tr>`).join('')}</table></div>
      <p class="muted">${kinds.length}종 · ${num(hit.length)}칼럼 · 스마트멀티 ${new Set(hit.map(x => x.m)).size}대${kinds.length > 6 ? ` · 미리보기 6종` : ''}</p>`, foot('변경 요청'));
  },
  product() {
    return shell('상품 등록', '등록한 상품은 「칼럼 미배치」로 추가되고, 진열도에서 칼럼에 배치합니다',
      `<div class="mgrid">${fld('상품코드', inp('code', 'inputmode="numeric" maxlength="8" placeholder="8자리 숫자"'), 'PVMS 상품코드와 같게')}${fld('판매가(원)', inp('price', 'type="number" min="100" max="10000" step="100"'))}</div>
      ${fld('상품명', inp('prod', 'maxlength="40" placeholder="제조사)상품명 용량 · 예: 롯데)칠성사이다355ml"'))}`, foot('등록'));
  },
  pick() {
    const L = pickList(scope()), load = loadOf(L);
    return shell('보충 경로표', `${esc(scopeName())} · ${today} · 잔량 40% 미만·유통기한 D-3 기준 · 방문 ${L.length}대`, L.length ? `<div class="pick">
      <section><h3>${ic('box', 16)} 상차 목록 <span class="muted">${load.length}품목</span></h3><table>${load.map(([n, u, q]) => `<tr><td>${esc(n)}</td><td class="r num"><b>${num(q)}</b>${u}</td></tr>`).join('')}</table></section>
      <section><h3>${ic('route', 16)} 방문 순서 <span class="muted">지점 · 설치장소 순</span></h3><ol class="route">${L.map(x => `<li><div><b>${x.m.id}</b> ${esc(site(x.m).name)}<span class="muted"> · ${site(x.m).branch}${x.m.status === 'ok' ? '' : ` · ${STATUS[x.m.status]}`}</span></div>
        <p>${x.items.map(it => `${it.col ? `<span class="muted">${it.col}</span> ` : ''}${esc(it.name)} <b>${it.txt}</b>`).join('<i>·</i>')}</p></li>`).join('')}</ol></section></div>` : emptyBox('보충할 장비가 없습니다', '모든 장비의 잔량이 40% 이상입니다'),
      `<span style="flex:1"></span><button type="button" class="btn" data-export="pick" ${L.length ? '' : 'disabled'}>${ic('down', 16)} 엑셀</button><button type="button" class="btn primary" data-print ${L.length ? '' : 'disabled'}>${ic('log', 16)} 인쇄</button>`, true);
  },
};
const priceNext = f => { const v = Math.round(+f.val || 0); return x => (f.mode === 'set' ? v : x + (f.mode === 'plus' ? v : -v)); };
const modal = () => (ui.modal && ui.user?.role === 'admin' ? MODAL[ui.modal.k]() : '');

// 저장: 잘못된 값이면 메시지를 돌려주고, 맞으면 반영 후 null
const SAVE = {
  user(f) {
    const name = f.name.trim(), id = f.id.trim(), mgr = f.role === 'manager', sites = mgr ? f.sites.filter(s => SITES[s]?.branch === f.branch) : null;
    if (!name) return '이름을 입력하세요';
    if (!f.edit && !/^[a-z0-9_]{3,20}$/.test(id)) return '아이디는 영문 소문자·숫자·_ 3~20자입니다';
    if (!f.edit && USERS.some(u => u.id === id)) return '이미 있는 아이디입니다';
    if (f.edit === ui.user.id && f.role !== ui.user.role) return '본인 계정의 권한은 바꿀 수 없습니다';
    if (mgr && !sites.length) return '담당 설치장소를 1곳 이상 고르세요';
    const rec = { name, role: f.role, branch: mgr ? f.branch : '전체', sites: sites || undefined, active: f.edit === ui.user.id ? true : f.active };
    if (!mgr) delete rec.sites;
    if (!USERS.some(u => u.role === 'admin' && u.active !== false && u.id !== f.edit) && (rec.role !== 'admin' || !rec.active)) return '사용 중인 관리자가 1명 이상 있어야 합니다';
    if (f.edit) { const u = USERS.find(x => x.id === f.edit); if (!mgr) delete u.sites; Object.assign(u, rec); if (u.id === ui.user.id) { ui.user = publicUser(u); } log(ui.user.id, '—', `계정 수정: ${u.id} (${u.name})`, 'users'); toast(`${u.name} 계정을 저장했습니다`); }
    else { USERS.push({ id, pw: '1234', ...rec }); log(ui.user.id, '—', `계정 추가: ${id} (${name})`, 'users'); toast(`${name} 계정을 만들었습니다`); }
  },
  machine(f) {
    const br = BRANCHES.find(b => b[2] === f.pvms.slice(0, 4));
    if (!/^\d{12}$/.test(f.pvms)) return 'PVMS 설치위치 코드는 12자리 숫자입니다';
    if (!br) return `코드 앞 4자리(${f.pvms.slice(0, 4)})에 맞는 지점이 없습니다`;
    if (MACHINES.some(m => m.pvms === f.pvms)) return `이미 등록된 코드입니다 (${MACHINES.find(m => m.pvms === f.pvms).id})`;
    if (!f.pvmsName.trim()) return 'PVMS 등록명을 입력하세요';
    if (!f.siteKey) return '설치장소를 고르세요';
    if (f.siteKey === 'new' && (!f.client.trim() || !f.siteName.trim())) return '거래처와 설치장소 이름을 입력하세요';
    let key = f.siteKey;
    if (key === 'new') { let n = Object.keys(SITES).length + 1; while (SITES['S' + n]) n++; key = 'S' + n; SITES[key] = { client: f.client.trim(), name: f.siteName.trim(), branch: br[0] }; }
    const pre = f.model === 'GAGGIA' ? 'W100-' : 'SM-', no = Math.max(0, ...MACHINES.filter(m => m.id.startsWith(pre)).map(m => +m.id.slice(pre.length))) + 1, id = pre + String(no).padStart(3, '0');
    const m = mkMachine([id, f.model, key, 'new', f.pvms, f.pvmsName.trim()], MACHINES.length);
    attachSales(m);
    Object.assign(m, { seen: '연결 전', cleaned: isG(m) ? '기록 없음' : null, synced: isG(m) ? null : '등록 대기' });
    m.stock.forEach(s => { s.pct = 100; if ('qty' in s) s.qty = s.cap; });
    MACHINES.push(m); log(ui.user.id, id, `장비 등록: PVMS ${f.pvms} · ${SITES[key].name}`, 'plus'); toast(`${id}를 ${br[0]}에 등록했습니다 · 연결 대기${managerOf(key) ? '' : ' · 담당은 계정·권한에서 배정하세요'}`);
  },
  task(f) {
    if (!f.detail.trim()) return '작업 내용을 입력하세요';
    const m = M(f.mid); TASKS.push({ no: Math.max(0, ...TASKS.map(t => t.no)) + 1, id: m.id, type: f.type, detail: f.detail.trim(), state: '대기', who: managerOf(m.site)?.name ?? '미배정' });
    log(ui.user.id, m.id, `작업 지시 생성: ${f.type}`, 'send'); toast(`${m.id} ${f.type} 작업을 ${managerOf(m.site)?.name ?? '미배정'}님에게 보냈습니다`);
  },
  rule(f) {
    if (!f.name.trim()) return '규칙 이름을 입력하세요';
    if (!f.ch.length) return '알림 채널을 1개 이상 고르세요';
    if (!f.to.length) return '받는 사람을 1명 이상 고르세요';
    const r = { name: f.name.trim(), target: f.target, lv: f.lv, ch: CHANNELS.filter(c => f.ch.includes(c)), to: TO.filter(c => f.to.includes(c)) };
    if (f.edit != null) Object.assign(RULES[f.edit], r); else RULES.push({ ...r, on: true });
    log(ui.user.id, '—', `알람 규칙 ${f.edit != null ? '수정' : '추가'}: ${r.name}`, 'bell'); toast(`알람 규칙 「${r.name}」 저장`);
  },
  recipe(f) {
    if (!f.rows) return '파일을 먼저 고르세요';
    ui.recipeDraft = { file: f.file, n: f.rows.length, add: f.add.length };
    log(ui.user.id, '전체', `레시피 v8 초안 등록: ${f.file} (${f.rows.length}종)`, 'log'); toast('레시피 v8 초안으로 저장했습니다');
  },
  price(f) {
    const v = Math.round(+f.val || 0), next = priceNext(f), hit = slotsOf(f.code);
    if (!v || v % 100) return '금액은 100원 단위로 입력하세요';
    if (!hit.length) return '칼럼에 배치된 상품이 없습니다';
    if (hit.some(x => next(x.s.price) < 100 || next(x.s.price) > 50000)) return '바뀐 가격이 100원~50,000원 범위를 벗어나는 칼럼이 있습니다';
    const codes = new Set(hit.map(x => x.s.code));
    hit.forEach(x => (x.s.price = next(x.s.price)));
    log(ui.user.id, '전체', `가격 변경 요청: ${f.code === '전체' ? '전체 상품' : short(hit[0].s.prod)} ${hit.length}칼럼 → 배포 대기`, 'won'); toast(`${codes.size}종 ${num(hit.length)}칼럼 가격 변경 요청 · 배포 대기`);
  },
  product(f) {
    const price = Math.round(+f.price || 0), prod = f.prod.trim();
    if (!/^\d{8}$/.test(f.code)) return '상품코드는 8자리 숫자입니다';
    if (catalog().some(p => p.code === f.code)) return '이미 등록된 상품코드입니다';
    if (!prod) return '상품명을 입력하세요';
    if (price < 100 || price > 50000 || price % 100) return '판매가는 100원 단위, 100원~50,000원입니다';
    EXTRA_PRODUCTS.push({ code: f.code, prod, price }); log(ui.user.id, '—', `상품 등록: ${prod} (${f.code})`, 'plus'); toast(`${short(prod)} 상품을 등록했습니다`);
  },
};
function readRecipes(file) {
  if (file.size > 1048576) { ui.modal.err = '1MB 이하 파일만 가져올 수 있습니다'; render(); return; }
  file.text().then(t => {
    let names;
    try {
      names = /\.json$/i.test(file.name) ? [].concat(JSON.parse(t)).map(x => (typeof x === 'string' ? x : x?.name ?? x?.메뉴)) : t.split(/\r?\n/).map(l => l.split(/[,\t]/)[0].replace(/^"|"$/g, ''));
    } catch { ui.modal = { ...ui.modal, err: 'JSON 형식이 올바르지 않습니다', rows: null, file: file.name }; render(); return; }
    const rows = [...new Set(names.map(x => String(x ?? '').trim()).filter(x => x && x.length <= 40 && !/^(name|메뉴|메뉴명)$/i.test(x)))].slice(0, 200);
    ui.modal = rows.length ? { ...ui.modal, err: '', file: file.name, rows, add: rows.filter(r => !RECIPES.includes(r)), gone: RECIPES.filter(r => !rows.includes(r)) } : { ...ui.modal, err: '파일에서 메뉴 이름을 찾지 못했습니다', rows: null, file: file.name };
    render();
  });
}

function adminView(page) {
  const nOpen = openIn(scope()).length, cur = ADMIN_NAV.find(n => n[0] === page) || ADMIN_NAV[1];
  return `<div class="shell"><nav class="side"><div class="brand"><img src="assets/img/logo-white.png" alt="EasternWells"></div><div class="sidetag">통합 웹관제 · GAGGIA & 스마트멀티</div>
    ${ADMIN_NAV.map(n => n.length === 1 ? `<div class="grp">${n[0]}</div>` : `<a href="#/admin/${n[0]}" class="${n[0] === cur[0] ? 'on' : ''}">${ic(n[2], 18)}${n[1]}${n[0] === 'alarms' && nOpen ? `<span class="cnt">${nOpen}</span>` : ''}</a>`).join('')}
    <div class="me" style="margin-top:28px"><span class="avatar">${esc(ui.user.name[0])}</span><div><b>${esc(ui.user.name)}</b><span>관리자 · ${esc(ui.user.branch)}</span></div><button data-logout title="로그아웃">${ic('out', 18)}</button></div>
  </nav><div class="main"><header class="top"><div class="crumb">${ic(cur[2], 16)} 관제 <span>/</span> <b>${cur[1]}</b></div>
    ${ui.branch !== '전체' ? `<span class="scopechip">${ic('pin', 14)}<b>${esc(ui.branch)}</b> 기준으로 보는 중<button data-set="branch" data-v="전체" title="전국 보기">${ic('x', 13)}</button></span>` : ''}
    <label class="field search">${ic('search', 16)}<input data-gq placeholder="장비 · 장소 · 지점 · 담당자"><span class="kbd">Enter</span></label>
    <span class="demo-tag" title="매출은 PVMS 실데이터, 장비 상태·재고·알람은 예시">상태·재고 DEMO</span><span class="live"><i></i>PVMS ${dayLabel(SD[LAST])} ${SNAP_HM} 기준</span>
    <a class="iconbtn" href="#/admin/alarms" title="알람">${ic('bell', 18)}${nOpen ? '<span class="dot"></span>' : ''}</a></header>
  <main class="page">${(ADMIN[cur[0]] || ADMIN.dash)()}</main></div></div>${drawer()}${modal()}`;
}

/* ───────── 현장매니저 (모바일 우선) ───────── */
const MGR_NAV = [['today', '오늘', 'home'], ['machines', '내 장비', 'machine'], ['alarms', '알람', 'bell'], ['sales', '매출', 'chart']];
const MGR = {
  today(ms) {
    const ts = TASKS.filter(t => ms.includes(M(t.id))).sort((a, b) => (a.state === '완료') - (b.state === '완료'));
    const open = ALARMS.filter(a => !a.ack && ms.includes(M(a.id)));
    return `<div class="msum"><div><b>${ms.length}</b><span>담당 장비</span></div><div><b class="red">${ms.filter(m => m.status === 'err' || m.status === 'off').length}</b><span>장애·끊김</span></div>
      <div><b>${open.length}</b><span>미처리 알람</span></div><div><b>${ts.filter(t => t.state !== '완료').length}</b><span>남은 할 일</span></div></div>
    ${open.filter(a => a.lv === 'critical').map(a => `<section class="card" style="border-color:#f5c2c2;background:linear-gradient(180deg,#fff,#fff7f7)"><div class="feed">${evRow(a)}</div></section>`).join('')}
    ${flush('오늘 할 일', ts.map(t => { const m = M(t.id), [tl, ti] = TTYPE[t.type]; return `<div class="todo ${t.state === '완료' ? 'done' : ''}">${thumb(m)}
      <div><b>${t.id} ${t.type === '세척' ? `<span class="pill plain brand">${t.type}</span>` : `<span class="lv ${tl}">${t.type}</span>`}</b><p>${esc(t.detail)}<br>${ic('pin', 12).replace('class="i"', 'class="i" style="display:inline;vertical-align:-1px"')} ${esc(site(m).name)}</p></div>
      <button class="chk" ${t.state === '완료' ? 'disabled' : `data-task="${t.no}"`} title="완료">${ic('check', 18, 2.2)}</button></div>`; }).join(''), `<span class="muted">방문 순서</span>`)}`;
  },
  machines(ms) {
    return ms.map(m => `<section class="card"><div class="mm">${thumb(m)}<div><b style="font-size:16px;display:flex;gap:6px;align-items:center">${m.id} ${pill(m.status)}</b><div class="muted" style="margin-top:4px">${esc(site(m).name)} · ${isG(m) ? 'GAGGIA' : '스마트멀티'} · ${m.seen}</div></div>
      <div class="low">${[...m.stock].sort((a, b) => a.pct - b.pct).slice(0, 3).map(s => `<div><span>${esc(s.name)}</span><span class="bar"><i class="${s.qty === 0 ? 'critical' : tone(s.pct)}-f" style="width:${Math.max(s.pct, 3)}%"></i></span><b class="num" style="text-align:right;font-size:12px">${s.qty === 0 ? '품절' : lowLabel(m, s)}</b></div>`).join('')}</div>
      <button class="btn primary go" data-open="${m.id}">${isG(m) ? '재료 확인 · 보충 기록' : '진열도 열기 · 보충 기록'} ${ic('chev', 16)}</button></div></section>`).join('');
  },
  alarms(ms) {
    const list = ALARMS.filter(a => ms.includes(M(a.id)));
    return flush('내 장비 알람', `<div class="feed">${list.map(evRow).join('') || '<p class="muted" style="padding:20px">알람이 없습니다</p>'}</div>`);
  },
  sales(ms) {
    return `<div class="msum" style="grid-template-columns:1fr 1fr"><div><b class="num">${won(sum(ms, m => m.sales))}</b><span>오늘 매출</span></div><div><b class="num">${sum(ms, m => m.sold)}건</b><span>오늘 판매</span></div></div>
    ${flush('장비별 오늘 매출', `<table>${ms.map(m => `<tr><td><div class="idcell">${thumb(m)}<div><b>${m.id}</b><span>${esc(site(m).name)}</span></div></div></td><td class="r">${m.sold}건<div class="muted">${won(m.sales)}</div></td></tr>`).join('')}</table>`)}
    <p class="muted" style="text-align:center">담당 장비의 당일 매출만 표시됩니다 · PVMS ${SNAP_HM} 기준</p>`;
  },
};

function managerView(page) {
  const ms = MACHINES.filter(m => ui.user.sites.includes(m.site)), cur = MGR_NAV.find(n => n[0] === page) || MGR_NAV[0];
  const open = ALARMS.filter(a => !a.ack && ms.includes(M(a.id))).length;
  const h = new Date().getHours(), hi = h < 11 ? '좋은 아침이에요' : h < 17 ? '오늘도 힘내세요' : '수고 많으셨어요';
  return `<div class="mob"><header class="mhead"><div class="tp"><img src="assets/img/logo-white.png" alt="EasternWells"><span class="demo-tag" style="margin-left:8px">DEMO</span><button data-logout title="로그아웃">${ic('out', 18)}</button></div>
    <h1>${hi}, ${esc(ui.user.name)}님</h1><p>${today} · ${esc(ui.user.branch)} · 담당 ${ui.user.sites.length}곳</p></header>
    <div class="mbody">${MGR[cur[0]](ms)}</div>
    <nav class="mnav">${MGR_NAV.map(([k, t, i]) => `<a href="#/m/${k}" class="${k === cur[0] ? 'on' : ''}">${ic(i, 20)}${t}${k === 'alarms' && open ? `<em>${open}</em>` : ''}</a>`).join('')}</nav></div>${drawer()}`;
}

/* ───────── 라우팅·이벤트 ───────── */
function render() {
  const [, area, page] = location.hash.split('/');
  const app = document.getElementById('app');
  document.getElementById('tip').hidden = true;   // 다시 그리면 가리키던 요소가 사라지므로 툴팁도 닫는다
  if (!ui.user) { if (area) ui.next = location.hash; app.innerHTML = loginView(); return; }
  const want = ui.user.role === 'admin' ? 'admin' : 'm';
  if (area !== want) { location.hash = `#/${want}/${want === 'admin' ? 'dash' : 'today'}`; return; }   // 권한 밖 화면 차단
  const keep = ['.drawer', '.mlist', '.modal .mb'].map(q => document.querySelector(q)?.scrollTop), hadModal = !!document.querySelector('.modal'), prev = document.querySelector('.drawer');
  app.innerHTML = want === 'admin' ? adminView(page) : managerView(page);
  const d = document.querySelector('.drawer');
  if (prev && d) { d.classList.add('still'); d.previousElementSibling.classList.add('still'); }   // 다시 그릴 때 패널 위치·애니메이션 유지
  ['.drawer', '.mlist', '.modal .mb'].forEach((q, k) => { const el = document.querySelector(q); if (el && keep[k] != null) el.scrollTop = keep[k]; });
  const mo = document.querySelector('.modal');
  if (mo) { if (hadModal) mo.classList.add('still'), mo.previousElementSibling.classList.add('still'); else mo.querySelector('input:not([readonly]):not([type=hidden]):not([type=file]),select,textarea')?.focus(); }
}
function toast(msg) {
  const t = document.getElementById('toast'); t.innerHTML = ic('check', 16, 2.2) + esc(msg); t.hidden = false;
  clearTimeout(toast.h); toast.h = setTimeout(() => (t.hidden = true), 2400);
}

document.addEventListener('submit', e => {
  if (e.target.matches('#mform')) {
    e.preventDefault();
    const err = SAVE[ui.modal.k]?.(ui.modal);
    if (err) ui.modal.err = err; else ui.modal = null;
    return render();
  }
  if (!e.target.matches('#loginForm')) return;
  e.preventDefault();
  const f = new FormData(e.target), u = USERS.find(x => x.id === f.get('uid') && x.pw === f.get('pw'));
  const err = !u ? '아이디 또는 비밀번호가 맞지 않습니다.' : u.active === false ? '사용 중지된 계정입니다. 관리자에게 문의하세요.' : (u.role === 'admin') !== (ui.loginRole === 'admin') ? '이 계정은 다른 모드의 계정입니다. 위에서 모드를 바꿔 주세요.' : '';
  if (err) { document.getElementById('loginErr').textContent = err; return; }
  ui.user = publicUser(u); sessionStorage.setItem('ew_user', JSON.stringify({ id: u.id })); log(u.id, '—', '로그인', 'user');
  const area = u.role === 'admin' ? '#/admin/' : '#/m/', next = ui.next?.startsWith(area) ? ui.next : '';
  ui.next = null; location.hash = next; render();
});
document.addEventListener('click', e => {
  const el = e.target.closest('[data-role],[data-demo],[data-set],[data-open],[data-close],[data-ack],[data-cmd],[data-fill],[data-done],[data-task],[data-assign],[data-sel],[data-logout],[data-branch],[data-sync],[data-backup],[data-modal],[data-mclose],[data-export],[data-rule],[data-rdel],[data-print]');
  if (!el || el.disabled) return;
  const d = el.dataset;
  if ('demo' in d) { const [u, p] = d.demo.split('|'), f = document.getElementById('loginForm'); f.elements.uid.value = u; f.elements.pw.value = p; return; }
  if ('print' in d) { window.print(); return; }
  if ('role' in d) { const f = document.getElementById('loginForm'), uid = f.elements.uid.value; ui.loginRole = d.role; render(); document.getElementById('loginForm').elements.uid.value = uid; return; }
  if ('open' in d) { e.preventDefault(); ui.open = d.open; }
  else if ('modal' in d) { const [k, arg] = d.modal.split('|'); ui.modal = { k, ...MODAL_OPEN[k](arg), err: '' }; }
  else if ('mclose' in d) ui.modal = null;
  else if ('export' in d) EXPORTS[d.export]();
  else if ('rule' in d) { const r = RULES[d.rule]; r.on = !r.on; log(ui.user.id, '—', `알람 규칙 ${r.on ? '켬' : '끔'}: ${r.name}`, 'bell'); toast(`「${r.name}」 ${r.on ? '사용' : '사용 안 함'}`); }
  else if ('rdel' in d) { const [r] = RULES.splice(+d.rdel, 1); ui.modal = null; log(ui.user.id, '—', `알람 규칙 삭제: ${r.name}`, 'bell'); toast(`알람 규칙 「${r.name}」 삭제`); }
  else if ('set' in d) ui[d.set] = d.v;
  else if ('sel' in d) ui.stockSel = d.sel;
  else if ('branch' in d) { ui.branch = d.branch; location.hash = '#/admin/dash'; toast(`${d.branch} 기준으로 봅니다`); }
  else if ('close' in d) ui.open = null;
  else if ('ack' in d) { const a = ALARMS[d.ack]; a.ack = true; log(ui.user.id, a.id, `알람 확인: ${a.title}`, 'check'); toast(`${a.id} ${a.title} 확인 처리`); }
  else if ('assign' in d) {
    const a = ALARMS.find(x => x.id === d.assign && !x.ack), who = managerOf(M(d.assign).site)?.name ?? '미배정';
    if (TASKS.some(t => t.id === d.assign && t.type === '장애' && t.state !== '완료')) toast(`${d.assign}에는 이미 처리 중인 장애 작업이 있습니다`);
    else { TASKS.push({ no: Math.max(0, ...TASKS.map(t => t.no)) + 1, id: d.assign, type: '장애', detail: a ? `${a.title} · ${a.msg}` : '현장 확인', state: '대기', who }); log(ui.user.id, d.assign, '작업 지시 생성: 장애', 'send'); toast(`${d.assign} 작업 지시를 ${who}님에게 보냈습니다`); }
  }
  else if ('backup' in d) { ui.backupAt = now(); log(ui.user.id, '—', '수동 백업 실행', 'refill'); toast('백업을 시작했습니다 (데모)'); }
  else if ('sync' in d) { const m = M(d.sync); m.synced = now(); m.layoutCheck = null; ALARMS.filter(a => a.id === m.id && a.title === '칼럼 변경 감지').forEach(a => (a.ack = true)); log(ui.user.id, m.id, '벤딩고 칼럼 정보 동기화 · 배치 확인 완료', 'refill'); toast(`${m.id} 칼럼 상품·가격을 벤딩고에서 다시 불러왔습니다`); }
  else if ('cmd' in d) { const [id, c] = d.cmd.split('|'); log(ui.user.id, id, `원격 ${c} 요청 → 차단(공식 연동 전)`, 'shield'); toast(`${c}: 공식 연동 전이라 감사 로그에만 기록했습니다`); }
  else if ('fill' in d) {
    const [id, i] = d.fill.split('|'), m = M(id), s = m.stock[i]; if (isG(m)) s.pct = 100; else { s.qty = s.cap; s.pct = 100; }
    log(ui.user.id, id, `보충 기록: ${s.name} 가득 채움`, 'refill');
    if (!needs(m).length && !outs(m).length) {   // 부족한 칸이 없어지면 재고 알람·보충 작업도 함께 닫는다
      ALARMS.filter(a => a.id === id && !a.ack && (a.title === '재료 부족' || a.title === '칼럼 품절')).forEach(a => (a.ack = true));
      TASKS.filter(t => t.id === id && t.type === '보충' && t.state !== '완료').forEach(t => (t.state = '완료'));
      if (m.status === 'warn') m.status = 'ok';
      toast(`${s.name} 가득 채움 · ${id} 보충 완료`);
    } else toast(`${s.name} 가득 채움 기록`);
  }
  else if ('done' in d) { const [id, c] = d.done.split('|'); log(ui.user.id, id, c, 'check'); if (c === '세척 완료') { M(id).cleaned = `오늘 ${now()}`; TASKS.filter(t => t.id === id && t.type === '세척').forEach(t => (t.state = '완료')); } toast(`${c} 기록했습니다`); }
  else if ('task' in d) { const t = TASKS.find(x => x.no == d.task); t.state = '완료'; log(ui.user.id, t.id, `${t.type} 완료`, 'check'); toast(`${t.id} ${t.type} 완료`); }
  else if ('logout' in d) { sessionStorage.removeItem('ew_user'); ui.user = null; Object.assign(ui, DEFAULTS()); location.hash = ''; }
  render();
});
function onQuery(e) {
  const t = e.target;
  if (!('q' in t.dataset) || e.isComposing) return;   // 한글 조합 중에는 다시 그리지 않는다
  const k = t.dataset.q || 'q', pos = t.selectionStart; ui[k] = t.value; render();
  const q = document.querySelector(`[data-q="${t.dataset.q}"]`); q.focus(); q.setSelectionRange(pos, pos);
}
document.addEventListener('input', e => {
  const t = e.target;
  if (ui.modal && t.closest('#mform') && t.name && t.type !== 'checkbox' && t.type !== 'file') { ui.modal[t.name] = t.value; return; }
  onQuery(e);
});
document.addEventListener('compositionend', onQuery);
document.addEventListener('change', e => {
  const t = e.target, d = t.dataset;
  if (ui.modal && t.closest('#mform')) {
    if ('recipe' in d) { if (t.files[0]) readRecipes(t.files[0]); return; }
    if ('arr' in d) { const a = ui.modal[d.arr]; t.checked ? a.push(t.value) : a.splice(a.indexOf(t.value), 1); }
    else if (t.type === 'checkbox') ui.modal[t.name] = t.checked;
    else if (t.name) { ui.modal[t.name] = t.value; if (t.name === 'branch') ui.modal.sites = []; }
    if ('re' in d) render();
    return;
  }
  if ('photo' in d && t.files[0]) { const f = t.files[0]; log(ui.user.id, d.photo, `사진 첨부: ${f.name} (${Math.max(1, Math.round(f.size / 1024))}KB)`, 'camera'); toast('사진을 첨부했습니다'); return render(); }
  if ('pick' in d && t.value) { ui[d.pick] = t.value; render(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && (ui.modal || ui.open)) { if (ui.modal) ui.modal = null; else ui.open = null; render(); }
  if (e.key === 'Enter' && !e.isComposing && 'gq' in (e.target.dataset || {})) {   // 지점 이름이면 그 지점으로 좁히고, 아니면 장비 검색
    const v = e.target.value.trim(), hits = v.length < 2 ? [] : BRANCHES.filter(([n]) => n === v || n === v + '지점' || n.startsWith(v));
    const b = hits.find(([n]) => n === v || n === v + '지점') || (hits.length === 1 ? hits[0] : null);
    if (b) { ui.branch = b[0]; ui.q = ''; location.hash = '#/admin/dash'; toast(`${b[0]} 기준으로 봅니다`); }
    else { ui.q = v; ui.model = ui.branch = ui.status = '전체'; location.hash = '#/admin/machines'; }
    render();
  }
});
document.addEventListener('mousemove', e => {
  const tip = document.getElementById('tip'), t = e.target.closest('[data-tip]');
  tip.hidden = !t; if (!t) return;
  tip.textContent = t.dataset.tip;
  const x = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8), y = Math.min(e.clientY + 16, innerHeight - tip.offsetHeight - 8);
  tip.style.left = x + 'px'; tip.style.top = y + 'px';
});
addEventListener('hashchange', () => { ui.open = null; ui.modal = null; render(); });
render();
