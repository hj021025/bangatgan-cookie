// 방앗간쿠키집 (성남시 수정구 고등동) 매장 정보, 전체 메뉴(14종) 및 날씨·요일별 추천 로직

export const SHOP_INFO = {
  name: "방앗간쿠키집",
  englishName: "BANGATGAN COOKIE",
  tagline: "고소한 곡물과 버터가 천천히 익어가는 수정구의 작은 방앗간",
  district: "성남시 수정구 고등동",
  shortLocation: "성남시 수정구",
  address: "경기도 성남시 수정구 청계산로 686, 1층 143호 (고등동)",
  phone: "010-6453-2792",
  instagramHandle: "@bangatgan_cookie",
  instagramUrl: "https://www.instagram.com/bangatgan_cookie",
  naverMapUrl: "https://map.naver.com/p/search/%EB%B0%A9%EC%95%97%EA%B0%84%EC%BF%A0%ED%82%A4%EC%A7%91%20%EC%84%B1%EB%82%A8%EC%8B%9C%20%EC%88%98%EC%A0%95%EA%B5%AC",
  kakaoMapUrl: "https://map.kakao.com/?q=%EC%B2%AD%EA%B3%84%EC%82%B0%EB%A1%9C%20686%20%EB%B0%A9%EC%95%97%EA%B0%84%EC%BF%A0%ED%82%A4%EC%A7%91",
  // 성남시 수정구 고등동 (청계산로 686 인근) 좌표
  coords: {
    lat: 37.4285,
    lon: 127.0998,
  },
  hours: {
    weekdayOpen: 11,
    weekdayClose: 18,
    summary: "평일 11:00 – 18:00",
    closedNote: "토 · 일 주말 휴무 (변동 시 인스타그램 공지)",
  },
};

export const MENU_CATEGORIES = [
  { id: "financier", label: "휘낭시에", sub: "FINANCIER" },
  { id: "cookie", label: "사브레 · 쿠키", sub: "SABLÉ & COOKIE" },
  { id: "cake", label: "구움과자 · 케이크", sub: "BAKED & CAKE" },
];

export const MENU_ITEMS = [
  // 휘낭시에류 (6종)
  {
    id: "perilla-financier",
    name: "들깨 휘낭시에",
    english: "Perilla Seed Financier",
    price: 3000,
    priceText: "3,000원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "대표 · 추천",
    image: "./assets/perilla-financier.jpg",
    shortDesc: "들깨의 진한 고소함과 버터 풍미가 어우러진 방앗간의 대표 메뉴",
    story:
      "방앗간이라는 상호처럼 곡물 본연의 고소한 향을 담아낸 대표 휘낭시에입니다. 첫 방문이라면 가장 먼저 추천해 드리는 메뉴예요.",
    pairing: "따뜻한 아메리카노 · 보리차",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류·들깨 등)",
    notes: { nutty: 5, sweet: 3, crisp: 4 },
    bakerTip: "상온에서 천천히 음미하시면 들깨의 고소한 향이 한층 살아납니다.",
  },
  {
    id: "plain-financier",
    name: "플레인 휘낭시에",
    english: "Plain Financier",
    price: 2800,
    priceText: "2,800원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "기본",
    image: "./assets/hero-bakery.jpg",
    shortDesc: "버터와 아몬드의 담백하고 정석적인 풍미를 즐길 수 있는 기본 휘낭시에",
    story:
      "가장 기본이기에 재료 본연의 고소함에 집중한 플레인 휘낭시에입니다. 어느 음료와 곁들여도 부담 없이 어울립니다.",
    pairing: "아메리카노 · 라떼 · 홍차",
    allergens: "매장 확인 권장 (밀·달걀·우유·아몬드 등)",
    notes: { nutty: 4, sweet: 3, crisp: 5 },
    bakerTip: "들깨 휘낭시에와 함께 기본 맛으로 담아 가시기 좋아요.",
  },
  {
    id: "earlgrey-orange-financier",
    name: "얼그레이 오렌지 휘낭시에",
    english: "Earl Grey Orange Financier",
    price: 3000,
    priceText: "3,000원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "",
    image: "",
    shortDesc: "향긋한 얼그레이 홍차와 상큼한 오렌지 향이 어우러진 메뉴",
    story:
      "은은한 베르가못 홍차 향에 산뜻한 오렌지 풍미가 더해져 기분 전환이 필요한 오후에 잘 어울리는 휘낭시에입니다.",
    pairing: "아이스 아메리카노 · 얼그레이 티",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류 등)",
    notes: { nutty: 3, sweet: 3, crisp: 4 },
    bakerTip: "햇살 좋은 낮 시간에 산뜻한 티타임 간식으로 추천드려요.",
  },
  {
    id: "coffee-pecan-financier",
    name: "커피피칸 휘낭시에",
    english: "Coffee Pecan Financier",
    price: 3200,
    priceText: "3,200원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "",
    image: "",
    shortDesc: "은은한 커피 풍미와 고소하게 씹히는 피칸이 조화로운 휘낭시에",
    story:
      "커피 향과 견과류 피칸의 오독한 고소함이 만나 차분하고 묵직한 만족감을 주는 구움과자입니다.",
    pairing: "따뜻한 우유 · 카페라떼",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류·피칸 등)",
    notes: { nutty: 5, sweet: 3, crisp: 4 },
    bakerTip: "달지 않고 고소한 디저트를 좋아하시는 분들께 특히 잘 맞아요.",
  },
  {
    id: "matcha-macadamia-financier",
    name: "말차 마카다미아 휘낭시에",
    english: "Matcha Macadamia Financier",
    price: 3300,
    priceText: "3,300원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "",
    image: "",
    shortDesc: "진한 말차 반죽에 부드럽고 고소한 마카다미아를 더한 메뉴",
    story:
      "쌉싸름한 말차와 크리미한 마카다미아 너트가 조화를 이루는 색다른 조합의 휘낭시에입니다.",
    pairing: "아이스 아메리카노 · 우유",
    allergens: "매장 확인 권장 (밀·달걀·우유·마카다미아 등)",
    notes: { nutty: 4, sweet: 3, crisp: 4 },
    bakerTip: "말차 특유의 깔끔한 뒷맛 덕분에 식후 디저트로 좋습니다.",
  },
  {
    id: "salty-choco-financier",
    name: "솔티초코 휘낭시에",
    english: "Salty Chocolate Financier",
    price: 3500,
    priceText: "3,500원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "인기",
    image: "./assets/salty-choco-financier.jpg",
    shortDesc: "진한 초콜릿의 달콤함과 짭조름한 소금이 어우러진 단짠 메뉴",
    story:
      "깊은 초콜릿 풍미에 소금의 짭조름함이 포인트로 들어가 질리지 않고 깔끔하게 즐길 수 있는 인기 휘낭시에입니다.",
    pairing: "아메리카노 · 드립 커피",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류·대두 등)",
    notes: { nutty: 3, sweet: 5, crisp: 4 },
    bakerTip: "비 오는 날이나 당 충전이 필요한 오후에 가장 인기 있어요.",
  },

  // 사브레 및 쿠키류 (5종)
  {
    id: "black-sesame-sable",
    name: "흑임자 사브레",
    english: "Black Sesame Sablé",
    price: 2200,
    priceText: "2,200원",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "대표",
    image: "./assets/black-sesame-sable.jpg",
    shortDesc: "진한 흑임자의 고소함과 바삭하게 부서지는 식감의 대표 쿠키",
    story:
      "고소한 흑임자 풍미를 꽉 담아 구워내어 남녀노소 누구나 좋아하고 선물용으로도 많이 찾는 대표 사브레입니다.",
    pairing: "우유 · 카페라떼 · 호지차",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류·참깨 등)",
    notes: { nutty: 5, sweet: 2, crisp: 5 },
    bakerTip: "부담 없는 가격과 담백한 맛으로 여러 개씩 담아 가시는 손님이 많아요.",
  },
  {
    id: "matcha-sable",
    name: "말차 사브레",
    english: "Matcha Sablé",
    price: 2200,
    priceText: "2,200원",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "",
    image: "./assets/matcha-basque.jpg",
    shortDesc: "쌉싸름하고 깊은 말차 향이 기분 좋게 남는 바삭한 사브레",
    story:
      "과하지 않은 단맛과 산뜻한 말차 풍미가 조화를 이루는 바삭한 버터 사브레입니다.",
    pairing: "아이스 라떼 · 아메리카노",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류 등)",
    notes: { nutty: 3, sweet: 3, crisp: 5 },
    bakerTip: "흑임자·바닐라빈 사브레와 세트로 구성하면 색감도 예쁘고 선물하기 좋아요.",
  },
  {
    id: "vanillabean-sable",
    name: "바닐라빈 사브레",
    english: "Vanilla Bean Sablé",
    price: 2200,
    priceText: "2,200원",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "",
    image: "",
    shortDesc: "향긋한 바닐라빈과 고소한 버터가 어우러진 클래식 사브레",
    story:
      "은은한 바닐라 향이 입안 가득 퍼지는 담백한 기본 사브레로, 아이들 간식으로도 잘 어울립니다.",
    pairing: "따뜻한 우유 · 홍차 · 커피",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류 등)",
    notes: { nutty: 4, sweet: 3, crisp: 5 },
    bakerTip: "세 가지 사브레(흑임자·말차·바닐라빈)를 하나씩 맛보는 조합을 추천해요.",
  },
  {
    id: "choco-macadamia-cookie",
    name: "초코 마카다미아 쿠키",
    english: "Choco Macadamia Cookie",
    price: 4000,
    priceText: "4,000원",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "",
    image: "",
    shortDesc: "진한 초콜릿과 큼직한 마카다미아 식감이 살아있는 묵직한 쿠키",
    story:
      "달콤한 초콜릿과 고소한 마카다미아가 어우러져 한 개만 먹어도 든든한 만족감을 주는 수제 쿠키입니다.",
    pairing: "아메리카노 · 차가운 우유",
    allergens: "매장 확인 권장 (밀·달걀·우유·마카다미아·대두 등)",
    notes: { nutty: 4, sweet: 5, crisp: 3 },
    bakerTip: "당이 필요할 때 우유나 아메리카노와 함께 드시면 가장 맛있어요.",
  },
  {
    id: "caramel-sand-cookie",
    name: "수제 카라멜 샌드쿠키",
    english: "Handmade Caramel Sand Cookie",
    price: 3600,
    priceText: "3,600원",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "수제",
    image: "",
    shortDesc: "바삭한 쿠키 사이에 진한 수제 카라멜을 채워 넣은 샌드쿠키",
    story:
      "직접 만든 달콤하고 진한 카라멜의 풍미를 쿠키와 함께 즐길 수 있는 정성 가득한 메뉴입니다.",
    pairing: "아메리카노 · 홍차",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류 등)",
    notes: { nutty: 4, sweet: 5, crisp: 4 },
    bakerTip: "선물용 박스에 한두 개 함께 넣으면 구성감이 한결 풍성해져요.",
  },

  // 기타 구움과자 및 케이크 (3종)
  {
    id: "brownie",
    name: "브라우니",
    english: "Chocolate Brownie",
    price: 4000,
    priceText: "4,000원",
    category: "cake",
    categoryLabel: "구움과자 · 케이크",
    badge: "",
    image: "",
    shortDesc: "진하고 꾸덕한 초콜릿의 풍미를 가득 담은 브라우니",
    story:
      "진한 카카오의 묵직한 달콤함을 제대로 느끼고 싶을 때 선택하기 좋은 꾸덕한 브라우니입니다.",
    pairing: "따뜻한 아메리카노 · 우유",
    allergens: "매장 확인 권장 (밀·달걀·우유·대두 등)",
    notes: { nutty: 2, sweet: 5, crisp: 2 },
    bakerTip: "조금씩 잘라 커피와 함께 천천히 즐겨보세요.",
  },
  {
    id: "everything-florentin",
    name: "에브리띵 플로랑탱",
    english: "Everything Florentin",
    price: 3500,
    priceText: "3,500원",
    category: "cake",
    categoryLabel: "구움과자 · 케이크",
    badge: "",
    image: "",
    shortDesc: "카라멜라이징한 견과류와 바삭한 식감이 어우러진 플로랑탱",
    story:
      "다양한 재료의 고소함과 바삭한 카라멜 식감을 한 번에 느낄 수 있는 매력적인 구움과자입니다.",
    pairing: "드립 커피 · 아메리카노 · 차",
    allergens: "매장 확인 권장 (밀·우유·견과류 등)",
    notes: { nutty: 5, sweet: 4, crisp: 5 },
    bakerTip: "바삭하고 고소한 식감을 좋아하시는 분께 특히 추천드려요.",
  },
  {
    id: "basque-cheesecake",
    name: "바스크 치즈 케이크",
    english: "Basque Cheesecake",
    price: 6800,
    priceText: "6,800원",
    category: "cake",
    categoryLabel: "구움과자 · 케이크",
    badge: "케이크",
    image: "./assets/matcha-basque.jpg",
    shortDesc: "겉은 진하게 구워지고 속은 부드럽고 크리미한 바스크 치즈 케이크",
    story:
      "부드러운 크림치즈와 스모키한 캐러멜 향이 조화를 이루어 특별한 디저트가 필요할 때 찾기 좋은 메뉴입니다.",
    pairing: "아메리카노 · 루이보스 티",
    allergens: "매장 확인 권장 (달걀·우유 등)",
    notes: { nutty: 2, sweet: 4, crisp: 2 },
    bakerTip: "냉장 보관 후 드시기 전 잠시 꺼내두시면 한층 부드럽게 드실 수 있어요.",
  },
];

export const WEATHER_THEMES = {
  sunny: {
    id: "sunny",
    label: "맑음",
    shortLabel: "햇살",
    icon: "☀️",
    headline: "햇살이 유리창 너머로 고소하게 스며드는 날",
    subcopy:
      "수정구 골목에 맑은 햇빛이 가득해요. 겉면이 바삭하게 구워진 쿠키 한 봉지와 시원한 커피가 잘 어울리는 오후입니다.",
    recommendTitle: "햇살 좋은 오늘의 추천",
    recommendReason: "맑은 날엔 산뜻하고 바삭한 식감과 고소한 버터 향이 가장 기분 좋게 어울려요.",
    preferredIds: ["perilla-financier", "earlgrey-orange-financier", "matcha-sable", "plain-financier"],
    ambientNote: "오븐에서 갓 나온 버터 향이 창가의 햇살과 섞여 천천히 번지고 있어요.",
  },
  cloudy: {
    id: "cloudy",
    label: "흐림",
    shortLabel: "구름",
    icon: "☁️",
    headline: "구름이 낮게 깔린 포근한 수정구의 하루",
    subcopy:
      "차분하고 부드러운 하늘 아래, 방앗간에서 고소하게 구워낸 곡물 구움과자 향이 유독 따뜻하게 느껴지는 날이에요.",
    recommendTitle: "포근한 흐린 날의 추천",
    recommendReason: "차분한 날씨엔 입안을 꽉 채워주는 흑임자·들깨·피칸의 깊은 고소함이 마음을 편하게 해줘요.",
    preferredIds: ["black-sesame-sable", "perilla-financier", "coffee-pecan-financier", "everything-florentin"],
    ambientNote: "낮은 구름 덕분에 가게 안 오븐의 온기가 더 아늑하게 머무는 시간이에요.",
  },
  rainy: {
    id: "rainy",
    label: "비",
    shortLabel: "비",
    icon: "🌧️",
    headline: "창가에 빗방울이 맺히는 촉촉한 하루",
    subcopy:
      "빗소리를 들으며 즐기는 진한 다크 초콜릿과 촉촉한 휘낭시에. 우산을 접고 잠시 들러 따뜻한 달콤함을 챙겨가세요.",
    recommendTitle: "비 오는 날의 위로 메뉴",
    recommendReason: "비 오는 날엔 진한 솔티초코와 부드러운 치즈케이크·브라우니 같은 묵직한 달콤함이 제격이에요.",
    preferredIds: ["salty-choco-financier", "basque-cheesecake", "brownie", "caramel-sand-cookie"],
    ambientNote: "비 오는 날엔 초콜릿과 버터의 깊은 향이 더욱 진하게 느껴집니다.",
  },
  snowy: {
    id: "snowy",
    label: "눈",
    shortLabel: "눈",
    icon: "❄️",
    headline: "수정구 골목에 소복하게 눈이 내리는 날",
    subcopy:
      "차가운 겨울 공기 속에서도 방앗간 오븐 앞은 늘 따뜻합니다. 손끝을 녹여줄 고소한 휘낭시에와 달콤한 구움과자를 준비했어요.",
    recommendTitle: "눈 오는 날의 따뜻한 추천",
    recommendReason: "하얀 눈이 내리는 날엔 구수한 들깨와 흑임자, 진한 카라멜·치즈케이크가 가장 포근해요.",
    preferredIds: ["perilla-financier", "basque-cheesecake", "black-sesame-sable", "choco-macadamia-cookie"],
    ambientNote: "눈길 조심해서 오세요. 오븐의 온기를 고스란히 담아 정성스럽게 포장해 드릴게요.",
  },
  sunset: {
    id: "sunset",
    label: "노을 · 저녁",
    shortLabel: "노을",
    icon: "🌇",
    headline: "노을빛이 천천히 내려앉는 수정구의 저녁",
    subcopy:
      "오늘 하루도 수고 많으셨어요. 집으로 돌아가는 길, 내일 아침 커피와 함께할 작은 구움과자 한 봉지는 어떠세요?",
    recommendTitle: "하루를 닫는 저녁의 추천",
    recommendReason: "노을이 지는 시간엔 묵직한 단짠과 깊은 버터·견과류 여운이 하루의 피로를 녹여줘요.",
    preferredIds: ["salty-choco-financier", "plain-financier", "black-sesame-sable", "coffee-pecan-financier"],
    ambientNote: "마감 전 남은 라인업은 매장 방문 전 전화나 인스타그램으로 확인하시면 좋아요.",
  },
};

// 오늘의 쿠키 운세 (QR 스캔 손님들이 재미있게 눌러보는 미니 인터랙션)
export const COOKIE_FORTUNES = [
  {
    menuId: "perilla-financier",
    title: "고소한 행운이 찾아오는 날",
    message: "오늘 작은 선택 하나가 예상보다 훨씬 고소한 결과로 돌아올 거예요. 들깨 휘낭시에처럼 겉은 단단하고 속은 촉촉한 하루 보내세요.",
  },
  {
    menuId: "black-sesame-sable",
    title: "차분함이 빛을 발하는 하루",
    message: "서두르지 않아도 괜찮아요. 흑임자 사브레를 천천히 음미할수록 깊은 맛이 나듯, 오늘의 노력도 은은하게 빛날 거예요.",
  },
  {
    menuId: "salty-choco-financier",
    title: "단짠처럼 완벽한 균형의 날",
    message: "조금 짭조름한 순간이 있었다면 이제 달콤한 차례예요! 솔티초코 휘낭시에로 기분 좋은 반전을 만들어보세요.",
  },
  {
    menuId: "earlgrey-orange-financier",
    title: "산뜻한 환기가 필요한 오후",
    message: "머릿속이 조금 복잡하다면 잠시 창밖을 바라보세요. 향긋한 얼그레이 오렌지 휘낭시에가 기분 좋은 쉼표가 되어줄 거예요.",
  },
  {
    menuId: "caramel-sand-cookie",
    title: "달콤한 기쁨이 채워지는 날",
    message: "바삭한 쿠키 사이에 진한 카라멜이 채워지듯, 오늘 하루의 빈틈도 기분 좋은 소식으로 채워질 거예요.",
  },
  {
    menuId: "basque-cheesecake",
    title: "나에게 작은 상을 주는 날",
    message: "오늘 유독 애쓴 당신에게 가장 부드러운 보상을 추천해요. 바스크 치즈 케이크로 달콤하게 쉬어가세요.",
  },
];

/**
 * WMO 기상 코드 + 낮/밤 여부 + KST 시각을 방앗간 5가지 감성 테마로 변환
 */
export function mapWmoToTheme(weatherCode, isDay, kstHour) {
  if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) {
    return { themeId: "snowy", koDesc: "눈" };
  }
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(weatherCode)) {
    const koDesc = weatherCode >= 95 ? "뇌우 · 비" : weatherCode >= 80 ? "소나기" : weatherCode >= 61 ? "비" : "이슬비";
    return { themeId: "rainy", koDesc };
  }
  if (isDay === 0 || kstHour >= 17 || kstHour < 6) {
    const koDesc = weatherCode === 0 ? "맑은 저녁" : weatherCode <= 2 ? "노을 · 구름 조금" : "흐린 저녁";
    return { themeId: "sunset", koDesc };
  }
  if (weatherCode === 0 || weatherCode === 1) {
    return { themeId: "sunny", koDesc: weatherCode === 0 ? "맑음" : "대체로 맑음" };
  }
  const koDesc = weatherCode === 2 ? "구름 조금" : weatherCode === 3 ? "흐림" : "안개 · 흐림";
  return { themeId: "cloudy", koDesc };
}

/**
 * 한국 시간(KST) 기준 날짜 + 현재 날씨 테마로 오늘의 메인 & 짝꿍 추천 메뉴 결정
 */
export function getDailyRecommendation(themeId, dateObj = new Date()) {
  const theme = WEATHER_THEMES[themeId] || WEATHER_THEMES.sunny;
  const kstParts = getKstDateParts(dateObj);
  const daySeed = kstParts.year * 372 + kstParts.month * 31 + kstParts.day;
  const preferred = theme.preferredIds;

  const primaryId = preferred[daySeed % preferred.length];
  const secondaryId = preferred[(daySeed + 1) % preferred.length];

  const primary = MENU_ITEMS.find((m) => m.id === primaryId) || MENU_ITEMS[0];
  const secondary = MENU_ITEMS.find((m) => m.id === secondaryId) || MENU_ITEMS[1];

  return {
    dateLabel: `${kstParts.month}월 ${kstParts.day}일 ${kstParts.weekdayKo}요일`,
    theme,
    primary,
    secondary,
  };
}

export function getKstDateParts(dateObj = new Date()) {
  const formatter = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  });
  const parts = {};
  for (const p of formatter.formatToParts(dateObj)) {
    parts[p.type] = p.value;
  }
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    weekdayKo: parts.weekday,
    hour: Number(parts.hour) % 24,
    minute: Number(parts.minute),
  };
}

/**
 * 한국 시간 기준 실시간 영업 상태 안내
 */
export function getShopOpenStatus(dateObj = new Date()) {
  const kst = getKstDateParts(dateObj);
  const isWeekend = kst.weekdayKo === "토" || kst.weekdayKo === "일";
  if (isWeekend) {
    return {
      isOpen: false,
      label: "주말 휴무 · 월요일 11시 오픈",
      tone: "closed",
    };
  }
  const timeVal = kst.hour + kst.minute / 60;
  if (timeVal >= SHOP_INFO.hours.weekdayOpen && timeVal < SHOP_INFO.hours.weekdayClose) {
    return {
      isOpen: true,
      label: "오늘 영업 중 · 18:00 마감",
      tone: "open",
    };
  }
  if (timeVal < SHOP_INFO.hours.weekdayOpen) {
    return {
      isOpen: false,
      label: "오븐 예열 중 · 11:00 오픈",
      tone: "soon",
    };
  }
  return {
    isOpen: false,
    label: "오늘 영업 마감 · 내일 11시 오픈",
    tone: "closed",
  };
}
