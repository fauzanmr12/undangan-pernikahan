(function () {
  "use strict";

  const cfg = window.WEDDING_CONFIG;
  if (!cfg) return;

  // =========================================================
  // HELPERS
  // =========================================================
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  // =========================================================
  // 1. HYDRATE CONTENT FROM CONFIG
  // =========================================================
  function hydrateContent() {
    // Guest name from URL (?to=Bapak+Budi)
    const params = new URLSearchParams(window.location.search);
    const guestParam = params.get("to");
    if (guestParam && guestParam.trim()) {
      $("#guest-name").textContent = guestParam.trim();
      $("#rsvp-name").value = guestParam.trim();
    }

    // Cover & Hero
    document.title = `The Wedding of ${cfg.couple.shortTitle}`;
    $("#cover-img").src = cfg.media.coverImage;
    $("#cover-monogram").textContent = cfg.couple.monogram;
    $("#cover-names").innerHTML = `${escapeHtml(cfg.couple.bride.nickName)} <span class="amp">&amp;</span> ${escapeHtml(cfg.couple.groom.nickName)}`;
    $("#cover-date").textContent = `${cfg.couple.displayDate} \u2022 ${cfg.couple.city}`;

    $("#hero-names").innerHTML = `${escapeHtml(cfg.couple.bride.nickName)} <br /><span class="amp-italic">&amp;</span> ${escapeHtml(cfg.couple.groom.nickName)}`;
    $("#hero-date-city").textContent = `${cfg.couple.displayDate} \u2014 ${cfg.couple.city}`;
    $("#hero-img").src = cfg.media.heroImage;
    $("#hero-hashtag").textContent = cfg.couple.hashtag;

    // Quote
    $("#quote-arabic").textContent = cfg.quote.arabicOrHeader;
    $("#quote-text").textContent = `\u201C${cfg.quote.text}\u201D`;
    $("#quote-source").textContent = cfg.quote.source;

    // Couple
    $("#bride-img").src = cfg.media.brideImage;
    $("#bride-nick").textContent = cfg.couple.bride.nickName;
    $("#bride-full").textContent = cfg.couple.bride.fullName;
    $("#bride-order").textContent = cfg.couple.bride.childOrder;
    $("#bride-parents").textContent = cfg.couple.bride.parents;
    $("#bride-ig").href = cfg.couple.bride.instagramUrl;
    $("#bride-ig-text").textContent = cfg.couple.bride.instagram;

    $("#groom-img").src = cfg.media.groomImage;
    $("#groom-nick").textContent = cfg.couple.groom.nickName;
    $("#groom-full").textContent = cfg.couple.groom.fullName;
    $("#groom-order").textContent = cfg.couple.groom.childOrder;
    $("#groom-parents").textContent = cfg.couple.groom.parents;
    $("#groom-ig").href = cfg.couple.groom.instagramUrl;
    $("#groom-ig-text").textContent = cfg.couple.groom.instagram;

    // Love Story Timeline
    const storySection = $("#sec-story");
    const timelineEl = $("#story-timeline");
    const loveStory = Array.isArray(cfg.loveStory) ? cfg.loveStory : [];
    if (loveStory.length === 0) {
      if (storySection) storySection.hidden = true;
      const storyNavLink = $('#dock-nav-popover a[href="#sec-story"]');
      if (storyNavLink) storyNavLink.hidden = true;
    } else if (timelineEl) {
      if (storySection) storySection.hidden = false;
      timelineEl.innerHTML = loveStory
        .map(
          (item) => `
        <article class="timeline-item reveal">
          <div class="timeline-dot" aria-hidden="true"></div>
          <div class="timeline-card">
            <span class="timeline-year">${escapeHtml(item.year)}</span>
            <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
            <p class="timeline-desc">${escapeHtml(item.description)}</p>
          </div>
        </article>
      `
        )
        .join("");
    }

    // Events
    const eventsEl = $("#events-grid");
    const events = Array.isArray(cfg.events) ? cfg.events : [];
    eventsEl.innerHTML = events
      .map(
        (ev, idx) => `
        <article class="event-card reveal ${idx > 0 ? "reveal-delay-1" : ""}">
          <div>
            <span class="event-badge">${escapeHtml(ev.subtitle)}</span>
            <h3 class="event-title">${escapeHtml(ev.title)}</h3>
            <div class="event-meta">
              <div class="event-meta-row">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <div><strong>${escapeHtml(ev.date)}</strong><br />Pukul ${escapeHtml(ev.time)}</div>
              </div>
              <div class="event-meta-row">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div>${ev.venue ? `<strong>${escapeHtml(ev.venue)}</strong><br />` : ""}${escapeHtml(ev.address || "")}</div>
              </div>
              ${
                ev.dressCode
                  ? `<div class="event-meta-row">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                  <path d="M12 2l3 6 6 1-4.5 4.2 1.1 6.3L12 16.5 6.4 19.5l1.1-6.3L3 9l6-1 3-6z" />
                </svg>
                <div>Dress Code: <strong>${escapeHtml(ev.dressCode)}</strong></div>
              </div>`
                  : ""
              }
            </div>
          </div>
          <div class="event-actions">
            <a class="btn-outline" href="${escapeHtml(ev.mapUrl)}" target="_blank" rel="noopener">
              Buka Google Maps
            </a>
            <button class="btn-ghost js-add-calendar" type="button" data-event-index="${idx}">
              Simpan Kalender
            </button>
          </div>
        </article>
      `
      )
      .join("");

    // Gallery Carousel
    const gallerySection = $("#sec-gallery");
    const trackEl = $("#gallery-track");
    const dotsEl = $("#gallery-dots");
    const thumbsEl = $("#gallery-thumbs");
    const gallery = Array.isArray(cfg.media?.gallery) ? cfg.media.gallery : [];

    if (gallery.length === 0) {
      if (gallerySection) gallerySection.hidden = true;
      const galleryNavLink = $('#dock-nav-popover a[href="#sec-gallery"]');
      if (galleryNavLink) galleryNavLink.hidden = true;
    } else if (trackEl) {
      if (gallerySection) gallerySection.hidden = false;
      const totalStr = String(gallery.length).padStart(2, "0");
      if ($("#gallery-counter")) $("#gallery-counter").textContent = `01 / ${totalStr}`;

      trackEl.innerHTML = gallery
        .map(
          (item, idx) => `
          <figure class="carousel-slide ${idx === 0 ? "is-active" : ""}" tabindex="0" role="button" data-gallery-idx="${idx}" aria-label="Lihat foto: ${escapeHtml(item.caption)}">
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" loading="${idx === 0 ? "eager" : "lazy"}" />
            <figcaption class="carousel-caption">
              <span class="carousel-caption-text">${escapeHtml(item.caption)}</span>
              <span class="carousel-zoom-hint" aria-hidden="true">Perbesar</span>
            </figcaption>
          </figure>
        `
        )
        .join("");

      if (dotsEl) {
        dotsEl.innerHTML = gallery
          .map(
            (item, idx) => `
            <button class="carousel-dot ${idx === 0 ? "is-active" : ""}" type="button" role="tab" aria-selected="${idx === 0 ? "true" : "false"}" aria-label="Foto ${idx + 1}: ${escapeHtml(item.caption)}" data-slide-idx="${idx}"></button>
          `
          )
          .join("");
      }

      if (thumbsEl) {
        thumbsEl.innerHTML = gallery
          .map(
            (item, idx) => `
            <button class="carousel-thumb ${idx === 0 ? "is-active" : ""}" type="button" aria-label="Pilih foto ${idx + 1}" data-slide-idx="${idx}">
              <img src="${escapeHtml(item.src)}" alt="" loading="lazy" />
            </button>
          `
          )
          .join("");
      }
    }

    // Gift cards
    const giftCardsEl = $("#gift-cards");
    const gifts = Array.isArray(cfg.gifts) ? cfg.gifts : [];
    giftCardsEl.innerHTML = gifts
      .map(
        (g) => `
        <div class="gift-card">
          <div class="gift-bank">${escapeHtml(g.bank)}</div>
          <div class="gift-number">${escapeHtml(g.accountNumber)}</div>
          <div class="gift-holder">a.n. ${escapeHtml(g.accountHolder)}</div>
          <button class="btn-outline js-copy-account" type="button" data-copy="${escapeHtml(g.accountNumber.replace(/\s+/g, ""))}">
            Salin Nomor Rekening
          </button>
        </div>
      `
      )
      .join("");

    // Footer
    $("#footer-monogram").textContent = cfg.couple.monogram;
    $("#footer-names").textContent = cfg.couple.shortTitle;
    $("#footer-date").textContent = cfg.couple.displayDate;
  }

  // =========================================================
  // 2. COUNTDOWN TIMER
  // =========================================================
  function startCountdown() {
    const targetMs = new Date(cfg.couple.weddingDateISO).getTime();
    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    function tick() {
      const diff = targetMs - Date.now();
      if (diff <= 0 || Number.isNaN(diff)) {
        $("#cd-days").textContent = "00";
        $("#cd-hours").textContent = "00";
        $("#cd-mins").textContent = "00";
        $("#cd-secs").textContent = "00";
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      updateCountDigit($("#cd-days"), pad(days));
      updateCountDigit($("#cd-hours"), pad(hours));
      updateCountDigit($("#cd-mins"), pad(mins));
      updateCountDigit($("#cd-secs"), pad(secs));
    }

    function updateCountDigit(el, value) {
      if (!el || el.textContent === value) return;
      el.textContent = value;
      el.classList.remove("is-tick");
      void el.offsetWidth;
      el.classList.add("is-tick");
      setTimeout(() => el.classList.remove("is-tick"), 280);
    }

    tick();
    setInterval(tick, 1000);
  }

  // =========================================================
  // 3. SMOOTH AUTO-SCROLL ENGINE
  // =========================================================
  const AutoScroll = (() => {
    const speedKeys = ["slow", "normal", "fast"];
    const speedLabels = { slow: "0.5x", normal: "1x", fast: "1.5x" };
    let currentSpeedKey = cfg.autoScroll.defaultSpeed || "normal";
    let isPlaying = false;
    let rafId = null;
    let lastTimestamp = 0;
    let virtualY = 0;
    let resumeTimer = null;

    const ringCircumference = 2 * Math.PI * 16; // 100.53

    const playIconSvg = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <polygon points="6,4 20,12 6,20" />
      </svg>`;
    const pauseIconSvg = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="6" y="4" width="4" height="16" rx="1" />
        <rect x="14" y="4" width="4" height="16" rx="1" />
      </svg>`;

    function updateUI() {
      const dockBtn = $("#dock-scroll-btn");
      const iconWrap = $("#dock-play-icon");
      const titleEl = $("#dock-status-title");
      const heroLabel = $("#hero-scroll-label");
      const heroDot = $("#hero-scroll-toggle .pulse-dot");

      if (dockBtn) dockBtn.setAttribute("aria-pressed", String(isPlaying));
      if (iconWrap) iconWrap.innerHTML = isPlaying ? pauseIconSvg : playIconSvg;
      if (titleEl) titleEl.textContent = isPlaying ? "Auto-Scroll" : "Dijeda";
      if (heroLabel) heroLabel.textContent = isPlaying ? "Auto-Scroll Aktif" : "Putar Auto-Scroll";
      if (heroDot) heroDot.classList.toggle("is-active", isPlaying);

      const speedLabel = $("#dock-speed-label");
      if (speedLabel) speedLabel.textContent = speedLabels[currentSpeedKey];
    }

    function updateProgressRing() {
      const circle = $("#scroll-progress-circle");
      if (!circle) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      circle.style.strokeDashoffset = String(ringCircumference * (1 - progress));
    }

    function step(now) {
      if (!isPlaying) return;

      if (!lastTimestamp) lastTimestamp = now;
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (virtualY >= maxScroll - 1) {
        pause(false);
        showToast("Anda telah mencapai akhir undangan");
        return;
      }

      const pxPerSec = cfg.autoScroll.speeds[currentSpeedKey] || 44;
      virtualY = Math.min(maxScroll, virtualY + pxPerSec * dt);
      window.scrollTo({ top: virtualY, behavior: "instant" });
      updateProgressRing();

      rafId = requestAnimationFrame(step);
    }

    function play(silent = false) {
      clearTimeout(resumeTimer);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 2) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
      virtualY = window.scrollY;
      isPlaying = true;
      lastTimestamp = 0;
      updateUI();
      if (!silent) showToast("Auto-scroll dilanjutkan");
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(step);
    }

    function pause(notify = false, reasonMsg = "") {
      if (!isPlaying) return;
      isPlaying = false;
      cancelAnimationFrame(rafId);
      rafId = null;
      lastTimestamp = 0;
      updateUI();
      if (notify && reasonMsg) showToast(reasonMsg);
    }

    function toggle() {
      if (isPlaying) {
        pause(true, "Auto-scroll dijeda");
      } else {
        play(false);
      }
    }

    function cycleSpeed() {
      const idx = speedKeys.indexOf(currentSpeedKey);
      currentSpeedKey = speedKeys[(idx + 1) % speedKeys.length];
      updateUI();
      showToast(`Kecepatan Auto-Scroll: ${speedLabels[currentSpeedKey]}`);
    }

    function handleUserInterruption(msg) {
      if (!isPlaying) return;
      pause(Boolean(msg), msg);
      if (cfg.autoScroll.autoResumeDelayMs > 0) {
        clearTimeout(resumeTimer);
        resumeTimer = setTimeout(() => play(true), cfg.autoScroll.autoResumeDelayMs);
      }
    }

    function initListeners() {
      window.addEventListener("scroll", updateProgressRing, { passive: true });

      // Pause cleanly if guest interacts manually
      window.addEventListener("wheel", () => handleUserInterruption("Auto-scroll dijeda saat Anda menggulir"), {
        passive: true
      });
      window.addEventListener(
        "touchstart",
        (e) => {
          if (!e.target.closest("#control-dock")) {
            handleUserInterruption("Auto-scroll dijeda");
          }
        },
        { passive: true }
      );
      window.addEventListener("keydown", (e) => {
        const navKeys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Space", "Home", "End"];
        if (navKeys.includes(e.code) && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
          handleUserInterruption("Auto-scroll dijeda");
        }
      });

      // Pause when typing in RSVP form
      document.addEventListener("focusin", (e) => {
        if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) {
          handleUserInterruption("Auto-scroll dijeda saat mengisi RSVP");
        }
      });

      updateUI();
      updateProgressRing();
    }

    return { initListeners, play, pause, toggle, cycleSpeed };
  })();

  // =========================================================
  // 4. BACKGROUND MUSIC (CUSTOM MP3 + WEB AUDIO FALLBACK)
  // =========================================================
  const AmbientMusic = (() => {
    let ctx = null;
    let masterGain = null;
    let loopTimer = null;
    let audioEl = null;
    let usingCustomAudio = false;
    let isPlaying = false;
    let stepIndex = 0;

    // Gentle romantic progression (Fmaj7 - Cmaj7 - Dm7 - Bbmaj7) in Hz
    const chords = [
      [174.61, 220.0, 261.63, 329.63, 440.0],
      [130.81, 196.0, 246.94, 329.63, 392.0],
      [146.83, 220.0, 261.63, 349.23, 440.0],
      [116.54, 174.61, 220.0, 293.66, 349.23]
    ];

    function updateAudioUI() {
      const btn = $("#dock-audio-btn");
      const iconOn = $("#audio-icon-on");
      const iconOff = $("#audio-icon-off");
      const eq = $("#audio-eq");
      if (btn) btn.setAttribute("aria-pressed", String(isPlaying));
      if (eq) eq.hidden = !isPlaying;
      if (iconOn) iconOn.hidden = true;
      if (iconOff) iconOff.hidden = isPlaying;
    }

    function playNote(freq, startDelay, duration) {
      if (!ctx || !masterGain) return;
      const now = ctx.currentTime + startDelay;
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1100, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.14, now + 0.14);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(masterGain);

      osc.start(now);
      osc.stop(now + duration + 0.05);
    }

    function playChordCycle() {
      if (!isPlaying || usingCustomAudio) return;
      const chord = chords[stepIndex % chords.length];
      chord.forEach((freq, i) => {
        playNote(freq, i * 0.28, 3.4);
      });
      stepIndex += 1;
      loopTimer = setTimeout(playChordCycle, 3400);
    }

    function startWebAudio() {
      try {
        usingCustomAudio = false;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!ctx) {
          ctx = new AudioCtx();
          masterGain = ctx.createGain();
          masterGain.gain.value = 0.28;
          masterGain.connect(ctx.destination);
        }
        if (ctx.state === "suspended") {
          ctx.resume();
        }
        clearTimeout(loopTimer);
        playChordCycle();
      } catch (_err) {
        // Ignore if browser blocks audio context
      }
    }

    function startCustomAudio(url) {
      if (!audioEl) {
        audioEl = new Audio(url);
        audioEl.loop = true;
        audioEl.volume = typeof cfg.media.musicVolume === "number" ? cfg.media.musicVolume : 0.45;
        audioEl.addEventListener("error", () => {
          if (isPlaying && usingCustomAudio) {
            startWebAudio();
          }
        });
      }

      usingCustomAudio = true;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            if (!isPlaying) audioEl.pause();
          })
          .catch(() => {
            if (isPlaying) startWebAudio();
          });
      }
    }

    function start() {
      if (isPlaying) return;
      isPlaying = true;
      updateAudioUI();

      const customUrl = (cfg.media.musicUrl || "").trim();
      if (customUrl) {
        startCustomAudio(customUrl);
      } else {
        startWebAudio();
      }
    }

    function stop() {
      isPlaying = false;
      clearTimeout(loopTimer);
      if (audioEl) {
        audioEl.pause();
      }
      updateAudioUI();
    }

    function toggle() {
      if (isPlaying) {
        stop();
        showToast("Musik latar dimatikan");
      } else {
        start();
        showToast("Musik latar diputar");
      }
    }

    return { start, stop, toggle };
  })();

  // =========================================================
  // 5. SMOOTH ANCHOR SCROLL & ACTIVE SECTION TRACKING
  // =========================================================
  function smoothJumpTo(targetEl) {
    if (!targetEl) return;
    AutoScroll.pause(false);
    const startY = window.scrollY;
    const targetY = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - 20);
    const distance = targetY - startY;
    const duration = 700;
    let startTime = null;

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function animate(now) {
      if (!startTime) startTime = now;
      const elapsed = Math.min(1, (now - startTime) / duration);
      window.scrollTo({ top: startY + distance * easeInOutCubic(elapsed), behavior: "instant" });
      if (elapsed < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }

  function initSectionTracking() {
    const sections = $$("main section[data-nav-label]");
    const navLinks = $$("#dock-nav-popover a");
    const sectionLabelEl = $("#dock-section-name");

    function updateCurrentSection() {
      const triggerY = window.scrollY + window.innerHeight * 0.35;
      let active = sections[0];
      for (const sec of sections) {
        if (sec.offsetTop <= triggerY) {
          active = sec;
        }
      }
      if (active) {
        const label = active.getAttribute("data-nav-label");
        if (sectionLabelEl) sectionLabelEl.textContent = label;
        const id = `#${active.id}`;
        navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === id));
      }
    }

    window.addEventListener("scroll", updateCurrentSection, { passive: true });
    updateCurrentSection();
  }

  // =========================================================
  // 6. REVEAL ANIMATIONS
  // =========================================================
  function initRevealObserver() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  // =========================================================
  // 6B. AMBIENT GOLD PARTICLES, PARALLAX & INTERACTIVE TILT
  // =========================================================
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const AmbientParticles = (() => {
    const canvas = $("#ambient-canvas");
    if (!canvas || prefersReducedMotion) {
      return { init() {}, burst() {} };
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return { init() {}, burst() {} };

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let lastTime = 0;
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;

    const ambient = [];
    const bursts = [];

    const colors = [
      "rgba(228, 201, 153,", // champagne gold
      "rgba(176, 141, 87,",  // brushed gold
      "rgba(250, 240, 224,"  // warm ivory pearl
    ];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeAmbient(randomY = false) {
      const isPetal = Math.random() < 0.28;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + Math.random() * 40,
        r: isPetal ? 3 + Math.random() * 3.5 : 1.1 + Math.random() * 2.1,
        vy: -(10 + Math.random() * 18),
        vx: (Math.random() - 0.5) * 10,
        swayAmp: 6 + Math.random() * 14,
        swayFreq: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.8,
        alpha: 0.18 + Math.random() * 0.36,
        color: colors[Math.floor(Math.random() * colors.length)],
        isPetal
      };
    }

    function burst(x, y, count = 28) {
      for (let i = 0; i < count; i += 1) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.5;
        const speed = 75 + Math.random() * 190;
        bursts.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 35,
          r: 2 + Math.random() * 3.5,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 6,
          life: 0,
          maxLife: 0.85 + Math.random() * 0.65,
          color: colors[Math.floor(Math.random() * colors.length)],
          isPetal: Math.random() < 0.5
        });
      }
    }

    function drawParticle(p, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = `${p.color}1)`;
      if (p.isPetal) {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.3, p.r * 0.65, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function tick(now) {
      if (document.hidden) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
        return;
      }
      if (!lastTime) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      scrollBoost *= Math.pow(0.08, dt);

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < ambient.length; i += 1) {
        const p = ambient[i];
        p.phase += p.swayFreq * dt;
        p.rot += p.rotSpeed * dt;
        p.x += (p.vx + Math.sin(p.phase) * p.swayAmp) * dt;
        p.y += (p.vy - scrollBoost * 0.45) * dt;

        if (p.y < -20 || p.x < -30 || p.x > width + 30) {
          ambient[i] = makeAmbient(false);
        }
        drawParticle(p, p.alpha);
      }

      for (let i = bursts.length - 1; i >= 0; i -= 1) {
        const b = bursts[i];
        b.life += dt;
        if (b.life >= b.maxLife) {
          bursts.splice(i, 1);
          continue;
        }
        b.vy += 210 * dt;
        b.vx *= Math.pow(0.45, dt);
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.rot += b.rotSpeed * dt;
        const fade = 1 - b.life / b.maxLife;
        drawParticle(b, fade * 0.85);
      }

      rafId = requestAnimationFrame(tick);
    }

    function init() {
      resize();
      const targetCount = width < 640 ? 22 : 36;
      for (let i = 0; i < targetCount; i += 1) {
        ambient.push(makeAmbient(true));
      }
      window.addEventListener("resize", resize, { passive: true });
      window.addEventListener(
        "scroll",
        () => {
          const dy = Math.abs(window.scrollY - lastScrollY);
          lastScrollY = window.scrollY;
          scrollBoost = Math.min(180, scrollBoost + dy * 1.4);
        },
        { passive: true }
      );
      rafId = requestAnimationFrame(tick);
    }

    return { init, burst };
  })();

  function initScrollEffects() {
    const root = document.documentElement;
    const heroImg = $("#hero-img");
    const timeline = $("#story-timeline");
    const timelineItems = $$(".timeline-item", timeline || document);

    function update() {
      const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      root.style.setProperty("--scroll-progress", progress.toFixed(4));

      if (heroImg && !prefersReducedMotion) {
        const rect = heroImg.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          const offset = (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) * 0.05;
          heroImg.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
        }
      }

      if (timeline) {
        const tRect = timeline.getBoundingClientRect();
        const anchor = window.innerHeight * 0.62;
        const tProgress = Math.min(1, Math.max(0, (anchor - tRect.top) / Math.max(1, tRect.height)));
        timeline.style.setProperty("--timeline-progress", tProgress.toFixed(4));

        timelineItems.forEach((item) => {
          const itemTop = item.getBoundingClientRect().top;
          item.classList.toggle("is-lit", itemTop <= anchor);
        });
      }
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  function initInteractiveCards() {
    if (prefersReducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const targets = $$(".arch-photo, .person-card, .event-card, .gift-card");
    targets.forEach((el) => {
      const maxTilt = el.classList.contains("arch-photo") ? 5 : 3.5;

      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);

        const rotY = (px - 0.5) * maxTilt * 2;
        const rotX = (0.5 - py) * maxTilt * 2;
        el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`;
      });

      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  // =========================================================
  // 7. CALENDAR (.ICS & MOBILE GOOGLE CALENDAR) EXPORT
  // =========================================================
  function resolveEventTimezone(ev) {
    if (ev.timezone === "Asia/Makassar" || /\bWITA\b/i.test(ev.time || "")) {
      return { tz: "Asia/Makassar", offsetHours: 8 };
    }
    if (ev.timezone === "Asia/Jayapura" || /\bWIT\b/i.test(ev.time || "")) {
      return { tz: "Asia/Jayapura", offsetHours: 9 };
    }
    return { tz: ev.timezone || "Asia/Jakarta", offsetHours: 7 };
  }

  function formatIcsUtcFromLocal(localStr, offsetHours) {
    const match = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})$/.exec(String(localStr || "").trim());
    if (!match) return "";
    const [, y, m, d, hh, mm, ss] = match.map(Number);
    const utcMs = Date.UTC(y, m - 1, d, hh, mm, ss) - offsetHours * 3600000;
    return new Date(utcMs).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function escapeIcsText(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/\r?\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  }

  function saveToCalendar(ev) {
    const { tz, offsetHours } = resolveEventTimezone(ev);
    const startUtc = formatIcsUtcFromLocal(ev.icsStart, offsetHours) || ev.icsStart;
    const endUtc = formatIcsUtcFromLocal(ev.icsEnd, offsetHours) || ev.icsEnd;
    const nowUtc = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

    const summary = `${ev.title} - ${cfg.couple.shortTitle}`;
    const location = [ev.venue, ev.address].filter(Boolean).join(", ");
    const description = [
      `Acara ${ev.title} ${cfg.couple.shortTitle}`,
      ev.mapUrl ? `Lokasi: ${ev.mapUrl}` : ""
    ]
      .filter(Boolean)
      .join("\n");

    const uid = `${ev.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${startUtc}@undangan`;
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Undangan Pernikahan//ID",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${nowUtc}`,
      `SUMMARY:${escapeIcsText(summary)}`,
      `DTSTART:${startUtc}`,
      `DTEND:${endUtc}`,
      `LOCATION:${escapeIcsText(location)}`,
      `DESCRIPTION:${escapeIcsText(description)}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const gcalParams = new URLSearchParams({
      action: "TEMPLATE",
      text: summary,
      dates: `${startUtc}/${endUtc}`,
      ctz: tz,
      details: description,
      location
    });
    const gcalUrl = `https://calendar.google.com/calendar/render?${gcalParams.toString()}`;

    const ua = navigator.userAgent || "";
    const isInApp = /FBAN|FBAV|Instagram|WhatsApp|Line|BytedanceWebview|TikTok|Snapchat/i.test(ua);
    const isIOS =
      /iPad|iPhone|iPod/.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isIOSSafari =
      isIOS && /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua) && !isInApp;
    const isMobile = isIOS || /Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua);

    if (isIOSSafari) {
      showToast("Membuka Kalender Apple...");
      window.location.href = `data:text/calendar;charset=utf-8,${encodeURIComponent(icsContent)}`;
      return;
    }

    if (isMobile || isInApp) {
      showToast("Membuka Google Calendar...");
      const win = window.open(gcalUrl, "_blank", "noopener");
      if (!win) {
        window.location.href = gcalUrl;
      }
      return;
    }

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${ev.title.toLowerCase().replace(/\s+/g, "-")}-${cfg.couple.bride.nickName.toLowerCase()}-${cfg.couple.groom.nickName.toLowerCase()}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    showToast(`Jadwal ${ev.title} berhasil diunduh`);
  }

  // =========================================================
  // 8. RSVP & WISHES (LOCAL STORAGE)
  // =========================================================
  const WISHES_STORAGE_KEY = "wedding_wishes_v1";

  function loadWishes() {
    try {
      const raw = localStorage.getItem(WISHES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_err) {
      // Ignore storage errors
    }
    return (Array.isArray(cfg.initialWishes) ? cfg.initialWishes : []).slice();
  }

  function saveWishes(list) {
    try {
      localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(list));
    } catch (_err) {
      // Ignore storage errors
    }
  }

  function renderWishes(list, highlightFirst = false) {
    const listEl = $("#wishes-list");
    const countEl = $("#wishes-count");
    countEl.textContent = `${list.length} Ucapan`;

    listEl.innerHTML = list
      .map((w, idx) => {
        const isAbsent = w.attendance === "Tidak Hadir";
        const newClass = highlightFirst && idx === 0 ? "is-new" : "";
        return `
          <article class="wish-item ${newClass}">
            <div class="wish-top">
              <span class="wish-author">${escapeHtml(w.name)}</span>
              <span class="wish-badge ${isAbsent ? "is-absent" : ""}">
                ${escapeHtml(w.attendance)}${!isAbsent && w.guests ? ` \u2022 ${escapeHtml(w.guests)} Orang` : ""}
              </span>
            </div>
            <p class="wish-msg">${escapeHtml(w.message)}</p>
            <span class="wish-time">${escapeHtml(w.time || "Baru saja")}</span>
          </article>
        `;
      })
      .join("");
  }

  // =========================================================
  // 9. GALLERY CAROUSEL & LIGHTBOX
  // =========================================================
  const GalleryCarousel = (() => {
    const AUTO_INTERVAL_MS = 2000;
    let currentIndex = 0;
    let total = 0;
    let autoplayEnabled = !prefersReducedMotion;
    let pausedExternal = false;
    let timerId = null;
    let justSwiped = false;

    function isPaused() {
      return !autoplayEnabled || pausedExternal || document.hidden || total <= 1;
    }

    function restartProgress() {
      const fill = $("#carousel-progress-fill");
      if (!fill) return;
      fill.style.setProperty("--carousel-duration", `${AUTO_INTERVAL_MS}ms`);
      fill.classList.remove("is-running", "is-paused");
      if (isPaused()) return;
      void fill.offsetWidth;
      fill.classList.add("is-running");
    }

    function scheduleNext() {
      clearTimeout(timerId);
      if (isPaused()) return;
      timerId = setTimeout(() => {
        goTo(currentIndex + 1);
      }, AUTO_INTERVAL_MS);
    }

    function updateAutoplayButton() {
      const btn = $("#gallery-autoplay-btn");
      const label = $("#gallery-autoplay-label");
      if (!btn) return;
      btn.classList.toggle("is-active", autoplayEnabled);
      btn.setAttribute("aria-pressed", String(autoplayEnabled));
      const dot = btn.querySelector(".pulse-dot");
      if (dot) dot.classList.toggle("is-active", autoplayEnabled);
      if (label) label.textContent = autoplayEnabled ? "Auto-Slide" : "Dijeda";
    }

    function syncActiveUI() {
      const track = $("#gallery-track");
      if (track) {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
      }

      $$("#gallery-track .carousel-slide").forEach((slide, idx) => {
        slide.classList.toggle("is-active", idx === currentIndex);
      });

      $$("#gallery-dots .carousel-dot").forEach((dot, idx) => {
        const active = idx === currentIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });

      const thumbsEl = $("#gallery-thumbs");
      $$("#gallery-thumbs .carousel-thumb").forEach((thumb, idx) => {
        const active = idx === currentIndex;
        thumb.classList.toggle("is-active", active);
        if (active && thumbsEl) {
          // Scroll only the horizontal thumbnail strip without moving the page vertically
          const targetLeft = thumb.offsetLeft - thumbsEl.clientWidth / 2 + thumb.clientWidth / 2;
          thumbsEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
        }
      });

      const counter = $("#gallery-counter");
      if (counter) {
        const cur = String(currentIndex + 1).padStart(2, "0");
        const tot = String(total).padStart(2, "0");
        counter.textContent = `${cur} / ${tot}`;
      }
    }

    function goTo(index) {
      if (total <= 0) return;
      currentIndex = ((index % total) + total) % total;
      syncActiveUI();
      restartProgress();
      scheduleNext();
    }

    function toggleAutoplay() {
      autoplayEnabled = !autoplayEnabled;
      updateAutoplayButton();
      restartProgress();
      scheduleNext();
    }

    function setExternalPause(pause) {
      pausedExternal = pause;
      restartProgress();
      scheduleNext();
    }

    function init() {
      const gallery = Array.isArray(cfg.media?.gallery) ? cfg.media.gallery : [];
      total = gallery.length;
      if (total === 0) return;

      const carousel = $("#gallery-carousel");
      const stage = carousel?.querySelector(".carousel-stage");
      const prevBtn = $("#gallery-prev");
      const nextBtn = $("#gallery-next");
      const dotsEl = $("#gallery-dots");
      const thumbsEl = $("#gallery-thumbs");
      const autoplayBtn = $("#gallery-autoplay-btn");
      const progressBar = carousel?.querySelector(".carousel-progress");

      if (total <= 1) {
        if (prevBtn) prevBtn.hidden = true;
        if (nextBtn) nextBtn.hidden = true;
        if (dotsEl) dotsEl.hidden = true;
        if (thumbsEl) thumbsEl.hidden = true;
        if (autoplayBtn) autoplayBtn.hidden = true;
        if (progressBar) progressBar.hidden = true;
        return;
      }

      prevBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        goTo(currentIndex - 1);
      });

      nextBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        goTo(currentIndex + 1);
      });

      dotsEl?.addEventListener("click", (e) => {
        const dot = e.target.closest(".carousel-dot");
        if (dot) goTo(Number(dot.dataset.slideIdx));
      });

      thumbsEl?.addEventListener("click", (e) => {
        const thumb = e.target.closest(".carousel-thumb");
        if (thumb) goTo(Number(thumb.dataset.slideIdx));
      });

      autoplayBtn?.addEventListener("click", toggleAutoplay);

      // Pause while hovering with mouse
      carousel?.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") setExternalPause(true);
      });
      carousel?.addEventListener("pointerleave", (e) => {
        if (e.pointerType === "mouse") setExternalPause(false);
      });

      // Touch / pointer swipe on stage
      let startX = 0;
      let startY = 0;
      let tracking = false;

      stage?.addEventListener(
        "pointerdown",
        (e) => {
          if (e.target.closest(".carousel-nav")) return;
          startX = e.clientX;
          startY = e.clientY;
          tracking = true;
          justSwiped = false;
        },
        { passive: true }
      );

      stage?.addEventListener(
        "pointerup",
        (e) => {
          if (!tracking) return;
          tracking = false;
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            justSwiped = true;
            goTo(dx < 0 ? currentIndex + 1 : currentIndex - 1);
            setTimeout(() => {
              justSwiped = false;
            }, 80);
          }
        },
        { passive: true }
      );

      stage?.addEventListener("pointercancel", () => {
        tracking = false;
      });

      // Keyboard navigation when focused inside carousel
      carousel?.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goTo(currentIndex - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          goTo(currentIndex + 1);
        }
      });

      document.addEventListener("visibilitychange", () => {
        restartProgress();
        scheduleNext();
      });

      updateAutoplayButton();
      syncActiveUI();
      restartProgress();
      scheduleNext();
    }

    function consumeSwipeFlag() {
      return justSwiped;
    }

    return { init, setExternalPause, consumeSwipeFlag };
  })();

  function openLightbox(idx) {
    const item = cfg.media?.gallery?.[idx];
    if (!item) return;
    AutoScroll.pause(false);
    GalleryCarousel.setExternalPause(true);
    $("#lightbox-img").src = item.src;
    $("#lightbox-img").alt = item.caption;
    $("#lightbox-caption").textContent = item.caption;
    $("#lightbox").hidden = false;
  }

  function closeLightbox() {
    $("#lightbox").hidden = true;
    GalleryCarousel.setExternalPause(false);
  }

  // =========================================================
  // 10. INITIALIZATION & EVENTS
  // =========================================================
  function init() {
    hydrateContent();
    startCountdown();
    AutoScroll.initListeners();
    initSectionTracking();
    initRevealObserver();
    AmbientParticles.init();
    initScrollEffects();
    initInteractiveCards();
    GalleryCarousel.init();

    const wishes = loadWishes();
    renderWishes(wishes);

    // Open invitation button
    $("#open-invitation-btn").addEventListener("click", (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      AmbientParticles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 34);

      $("#cover-gate").classList.add("is-opened");
      document.body.classList.remove("is-locked");
      $("#control-dock").hidden = false;

      AmbientMusic.start();

      // Start smooth auto-scroll after cover transition settles
      setTimeout(() => {
        AutoScroll.play(true);
        showToast("Mode Auto-Scroll aktif — sentuh layar untuk menjeda");
      }, 950);
    });

    // Dock controls
    $("#dock-scroll-btn").addEventListener("click", () => AutoScroll.toggle());
    $("#hero-scroll-toggle").addEventListener("click", () => AutoScroll.toggle());
    $("#dock-speed-btn").addEventListener("click", () => AutoScroll.cycleSpeed());
    $("#dock-audio-btn").addEventListener("click", () => AmbientMusic.toggle());

    // Section popover menu
    const menuBtn = $("#dock-menu-btn");
    const popover = $("#dock-nav-popover");
    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willShow = popover.hidden;
      popover.hidden = !willShow;
      menuBtn.setAttribute("aria-expanded", String(willShow));
    });

    document.addEventListener("click", (e) => {
      if (!popover.hidden && !popover.contains(e.target) && e.target !== menuBtn) {
        popover.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Smooth anchor navigation
    $$("a.nav-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (href && href.startsWith("#")) {
          e.preventDefault();
          popover.hidden = true;
          menuBtn.setAttribute("aria-expanded", "false");
          smoothJumpTo($(href));
        }
      });
    });

    // Back to top
    $("#back-to-top-btn").addEventListener("click", () => {
      smoothJumpTo($("#sec-hero"));
    });

    // Calendar buttons
    document.addEventListener("click", (e) => {
      const calBtn = e.target.closest(".js-add-calendar");
      if (calBtn) {
        const idx = Number(calBtn.dataset.eventIndex);
        if (cfg.events[idx]) saveToCalendar(cfg.events[idx]);
      }

      const copyBtn = e.target.closest(".js-copy-account");
      if (copyBtn) {
        const text = copyBtn.dataset.copy;
        const rect = copyBtn.getBoundingClientRect();
        AmbientParticles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast("Nomor rekening berhasil disalin"));
        } else {
          showToast(`No. Rekening: ${text}`);
        }
      }

      const slide = e.target.closest(".carousel-slide");
      if (slide && !GalleryCarousel.consumeSwipeFlag()) {
        openLightbox(Number(slide.dataset.galleryIdx));
      }
    });

    // Keyboard accessibility for gallery
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("#lightbox").hidden) {
        closeLightbox();
      }
      if (e.key === "Enter" && document.activeElement?.classList.contains("carousel-slide")) {
        openLightbox(Number(document.activeElement.dataset.galleryIdx));
      }
    });

    // Lightbox close
    $("#lightbox-close").addEventListener("click", closeLightbox);
    $("#lightbox").addEventListener("click", (e) => {
      if (e.target === $("#lightbox")) closeLightbox();
    });

    // Gift cards toggle
    $("#toggle-gift-btn").addEventListener("click", () => {
      const cards = $("#gift-cards");
      const isHidden = cards.hidden;
      cards.hidden = !isHidden;
      cards.classList.toggle("is-revealing", isHidden);
      $("#toggle-gift-btn span").textContent = isHidden
        ? "Sembunyikan Nomor Rekening"
        : "Tampilkan Nomor Rekening";
    });

    // RSVP submit
    $("#rsvp-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#rsvp-name").value.trim();
      const attendance = $("#rsvp-attendance").value;
      const guests = $("#rsvp-guests").value;
      const message = $("#rsvp-message").value.trim();
      if (!name || !message) return;

      const updated = [
        { name, attendance, guests, message, time: "Baru saja" },
        ...wishes
      ];
      wishes.length = 0;
      wishes.push(...updated);
      saveWishes(wishes);
      renderWishes(wishes, true);

      const submitBtn = e.target.querySelector('button[type="submit"]');
      if (submitBtn) {
        const rect = submitBtn.getBoundingClientRect();
        AmbientParticles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
      }

      e.target.reset();
      showToast("Terima kasih atas konfirmasi & doa restu Anda");
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
