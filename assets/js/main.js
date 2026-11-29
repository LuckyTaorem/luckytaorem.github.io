/* =========================================================
   TAOREM LUCKY SINGH — REVAMPED MAIN.JS v2
   - Fixes stuck/stacked cursors via distinct lanes + auto-idle fade
   - Fixes dark/hidden cards via continuous viewport-geometry engine
   - Adds live SVG laser assembly lines, top teardown horizon & FX toggle
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* ---------------------------------------------------------
     1. THEME TOGGLE (DARK / LIGHT)
     --------------------------------------------------------- */
  const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
  const savedTheme = localStorage.getItem("theme");

  function enableDarkMode() {
    document.documentElement.removeAttribute("data-theme");
    document.body.removeAttribute("data-theme");
    document.body.classList.remove("light-mode");
    if (toggleSwitch) toggleSwitch.checked = true;
  }

  function enableLightMode() {
    document.documentElement.setAttribute("data-theme", "light");
    document.body.setAttribute("data-theme", "light");
    document.body.classList.add("light-mode");
    if (toggleSwitch) toggleSwitch.checked = false;
  }

  if (savedTheme === "light") {
    enableLightMode();
  } else {
    enableDarkMode();
    localStorage.setItem("theme", "dark");
  }

  if (toggleSwitch) {
    toggleSwitch.addEventListener("change", (e) => {
      if (e.target.checked) {
        enableDarkMode();
        localStorage.setItem("theme", "dark");
      } else {
        enableLightMode();
        localStorage.setItem("theme", "light");
      }
    });
  }

  /* ---------------------------------------------------------
     2. DYNAMIC AGE, TYPED.JS & HERO TERMINAL
     --------------------------------------------------------- */
  const ageEl = document.getElementById("age");
  if (ageEl) {
    const birth = new Date("2001-10-18");
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    ageEl.textContent = age;
  }

  if (typeof Typed !== "undefined" && document.querySelector(".typed-text")) {
    new Typed(".typed-text", {
      strings: [
        "an Aspiring Web Developer.",
        "an SEO Specialist.",
        "a WordPress Expert.",
        "a Java Programmer.",
        "an AI Engineer."
      ],
      typeSpeed: 55,
      backSpeed: 35,
      backDelay: 1800,
      startDelay: 600,
      loop: true,
      smartBackspace: true,
      showCursor: true,
      cursorChar: "|"
    });
  }

  const terminalCloseBtn = document.querySelector(".terminal-buttons .close");
  const terminalWindow = document.querySelector(".terminal-window");
  if (terminalCloseBtn && terminalWindow) {
    terminalCloseBtn.addEventListener("click", () => terminalWindow.classList.add("closed"));
  }

  const terminalText = document.getElementById("terminal-text");
  if (terminalText) {
    const snippet = `> Executing LuckyOS live-builder sequence...
> Spawning autonomous layout & style cursors... [ONLINE]
> Loading Full-Stack, WordPress & AI modules... [OK]
> Enabling scroll-driven build & top-edge teardown... [ACTIVE]
> System ready. Scroll down to assemble the DOM...`;
    let idx = 0;
    function typeTerminal() {
      if (idx < snippet.length) {
        terminalText.innerHTML += snippet.charAt(idx) === "\n" ? "<br>" : snippet.charAt(idx);
        idx++;
        setTimeout(typeTerminal, Math.random() * 32 + 16);
      }
    }
    setTimeout(typeTerminal, 650);
  }

  /* ---------------------------------------------------------
     3. HEADER SCROLL, MOBILE NAV & BACK-TO-TOP
     --------------------------------------------------------- */
  const header = document.getElementById("header");
  const backToTop = document.querySelector(".back-to-top");
  const navLinks = [...document.querySelectorAll("#navbar .scrollto")];
  const mobileToggle = document.querySelector(".mobile-nav-toggle");
  const navbar = document.getElementById("navbar");
  const progressRail = document.getElementById("scroll-progress-rail");

  window.__isNavScrolling = false;
  let navScrollTimer = null;

  function onScrollUI() {
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (y / maxScroll) * 100));

    if (progressRail) progressRail.style.width = `${pct}%`;
    if (header) header.classList.toggle("header-scrolled", y > 80);
    if (backToTop) backToTop.classList.toggle("active", y > 180);

    // Accurate single-active-section tracking using real document top
    let activeHash = "#hero";
    const probeY = y + 180;
    for (const link of navLinks) {
      if (!link.hash) continue;
      const sec = document.querySelector(link.hash);
      if (!sec) continue;
      const secTop = sec.getBoundingClientRect().top + y;
      if (probeY >= secTop) activeHash = link.hash;
    }
    navLinks.forEach((link) => link.classList.toggle("active", link.hash === activeHash));
  }

  window.addEventListener("scroll", onScrollUI, { passive: true });
  onScrollUI();

  if (mobileToggle && navbar) {
    mobileToggle.addEventListener("click", () => {
      navbar.classList.toggle("navbar-mobile");
      mobileToggle.classList.toggle("bi-list");
      mobileToggle.classList.toggle("bi-x");
    });
  }

  document.querySelectorAll(".scrollto").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (!link.hash) return;
      const target = document.querySelector(link.hash);
      if (!target) return;
      e.preventDefault();

      if (navbar && navbar.classList.contains("navbar-mobile")) {
        navbar.classList.remove("navbar-mobile");
        mobileToggle.classList.remove("bi-x");
        mobileToggle.classList.add("bi-list");
      }

      // Pause heavy mid-flight drag FX + trigger Hyperspace Tunnel warp on navbar jump
      window.__isNavScrolling = true;
      if (typeof window.triggerHyperspace === "function") window.triggerHyperspace(1);
      clearTimeout(navScrollTimer);

      const offset = header ? header.offsetHeight : 64;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - offset + 4;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });

      navScrollTimer = setTimeout(() => {
        window.__isNavScrolling = false;
        window.dispatchEvent(new Event("nav-scroll-settled"));
      }, 720);
    });
  });

  // Real-Cursor Spotlight & Per-Card Dynamic Surface Lighting
  const spotlight = document.getElementById("cursor-spotlight");
  const litCardSelector = ".glass-panel, .skills-block, .services .icon-box, .repo-card, .cert-card, #blog-teasers .card";

  window.addEventListener("mousemove", (e) => {
    if (spotlight) {
      spotlight.style.opacity = "1";
      spotlight.style.transform = `translate3d(${e.clientX - 260}px, ${e.clientY - 260}px, 0)`;
    }
    const card = e.target.closest?.(litCardSelector);
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }
  }, { passive: true });

  window.addEventListener("mouseleave", () => {
    if (spotlight) spotlight.style.opacity = "0";
  });

  /* ---------------------------------------------------------
     4. NEURAL PARTICLE CANVAS (#neural-bg) — BATCHED 60FPS + THEME SYNC
     --------------------------------------------------------- */
  const canvas = document.getElementById("neural-bg");
  if (canvas) {
    const ctx = canvas.getContext("2d", { alpha: true });
    let width = 0, height = 0, particles = [];
    const mouse = { x: -9999, y: -9999, active: false };
    let lastScrollY = window.scrollY;
    let warpVelocity = 0; // Signed momentum: scales with how far/fast user scrolls
    const fxParticles = []; // Transient integration/disintegration particle pool

    window.triggerHyperspace = function (strength = 1, dir = 1) {
      if (window.__fxPaused) return;
      warpVelocity += (dir || 1) * strength * 55;
      warpVelocity = Math.max(-180, Math.min(180, warpVelocity));
    };

    // Expose zero-DOM-overhead particle integration & disintegration hook
    window.emitParticleEffect = function (type, rect, color) {
      if (!rect || rect.width < 20 || document.hidden) return;
      const count = isLowEnd ? 12 : 24;
      const maxPool = isLowEnd ? 70 : 160;
      if (fxParticles.length > maxPool) fxParticles.splice(0, count);

      const h = Math.min(rect.height, window.innerHeight * 0.75);
      const topY = Math.max(20, rect.top);

      for (let i = 0; i < count; i++) {
        // Pick a point along the card's perimeter
        const edge = i % 4;
        let tx = rect.left + Math.random() * rect.width;
        let ty = topY + Math.random() * h;
        if (edge === 0) ty = topY;
        else if (edge === 1) ty = topY + h;
        else if (edge === 2) tx = rect.left;
        else tx = rect.left + rect.width;

        if (type === "integrate") {
          // Spawn outside perimeter and converge INWARD onto card edges
          const spread = 45 + Math.random() * 55;
          const angle = Math.atan2(ty - (topY + h / 2), tx - (rect.left + rect.width / 2));
          fxParticles.push({
            type: "integrate",
            x: tx + Math.cos(angle) * spread,
            y: ty + Math.sin(angle) * spread,
            tx,
            ty,
            r: Math.random() * 2 + 1.2,
            life: 1,
            decay: 0.045 + Math.random() * 0.025,
            color: color || (isLight ? "#0284c7" : "#00f3ff")
          });
        } else {
          // Disintegrate: shatter from card edge & drift UPWARD like glowing embers
          fxParticles.push({
            type: "disintegrate",
            x: tx,
            y: ty,
            vx: (Math.random() - 0.5) * 2.4,
            vy: -(1.4 + Math.random() * 2.6),
            r: Math.random() * 2.2 + 1.2,
            life: 1,
            decay: 0.032 + Math.random() * 0.022,
            color: i % 3 === 0 ? "#ff3b6b" : (isLight ? "#6d28d9" : "#a78bfa")
          });
        }
      }
    };

    const isLowEnd = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || window.innerWidth <= 768;
    const cfg = {
      count: isLowEnd ? 24 : 44,
      connectDist: isLowEnd ? 105 : 125,
      connectDistSq: (isLowEnd ? 105 : 125) ** 2,
      nearDistSq: (isLowEnd ? 60 : 72) ** 2,
      mouseRadiusSq: 135 * 135,
      speed: 0.34,
      darkDots:  ["#00f3ff", "#ffb727", "#a78bfa", "#34d399"],
      lightDots: ["#0284c7", "#d97706", "#6d28d9", "#059669"],
      darkLineFar:   "rgba(0, 243, 255, 0.11)",
      darkLineNear:  "rgba(0, 243, 255, 0.24)",
      darkMouseLine: "rgba(255, 183, 39, 0.35)",
      lightLineFar:   "rgba(2, 132, 199, 0.12)",
      lightLineNear:  "rgba(109, 40, 217, 0.22)",
      lightMouseLine: "rgba(217, 119, 6, 0.35)"
    };

    let isLight = document.documentElement.getAttribute("data-theme") === "light";
    const syncCanvasTheme = () => {
      isLight = document.documentElement.getAttribute("data-theme") === "light" || document.body.classList.contains("light-mode");
    };
    new MutationObserver(syncCanvasTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    new MutationObserver(syncCanvasTheme).observe(document.body, { attributes: true, attributeFilter: ["class", "data-theme"] });

    function initCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = Array.from({ length: cfg.count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * cfg.speed,
        vy: (Math.random() - 0.5) * cfg.speed,
        r: Math.random() * 1.6 + 1.3,
        ci: i % 4
      }));
    }

    function loopCanvas() {
      requestAnimationFrame(loopCanvas);
      if (document.hidden || window.__fxPaused) return;

      ctx.clearRect(0, 0, width, height);

      // Smooth inertial coasting — decays gradually after scroll stops (no sudden snap!)
      warpVelocity *= 0.945;
      if (Math.abs(warpVelocity) < 0.08) warpVelocity = 0;

      const driftY = warpVelocity * 0.085;
      const dots = isLight ? cfg.lightDots : cfg.darkDots;

      // 1. Update positions (particles glide smoothly upward when scrolling down, downward when scrolling up)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy - driftY;

        if (p.x < 0) { p.x = 0; p.vx = -p.vx; }
        else if (p.x > width) { p.x = width; p.vx = -p.vx; }
        if (p.y < 0) p.y += height;
        else if (p.y > height) p.y -= height;

        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < cfg.mouseRadiusSq && dSq > 1) {
            const push = (1 - dSq / cfg.mouseRadiusSq) * 0.65;
            p.x -= (dx / 65) * push;
            p.y -= (dy / 65) * push;
          }
        }
      }

      // 2. Batch ALL far lines into 1 draw call + ALL near lines into 1 draw call
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < cfg.connectDistSq && dSq >= cfg.nearDistSq) {
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
        }
      }
      ctx.strokeStyle = isLight ? cfg.lightLineFar : cfg.darkLineFar;
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < cfg.nearDistSq) {
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
        }
      }
      ctx.strokeStyle = isLight ? cfg.lightLineNear : cfg.darkLineNear;
      ctx.stroke();

      // 3. Batch mouse-to-dot interactive lines into 1 draw call
      if (mouse.active && !isLowEnd) {
        ctx.beginPath();
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          if (dx * dx + dy * dy < cfg.mouseRadiusSq) {
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
          }
        }
        ctx.strokeStyle = isLight ? cfg.lightMouseLine : cfg.darkMouseLine;
        ctx.stroke();
      }

      // 4. Batch dots by the 4 theme colors (only 4 fill calls total!)
      ctx.globalAlpha = isLight ? 0.65 : 0.72;
      for (let c = 0; c < 4; c++) {
        ctx.fillStyle = dots[c];
        ctx.beginPath();
        for (let i = c; i < particles.length; i += 4) {
          const p = particles[i];
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      // 5. Render transient Integration (converging) & Disintegration (shattering) particles
      for (let i = fxParticles.length - 1; i >= 0; i--) {
        const fp = fxParticles[i];
        fp.life -= fp.decay;
        if (fp.life <= 0) {
          fxParticles.splice(i, 1);
          continue;
        }
        if (fp.type === "integrate") {
          fp.x += (fp.tx - fp.x) * 0.22;
          fp.y += (fp.ty - fp.y) * 0.22;
        } else {
          fp.x += fp.vx;
          fp.y += fp.vy;
          fp.vy *= 0.97;
        }
        ctx.globalAlpha = fp.life * 0.9;
        ctx.fillStyle = fp.color;
        ctx.fillRect(fp.x - fp.r * 0.5, fp.y - fp.r * 0.5, fp.r * 1.6, fp.r * 1.6);
      }
      // 6. Smooth Tapered Warp Trails (length & opacity scale continuously with scroll distance)
      const absWarp = Math.abs(warpVelocity);
      if (absWarp > 0.25) {
        const strength = Math.min(1, absWarp / 65);
        const cx = width * 0.5;
        const cy = height * 0.5;
        const maxLen = isLowEnd ? 95 : 175;
        const totalY = Math.max(-maxLen, Math.min(maxLen, warpVelocity * 1.15));
        const radialScale = strength * (isLowEnd ? 18 : 34);
        const rgb = isLight ? "2, 132, 199" : "0, 243, 255";

        // 3 tapered segments (bright near dot -> soft mid -> faint fading tip) in 3 batched calls
        const segments = [
          { from: 0.0, to: 0.32, alpha: strength * 0.68, width: 1.8 },
          { from: 0.32, to: 0.68, alpha: strength * 0.34, width: 1.3 },
          { from: 0.68, to: 1.0,  alpha: strength * 0.13, width: 0.9 }
        ];

        for (let s = 0; s < segments.length; s++) {
          const seg = segments[s];
          ctx.beginPath();
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const dx = p.x - cx;
            const dy = p.y - cy;
            const dist = Math.hypot(dx, dy) || 1;
            const fullDx = -(dx / dist) * radialScale * 0.45;
            const fullDy = -(dy / dist) * radialScale * 0.2 + totalY;

            ctx.moveTo(p.x + fullDx * seg.from, p.y + fullDy * seg.from);
            ctx.lineTo(p.x + fullDx * seg.to,   p.y + fullDy * seg.to);
          }
          ctx.strokeStyle = `rgba(${rgb}, ${seg.alpha.toFixed(3)})`;
          ctx.lineWidth = seg.width;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }, { passive: true });
    window.addEventListener("mouseleave", () => { mouse.active = false; });

    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      const dy = y - lastScrollY;
      lastScrollY = y;
      if (!window.__fxPaused && dy !== 0) {
        // Longer/faster scroll builds proportionally longer trails
        warpVelocity = Math.max(-180, Math.min(180, warpVelocity + dy * 0.26));
      }
    }, { passive: true });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initCanvas, 180);
    });

    initCanvas();
    loopCanvas();
  }

  /* ---------------------------------------------------------
     5. 3D HOVER TILT + SINGLE RIPPLE (BUILT CARDS ONLY)
     --------------------------------------------------------- */
  const tiltSelector = `.repo-card, .cert-card, #blog-teasers .card, .services .icon-box, .about .image`;

  document.body.addEventListener("mouseover", (e) => {
    const el = e.target.closest(tiltSelector);
    if (!el || (!el.classList.contains("state-built") && !document.body.classList.contains("fx-paused"))) return;
    if (e.relatedTarget && el.contains(e.relatedTarget)) return;

    const rect = el.getBoundingClientRect();
    let rc = el.querySelector(".ripple-container");
    if (!rc) {
      rc = document.createElement("div");
      rc.className = "ripple-container";
      el.insertBefore(rc, el.firstChild);
    }
    const r = document.createElement("span");
    r.className = "single-ripple";
    r.style.left = `${e.clientX - rect.left}px`;
    r.style.top = `${e.clientY - rect.top}px`;
    rc.appendChild(r);
    setTimeout(() => r.remove(), 1400);
  });

  document.body.addEventListener("mousemove", (e) => {
    if (window.__is3DDragging) return;
    const el = e.target.closest(tiltSelector);
    if (!el || el.classList.contains("is-3d-dragging") || el.classList.contains("showing-back")) return;
    if (parseFloat(el.dataset.rotY || "0") !== 0) return;
    if (!el.classList.contains("state-built") && !document.body.classList.contains("fx-paused")) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -6;
    const ry = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 6;
    el.style.transition = "none";
    el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.015,1.015,1.015)`;
  });

  document.body.addEventListener("mouseout", (e) => {
    if (window.__is3DDragging) return;
    const el = e.target.closest(tiltSelector);
    if (!el || el.classList.contains("is-3d-dragging") || el.classList.contains("showing-back")) return;
    if (parseFloat(el.dataset.rotY || "0") !== 0) return;
    if (e.relatedTarget && el.contains(e.relatedTarget)) return;
    el.style.transition = "";
    el.style.transform = "";
  });

  /* ---------------------------------------------------------
     6. DYNAMIC DATA: HUGO BLOGS, GITHUB REPOS, CERTIFICATES
     --------------------------------------------------------- */
  (function loadBlogs() {
    const container = document.getElementById("blog-teasers");
    const loading = document.getElementById("blog-loading");
    if (!container) return;

    fetch("https://ltdeveloperblogs.github.io/posts/index.xml")
      .then((r) => { if (!r.ok) throw new Error("RSS fetch failed"); return r.text(); })
      .then((str) => new DOMParser().parseFromString(str, "text/xml"))
      .then((xml) => {
        const items = xml.querySelectorAll("item");
        if (loading) loading.remove();
        const max = Math.min(items.length, 6);

        for (let i = 0; i < max; i++) {
          const el = items[i];
          const title = el.querySelector("title")?.textContent || "Untitled Article";
          const link = el.querySelector("link")?.textContent || "#";
          let desc = (el.querySelector("description")?.textContent || "")
            .replace(/(<([^>]+)>)/gi, "")
            .replace(/&nbsp;/gi, " ")
            .replace(/^Introduction[\s\S]*?(?:-->|->|==>|=>|&gt;|>|:|—|–|-)\s*/i, "")
            .replace(/^Introduction\s*/i, "")
            .trim();
          const excerpt = desc.substring(0, 110) + "...";
          const slug = link.replace(/\/$/, "").split("/").pop();
          const imgSrc = `https://ltdeveloperblogs.github.io/images/${slug}.jpg`;
          const fallback = "https://placehold.co/600x400/141822/00f3ff?text=Tech+Article";

          container.insertAdjacentHTML("beforeend", `
            <div class="col-lg-4 col-md-6 col-sm-12">
              <div class="card h-100" data-build="card" data-agent="${i % 2 === 0 ? "ui" : "css"}" data-tag="&lt;article class='blog-card'&gt;">
                <a href="${link}" target="_blank" style="display:block;overflow:hidden;">
                  <img src="${imgSrc}" onerror="this.onerror=null;this.src='${fallback}';" class="w-100" alt="${title}" style="height:210px;object-fit:cover;">
                </a>
                <div class="card-body d-flex flex-column p-4">
                  <h5 class="fw-bold mb-2" style="font-size:1.05rem;">
                    <a href="${link}" target="_blank" style="color:var(--section-title);">${title}</a>
                  </h5>
                  <p class="mb-4" style="font-size:0.9rem;color:var(--meta-text);">${excerpt}</p>
                  <div class="mt-auto">
                    <a href="${link}" target="_blank" class="btn btn-sm rounded-pill px-3 py-1 fw-semibold" style="border:1px solid var(--cyan);color:var(--cyan);">Read More</a>
                  </div>
                </div>
              </div>
            </div>
          `);
        }
      })
      .catch(() => {
        if (loading) loading.innerHTML = `<p class="text-danger fw-semibold">Unable to load the latest articles at this time.</p>`;
      });
  })();

  (function loadGitHub() {
    let repoPage = 1;
    const username = "LuckyTaorem";
    const CACHE_TTL = 12 * 60 * 60 * 1000;
    const outputDiv = document.getElementById("output");
    const pagEl = document.getElementById("pagination");
    if (!outputDiv || !pagEl) return;

    function renderRepos(data) {
      outputDiv.innerHTML = data.map((repo, i) => `
        <div class="col-lg-4 col-md-6 col-sm-12">
          <div class="repo-card" data-build="card" data-agent="${i % 2 === 0 ? "ui" : "css"}" data-tag="&lt;article class='repo-card'&gt;">
            <div class="repo-header">
              <h5 class="repo-title">${repo.name}</h5>
              <i class="bi bi-github" style="font-size:1.2rem;color:var(--text-color);"></i>
            </div>
            <p class="repo-description">${repo.description || "No description provided for this repository."}</p>
            <div class="repo-meta">
              <div class="meta-item"><span class="language-dot"></span><span>${repo.language || "Code"}</span></div>
              <div class="meta-item"><i class="bi bi-star-fill"></i><span>${repo.stargazers_count}</span></div>
              <div class="meta-item"><i class="bi bi-diagram-2-fill"></i><span>${repo.forks_count}</span></div>
              <a href="${repo.html_url}" target="_blank" class="repo-link-btn">View <i class="bi bi-box-arrow-up-right"></i></a>
            </div>
          </div>
        </div>
      `).join("");

      pagEl.innerHTML = `
        <li class="page-item ${repoPage === 1 ? "disabled" : ""}"><a class="page-link" href="#" id="repo-prev">Previous</a></li>
        <li class="page-item disabled"><a class="page-link" href="#">${repoPage}</a></li>
        <li class="page-item ${data.length < 6 ? "disabled" : ""}"><a class="page-link" href="#" id="repo-next">Next</a></li>
      `;
    }

    function fetchRepos() {
      const key = `github_repos_${username}_page_${repoPage}`;
      outputDiv.innerHTML = `<div class="col-12 text-center">Loading repositories...</div>`;
      const cached = localStorage.getItem(key);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.timestamp < CACHE_TTL) {
          renderRepos(parsed.data);
          return;
        }
      }
      fetch(`https://api.github.com/users/${username}/repos?page=${repoPage}&per_page=6&sort=created&direction=desc`)
        .then((r) => { if (!r.ok) throw new Error("GitHub API Error"); return r.json(); })
        .then((data) => {
          data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
          localStorage.setItem(key, JSON.stringify({ timestamp: Date.now(), data }));
          renderRepos(data);
        })
        .catch((err) => {
          if (cached) renderRepos(JSON.parse(cached).data);
          else outputDiv.innerHTML = `<p class="text-center text-danger">Error loading repositories: ${err.message}</p>`;
        });
    }

    pagEl.addEventListener("click", (e) => {
      e.preventDefault();
      if (e.target.id === "repo-prev" && repoPage > 1) { repoPage--; fetchRepos(); }
      else if (e.target.id === "repo-next") { repoPage++; fetchRepos(); }
    });

    fetchRepos();
  })();

  (function loadCertificates() {
    const scriptURL = "https://script.google.com/macros/s/AKfycbz21ELFx5cgchi3FL0D3tApHphRKk9AEvyuAZ6iSb-lm70vK87GU-PIW13N2FaFK-kiPw/exec";
    const itemsPerPage = 6;
    let allCerts = [];
    let currentPage = 1;

    const grid = document.getElementById("cert-grid");
    const pagWrap = document.getElementById("cert-pagination");
    const modal = document.getElementById("certModal");
    const modalCaption = document.getElementById("modalCaption");
    const modalBody = document.getElementById("modalBody");
    if (!grid) return;

    window.openModal = function (contentUrl, title, mimeType) {
      modal.classList.add("active");
      modalCaption.innerText = title;
      document.body.style.overflow = "hidden";
      modalBody.innerHTML = mimeType && mimeType.includes("pdf")
        ? `<iframe src="${contentUrl}" width="100%" style="border:none;height:80vh;border-radius:10px;"></iframe>`
        : `<img src="${contentUrl}" style="max-width:100%;max-height:80vh;border-radius:10px;">`;
    };

    window.closeModal = function () {
      modal.classList.remove("active");
      document.body.style.overflow = "auto";
      modalBody.innerHTML = "";
    };

    modal.addEventListener("click", (e) => { if (e.target === modal) window.closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("active")) window.closeModal(); });

    function renderCertPage(page) {
      currentPage = page;
      const slice = allCerts.slice((page - 1) * itemsPerPage, page * itemsPerPage);

      grid.innerHTML = slice.map((cert, i) => {
        const thumb = `https://drive.google.com/thumbnail?id=${cert.id}&sz=w500`;
        const content = cert.mime.includes("pdf")
          ? `https://drive.google.com/file/d/${cert.id}/preview`
          : `https://drive.google.com/uc?export=view&id=${cert.id}`;
        const date = new Date(cert.created).toLocaleDateString("en-US", { month: "short", year: "numeric" });
        const safeName = (cert.name || "").replace(/'/g, "\\'");
        return `
          <div class="col-lg-4 col-md-6 col-sm-12">
            <div class="cert-card" data-build="card" data-agent="${i % 2 === 0 ? "css" : "ui"}" data-tag="&lt;div class='cert-card'&gt;" onclick="openModal('${content}', '${safeName}', '${cert.mime}')">
              <div class="cert-img-wrapper">
                <img src="${thumb}" alt="${cert.name}" loading="lazy" onerror="this.src='https://placehold.co/500?text=No+Preview'">
                <div class="cert-overlay"><i class="bi bi-eye-fill" style="color:#fff;font-size:2rem;"></i></div>
              </div>
              <div class="cert-body">
                <h5>${cert.name}</h5>
                <p class="cert-issuer">${cert.description || ""}</p>
                <span class="cert-date">Uploaded: ${date}</span>
              </div>
            </div>
          </div>
        `;
      }).join("");

      const pageCount = Math.ceil(allCerts.length / itemsPerPage);
      pagWrap.innerHTML = "";
      if (pageCount < 2) return;

      const makeBtn = (label, disabled, active, onClick) => {
        const b = document.createElement("button");
        b.className = `page-btn ${active ? "active" : ""}`;
        b.innerText = label;
        b.disabled = disabled;
        b.addEventListener("click", onClick);
        pagWrap.appendChild(b);
      };

      makeBtn("Prev", currentPage === 1, false, () => renderCertPage(currentPage - 1));
      for (let p = 1; p <= pageCount; p++) makeBtn(p, false, p === currentPage, () => renderCertPage(p));
      makeBtn("Next", currentPage === pageCount, false, () => renderCertPage(currentPage + 1));
    }

    fetch(scriptURL)
      .then((r) => r.json())
      .then((data) => {
        allCerts = data || [];
        if (!allCerts.length) { grid.innerHTML = `<p class="text-center">No certificates found.</p>`; return; }
        renderCertPage(1);
      })
      .catch(() => {
        grid.innerHTML = `<p class="text-center text-danger">Failed to load certificates.</p>`;
      });
  })();

  /* ---------------------------------------------------------
     7. CONTACT FORM (Web3Forms + hCaptcha)
     --------------------------------------------------------- */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById("submitBtn");
      const statusBox = document.getElementById("formStatus");
      const captchaInput = contactForm.querySelector("[name=h-captcha-response]");
      if (!captchaInput || captchaInput.value === "") {
        statusBox.style.display = "block";
        statusBox.innerText = "Please complete the captcha to prove you are human.";
        statusBox.style.color = "#ef4444";
        statusBox.style.backgroundColor = "rgba(239,68,68,0.12)";
        return;
      }

      const formData = new FormData(contactForm);
      formData.delete("g-recaptcha-response");
      submitBtn.innerText = "Sending...";
      submitBtn.disabled = true;
      statusBox.style.display = "none";

      try {
        const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
        const data = await res.json();
        statusBox.style.display = "block";
        if (res.status === 200) {
          statusBox.innerText = "Your message has been sent successfully!";
          statusBox.style.color = "#10b981";
          statusBox.style.backgroundColor = "rgba(16,185,129,0.12)";
          contactForm.reset();
          if (typeof hcaptcha !== "undefined") hcaptcha.reset();
        } else {
          statusBox.innerText = data.message || "Something went wrong.";
          statusBox.style.color = "#ef4444";
          statusBox.style.backgroundColor = "rgba(239,68,68,0.12)";
        }
      } catch {
        statusBox.style.display = "block";
        statusBox.innerText = "A network error occurred. Please try again.";
        statusBox.style.color = "#ef4444";
        statusBox.style.backgroundColor = "rgba(239,68,68,0.12)";
      } finally {
        submitBtn.innerText = "Send Message";
        submitBtn.disabled = false;
      }
    });
  }

  /* ---------------------------------------------------------
     8. LUCKY'S ASSISTANT AI CHATBOT
     --------------------------------------------------------- */
  (function initChatbot() {
    const chatBtn = document.getElementById("ai-chat-btn");
    const chatWindow = document.getElementById("ai-chat-window");
    const chatInput = document.getElementById("chat-input");
    const sendBtn = document.getElementById("send-chat-btn");
    const messagesEl = document.getElementById("chat-messages");
    const toggleSug = document.getElementById("toggle-suggestions-btn");
    const sugPopout = document.getElementById("quick-replies-popout");
    const sugIcon = document.getElementById("suggestion-icon");
    const menuBtn = document.getElementById("header-menu-btn");
    const menuDrop = document.getElementById("header-dropdown-menu");
    const clearBtn = document.getElementById("clear-chat-btn");
    const closeBtn = document.getElementById("menu-close-btn");
    if (!chatBtn || !chatWindow) return;

    const API_URL = "https://portfolio-chatbot-pi-lime.vercel.app/chat";

    function formatBotText(text) {
      let out = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
      out = out.replace(/(?<!mailto:|">)([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)(?!<\/a>)/gi, (m) => `<a href="mailto:${m}">${m}</a>`);
      out = out.replace(/(?<!href="|href=')(#[a-zA-Z0-9_-]+)/g, (m) => `<a href="${m}">${m}</a>`);
      out = out.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
      return out;
    }

    function addMsg(html, cls, isTyping = false) {
      const div = document.createElement("div");
      div.className = `msg ${cls}`;
      if (isTyping) {
        div.id = "typing-indicator";
        div.innerHTML = `<div class="typing-dots"><span></span><span></span><span></span></div>`;
      } else {
        div.innerHTML = html;
      }
      messagesEl.appendChild(div);
      messagesEl.scrollTo({ top: messagesEl.scrollHeight, behavior: "smooth" });
      return div.id;
    }

    function closeSug() {
      sugPopout.classList.add("hidden-popout");
      toggleSug.classList.remove("open");
      if (sugIcon) sugIcon.className = "bi bi-stars";
    }

    async function sendMessage() {
      const text = chatInput.value.trim();
      if (!text) return;
      closeSug();
      addMsg(text, "user-msg");
      chatInput.value = "";
      const typingId = addMsg("", "bot-msg", true);

      try {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text })
        });
        if (!res.ok) throw new Error("Server error");
        const data = await res.json();
        document.getElementById(typingId)?.remove();
        const formatted = formatBotText(data.reply);
        addMsg(formatted, "bot-msg");

        const match = formatted.match(/href="(#[a-zA-Z0-9_-]+)"/);
        const sections = ["#hero", "#about", "#resume", "#blogs", "#internship-main", "#project", "#github", "#certificate", "#contact"];
        if (match && sections.includes(match[1])) {
          document.querySelector(match[1])?.scrollIntoView({ behavior: "smooth" });
        }
      } catch {
        document.getElementById(typingId)?.remove();
        addMsg("Server is waking up or offline. Please try again shortly!", "bot-msg");
      }
    }

    chatBtn.addEventListener("click", () => {
      chatWindow.classList.toggle("hidden");
      if (!chatWindow.classList.contains("hidden")) setTimeout(() => chatInput.focus(), 100);
    });
    sendBtn.addEventListener("click", sendMessage);
    chatInput.addEventListener("keypress", (e) => { if (e.key === "Enter") sendMessage(); });

    toggleSug.addEventListener("click", () => {
      const hidden = sugPopout.classList.toggle("hidden-popout");
      toggleSug.classList.toggle("open", !hidden);
      if (sugIcon) sugIcon.className = hidden ? "bi bi-stars" : "bi bi-x-lg";
    });

    document.querySelectorAll(".quick-reply-btn").forEach((b) => {
      b.addEventListener("click", () => { chatInput.value = b.innerText; sendMessage(); });
    });

    messagesEl.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (a && a.getAttribute("href")?.startsWith("#")) {
        e.preventDefault();
        document.querySelector(a.getAttribute("href"))?.scrollIntoView({ behavior: "smooth" });
      }
    });

    if (menuBtn && menuDrop) {
      menuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        menuDrop.classList.toggle("show");
      });
    }

    clearBtn?.addEventListener("click", () => {
      messagesEl.innerHTML = "";
      addMsg("Hi! I'm trained on Lucky's resume. Ask me about his tech stack, WordPress experience, or projects!", "bot-msg");
      closeSug();
      menuDrop?.classList.remove("show");
    });

    closeBtn?.addEventListener("click", () => {
      chatWindow.classList.add("hidden");
      menuDrop?.classList.remove("show");
    });

    document.addEventListener("click", (e) => {
      if (menuDrop?.classList.contains("show") && !menuDrop.contains(e.target) && !menuBtn.contains(e.target)) {
        menuDrop.classList.remove("show");
      }
      if (!chatWindow.classList.contains("hidden") && !chatWindow.contains(e.target) && !chatBtn.contains(e.target)) {
        chatWindow.classList.add("hidden");
      }
    });
  })();

  /* ---------------------------------------------------------
     9. ZERO-JANK INTERSECTION-OBSERVER BUILD & DECONSTRUCT ENGINE
        - Off-main-thread IntersectionObserver (zero scroll-loop reflows)
        - Fast-scroll velocity guard (60fps even on low-end devices)
        - 6 nameless cursors with smooth GPU-only drag-and-snap
     --------------------------------------------------------- */
  (function initSynthesisEngine() {
    if (typeof gsap === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isLowEnd = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || window.innerWidth <= 768;
    const isMobile = () => window.innerWidth <= 768;

    const svgLayer     = document.getElementById("agent-laser-svg");
    const boxesLayer   = document.getElementById("agent-boxes-layer");
    const cursorsLayer = document.getElementById("agent-cursors-layer");
    const horizonEl    = document.getElementById("teardown-horizon");

    const hudDot      = document.getElementById("hud-dot");
    const hudMode     = document.getElementById("hud-mode");
    const hudLog      = document.getElementById("hud-log");
    const hudPct      = document.getElementById("hud-pct");
    const hudNodes    = document.getElementById("hud-nodes");
    const hudFill     = document.getElementById("hud-bar-fill");
    const fxToggleBtn = document.getElementById("hud-fx-toggle");

    if (!svgLayer || !boxesLayer || !cursorsLayer) return;

    // 6-Cursor Pool (4 on low-end/mobile for max smoothness)
    const fullPalette = ["#00f3ff", "#ffb727", "#7000ff", "#10b981", "#f43f5e", "#38bdf8"];
    const palette = isLowEnd ? fullPalette.slice(0, 4) : fullPalette;
    const SVG_NS = "http://www.w3.org/2000/svg";

    const agents = palette.map((color, idx) => {
      const cursorEl = document.createElement("div");
      cursorEl.className = "ai-cursor";
      cursorEl.innerHTML = `
        <svg width="19" height="22" viewBox="0 0 18 22" fill="none">
          <path d="M1.5 1.5L16.2 10.6L9.4 12.1L6.1 19.2L1.5 1.5Z" fill="${color}" stroke="#ffffff" stroke-width="1.35" stroke-linejoin="round" />
        </svg>
        <span class="cursor-pulse" style="border:1.5px solid ${color};"></span>
      `;
      cursorsLayer.appendChild(cursorEl);

      const boxEl = document.createElement("div");
      boxEl.className = "agent-bbox";
      boxEl.style.borderColor = color;
      boxEl.style.boxShadow = "none";
      boxEl.innerHTML = `
        <span class="bbox-handle tl" style="background:${color};"></span>
        <span class="bbox-handle tr" style="background:${color};"></span>
        <span class="bbox-handle bl" style="background:${color};"></span>
        <span class="bbox-handle br" style="background:${color};"></span>
        <span class="bbox-dim" style="color:${color};border-color:${color};">0×0</span>
      `;
      boxesLayer.appendChild(boxEl);

      const hLine = document.createElementNS(SVG_NS, "line");
      const vLine = document.createElementNS(SVG_NS, "line");
      [hLine, vLine].forEach((ln) => {
        ln.setAttribute("class", "laser-line");
        ln.style.stroke = color;
        svgLayer.appendChild(ln);
      });

      gsap.set(cursorEl, { x: (idx + 1) * 90, y: 120, opacity: 0, force3D: true });
      gsap.set(boxEl, { opacity: 0, force3D: true });

      return {
        color,
        cursorEl,
        boxEl,
        dimEl: boxEl.querySelector(".bbox-dim"),
        hLine,
        vLine,
        busy: false,
        idleTimer: null
      };
    });

    let fxEnabled = !reducedMotion;
    let prevScrollY = window.scrollY;
    let scrollVelocity = 0;
    let scrollDir = "down";
    let horizonTimer = null;
    let hudRaf = false;
    let rrIndex = 0;

    function getFreeAgent() {
      const free = agents.find((a) => !a.busy);
      if (free) return free;
      return agents[rrIndex++ % agents.length];
    }

    function hideAgent(agent) {
      agent.busy = false;
      agent.targetEl = null;
      gsap.to(agent.cursorEl, { opacity: 0, duration: 0.28, overwrite: "auto" });
      gsap.to(agent.boxEl, { opacity: 0, duration: 0.2, overwrite: "auto" });
      gsap.to([agent.hLine, agent.vLine], { opacity: 0, duration: 0.2, overwrite: "auto" });
    }

    function parkAllIdle() {
      agents.forEach((a) => {
        clearTimeout(a.idleTimer);
        hideAgent(a);
      });
    }

    // Track real user pointer so AI cursors dodge out of your way when you hover nearby
    const realMouse = { x: -999, y: -999 };
    window.addEventListener("mousemove", (e) => {
      realMouse.x = e.clientX;
      realMouse.y = e.clientY;
    }, { passive: true });

    // Screen-Wide Takeover Patrol: cursors roam across ALL visible elements to align, resize & polish
    const actions = ["ALIGN ✓", "GRID OK", "STYLE ✓", "SYNC ✓", "OPTIMIZE"];
    let patrolIndex = 0;

    function runScreenTakeoverStep() {
      if (!fxEnabled || document.hidden || window.__isNavScrolling || scrollVelocity > 55) return;

      // Gather all currently visible elements across the entire viewport (including hero & center cards)
      const candidates = [...activeNodesSet].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 40 && r.height > 28 && r.top > 68 && r.bottom < window.innerHeight - 24;
      });
      if (!candidates.length) return;

      // Pick a free cursor and assign it a visible element nobody else is currently working on
      const freeAgents = agents.filter((a) => !a.busy);
      if (!freeAgents.length) return;

      const agent = freeAgents[patrolIndex % freeAgents.length];
      patrolIndex++;

      const occupied = new Set(agents.map((a) => a.targetEl).filter(Boolean));
      const available = candidates.filter((el) => !occupied.has(el));
      const target = (available.length ? available : candidates)[Math.floor(Math.random() * (available.length || candidates.length))];
      if (!target) return;

      const r = target.getBoundingClientRect();
      // Pick one of the 4 corners or edges so cursors work across the whole screen
      const corner = patrolIndex % 4;
      let destX = corner === 0 ? r.left + 12 : corner === 1 ? r.right - 14 : corner === 2 ? r.right - 14 : r.left + 12;
      let destY = corner < 2 ? r.top + 12 : r.bottom - 14;
      destX = Math.max(14, Math.min(window.innerWidth - 26, destX));
      destY = Math.max(68, Math.min(window.innerHeight - 30, destY));

      // Dodge if too close to the user's real cursor
      if (Math.hypot(destX - realMouse.x, destY - realMouse.y) < 95) return;

      agent.busy = true;
      agent.targetEl = target;
      const col = document.body.classList.contains("light-mode") && agent.color === "#00f3ff" ? "#0284c7" : agent.color;

      gsap.to(agent.cursorEl, {
        x: destX,
        y: destY,
        opacity: 0.95,
        duration: isLowEnd ? 0.52 : 0.62,
        ease: "power2.inOut",
        force3D: true,
        overwrite: "auto",
        onComplete: () => {
          if (!fxEnabled || !agent.targetEl) { agent.busy = false; return; }
          const nr = target.getBoundingClientRect();
          if (nr.top > window.innerHeight || nr.bottom < 0) {
            agent.busy = false;
            agent.targetEl = null;
            return;
          }

          // Click & flash exact-fit bounding box + subtle micro-nudge snap
          agent.cursorEl.classList.add("clicking");
          setTimeout(() => agent.cursorEl.classList.remove("clicking"), 160);

          agent.boxEl.style.borderColor = col;
          if (agent.dimEl) {
            agent.dimEl.textContent = actions[patrolIndex % actions.length];
            agent.dimEl.style.color = col;
          }
          gsap.fromTo(agent.boxEl,
            { x: nr.left, y: nr.top, width: target.offsetWidth || nr.width, height: target.offsetHeight || nr.height, opacity: 0.78, force3D: true },
            { opacity: 0, duration: 0.42, delay: 0.16, ease: "power2.out" }
          );

          if (!isLowEnd) {
            agent.hLine.setAttribute("x1", 0);
            agent.hLine.setAttribute("y1", nr.top);
            agent.hLine.setAttribute("x2", window.innerWidth);
            agent.hLine.setAttribute("y2", nr.top);
            agent.hLine.style.stroke = col;
            gsap.fromTo(agent.hLine, { opacity: 0.32 }, { opacity: 0, duration: 0.4 });
          }

          setTimeout(() => {
            agent.busy = false;
            agent.targetEl = null;
          }, 260);
        }
      });
    }

    // Dispatch screen-wide cursor takeover continuously (staggered, ultra-lightweight)
    setInterval(runScreenTakeoverStep, isLowEnd ? 850 : 480);

    // Smooth GPU-only drag-and-snap (zero per-frame layout reads!)
    function dragBuildElement(el, entryRect) {
      if (!fxEnabled || !el || el.dataset.animating === "1") return;
      // If user is flick-scrolling super fast, let CSS handle the snap with zero JS overhead
      if (window.__isNavScrolling || scrollVelocity > 70) return;

      const agent = getFreeAgent();
      agent.busy = true;
      clearTimeout(agent.idleTimer);
      el.dataset.animating = "1";

      const mobile = isMobile();
      // Read true unscaled card dimensions so bounding box matches 1:1
      const trueW = el.offsetWidth || entryRect.width;
      const trueH = el.offsetHeight || entryRect.height;
      const liveRect = el.getBoundingClientRect();
      const finalLeft = liveRect.left + (liveRect.width - trueW) / 2;
      const finalTop  = liveRect.top + (liveRect.height - trueH) / 2;

      const side = (finalLeft + trueW * 0.5) < window.innerWidth * 0.5 ? -1 : 1;
      const startX = mobile ? side * 14 : side * 26;
      const startY = mobile ? 16 : 24;
      const col = document.body.classList.contains("light-mode") && agent.color === "#00f3ff" ? "#0284c7" : agent.color;

      agent.boxEl.style.borderColor = col;
      agent.hLine.style.stroke = col;
      agent.vLine.style.stroke = col;
      if (agent.dimEl) {
        agent.dimEl.textContent = `${Math.round(trueW)}×${Math.round(trueH)}px`;
        agent.dimEl.style.color = col;
      }

      // Fire converging particle integration as the element materializes
      if (typeof window.emitParticleEffect === "function") {
        window.emitParticleEffect("integrate", { left: finalLeft, top: finalTop, width: trueW, height: trueH }, col);
      }
      el.classList.add("is-dragging");
      gsap.killTweensOf(el);

      gsap.fromTo(el,
        { x: startX, y: startY, scale: 0.96, opacity: 0.72, force3D: true },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: mobile ? 0.22 : 0.26,
          ease: "power3.out",
          force3D: true,
          onUpdate: function () {
            const p = 1 - this.progress();
            const curL = finalLeft + startX * p;
            const curT = finalTop + startY * p;
            gsap.set(agent.boxEl, { x: curL, y: curT, width: trueW, height: trueH, opacity: 0.88, force3D: true });
            gsap.set(agent.cursorEl, {
              x: Math.max(10, Math.min(window.innerWidth - 26, curL + 12)),
              y: Math.max(66, Math.min(window.innerHeight - 28, curT + 12)),
              opacity: 1,
              force3D: true
            });
            if (!isLowEnd) {
              agent.hLine.setAttribute("x1", 0);
              agent.hLine.setAttribute("y1", curT);
              agent.hLine.setAttribute("x2", window.innerWidth);
              agent.hLine.setAttribute("y2", curT);
              agent.vLine.setAttribute("x1", curL);
              agent.vLine.setAttribute("y1", 0);
              agent.vLine.setAttribute("x2", curL);
              agent.vLine.setAttribute("y2", window.innerHeight);
              gsap.set([agent.hLine, agent.vLine], { opacity: 0.35 });
            }
          },
          onComplete: () => {
            if (agent.dimEl) agent.dimEl.textContent = "SNAP ✓";
            agent.cursorEl.classList.add("clicking");
            setTimeout(() => agent.cursorEl.classList.remove("clicking"), 130);

            el.classList.remove("is-dragging");
            gsap.set(el, { clearProps: "transform,opacity" });
            el.dataset.animating = "0";

            gsap.to([agent.boxEl, agent.hLine, agent.vLine], { opacity: 0, duration: 0.16, delay: 0.05 });
            agent.busy = false;
            agent.targetEl = null;
          }
        }
      );
    }

    function flashTeardown(entryRect) {
      if (!fxEnabled || window.__isNavScrolling || scrollVelocity > 70) return;
      const agent = getFreeAgent();
      agent.busy = true;
      clearTimeout(agent.idleTimer);

      if (horizonEl) {
        horizonEl.classList.add("active");
        clearTimeout(horizonTimer);
        horizonTimer = setTimeout(() => horizonEl.classList.remove("active"), 320);
      }

      // Fire upward particle disintegration as the element dissolves at the top edge
      if (typeof window.emitParticleEffect === "function") {
        window.emitParticleEffect("disintegrate", { left: entryRect.left, top: 68, width: entryRect.width, height: 90 }, "#ff3b6b");
      }
      const gx = Math.max(14, Math.min(window.innerWidth - 28, entryRect.left + entryRect.width * 0.5));
      gsap.set(agent.cursorEl, { x: gx, y: 72, opacity: 1, force3D: true });
      gsap.to(agent.cursorEl, { y: 54, opacity: 0, duration: 0.28, ease: "power2.in", onComplete: () => { agent.busy = false; } });
    }

    // Native IntersectionObserver — runs off main thread, zero scroll jank!
    let activeNodesSet = new Set();
    let totalNodesCount = 0;

    const buildObserver = new IntersectionObserver((entries) => {
      let triggered = 0;
      const maxPerBatch = isLowEnd ? 2 : 3;

      entries.forEach((entry) => {
        const el = entry.target;
        el.classList.add("build-node");

        if (!fxEnabled) {
          el.classList.remove("state-unbuilt", "state-deconstructing");
          el.classList.add("state-built");
          if (el.classList.contains("resume-item")) el.classList.add("line-drawn");
          activeNodesSet.add(el);
          return;
        }

        if (entry.isIntersecting) {
          const wasBuilt = el.classList.contains("state-built");
          el.classList.remove("state-unbuilt", "state-deconstructing");
          el.classList.add("state-built");
          if (el.classList.contains("resume-item")) el.classList.add("line-drawn");
          activeNodesSet.add(el);

          if (!wasBuilt && triggered < maxPerBatch) {
            triggered++;
            dragBuildElement(el, entry.boundingClientRect);
          }
        } else {
          activeNodesSet.delete(el);
          if (entry.boundingClientRect.top < 0) {
            // Exited out the TOP edge -> Deconstruct smoothly
            const wasBuilt = el.classList.contains("state-built");
            el.classList.remove("state-built", "state-unbuilt");
            el.classList.add("state-deconstructing");
            if (el.classList.contains("resume-item")) el.classList.remove("line-drawn");
            if (wasBuilt && scrollDir === "down" && triggered < 2) {
              triggered++;
              flashTeardown(entry.boundingClientRect);
            }
          } else {
            // Below bottom edge -> Unbuilt blueprint
            el.classList.remove("state-built", "state-deconstructing");
            el.classList.add("state-unbuilt");
            if (el.classList.contains("resume-item")) el.classList.remove("line-drawn");
          }
        }
      });

      if (hudNodes) hudNodes.textContent = `${activeNodesSet.size} / ${totalNodesCount} ACTIVE`;
    }, {
      rootMargin: "-6% 0px -8% 0px",
      threshold: 0.02
    });

    const hrObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("hr-drawn", !fxEnabled || entry.isIntersecting);
      });
    }, { rootMargin: "-4% 0px -6% 0px" });

    function autoTagExtraContainers(root = document) {
      const extras = [
        [".terminal-window",       "<div class='terminal'>"],
        [".intern-col",            "<div class='intern-module'>"],
        ["#footer .footer-info",   "<div class='footer-brand'>"],
        ["#footer .footer-links",  "<nav class='footer-links'>"],
        ["#footer .footer-social", "<div class='footer-social'>"],
        ["#blog-teasers .card",    "<article class='blog-card'>"],
        ["#output .repo-card",     "<article class='repo-card'>"],
        ["#cert-grid .cert-card",  "<div class='cert-card'>"]
      ];
      extras.forEach(([sel, tag]) => {
        root.querySelectorAll(sel).forEach((el) => {
          if (!el.hasAttribute("data-build")) el.setAttribute("data-build", "card");
          if (!el.hasAttribute("data-tag")) el.setAttribute("data-tag", tag);
        });
      });
    }

    function observeAll(root = document) {
      autoTagExtraContainers(root);
      const nodes = root.querySelectorAll("[data-build]");
      nodes.forEach((el) => {
        if (el.dataset.obsBound === "1") return;
        el.dataset.obsBound = "1";
        el.classList.add("build-node");
        buildObserver.observe(el);
      });
      totalNodesCount = document.querySelectorAll("[data-build]").length;

      root.querySelectorAll("hr.build-hr").forEach((hr) => {
        if (hr.dataset.obsBound === "1") return;
        hr.dataset.obsBound = "1";
        hrObserver.observe(hr);
      });
    }

    // Lightweight HUD Scroll Progress & Velocity Tracker
    const sectionMeta = [
      { id: "#hero",            log: "LuckyOS Ready...",                        color: "#7000ff" },
      { id: "#about",           log: "Profile & Technical Skills",              color: "#00f3ff" },
      { id: "#resume",          log: "Timeline & Resume Modules",               color: "#ffb727" },
      { id: "#blogs",           log: "Hugo RSS Blog Feed",                      color: "#38bdf8" },
      { id: "#internship-main", log: "7Star & Force Friction AI",               color: "#10b981" },
      { id: "#project",         log: "10 Featured Project Modules",             color: "#00f3ff" },
      { id: "#github",          log: "GitHub Activity & Repositories",          color: "#ffb727" },
      { id: "#certificate",     log: "Certifications & Credentials",            color: "#f43f5e" },
      { id: "#contact",         log: "Contact Pipeline & hCaptcha",             color: "#7000ff" }
    ];

    function updateHudScroll() {
      hudRaf = false;
      const vh = window.innerHeight;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      if (hudPct) hudPct.textContent = `${pct}%`;
      if (hudFill) hudFill.style.width = `${pct}%`;

      let activeSec = sectionMeta[0];
      for (const sec of sectionMeta) {
        const sEl = document.querySelector(sec.id);
        if (sEl && sEl.getBoundingClientRect().top <= vh * 0.55) activeSec = sec;
      }
      if (hudLog) hudLog.textContent = activeSec.log;
      if (hudMode) {
        hudMode.textContent = scrollDir === "up" && window.scrollY > 120 ? "REBUILD" : "BUILD";
        hudMode.classList.remove("teardown");
      }
      if (hudDot) {
        hudDot.style.background = activeSec.color;
        hudDot.style.boxShadow = `0 0 8px ${activeSec.color}`;
      }
    }

    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      scrollVelocity = Math.abs(y - prevScrollY);
      scrollDir = y >= prevScrollY ? "down" : "up";
      prevScrollY = y;
      if (!hudRaf) {
        hudRaf = true;
        requestAnimationFrame(updateHudScroll);
      }
    }, { passive: true });

    window.addEventListener("resize", parkAllIdle);
    window.addEventListener("nav-scroll-settled", () => {
      scrollVelocity = 0;
      updateHudScroll();
    });

    window.__fxPaused = !fxEnabled;

    if (fxToggleBtn) {
      fxToggleBtn.addEventListener("click", () => {
        fxEnabled = !fxEnabled;
        window.__fxPaused = !fxEnabled;
        document.body.classList.toggle("fx-paused", !fxEnabled);
        fxToggleBtn.classList.toggle("off", !fxEnabled);
        fxToggleBtn.setAttribute("aria-pressed", String(!fxEnabled));
        fxToggleBtn.innerHTML = fxEnabled
          ? `<i class="bi bi-pause-fill"></i> <span>Pause</span>`
          : `<i class="bi bi-play-fill"></i> <span>Play</span>`;

        if (!fxEnabled) {
          parkAllIdle();
          document.querySelectorAll("[data-build]").forEach((el) => {
            gsap.killTweensOf(el);
            gsap.set(el, { clearProps: "transform,opacity" });
            el.classList.remove("state-unbuilt", "state-deconstructing", "is-dragging");
            el.classList.add("state-built");
            if (el.classList.contains("resume-item")) el.classList.add("line-drawn");
          });
          document.querySelectorAll("hr.build-hr").forEach((hr) => hr.classList.add("hr-drawn"));
          if (hudMode) hudMode.textContent = "PAUSED";
          if (hudLog) hudLog.textContent = "Animations paused for reading";
        } else {
          updateHudScroll();
        }
      });
    }

    ["blog-teasers", "output", "cert-grid"].forEach((id) => {
      const c = document.getElementById(id);
      if (!c) return;
      new MutationObserver(() => observeAll(c)).observe(c, { childList: true, subtree: true });
    });

    observeAll(document);
    updateHudScroll();
  })();
});

/* ---------------------------------------------------------
     10. LIQUID CURSOR REVEAL, CLICK MOMENTUM, 3D FLIP & CYLINDER CAROUSEL
     --------------------------------------------------------- */
  (function initInteractiveMotionSuite() {
    if (typeof gsap === "undefined") return;
    const isTouch = window.matchMedia("(hover: none)").matches;

    // A. Liquid Cursor Reveal (smooth spring follow, GPU translate3d only)
    const liquidEl = document.getElementById("liquid-cursor");
    if (liquidEl && !isTouch) {
      let lx = -100, ly = -100, tx = -100, ty = -100;
      const hoverTargets = "a, button, .icon-box, .repo-card, .cert-card, .internship-card, .glass-panel";

      window.addEventListener("mousemove", (e) => {
        tx = e.clientX;
        ty = e.clientY;
        liquidEl.style.opacity = window.__fxPaused ? "0" : "1";
        liquidEl.classList.toggle("expanded", Boolean(e.target.closest?.(hoverTargets)));
      }, { passive: true });

      window.addEventListener("mouseleave", () => { liquidEl.style.opacity = "0"; });

      (function animateLiquid() {
        requestAnimationFrame(animateLiquid);
        if (window.__fxPaused || document.hidden) return;
        lx += (tx - lx) * 0.16;
        ly += (ty - ly) * 0.16;
        const half = liquidEl.classList.contains("expanded") ? 95 : 70;
        liquidEl.style.transform = `translate3d(${lx - half}px, ${ly - half}px, 0)`;
      })();
    }

    // B. Object Click Momentum (Physics Recoil + Elastic Overshoot)
    const momentumSel = ".btn, .icon-box, .repo-card, .cert-card, .page-btn, .view-mode-btn, .cyl-nav-btn, .intern-pill";
    document.body.addEventListener("pointerdown", (e) => {
      if (window.__fxPaused) return;
      const el = e.target.closest(momentumSel);
      if (!el || el.classList.contains("is-flipped")) return;
      const r = el.getBoundingClientRect();
      const offsetX = ((e.clientX - r.left) / (r.width || 1) - 0.5) * 8;
      gsap.fromTo(el,
        { scale: 0.95, x: offsetX },
        { scale: 1, x: 0, duration: 0.45, ease: "elastic.out(1, 0.45)", overwrite: "auto", clearProps: "x,scale" }
      );
    }, { passive: true });

    // C. Build Clean Back-Face Inspector on Project Cards (No Flip Button)
    document.querySelectorAll("#project .icon-box").forEach((card) => {
      card.querySelectorAll("img, a").forEach((node) => node.setAttribute("draggable", "false"));
      if (card.querySelector(".card-back-face")) return;
      const titleEl = card.querySelector(".title");
      const linkEl = card.querySelector(".title a");
      const descEl = card.querySelector(".description");
      const titleText = titleEl ? titleEl.textContent.trim() : "Project Module";
      const href = linkEl ? linkEl.getAttribute("href") : null;

      const back = document.createElement("div");
      back.className = "card-back-face";
      back.innerHTML = `
        <span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--cyan);">360° MODULE VIEW</span>
        <h4 style="font-size:1.08rem;margin:0;">${titleText}</h4>
        <p style="font-size:0.86rem;opacity:0.9;margin:0;">${descEl ? descEl.textContent.trim().slice(0, 145) + "..." : ""}</p>
        ${href ? `<a href="${href}" target="_blank" draggable="false" class="btn hero-btn-primary btn-sm mt-2">Launch Live <i class="bi bi-box-arrow-up-right"></i></a>` : `<span class="intern-pill">Showcase Build</span>`}
      `;
      card.appendChild(back);
    });

    // Attach small 360° badge wherever 360° spin is implemented (including dynamic Blogs/Repos/Certs)
    const spinBadgeTargets = "#project .icon-box, #blog-teasers .card, #output .repo-card, #cert-grid .cert-card, .internship-card";
    function attachSpinBadges(root = document) {
      root.querySelectorAll(spinBadgeTargets).forEach((card) => {
        if (card.querySelector(".card-spin-badge")) return;
        const badge = document.createElement("span");
        badge.className = "card-spin-badge";
        badge.innerHTML = `<i class="bi bi-arrow-left-right"></i> 360°`;
        card.appendChild(badge);
      });
    }
    attachSpinBadges(document);
    ["blog-teasers", "output", "cert-grid"].forEach((id) => {
      const c = document.getElementById(id);
      if (c) new MutationObserver(() => attachSpinBadges(c)).observe(c, { childList: true, subtree: true });
    });

    // C2. Continuous Horizontal 360°+ Drag-Spin (Front -> Back -> Front -> Back...)
    const spinCardSelector = "#project .icon-box, #blog-teasers .card, #output .repo-card, #cert-grid .cert-card, .internship-card";
    let dragCard = null;
    let pointerId = null;
    let dragStartX = 0;
    let baseRotY = 0;
    let rotY = 0;
    let velY = 0;
    let hasDragged = false;
    window.__is3DDragging = false;

    // Prevent native ghost-image dragging inside all spinnable cards
    document.body.addEventListener("dragstart", (e) => {
      if (e.target.closest?.(spinCardSelector)) e.preventDefault();
    });

    function updateFacingSide(card, deg) {
      if (!card.classList.contains("icon-box")) return;
      const norm = ((deg % 360) + 360) % 360;
      card.classList.toggle("showing-back", norm > 90 && norm < 270);
    }

    document.body.addEventListener("pointerdown", (e) => {
      if (window.__fxPaused || e.button === 2) return;
      if (e.target.closest("a, button, input, textarea")) return;
      const card = e.target.closest(spinCardSelector);
      if (!card) return;

      dragCard = card;
      pointerId = e.pointerId;
      dragStartX = e.clientX;
      baseRotY = parseFloat(card.dataset.rotY || "0");
      rotY = baseRotY;
      velY = 0;
      hasDragged = false;
      window.__is3DDragging = true;

      card.style.transition = "none";
      try { card.setPointerCapture(pointerId); } catch {}
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragCard) return;
      const dx = e.clientX - dragStartX;
      if (!hasDragged && Math.abs(dx) < 3) return;

      hasDragged = true;
      dragCard.classList.add("is-3d-dragging");

      // Effortless horizontal 360°+ rotation (light drag spins smoothly)
      const sensitivity = window.innerWidth <= 768 ? 1.65 : 1.45;
      const nextRotY = baseRotY + dx * sensitivity;
      velY = velY * 0.4 + (nextRotY - rotY) * 0.6; // Smoothed angular velocity
      rotY = nextRotY;

      updateFacingSide(dragCard, rotY);
      dragCard.style.transform = `perspective(1200px) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
    }, { passive: true });

    function end3DDrag() {
      if (!dragCard) return;
      const card = dragCard;
      try { if (pointerId !== null) card.releasePointerCapture(pointerId); } catch {}
      dragCard = null;
      pointerId = null;
      window.__is3DDragging = false;
      card.classList.remove("is-3d-dragging");

      if (!hasDragged) {
        card.style.transition = "";
        return;
      }

      // Effortless glide momentum on flick/release
      const projected = rotY + velY * 10;
      const snapStep = card.classList.contains("icon-box") ? 180 : 360;
      const snapped = Math.round(projected / snapStep) * snapStep;
      const norm = ((snapped % 360) + 360) % 360;
      const showingBack = card.classList.contains("icon-box") && norm === 180;

      card.dataset.rotY = String(snapped);
      card.classList.toggle("showing-back", showingBack);
      card.style.transition = "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
      card.style.transform = `perspective(1200px) rotateY(${snapped}deg) scale3d(1, 1, 1)`;

      // Normalize angle cleanly after settle if facing front
      setTimeout(() => {
        if (!card.classList.contains("is-3d-dragging") && !showingBack) {
          card.style.transition = "none";
          card.dataset.rotY = "0";
          card.style.transform = "";
        }
      }, 580);
    }

    window.addEventListener("pointerup", end3DDrag);
    window.addEventListener("pointercancel", end3DDrag);

    // Block accidental clicks right after a drag-spin
    document.body.addEventListener("click", (e) => {
      if (hasDragged) {
        e.preventDefault();
        e.stopPropagation();
        hasDragged = false;
      }
    }, true);

    // D. 3D Cylinder Carousel Mode for Projects (Touch-Swipe + Responsive)
    const stage = document.getElementById("project-grid-stage");
    const toggleCylBtn = document.getElementById("toggle-cylinder-btn");
    const cylControls = document.getElementById("cylinder-controls");
    const cylPrev = document.getElementById("cyl-prev");
    const cylNext = document.getElementById("cyl-next");

    if (stage && toggleCylBtn) {
      let isCylinder = false;
      let angle = 0;
      let ring = null;
      const items = [...stage.children];
      const step = 360 / Math.max(1, items.length);

      function layoutCylinder() {
        if (!ring) return;
        const radius = window.innerWidth <= 768 ? 390 : 480;
        items.forEach((col, i) => {
          col.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
        });
        ring.style.transform = `translateZ(-${radius}px) rotateY(${angle}deg)`;
      }

      function setCylinderMode(enable) {
        isCylinder = enable;
        toggleCylBtn.classList.toggle("active", enable);
        toggleCylBtn.innerHTML = enable
          ? `<i class="bi bi-grid-3x3-gap-fill"></i> <span>Grid View</span>`
          : `<i class="bi bi-badge-3d-fill"></i> <span>3D Cylinder View</span>`;
        if (cylControls) cylControls.classList.toggle("d-none", !enable);

        if (enable) {
          stage.classList.add("cylinder-mode");
          ring = document.createElement("div");
          ring.className = "cylinder-ring";
          items.forEach((col) => ring.appendChild(col));
          stage.appendChild(ring);
          layoutCylinder();
        } else {
          stage.classList.remove("cylinder-mode");
          items.forEach((col) => {
            col.style.transform = "";
            stage.appendChild(col);
          });
          ring?.remove();
          ring = null;
        }
      }

      toggleCylBtn.addEventListener("click", () => setCylinderMode(!isCylinder));
      cylPrev?.addEventListener("click", () => { angle += step; layoutCylinder(); });
      cylNext?.addEventListener("click", () => { angle -= step; layoutCylinder(); });

      // Touch swipe support on mobile
      let touchStartX = 0;
      stage.addEventListener("touchstart", (e) => { if (isCylinder) touchStartX = e.touches[0].clientX; }, { passive: true });
      stage.addEventListener("touchend", (e) => {
        if (!isCylinder) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 35) {
          angle += dx > 0 ? step : -step;
          layoutCylinder();
        }
      }, { passive: true });

      window.addEventListener("resize", () => { if (isCylinder) layoutCylinder(); });
    }
  })();