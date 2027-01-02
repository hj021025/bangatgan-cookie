// 방앗간쿠키집 (성남시 수정구 고등동) 매장 정보, 최신 인스타 소식/실물 사진, 메뉴 데이터 및 날씨·요일별 추천 로직

export const SHOP_INFO = {
  name: "방앗간쿠키집",
  englishName: "BANGATGAN COOKIE",
  tagline: "매일 먹고 싶은 과자를 만듭니다. 참새가 방앗간을 그냥 지나치지 못하듯 편하게 들려주세요.",
  district: "성남시 수정구 고등동",
  shortLocation: "성남시 수정구",
  address: "경기도 성남시 수정구 청계산로 686, 1층 143호 (고등동)",
  phone: "010-6453-2792",
  instagramHandle: "@bangatgan_cookie",
  instagramUrl: "https://www.instagram.com/bangatgan_cookie",
  naverMapUrl:
    "https://map.naver.com/p/search/%EB%B0%A9%EC%95%97%EA%B0%84%EC%BF%A4%ED%82%A4%EC%A7%91%20%EC%84%B1%EB%82%A8%EC%8B%9C%20%EC%88%98%EC%A0%95%EA%B5%AC",
  kakaoMapUrl: "https://map.kakao.com/?q=%EC%B2%AD%EA%B3%84%EC%82%B0%EB%A1%9C%20686%20%EB%B0%A9%EC%95%97%EA%B0%84%EC%BF%A0%ED%82%A4%EC%A7%91",
  // 성남시 수정구 고등동 (청계산로 686 인근) 좌표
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
    summary: "목 · 금 11:00–18:00 / 토 11:00–16:00",
    closedNote: "2027년 1월부터 매주 목·금·토 영업 (월·화·수·일 휴무)",
    jan2027OpenDays: [7, 8, 9, 14, 15, 16, 21, 22, 23, 28, 29, 30],
  },
  naverRating: "4.97",
  naverReviewCount: 60,
};

// 네이버 지도 실제 방문자 고평점 리뷰를 한 문장으로 간결하게 추린 길목 캐릭터 반응들
export const NAVER_ALLEY_REVIEWS = [
  {
    charId: "kid",
    author: "권코 · ★4.5",
    line: "산책하다 들렀는데 쿠키랑 타르트 다 맛있어요!",
    extraLine: "모서리는 빠쟉하고 속은 촉촉해서 자꾸 생각나요!",
  },
  {
    charId: "young-woman",
    author: "ㅁlㄴl · ★5.0",
    line: "들깨 휘낭시에가 계속 생각나서 또 찾아왔어요!",
    extraLine: "선물포장도 깔끔해서 친구 선물로 딱이었어요!",
  },
  {
    charId: "young-man",
    author: "브링그린 · ★5.0",
    line: "솔티초코랑 들깨 휘낭시에, 커피랑 마시니 행복해요!",
    extraLine: "초코 마카다미아 쿠키까지 모든 메뉴가 다 맛있어요!",
  },
  {
    charId: "grandma",
    author: "Mary no · ★5.0",
    line: "사장님 미소가 따뜻하고 5구 선물세트도 정성 가득해요!",
    extraLine: "온가족이 애정하는 동네 단골 휘낭시에 맛집이에요!",
  },
  {
    charId: "neighbor-pet",
    author: "롬닝뢰 · ★5.0",
    line: "바삭한 휘낭시에가 최고! 동네에 오래오래 계셔주세요!",
    extraLine: "재료를 아끼지 않고 듬뿍 넣은 차원이 다른 맛이에요!",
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
    firstDayWeekday: 5, // 2027-01-01 = 금요일 (0:일, 1:월 ... 5:금, 6:토)
    daysInMonth: 31,
    openDays: [7, 8, 9, 14, 15, 16, 21, 22, 23, 28, 29, 30],
    redHolidays: [1], // 1월 1일 신정
  },
  updates: [
    {
      num: "01",
      title: "영업일 변경 (목·금·토 오픈)",
      desc: "1월부터 매주 목·금(11–18시)과 토요일(11–16시) 문을 엽니다. 평일 방문이 어려우셨던 분들도 토요일에 만나보실 수 있어요.",
    },
    {
      num: "02",
      title: "메뉴 리뉴얼 (마들렌 · 다쿠아즈)",
      desc: "기존 구움과자 라인업과 함께 마들렌과 다쿠아즈가 새롭게 준비됩니다.",
    },
    {
      num: "03",
      title: "매주 토요일 월간 디저트",
      desc: "매주 토요일마다 매달 새로운 재료와 주제로 풀어내는 특별한 월간 디저트를 선보입니다.",
    },
    {
      num: "04",
      title: "네이버 스마트스토어 준비 중",
      desc: "멀리서도 택배 주문으로 방앗간쿠키집의 과자를 즐기실 수 있도록 온라인 스토어를 준비하고 있습니다.",
    },
  ],
  realGallery: [
    {
      id: "tray",
      title: "방금 구워낸 휘낭시에 팬",
      caption: "플레인·솔티초코·커피피칸 등 오븐에서 갓 나온 실제 매장 작업 사진",
      date: "매장 실제 촬영",
      image: "./assets/real-financiers-tray.jpg",
      url: "https://www.instagram.com/bangatgan_cookie/p/DhRh1PTtyW6/",
    },
    {
      id: "box10",
      title: "휘낭시에 10구 선물 박스",
      caption: "‘매일 먹고 싶은 과자를 만듭니다’ 브랜드 카드가 들어간 정갈한 10구 포장",
      date: "매장 실제 촬영",
      image: "./assets/real-giftbox-10.jpg",
      url: "https://www.instagram.com/bangatgan_cookie/p/DhO_l8-hmFD/",
    },
    {
      id: "box3",
      title: "휘낭시에 3구 · 단체/답례품",
      caption: "3구·5구 포장과 연말·기업 답례품, 단체주문이 가능한 개별 포장 구성",
      date: "매장 실제 촬영",
      image: "./assets/real-giftbox-3.jpg",
      url: "https://www.instagram.com/bangatgan_cookie/p/DhMaavJB7Ss/",
    },
    {
      id: "sablebox",
      title: "사브레 선물세트 · 쇼케이스",
      caption: "선물용으로 인기가 좋은 리본 사브레 박스와 실제 매장 진열대 모습",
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
  // 휘낭시에류 (단품은 단품 이미지 사용, 전용 사진이 없는 신메뉴는 이미지 비움)
  {
    id: "perilla-financier",
    name: "들깨 휘낭시에",
    english: "Perilla Seed Financier",
    priceText: "3,000원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "대표 · 추천",
    image: "./assets/perilla-financier.jpg",
    isRealPhoto: false,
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
    priceText: "2,800원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "기본",
    image: "./assets/hero-bakery.jpg",
    isRealPhoto: false,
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
    priceText: "3,000원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "",
    image: "",
    isRealPhoto: false,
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
    priceText: "3,200원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "",
    image: "",
    isRealPhoto: false,
    shortDesc: "은은한 커피 풍미와 고소하게 씹히는 통 피칸이 올라간 휘낭시에",
    story:
      "커피 향과 통 피칸의 오독한 고소함이 만나 차분하고 묵직한 만족감을 주는 구움과자입니다.",
    pairing: "따뜻한 우유 · 카페라떼",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류·피칸 등)",
    notes: { nutty: 5, sweet: 3, crisp: 4 },
    bakerTip: "달지 않고 고소한 디저트를 좋아하시는 분들께 특히 잘 맞아요.",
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
    priceText: "3,500원",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "인기",
    image: "./assets/salty-choco-financier.jpg",
    isRealPhoto: false,
    shortDesc: "진한 초콜릿과 소금 결정이 어우러진 매력적인 단짠 메뉴",
    story:
      "깊은 초콜릿 풍미 위에 크리스탈 소금이 올라가 질리지 않고 깔끔하게 즐길 수 있는 인기 휘낭시에입니다.",
    pairing: "아메리카노 · 드립 커피",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류·대두 등)",
    notes: { nutty: 3, sweet: 5, crisp: 4 },
    bakerTip: "비 오는 날이나 당 충전이 필요한 오후에 가장 인기 있어요.",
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
    shortDesc: "달콤하고 포근한 군고구마 풍미를 담은 겨울 시즌 휘낭시에",
    story:
      "최근 매장 라인업에 올라온 구수하고 달콤한 군고구마 휘낭시에입니다. 당일 준비 여부는 인스타그램 라인업을 확인해 주세요.",
    pairing: "따뜻한 우유 · 아메리카노",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류 등)",
    notes: { nutty: 4, sweet: 4, crisp: 3 },
    bakerTip: "겨울철 따뜻한 음료와 가장 포근하게 어울리는 맛이에요.",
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
    shortDesc: "최근 새롭게 선보인 담백하고 색다른 감자 휘낭시에",
    story:
      "방앗간쿠키집 인스타그램에 최근 NEW 메뉴로 올라온 신상 휘낭시에입니다. 구수하고 담백한 매력을 느껴보세요.",
    pairing: "아메리카노 · 라떼",
    allergens: "매장 확인 권장 (밀·달걀·우유 등)",
    notes: { nutty: 4, sweet: 2, crisp: 4 },
    bakerTip: "당일 출시 수량이 한정되어 있어 인스타 공지 확인 후 방문을 권해드려요.",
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
      "진한 흑임자 풍미에 고소한 피칸을 더한 방앗간의 대표 사브레입니다. 선물용 사브레 박스 구성에도 빠지지 않는 인기 메뉴예요.",
    pairing: "우유 · 카페라떼 · 호지차",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류·피칸·참깨 등)",
    notes: { nutty: 5, sweet: 2, crisp: 5 },
    bakerTip: "부담 없는 가격과 담백한 맛으로 여러 개씩 담아 가시는 손님이 많아요.",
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
    priceText: "2,200원",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "",
    image: "",
    isRealPhoto: false,
    shortDesc: "향긋한 바닐라빈과 고소한 버터가 어우러진 클래식 사브레",
    story:
      "은은한 바닐라 향이 입안 가득 퍼지는 담백한 기본 사브레로, 아이들 간식으로도 잘 어울립니다.",
    pairing: "따뜻한 우유 · 홍차 · 커피",
    allergens: "매장 확인 권장 (밀·달걀·우유·견과류 등)",
    notes: { nutty: 4, sweet: 3, crisp: 5 },
    bakerTip: "세 가지 사브레를 골고루 담아 선물 세트로 구성해 보세요.",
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
    shortDesc: "고소한 통참깨 향이 입안 가득 퍼지는 담백한 사브레",
    story:
      "방앗간 이름에 꼭 어울리는 고소한 참깨 사브레입니다. 달지 않고 구수한 맛을 좋아하시는 분께 추천해요.",
    pairing: "보리차 · 우유 · 아메리카노",
    allergens: "매장 확인 권장 (밀·달걀·우유·참깨 등)",
    notes: { nutty: 5, sweet: 2, crisp: 5 },
    bakerTip: "어른들 선물용 사브레 박스에 함께 넣기 좋습니다.",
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
    shortDesc: "카라멜라이징한 견과류와 바삭한 식감이 어우러진 플로랑탱",
    story:
      "다양한 재료의 고소함과 바삭한 카라멜 식감을 한 번에 느낄 수 있는 매력적인 구움과자입니다.",
    pairing: "드립 커피 · 아메리카노 · 차",
    allergens: "매장 확인 권장 (밀·우유·견과류 등)",
    notes: { nutty: 5, sweet: 4, crisp: 5 },
    bakerTip: "바삭하고 고소한 식감을 좋아하시는 분께 특히 추천드려요.",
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
    name: "수제카라멜 피칸샌드쿠키",
    english: "Handmade Caramel Pecan Sand",
    priceText: "3,600원",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "수제",
    image: "",
    isRealPhoto: false,
    shortDesc: "바삭한 쿠키 사이에 진한 수제 카라멜과 피칸을 채운 샌드쿠키",
    story:
      "직접 만든 달콤하고 진한 카라멜과 고소한 피칸의 조화를 즐길 수 있는 정성 가득한 샌드쿠키입니다.",
    pairing: "아메리카노 · 홍차",
    allergens: "매장 확인 권장 (밀·달걀·우유·피칸·견과류 등)",
    notes: { nutty: 4, sweet: 5, crisp: 4 },
    bakerTip: "선물용 박스에 한두 개 함께 넣으면 구성감이 한결 풍성해져요.",
  },

  // 기타 디저트 · 선물박스 (세트 사진은 선물박스 항목에만 사용!)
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
    shortDesc: "겉은 진하게 구워지고 속은 부드럽고 크리미한 바스크 치즈케이크",
    story:
      "부드러운 크림치즈와 스모키한 캐러멜 향이 조화를 이루어 특별한 디저트가 필요할 때 찾기 좋은 메뉴입니다.",
    pairing: "아메리카노 · 루이보스 티",
    allergens: "매장 확인 권장 (달걀·우유 등)",
    notes: { nutty: 2, sweet: 4, crisp: 2 },
    bakerTip: "냉장 보관 후 드시기 전 잠시 꺼내두시면 한층 부드럽게 드실 수 있어요.",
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
    shortDesc: "바삭한 타르트 셸 속에 부드럽고 진한 에그 커스터드를 채운 타르트",
    story:
      "매장 인스타그램 라인업에서 꾸준히 사랑받는 기타 디저트 메뉴입니다. 당일 준비 여부는 인스타에서 확인해 주세요.",
    pairing: "아메리카노 · 따뜻한 홍차",
    allergens: "매장 확인 권장 (밀·달걀·우유 등)",
    notes: { nutty: 3, sweet: 4, crisp: 4 },
    bakerTip: "갓 나왔을 때 드시면 겉은 바삭하고 속은 푸딩처럼 부드러워요.",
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
    shortDesc: "휘낭시에 3구/5구/10구 박스 및 선물용 사브레 세트, 기업 답례품 주문 가능",
    story:
      "원하시는 구성에 맞춰 휘낭시에 3구·5구·10구 박스와 리본 사브레 선물세트를 정갈하게 포장해 드립니다. 단체주문·답례품은 전화 또는 인스타 DM으로 문의해 주세요.",
    pairing: "선물 · 답례품 · 기업 간식",
    allergens: "구성품에 따라 상이 (매장 문의)",
    notes: { nutty: 5, sweet: 4, crisp: 4 },
    bakerTip: "단체주문이나 10구 박스는 미리 연락 주시면 더욱 정갈하게 맞춰 준비해 드려요.",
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
    preferredIds: ["perilla-financier", "matcha-sable", "plain-financier"],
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
    recommendReason: "차분한 날씨엔 입안을 꽉 채워주는 흑임자·들깨의 깊은 고소함이 마음을 편하게 해줘요.",
    preferredIds: ["black-sesame-sable", "perilla-financier", "plain-financier"],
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
    recommendReason: "비 오는 날엔 진한 솔티초코와 부드러운 바스크 치즈케이크 같은 묵직한 달콤함이 제격이에요.",
    preferredIds: ["salty-choco-financier", "basque-cheesecake", "black-sesame-sable"],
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
    recommendReason: "하얀 눈이 내리는 날엔 구수한 들깨와 흑임자피칸 사브레, 부드러운 치즈케이크가 가장 포근해요.",
    preferredIds: ["perilla-financier", "basque-cheesecake", "black-sesame-sable"],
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
    recommendReason: "노을이 지는 시간엔 묵직한 단짠과 깊은 버터 여운이 하루의 피로를 녹여줘요.",
    preferredIds: ["salty-choco-financier", "plain-financier", "black-sesame-sable"],
    ambientNote: "목·금(11–18시), 토(11–16시) 영업합니다. 당일 마감 라인업은 인스타에서 확인해 주세요.",
  },
};

export const COOKIE_FORTUNES = [
  {
    menuId: "perilla-financier",
    title: "고소한 행운이 찾아오는 날",
    message: "오늘 작은 선택 하나가 예상보다 훨씬 고소한 결과로 돌아올 거예요. 들깨 휘낭시에처럼 겉은 단단하고 속은 촉촉한 하루 보내세요.",
  },
  {
    menuId: "black-sesame-sable",
    title: "차분함이 빛을 발하는 하루",
    message: "서두르지 않아도 괜찮아요. 흑임자피칸 사브레를 천천히 음미할수록 깊은 맛이 나듯, 오늘의 노력도 은은하게 빛날 거예요.",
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
    message: "오늘 유독 애쓴 당신에게 가장 부드러운 보상을 추천해요. 바스크 치즈케이크로 달콤하게 쉬어가세요.",
  },
];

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
 * 2027년 1월 인스타그램 공식 영업일 변경(목·금 11~18시 / 토 11~16시 / 월화수일 휴무, 1/7 첫 오픈) 반영
 */
export function getShopOpenStatus(dateObj = new Date()) {
  const kst = getKstDateParts(dateObj);
  const timeVal = kst.hour + kst.minute / 60;

  // 2027년 1월 공식 영업일 달력 반영 (1/1, 1/2 휴무 -> 1/7 목요일 첫 오픈)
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
      label: "오븐 예열 중 · 오늘 11:00 오픈",
      tone: "soon",
    };
  }
  return {
    isOpen: false,
    label: isSat ? "오늘 영업 마감 · 목요일 11시 오픈" : "오늘 영업 마감 · 내일 11시 오픈",
    tone: "closed",
  };
}
