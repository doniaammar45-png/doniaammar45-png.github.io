/* ==========================================================================
   DONIA AMMAR — PORTFOLIO SCRIPT
   Renders everything from data.js. You normally don't need to edit this file.
   ========================================================================== */
(() => {
  "use strict";

  const D = window.SITE_DATA;
  if (!D) { console.error("data.js did not load — check it for a missing comma or quote."); return; }

  const C = D.config || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STORE_KEY = "da-lang";

  let lang = "en";
  try { lang = localStorage.getItem(STORE_KEY) || C.defaultLanguage || "en"; } catch (e) { lang = C.defaultLanguage || "en"; }
  if (!["en", "ar"].includes(lang)) lang = "en";

  /* ---------- helpers ---------- */
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const t = (key) => (D.ui[lang] && D.ui[lang][key]) || (D.ui.en && D.ui.en[key]) || "";
  const L = (obj) => {
    if (obj == null) return "";
    if (typeof obj === "string" || Array.isArray(obj)) return obj;
    const v = obj[lang];
    if (Array.isArray(v) ? v.length : v) return v;
    return obj.en != null ? obj.en : "";
  };
  const has = (v) => v !== null && v !== undefined && String(v).trim() !== "";
  const isImage = (p) => /\.(png|jpe?g|webp|gif|svg)(\?|#|$)/i.test(p || "");
  const isPdf = (p) => /\.pdf(\?|#|$)/i.test(p || "");

  const ICONS = {
    video: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="14" height="13" rx="2.5"/><path d="M16.5 10l5-3v10l-5-3"/><path d="M7 9.5l4 2.5-4 2.5z"/></svg>',
    strategy: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/><path d="M12 1.5v3M22.5 12h-3"/></svg>',
    ads: '<svg viewBox="0 0 24 24"><path d="M3 10v4a1 1 0 0 0 1 1h3l6 4V5L7 9H4a1 1 0 0 0-1 1z"/><path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12"/></svg>',
    social: '<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/></svg>',
    content: '<svg viewBox="0 0 24 24"><path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16z"/><path d="M14 7l3 3M4 20h16"/></svg>',
    analytics: '<svg viewBox="0 0 24 24"><path d="M3.5 20.5h17"/><rect x="5" y="12" width="3" height="6" rx="1"/><rect x="10.5" y="8" width="3" height="10" rx="1"/><rect x="16" y="4" width="3" height="14" rx="1"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>',
    arrow: '<svg class="i i--arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    download: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    external: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>',
    info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    copy: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>'
  };

  const CAT_HUE = { ai: 40, product: 36, food: 26, beauty: 18, healthcare: 45, automotive: 32, social: 38, campaigns: 42 };

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-on"), 3200);
  }

  /* ---------- reveal on scroll ---------- */
  const revealObs = "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    : null;
  function observeReveals(root = document) {
    $$(".reveal:not(.in)", root).forEach((el) => {
      if (revealObs) revealObs.observe(el); else el.classList.add("in");
    });
  }
  const stagger = (i) => reduceMotion ? "" : ` style="transition-delay:${Math.min(i, 8) * 70}ms"`;

  /* ==========================================================================
     STATIC TEXT
     ========================================================================== */
  function applyStatic() {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach((el) => { const v = t(el.dataset.i18n); if (v) el.textContent = v; });
    $$("[data-i18n-aria]").forEach((el) => { const v = t(el.dataset.i18nAria); if (v) el.setAttribute("aria-label", v); });
    $$("[data-i18n-alt]").forEach((el) => { const v = t(el.dataset.i18nAlt); if (v) el.setAttribute("alt", v); });
    document.title = t("meta.title");
    const md = $('meta[name="description"]'); if (md) md.setAttribute("content", t("meta.description"));
    $("#year").textContent = new Date().getFullYear();
    const burger = $("#burger");
    burger.setAttribute("aria-label", t(burger.getAttribute("aria-expanded") === "true" ? "nav.close" : "nav.menu"));
  }

  /* ==========================================================================
     HERO
     ========================================================================== */
  let rotTimer;
  function renderRotator() {
    const box = $("#rotator");
    const titles = (D.heroTitles || []).map(L).filter(Boolean);
    clearInterval(rotTimer);
    box.innerHTML = titles.map((x, i) => `<span class="${i === 0 ? "is-on" : ""}">${esc(x)}</span>`).join("");
    if (titles.length < 2) return;
    let i = 0;
    rotTimer = setInterval(() => {
      const spans = box.children;
      if (!spans.length) return;
      spans[i].classList.remove("is-on"); spans[i].classList.add("is-off");
      const prev = i;
      setTimeout(() => spans[prev] && spans[prev].classList.remove("is-off"), 650);
      i = (i + 1) % spans.length;
      spans[i].classList.add("is-on");
    }, reduceMotion ? 4000 : 2600);
  }

  function setupHeroMedia() {
    const img = $("#profilePhoto");
    const fallback = "assets/images/hero-emblem.svg";
    if (has(C.profilePhoto)) {
      img.src = C.profilePhoto;
      img.dataset.i18nAlt = "hero.photoAlt";
      img.alt = t("hero.photoAlt");
    }
    img.addEventListener("error", () => { if (!img.src.endsWith(fallback)) img.src = fallback; }, { once: true });

    const reel = C.heroShowreel || {};
    const box = $("#heroReel");
    if (has(reel.mp4) && !reduceMotion) {
      box.innerHTML = `<video muted loop playsinline autoplay preload="metadata"${has(reel.poster) ? ` poster="${esc(reel.poster)}"` : ""}><source src="${esc(reel.mp4)}" type="video/mp4"></video>`;
      const v = $("video", box); v.muted = true; const p = v.play(); if (p && p.catch) p.catch(() => {});
    } else if (has(reel.poster)) {
      box.innerHTML = `<video poster="${esc(reel.poster)}" preload="none" muted playsinline></video>`;
    }
  }

  /* particles */
  function setupParticles() {
    const cv = $("#particles");
    if (!cv || !cv.getContext) return;
    const ctx = cv.getContext("2d");
    let w = 0, h = 0, dpr = 1, pts = [], running = false, raf = 0, visible = true;
    function size() {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(80, Math.round((w * h) / 18000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 0.4
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(232,213,176,0.55)"; ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 13000) {
            ctx.strokeStyle = `rgba(201,164,92,${0.16 * (1 - d / 13000)})`;
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
    }
    function loop() { if (!running) return; draw(); raf = requestAnimationFrame(loop); }
    function start() { if (running || reduceMotion || !visible || document.hidden) return; running = true; loop(); }
    function stop() { running = false; cancelAnimationFrame(raf); }
    size(); draw();
    let rT; window.addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(() => { size(); draw(); }, 200); });
    if ("IntersectionObserver" in window) {
      const heroObs = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); });
      heroObs.observe($("#home"));
    }
    document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
    start();
  }

  /* parallax */
  function setupParallax() {
    if (reduceMotion) return;
    const els = $$("[data-parallax]");
    let ticking = false;
    function update() {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.3) els.forEach((el) => { el.style.transform = `translate3d(0, ${(y * parseFloat(el.dataset.parallax)).toFixed(1)}px, 0)`; });
      ticking = false;
    }
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  }

  /* ==========================================================================
     NAVIGATION
     ========================================================================== */
  function setupNav() {
    const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks");
    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", t(open ? "nav.close" : "nav.menu"));
      document.documentElement.style.overflow = open ? "hidden" : "";
      if (open) { const first = $("a", links); first && first.focus(); }
    };
    burger.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    links.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); burger.focus(); }
    });
    window.addEventListener("resize", () => { if (window.innerWidth > 1080 && nav.classList.contains("is-open")) setOpen(false); });

    // active link
    const map = new Map($$('.nav__links li a[href^="#"]').map((a) => [a.getAttribute("href").slice(1), a]));
    if ("IntersectionObserver" in window) {
      const secObs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          let id = e.target.id;
          if (id === "results" || id === "tools") id = id === "results" ? "cases" : "certifications";
          map.forEach((a, k) => { const on = k === id; a.classList.toggle("is-active", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      $$("main section[id]").forEach((s) => secObs.observe(s));
    }

    $("#langBtn").addEventListener("click", () => setLang(lang === "en" ? "ar" : "en"));
  }

  /* ==========================================================================
     CV
     ========================================================================== */
  function setupCV() {
    const cv = C.cv || {};
    $$(".js-cv").forEach((a) => {
      if (cv.available && has(cv.path)) {
        a.setAttribute("href", cv.path);
        a.setAttribute("download", "");
      } else {
        a.setAttribute("href", "#");
        a.removeAttribute("download");
      }
    });
    document.addEventListener("click", (e) => {
      const a = e.target.closest(".js-cv");
      if (!a || (cv.available && has(cv.path))) return;
      e.preventDefault();
      toast(t("toast.cvSoon"));
    });
  }

  /* ==========================================================================
     ABOUT / EDUCATION
     ========================================================================== */
  function renderEdu() {
    $("#eduList").innerHTML = (D.education || []).map((e) => `
      <li class="${e.type === "degree" ? "is-degree" : ""}">
        <strong>${esc(L(e.title))}</strong>
        <span class="org">${esc(L(e.org))}${has(e.year) ? " · " + esc(e.year) : ""}</span>
        ${e.type === "degree" && e.status === "completed" ? "" : `<span class="badge badge--${esc(e.status)}">${esc(t("status." + e.status))}</span>`}
      </li>`).join("");
  }

  /* ==========================================================================
     SERVICES
     ========================================================================== */
  function renderServices() {
    $("#servicesGrid").innerHTML = (D.services || []).map((s, i) => `
      <article class="svc glass reveal"${stagger(i)}>
        <div class="svc__icon" aria-hidden="true">${ICONS[s.icon] || ICONS.strategy}</div>
        <h3>${esc(L(s.title))}</h3>
        <p>${esc(L(s.desc))}</p>
        <ul>${(L(s.items) || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </article>`).join("");
    observeReveals($("#servicesGrid"));
  }
  function setupCardGlow() {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(".svc");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  /* ==========================================================================
     PORTFOLIO
     ========================================================================== */
  let projFilter = "all";
  const catLabel = (id) => { const c = (D.portfolioCategories || []).find((x) => x.id === id); return c ? L(c.label) : id; };
  const aspectKey = (p) => {
    const a = (p.video && p.video.aspect) || "16:9";
    if (/shorts\//.test((p.video && p.video.url) || "") && !(p.video && p.video.aspect)) return "9x16";
    return { "16:9": "16x9", "9:16": "9x16", "1:1": "1x1" }[a] || "16x9";
  };
  function cover(p) {
    const hue = CAT_HUE[(p.categories || [])[0]] || 40;
    return `<div class="cover" style="--h:${hue}" aria-hidden="true"><div class="cover__art"></div><div class="cover__frame cover__frame--${aspectKey(p)}"></div><span class="cover__word">${esc(((p.video && p.video.aspect) || "16:9"))}</span></div>`;
  }

  function renderFilters() {
    const box = $("#projectFilters");
    const used = new Set((D.projects || []).flatMap((p) => p.categories || []));
    box.innerHTML = (D.portfolioCategories || []).filter((c) => c.id === "all" || used.has(c.id)).map((c) =>
      `<button type="button" class="chip" data-filter="${esc(c.id)}" aria-pressed="${c.id === projFilter}">${esc(L(c.label))}</button>`).join("");
    box.setAttribute("aria-label", t("portfolio.filter"));
  }

  function renderProjects(animate) {
    const grid = $("#projectGrid");
    const list = (D.projects || []).filter((p) => projFilter === "all" || (p.categories || []).includes(projFilter));
    const build = () => {
      grid.innerHTML = list.length ? list.map((p, i) => {
        const title = L(p.title);
        const typeLabel = p.type === "client" ? t("portfolio.client") : t("portfolio.concept");
        const thumb = has(p.thumbnail)
          ? `<img src="${esc(p.thumbnail)}" alt="${esc(title)}" loading="lazy" decoding="async">`
          : cover(p);
        return `
        <article class="proj glass reveal"${stagger(i)}>
          <button type="button" class="proj__media" data-project="${esc(p.id)}" aria-label="${esc(t("portfolio.play"))}: ${esc(title)}">
            ${thumb}
            <span class="proj__tags">
              <span class="tag tag--${p.type === "client" ? "client" : "concept"}">${esc(typeLabel)}</span>
              ${p.placeholder || !has(p.video && p.video.url) ? `<span class="tag tag--soon">${esc(t("portfolio.soon"))}</span>` : ""}
            </span>
            <span class="proj__play" aria-hidden="true">${ICONS.play}</span>
            ${has(p.duration) ? `<span class="tag tag--dur">${esc(p.duration)}</span>` : ""}
          </button>
          <div class="proj__body">
            <span class="proj__cat">${esc((p.categories || []).map(catLabel).join(" · "))}</span>
            <h3>${esc(title)}</h3>
            <p>${esc(L(p.description))}</p>
            <button type="button" class="proj__more" data-project="${esc(p.id)}">${esc(t("portfolio.view"))}${ICONS.arrow}</button>
          </div>
        </article>`;
      }).join("") : `<p class="empty">${esc(t("portfolio.empty"))}</p>`;
      $("#projectCount").textContent = `${list.length} ${t("portfolio.count")}`;
      observeReveals(grid);
    };
    if (animate && !reduceMotion && grid.children.length) {
      $$(".proj", grid).forEach((c) => c.classList.add("is-hiding"));
      setTimeout(build, 260);
    } else build();
  }

  function labelDesigns() {
    $$("#designGrid [data-design]").forEach((a) => {
      const d = (D.designs || []).find((x) => x.file === a.dataset.design);
      if (!d) return;
      a.setAttribute("aria-label", `${t("designs.open")}: ${L(d.title)}`);
      $("img", a).alt = `${L(d.title)} — ${L(d.field)}`;
    });
  }
  function openDesign(a) {
    const d = (D.designs || []).find((x) => x.file === a.dataset.design);
    if (!d) return false;
    openModal(`<figure class="design-view" style="margin:0"><img src="${esc(a.getAttribute("href"))}" alt="${esc(L(d.title))}" width="${d.w}" height="${d.h}"><figcaption><h2 id="modalTitle">${esc(L(d.title))}</h2><p>${esc(L(d.field))} · ${esc(t("portfolio.concept"))}</p></figcaption></figure>`, a);
    return true;
  }

  function setupPortfolio() {
    $("#designGrid").addEventListener("click", (e) => {
      const a = e.target.closest("[data-design]");
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (openDesign(a)) e.preventDefault();
    });
    $("#projectFilters").addEventListener("click", (e) => {
      const b = e.target.closest("[data-filter]");
      if (!b || b.dataset.filter === projFilter) return;
      projFilter = b.dataset.filter;
      $$("#projectFilters .chip").forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
      renderProjects(true);
    });
    $("#projectGrid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-project]");
      if (b) openProject(b.dataset.project, b);
    });
  }

  /* video URL → embed */
  function parseVideo(url) {
    if (!has(url)) return null;
    const u = String(url).trim();
    let m = u.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([\w-]{11})/i);
    if (m) return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`, short: /shorts\//i.test(u) };
    m = u.match(/vimeo\.com\/(?:video\/|channels\/[\w-]+\/|groups\/[\w-]+\/videos\/)?(\d+)(?:\/([\da-f]+))?/i);
    if (m) return { kind: "iframe", src: `https://player.vimeo.com/video/${m[1]}?dnt=1${m[2] ? "&h=" + m[2] : ""}` };
    if (/\.(mp4|webm|m4v|mov)(\?|#|$)/i.test(u)) return { kind: "file", src: u };
    return null;
  }

  // Route custom events through the existing Google tag. No second page_view.
  function portfolioEvent(name, fields) {
    function queue() { (window.dataLayer = window.dataLayer || []).push(arguments); }
    queue("event", name, { ...fields, send_to: "G-44KNB6RKQZ" });
  }

  // Contact clicks: only the channel and position are sent, never message text.
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    const h = a.href;
    const method = /^https:\/\/wa\.me\//.test(h) ? "whatsapp" : /^mailto:/.test(h) ? "email" : "";
    if (!method) return;
    portfolioEvent("contact_click", { method, placement: a.id === "waFloat" ? "floating" : a.closest("#formStatus") ? "form" : "contact" });
  });

  let youtubeReady;
  function youtubeAPI() {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (!youtubeReady) {
      youtubeReady = new Promise((resolve, reject) => {
        const previous = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          resolve(window.YT);
          if (typeof previous === "function") previous();
        };
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.onerror = () => { youtubeReady = null; script.remove(); reject(); };
        document.head.appendChild(script);
      });
    }
    return youtubeReady;
  }

  let activePlayer = null;
  function measureProject(p) {
    const video = modalBody.querySelector(".player__frame video");
    const frame = modalBody.querySelector('.player__frame iframe[src^="https://www.youtube-nocookie.com/"]');
    const element = video || frame;
    if (!element) return;
    const info = {
      video_title: (p.title.en || L(p.title)).slice(0, 100),
      video_provider: video ? "html5" : "youtube",
      project_id: p.id
    };
    // Pause/resume is one play. A replay after the end counts again.
    let started = false;
    function start() {
      if (started || !element.isConnected) return;
      started = true;
      portfolioEvent("portfolio_video_start", info);
    }
    function end() {
      if (!started || !element.isConnected) return;
      started = false;
      portfolioEvent("portfolio_video_end", info);
    }
    if (video) {
      video.addEventListener("playing", start);
      video.addEventListener("ended", end);
    } else {
      youtubeAPI().then((YT) => {
        if (!frame.isConnected) return;
        activePlayer = new YT.Player(frame, {
          host: "https://www.youtube-nocookie.com",
          events: {
            onStateChange(e) {
              if (e.data === YT.PlayerState.PLAYING) start();
              if (e.data === YT.PlayerState.ENDED) end();
            }
          }
        });
      }).catch(() => { /* Keep the embedded player usable when the API is blocked. */ });
    }
  }

  function openProject(id, opener) {
    const p = (D.projects || []).find((x) => x.id === id);
    if (!p) return;
    const v = parseVideo(p.video && p.video.url);
    let ak = aspectKey(p);
    if (v && v.short && !(p.video && p.video.aspect)) ak = "9x16";
    const title = L(p.title);
    let stage;
    if (v && v.kind === "iframe") {
      stage = `<div class="player__frame player__frame--${ak}"><iframe src="${esc(v.src)}" title="${esc(title)}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
    } else if (v && v.kind === "file") {
      stage = `<div class="player__frame player__frame--${ak}"><video controls playsinline preload="metadata"${has(p.thumbnail) ? ` poster="${esc(p.thumbnail)}"` : ""}><source src="${esc(v.src)}"></video></div>`;
    } else {
      stage = `<div class="player__frame player__frame--${ak} player__empty">${cover(p)}<p>${esc(t("portfolio.notAdded"))}</p></div>`;
    }
    const tools = (p.tools || []).filter(has);
    const details = L(p.details);
    const html = `
      <div class="player">
        <div class="player__stage">${stage}</div>
        <div class="player__info">
          <span class="case__labels"><span class="tag tag--${p.type === "client" ? "client" : "concept"}">${esc(p.type === "client" ? t("portfolio.client") : t("portfolio.concept"))}</span></span>
          <h2 id="modalTitle">${esc(title)}</h2>
          <p>${esc(L(p.description))}</p>
          ${has(details) ? `<p>${esc(details)}</p>` : ""}
          <dl class="player__meta">
            <div><dt>${esc(t("portfolio.category"))}</dt><dd>${esc((p.categories || []).map(catLabel).join(" · "))}</dd></div>
            ${has(p.duration) ? `<div><dt>${esc(t("portfolio.duration"))}</dt><dd dir="ltr">${esc(p.duration)}</dd></div>` : ""}
            ${tools.length ? `<div><dt>${esc(t("portfolio.tools"))}</dt><dd class="player__tools">${tools.map((x) => `<span>${esc(x)}</span>`).join("")}</dd></div>` : ""}
          </dl>
        </div>
      </div>`;
    openModal(html, opener);
    measureProject(p);
    // Local video: use its real proportions
    const vid = $("#modalBody video");
    if (vid) vid.addEventListener("loadedmetadata", () => {
      const w = vid.videoWidth, h = vid.videoHeight;
      if (!w || !h) return;
      const f = vid.parentElement;
      f.className = "player__frame";
      f.style.aspectRatio = `${w} / ${h}`;
      f.style.width = h > w ? `min(100%, calc(78dvh * ${w} / ${h}))` : (h === w ? "min(100%, 78dvh)" : "100%");
    }, { once: true });
  }

  /* ==========================================================================
     CASE STUDIES
     ========================================================================== */
  const SECTIONS = ["overview", "challenge", "objectives", "strategy", "implementation", "results", "learnings"];
  function renderCases() {
    $("#caseGrid").innerHTML = (D.caseStudies || []).filter((c) => !c.draft).map((c, i) => `
      <article class="case glass reveal"${stagger(i)}>
        <span class="case__num" dir="ltr">${String(i + 1).padStart(2, "0")}</span>
        <div class="case__labels">
          <span class="label label--${esc(c.label)}">${esc(t("cases." + c.label))}</span>
          ${c.draft ? `<span class="badge badge--draft">${esc(t("cases.draft"))}</span>` : ""}
        </div>
        <h3>${esc(L(c.title))}</h3>
        <p class="case__sub">${esc(L(c.subtitle))}</p>
        <ul class="case__scope" aria-label="${esc(t("cases.scope"))}">${(L(c.scope) || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <button type="button" class="btn btn--ghost" data-case="${esc(c.id)}">${esc(t("cases.read"))}${ICONS.arrow}</button>
      </article>`).join("");
    observeReveals($("#caseGrid"));
  }
  function openCase(id, opener) {
    const c = (D.caseStudies || []).find((x) => x.id === id);
    if (!c) return;
    const block = (key) => {
      const s = c.sections && c.sections[key];
      const items = (s && L(s)) || [];
      let title = t("cases.s." + key);
      if (key === "results") title = t(c.label === "actual" ? "cases.s.results.actual" : "cases.s.results.other");
      const body = items.length
        ? (items.length > 1 ? `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>${esc(items[0])}</p>`)
        : `<p class="cs__todo">${esc(t("cases.todo"))}</p>`;
      const note = key === "results" ? `<p class="cs__note">${esc(t("cases.resultsNote"))}</p>` : "";
      return `<section class="cs__sec${key === "overview" || key === "results" ? " cs__sec--wide" : ""}"><h3>${esc(title)}</h3>${body}${note}</section>`;
    };
    const imgs = (c.images || []).filter(has);
    const html = `
      <article class="cs">
        <header class="cs__head">
          <div class="case__labels">
            <span class="label label--${esc(c.label)}">${esc(t("cases." + c.label))}</span>
            ${c.draft ? `<span class="badge badge--draft">${esc(t("cases.draft"))}</span>` : ""}
          </div>
          <h2 id="modalTitle">${esc(L(c.title))}</h2>
          <p>${esc(L(c.subtitle))}</p>
        </header>
        <div class="cs__grid">
          <section class="cs__sec cs__sec--wide"><h3>${esc(t("cases.scope"))}</h3><ul class="case__scope">${(L(c.scope) || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>
          ${SECTIONS.map(block).join("")}
          ${imgs.length ? `<section class="cs__sec cs__sec--wide"><h3>${esc(t("cases.images"))}</h3><div class="cs__imgs">${imgs.map((src) => `<img src="${esc(src)}" alt="${esc(L(c.title))}" loading="lazy" decoding="async">`).join("")}</div></section>` : ""}
        </div>
        ${has(c.pdf) ? `<div class="cs__foot"><a class="btn btn--primary" href="${esc(c.pdf)}" download>${ICONS.download}<span>${esc(t("cases.pdf"))}</span></a></div>` : ""}
      </article>`;
    openModal(html, opener);
  }
  function setupCases() {
    $("#caseGrid").addEventListener("click", (e) => { const b = e.target.closest("[data-case]"); if (b) openCase(b.dataset.case, b); });
  }

  /* ==========================================================================
     DASHBOARD
     ========================================================================== */
  const nf = (n, dec) => new Intl.NumberFormat("en-US", { maximumFractionDigits: dec, minimumFractionDigits: 0 }).format(n);
  function fmtMetric(m, v) {
    const cur = (D.dashboard && D.dashboard.currency) || "";
    if (m.format === "percent") return nf(v, 2) + "%";
    if (m.format === "currency") return `${cur} ${nf(v, 2)}`.trim();
    return nf(v, Number.isInteger(m.value) ? 0 : 2) + (m.suffix || "");
  }
  function renderDashboard() {
    const box = $("#dashboard");
    const dash = D.dashboard || {};
    const all = dash.metrics || [];
    const withData = all.filter((m) => has(m.value) && !isNaN(Number(m.value)));
    const shown = C.showUnavailableMetrics ? all : withData;
    let html = "";
    if (!withData.length) {
      // No real data yet: one calm note + the KPIs that will appear, instead of a wall of empty cards
      html += `<div class="dash__note reveal">${ICONS.info}<span>${esc(t("dash.empty"))}</span></div>`;
      html += `<p class="dash__tracked reveal">${esc(t("dash.tracked"))}</p><ul class="dash__kpis reveal">${all.map((m) => `<li>${esc(L(m.label))}</li>`).join("")}</ul>`;
    } else if (shown.length) {
      html += `<div class="metrics">${shown.map((m, i) => {
        const ok = has(m.value) && !isNaN(Number(m.value));
        return `<div class="metric glass reveal${ok ? "" : " metric--na"}"${stagger(i)}>
          <span class="metric__label">${esc(L(m.label))}</span>
          ${ok ? `<span class="metric__value" data-count="${Number(m.value)}" data-key="${esc(m.key)}">${esc(fmtMetric(m, reduceMotion ? Number(m.value) : 0))}</span>`
               : `<span class="metric__value">${esc(t("dash.na"))}</span>`}
        </div>`;
      }).join("")}</div>`;
    }
    const ch = dash.chart || {};
    const vals = (ch.values || []).map(Number).filter((n) => !isNaN(n));
    if (vals.length && (ch.labels || []).length === vals.length) {
      const max = Math.max(...vals) || 1;
      html += `<div class="chart glass reveal"><h3>${esc(L(ch.title))}</h3><div class="bars">${vals.map((v, i) => `
        <div class="bar"><span>${esc(ch.labels[i])}</span><div class="bar__track"><div class="bar__fill" data-w="${((v / max) * 100).toFixed(1)}"></div></div><span class="bar__val">${esc(nf(v, 2))}</span></div>`).join("")}</div></div>`;
    }
    if (has(L(dash.source)) && withData.length) html += `<p class="dash__source">${esc(t("dash.source"))}: ${esc(L(dash.source))}</p>`;
    box.innerHTML = html;
    observeReveals(box);

    // counters & bars when visible
    const run = () => {
      $$(".metric__value[data-count]", box).forEach((el) => {
        const m = all.find((x) => x.key === el.dataset.key); const target = Number(el.dataset.count);
        if (reduceMotion) { el.textContent = fmtMetric(m, target); return; }
        const t0 = performance.now(), dur = 1600;
        const step = (now) => {
          const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          el.textContent = fmtMetric(m, target * e);
          if (k < 1) requestAnimationFrame(step); else el.textContent = fmtMetric(m, target);
        };
        requestAnimationFrame(step);
      });
      $$(".bar__fill", box).forEach((b) => { b.style.width = b.dataset.w + "%"; });
    };
    if ("IntersectionObserver" in window) {
      const dashObs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(); dashObs.disconnect(); } }, { threshold: 0.2 });
      dashObs.observe(box);
    } else run();
  }

  /* ==========================================================================
     TOOLS & SKILLS
     ========================================================================== */
  function mono(name) {
    const words = String(name).replace(/[^\w\s]/g, "").split(/\s+/).filter(Boolean);
    return (words.length > 1 ? words[0][0] + words[1][0] : words[0].slice(0, 2)).toUpperCase();
  }
  function renderTools() {
    const tools = (D.tools || []).filter(has);
    const row = (dup) => tools.map((n) => `<span class="tool"${dup ? ' data-dup aria-hidden="true"' : ""}><span class="tool__mono" aria-hidden="true">${esc(mono(n))}</span>${esc(n)}</span>`).join("");
    $("#toolMarquee").innerHTML = `<div class="marquee__track" role="list">${row(false)}${row(true)}</div>`;
    $$("#toolMarquee .tool:not([data-dup])").forEach((el) => el.setAttribute("role", "listitem"));
    $("#skillGrid").innerHTML = (D.skillGroups || []).map((g, i) => `
      <div class="skill glass reveal"${stagger(i)}>
        <h4>${esc(L(g.title))}</h4>
        <ul>${(L(g.items) || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>`).join("");
    observeReveals($("#tools"));
  }

  /* ==========================================================================
     CERTIFICATIONS
     ========================================================================== */
  let certFilter = "all";
  function renderCerts() {
    const issuers = D.certIssuers || {};
    const certs = D.certifications || [];
    const used = [...new Set(certs.map((c) => c.issuer))];
    $("#certFilters").innerHTML = [`<button type="button" class="chip" data-cert="all" aria-pressed="${certFilter === "all"}">${esc(t("certs.all"))}</button>`]
      .concat(used.map((k) => `<button type="button" class="chip" data-cert="${esc(k)}" aria-pressed="${certFilter === k}">${esc(L((issuers[k] || {}).name) || k)}</button>`)).join("");
    const list = certs.filter((c) => certFilter === "all" || c.issuer === certFilter);
    $("#certGrid").innerHTML = list.map((c, i) => {
      const iss = issuers[c.issuer] || { short: "", name: c.issuer };
      const actions = [];
      if (has(c.file)) {
        actions.push(isImage(c.file)
          ? `<button type="button" class="btn btn--primary" data-certfile="${esc(c.file)}" data-certname="${esc(L(c.name))}">${esc(t("certs.view"))}</button>`
          : `<a class="btn btn--primary" href="${esc(c.file)}" target="_blank" rel="noopener">${esc(t("certs.view"))}${ICONS.external}</a>`);
      }
      if (has(c.credentialUrl)) actions.push(`<a class="btn btn--ghost" href="${esc(c.credentialUrl)}" target="_blank" rel="noopener">${esc(t("certs.credential"))}${ICONS.external}</a>`);
      return `
      <article class="cert glass reveal"${stagger(i)}>
        <div class="cert__top">
          <span class="cert__logo">${has(c.logo) ? `<img src="${esc(c.logo)}" alt="${esc(L(iss.name))}" loading="lazy">` : esc(iss.short || mono(L(iss.name)))}</span>
          <span class="cert__issuer">${esc(L(iss.name))}</span>
        </div>
        <h3>${esc(L(c.name))}</h3>
        <div><span class="badge badge--${esc(c.status)}">${esc(t("status." + c.status))}</span></div>
        <p class="cert__date">${esc(t("certs.issued"))}: ${has(c.issueDate) ? `<span dir="ltr">${esc(c.issueDate)}</span>` : esc(t("certs.dateTbc"))}</p>
        <div class="cert__actions">${actions.length ? actions.join("") : `<span class="cert__file">${esc(t("certs.fileSoon"))}</span>`}</div>
      </article>`;
    }).join("");
    observeReveals($("#certGrid"));
  }
  function setupCerts() {
    $("#certFilters").addEventListener("click", (e) => {
      const b = e.target.closest("[data-cert]"); if (!b) return;
      certFilter = b.dataset.cert; renderCerts();
    });
    $("#certGrid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-certfile]"); if (!b) return;
      openModal(`<div class="cert-view"><h2 id="modalTitle" class="h3">${esc(b.dataset.certname)}</h2><img src="${esc(b.dataset.certfile)}" alt="${esc(b.dataset.certname)}"></div>`, b);
    });
  }

  /* ==========================================================================
     CONTACT
     ========================================================================== */
  const ct = D.contact || {};
  const waLink = (text) => has(ct.whatsapp) ? `https://wa.me/${String(ct.whatsapp).replace(/\D/g, "")}?text=${encodeURIComponent(text || L(ct.whatsappMessage) || "")}` : "";
  function renderContact() {
    const wa = waLink();
    const q = [];
    q.push(wa
      ? `<a class="qc" href="${esc(wa)}" target="_blank" rel="noopener"><span class="qc__ic" aria-hidden="true">${ICONS.chat}</span><span><span class="qc__t">${esc(t("contact.whatsapp"))}</span><span class="qc__s">+${esc(String(ct.whatsapp).replace(/\D/g, ""))}</span></span></a>`
      : `<div class="qc qc--off"><span class="qc__ic" aria-hidden="true">${ICONS.chat}</span><span><span class="qc__t">${esc(t("contact.whatsapp"))}</span><span class="qc__s">${esc(t("contact.notSet"))}</span></span></div>`);
    q.push(has(ct.email)
      ? `<a class="qc" href="mailto:${esc(ct.email)}"><span class="qc__ic" aria-hidden="true">${ICONS.mail}</span><span><span class="qc__t">${esc(t("contact.email"))}</span><span class="qc__s">${esc(ct.email)}</span></span></a>`
      : `<div class="qc qc--off"><span class="qc__ic" aria-hidden="true">${ICONS.mail}</span><span><span class="qc__t">${esc(t("contact.email"))}</span><span class="qc__s">${esc(t("contact.notSet"))}</span></span></div>`);
    $("#contactQuick").innerHTML = q.join("");

    const socials = [["linkedin", "LinkedIn"], ["behance", "Behance"], ["facebook", "Facebook"], ["instagram", "Instagram"]];
    $("#socialList").innerHTML = socials.filter(([k]) => has(ct[k]))
      .map(([k, n]) => `<li><a href="${esc(ct[k])}" target="_blank" rel="noopener me">${n}</a></li>`).join("");

    const fl = $("#waFloat");
    fl.setAttribute("aria-label", t("contact.whatsapp"));
    if (wa) { fl.href = wa; fl.target = "_blank"; fl.rel = "noopener"; }
    else { fl.href = "#contact"; fl.removeAttribute("target"); }

    // form selects (keep current choice across languages)
    const sv = $("#fService"), bd = $("#fBudget");
    const si = sv.selectedIndex, bi = bd.selectedIndex;
    sv.innerHTML = `<option value="" disabled>${esc(t("form.choose"))}</option>` +
      (D.services || []).map((s) => `<option value="${esc(L(s.title))}">${esc(L(s.title))}</option>`).join("") +
      `<option value="${esc(t("form.other"))}">${esc(t("form.other"))}</option>`;
    bd.innerHTML = `<option value="">${esc(t("form.choose"))}</option>` +
      (D.budgetOptions || []).map((b) => `<option value="${esc(L(b))}">${esc(L(b))}</option>`).join("");
    sv.selectedIndex = si > 0 ? si : 0;
    bd.selectedIndex = bi > 0 ? bi : 0;
  }

  function setupForm() {
    const form = $("#contactForm"), status = $("#formStatus"), btn = $("#formSubmit");
    const fields = [["fName", "req"], ["fEmail", "email"], ["fService", "req"], ["fMessage", "req"]];
    const check = (id, rule) => {
      const el = $("#" + id), v = el.value.trim();
      let msg = "";
      if (!v) msg = t("form.req");
      else if (rule === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = t("form.badEmail");
      const err = $("#" + id + "-err");
      err.textContent = msg;
      el.closest(".field").classList.toggle("has-err", !!msg);
      el.setAttribute("aria-invalid", msg ? "true" : "false");
      if (msg) el.setAttribute("aria-describedby", id + "-err"); else el.removeAttribute("aria-describedby");
      return !msg;
    };
    fields.forEach(([id, rule]) => {
      const el = $("#" + id);
      el.addEventListener("blur", () => { if (el.value.trim() || el.getAttribute("aria-invalid") === "true") check(id, rule); });
      el.addEventListener("input", () => { if (el.getAttribute("aria-invalid") === "true") check(id, rule); });
    });

    const compose = () => {
      const g = (n) => (form.elements[n] && form.elements[n].value.trim()) || "";
      return [
        `${t("form.name")}: ${g("name")}`,
        `${t("form.email")}: ${g("email")}`,
        g("company") ? `${t("form.company")}: ${g("company")}` : null,
        `${t("form.service")}: ${g("service")}`,
        g("budget") ? `${t("form.budget")}: ${g("budget")}` : null,
        "",
        g("message")
      ].filter((x) => x !== null).join("\n");
    };
    const alternatives = (text) => {
      const out = [];
      const wa = waLink(text);
      if (wa) out.push(`<a class="btn btn--primary" href="${esc(wa)}" target="_blank" rel="noopener">${esc(t("contact.whatsapp"))}</a>`);
      if (has(ct.email)) out.push(`<a class="btn btn--ghost" href="mailto:${esc(ct.email)}?subject=${encodeURIComponent("Project enquiry — " + ((form.elements.name.value || "").trim()))}&body=${encodeURIComponent(text)}">${esc(t("contact.email"))}</a>`);
      out.push(`<button type="button" class="btn btn--ghost" data-copy>${ICONS.copy}<span>${esc(t("form.copy"))}</span></button>`);
      return `<div class="form__alts">${out.join("")}</div>`;
    };
    let lastText = "";
    status.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-copy]"); if (!b) return;
      try { await navigator.clipboard.writeText(lastText); $("span", b).textContent = t("form.copied"); }
      catch (err) { toast(lastText.slice(0, 120)); }
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const ok = fields.map(([id, rule]) => check(id, rule)).every(Boolean);
      if (!ok) { const bad = $(".field.has-err input, .field.has-err select, .field.has-err textarea", form); bad && bad.focus(); return; }
      if (form.elements._gotcha && form.elements._gotcha.value) return; // bot
      lastText = compose();

      if (!has(C.formspreeEndpoint)) {
        status.className = "form__status is-info";
        status.innerHTML = `<p><strong>${esc(t("form.notConfigured"))}</strong> ${esc(t("form.notConfiguredAlt"))}</p>${alternatives(lastText)}`;
        return;
      }
      const label = $("span", btn);
      btn.disabled = true; label.textContent = t("form.sending");
      try {
        const res = await fetch(C.formspreeEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error("HTTP " + res.status);
        status.className = "form__status is-ok";
        status.innerHTML = `<p>${esc(t("form.success"))}</p>`;
        form.reset(); renderContact();
      } catch (err) {
        status.className = "form__status is-err";
        status.innerHTML = `<p>${esc(t("form.error"))}</p>${alternatives(lastText)}`;
      } finally {
        btn.disabled = false; label.textContent = t("form.submit");
      }
    });
  }

  /* ==========================================================================
     MODAL
     ========================================================================== */
  const modal = $("#modal"), modalBody = $("#modalBody");
  let lastFocus = null;
  const FOCUSABLE = 'a[href], button:not([disabled]), iframe, video[controls], input, select, textarea, [tabindex]:not([tabindex="-1"])';
  function openModal(html, opener) {
    lastFocus = opener || document.activeElement;
    modalBody.innerHTML = html;
    modal.hidden = false;
    document.documentElement.style.overflow = "hidden";
    const close = $(".modal__close", modal);
    close.setAttribute("aria-label", t("modal.close"));
    requestAnimationFrame(() => close.focus());
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    if (activePlayer) {
      try { activePlayer.destroy(); } catch (_) { /* Already removed. */ }
      activePlayer = null;
    }
    modalBody.innerHTML = ""; // stops any playing video
    document.documentElement.style.overflow = $("#nav").classList.contains("is-open") ? "hidden" : "";
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  function setupModal() {
    modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeModal(); return; }
      if (e.key === "Tab") {
        const f = $$(FOCUSABLE, modal).filter((el) => el.offsetParent !== null || el === document.activeElement);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ==========================================================================
     LANGUAGE
     ========================================================================== */
  function renderAll() {
    applyStatic();
    renderRotator();
    renderEdu();
    renderServices();
    renderFilters();
    labelDesigns();
    renderProjects(false);
    renderCases();
    renderDashboard();
    renderTools();
    renderCerts();
    renderContact();
    // keep any open form message in the new language simple: clear it
    const st = $("#formStatus"); if (st) { st.className = "form__status"; st.innerHTML = ""; }
    $$(".field__err").forEach((el) => { if (el.textContent) { const id = el.id.replace("-err", ""); el.textContent = $("#" + id).value.trim() ? t("form.badEmail") : t("form.req"); } });
  }
  function setLang(next) {
    lang = next;
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* storage unavailable */ }
    closeModal();
    renderAll();
    observeReveals();
  }

  /* ==========================================================================
     INIT
     ========================================================================== */
  renderAll();
  setupNav();
  setupHeroMedia();
  setupCV();
  setupCardGlow();
  setupPortfolio();
  setupCases();
  setupCerts();
  setupForm();
  setupModal();
  setupParticles();
  setupParallax();
  observeReveals();
})();
