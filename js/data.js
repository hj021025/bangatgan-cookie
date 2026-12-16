// 방앗간쿠키집 (성남시 수정구 고등동) 데이터 및 날씨·요일별 추천 로직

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

export const MENU_ITEMS = [
  {
    id: "perilla-financier",
    name: "들깨 휘낭시에",
    english: "Perilla Seed Financier",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "SIGNATURE",
    image: "./assets/perilla-financier.jpg",
    shortDesc: "갓 볶은 국산 들깨의 진한 고소함과 태운 버터가 어우러진 방앗간의 대표 메뉴",
    story:
      "방앗간이라는 이름처럼 곡물 본연의 향을 가장 잘 담아낸 시그니처 휘낭시에입니다. 겉면은 바삭하게 캐러멜라이징되고, 한 입 베어 물면 고소한 들깨 향이 입안 가득 퍼집니다.",
    pairing: "따뜻한 아메리카노 · 고소한 보리차",
    allergens: "밀, 달걀, 우유, 아몬드, 들깨",
    notes: { nutty: 5, sweet: 3, crisp: 4 },
    bestWeathers: ["cloudy", "snowy", "sunny"],
    bakerTip: "살짝 데워 드시거나 상온에서 천천히 음미하시면 들깨 향이 두 배로 살아나요.",
  },
  {
    id: "black-sesame-sable",
    name: "흑임자 사브레",
    english: "Black Sesame Sablé",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "BEST",
    image: "./assets/black-sesame-sable.jpg",
    shortDesc: "진하게 갈아 넣은 흑임자와 발효버터가 입안에서 사르르 부서지는 두툼한 수제 쿠키",
    story:
      "설탕의 단맛은 덜어내고 흑임자 특유의 묵직한 고소함을 꽉 채워 구웠습니다. 테두리에 얇게 감싼 설탕 결정이 톡톡 씹히며 기분 좋은 식감을 더합니다.",
    pairing: "차가운 우유 · 따뜻한 라떼 · 호지차",
    allergens: "밀, 달걀, 우유, 아몬드, 참깨(흑임자)",
    notes: { nutty: 5, sweet: 2, crisp: 5 },
    bestWeathers: ["cloudy", "snowy", "sunset"],
    bakerTip: "어른들 선물이나 커피와 곁들이는 오후 간식으로 가장 많이 찾으시는 쿠키예요.",
  },
  {
    id: "salty-choco-financier",
    name: "솔티초코 휘낭시에",
    english: "Salty Dark Choco Financier",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "RAINY PICK",
    image: "./assets/salty-choco-financier.jpg",
    shortDesc: "묵직한 다크 초콜릿의 깊은 달콤함 위에 말돈 소금으로 완성한 완벽한 단짠",
    story:
      "풍부한 카카오 풍미를 지닌 다크 초콜릿 반죽을 촉촉하게 구워내고, 마지막에 크리스탈 소금을 살짝 올려 입안에서 깔끔하게 떨어지는 단짠 밸런스를 맞췄습니다.",
    pairing: "드립 커피 · 따뜻한 아메리카노 · 얼그레이",
    allergens: "밀, 달걀, 우유, 아몬드, 대두",
    notes: { nutty: 3, sweet: 5, crisp: 4 },
    bestWeathers: ["rainy", "sunset", "snowy"],
    bakerTip: "비 오는 날이나 당이 떨어지는 오후, 한 입만 먹어도 기분이 확 풀리는 맛이에요.",
  },
  {
    id: "matcha-sable",
    name: "말차 사브레",
    english: "Ceremonial Matcha Sablé",
    category: "cookie",
    categoryLabel: "사브레 · 쿠키",
    badge: "SUNNY PICK",
    image: "./assets/matcha-basque.jpg",
    shortDesc: "쌉싸름하고 깊은 말차 향과 은은한 버터의 고소함이 기분 좋게 남는 바삭한 쿠키",
    story:
      "텁텁하지 않고 깔끔하게 떨어지는 고급 말차 파우더를 아낌없이 넣었습니다. 햇살 좋은 오후, 시원한 음료와 함께 먹으면 산뜻함이 배가 됩니다.",
    pairing: "아이스 아메리카노 · 아이스 라떼 · 녹차",
    allergens: "밀, 달걀, 우유, 아몬드",
    notes: { nutty: 3, sweet: 3, crisp: 5 },
    bestWeathers: ["sunny", "cloudy"],
    bakerTip: "차갑게 식혀 드시면 말차 특유의 산뜻한 향과 바삭함이 더욱 또렷해져요.",
  },
  {
    id: "plain-financier",
    name: "플레인 휘낭시에",
    english: "Classic Brown Butter Financier",
    category: "financier",
    categoryLabel: "휘낭시에",
    badge: "CLASSIC",
    image: "./assets/hero-bakery.jpg",
    shortDesc: "태운 발효버터의 진한 풍미에 집중한, 겉바속촉 정석 버터 휘낭시에",
    story:
      "가장 기본이기에 재료와 온도에 가장 공을 들였습니다. 천천히 태운 뵈르 누아제트(브라운 버터)와 아몬드 파우더가 만들어내는 담백하고 우아한 맛입니다.",
    pairing: "어떤 커피 · 홍차와도 완벽한 조화",
    allergens: "밀, 달걀, 우유, 아몬드",
    notes: { nutty: 4, sweet: 3, crisp: 5 },
    bestWeathers: ["sunny", "sunset", "cloudy"],
    bakerTip: "처음 방문하신다면 들깨 휘낭시에와 함께 꼭 맛보시길 권해드리는 기본기 메뉴예요.",
  },
  {
    id: "basque-cheesecake",
    name: "바스크 치즈케이크",
    english: "Caramelized Basque Cheesecake",
    category: "cake",
    categoryLabel: "케이크",
    badge: "LIMITED",
    image: "./assets/matcha-basque.jpg",
    shortDesc: "고온에서 짧게 구워 스모키한 겉면과 입안에서 녹아내리는 크리미한 속살",
    story:
      "진한 크림치즈의 부드러움과 캐러멜라이징된 윗면의 고소한 향이 어우러집니다. 소량 한정으로 구워내어 방문 전 인스타그램 라인업을 확인하시면 좋아요.",
    pairing: "아메리카노 · 와인 · 루이보스 티",
    allergens: "달걀, 우유",
    notes: { nutty: 2, sweet: 4, crisp: 2 },
    bestWeathers: ["rainy", "snowy", "sunset"],
    bakerTip: "냉장 보관 후 드시기 10분 전쯤 꺼내두시면 가장 부드러운 크림 식감을 느낄 수 있어요.",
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
    pairingDrink: "아이스 아메리카노 또는 고소한 라떼",
    ambientNote: "오븐에서 갓 나온 버터 향이 창가의 햇살과 섞여 천천히 번지고 있어요.",
  },
  cloudy: {
    id: "cloudy",
    label: "흐림",
    shortLabel: "구름",
    icon: "☁️",
    headline: "구름이 낮게 깔린 포근한 수정구의 하루",
    subcopy:
      "차분하고 부드러운 하늘 아래, 방앗간에서 고소하게 볶아낸 곡물 구움과자 향이 유독 따뜻하게 느껴지는 날이에요.",
    recommendTitle: "포근한 흐린 날의 추천",
    recommendReason: "차분한 날씨엔 입안을 꽉 채워주는 들깨와 흑임자의 깊은 고소함이 마음을 편하게 해줘요.",
    preferredIds: ["black-sesame-sable", "perilla-financier", "plain-financier"],
    pairingDrink: "따뜻한 카페라떼 또는 호지차",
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
    recommendReason: "습하고 차분한 빗소리엔 말돈 소금이 톡 터지는 진한 초코와 꾸덕한 치즈케이크가 제격이에요.",
    preferredIds: ["salty-choco-financier", "basque-cheesecake", "black-sesame-sable"],
    pairingDrink: "따뜻한 드립 커피 또는 얼그레이 티",
    ambientNote: "비 오는 날엔 일부러 초콜릿과 버터 향이 더 진하게 느껴지도록 정성껏 구워냅니다.",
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
    recommendReason: "하얀 눈이 내리는 날엔 구수한 들깨 향과 부드럽게 녹아내리는 치즈·흑임자가 가장 포근해요.",
    preferredIds: ["perilla-financier", "basque-cheesecake", "black-sesame-sable"],
    pairingDrink: "따뜻한 우유 또는 시나몬 라떼",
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
    recommendReason: "노을이 지는 시간엔 묵직한 단짠과 깊은 버터 여운이 하루의 피로를 부드럽게 녹여줘요.",
    preferredIds: ["salty-choco-financier", "plain-financier", "black-sesame-sable"],
    pairingDrink: "디카페인 커피 · 루이보스 티 · 따뜻한 우유",
    ambientNote: "마감 전 남은 라인업은 인스타그램 스토리(@bangatgan_cookie)에서도 확인하실 수 있어요.",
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
    message: "서두르지 않아도 괜찮아요. 흑임자 사브레를 천천히 씹을수록 깊은 맛이 나듯, 오늘의 노력도 은은하게 빛날 거예요.",
  },
  {
    menuId: "salty-choco-financier",
    title: "단짠처럼 완벽한 균형의 날",
    message: "조금 짭조름한 순간이 있었다면 이제 달콤한 차례예요! 말돈 소금이 톡 터지는 솔티초코로 기분 좋은 반전을 만들어보세요.",
  },
  {
    menuId: "matcha-sable",
    title: "산뜻한 환기가 필요한 오후",
    message: "머릿속이 조금 복잡하다면 잠시 창밖을 바라보세요. 쌉싸름하고 깔끔한 말차 사브레 한 입이 기분 좋은 쉼표가 되어줄 거예요.",
  },
  {
    menuId: "plain-financier",
    title: "기본이 가장 아름다운 오늘",
    message: "화려한 것보다 담백한 진심이 통하는 날입니다. 정석 버터 휘낭시에처럼 담백하고 따뜻한 대화를 나눠보세요.",
  },
  {
    menuId: "basque-cheesecake",
    title: "나에게 작은 상을 주는 날",
    message: "오늘 유독 애쓴 당신에게 가장 부드러운 보상을 추천해요. 스모키하고 크리미한 바스크 치즈케이크로 달콤하게 쉬어가세요.",
  },
];

/**
 * WMO 기상 코드 + 낮/밤 여부 + KST 시각을 방앗간 5가지 감성 테마로 변환
 */
export function mapWmoToTheme(weatherCode, isDay, kstHour) {
  // 눈 계열: 71, 73, 75, 77, 85, 86
  if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) {
    return { themeId: "snowy", koDesc: "눈" };
  }
  // 비 / 소나기 / 이슬비 / 뇌우 계열
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(weatherCode)) {
    const koDesc = weatherCode >= 95 ? "뇌우 · 비" : weatherCode >= 80 ? "소나기" : weatherCode >= 61 ? "비" : "이슬비";
    return { themeId: "rainy", koDesc };
  }
  // 저녁/노을 시간대(17시 이후 혹은 야간)이면서 강수 없음
  if (isDay === 0 || kstHour >= 17 || kstHour < 6) {
    const koDesc = weatherCode === 0 ? "맑은 저녁" : weatherCode <= 2 ? "노을 · 구름 조금" : "흐린 저녁";
    return { themeId: "sunset", koDesc };
  }
  // 맑음 / 대체로 맑음: 0, 1
  if (weatherCode === 0 || weatherCode === 1) {
    return { themeId: "sunny", koDesc: weatherCode === 0 ? "맑음" : "대체로 맑음" };
  }
  // 구름 많음 / 흐림 / 안개: 2, 3, 45, 48
  const koDesc = weatherCode === 2 ? "구름 조금" : weatherCode === 3 ? "흐림" : "안개 · 흐림";
  return { themeId: "cloudy", koDesc };
}

/**
 * 한국 시간(KST) 기준 날짜 + 현재 날씨 테마로 오늘의 메인 & 짝꿍 추천 메뉴 결정
 */
export function getDailyRecommendation(themeId, dateObj = new Date()) {
  const theme = WEATHER_THEMES[themeId] || WEATHER_THEMES.sunny;
  const kstParts = getKstDateParts(dateObj);
  // 날짜 시드 (매일 자연스럽게 로테이션되되, 같은 날 같은 날씨면 일관성 유지)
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
