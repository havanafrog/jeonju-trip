export const DAYS = [
  { date: "25", day: "금요일", items: [["18:59", "전주역 도착"], ["20:00", "저녁"], ["21:00", "전동성당, 풍남문 야경"]] },
  { date: "26", day: "토요일", items: [["10:00", "경기전"], ["12:00", "점심"], ["13:30", "오목대, 자만벽화마을"], ["15:30", "전주난장"], ["18:00", "저녁"], ["19:30", "전라감영 야경"]] },
  { date: "27", day: "일요일", items: [["10:30", "객사길 산책"], ["12:30", "점심"], ["15:30", "터미널로 이동"], ["16:20", "수원행 버스"]] },
];

export type Place = {
  id: number; name: string; what: string; price?: string; hours?: string;
  closed?: "금" | "일"; insta?: string; lat: number; lng: number;
};
type Category = { key: string; label: string; groups: { title: string; places: Place[] }[] };

export const CATEGORIES: Category[] = [
  { key: "food", label: "맛집", groups: [
    { title: "국밥, 비빔밥", places: [
      { id: 26615208, name: "왱이콩나물국밥", what: "콩나물국밥", price: "9,000", hours: "07:00–21:00", lat: 35.81828668, lng: 127.14917875 },
      { id: 14594702, name: "현대옥 남부시장점", what: "콩나물국밥", price: "9,000", hours: "06:00–14:00", lat: 35.81242091, lng: 127.14654653 },
      { id: 10186580, name: "조점례남문피순대", what: "순대국밥", price: "10,000", hours: "06:00–22:00", lat: 35.81262498, lng: 127.14696847 },
      { id: 8629568, name: "한국집", what: "전주비빔밥", price: "15,000", hours: "09:30–21:00, 16–17시 준비", lat: 35.81651689, lng: 127.14822714 },
    ] },
    { title: "고기, 곱창, 꼬치", places: [
      { id: 265761785, name: "온담 전주본점", what: "숯불 직각목살 150g", price: "15,000", hours: "금 16–22시, 토일 12–22시", lat: 35.81515697, lng: 127.13988148 },
      { id: 824885252, insta: "haeyooldam", name: "해율담", what: "가로막살 140g, 우설", price: "18,000", hours: "12:00–22:30", lat: 35.82014014, lng: 127.1480701 },
      { id: 115366555, insta: "mongyoudo_gaeksa_official", name: "몽유도", what: "저온숙성 삼겹살 180g", price: "16,000", hours: "16:00–24:00", lat: 35.8184008, lng: 127.14048914 },
      { id: 510187950, insta: "thesquareofyouth8070", name: "다가돈생갈비", what: "숯불 생갈비 200g", price: "16,000", hours: "11:30–22:00", lat: 35.81610841, lng: 127.14319831 },
      { id: 1695067832, insta: "jinsu_gobchang_official", name: "진수곱창", what: "소곱창구이 180g", price: "18,000", hours: "17:00–01:00", lat: 35.82006514, lng: 127.13840284 },
      { id: 617255113, name: "미토", what: "야끼토리 12종", price: "24,000", hours: "17:00–03:00", lat: 35.81981661, lng: 127.13977235 },
      { id: 1356521083, name: "금암생돈구이", what: "생오겹살 160g, 호텔 근처", price: "17,000", hours: "17:00–23:30", closed: "일", lat: 35.83654225, lng: 127.13007279 },
    ] },
    { title: "면, 양식", places: [
      { id: 15482458, insta: "veteran_1977", name: "베테랑", what: "칼국수", price: "10,000", hours: "09:00–20:00", lat: 35.81345582, lng: 127.15143028 },
      { id: 8858319, name: "노벨반점", what: "물짜장", price: "9,000", hours: "11:30–18:00", lat: 35.81366317, lng: 127.14404481 },
      { id: 8182866, name: "계수나무짬뽕", what: "물짜장", price: "10,000", hours: "10:00–21:00, 15:30–16:30 준비", lat: 35.817742, lng: 127.14871187 },
      { id: 1997359611, insta: "radi.ant_", name: "라디앙뜨", what: "쉬림프김치필라프", price: "16,000", hours: "11:30–21:30, 15–17시 준비", lat: 35.81617217, lng: 127.14110155 },
    ] },
  ] },
  { key: "cafe", label: "카페", groups: [
    { title: "한옥마을 전망", places: [
      { id: 1091339070, insta: "masirange", name: "마시랑게", what: "수묵화라떼", price: "7,500", hours: "10:30–21:00", lat: 35.81450631, lng: 127.14884747 },
      { id: 1595025887, insta: "jeonjucafe_official", name: "한옥마을 전망대카페", what: "흑임자카페라떼", price: "7,800", hours: "09:00–23:00", lat: 35.8177715, lng: 127.15391715 },
    ] },
    { title: "한옥, 찻집", places: [
      { id: 902174089, insta: "cafechakyung", name: "차경", what: "차경커피", price: "6,800", hours: "10:30–20:00, 토 21:00까지", lat: 35.8167283, lng: 127.1507106 },
      { id: 8771337, insta: "gyodong_tea", name: "교동다원", what: "황차", price: "8,000", hours: "11:00–19:00", lat: 35.81421089, lng: 127.15299852 },
      { id: 8678642, insta: "haengwon_cafe", name: "행원", what: "쌍화차", price: "9,000", hours: "11:00–18:00, 토 19:00까지", lat: 35.8144231, lng: 127.14762131 },
      { id: 12146320, name: "외할머니솜씨", what: "흑임자팥빙수", price: "11,000", hours: "11:00–21:00, 금 20:30까지", lat: 35.81273583, lng: 127.15204743 },
    ] },
    { title: "객리단길, 디저트", places: [
      { id: 1118951922, insta: "lastweek.jeonju", name: "라스트위크", what: "아메리카노", price: "5,000", hours: "12:00–22:00", lat: 35.81467343, lng: 127.14484222 },
      { id: 428128630, insta: "notrick_coffee", name: "노트릭", what: "크림더블샷", price: "6,000", hours: "12:00–22:00", lat: 35.82076205, lng: 127.14053313 },
      { id: 397006979, insta: "hongsigoong_main_store", name: "홍시궁 객리단길본점", what: "홍시눈꽃빙수", price: "17,800", hours: "12:00–22:30, 일 11:00부터", lat: 35.82041233, lng: 127.13823192 },
    ] },
  ] },
  { key: "snack", label: "간식", groups: [
    { title: "인스타에서 찾은 곳", places: [
      { id: 974369556, insta: "jeonju_is", name: "전주는전주", what: "보석 육회 김밥", price: "32,900", hours: "11:00–23:00", lat: 35.81426708, lng: 127.15132559 },
      { id: 1143995276, insta: "jeonju_momandtart", name: "맘앤타르트", what: "에그타르트", price: "3,700", lat: 35.81447199, lng: 127.14890494 },
      { id: 1560971440, insta: "crust.bakehouse", name: "크러스트", what: "피스타치오 페이스트리", hours: "11:00–18:00", lat: 35.81882238, lng: 127.14066693 },
      { id: 632974400, insta: "3rddrawer.bakeshop", name: "세번째서랍", what: "휘낭시에, 바스크치즈케이크", hours: "10:00–19:30, 일 16시까지", lat: 35.81468706, lng: 127.14400129 },
      { id: 1945343232, insta: "butterbook.kr", name: "버터북 전주점", what: "크림 도넛", hours: "12:00–21:30", lat: 35.82013226, lng: 127.1395981 },
    ] },
    { title: "전날 저녁에 사둘 아침거리", places: [
      { id: 23831237, insta: "pnb1951", name: "PNB풍년제과 전주역점", what: "초코소라빵, 초코파이", hours: "08:00–21:30", lat: 35.84886748, lng: 127.16021175 },
      { id: 1075792125, insta: "last_coupe", name: "라스트쿠프", what: "소금빵, 잠봉뵈르", price: "2,500", hours: "11:00–19:00", lat: 35.81686715, lng: 127.14177445 },
      { id: 659037852, name: "맛있는찹쌀꽈배기", what: "꽈배기", price: "1,000", lat: 35.83435794, lng: 127.13305312 },
      { id: 752664409, name: "CU 금암파크점", what: "우유, 요거트, 과일", hours: "24시간", lat: 35.83492546, lng: 127.13084269 },
    ] },
    { title: "전주에서 먹어볼 것", places: [
      { id: 2080836007, name: "천년누리 전주빵", what: "전주비빔빵", price: "3,500", hours: "10:00–19:00", lat: 35.81595999, lng: 127.15248402 },
      { id: 21272064, insta: "pnb1951", name: "PNB풍년제과 한옥마을점", what: "수제 초코파이", price: "1,900", hours: "08:30–21:30", lat: 35.81456808, lng: 127.15277348 },
      { id: 15658928, name: "길거리야", what: "바게트버거", hours: "09:30–21:00", lat: 35.81395647, lng: 127.15107383 },
      { id: 139631773, name: "교동고로케", what: "전주비빔밥 고로케", price: "3,500", hours: "09:30–21:00", lat: 35.81381583, lng: 127.15110344 },
    ] },
    { title: "들고 먹는 간식", places: [
      { id: 264171486, name: "문꼬치문강정", what: "치즈 문강정", price: "9,500", hours: "금 12–20시, 토 11–22시, 일 11–21시", lat: 35.81679569, lng: 127.15230193 },
      { id: 26539065, insta: "ozzang_company", name: "오짱", what: "통오징어튀김", price: "15,000", hours: "금 11–21시, 토 10:30–22시, 일 10:30–21:30", lat: 35.81464477, lng: 127.15199464 },
      { id: 252826570, name: "만년닭강정", what: "닭강정 (중)", price: "18,000", hours: "10:00–22:00, 금 11–21시", lat: 35.81433674, lng: 127.1518325 },
      { id: 1995219127, name: "교동육전", what: "소고기 육전", price: "13,000", hours: "10:00–22:00", lat: 35.81441222, lng: 127.1520119 },
    ] },
    { title: "달달한 것", places: [
      { id: 393810597, insta: "tenwonbread_official", name: "전주교동십원빵", what: "우유치즈 십원빵", price: "4,000", hours: "10:00–22:00", lat: 35.81486503, lng: 127.15242771 },
      { id: 624750936, insta: "daldang.jeonju", name: "달당", what: "통귤 과일떡", price: "3,500", hours: "11:00–19:00", lat: 35.81442204, lng: 127.15279975 },
      { id: 1947204233, name: "풍남문찹쌀씨앗호떡", what: "씨앗호떡", price: "1,500", hours: "09:30–22:00, 일 21시까지", lat: 35.8139221, lng: 127.14754403 },
    ] },
  ] },
  { key: "beer", label: "맥주", groups: [
    { title: "가맥 (가게맥주)", places: [
      { id: 15476950, name: "전일갑오", what: "연탄불 황태", price: "13,000", hours: "15:00–01:00", closed: "일", lat: 35.8202099, lng: 127.1499647 },
      { id: 9460051, name: "초원편의점", what: "황태, 계란말이", price: "14,000", hours: "12:00–24:00", lat: 35.81524936, lng: 127.14704745 },
      { id: 1857321758, name: "임실슈퍼가맥", what: "바삭한 먹태", price: "17,000", hours: "17:00–01:00", lat: 35.819056, lng: 127.15019491 },
    ] },
    { title: "수제맥주", places: [
      { id: 1838744355, insta: "nomadicbrewingco", name: "노매딕비어가든", what: "크림 에일", price: "5,000", hours: "15:00–24:00", lat: 35.81190408, lng: 127.152671 },
      { id: 1376623142, insta: "macrock_brewery", name: "맥락 브루어리", what: "한옥 브루어리 펍, 멕시칸푸틴", price: "16,000", hours: "금 15–24시, 토 12–24시, 일 12–23시", lat: 35.81492947, lng: 127.14174445 },
      { id: 1016114830, insta: "nomadicbrewingco", name: "노매딕 비어템플", what: "수제맥주 여러 종류", hours: "17:00–24:00, 토 15:00–01:00", lat: 35.81665113, lng: 127.14380898 },
    ] },
    { title: "안주와 한잔", places: [
      { id: 1544371560, insta: "gong.vely", name: "다가양조장", what: "바지락술찜", price: "18,000", hours: "17:00–02:00", lat: 35.81687601, lng: 127.14036694 },
    ] },
  ] },
  { key: "sight", label: "볼거리", groups: [
    { title: "한옥마을", places: [
      { id: 10170551, name: "경기전", what: "태조 어진과 대나무숲", hours: "09:00–18:00", lat: 35.81537944, lng: 127.14972325 },
      { id: 12760599, name: "전동성당", what: "로마네스크풍 벽돌 성당", hours: "09:00–17:00", lat: 35.8133288, lng: 127.14922148 },
      { id: 8458699, name: "오목대", what: "한옥마을이 내려다보이는 언덕", hours: "종일", lat: 35.81438191, lng: 127.15458336 },
      { id: 26428896, name: "자만벽화마을", what: "오목대 건너편 벽화 골목", lat: 35.81379812, lng: 127.15718471 },
      { id: 8064969, name: "전주향교", what: "은행나무가 있는 옛 학교", hours: "10:00–17:00", lat: 35.81275813, lng: 127.15713398 },
      { id: 411730436, name: "전주난장", what: "옛 골목과 교실 체험관", hours: "10:00–19:00, 토 19:30까지", lat: 35.81853029, lng: 127.15255644 },
      { id: 27515464, insta: "hanboknam_korea", name: "한복남 한옥마을점", what: "한복 대여", lat: 35.81453254, lng: 127.15236511 },
    ] },
    { title: "저녁에", places: [
      { id: 349180210, name: "전라감영", what: "야간 산책", hours: "09:00–21:00", lat: 35.81621335, lng: 127.14586302 },
      { id: 27230960, name: "남부시장 야시장", what: "시장 먹거리", hours: "17:00–23:00", closed: "일", lat: 35.81298183, lng: 127.14701228 },
    ] },
    { title: "한옥마을 밖", places: [
      { id: 19357207, name: "객사길", what: "카페와 소품점 거리", lat: 35.8199463, lng: 127.14442687 },
      { id: 633061685, name: "완산벙커 더 스페이스", what: "크리스마스 전시, 27일까지", lat: 35.80638472, lng: 127.14241523 },
      { id: 392179500, name: "연화정도서관", what: "덕진공원 연못 위 한옥 도서관", hours: "10:00–19:00", closed: "금", lat: 35.84911457, lng: 127.12344032 },
    ] },
  ] },
  { key: "stay", label: "숙소", groups: [
    { title: "우리 숙소", places: [
      { id: 350639713, name: "호텔 리썸", what: "용산1길 17-4", hours: "25일부터 27일까지 2박", lat: 35.8350357, lng: 127.13140291 },
    ] },
  ] },
];

const ICONS: Record<string, string> = {
  food: "M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 22V2a5 5 0 0 0-5 5v8h5",
  cafe: "M6 2v2M10 2v2M14 2v2M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM17 8h1a4 4 0 0 1 0 8h-1",
  snack: "M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5M8.5 8.5v.01M16 15.5v.01M12 12v.01M11 17v.01M7 14v.01",
  beer: "M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8zM17 11h1a3 3 0 0 1 0 6h-1M9 12v6M13 12v6M5 8a3 3 0 0 1 1-5.5 4 4 0 0 1 6 0A3 3 0 0 1 17 8",
  sight: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  stay: "M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7",
  note: "M5 2h9l5 5v15H5zM9 12h6M9 16h6",
};
export const icon = (key: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[key]}"/></svg>`;

export const NOTES = [
  ["버스 타는 곳", "시외버스터미널. 고속버스터미널과 다른 건물"],
  ["버스 예매", "27일 16:20 운행 여부 예매 앱에서 확인"],
  ["일찍 닫는 곳", "현대옥 14시, 노벨반점 18시"],
  ["일요일 휴무", "전일갑오, 남부시장 야시장, 금암생돈구이"],
  ["25일 휴관", "연화정도서관"],
  ["영업시간", "12월 22~23일 카카오맵 기준. 가기 전에 한 번 더 확인"],
];
