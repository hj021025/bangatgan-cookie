// 방앗간쿠키집 (성남시 수정구 고등동) 매장 정보, 2027 영업 일정, 네이버 리뷰 및 메뉴 데이터

export const SHOP_INFO = {
  name: "방앗간쿠키집",
  englishName: "BANGATGAN COOKIE",
  tagline: "매일 먹고 싶은 과자를 만듭니다. 참새가 방앗간을 그냥 지나치지 못하듯 편하게 들려주세요.",
  district: "성남시 수정구 고등동",
  shortLocation: "성남시 수정구",
  address: "경기도 성남시 수정구 청계산로 686, 1층 143호 (고등동)",
  shortAddress: "성남시 수정구 청계산로 686 (고등동)",
  phone: "010-6453-2792",
  instagramHandle: "@bangatgan_cookie",
  instagramUrl: "https://www.instagram.com/bangatgan_cookie",
  naverMapUrl:
    "https://map.naver.com/p/search/%EB%B0%A9%EC%95%97%EA%B0%84%EC%BF%A0%ED%82%A4%EC%A7%91%20%EC%84%B1%EB%82%A8%EC%8B%9C%20%EC%88%98%EC%A0%95%EA%B5%AC",
  kakaoMapUrl: "https://map.kakao.com/?q=%EC%B2%AD%EA%B3%84%EC%82%B0%EB%A1%9C%20686%20%EB%B0%A9%EC%95%97%EA%B0%84%EC%BF%A4%ED%82%A4%EC%A7%91",
  coords: {
    lat: 37.4285,
    lon: 127.0998,
  },
  // 2027년 1월 인스타그램(@bangatgan_cookie) 공식 공지 기준
  hours: {
    thuFriOpen: 11,
    thuFriClose: 18,
    satOpen: 11,
    satClose: 16,
    summary: "목·금 11:00–18:00 / 토 11:00–16:00",
    closedNote: "월·화·수·일 휴무 (포장·선물세트·배달 위주 운영)",
    jan2027OpenDays: [7, 8, 9, 14, 15, 16, 21, 22, 23, 28, 29, 30],
  },
  naverRating: "4.97",
  naverReviewCount: 60,
};

// 네이버 지도 실제 방문자 리뷰 원문을 간결하게 한 문장으로 추린 반응
export const NAVER_ALLEY_REVIEWS = [
  {
    charId: "kid",
    author: "네이버 방문자 · ★4.5",
    line: "산책하다 들렀는데 쿠키랑 타르트 다 맛있어요!",
    extraLine: "모서리는 빠쟉하고 속은 촉촉해서 자꾸 생각나요!",
  },
  {
    charId: "young-woman",
    author: "네이버 방문자 · ★5.0 · 재방문",
    line: "들깨 휘낭시에가 계속 생각나서 또 찾아왔어요!",
    extraLine: "선물포장도 깔끔해서 친구 선물로 좋았어요!",
  },
  {
    charId: "young-man",
    author: "네이버 방문자 · ★5.0",
    line: "솔티초코랑 들깨 휘낭시에, 커피랑 먹으니 딱이에요!",
    extraLine: "초코 마카다미아 쿠키까지 메뉴가 전반적으로 맛있어요!",
  },
  {
    charId: "grandma",
    author: "네이버 방문자 · ★5.0",
    line: "사장님이 친절하시고 5구 선물세트도 정성이 가득해요!",
    extraLine: "온 가족이 좋아하는 동네 단골 휘낭시에 집이에요!",
  },
  {
    charId: "neighbor-pet",
    author: "네이버 방문자 · ★5.0",
    line: "바삭한 휘낭시에가 최고! 동네에 오래 계셔주세요!",
    extraLine: "재료를 아끼지 않고 듬뿍 넣은 게 느껴지는 맛이에요!",
  },
];

// 인스타그램(@bangatgan_cookie) 2027년 1월 공식 공지 & 매장 실제 촬영 사진
export const INSTAGRAM_LIVE = {
  noticeTitle: "2027년 1월 영업일 및 새해 안내",
  noticeDate: "2026.12.31 인스타 공식 공지",
  noticePostUrl: "https://www.instagram.com/bangatgan_cookie/p/DhmZhjSh8iH/",
  calendar2027Jan: {
    title: "방앗간 쿠키집",
    subtitle: "2027 1월 영업일",
    year: 2027,
    month: 1,
    firstDayWeekday: 5,
    daysInMonth: 31,
    openDays: [7, 8, 9, 14, 15, 16, 21, 22, 23, 28, 29, 30],
    redHolidays: [1],
  },
  updates: [
    {
      num: "01",
      title: "2027년 1월부터 목·금·토 영업",
      desc: "목·금은 11:00–18:00, 토요일은 11:00–16:00 운영합니다. 평일 방문이 어려웠던 분들도 토요일에 들르실 수 있어요.",
    },
    {
      num: "02",
      title: "마들렌 · 다쿠아즈 신메뉴 예정",
      desc: "기존 휘낭시에·사브레 라인업과 함께 마들렌, 다쿠아즈가 새롭게 준비될 예정입니다.",
    },
    {
      num: "03",
      title: "매주 토요일 월간 디저트",
      desc: "토요일마다 그달의 재료와 주제로 만든 한정 월간 디저트를 선보입니다.",
    },
    {
      num: "04",
      title: "네이버 스마트스토어 준비 중",
      desc: "직접 방문이 어려운 분들을 위해 택배 주문을 받기 위한 온라인 스토어를 준비하고 있습니다.",
    },
  ],
  realGallery: [
    {
      id: "tray",
      title: "오븐에서 구워낸 휘낭시에",
      caption: "플레인·솔티초코·커피피칸 등 매장에서 직접 구워낸 당일 작업 사진",
      date: "매장 실제 촬영",
      image: "./assets/real-financiers-tray.jpg",
      url: "https://www.instagram.com/bangatgan_cookie/p/DhRh1PTtyW6/",
    },
    {
      id: "box10",
      title: "휘낭시에 10구 선물 박스",
      caption: "브랜드 카드와 함께 정갈하게 담기는 10구 선물용 박스 구성",
      date: "매장 실제 촬영",
      image: "./assets/real-giftbox-10.jpg",
      url: "https://www.instagram.com/bangatgan_cookie/p/DhO_l8-hmFD/",
    },
    {
      id: "box3",
      title: "휘낭시에 3구 · 답례품 박스",
      caption: "가벼운 선물이나 기업·행사 단체 답례품으로 나가는 3구 개별 포장",
      date: "매장 실제 촬영",
      image: "./assets/real-giftbox-3.jpg",
      url: "https://www.instagram.com/bangatgan_cookie/p/DhMaavJB7Ss/",
    },
    {
      id: "sablebox",
      title: "사브레 선물세트 · 쇼케이스",
      caption: "리본 포장으로 준비되는 사브레 박스 및 실제 매장 진열대 모습",
      date: "매장 실제 촬영",
      image: "./assets/real-sable-giftbox.jpg",
      url: "https://www.instagram.com/bangatgan_cookie/p/DhUOsp0oOS8/",
    },
  ],
};

export const MENU_CATEGORIES = [
  { id: "financier", label: "휘낭시에", sub: "FINANCIER" },
  { id: "cookie", label: "사브레 · 쿠키", sub: "SABLÉ & COOKIE" },
  { id: "cake", label: "기타 · 선물박스", sub: "BAKED & GIFT BOX" },
];

export const MENU_ITEMS = [
  {
    id: "perilla-financier",
    name: "들깨 휘낭시에",
    english: "Perilla Seed Financier",
    priceText: "3,000원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "대표",
    image: "./assets/perilla-financier.jpg",
    isRealPhoto: false,
    shortDesc: "고소한 들깨의 풍미와 바삭한 모서리가 특징인 대표 메뉴",
    story:
      "방앗간이라는 이름과 가장 잘 어울리는 메뉴로, 방문자 리뷰에서도 재방문 이유로 가장 많이 언급되는 시그니처 휘낭시에입니다.",
    pairing: "아메리카노 · 담백한 차",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류·들깨 등)",
    notes: { nutty: 5, sweet: 3, crisp: 4 },
    bakerTip: "상온에서 드시면 겉면의 바삭함과 들깨 고소함을 그대로 느끼실 수 있어요.",
  },
  {
    id: "plain-financier",
    name: "플레인 휘낭시에",
    english: "Plain Financier",
    priceText: "2,800원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "기본",
    image: "./assets/hero-bakery.jpg",
    isRealPhoto: false,
    shortDesc: "버터와 아몬드의 담백하고 깔끔한 기본 휘낭시에",
    story:
      "과하지 않은 단맛과 담백한 버터 풍미에 집중한 기본 휘낭시에입니다. 호불호 없이 선물 박스 기본 구성으로도 많이 들어갑니다.",
    pairing: "아메리카노 · 라떼 · 홍차",
    allergens: "매장 확인 권장 (밀·달걀·우유·아몬드 등)",
    notes: { nutty: 4, sweet: 3, crisp: 5 },
    bakerTip: "처음 방문하실 때 들깨 휘낭시에와 함께 기본 맛으로 비교해 보시기 좋습니다.",
  },
  {
    id: "earlgrey-orange-financier",
    name: "얼그레이 오렌지 휘낭시에",
    english: "Earl Grey Orange Financier",
    priceText: "3,000원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "",
    image: "",
    isRealPhoto: false,
    shortDesc: "향긋한 홍차 향에 상큼한 오렌지 풍미를 더한 휘낭시에",
    story:
      "은은한 얼그레이 홍차와 산뜻한 오렌지 향이 어우러져 느끼하지 않고 깔끔하게 떨어지는 메뉴입니다.",
    pairing: "아메리카노 · 차류",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류 등)",
    notes: { nutty: 3, sweet: 3, crisp: 4 },
    bakerTip: "달지 않고 향긋한 디저트를 선호하시는 분께 잘 맞습니다.",
  },
  {
    id: "coffee-pecan-financier",
    name: "커피피칸 휘낭시에",
    english: "Coffee Pecan Financier",
    priceText: "3,200원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "",
    image: "",
    isRealPhoto: false,
    shortDesc: "은은한 커피 향과 오독하게 씹히는 통 피칸이 올라간 메뉴",
    story:
      "커피의 묵직한 향과 고소한 피칸이 어우러져 어른들 간식이나 답례품 구성으로도 반응이 좋은 휘낭시에입니다.",
    pairing: "우유 · 카페라떼",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류·피칸 등)",
    notes: { nutty: 5, sweet: 3, crisp: 4 },
    bakerTip: "당일 라인업은 매장 방문 전 인스타그램에서 미리 확인하시면 좋아요.",
  },
  {
    id: "matcha-macadamia-financier",
    name: "말차 마카다미아 휘낭시에",
    english: "Matcha Macadamia Financier",
    priceText: "3,300원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "",
    image: "",
    isRealPhoto: false,
    shortDesc: "진한 말차 반죽에 고소한 마카다미아를 더한 휘낭시에",
    story:
      "쌉싸름한 말차 풍미에 크리미한 식감의 마카다미아가 어우러진 메뉴입니다.",
    pairing: "아메리카노 · 우유",
    allergens: "매장 확인 권장 (밀·달걀·우유·마카다미아 등)",
    notes: { nutty: 4, sweet: 3, crisp: 4 },
    bakerTip: "단맛이 강하지 않아 식후 가벼운 간식으로 좋습니다.",
  },
  {
    id: "salty-choco-financier",
    name: "솔티초코 휘낭시에",
    english: "Salty Chocolate Financier",
    priceText: "3,500원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "인기",
    image: "./assets/salty-choco-financier.jpg",
    isRealPhoto: false,
    shortDesc: "진한 초콜릿의 달콤함과 소금 결정이 어우러진 단짠 메뉴",
    story:
      "진한 초콜릿 반죽 위에 소금이 올라가 단맛이 무겁지 않고 깔끔하게 마무리되는 인기 메뉴입니다.",
    pairing: "아메리카노 · 드립 커피",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류·대두 등)",
    notes: { nutty: 3, sweet: 5, crisp: 4 },
    bakerTip: "커피와 함께 드실 때 단짠 균형이 가장 잘 느껴집니다.",
  },
  {
    id: "sweet-potato-financier",
    name: "군고구마 휘낭시에",
    english: "Roasted Sweet Potato Financier",
    priceText: "매장 문의",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "인스타 라인업",
    image: "",
    isRealPhoto: false,
    shortDesc: "포근하고 구수한 군고구마 풍미를 담은 시즌 휘낭시에",
    story:
      "최근 인스타그램 라인업에 올라오는 겨울 시즌 메뉴입니다. 당일 생산 여부는 인스타그램 당일 공지를 확인해 주세요.",
    pairing: "따뜻한 우유 · 아메리카노",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류 등)",
    notes: { nutty: 4, sweet: 4, crisp: 3 },
    bakerTip: "시즌 한정 메뉴이므로 방문 전 라인업 확인을 권장합니다.",
  },
  {
    id: "potato-financier",
    name: "감자 휘낭시에",
    english: "Savory Potato Financier",
    priceText: "매장 문의",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "NEW",
    image: "",
    isRealPhoto: false,
    shortDesc: "최근 새롭게 출시된 담백하고 구수한 감자 휘낭시에",
    story:
      "방앗간쿠키집 인스타그램에 NEW 메뉴로 소개된 신상 휘낭시에입니다.",
    pairing: "아메리카노 · 라떼",
    allergens: "매장 확인 권장 (밀·달걀·우유 등)",
    notes: { nutty: 4, sweet: 2, crisp: 4 },
    bakerTip: "신메뉴는 조기 품절될 수 있으니 방문 전 인스타를 참고해 주세요.",
  },

  // 사브레 및 쿠키류
  {
    id: "black-sesame-sable",
    name: "흑임자피칸 사브레",
    english: "Black Sesame Pecan Sablé",
    priceText: "2,200원~",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "대표",
    image: "./assets/black-sesame-sable.jpg",
    isRealPhoto: false,
    shortDesc: "고소한 흑임자와 피칸이 어우러져 바삭하게 부서지는 대표 사브레",
    story:
      "많이 달지 않고 고소한 흑임자 맛 덕분에 부모님이나 어른들 선물, 사브레 선물세트 구성에 꾸준히 들어가는 대표 메뉴입니다.",
    pairing: "우유 · 라떼 · 차류",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류·피칸·참깨 등)",
    notes: { nutty: 5, sweet: 2, crisp: 5 },
    bakerTip: "개별 포장이 깔끔해 답례품이나 지인 선물로 여러 개 묶어 사 가시기 좋아요.",
  },
  {
    id: "matcha-sable",
    name: "말차 사브레",
    english: "Matcha Sablé",
    priceText: "2,200원",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "",
    image: "./assets/matcha-basque.jpg",
    isRealPhoto: false,
    shortDesc: "쌉싸름한 말차 향이 깔끔하게 남는 바삭한 버터 사브레",
    story:
      "텁텁함 없이 산뜻한 말차 풍미가 살아있는 바삭한 사브레 쿠키입니다.",
    pairing: "아메리카노 · 우유",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류 등)",
    notes: { nutty: 3, sweet: 3, crisp: 5 },
    bakerTip: "흑임자·바닐라빈 사브레와 함께 박스로 구성하면 색감도 정갈합니다.",
  },
  {
    id: "vanillabean-sable",
    name: "바닐라빈 사브레",
    english: "Vanilla Bean Sablé",
    priceText: "2,200원",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "",
    image: "",
    isRealPhoto: false,
    shortDesc: "은은한 바닐라빈과 버터 풍미의 담백한 기본 사브레",
    story:
      "누구나 부담 없이 즐기기 좋은 클래식한 바닐라 사브레로 아이들 간식으로도 인기가 좋습니다.",
    pairing: "우유 · 홍차 · 커피",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류 등)",
    notes: { nutty: 4, sweet: 3, crisp: 5 },
    bakerTip: "선물세트 구매 시 기본 맛으로 함께 담아보세요.",
  },
  {
    id: "sesame-sable",
    name: "참깨 사브레",
    english: "Toasted Sesame Sablé",
    priceText: "매장 문의",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "인스타 라인업",
    image: "",
    isRealPhoto: false,
    shortDesc: "통참깨의 고소함이 그대로 살아있는 담백한 사브레",
    story:
      "달지 않고 구수한 참깨 향이 특징인 방앗간 스타일 사브레입니다.",
    pairing: "보리차 · 우유 · 커피",
    allergens: "매장 확인 권장 (밀·달걀·우유·참깨 등)",
    notes: { nutty: 5, sweet: 2, crisp: 5 },
    bakerTip: "단 음식을 별로 좋아하지 않는 분들 선물용으로도 좋습니다.",
  },
  {
    id: "everything-florentin",
    name: "에브리띵 플로랑탱",
    english: "Everything Florentin",
    priceText: "3,500원",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "",
    image: "",
    isRealPhoto: false,
    shortDesc: "바삭하게 캐러멜라이징된 견과류 식감이 돋보이는 구움과자",
    story:
      "고소한 견과류와 바삭한 카라멜 식감이 어우러져 한 개만 먹어도 만족감이 큰 메뉴입니다.",
    pairing: "아메리카노 · 차",
    allergens: "매장 확인 권장 (밀·우유·견과류 등)",
    notes: { nutty: 5, sweet: 4, crisp: 5 },
    bakerTip: "바삭한 식감을 좋아하시는 분께 잘 맞습니다.",
  },
  {
    id: "choco-macadamia-cookie",
    name: "초코 마카다미아 쿠키",
    english: "Choco Macadamia Cookie",
    priceText: "4,000원",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "",
    image: "",
    isRealPhoto: false,
    shortDesc: "진한 초콜릿과 큼직한 마카다미아가 들어간 묵직한 쿠키",
    story:
      "방문자 리뷰에서도 만족도가 높게 꼽히는 두툼한 아메리칸 스타일 수제 쿠키입니다.",
    pairing: "아메리카노 · 우유",
    allergens: "매장 확인 권장 (밀·달걀·우유·마카다미아·대두 등)",
    notes: { nutty: 4, sweet: 5, crisp: 3 },
    bakerTip: "하나만 먹어도 든든할 만큼 재료가 알차게 들어가 있어요.",
  },
  {
    id: "caramel-sand-cookie",
    name: "수제카라멜 피칸샌드쿠키",
    english: "Handmade Caramel Pecan Sand",
    priceText: "3,600원",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "수제",
    image: "",
    isRealPhoto: false,
    shortDesc: "바삭한 쿠키 사이에 수제 카라멜과 피칸을 채운 샌드쿠키",
    story:
      "직접 끓인 수제 카라멜의 진한 달콤함과 피칸의 고소함이 잘 어우러집니다.",
    pairing: "아메리카노 · 홍차",
    allergens: "매장 확인 권장 (밀·달걀·우유·피칸·견과류 등)",
    notes: { nutty: 4, sweet: 5, crisp: 4 },
    bakerTip: "선물 박스에 포인트 메뉴로 함께 구성하기 좋습니다.",
  },

  // 기타 디저트 · 선물박스
  {
    id: "basque-cheesecake",
    name: "바스크 치즈케이크",
    english: "Basque Cheesecake",
    priceText: "6,800원",
    category: "cake",
    categoryLabel: "기타 · 선물박스",
    badge: "케이크",
    image: "./assets/matcha-basque.jpg",
    isRealPhoto: false,
    shortDesc: "겉은 진하게 굽고 속은 부드럽고 촉촉한 바스크 치즈케이크",
    story:
      "진한 크림치즈의 부드러운 식감을 즐길 수 있는 케이크 메뉴입니다. 수량이 한정적인 편이라 방문 전 확인을 권해드려요.",
    pairing: "아메리카노 · 차류",
    allergens: "매장 확인 권장 (달걀·우유 등)",
    notes: { nutty: 2, sweet: 4, crisp: 2 },
    bakerTip: "냉장 보관 후 드시기 5~10분 전 꺼내두시면 가장 부드럽습니다.",
  },
  {
    id: "egg-tart",
    name: "에그타르트",
    english: "Egg Tart",
    priceText: "매장 문의",
    category: "cake",
    categoryLabel: "기타 · 선물박스",
    badge: "인스타 라인업",
    image: "",
    isRealPhoto: false,
    shortDesc: "바삭한 타르트지와 부드러운 에그 필링이 어우러진 타르트",
    story:
      "리뷰와 인스타 라인업에서 꾸준히 호평받는 타르트 메뉴입니다.",
    pairing: "아메리카노 · 홍차",
    allergens: "매장 확인 권장 (밀·달걀·우유 등)",
    notes: { nutty: 3, sweet: 4, crisp: 4 },
    bakerTip: "당일 생산 여부는 매장 인스타를 참고해 주세요.",
  },
  {
    id: "gift-box-set",
    name: "휘낭시에 3·5·10구 / 사브레 선물박스",
    english: "Gift Box & Catering",
    priceText: "구성별 상이",
    category: "cake",
    categoryLabel: "기타 · 선물박스",
    badge: "세트 · 답례품",
    image: "./assets/real-giftbox-10.jpg",
    isRealPhoto: true,
    shortDesc: "3구·5구·10구 포장 및 리본 사브레 선물세트, 기업/행사 답례품 주문",
    story:
      "원하시는 구성으로 휘낭시에 3구·5구·10구 박스와 사브레 선물세트를 정갈하게 포장해 드립니다. 단체주문·답례품은 전화 또는 인스타로 미리 문의해 주세요.",
    pairing: "선물 · 명절/연말 답례품 · 기업 간식",
    allergens: "구성품에 따라 상이 (매장 문의)",
    notes: { nutty: 5, sweet: 4, crisp: 4 },
    bakerTip: "여러 박스가 필요한 단체주문은 최소 하루 전 연락 주시면 맞춰 준비해 드립니다.",
  },
];

// 과장 없는 현실적이고 담백한 날씨별 안내 멘트
export const WEATHER_THEMES = {
  sunny: {
    id: "sunny",
    label: "맑음",
    shortLabel: "햇살",
    icon: "☀️",
    headline: "산책길에 가볍게 들르기 좋은 맑은 날",
    subcopy:
      "성남시 수정구 고등동의 작은 수제 구움과자점 방앗간쿠키집입니다. 포장·선물 위주로 운영해 가볍게 들러 챙겨가기 좋습니다.",
    recommendTitle: "오늘 날씨에 어울리는 대표 메뉴",
    recommendReason: "맑고 산뜻한 날엔 바삭한 사브레와 고소한 들깨 휘낭시에를 많이 찾으세요. (당일 재고는 인스타 확인)",
    preferredIds: ["perilla-financier", "matcha-sable", "plain-financier"],
  },
  cloudy: {
    id: "cloudy",
    label: "흐림",
    shortLabel: "구름",
    icon: "☁️",
    headline: "고소한 구움과자 생각이 나는 흐린 날",
    subcopy:
      "들깨, 흑임자처럼 많이 달지 않고 고소한 곡물 구움과자를 굽는 성남 고등동 작은 쿠키집입니다.",
    recommendTitle: "흐린 날에 잘 어울리는 대표 메뉴",
    recommendReason: "차분한 날씨엔 흑임자피칸 사브레와 들깨 휘낭시에처럼 고소한 메뉴가 잘 어울립니다. (당일 재고는 인스타 확인)",
    preferredIds: ["black-sesame-sable", "perilla-financier", "plain-financier"],
  },
  rainy: {
    id: "rainy",
    label: "비",
    shortLabel: "비",
    icon: "🌧️",
    headline: "비 오는 날, 달콤한 간식이 당기는 오후",
    subcopy:
      "비 오는 날에도 집이나 사무실에서 커피와 곁들이기 좋도록 휘낭시에와 쿠키를 정갈하게 포장해 드립니다.",
    recommendTitle: "비 오는 날에 많이 찾는 메뉴",
    recommendReason: "비 오는 날엔 진한 솔티초코 휘낭시에나 부드러운 바스크 치즈케이크를 추천드려요. (당일 재고는 인스타 확인)",
    preferredIds: ["salty-choco-financier", "basque-cheesecake", "black-sesame-sable"],
  },
  snowy: {
    id: "snowy",
    label: "눈",
    shortLabel: "눈",
    icon: "❄️",
    headline: "추운 겨울날에도 정성껏 굽는 동네 쿠키집",
    subcopy:
      "눈길 조심해서 들러주세요. 따뜻한 음료와 함께 드시기 좋은 구수한 들깨 휘낭시에와 사브레를 준비하고 있습니다.",
    recommendTitle: "추운 날에 어울리는 메뉴",
    recommendReason: "구수한 들깨 휘낭시에와 흑임자피칸 사브레는 따뜻한 우유나 커피와 잘 어울립니다. (당일 재고는 인스타 확인)",
    preferredIds: ["perilla-financier", "basque-cheesecake", "black-sesame-sable"],
  },
  sunset: {
    id: "sunset",
    label: "저녁",
    shortLabel: "저녁",
    icon: "🌇",
    headline: "들깨와 흑임자가 고소한 고등동의 작은 구움과자집",
    subcopy:
      "포장·선물세트 위주로 운영하며 목·금(11–18시), 토요일(11–16시) 문을 엽니다. 늦은 오후엔 인스타 라인업을 먼저 확인해 보세요.",
    recommendTitle: "오늘 날씨·시간대에 어울리는 메뉴",
    recommendReason: "퇴근길이나 내일 아침 커피 곁들임용으로는 솔티초코·플레인 휘낭시에와 사브레가 좋아요. (당일 재고는 인스타 확인)",
    preferredIds: ["salty-choco-financier", "plain-financier", "black-sesame-sable"],
  },
};

export function mapWmoToTheme(weatherCode, isDay, kstHour) {
  if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) {
    return { themeId: "snowy", koDesc: "눈" };
  }
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(weatherCode)) {
    const koDesc = weatherCode >= 95 ? "뇌우 · 비" : weatherCode >= 80 ? "소나기" : weatherCode >= 61 ? "비" : "이슬비";
    return { themeId: "rainy", koDesc };
  }
  if (isDay === 0 || kstHour >= 17 || kstHour < 6) {
    const koDesc = weatherCode === 0 ? "맑은 저녁" : weatherCode <= 2 ? "저녁" : "흐린 저녁";
    return { themeId: "sunset", koDesc };
  }
  if (weatherCode === 0 || weatherCode === 1) {
    return { themeId: "sunny", koDesc: weatherCode === 0 ? "맑음" : "대체로 맑음" };
  }
  const koDesc = weatherCode === 2 ? "구름 조금" : weatherCode === 3 ? "흐림" : "안개 · 흐림";
  return { themeId: "cloudy", koDesc };
}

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

export function getShopOpenStatus(dateObj = new Date()) {
  const kst = getKstDateParts(dateObj);
  const timeVal = kst.hour + kst.minute / 60;

  if (kst.year === 2027 && kst.month === 1) {
    const openDays = SHOP_INFO.hours.jan2027OpenDays;
    if (!openDays.includes(kst.day)) {
      const nextOpen = openDays.find((d) => d > kst.day);
      if (kst.day <= 2) {
        return {
          isOpen: false,
          label: "새해 첫 주 휴무 · 1/7(목) 11시 오픈",
          tone: "closed",
        };
      }
      return {
        isOpen: false,
        label: nextOpen ? `오늘 휴무 · 1/${nextOpen} 11시 오픈` : "오늘 휴무 · 인스타 영업일 확인",
        tone: "closed",
      };
    }
  }

  const isThuFri = kst.weekdayKo === "목" || kst.weekdayKo === "금";
  const isSat = kst.weekdayKo === "토";

  if (!isThuFri && !isSat) {
    return {
      isOpen: false,
      label: "정기 휴무(월~수·일) · 목요일 11시 오픈",
      tone: "closed",
    };
  }

  const openH = isSat ? SHOP_INFO.hours.satOpen : SHOP_INFO.hours.thuFriOpen;
  const closeH = isSat ? SHOP_INFO.hours.satClose : SHOP_INFO.hours.thuFriClose;
  const closeStr = isSat ? "16:00" : "18:00";

  if (timeVal >= openH && timeVal < closeH) {
    return {
      isOpen: true,
      label: `오늘 영업 중 · ${closeStr} 마감`,
      tone: "open",
    };
  }
  if (timeVal < openH) {
    return {
      isOpen: false,
      label: "오픈 준비 중 · 오늘 11:00 오픈",
      tone: "soon",
    };
  }
  return {
    isOpen: false,
    label: isSat ? "오늘 영업 마감 · 목요일 11시 오픈" : "오늘 영업 마감 · 내일 11시 오픈",
    tone: "closed",
  };
}
