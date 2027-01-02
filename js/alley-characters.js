// 가게 바깥 골목을 구경하는 펫처럼 작고 몽글몽글한 애니메이션 캐릭터 SVG 생성기
// 남녀노소(어린이, 여성, 남성, 어르신, 강아지 산책 이웃) + 날씨/기온에 따른 자동 옷차림(겨울 패딩·목도리 / 비 우비·우산 / 간절기 가디건 / 여름 반팔·밀짚모자)

export const ALLEY_CHARACTERS = [
  {
    id: "kid",
    label: "동네 꼬마",
    palette: { body: "#FFE9D6", hair: "#4A3428", winterCoat: "#E67E56", scarf: "#FFF7E6", rainCoat: "#F7C948", mildTop: "#F29D52", summerTop: "#FF9F68" },
  },
  {
    id: "young-woman",
    label: "단골 손님",
    palette: { body: "#FFEAD8", hair: "#3B2820", winterCoat: "#D9807E", scarf: "#FBF3E8", rainCoat: "#7AC2B4", mildTop: "#B48470", summerTop: "#E89B96" },
  },
  {
    id: "young-man",
    label: "커피 손님",
    palette: { body: "#FDE2CC", hair: "#2B2523", winterCoat: "#5E7B8C", scarf: "#E8D5B7", rainCoat: "#6B9BD2", mildTop: "#557A66", summerTop: "#6FA3BF" },
  },
  {
    id: "grandma",
    label: "동네 어르신",
    palette: { body: "#FFE7D4", hair: "#D4CFC9", winterCoat: "#8E7391", scarf: "#F6E3BA", rainCoat: "#E89CB2", mildTop: "#9B7A6E", summerTop: "#B993BD" },
  },
  {
    id: "neighbor-pet",
    label: "산책 이웃 & 댕댕이",
    palette: { body: "#FFE6D2", hair: "#42332B", winterCoat: "#6A8263", scarf: "#F7E2C6", rainCoat: "#F2946B", mildTop: "#7B6855", summerTop: "#74A57F" },
  },
];

/**
 * 실시간 날씨 테마 + 기온으로 옷차림 결정
 * - cold: 6°C 이하 또는 눈 (패딩/코트 + 목도리 + 털모자)
 * - rainy: 비 (우비 + 미니 우산)
 * - mild: 7°C ~ 18°C 또는 흐림/노을 (니트/가디건 + 베레모)
 * - warm: 19°C 이상 맑음 (가벼운 반팔 + 밀짚모자/에코백)
 */
export function resolveOutfitMode(themeId, tempC) {
  if (themeId === "snowy") return "cold";
  if (themeId === "rainy") return "rainy";
  if (typeof tempC === "number") {
    if (tempC <= 6) return "cold";
    if (tempC >= 19 && themeId === "sunny") return "warm";
    return "mild";
  }
  // 오프라인 폴백 시 겨울/노을이면 포근한 옷차림
  return themeId === "sunny" ? "mild" : "cold";
}

export function getOutfitBadgeText(outfitMode, tempC) {
  const tempTxt = typeof tempC === "number" ? `${tempC}°C` : "";
  if (outfitMode === "cold") return `${tempTxt ? tempTxt + " · " : ""}포근한 패딩·목도리 차림`;
  if (outfitMode === "rainy") return `${tempTxt ? tempTxt + " · " : ""}우비·미니 우산 차림`;
  if (outfitMode === "warm") return `${tempTxt ? tempTxt + " · " : ""}산뜻한 반팔·모자 차림`;
  return `${tempTxt ? tempTxt + " · " : ""}가디건·베레모 차림`;
}

/**
 * 몽글몽글하고 펫처럼 단순하고 귀여운 치비 SVG 캐릭터 생성
 */
export function renderCharacterSvg(charSpec, outfitMode) {
  const { id, palette } = charSpec;
  const isKid = id === "kid";
  const scaleAttr = isKid ? 'transform="translate(0, 7) scale(0.9)"' : "";

  // 기본 통통한 펫-치비 몸통 색 (옷차림별)
  const outfitColor =
    outfitMode === "cold"
      ? palette.winterCoat
      : outfitMode === "rainy"
        ? palette.rainCoat
        : outfitMode === "warm"
          ? palette.summerTop
          : palette.mildTop;

  // 머리/헤어스타일 (단순하고 귀엽게)
  let hairBack = "";
  let hairFront = "";
  let glasses = "";
  if (id === "kid") {
    hairFront = `
      <path d="M23 30 C24 18, 56 18, 57 30 C52 25, 45 27, 40 24 C35 27, 28 25, 23 30 Z" fill="${palette.hair}" stroke="#231B16" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="40" cy="18" r="3" fill="${palette.hair}" stroke="#231B16" stroke-width="1.5"/>
    `;
  } else if (id === "young-woman") {
    hairBack = `<path d="M20 34 C19 46, 23 50, 26 48 L54 48 C57 50, 61 46, 60 34 C60 20, 20 20, 20 34 Z" fill="${palette.hair}" stroke="#231B16" stroke-width="1.8"/>`;
    hairFront = `<path d="M22 31 C24 18, 56 18, 58 31 C52 25, 44 26, 40 29 C36 26, 28 25, 22 31 Z" fill="${palette.hair}" stroke="#231B16" stroke-width="1.8" stroke-linejoin="round"/>`;
  } else if (id === "young-man") {
    hairFront = `<path d="M22 32 C21 17, 59 17, 58 32 C54 27, 49 25, 44 28 C39 24, 33 25, 29 29 C26 26, 23 28, 22 32 Z" fill="${palette.hair}" stroke="#231B16" stroke-width="1.8" stroke-linejoin="round"/>`;
  } else if (id === "grandma") {
    hairBack = `<circle cx="40" cy="15" r="8" fill="${palette.hair}" stroke="#231B16" stroke-width="1.8"/>`;
    hairFront = `<path d="M22 31 C23 19, 57 19, 58 31 C51 25, 45 25, 40 28 C35 25, 29 25, 22 31 Z" fill="${palette.hair}" stroke="#231B16" stroke-width="1.8"/>`;
    glasses = `
      <circle cx="33" cy="37" r="4.2" fill="none" stroke="#5A4636" stroke-width="1.3"/>
      <circle cx="47" cy="37" r="4.2" fill="none" stroke="#5A4636" stroke-width="1.3"/>
      <line x1="37.2" y1="37" x2="42.8" y2="37" stroke="#5A4636" stroke-width="1.3"/>
    `;
  } else {
    // 산책 이웃
    hairFront = `<path d="M22 31 C23 18, 57 18, 58 31 C52 27, 28 27, 22 31 Z" fill="${palette.hair}" stroke="#231B16" stroke-width="1.8"/>`;
  }

  // 날씨별 모자 / 목도리 / 우비 후드 / 소품
  let hatOrHood = "";
  let scarfOrCollar = "";
  let propRight = "";
  let winterPuffLines = "";

  if (outfitMode === "cold") {
    // 귀여운 귀달이/털방울 모자 + 몽글한 패딩 가로줄 + 목도리
    hatOrHood = `
      <path d="M22 28 C23 14, 57 14, 58 28 Z" fill="${palette.winterCoat}" stroke="#231B16" stroke-width="1.8"/>
      <rect x="20" y="25" width="40" height="6.5" rx="3.2" fill="${palette.scarf}" stroke="#231B16" stroke-width="1.6"/>
      <circle cx="40" cy="13" r="4.5" fill="${palette.scarf}" stroke="#231B16" stroke-width="1.6"/>
    `;
    winterPuffLines = `
      <path d="M26 60 Q40 63 54 60" fill="none" stroke="#231B16" stroke-width="1.3" opacity="0.45"/>
      <path d="M25 68 Q40 71 55 68" fill="none" stroke="#231B16" stroke-width="1.3" opacity="0.45"/>
    `;
    scarfOrCollar = `
      <rect x="27" y="48" width="26" height="8" rx="4" fill="${palette.scarf}" stroke="#231B16" stroke-width="1.7"/>
      <path d="M44 54 L49 66 L41 66 Z" fill="${palette.scarf}" stroke="#231B16" stroke-width="1.6" stroke-linejoin="round"/>
    `;
  } else if (outfitMode === "rainy") {
    // 귀여운 동물귀 느낌의 우비 후드 + 미니 우산
    hatOrHood = `
      <path d="M19 32 C19 14, 61 14, 61 32 C58 23, 22 23, 19 32 Z" fill="${palette.rainCoat}" stroke="#231B16" stroke-width="1.8"/>
      <circle cx="24" cy="18" r="4.2" fill="${palette.rainCoat}" stroke="#231B16" stroke-width="1.6"/>
      <circle cx="56" cy="18" r="4.2" fill="${palette.rainCoat}" stroke="#231B16" stroke-width="1.6"/>
    `;
    scarfOrCollar = `
      <circle cx="40" cy="56" r="1.6" fill="#231B16"/>
      <circle cx="40" cy="63" r="1.6" fill="#231B16"/>
    `;
    propRight = `
      <line x1="60" y1="62" x2="60" y2="26" stroke="#4D3B2F" stroke-width="2" stroke-linecap="round"/>
      <path d="M40 26 C40 12, 80 12, 80 26 C73 23, 67 26, 60 23 C53 26, 47 23, 40 26 Z" fill="${palette.rainCoat}" stroke="#231B16" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M60 62 C60 66, 56 66, 56 63" fill="none" stroke="#4D3B2F" stroke-width="2" stroke-linecap="round"/>
    `;
  } else if (outfitMode === "warm") {
    // 햇살 좋은 날: 귀여운 밀짚모자 / 썬캡
    hatOrHood = `
      <ellipse cx="40" cy="24" rx="24" ry="4.5" fill="#F2D28B" stroke="#231B16" stroke-width="1.7"/>
      <path d="M27 23 C28 14, 52 14, 53 23 Z" fill="#F6DC9C" stroke="#231B16" stroke-width="1.7"/>
      <path d="M27 21 L53 21" stroke="#C96446" stroke-width="2.5"/>
    `;
  } else {
    // 선선한 날: 귀여운 베레모 + 가디건 단추
    hatOrHood = `
      <ellipse cx="41" cy="22" rx="16" ry="7" transform="rotate(-8 41 22)" fill="${outfitColor}" stroke="#231B16" stroke-width="1.8"/>
      <line x1="42" y1="15" x2="43" y2="12" stroke="#231B16" stroke-width="1.8" stroke-linecap="round"/>
    `;
    scarfOrCollar = `
      <path d="M36 51 L40 58 L44 51" fill="#FFFDF8" stroke="#231B16" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="40" cy="63" r="1.4" fill="#231B16"/>
      <circle cx="40" cy="69" r="1.4" fill="#231B16"/>
    `;
  }

  // 소품 디테일 (커피 손님은 따뜻한 컵, 강아지 산책 이웃은 옆에 쪼꼬미 멍멍이!)
  let extraCompanion = "";
  if (id === "young-man" && outfitMode !== "rainy") {
    propRight = `
      <rect x="55" y="54" width="9" height="12" rx="2.5" fill="#FFFDF7" stroke="#231B16" stroke-width="1.6"/>
      <rect x="55" y="58" width="9" height="4" fill="#C4844C"/>
      <path d="M58 51 Q59 48 61 50" fill="none" stroke="#8C6B54" stroke-width="1.2" stroke-linecap="round"/>
    `;
  }
  if (id === "neighbor-pet") {
    // 초미니 하얀 펫 강아지! (귀도 쫑긋, 날씨 추우면 빨간 미니 목도리!)
    const dogScarf =
      outfitMode === "cold"
        ? `<rect x="61" y="72" width="11" height="3.2" rx="1.6" fill="#E26756" stroke="#231B16" stroke-width="1.1"/>`
        : "";
    extraCompanion = `
      <g class="mini-pup">
        <ellipse cx="67" cy="77" rx="8.5" ry="6.5" fill="#FFFDF7" stroke="#231B16" stroke-width="1.6"/>
        <circle cx="67" cy="68" r="6.5" fill="#FFFDF7" stroke="#231B16" stroke-width="1.6"/>
        <ellipse cx="61.5" cy="65" rx="2.5" ry="4" transform="rotate(-18 61.5 65)" fill="#D9B68C" stroke="#231B16" stroke-width="1.4"/>
        <ellipse cx="72.5" cy="65" rx="2.5" ry="4" transform="rotate(18 72.5 65)" fill="#D9B68C" stroke="#231B16" stroke-width="1.4"/>
        <circle cx="64.8" cy="67.5" r="1.1" fill="#231B16"/>
        <circle cx="69.2" cy="67.5" r="1.1" fill="#231B16"/>
        <ellipse cx="67" cy="69.5" rx="1.4" ry="1" fill="#231B16"/>
        <path d="M75 75 Q79 71 78 67" fill="none" stroke="#231B16" stroke-width="1.6" stroke-linecap="round"/>
        ${dogScarf}
      </g>
    `;
  }

  return `
    <svg viewBox="0 0 84 90" class="chibi-svg" aria-hidden="true">
      <g ${scaleAttr}>
        <!-- 바닥 그림자 -->
        <ellipse cx="40" cy="83" rx="16" ry="3.8" fill="rgba(35, 25, 16, 0.16)"/>

        ${hairBack}

        <!-- 짤막한 다리/신발 -->
        <ellipse cx="33" cy="79" rx="5.2" ry="4" fill="#4A382B" stroke="#231B16" stroke-width="1.6"/>
        <ellipse cx="47" cy="79" rx="5.2" ry="4" fill="#4A382B" stroke="#231B16" stroke-width="1.6"/>

        <!-- 통통한 모찌 몸통 (펫 비율) -->
        <path d="M24 55 C23 48, 57 48, 56 55 L58 72 C58 77, 22 77, 22 72 Z" fill="${outfitColor}" stroke="#231B16" stroke-width="1.9" stroke-linejoin="round"/>
        ${winterPuffLines}

        <!-- 통통한 짧은 팔 -->
        <ellipse cx="21.5" cy="60" rx="4.5" ry="6.2" transform="rotate(18 21.5 60)" fill="${outfitColor}" stroke="#231B16" stroke-width="1.7"/>
        <ellipse cx="58.5" cy="60" rx="4.5" ry="6.2" transform="rotate(-18 58.5 60)" fill="${outfitColor}" stroke="#231B16" stroke-width="1.7"/>

        ${scarfOrCollar}

        <!-- 큼직하고 동글동글한 얼굴 -->
        <circle cx="40" cy="34" r="18" fill="${palette.body}" stroke="#231B16" stroke-width="1.9"/>

        <!-- 귀 (펫처럼 쫑긋한 작은 볼 옆 귀) -->
        <circle cx="21.5" cy="35" r="3.4" fill="${palette.body}" stroke="#231B16" stroke-width="1.6"/>
        <circle cx="58.5" cy="35" r="3.4" fill="${palette.body}" stroke="#231B16" stroke-width="1.6"/>

        ${hairFront}
        ${hatOrHood}

        <!-- 까만 점 눈 + 발그레한 볼 + 귀여운 입 -->
        <circle cx="33.5" cy="36.5" r="2.1" fill="#231B16"/>
        <circle cx="46.5" cy="36.5" r="2.1" fill="#231B16"/>
        <circle cx="34.2" cy="35.8" r="0.65" fill="#FFFFFF"/>
        <circle cx="47.2" cy="35.8" r="0.65" fill="#FFFFFF"/>
        <ellipse cx="28.5" cy="39.8" rx="3.2" ry="1.8" fill="#F59B8C" opacity="0.72"/>
        <ellipse cx="51.5" cy="39.8" rx="3.2" ry="1.8" fill="#F59B8C" opacity="0.72"/>
        <path d="M37.5 40.5 Q40 43.2 42.5 40.5" fill="none" stroke="#231B16" stroke-width="1.6" stroke-linecap="round"/>

        ${glasses}
        ${propRight}
        ${extraCompanion}
      </g>
    </svg>
  `;
}
