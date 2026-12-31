(() => {
  const envelopeBtn = document.getElementById("envelope-btn");
  const envelope = document.getElementById("envelope");
  const overlay = document.getElementById("letter-overlay");
  const backdrop = document.getElementById("letter-backdrop");
  const closeBtn = document.getElementById("letter-close");
  const foldBtn = document.getElementById("fold-btn");
  const letterScroll = document.getElementById("letter-scroll");
  const burstLayer = document.getElementById("burst-layer");
  const toggleFireworksBtn = document.getElementById("toggle-fireworks");
  const canvas = document.getElementById("fireworks-canvas");
  const ctx = canvas.getContext("2d");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let isOpening = false;
  let isOpen = false;
  let openTimer = null;

  /* ---------------- Hiệu ứng trái tim & tia sáng khi mở thư ---------------- */
  function spawnHeartBurst() {
    if (prefersReducedMotion) return;
    const rect = envelope.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.48;
    const colors = ["#e87b92", "#f5a3b5", "#f6d08e", "#fbe8d0", "#d94f68"];
    const total = 22;

    for (let i = 0; i < total; i++) {
      const el = document.createElement("span");
      el.className = "burst-particle";
      const isHeart = i % 3 !== 0;
      const size = isHeart ? 12 + Math.random() * 14 : 6 + Math.random() * 7;
      const angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.35;
      const dist = 95 + Math.random() * 165;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - 45 - Math.random() * 55;
      const color = colors[Math.floor(Math.random() * colors.length)];

      el.style.left = `${cx}px`;
      el.style.top = `${cy}px`;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.setProperty("--tx", `${tx.toFixed(1)}px`);
      el.style.setProperty("--ty", `${ty.toFixed(1)}px`);
      el.style.setProperty("--rot", `${((Math.random() - 0.5) * 70).toFixed(1)}deg`);
      el.style.setProperty("--sc", `${(0.75 + Math.random() * 0.5).toFixed(2)}`);
      el.style.setProperty("--dur", `${(1.1 + Math.random() * 0.65).toFixed(2)}s`);

      if (isHeart) {
        el.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}"><path d="M12 20.6l-1.2-1.1C5.9 15 3 12.3 3 8.9 3 6.2 5.1 4.2 7.7 4.2c1.5 0 3 .7 4.3 2 1.3-1.3 2.8-2 4.3-2C18.9 4.2 21 6.2 21 8.9c0 3.4-2.9 6.1-7.8 10.6L12 20.6z"/></svg>`;
      } else {
        el.style.borderRadius = "50%";
        el.style.background = color;
        el.style.boxShadow = `0 0 10px ${color}`;
      }

      burstLayer.appendChild(el);
      el.addEventListener("animationend", () => el.remove(), { once: true });
    }
  }

  /* ---------------- Mở / đóng bức thư ---------------- */
  function openLetter() {
    if (isOpen || isOpening) return;
    isOpening = true;
    envelope.classList.add("opening");
    envelopeBtn.setAttribute("aria-expanded", "true");
    spawnHeartBurst();

    const delay = prefersReducedMotion ? 0 : 720;
    clearTimeout(openTimer);
    openTimer = setTimeout(() => {
      document.body.classList.add("letter-open");
      overlay.classList.add("visible");
      overlay.setAttribute("aria-hidden", "false");
      letterScroll.scrollTop = 0;
      isOpen = true;
      isOpening = false;
      closeBtn.focus({ preventScroll: true });
    }, delay);

    if (fireworksEnabled && !prefersReducedMotion) {
      launchFirework(window.innerWidth * 0.25, window.innerHeight * 0.24);
      setTimeout(() => {
        if (fireworksEnabled) launchFirework(window.innerWidth * 0.76, window.innerHeight * 0.2);
      }, 280);
    }
  }

  function closeLetter() {
    if (!isOpen && !isOpening) return;
    clearTimeout(openTimer);
    document.body.classList.remove("letter-open");
    overlay.classList.remove("visible");
    overlay.setAttribute("aria-hidden", "true");
    isOpen = false;
    isOpening = false;

    setTimeout(() => {
      envelope.classList.remove("opening");
      envelopeBtn.setAttribute("aria-expanded", "false");
      envelopeBtn.focus({ preventScroll: true });
    }, prefersReducedMotion ? 0 : 280);
  }

  envelopeBtn.addEventListener("click", openLetter);
  closeBtn.addEventListener("click", closeLetter);
  foldBtn.addEventListener("click", closeLetter);
  backdrop.addEventListener("click", closeLetter);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && (isOpen || isOpening)) {
      closeLetter();
    }
  });

  /* ---------------- Pháo hoa nhẹ nhàng trên bầu trời đêm ---------------- */
  let width = 0;
  let height = 0;
  let dpr = 1;
  let fireworksEnabled = !prefersReducedMotion;
  let rockets = [];
  let sparks = [];
  let lastAutoLaunch = 0;
  let animId = null;

  const palettes = [
    ["#ffd99a", "#f5b874", "#fff3d6"],
    ["#f6a6ba", "#e87898", "#ffe4ec"],
    ["#f8e0a8", "#f09fa8", "#fff5ea"],
    ["#e6b8ff", "#ffd1dc", "#fff2e0"],
  ];

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function launchFirework(targetX, targetY) {
    const startX = width * (0.2 + Math.random() * 0.6);
    const tx = typeof targetX === "number" ? targetX : width * (0.14 + Math.random() * 0.72);
    const ty = typeof targetY === "number" ? targetY : height * (0.12 + Math.random() * 0.34);
    const palette = palettes[Math.floor(Math.random() * palettes.length)];

    rockets.push({
      x: startX,
      y: height + 10,
      tx,
      ty,
      vx: (tx - startX) / 52,
      vy: (ty - (height + 10)) / 52,
      color: palette[0],
      palette,
      life: 0,
      maxLife: 52,
    });
  }

  function explode(x, y, palette) {
    const count = width < 520 ? 34 : 52;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
      const speed = 1.2 + Math.random() * 3.1;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.012,
        size: 1.3 + Math.random() * 1.9,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    }
  }

  function tick(now) {
    ctx.clearRect(0, 0, width, height);

    if (fireworksEnabled && now - lastAutoLaunch > (isOpen ? 2900 : 1900)) {
      lastAutoLaunch = now;
      launchFirework();
      if (Math.random() < 0.32) {
        setTimeout(() => {
          if (fireworksEnabled) launchFirework();
        }, 360);
      }
    }

    // Vẽ đường bay pháo hoa
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.life += 1;
      r.x += r.vx;
      r.y += r.vy;

      const trailX = r.x - r.vx * 2.8;
      const trailY = r.y - r.vy * 2.8;
      const grad = ctx.createLinearGradient(trailX, trailY, r.x, r.y);
      grad.addColorStop(0, "rgba(255, 224, 178, 0)");
      grad.addColorStop(1, r.color);

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(trailX, trailY);
      ctx.lineTo(r.x, r.y);
      ctx.stroke();

      if (r.life >= r.maxLife) {
        explode(r.x, r.y, r.palette);
        rockets.splice(i, 1);
      }
    }

    // Vẽ tia pháo hoa nở
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vx *= 0.98;
      s.vy = s.vy * 0.98 + 0.035;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.color;
      ctx.shadowColor = s.color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    animId = requestAnimationFrame(tick);
  }

  function updateFireworksButton() {
    toggleFireworksBtn.setAttribute("aria-pressed", String(fireworksEnabled));
  }

  toggleFireworksBtn.addEventListener("click", () => {
    fireworksEnabled = !fireworksEnabled;
    updateFireworksButton();
    if (fireworksEnabled) {
      launchFirework(width * 0.5, height * 0.25);
    } else {
      rockets = [];
      sparks = [];
      ctx.clearRect(0, 0, width, height);
    }
  });

  // Chạm lên bầu trời để bắn thêm pháo hoa
  canvas.addEventListener("click", (e) => {
    if (!fireworksEnabled) return;
    explode(e.clientX, e.clientY, palettes[Math.floor(Math.random() * palettes.length)]);
  });

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  updateFireworksButton();

  if (fireworksEnabled) {
    setTimeout(() => launchFirework(width * 0.26, height * 0.26), 250);
    setTimeout(() => launchFirework(width * 0.74, height * 0.22), 750);
  }
  animId = requestAnimationFrame(tick);

  window.addEventListener("beforeunload", () => {
    if (animId) cancelAnimationFrame(animId);
  });
})();
