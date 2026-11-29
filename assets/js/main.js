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

      // Pause heavy mid-flight drag FX during programmatic jump so scroll is 60fps smooth
      window.__isNavScrolling = true;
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
     4. NEURAL PARTICLE CANVAS (#neural-bg)
     --------------------------------------------------------- */
  const canvas = document.getElementById("neural-bg");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width, height, particles = [];
    const mouse = { x: null, y: null };
    let lastScrollY = window.scrollY;

    const cfg = {
      count: window.innerWidth <= 768 ? 22 : 42,
      size: 2.1,
      connectDist: 120,
      connectDistSq: 120 * 120,
      mouseRadius: 130,
      speed: 0.38,
      paletteDark: ["0, 243, 255", "255, 183, 39", "167, 139, 250", "52, 211, 153"],
      paletteLight: ["2, 132, 199", "109, 40, 217", "217, 119, 6", "5, 150, 105"],
      lineDark: "0, 243, 255",
      lineLight: "2, 132, 199"
    };

    let cachedLight = document.body.classList.contains("light-mode");
    const themeObs = new MutationObserver(() => {
      cachedLight = document.body.classList.contains("light-mode");
    });
    themeObs.observe(document.body, { attributes: true, attributeFilter: ["class"] });

    const getPalette = () => (cachedLight ? cfg.paletteLight : cfg.paletteDark);
    const getLineRGB = () => (cachedLight ? cfg.lineLight : cfg.lineDark);

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.baseVx = (Math.random() - 0.5) * cfg.speed;
        this.baseVy = (Math.random() - 0.5) * cfg.speed;
        this.vx = this.baseVx;
        this.vy = this.baseVy;
        this.size = Math.random() * cfg.size + 1.2;
        this.ci = Math.floor(Math.random() * 4);
      }
      update() {
        this.vy += (this.baseVy - this.vy) * 0.05;
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) { this.vx *= -1; this.baseVx *= -1; }
        if (this.y < 0) this.y += height;
        if (this.y > height) this.y -= height;
        if (mouse.x !== null) {
          const dx = mouse.x - this.x, dy = mouse.y - this.y;
          const d = Math.hypot(dx, dy);
          if (d < cfg.mouseRadius && d > 0) {
            const f = (cfg.mouseRadius - d) / cfg.mouseRadius;
            this.x -= (dx / d) * f * 1.8;
            this.y -= (dy / d) * f * 1.8;
          }
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${getPalette()[this.ci]}, 0.52)`;
        ctx.fill();
      }
    }

    function initCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = Array.from({ length: cfg.count }, () => new Particle());
    }

    let lastFrame = 0;
    function loopCanvas(ts = 0) {
      requestAnimationFrame(loopCanvas);
      if (document.hidden || ts - lastFrame < 32) return; // Smooth ~30fps cap, zero lag
      lastFrame = ts;

      ctx.clearRect(0, 0, width, height);
      const lineRGB = getLineRGB();
      const lineAlpha = cachedLight ? 0.14 : 0.2;

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        a.update();
        a.draw();
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < cfg.connectDistSq) {
            const alpha = (1 - Math.sqrt(dSq) / cfg.connectDist) * lineAlpha;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineRGB}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    }

    window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    window.addEventListener("mouseleave", () => { mouse.x = null; mouse.y = null; });
    window.addEventListener("scroll", () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      particles.forEach((p) => { p.vy -= dy * 0.022; });
    }, { passive: true });
    window.addEventListener("resize", initCanvas);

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
    const el = e.target.closest(tiltSelector);
    if (!el || (!el.classList.contains("state-built") && !document.body.classList.contains("fx-paused"))) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -8;
    const ry = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 8;
    el.style.transition = "none";
    el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
  });

  document.body.addEventListener("mouseout", (e) => {
    const el = e.target.closest(tiltSelector);
    if (!el) return;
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
     9. 6-CURSOR LIVE DRAG-AND-SNAP CONSTRUCTION & DECONSTRUCTION ENGINE
        - 6 parallel nameless cursors (Cyan, Gold, Purple, Emerald, Pink, Sky)
        - Physically drags each card + pixel-matched bounding box & SVG snap lines into its exact slot
        - Deconstructs elements exiting the top edge with synced teardown boxes
        - Auto-docks cursors on idle so nothing ever freezes over text
     --------------------------------------------------------- */
  (function initSynthesisEngine() {
    if (typeof gsap === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = () => window.innerWidth <= 768;

    const svgLayer     = document.getElementById("agent-laser-svg");
    const boxesLayer   = document.getElementById("agent-boxes-layer");
    const cursorsLayer = document.getElementById("agent-cursors-layer");
    const sparkLayer   = document.getElementById("agent-sparks");
    const horizonEl    = document.getElementById("teardown-horizon");

    const hudDot      = document.getElementById("hud-dot");
    const hudMode     = document.getElementById("hud-mode");
    const hudLog      = document.getElementById("hud-log");
    const hudPct      = document.getElementById("hud-pct");
    const hudNodes    = document.getElementById("hud-nodes");
    const hudFill     = document.getElementById("hud-bar-fill");
    const fxToggleBtn = document.getElementById("hud-fx-toggle");

    if (!svgLayer || !boxesLayer || !cursorsLayer) return;

    // 6-Cursor Pool (each has its own synced bounding box + 2 snap guideline beams)
    const palette = ["#00f3ff", "#ffb727", "#7000ff", "#10b981", "#f43f5e", "#38bdf8"];
    const SVG_NS = "http://www.w3.org/2000/svg";

    const agents = palette.map((color, idx) => {
      // Nameless Glowing Cursor
      const cursorEl = document.createElement("div");
      cursorEl.className = "ai-cursor";
      cursorEl.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="filter:drop-shadow(0 0 9px ${color});">
          <path d="M4 2L20 11.2L12.6 13.4L9.4 21L4 2Z" fill="${color}" stroke="#081018" stroke-width="1.6" stroke-linejoin="round" />
        </svg>
        <span class="cursor-pulse" style="border:2px solid ${color};box-shadow:0 0 12px ${color};"></span>
      `;
      cursorsLayer.appendChild(cursorEl);

      // Synced Bounding Box for this Cursor
      const boxEl = document.createElement("div");
      boxEl.className = "agent-bbox";
      boxEl.style.borderColor = color;
      boxEl.style.boxShadow = `0 0 18px ${color}44, inset 0 0 10px ${color}18`;
      boxEl.innerHTML = `
        <span class="bbox-handle tl" style="background:${color};box-shadow:0 0 7px ${color};"></span>
        <span class="bbox-handle tr" style="background:${color};box-shadow:0 0 7px ${color};"></span>
        <span class="bbox-handle bl" style="background:${color};box-shadow:0 0 7px ${color};"></span>
        <span class="bbox-handle br" style="background:${color};box-shadow:0 0 7px ${color};"></span>
        <span class="bbox-dim" style="color:${color};border-color:${color}88;">0×0</span>
      `;
      boxesLayer.appendChild(boxEl);

      // 2 Synced SVG Snap Guidelines (Horizontal + Vertical alignment rulers)
      const hLine = document.createElementNS(SVG_NS, "line");
      const vLine = document.createElementNS(SVG_NS, "line");
      [hLine, vLine].forEach((ln) => {
        ln.setAttribute("class", "laser-line");
        ln.style.stroke = color;
        svgLayer.appendChild(ln);
      });

      gsap.set(cursorEl, { x: (idx + 1) * (window.innerWidth / 7), y: window.innerHeight * 0.78, opacity: 0 });
      gsap.set(boxEl, { opacity: 0 });

      return {
        idx,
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
    let scrollDir = "down";
    let rafPending = false;
    let horizonTimer = null;
    let rrIndex = 0;

    function getFreeAgent() {
      const free = agents.find((a) => !a.busy);
      if (free) return free;
      const pick = agents[rrIndex % agents.length];
      rrIndex++;
      return pick;
    }

    function hideAgent(agent) {
      agent.busy = false;
      gsap.to(agent.cursorEl, { opacity: 0, duration: 0.45, ease: "power2.out", overwrite: "auto" });
      gsap.to(agent.boxEl, { opacity: 0, duration: 0.3, overwrite: "auto" });
      gsap.to([agent.hLine, agent.vLine], { opacity: 0, duration: 0.25, overwrite: "auto" });
    }

    function parkAllIdle() {
      agents.forEach((a) => {
        clearTimeout(a.idleTimer);
        hideAgent(a);
      });
    }

    function emitSparks(x, y, color, count = 5) {
      if (!fxEnabled || !sparkLayer || isMobile()) return;
      for (let i = 0; i < count; i++) {
        const s = document.createElement("span");
        s.className = "agent-spark";
        s.style.background = color;
        s.style.boxShadow = `0 0 8px ${color}`;
        sparkLayer.appendChild(s);
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
        const dist = 14 + Math.random() * 24;
        gsap.fromTo(s,
          { x, y, opacity: 1, scale: 1 },
          {
            x: x + Math.cos(angle) * dist,
            y: y + Math.sin(angle) * dist,
            opacity: 0,
            scale: 0.2,
            duration: 0.38,
            ease: "power2.out",
            onComplete: () => s.remove()
          }
        );
      }
    }

    // Syncs bounding box, alignment guidelines, and cursor tip to the element's LIVE rect
    function syncOverlayToElement(agent, el, labelOverride = null, isTeardown = false) {
      const r = el.getBoundingClientRect();
      const boxH = Math.min(r.height, window.innerHeight * 0.82);
      const boxY = Math.max(4, r.top);
      const boxColor = isTeardown ? "#ff3b6b" : agent.color;

      agent.boxEl.style.borderColor = boxColor;
      agent.boxEl.style.boxShadow = `0 0 18px ${boxColor}44, inset 0 0 10px ${boxColor}18`;
      gsap.set(agent.boxEl, { x: r.left, y: boxY, width: Math.max(24, r.width), height: Math.max(24, boxH), opacity: 0.92 });

      if (agent.dimEl) {
        agent.dimEl.textContent = labelOverride || `${Math.round(r.width)}×${Math.round(r.height)}px`;
        agent.dimEl.style.color = boxColor;
      }

      // Position cursor tip right on the grab corner of the moving element
      const grabX = Math.max(12, Math.min(window.innerWidth - 26, r.left + (isTeardown ? r.width * 0.5 : 14)));
      const grabY = Math.max(66, Math.min(window.innerHeight - 30, boxY + (isTeardown ? Math.min(boxH - 8, 40) : 14)));
      gsap.set(agent.cursorEl, { x: grabX, y: grabY, opacity: 1 });

      // Pixel-matched horizontal & vertical CAD snap guidelines
      agent.hLine.setAttribute("x1", 0);
      agent.hLine.setAttribute("y1", boxY);
      agent.hLine.setAttribute("x2", window.innerWidth);
      agent.hLine.setAttribute("y2", boxY);
      agent.hLine.style.stroke = boxColor;

      agent.vLine.setAttribute("x1", r.left);
      agent.vLine.setAttribute("y1", 0);
      agent.vLine.setAttribute("x2", r.left);
      agent.vLine.setAttribute("y2", window.innerHeight);
      agent.vLine.style.stroke = boxColor;

      gsap.set([agent.hLine, agent.vLine], { opacity: isMobile() ? 0.25 : 0.45 });
      return { grabX, grabY };
    }

    // Physically DRAG an entering element + its synced box & snap lines into its grid slot
    function dragBuildElement(el) {
      if (!fxEnabled || !el || el.dataset.animating === "1") return;
      const agent = getFreeAgent();
      agent.busy = true;
      clearTimeout(agent.idleTimer);
      el.dataset.animating = "1";

      const mobile = isMobile();
      const baseRect = el.getBoundingClientRect();
      const side = (baseRect.left + baseRect.width / 2) < window.innerWidth / 2 ? -1 : 1;
      const startX = mobile ? side * 18 : side * (30 + Math.random() * 18);
      const startY = mobile ? 22 : 30;
      const boxH = Math.min(baseRect.height, window.innerHeight * 0.82);

      el.classList.add("is-dragging", "state-building");
      gsap.killTweensOf(el);

      const proxy = { x: startX, y: startY };
      if (agent.dimEl) {
        agent.dimEl.textContent = `${Math.round(baseRect.width)}×${Math.round(baseRect.height)}px`;
        agent.dimEl.style.color = agent.color;
      }
      agent.boxEl.style.borderColor = agent.color;
      agent.hLine.style.stroke = agent.color;
      agent.vLine.style.stroke = agent.color;

      gsap.fromTo(el,
        { x: startX, y: startY, scale: 0.95, opacity: 0.68 },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: mobile ? 0.22 : 0.28,
          ease: "power4.out",
          onUpdate: function () {
            const p = 1 - this.progress();
            const curLeft = baseRect.left + proxy.x * p;
            const curTop  = Math.max(4, baseRect.top + proxy.y * p);
            gsap.set(agent.boxEl, { x: curLeft, y: curTop, width: baseRect.width, height: boxH, opacity: 0.9 });
            gsap.set(agent.cursorEl, {
              x: Math.max(12, Math.min(window.innerWidth - 26, curLeft + 14)),
              y: Math.max(66, Math.min(window.innerHeight - 30, curTop + 14)),
              opacity: 1
            });
            agent.hLine.setAttribute("x1", 0);
            agent.hLine.setAttribute("y1", curTop);
            agent.hLine.setAttribute("x2", window.innerWidth);
            agent.hLine.setAttribute("y2", curTop);
            agent.vLine.setAttribute("x1", curLeft);
            agent.vLine.setAttribute("y1", 0);
            agent.vLine.setAttribute("x2", curLeft);
            agent.vLine.setAttribute("y2", window.innerHeight);
            gsap.set([agent.hLine, agent.vLine], { opacity: mobile ? 0.22 : 0.42 });
          },
          onComplete: () => {
            const pos = syncOverlayToElement(agent, el, "SNAP ✓", false);
            agent.cursorEl.classList.add("clicking");
            setTimeout(() => agent.cursorEl.classList.remove("clicking"), 140);
            emitSparks(pos.grabX, pos.grabY, agent.color, 5);

            el.classList.remove("is-dragging", "state-building");
            gsap.set(el, { clearProps: "transform,opacity" });
            el.dataset.animating = "0";

            gsap.to([agent.boxEl, agent.hLine, agent.vLine], { opacity: 0, duration: 0.18, delay: 0.06 });
            agent.busy = false;
            agent.idleTimer = setTimeout(() => hideAgent(agent), 650);
          }
        }
      );
    }

    // Grab and lift-dissolve an element exiting the top horizon
    function dragDeconstructElement(el) {
      if (!fxEnabled || !el) return;
      const agent = getFreeAgent();
      agent.busy = true;
      clearTimeout(agent.idleTimer);

      if (horizonEl) {
        horizonEl.classList.add("active");
        clearTimeout(horizonTimer);
        horizonTimer = setTimeout(() => horizonEl.classList.remove("active"), 450);
      }

      const pos = syncOverlayToElement(agent, el, "TEARDOWN", true);
      emitSparks(pos.grabX, pos.grabY, "#ff3b6b", 5);

      gsap.to(agent.cursorEl, { y: Math.max(54, pos.grabY - 26), duration: 0.3, ease: "power2.in" });
      gsap.to([agent.boxEl, agent.hLine, agent.vLine], { opacity: 0, duration: 0.38, delay: 0.1 });

      agent.busy = false;
      agent.idleTimer = setTimeout(() => hideAgent(agent), 900);
    }

    const sectionMeta = [
      { id: "#hero",            log: "Booting LuckyOS & Neural Matrix...",        color: "#7000ff" },
      { id: "#about",           log: "Dragging Profile & Technical Skills...",    color: "#00f3ff" },
      { id: "#resume",          log: "Snapping Timeline & Resume Modules...",     color: "#ffb727" },
      { id: "#blogs",           log: "Assembling Hugo RSS Blog Cards...",         color: "#38bdf8" },
      { id: "#internship-main", log: "Placing 7Star & Force Friction AI Cards...",color: "#10b981" },
      { id: "#project",         log: "Mounting 10 Project Modules...",            color: "#00f3ff" },
      { id: "#github",          log: "Aligning GitHub Chart & Repos...",          color: "#ffb727" },
      { id: "#certificate",     log: "Positioning Certification Tiles...",        color: "#f43f5e" },
      { id: "#contact",         log: "Binding Contact Pipeline & hCaptcha...",    color: "#7000ff" }
    ];

    function evaluateViewport(isInitial = false) {
      rafPending = false;
      const vh = window.innerHeight;
      const nodes = document.querySelectorAll("[data-build]");
      const hrs = document.querySelectorAll("hr.build-hr");

      let activeCount = 0;
      const toBuild = [];
      const toDecon = [];

      nodes.forEach((el) => {
        el.classList.add("build-node");

        if (!fxEnabled) {
          el.classList.remove("state-unbuilt", "state-deconstructing", "state-building", "is-dragging");
          el.classList.add("state-built");
          if (el.classList.contains("resume-item")) el.classList.add("line-drawn");
          activeCount++;
          return;
        }

        const rect = el.getBoundingClientRect();

        if (rect.top > vh * 0.90) {
          el.classList.remove("state-built", "state-deconstructing", "state-building");
          el.classList.add("state-unbuilt");
          if (el.classList.contains("resume-item")) el.classList.remove("line-drawn");
        } else if (rect.bottom < Math.min(130, vh * 0.15)) {
          const wasBuilt = el.classList.contains("state-built");
          el.classList.remove("state-built", "state-unbuilt", "state-building");
          el.classList.add("state-deconstructing");
          if (el.classList.contains("resume-item")) el.classList.remove("line-drawn");
          if (wasBuilt && !isInitial && scrollDir === "down") toDecon.push(el);
        } else {
          const wasBuilt = el.classList.contains("state-built");
          el.classList.remove("state-unbuilt", "state-deconstructing");
          el.classList.add("state-built");
          if (el.classList.contains("resume-item")) el.classList.add("line-drawn");
          activeCount++;
          if (!wasBuilt && !isInitial) toBuild.push(el);
        }
      });

      hrs.forEach((hr) => {
        const r = hr.getBoundingClientRect();
        hr.classList.toggle("hr-drawn", !fxEnabled || (r.top < vh * 0.92 && r.bottom > 80));
      });

      // Skip mid-flight cursor drags during navbar jumps so scrolling stays buttery smooth
      if (!window.__isNavScrolling) {
        toBuild.slice(0, isMobile() ? 2 : 4).forEach((el) => dragBuildElement(el));
        toDecon.slice(0, isMobile() ? 1 : 2).forEach((el) => dragDeconstructElement(el));
      } else {
        parkAllIdle();
      }

      // HUD Updates
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      if (hudPct) hudPct.textContent = `${pct}%`;
      if (hudFill) hudFill.style.width = `${pct}%`;
      if (hudNodes) hudNodes.textContent = `${activeCount} / ${nodes.length} ACTIVE`;

      let activeSec = sectionMeta[0];
      for (const sec of sectionMeta) {
        const sEl = document.querySelector(sec.id);
        if (sEl && sEl.getBoundingClientRect().top <= vh * 0.55) activeSec = sec;
      }

      if (hudLog && hudMode && hudDot) {
        if (toDecon.length && !toBuild.length) {
          hudMode.textContent = "TEARDOWN";
          hudMode.classList.add("teardown");
          hudLog.textContent = "Deconstructing upper viewport nodes...";
          hudDot.style.background = "#ff3b6b";
          hudDot.style.boxShadow = "0 0 8px #ff3b6b";
        } else {
          hudMode.textContent = scrollDir === "up" && window.scrollY > 120 ? "REBUILD" : "BUILD";
          hudMode.classList.remove("teardown");
          hudLog.textContent = activeSec.log;
          hudDot.style.background = activeSec.color;
          hudDot.style.boxShadow = `0 0 8px ${activeSec.color}`;
        }
      }
    }

    function scheduleEval() {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => evaluateViewport(false));
    }

    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      scrollDir = y >= prevScrollY ? "down" : "up";
      prevScrollY = y;
      scheduleEval();
    }, { passive: true });

    window.addEventListener("resize", () => {
      parkAllIdle();
      scheduleEval();
    });
    window.addEventListener("nav-scroll-settled", () => evaluateViewport(false));

    if (fxToggleBtn) {
      fxToggleBtn.addEventListener("click", () => {
        fxEnabled = !fxEnabled;
        document.body.classList.toggle("fx-paused", !fxEnabled);
        fxToggleBtn.textContent = fxEnabled ? "FX: ON" : "FX: OFF";
        fxToggleBtn.classList.toggle("off", !fxEnabled);
        if (!fxEnabled) parkAllIdle();
        evaluateViewport(true);
      });
    }

    ["blog-teasers", "output", "cert-grid"].forEach((id) => {
      const c = document.getElementById(id);
      if (!c) return;
      new MutationObserver(() => scheduleEval()).observe(c, { childList: true, subtree: true });
    });

    parkAllIdle();
    evaluateViewport(true);
  })();
});