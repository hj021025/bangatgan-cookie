import {
  SHOP_INFO,
  INSTAGRAM_LIVE,
  NAVER_ALLEY_REVIEWS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  WEATHER_THEMES,
  mapWmoToTheme,
  getDailyRecommendation,
  getKstDateParts,
  getShopOpenStatus,
} from "./data.js";
import { WeatherAtmosphereCanvas, CartoonStageCanvas } from "./weather-canvas.js";
import {
  ALLEY_CHARACTERS,
  resolveOutfitMode,
  getOutfitBadgeText,
  renderCharacterSvg,
} from "./alley-characters.js";
import { createQrSvg } from "./qr.js";

const THEME_META_COLORS = {
  sunny: "#FBF6EC",
  cloudy: "#F6F3ED",
  rainy: "#F4F3EF",
  snowy: "#F5F7FA",
  sunset: "#FAF1E7",
};

const PUBLISHED_SITE_URL = "https://bangatgan-cookie.bangatgan.workers.dev/";
const HERO_PICK_IDS = [
  "perilla-financier",
  "salty-choco-financier",
  "black-sesame-sable",
  "gift-box-set",
];
const TOP_NOTICES = [
  "1월부터 목·금 11:00–18:00 · 토 11:00–16:00 영업 (1/7 첫 오픈)",
  "네이버 방문자 평점 ★4.97 · 들깨 휘낭시에 · 흑임자피칸 사브레 인기",
];
// 임시 날씨 체험용 (원래 실시간 기상으로 돌릴 때는 null로 변경; ?weather=rainy|snowy|sunny|cloudy|sunset 파라미터도 지원)
const FORCE_PREVIEW_WEATHER = null;

function getOverrideWeather() {
  const param = new URLSearchParams(location.search).get("weather");
  if (param && WEATHER_THEMES[param]) return param;
  return FORCE_PREVIEW_WEATHER;
}

const state = {
  liveWeather: null,
  activeThemeId: "sunny",
  primaryPickId: null,
  activeFilter: "all",
  alleyIdx: 0,
  alleyExtraMode: false,
  outfitMode: "cold",
};

let atmosphere = null;
let cartoonStage = null;
let toastTimer = null;
let alleyTimer = null;

document.addEventListener("DOMContentLoaded", () => {
  initAtmosphere();
  initTopNoticeTicker();
  renderShopOpenStatus();
  renderHeroQuickPicks();
  renderInstagramLive();
  initAlleyCharacters();
  bindMenuFilters();
  bindModals();
  bindAddressCopy();

  // 초기 기본값 렌더링 후 성남시 수정구 실시간 날씨 자동 연동 (배경 + 캐릭터 옷차림)
  applyTheme(getOverrideWeather() || "sunny");
  fetchLiveSujeongWeather();
});

function initTopNoticeTicker() {
  const el = document.getElementById("top-notice-text");
  if (!el || TOP_NOTICES.length < 2) return;
  let idx = 0;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  setInterval(() => {
    el.classList.add("is-fading");
    setTimeout(() => {
      idx = (idx + 1) % TOP_NOTICES.length;
      el.textContent = TOP_NOTICES[idx];
      el.classList.remove("is-fading");
    }, 220);
  }, 5000);
}

function renderHeroQuickPicks() {
  const grid = document.getElementById("hero-picks-grid");
  if (!grid) return;

  const picks = HERO_PICK_IDS.map((id) => MENU_ITEMS.find((m) => m.id === id)).filter(Boolean);
  grid.innerHTML = picks
    .map((item) => {
      const photoTag = item.isRealPhoto ? "실제사진" : "예시";
      const badgeText = item.badge || item.categoryLabel;
      return `
        <button type="button" class="hero-pick-card" data-menu-id="${item.id}">
          <div class="hero-pick-thumb">
            <img src="${item.image || "./assets/hero-bakery.jpg"}" alt="${item.name}" loading="lazy" />
            <span class="hero-pick-photo-tag ${item.isRealPhoto ? "is-real" : ""}">${photoTag}</span>
          </div>
          <div class="hero-pick-meta">
            <span class="hero-pick-badge">${badgeText}</span>
            <strong class="hero-pick-name">${item.name}</strong>
            <span class="hero-pick-price">${item.priceText}</span>
          </div>
        </button>
      `;
    })
    .join("");

  grid.querySelectorAll(".hero-pick-card").forEach((card) => {
    card.addEventListener("click", () => openMenuModal(card.dataset.menuId));
  });
}

function initAtmosphere() {
  const canvas = document.getElementById("weather-canvas");
  if (canvas) {
    atmosphere = new WeatherAtmosphereCanvas(canvas);
  }
  const fxCanvas = document.getElementById("cartoon-weather-fx");
  const stageEl = document.getElementById("cartoon-stage");
  if (fxCanvas && stageEl) {
    cartoonStage = new CartoonStageCanvas(fxCanvas, stageEl);
  }
}

function renderShopOpenStatus() {
  const badge = document.getElementById("shop-open-badge");
  if (!badge) return;
  const status = getShopOpenStatus();
  badge.textContent = status.label;
  badge.dataset.tone = status.tone;
}

function renderInstagramLive() {
  renderJanCalendar();

  const updatesList = document.getElementById("insta-updates-list");
  if (updatesList) {
    updatesList.innerHTML = INSTAGRAM_LIVE.updates
      .map(
        (u) => `
        <div class="update-item">
          <span class="update-num">${u.num}</span>
          <div>
            <strong>${u.title}</strong>
            <p>${u.desc}</p>
          </div>
        </div>
      `
      )
      .join("");
  }

  const gallery = document.getElementById("real-gallery-grid");
  if (gallery) {
    gallery.innerHTML = INSTAGRAM_LIVE.realGallery
      .map(
        (g) => `
        <a href="${g.url}" target="_blank" rel="noopener noreferrer" class="real-photo-card">
          <div class="real-photo-media">
            <img src="${g.image}" alt="${g.title}" loading="lazy" />
            <span class="real-photo-tag">${g.date}</span>
          </div>
          <div class="real-photo-body">
            <strong>${g.title}</strong>
            <p>${g.caption}</p>
            <span class="real-photo-link">인스타 게시물 보기 ↗</span>
          </div>
        </a>
      `
      )
      .join("");
  }
}

/**
 * Open-Meteo API로 성남시 수정구 고등동 실시간 날씨를 조회해 배경과 추천 메뉴에 자동 반영합니다.
 */
async function fetchLiveSujeongWeather() {
  const { lat, lon } = SHOP_INFO.coords;
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,is_day,wind_speed_10m` +
    `&daily=temperature_2m_max,temperature_2m_min` +
    `&timezone=Asia%2FSeoul&forecast_days=1`;

  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const cur = data.current;
    const daily = data.daily;
    const kst = getKstDateParts();
    const mapped = mapWmoToTheme(cur.weather_code, cur.is_day, kst.hour);

    const override = getOverrideWeather();
    state.liveWeather = {
      themeId: override || mapped.themeId,
      koDesc: override ? `${WEATHER_THEMES[override].label} (미리보기)` : mapped.koDesc,
      temp: Math.round(cur.temperature_2m),
      feelsLike: Math.round(cur.apparent_temperature),
      humidity: Math.round(cur.relative_humidity_2m),
      minTemp: daily?.temperature_2m_min?.[0] != null ? Math.round(daily.temperature_2m_min[0]) : null,
      maxTemp: daily?.temperature_2m_max?.[0] != null ? Math.round(daily.temperature_2m_max[0]) : null,
      fetchedAt: `${String(kst.hour).padStart(2, "0")}:${String(kst.minute).padStart(2, "0")}`,
    };

    applyTheme(state.liveWeather.themeId);
  } catch {
    const kst = getKstDateParts();
    const override = getOverrideWeather();
    const fallbackTheme = override || (kst.hour >= 17 || kst.hour < 6 ? "sunset" : "sunny");
    state.liveWeather = {
      themeId: fallbackTheme,
      koDesc: override ? `${WEATHER_THEMES[override].label} (미리보기)` : fallbackTheme === "sunset" ? "저녁 노을" : "맑음",
      temp: null,
      offline: true,
    };
    applyTheme(fallbackTheme);
  }
}

function applyTheme(themeId) {
  const theme = WEATHER_THEMES[themeId] || WEATHER_THEMES.sunny;
  state.activeThemeId = theme.id;

  document.documentElement.dataset.weather = theme.id;
  const themeMeta = document.getElementById("theme-color-meta");
  if (themeMeta) {
    themeMeta.setAttribute("content", THEME_META_COLORS[theme.id] || "#F7EFE2");
  }

  if (atmosphere) {
    atmosphere.setTheme(theme.id);
  }
  if (cartoonStage) {
    cartoonStage.setTheme(theme.id);
  }

  setText("weather-headline", theme.headline);
  setText("weather-subcopy", theme.subcopy);
  setText("cartoon-chip-icon", theme.icon);

  const curTemp = state.liveWeather && typeof state.liveWeather.temp === "number" ? state.liveWeather.temp : null;
  const nextOutfit = resolveOutfitMode(theme.id, curTemp);
  if (nextOutfit !== state.outfitMode) {
    state.outfitMode = nextOutfit;
    renderAlleyCharacters();
  }
  setText("outfit-mode-tag", getOutfitBadgeText(state.outfitMode, curTemp));

  if (state.liveWeather && !state.liveWeather.offline) {
    const lw = state.liveWeather;
    const range =
      lw.minTemp !== null && lw.maxTemp !== null ? ` · 최저 ${lw.minTemp}° / 최고 ${lw.maxTemp}°` : "";
    setText("weather-metrics", `${theme.icon} ${lw.koDesc} ${lw.temp}°C (체감 ${lw.feelsLike}°C · 습도 ${lw.humidity}%${range} · ${lw.fetchedAt} 기준)`);
    setText("cartoon-chip-text", `성남시 수정구 · ${lw.koDesc} ${lw.temp}°C`);
  } else if (state.liveWeather && state.liveWeather.offline) {
    setText("weather-metrics", `${theme.icon} 성남시 수정구 ${theme.label} 분위기`);
    setText("cartoon-chip-text", `성남시 수정구 · ${theme.label}`);
  }

  updateHeaderWeatherPill();
  renderDailyRecommendation(theme.id);
  renderMenuGrid(state.activeFilter);
}

function updateHeaderWeatherPill() {
  const pillText = document.getElementById("header-weather-text");
  if (!pillText) return;
  const theme = WEATHER_THEMES[state.activeThemeId] || WEATHER_THEMES.sunny;

  if (state.liveWeather && !state.liveWeather.offline) {
    pillText.textContent = `수정구 ${state.liveWeather.koDesc} ${state.liveWeather.temp}°C`;
  } else {
    pillText.textContent = `수정구 · ${theme.label}`;
  }
}

function renderJanCalendar() {
  const host = document.getElementById("jan-calendar-widget");
  if (!host) return;

  const cal = INSTAGRAM_LIVE.calendar2027Jan;
  const kst = getKstDateParts();
  const isThisMonth = kst.year === cal.year && kst.month === cal.month;
  const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

  const cells = [];
  for (let i = 0; i < cal.firstDayWeekday; i++) {
    cells.push(`<span class="cal-cell" aria-hidden="true"></span>`);
  }
  for (let day = 1; day <= cal.daysInMonth; day++) {
    const col = (cal.firstDayWeekday + day - 1) % 7;
    const isSun = col === 0 || cal.redHolidays.includes(day);
    const isOpen = cal.openDays.includes(day);
    const isToday = isThisMonth && kst.day === day;
    const cls = ["cal-cell", isSun ? "is-sun" : "", isOpen ? "is-open" : "", isToday ? "is-today" : ""]
      .filter(Boolean)
      .join(" ");
    cells.push(
      `<span class="${cls}" aria-label="${cal.month}월 ${day}일 ${isOpen ? "영업일" : "휴무일"}">${day}</span>`
    );
  }

  host.innerHTML = `
    <div class="cal-top-bar">
      <span class="cal-badge">인스타 공식 공지 · 2026.12.31</span>
      <span class="cal-legend"><span class="cal-legend-dot" aria-hidden="true"></span>영업일 (목·금·토)</span>
    </div>
    <div class="cal-header-title">
      <span class="cal-brand">${cal.title}</span>
      <div class="cal-month-row">
        <span>2027 ${cal.month}월</span>
        <span class="cal-open-pill">영업일</span>
      </div>
    </div>
    <div class="cal-grid cal-weekdays">
      ${weekdays.map((w) => `<span>${w}</span>`).join("")}
    </div>
    <div class="cal-grid">
      ${cells.join("")}
    </div>
  `;
}

function initAlleyCharacters() {
  renderAlleyCharacters();
  setActiveAlleyReview(0);

  const nextBtn = document.getElementById("next-reaction-btn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      advanceAlleyReview();
      resetAlleyTimer();
    });
  }
  resetAlleyTimer();
}

function renderAlleyCharacters() {
  const container = document.getElementById("alley-sidewalk");
  if (!container) return;

  const emotes = ["♥", "✨", "🍪", "☕", "🐾"];
  container.innerHTML = ALLEY_CHARACTERS.map((char, idx) => {
    const isSpeaking = idx === state.alleyIdx;
    return `
      <button
        type="button"
        class="alley-char-btn ${isSpeaking ? "is-speaking" : ""}"
        data-char-idx="${idx}"
        style="--char-delay: ${(idx * 0.65).toFixed(2)}s"
        aria-label="${char.label}의 리뷰 보기"
      >
        <span class="char-emote" aria-hidden="true">${emotes[idx % emotes.length]}</span>
        ${renderCharacterSvg(char, state.outfitMode)}
      </button>
    `;
  }).join("");

  container.querySelectorAll(".alley-char-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.charIdx);
      if (idx === state.alleyIdx) {
        state.alleyExtraMode = !state.alleyExtraMode;
      } else {
        state.alleyExtraMode = false;
      }
      setActiveAlleyReview(idx);
      resetAlleyTimer();
    });
  });
}

function setActiveAlleyReview(idx) {
  state.alleyIdx = idx % NAVER_ALLEY_REVIEWS.length;
  const rev = NAVER_ALLEY_REVIEWS[state.alleyIdx];
  const line = state.alleyExtraMode && rev.extraLine ? rev.extraLine : rev.line;

  setText("alley-speech-line", `“${line}”`);
  setText("alley-speech-author", `${rev.author} · 네이버 방문자 리뷰`);

  const bubble = document.getElementById("comic-speech-bubble");
  if (bubble) {
    const pointerStops = ["13%", "31%", "50%", "69%", "86%"];
    bubble.style.setProperty("--pointer-left", pointerStops[state.alleyIdx] || "13%");
  }

  const buttons = document.querySelectorAll(".alley-char-btn");
  buttons.forEach((btn, i) => {
    btn.classList.toggle("is-speaking", i === state.alleyIdx);
  });
}

function advanceAlleyReview() {
  const nextIdx = (state.alleyIdx + 1) % NAVER_ALLEY_REVIEWS.length;
  if (nextIdx === 0) {
    state.alleyExtraMode = !state.alleyExtraMode;
  }
  setActiveAlleyReview(nextIdx);
}

function resetAlleyTimer() {
  clearInterval(alleyTimer);
  alleyTimer = setInterval(advanceAlleyReview, 4200);
}

function renderTasteMeters(container, notes) {
  if (!container) return;
  const specs = [
    { label: "고소함", val: notes.nutty },
    { label: "달콤함", val: notes.sweet },
    { label: "바삭함", val: notes.crisp },
  ];
  container.innerHTML = specs
    .map((s) => {
      const dots = Array.from({ length: 5 }, (_, i) => {
        return `<span class="meter-dot ${i < s.val ? "is-filled" : ""}" aria-hidden="true"></span>`;
      }).join("");
      return `
        <div class="meter-item" aria-label="${s.label} 5점 중 ${s.val}점">
          <span class="meter-label">${s.label}</span>
          <div class="meter-dots">${dots}</div>
        </div>
      `;
    })
    .join("");
}

function renderDailyRecommendation(themeId) {
  const rec = getDailyRecommendation(themeId);
  const { dateLabel, theme, primary, secondary } = rec;
  state.primaryPickId = primary.id;

  setText("recommend-date-label", `${dateLabel} · TODAY'S RECOMMENDATION`);
  setText("recommend-section-title", theme.recommendTitle);
  setText("recommend-reason", theme.recommendReason);

  const pImg = document.getElementById("primary-pick-img");
  if (pImg) {
    pImg.src = primary.image || "./assets/hero-bakery.jpg";
    pImg.alt = `${primary.name} - 메뉴 예시 이미지`;
  }
  setText("primary-pick-badge", primary.isRealPhoto ? "📷 매장 실제 사진" : `${theme.icon} 어울리는 추천 · 예시 이미지`);
  setText("primary-pick-category", primary.categoryLabel);
  setText("primary-pick-price", primary.priceText);
  setText("primary-pick-name", primary.name);
  setText("primary-pick-en", primary.english);
  setText("primary-pick-story", primary.story);
  setText("primary-pick-pairing", primary.pairing);
  setText("primary-pick-tip", primary.bakerTip);
  renderTasteMeters(document.getElementById("primary-taste-meters"), primary.notes);

  const sImg = document.getElementById("secondary-pick-img");
  if (sImg) {
    sImg.src = secondary.image || "./assets/hero-bakery.jpg";
    sImg.alt = `${secondary.name} - 짝꿍 추천 메뉴`;
  }
  setText("secondary-pick-badge", secondary.badge || "짝꿍 추천");
  setText("secondary-pick-price", secondary.priceText);
  setText("secondary-pick-name", secondary.name);
  setText("secondary-pick-desc", secondary.shortDesc);

  const sCard = document.getElementById("secondary-pick-card");
  if (sCard) {
    sCard.onclick = () => openMenuModal(secondary.id);
    sCard.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openMenuModal(secondary.id);
      }
    };
  }
}

// 메뉴 필터 바인딩

function bindMenuFilters() {
  const tabs = document.querySelectorAll(".filter-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      state.activeFilter = filter;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderMenuGrid(filter);
    });
  });
}

function renderMenuGrid(filter) {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;

  const categoriesToRender =
    filter === "all" ? MENU_CATEGORIES : MENU_CATEGORIES.filter((cat) => cat.id === filter);

  grid.classList.toggle("is-single", filter !== "all");

  grid.innerHTML = categoriesToRender
    .map((cat) => {
      const items = MENU_ITEMS.filter((item) => item.category === cat.id);
      const rowsHtml = items
        .map((item) => {
          const isToday = item.id === state.primaryPickId;
          const badgeHtml = isToday
            ? `<span class="price-item-badge is-today">오늘 추천</span>`
            : item.badge
              ? `<span class="price-item-badge">${item.badge}</span>`
              : "";

          return `
            <button type="button" class="price-item-row" data-menu-id="${item.id}">
              <span class="price-item-main">
                <span class="price-item-title-line">
                  <span class="price-item-name">${item.name}</span>
                  ${badgeHtml}
                </span>
                <p class="price-item-sub">${item.shortDesc}</p>
              </span>
              <span class="price-item-val">${item.priceText}</span>
            </button>
          `;
        })
        .join("");

      return `
        <section class="price-group-card" aria-label="${cat.label}">
          <div class="price-group-head">
            <h3>${cat.label}</h3>
            <span class="price-group-sub">${cat.sub}</span>
          </div>
          <div class="price-item-list">
            ${rowsHtml}
          </div>
        </section>
      `;
    })
    .join("");

  grid.querySelectorAll(".price-item-row").forEach((row) => {
    row.addEventListener("click", () => openMenuModal(row.dataset.menuId));
  });
}

function openMenuModal(menuId) {
  const item = MENU_ITEMS.find((m) => m.id === menuId);
  const modal = document.getElementById("menu-modal");
  if (!item || !modal) return;

  const mediaWrap = document.getElementById("modal-menu-media");
  const img = document.getElementById("modal-menu-img");
  if (mediaWrap && img) {
    if (item.image) {
      mediaWrap.classList.remove("hidden");
      img.src = item.image;
      img.alt = item.name;
    } else {
      mediaWrap.classList.add("hidden");
      img.src = "";
      img.alt = "";
    }
  }
  setText("modal-menu-badge", item.isRealPhoto ? "📷 매장 실제 사진" : "연출 예시 이미지");
  setText("modal-menu-category", item.categoryLabel);
  setText("modal-menu-price", item.priceText);
  setText("modal-menu-title", item.name);
  setText("modal-menu-en", item.english);
  setText("modal-menu-story", item.story);
  setText("modal-menu-pairing", item.pairing);
  setText("modal-menu-allergens", item.allergens);
  setText("modal-menu-tip", item.bakerTip);
  renderTasteMeters(document.getElementById("modal-menu-meters"), item.notes);

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function getDefaultSiteUrl() {
  if (
    (location.protocol === "http:" || location.protocol === "https:") &&
    !isLocalPreviewUrl(location.href)
  ) {
    return `${location.origin}${location.pathname}`;
  }
  return PUBLISHED_SITE_URL;
}

function isLocalPreviewUrl(urlStr) {
  return /^(file:|https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$))/i.test((urlStr || "").trim());
}

function updateQrLocalHint(urlStr) {
  const hint = document.getElementById("qr-local-hint");
  if (!hint) return;
  hint.classList.toggle("hidden", !isLocalPreviewUrl(urlStr));
}

function openQrModal() {
  const modal = document.getElementById("qr-modal");
  const input = document.getElementById("qr-url-input");
  if (!modal || !input) return;

  if (!input.value) {
    input.value = getDefaultSiteUrl();
  }
  renderQrPreview(input.value);
  updateQrLocalHint(input.value);

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function renderQrPreview(urlText) {
  const container = document.getElementById("qr-svg-container");
  if (!container) return;
  const safeUrl = (urlText || "").trim() || getDefaultSiteUrl();
  container.innerHTML = createQrSvg(safeUrl, { fg: "#2B2017", bg: "#FFFFFF", quiet: 3 });
}

function openMenuBoardModal() {
  const modal = document.getElementById("menu-board-modal");
  if (!modal) return;
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add("hidden");
  const anyOpen = Array.from(document.querySelectorAll(".modal-backdrop")).some(
    (m) => !m.classList.contains("hidden")
  );
  if (!anyOpen) {
    document.body.style.overflow = "";
  }
}

function bindModals() {
  ["open-menu-board-btn", "hero-open-menu-btn", "hero-picks-all-btn", "recommend-open-menu-btn", "mobile-menu-btn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openMenuBoardModal);
  });

  const qrBtn = document.getElementById("open-qr-btn");
  if (qrBtn) qrBtn.addEventListener("click", openQrModal);

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const menuDetail = document.getElementById("menu-modal");
      if (menuDetail && !menuDetail.classList.contains("hidden")) {
        closeModal("menu-modal");
        return;
      }
      closeModal("menu-board-modal");
      closeModal("qr-modal");
    }
  });

  const qrInput = document.getElementById("qr-url-input");
  if (qrInput) {
    qrInput.addEventListener("input", () => {
      renderQrPreview(qrInput.value);
      updateQrLocalHint(qrInput.value);
    });
  }

  const stage = document.getElementById("qr-print-stage");
  document.querySelectorAll(".qr-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".qr-tab").forEach((t) => t.classList.toggle("is-active", t === tab));
      if (stage) stage.dataset.cardStyle = tab.dataset.qrStyle;
    });
  });

  const printBtn = document.getElementById("print-qr-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  const copyUrlBtn = document.getElementById("copy-url-btn");
  if (copyUrlBtn && qrInput) {
    copyUrlBtn.addEventListener("click", () => copyToClipboard(qrInput.value.trim(), "QR 연결 주소를 복사했어요."));
  }
}

function bindAddressCopy() {
  const btn = document.getElementById("copy-address-btn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    copyToClipboard(SHOP_INFO.address, "방앗간쿠키집 주소를 복사했어요.");
  });
}

async function copyToClipboard(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    showToast(successMsg);
  }
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}
