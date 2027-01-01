// 성남시 수정구 날씨에 맞춰 반응하는 대기(Atmosphere) + 카툰 가게 씬 전용 캔버스 엔진

export class WeatherAtmosphereCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.theme = "sunny";
    this.width = 0;
    this.height = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.particles = [];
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
    if (this.reducedMotion) this.renderFrame(0.016);
  }

  seedScene() {
    this.particles = [];
    this.clouds = [];
    const areaScale = Math.max(0.55, Math.min(1.2, (this.width * this.height) / (1200 * 800)));

    if (this.theme === "sunny" || this.theme === "sunset") {
      const count = Math.floor(26 * areaScale);
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 1.4 + Math.random() * 2.6,
          vx: 3 + Math.random() * 6,
          vy: -3 - Math.random() * 6,
          alpha: 0.14 + Math.random() * 0.24,
          phase: Math.random() * Math.PI * 2,
        });
      }
    } else if (this.theme === "cloudy") {
      const count = Math.max(4, Math.floor(6 * areaScale));
      for (let i = 0; i < count; i++) {
        this.clouds.push({
          x: Math.random() * (this.width + 320) - 160,
          y: Math.random() * this.height * 0.75,
          rx: 130 + Math.random() * 190,
          ry: 50 + Math.random() * 65,
          speed: 5 + Math.random() * 8,
          alpha: 0.18 + Math.random() * 0.15,
        });
      }
    } else if (this.theme === "rainy") {
      const count = Math.floor(55 * areaScale);
      for (let i = 0; i < count; i++) {
        const depth = 0.4 + Math.random() * 0.8;
        this.particles.push({
          x: Math.random() * (this.width + 160) - 80,
          y: Math.random() * this.height,
          len: 12 + depth * 18,
          speed: 320 + depth * 260,
          vx: -48 - depth * 22,
          alpha: 0.12 + depth * 0.16,
          width: 0.9 + depth * 0.5,
        });
      }
    } else if (this.theme === "snowy") {
      const count = Math.floor(55 * areaScale);
      for (let i = 0; i < count; i++) {
        const r = 1.8 + Math.random() * 3.2;
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r,
          vy: 18 + r * 8,
          driftAmp: 10 + Math.random() * 18,
          driftFreq: 0.5 + Math.random() * 0.8,
          wind: 6 + Math.random() * 8,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.45 + Math.random() * 0.35,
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

    if (this.theme === "sunny" || this.theme === "sunset") {
      const rgb = this.theme === "sunset" ? "226, 134, 58" : "218, 148, 56";
      for (const p of this.particles) {
        if (!this.reducedMotion) {
          p.x += (p.vx + Math.sin(this.elapsed * 0.7 + p.phase) * 4) * dt;
          p.y += p.vy * dt;
          if (p.y < -10) p.y = this.height + 10;
          if (p.x > this.width + 10) p.x = -10;
        }
        const shimmer = 0.65 + 0.35 * Math.sin(this.elapsed * 1.8 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha * shimmer})`;
        ctx.fill();
      }
    } else if (this.theme === "cloudy") {
      for (const c of this.clouds) {
        if (!this.reducedMotion) {
          c.x += c.speed * dt;
          if (c.x - c.rx > this.width + 100) c.x = -c.rx - 100;
        }
        const grad = ctx.createRadialGradient(c.x, c.y, 10, c.x, c.y, c.rx);
        grad.addColorStop(0, `rgba(255, 253, 249, ${c.alpha})`);
        grad.addColorStop(1, "rgba(255, 253, 249, 0)");
        ctx.save();
        ctx.scale(1, c.ry / c.rx);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(c.x, c.y * (c.rx / c.ry), c.rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else if (this.theme === "rainy") {
      ctx.lineCap = "round";
      for (const r of this.particles) {
        if (!this.reducedMotion) {
          r.x += r.vx * dt;
          r.y += r.speed * dt;
          if (r.y > this.height + 24) {
            r.y = -24;
            r.x = Math.random() * (this.width + 180) - 40;
          }
          if (r.x < -60) r.x = this.width + 60;
        }
        const dx = (r.vx / r.speed) * r.len;
        ctx.strokeStyle = `rgba(92, 126, 152, ${r.alpha})`;
        ctx.lineWidth = r.width;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x + dx, r.y + r.len);
        ctx.stroke();
      }
    } else if (this.theme === "snowy") {
      for (const s of this.particles) {
        if (!this.reducedMotion) {
          s.y += s.vy * dt;
          s.x += (s.wind + Math.sin(this.elapsed * s.driftFreq + s.phase) * s.driftAmp) * dt;
          if (s.y > this.height + 10) {
            s.y = -10;
            s.x = Math.random() * this.width;
          }
          if (s.x > this.width + 12) s.x = -12;
          if (s.x < -12) s.x = this.width + 12;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.fill();
      }
    }
  }
}

/**
 * 방앗간쿠키집 카툰 일러스트 프레임 위에서 작동하는 만화풍 날씨 씬 엔진
 * (만화 해님·구름·빗방울 튀김·눈송이·노을 반짝임)
 */
export class CartoonStageCanvas {
  constructor(canvas, container) {
    this.canvas = canvas;
    this.container = container;
    this.ctx = canvas.getContext("2d");
    this.theme = "sunny";
    this.width = 0;
    this.height = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.items = [];
    this.splashes = [];
    this.clouds = [];
    this.elapsed = 0;
    this.lastTime = 0;
    this.rafId = null;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.resize = this.resize.bind(this);
    this.tick = this.tick.bind(this);

    if (typeof ResizeObserver !== "undefined" && this.container) {
      this.ro = new ResizeObserver(this.resize);
      this.ro.observe(this.container);
    }
    window.addEventListener("resize", this.resize, { passive: true });
    this.resize();
    this.start();
  }

  resize() {
    if (!this.container) return;
    const rect = this.container.getBoundingClientRect();
    this.width = Math.max(200, Math.floor(rect.width));
    this.height = Math.max(160, Math.floor(rect.height));
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.seed();
  }

  setTheme(themeId) {
    this.theme = themeId || "sunny";
    this.seed();
    if (this.reducedMotion) this.draw(0.016);
  }

  seed() {
    this.items = [];
    this.splashes = [];
    this.clouds = [];

    // 맑음/흐림/노을용 만화 구름
    if (["sunny", "cloudy", "sunset"].includes(this.theme)) {
      const cloudCount = this.theme === "cloudy" ? 5 : 3;
      for (let i = 0; i < cloudCount; i++) {
        this.clouds.push({
          x: (this.width / cloudCount) * i + Math.random() * 60,
          y: this.height * (0.09 + Math.random() * 0.14),
          scale: this.theme === "cloudy" ? 0.85 + Math.random() * 0.45 : 0.65 + Math.random() * 0.3,
          speed: 7 + Math.random() * 8,
        });
      }
    }

    if (this.theme === "sunny" || this.theme === "sunset") {
      for (let i = 0; i < 22; i++) {
        this.items.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height * 0.85,
          r: 1.5 + Math.random() * 2.5,
          vy: -6 - Math.random() * 8,
          vx: -2 + Math.random() * 4,
          phase: Math.random() * Math.PI * 2,
        });
      }
    } else if (this.theme === "rainy") {
      for (let i = 0; i < 58; i++) {
        this.items.push({
          x: Math.random() * (this.width + 80) - 20,
          y: Math.random() * this.height,
          len: 12 + Math.random() * 14,
          vy: 330 + Math.random() * 220,
          vx: -55 - Math.random() * 20,
          alpha: 0.35 + Math.random() * 0.35,
        });
      }
      for (let i = 0; i < 8; i++) {
        this.splashes.push({
          x: this.width * (0.12 + Math.random() * 0.76),
          y: this.height * (0.86 + Math.random() * 0.1),
          progress: Math.random(),
          speed: 1.2 + Math.random() * 0.8,
        });
      }
    } else if (this.theme === "snowy") {
      for (let i = 0; i < 60; i++) {
        this.items.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 2 + Math.random() * 3.4,
          vy: 26 + Math.random() * 28,
          drift: 12 + Math.random() * 14,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.65 + Math.random() * 0.35,
        });
      }
    }
  }

  start() {
    if (this.reducedMotion) {
      this.draw(0.016);
      return;
    }
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  tick(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    this.elapsed += dt;
    this.draw(dt);
    this.rafId = requestAnimationFrame(this.tick);
  }

  drawCartoonCloud(ctx, x, y, scale, fill, stroke) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.beginPath();
    ctx.arc(0, 0, 18, Math.PI * 0.5, Math.PI * 1.5);
    ctx.arc(16, -10, 18, Math.PI * 1.0, Math.PI * 1.85);
    ctx.arc(36, -4, 15, Math.PI * 1.3, Math.PI * 0.25);
    ctx.arc(38, 6, 12, Math.PI * 1.8, Math.PI * 0.5);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = stroke;
    ctx.stroke();
    ctx.restore();
  }

  drawCartoonSun(ctx, cx, cy, isSunset) {
    ctx.save();
    const rot = this.elapsed * 0.22;
    const rays = 10;
    const coreR = isSunset ? 22 : 20;

    // 햇살 글로우
    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 78);
    grad.addColorStop(0, isSunset ? "rgba(255, 168, 86, 0.55)" : "rgba(255, 224, 120, 0.6)");
    grad.addColorStop(1, "rgba(255, 224, 120, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 78, 0, Math.PI * 2);
    ctx.fill();

    // 만화 스타일 햇살 선
    ctx.strokeStyle = isSunset ? "rgba(232, 118, 52, 0.72)" : "rgba(224, 152, 42, 0.75)";
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    for (let i = 0; i < rays; i++) {
      const a = rot + (i * Math.PI * 2) / rays;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (coreR + 6), cy + Math.sin(a) * (coreR + 6));
      ctx.lineTo(cx + Math.cos(a) * (coreR + 14), cy + Math.sin(a) * (coreR + 14));
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
    ctx.fillStyle = isSunset ? "#F28D4B" : "#FFD56B";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#8C4E1B";
    ctx.stroke();
    ctx.restore();
  }

  draw(dt) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // 1. 상단 하늘 틴트 (가게 일러스트 하늘에 자연스럽게 날씨 분위기 입히기)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, this.height * 0.48);
    if (this.theme === "rainy") {
      skyGrad.addColorStop(0, "rgba(74, 102, 126, 0.42)");
      skyGrad.addColorStop(1, "rgba(74, 102, 126, 0)");
    } else if (this.theme === "cloudy") {
      skyGrad.addColorStop(0, "rgba(186, 186, 182, 0.36)");
      skyGrad.addColorStop(1, "rgba(186, 186, 182, 0)");
    } else if (this.theme === "snowy") {
      skyGrad.addColorStop(0, "rgba(198, 220, 240, 0.42)");
      skyGrad.addColorStop(1, "rgba(198, 220, 240, 0)");
    } else if (this.theme === "sunset") {
      skyGrad.addColorStop(0, "rgba(242, 152, 88, 0.36)");
      skyGrad.addColorStop(1, "rgba(242, 152, 88, 0)");
    } else {
      skyGrad.addColorStop(0, "rgba(255, 228, 158, 0.25)");
      skyGrad.addColorStop(1, "rgba(255, 228, 158, 0)");
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, this.width, this.height * 0.5);

    // 2. 만화 해님 (맑음 / 노을)
    if (this.theme === "sunny") {
      this.drawCartoonSun(ctx, this.width * 0.85, this.height * 0.14, false);
    } else if (this.theme === "sunset") {
      this.drawCartoonSun(ctx, this.width * 0.83, this.height * 0.19, true);
    }

    // 3. 만화 구름
    if (this.clouds.length > 0) {
      const fill = this.theme === "sunset" ? "rgba(255, 228, 206, 0.9)" : "rgba(255, 253, 247, 0.92)";
      const stroke = this.theme === "cloudy" ? "rgba(116, 108, 98, 0.45)" : "rgba(146, 108, 72, 0.38)";
      for (const c of this.clouds) {
        if (!this.reducedMotion) {
          c.x += c.speed * dt;
          if (c.x > this.width + 70) c.x = -90;
        }
        this.drawCartoonCloud(ctx, c.x, c.y, c.scale, fill, stroke);
      }
    }

    // 4. 비 / 눈 / 반짝 입자
    if (this.theme === "rainy") {
      ctx.lineCap = "round";
      for (const r of this.items) {
        if (!this.reducedMotion) {
          r.x += r.vx * dt;
          r.y += r.vy * dt;
          if (r.y > this.height) {
            r.y = -15;
            r.x = Math.random() * (this.width + 80);
          }
          if (r.x < -30) r.x = this.width + 20;
        }
        const dx = (r.vx / r.vy) * r.len;
        ctx.strokeStyle = `rgba(218, 236, 252, ${r.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x + dx, r.y + r.len);
        ctx.stroke();
      }
      // 보도블록 위 만화 물방울 튀김
      for (const sp of this.splashes) {
        if (!this.reducedMotion) {
          sp.progress += sp.speed * dt;
          if (sp.progress > 1) {
            sp.progress = 0;
            sp.x = this.width * (0.12 + Math.random() * 0.76);
          }
        }
        const rx = 4 + sp.progress * 12;
        const ry = 1.5 + sp.progress * 3.5;
        ctx.strokeStyle = `rgba(232, 244, 255, ${(1 - sp.progress) * 0.65})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.ellipse(sp.x, sp.y, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (this.theme === "snowy") {
      for (const s of this.items) {
        if (!this.reducedMotion) {
          s.y += s.vy * dt;
          s.x += Math.sin(this.elapsed * 1.2 + s.phase) * s.drift * dt;
          if (s.y > this.height + 8) {
            s.y = -8;
            s.x = Math.random() * this.width;
          }
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.fill();
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = "rgba(130, 158, 184, 0.45)";
        ctx.stroke();
      }
    } else if (this.theme === "sunny" || this.theme === "sunset") {
      for (const p of this.items) {
        if (!this.reducedMotion) {
          p.y += p.vy * dt;
          p.x += (p.vx + Math.sin(this.elapsed + p.phase) * 3) * dt;
          if (p.y < -8) p.y = this.height * 0.85;
        }
        const a = 0.35 + 0.35 * Math.sin(this.elapsed * 2 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = this.theme === "sunset" ? `rgba(255, 206, 118, ${a})` : `rgba(255, 240, 168, ${a})`;
        ctx.fill();
      }
    }
  }
}
