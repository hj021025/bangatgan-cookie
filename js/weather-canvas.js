// 성남시 수정구 날씨에 맞춰 실시간 반응하는 대기(Atmosphere) 캔버스 엔진
// 맑음(햇살·부유하는 빛 입자), 흐림(부드러운 구름·안개), 비(빗줄기·창가 물방울), 눈(다층 눈송이), 노을(따뜻한 저녁 빛)

export class WeatherAtmosphereCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.theme = "sunny";
    this.width = 0;
    this.height = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.particles = [];
    this.droplets = [];
    this.clouds = [];
    this.rafId = null;
    this.lastTime = 0;
    this.elapsed = 0;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.handleResize = this.handleResize.bind(this);
    this.tick = this.tick.bind(this);

    window.addEventListener("resize", this.handleResize, { passive: true });
    this.handleResize();
    this.start();
  }

  handleResize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.seedScene();
  }

  setTheme(themeId) {
    if (this.theme === themeId && this.particles.length > 0) return;
    this.theme = themeId;
    this.seedScene();
    if (this.reducedMotion) {
      this.renderFrame(0.016);
    }
  }

  seedScene() {
    this.particles = [];
    this.droplets = [];
    this.clouds = [];

    const areaScale = Math.max(0.55, Math.min(1.3, (this.width * this.height) / (1200 * 800)));

    if (this.theme === "sunny") {
      // 따스한 창가 햇살 속 천천히 떠다니는 금빛 먼지/밀가루 입자
      const count = Math.floor(38 * areaScale);
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 1.2 + Math.random() * 3.2,
          vx: 4 + Math.random() * 9,
          vy: -4 - Math.random() * 8,
          alpha: 0.16 + Math.random() * 0.34,
          phase: Math.random() * Math.PI * 2,
        });
      }
    } else if (this.theme === "cloudy") {
      // 부드럽게 흘러가는 반투명 구름과 포근한 오븐 수증기 결
      const count = Math.max(5, Math.floor(8 * areaScale));
      for (let i = 0; i < count; i++) {
        this.clouds.push({
          x: Math.random() * (this.width + 360) - 180,
          y: Math.random() * this.height * 0.85,
          rx: 140 + Math.random() * 210,
          ry: 55 + Math.random() * 75,
          speed: 5 + Math.random() * 9,
          alpha: 0.14 + Math.random() * 0.14,
        });
      }
      const motes = Math.floor(18 * areaScale);
      for (let i = 0; i < motes; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 1.5 + Math.random() * 2.5,
          vx: 5 + Math.random() * 6,
          vy: -3 - Math.random() * 4,
          alpha: 0.1 + Math.random() * 0.16,
          phase: Math.random() * Math.PI * 2,
        });
      }
    } else if (this.theme === "rainy") {
      // 사선으로 떨어지는 빗줄기 + 유리창에 맺히는 빗방울
      const rainCount = Math.floor(95 * areaScale);
      for (let i = 0; i < rainCount; i++) {
        const depth = 0.45 + Math.random() * 0.85;
        this.particles.push({
          x: Math.random() * (this.width + 200) - 100,
          y: Math.random() * this.height,
          len: 14 + depth * 22,
          speed: 360 + depth * 320,
          vx: -58 - depth * 28,
          alpha: 0.14 + depth * 0.22,
          width: 0.8 + depth * 0.65,
        });
      }
      const dropCount = Math.floor(24 * areaScale);
      for (let i = 0; i < dropCount; i++) {
        this.droplets.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 2 + Math.random() * 4.2,
          slideSpeed: Math.random() > 0.65 ? 10 + Math.random() * 26 : 0,
          pauseTimer: Math.random() * 4,
          alpha: 0.16 + Math.random() * 0.2,
        });
      }
    } else if (this.theme === "snowy") {
      // 원근감이 살아있는 3단계 눈송이
      const snowCount = Math.floor(85 * areaScale);
      for (let i = 0; i < snowCount; i++) {
        const layer = Math.random();
        const r = layer < 0.55 ? 1.5 + Math.random() * 1.8 : layer < 0.88 ? 3 + Math.random() * 2.4 : 5.2 + Math.random() * 2.6;
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r,
          vy: 20 + r * 9 + Math.random() * 12,
          driftAmp: 12 + Math.random() * 22,
          driftFreq: 0.5 + Math.random() * 0.9,
          wind: 8 + Math.random() * 10,
          phase: Math.random() * Math.PI * 2,
          alpha: layer > 0.88 ? 0.35 : 0.45 + Math.random() * 0.4,
          soft: layer > 0.85,
        });
      }
    } else if (this.theme === "sunset") {
      // 노을과 따뜻한 오븐의 불빛처럼 일렁이는 금빛 잔광 입자
      const count = Math.floor(42 * areaScale);
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 1.4 + Math.random() * 3.4,
          vx: -4 + Math.random() * 8,
          vy: -8 - Math.random() * 14,
          alpha: 0.14 + Math.random() * 0.32,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }
  }

  start() {
    if (this.reducedMotion) {
      this.renderFrame(0.016);
      return;
    }
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  tick(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    this.elapsed += dt;
    this.renderFrame(dt);
    this.rafId = requestAnimationFrame(this.tick);
  }

  renderFrame(dt) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    if (this.theme === "sunny") {
      this.drawSunny(ctx, dt);
    } else if (this.theme === "cloudy") {
      this.drawCloudy(ctx, dt);
    } else if (this.theme === "rainy") {
      this.drawRainy(ctx, dt);
    } else if (this.theme === "snowy") {
      this.drawSnowy(ctx, dt);
    } else if (this.theme === "sunset") {
      this.drawSunset(ctx, dt);
    }
  }

  drawSunny(ctx, dt) {
    // 1. 우상단 창가에서 비스듬히 내려오는 따뜻한 햇살 광선
    const pulse = 0.88 + Math.sin(this.elapsed * 0.55) * 0.12;
    const sunGrad = ctx.createRadialGradient(
      this.width * 0.88,
      this.height * 0.06,
      10,
      this.width * 0.88,
      this.height * 0.06,
      Math.max(this.width, this.height) * 0.72
    );
    sunGrad.addColorStop(0, `rgba(255, 224, 152, ${0.42 * pulse})`);
    sunGrad.addColorStop(0.35, `rgba(248, 204, 124, ${0.18 * pulse})`);
    sunGrad.addColorStop(1, "rgba(255, 240, 210, 0)");
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, this.width, this.height);

    // 대각선 창살 햇빛 리본
    ctx.save();
    for (let i = 0; i < 3; i++) {
      const shift = Math.sin(this.elapsed * 0.35 + i * 1.4) * 18;
      const startX = this.width * (0.58 + i * 0.17) + shift;
      const beamGrad = ctx.createLinearGradient(startX, 0, startX - 240, this.height * 0.85);
      beamGrad.addColorStop(0, "rgba(255, 238, 194, 0.22)");
      beamGrad.addColorStop(0.6, "rgba(255, 226, 165, 0.07)");
      beamGrad.addColorStop(1, "rgba(255, 226, 165, 0)");
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(startX, 0);
      ctx.lineTo(startX + 95, 0);
      ctx.lineTo(startX - 180, this.height * 0.88);
      ctx.lineTo(startX - 310, this.height * 0.88);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 2. 햇살 속에서 반짝이는 부유 입자
    for (const p of this.particles) {
      if (!this.reducedMotion) {
        p.x += (p.vx + Math.sin(this.elapsed * 0.7 + p.phase) * 5) * dt;
        p.y += p.vy * dt;
        if (p.y < -10) p.y = this.height + 10;
        if (p.x > this.width + 10) p.x = -10;
      }
      const shimmer = 0.65 + 0.35 * Math.sin(this.elapsed * 1.8 + p.phase);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(218, 148, 56, ${p.alpha * shimmer})`;
      ctx.fill();
    }
  }

  drawCloudy(ctx, dt) {
    // 부드럽게 흐르는 구름 덩어리
    for (const c of this.clouds) {
      if (!this.reducedMotion) {
        c.x += c.speed * dt;
        if (c.x - c.rx > this.width + 120) {
          c.x = -c.rx - 100;
        }
      }
      const grad = ctx.createRadialGradient(c.x, c.y, 10, c.x, c.y, c.rx);
      grad.addColorStop(0, `rgba(255, 253, 249, ${c.alpha})`);
      grad.addColorStop(0.55, `rgba(235, 232, 226, ${c.alpha * 0.65})`);
      grad.addColorStop(1, "rgba(235, 232, 226, 0)");

      ctx.save();
      ctx.scale(1, c.ry / c.rx);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(c.x, c.y * (c.rx / c.ry), c.rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 잔잔한 공기 입자
    for (const p of this.particles) {
      if (!this.reducedMotion) {
        p.x += p.vx * dt;
        p.y += (p.vy + Math.sin(this.elapsed + p.phase) * 3) * dt;
        if (p.y < -10) p.y = this.height + 10;
        if (p.x > this.width + 10) p.x = -10;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(145, 134, 122, ${p.alpha})`;
      ctx.fill();
    }
  }

  drawRainy(ctx, dt) {
    // 1. 카페 창가 너머로 은은히 비치는 따뜻한 오븐 등불 글로우
    const lampGrad = ctx.createRadialGradient(
      this.width * 0.16,
      this.height * 0.18,
      20,
      this.width * 0.16,
      this.height * 0.18,
      this.width * 0.65
    );
    lampGrad.addColorStop(0, "rgba(238, 174, 88, 0.18)");
    lampGrad.addColorStop(0.5, "rgba(238, 174, 88, 0.05)");
    lampGrad.addColorStop(1, "rgba(20, 30, 38, 0)");
    ctx.fillStyle = lampGrad;
    ctx.fillRect(0, 0, this.width, this.height);

    // 2. 사선으로 내리는 빗줄기
    ctx.lineCap = "round";
    for (const r of this.particles) {
      if (!this.reducedMotion) {
        r.x += r.vx * dt;
        r.y += r.speed * dt;
        if (r.y > this.height + 30) {
          r.y = -30 - Math.random() * 80;
          r.x = Math.random() * (this.width + 240) - 40;
        }
        if (r.x < -80) {
          r.x = this.width + 80;
        }
      }
      const dx = (r.vx / r.speed) * r.len;
      ctx.strokeStyle = `rgba(210, 228, 242, ${r.alpha})`;
      ctx.lineWidth = r.width;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x + dx, r.y + r.len);
      ctx.stroke();
    }

    // 3. 유리창에 맺혀 천천히 흘러내리는 빗방울
    for (const d of this.droplets) {
      if (!this.reducedMotion && d.slideSpeed > 0) {
        d.pauseTimer -= dt;
        if (d.pauseTimer <= 0) {
          d.y += d.slideSpeed * dt;
          d.x += Math.sin(d.y * 0.05) * 0.25;
          if (d.y > this.height + 12) {
            d.y = -10;
            d.x = Math.random() * this.width;
            d.pauseTimer = 1 + Math.random() * 4;
          }
        }
      }
      // 물방울 본체
      ctx.beginPath();
      ctx.ellipse(d.x, d.y, d.r * 0.85, d.r * 1.15, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(224, 238, 248, ${d.alpha * 0.55})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(255, 255, 255, ${d.alpha * 0.9})`;
      ctx.lineWidth = 0.7;
      ctx.stroke();

      // 물방울 하이라이트 점
      ctx.beginPath();
      ctx.arc(d.x - d.r * 0.25, d.y - d.r * 0.3, Math.max(0.7, d.r * 0.24), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${d.alpha * 1.4})`;
      ctx.fill();
    }
  }

  drawSnowy(ctx, dt) {
    // 은은한 겨울 서리 빛
    const frostGrad = ctx.createRadialGradient(
      this.width * 0.5,
      0,
      30,
      this.width * 0.5,
      0,
      Math.max(this.width, this.height) * 0.8
    );
    frostGrad.addColorStop(0, "rgba(255, 255, 255, 0.52)");
    frostGrad.addColorStop(0.6, "rgba(218, 232, 246, 0.16)");
    frostGrad.addColorStop(1, "rgba(218, 232, 246, 0)");
    ctx.fillStyle = frostGrad;
    ctx.fillRect(0, 0, this.width, this.height);

    // 소복하게 흩날리는 눈송이
    for (const s of this.particles) {
      if (!this.reducedMotion) {
        s.y += s.vy * dt;
        s.x += (s.wind + Math.sin(this.elapsed * s.driftFreq + s.phase) * s.driftAmp) * dt;
        if (s.y > this.height + 14) {
          s.y = -14;
          s.x = Math.random() * this.width;
        }
        if (s.x > this.width + 16) s.x = -16;
        if (s.x < -16) s.x = this.width + 16;
      }

      if (s.soft) {
        const g = ctx.createRadialGradient(s.x, s.y, 0.5, s.x, s.y, s.r);
        g.addColorStop(0, `rgba(255, 255, 255, ${s.alpha})`);
        g.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.fill();
      }
    }
  }

  drawSunset(ctx, dt) {
    // 지평선 아래에서 올라오는 따뜻한 노을·오븐 잔광
    const pulse = 0.9 + Math.sin(this.elapsed * 0.6) * 0.1;
    const glow = ctx.createRadialGradient(
      this.width * 0.72,
      this.height * 0.14,
      15,
      this.width * 0.72,
      this.height * 0.14,
      Math.max(this.width, this.height) * 0.78
    );
    glow.addColorStop(0, `rgba(238, 146, 74, ${0.28 * pulse})`);
    glow.addColorStop(0.42, `rgba(196, 98, 56, ${0.12 * pulse})`);
    glow.addColorStop(1, "rgba(26, 18, 14, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, this.width, this.height);

    // 천천히 피어오르는 금빛 불티/온기 입자
    for (const p of this.particles) {
      if (!this.reducedMotion) {
        p.x += (p.vx + Math.sin(this.elapsed * 0.9 + p.phase) * 7) * dt;
        p.y += p.vy * dt;
        if (p.y < -12) {
          p.y = this.height + 12;
          p.x = Math.random() * this.width;
        }
        if (p.x < -12) p.x = this.width + 12;
        if (p.x > this.width + 12) p.x = -12;
      }
      const flicker = 0.6 + 0.4 * Math.sin(this.elapsed * 2.2 + p.phase);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(246, 186, 102, ${p.alpha * flicker})`;
      ctx.fill();
    }
  }

  destroy() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener("resize", this.handleResize);
  }
}
