/**
 * ============================================================================
 * AML — MOTOR DE SCROLL, HIDRATACIÓN, FORMULARIO Y ANIMACIONES GSAP
 * ============================================================================
 * Coordina Lenis + GSAP ScrollTrigger + SplitText artesanal + Preloader +
 * Arquitectura / Construcción / Trámites Municipales / Formulario Presupuesto.
 */

(function () {
  "use strict";

  const DATA = window.SITE_DATA || {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis = null;
  let budgetApi = null;

  function pad2(num) {
    return String(num).padStart(2, "0");
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function scrollToTarget(selector) {
    const target = selector === "#top" ? 0 : document.querySelector(selector);
    if (target === null && selector !== "#top") return;
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.25 });
    } else if (target && typeof target.scrollIntoView === "function") {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // ==========================================================================
  // 1. HIDRATACIÓN DESDE window.SITE_DATA
  // ==========================================================================
  function hydrateSiteData() {
    const studio = DATA.studio || {};
    const hero = DATA.hero || {};
    const interlude = DATA.interlude || {};
    const spaces = DATA.spacesShowcase || {};
    const tramites = DATA.tramites || {};
    const tour = DATA.tourPortal || {};
    const budget = DATA.budgetForm || {};
    const contact = DATA.contact || {};

    const cleanWa = String(studio.whatsappNumber || "").replace(/[^\d]/g, "");
    const cleanPhone = String(studio.phoneDisplay || "").replace(/[^\d+]/g, "");
    const email = studio.email || "contacto@aml-arquitectura.com";

    const textBindings = {
      brandMark: studio.brandMark,
      footerMark: studio.footerMark || studio.brandMark,
      tagline: studio.tagline,
      heroPrimaryCta: hero.primaryCta && hero.primaryCta.label,
      heroSecondaryCta: hero.secondaryCta && hero.secondaryCta.label,
      interludeEyebrow: interlude.eyebrow,
      apHeroEyebrow: spaces.heroEyebrow,
      apHeroLine1: spaces.heroLines && spaces.heroLines[0],
      apHeroLine2: spaces.heroLines && spaces.heroLines[1],
      apCounterLabel: spaces.counterLabel,
      tramitesEyebrow: tramites.eyebrow,
      tramitesTitle: tramites.title,
      tramitesSubtitle: tramites.subtitle,
      tourEyebrow: tour.eyebrow,
      tourHeading: tour.heading,
      tourCopy: tour.copy,
      tourCta: tour.ctaLabel,
      budgetEyebrow: budget.eyebrow,
      budgetTitle: budget.title,
      footerCopy: "© " + (studio.footerMark || "AML") + " 2026",
      availabilityText: studio.availabilityText,
      availabilityBadge: studio.availabilityBadge,
      contactBadge: contact.badge,
      contactHeadingTop: contact.headingTop,
      contactHeadingBottom: contact.headingBottom,
      contactDesc: contact.description,
      phoneDisplay: studio.phoneDisplay,
      licenseNote: studio.licenseNote
    };

    document.querySelectorAll("[data-bind]").forEach(function (node) {
      const key = node.getAttribute("data-bind");
      if (key === "emailText") {
        const span = node.querySelector("span");
        if (span) span.textContent = email;
        else node.textContent = email;
        return;
      }
      if (textBindings[key] !== undefined) {
        node.textContent = textBindings[key];
      }
    });

    const hrefBindings = {
      instagramUrl: studio.instagramUrl || "https://instagram.com/",
      whatsappLink: cleanWa ? "https://wa.me/" + cleanWa : "#presupuesto",
      mailtoLink: "mailto:" + email,
      phoneLink: cleanPhone ? "tel:" + cleanPhone : "#presupuesto"
    };

    document.querySelectorAll("[data-bind-href]").forEach(function (node) {
      const key = node.getAttribute("data-bind-href");
      if (hrefBindings[key]) {
        node.setAttribute("href", hrefBindings[key]);
      }
    });

    // Hero imagen, título, meta y cita
    const heroImg = document.querySelector(".hero-image");
    if (heroImg && hero.image) {
      heroImg.src = hero.image;
      heroImg.alt = hero.imageAlt || "";
    }
    const heroTitle = document.querySelector(".hero-title-line");
    if (heroTitle && Array.isArray(hero.titleLines)) {
      heroTitle.innerHTML = "";
      hero.titleLines.forEach(function (line, idx) {
        heroTitle.appendChild(document.createTextNode(line));
        if (idx < hero.titleLines.length - 1) {
          heroTitle.appendChild(document.createElement("br"));
        }
      });
    }
    const heroMetaInner = document.querySelector(".hero-meta-inner");
    if (heroMetaInner && Array.isArray(hero.meta)) {
      heroMetaInner.innerHTML = "";
      hero.meta.forEach(function (item) {
        const p = el("p", null, item);
        p.setAttribute("data-reveal-01", "chars");
        heroMetaInner.appendChild(p);
      });
    }
    const heroQuote = document.querySelector(".hero-quote");
    if (heroQuote && Array.isArray(hero.quoteLines)) {
      heroQuote.innerHTML = "";
      hero.quoteLines.forEach(function (line, idx) {
        heroQuote.appendChild(document.createTextNode(line));
        if (idx < hero.quoteLines.length - 1) {
          heroQuote.appendChild(document.createElement("br"));
        }
      });
    }

    // Interludio
    const interludeHeading = document.querySelector(".ap-transition-heading");
    if (interludeHeading && Array.isArray(interlude.headingLines)) {
      interludeHeading.innerHTML = "";
      interlude.headingLines.forEach(function (line, idx) {
        interludeHeading.appendChild(document.createTextNode(line));
        if (idx < interlude.headingLines.length - 1) {
          interludeHeading.appendChild(document.createElement("br"));
        }
      });
    }

    // Arquitectura & Construcción Split Slides (#arquitectura)
    const rsSlides = Array.isArray(DATA.residenceSlides) ? DATA.residenceSlides : [];
    const rsSlidesHost = document.querySelector(".rs-slides-host");
    const rsSwiperHost = document.querySelector(".rs-swiper-host");
    if (rsSlidesHost && rsSwiperHost && rsSlides.length) {
      rsSlidesHost.innerHTML = "";
      rsSwiperHost.innerHTML = "";
      rsSlides.forEach(function (slide, idx) {
        const slideWrap = el("div", "rs-slide");
        slideWrap.style.zIndex = String(idx + 1);

        const textCard = el("div", "rs-text " + (slide.imageSide === "left" ? "col-right" : "col-left"));
        textCard.style.backgroundColor = slide.bg;
        textCard.style.color = slide.fg;

        const topBlock = el("div", null);
        if (slide.eyebrow) {
          topBlock.appendChild(el("p", "rs-eyebrow", slide.eyebrow));
        }

        const h2 = el("h2", "rs-heading");
        (slide.lines || []).forEach(function (ln) {
          const m = el("span", "rs-line-mask");
          m.appendChild(el("span", "rs-line", ln));
          h2.appendChild(m);
        });
        topBlock.appendChild(h2);
        textCard.appendChild(topBlock);

        const footer = el("div", "rs-footer");
        const counter = el("div", "rs-counter");
        counter.setAttribute("aria-label", "Slide " + (idx + 1) + " de " + rsSlides.length);
        counter.appendChild(el("span", null, pad2(idx + 1)));
        counter.appendChild(el("span", null, pad2(rsSlides.length)));
        footer.appendChild(counter);

        const copyWrap = el("div", "rs-copy-wrap");
        copyWrap.appendChild(el("p", "rs-copy", slide.copy));

        const actions = el("div", "rs-actions");
        if (slide.ctaLabel) {
          const btn1 = el("button", "rs-cta-btn", slide.ctaLabel);
          btn1.type = "button";
          btn1.addEventListener("click", function () {
            if (budgetApi) budgetApi.select(slide.serviceCategory, slide.serviceOption);
            scrollToTarget("#presupuesto");
          });
          actions.appendChild(btn1);
        }
        if (slide.secondaryCtaLabel) {
          const btn2 = el("button", "rs-cta-btn", slide.secondaryCtaLabel);
          btn2.type = "button";
          btn2.addEventListener("click", function () {
            if (budgetApi) budgetApi.select(slide.secondaryCategory, slide.secondaryOption);
            scrollToTarget("#presupuesto");
          });
          actions.appendChild(btn2);
        }
        if (actions.children.length) copyWrap.appendChild(actions);

        footer.appendChild(copyWrap);
        textCard.appendChild(footer);

        slideWrap.appendChild(textCard);
        rsSlidesHost.appendChild(slideWrap);

        const swiperItem = el("div", "rs-swiper-item");
        swiperItem.style.zIndex = String(idx + 1);
        const img = el("img", "rs-img");
        img.src = slide.image.src;
        img.alt = slide.image.alt || "";
        swiperItem.appendChild(img);
        rsSwiperHost.appendChild(swiperItem);
      });
    }

    // Showcase 3 áreas (#areas)
    const rooms = Array.isArray(spaces.rooms) ? spaces.rooms : [];
    const apImgsHost = document.querySelector(".ap-imgs-host");
    const apTextsHost = document.querySelector(".ap-texts-host");
    const apCountCol = document.querySelector(".ap-count-col");
    const apTotal = document.querySelector(".ap-label__total");
    if (apImgsHost && apTextsHost && apCountCol && rooms.length) {
      apImgsHost.innerHTML = "";
      apTextsHost.innerHTML = "";
      apCountCol.innerHTML = "";

      rooms.forEach(function (room, idx) {
        const imgBox = el("div", "ap-img");
        const inner = el("img", "ap-img-inner");
        inner.src = room.image.src;
        inner.alt = room.image.alt || "";
        inner.style.objectPosition = room.image.position || "50% 50%";
        imgBox.appendChild(inner);
        imgBox.appendChild(el("div", "ap-img-scrim"));
        apImgsHost.appendChild(imgBox);

        const panel = el("div", "ap-text");
        const mEyebrow = el("span", "mask-line");
        mEyebrow.appendChild(el("p", "ap-piece ap-text__eyebrow", room.eyebrow));
        panel.appendChild(mEyebrow);

        const title = el("h2", "ap-text__title");
        (room.lines || []).forEach(function (ln) {
          const ml = el("span", "mask-line");
          ml.appendChild(el("span", "ap-piece block", ln));
          title.appendChild(ml);
        });
        panel.appendChild(title);

        const mCopy = el("span", "mask-line");
        mCopy.appendChild(el("p", "ap-piece ap-text__copy", room.copy));
        panel.appendChild(mCopy);

        const mDet = el("span", "mask-line");
        mDet.appendChild(el("p", "ap-piece ap-text__details", room.details));
        panel.appendChild(mDet);

        apTextsHost.appendChild(panel);
        apCountCol.appendChild(el("span", null, pad2(idx + 1)));
      });

      if (apTotal) apTotal.textContent = "/ " + pad2(rooms.length);
    }

    // Trámites Municipales (#tramites-municipales)
    const tramitesList = document.querySelector(".tramites-list");
    if (tramitesList && Array.isArray(tramites.items)) {
      tramitesList.innerHTML = "";
      tramites.items.forEach(function (item) {
        const card = el("button", "tramite-card");
        card.type = "button";
        card.appendChild(el("span", "tramite-card__fill"));

        const body = el("span", "tramite-card__body");
        body.appendChild(el("span", "tramite-card__num", item.num));
        body.appendChild(el("span", "tramite-card__title", item.title));
        body.appendChild(el("span", "tramite-card__desc", item.description));
        card.appendChild(body);

        const icon = el("span", "tramite-card__icon");
        icon.innerHTML =
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>';
        card.appendChild(icon);

        card.addEventListener("click", function () {
          if (budgetApi) budgetApi.select(item.category, item.option);
          scrollToTarget("#presupuesto");
        });

        tramitesList.appendChild(card);
      });
    }

    const quickGrid = document.querySelector(".areas-quick-grid");
    if (quickGrid && Array.isArray(tramites.quickLinks)) {
      quickGrid.innerHTML = "";
      tramites.quickLinks.forEach(function (ql) {
        const btn = el("button", "quick-area-card");
        btn.type = "button";

        const top = el("div", null);
        top.appendChild(el("span", "quick-area-card__tag", ql.tag));
        top.appendChild(el("h3", "quick-area-card__title", ql.title));
        top.appendChild(el("p", "quick-area-card__desc", ql.description));
        btn.appendChild(top);

        btn.appendChild(el("span", "quick-area-card__cta", "Evaluar en formulario →"));

        btn.addEventListener("click", function () {
          if (budgetApi) budgetApi.select(ql.category, ql.option);
          scrollToTarget("#presupuesto");
        });

        quickGrid.appendChild(btn);
      });
    }

    // Tour Portal (#proceso)
    const tourImg = document.querySelector(".tour-inner");
    if (tourImg && tour.image) {
      tourImg.src = tour.image;
      tourImg.alt = tour.imageAlt || "";
    }
    const tourControls = document.querySelector(".tour-controls");
    if (tourControls && Array.isArray(tour.controls)) {
      tourControls.innerHTML = "";
      tour.controls.forEach(function (ctrl) {
        const li = el("li", "tour-control-item");
        const keysSpan = el("span", "tour-keys");
        (ctrl.keys || []).forEach(function (k) {
          keysSpan.appendChild(el("kbd", "tour-kbd", k));
        });
        li.appendChild(keysSpan);
        li.appendChild(el("span", null, ctrl.label));
        tourControls.appendChild(li);
      });
    }

    // Pilares del Formulario Presupuesto (#presupuesto)
    const pillarsHost = document.querySelector(".budget-pillars");
    if (pillarsHost && Array.isArray(budget.pillars)) {
      pillarsHost.innerHTML = "";
      budget.pillars.forEach(function (p) {
        const li = el("li", "budget-pillar");
        li.appendChild(el("span", "budget-pillar__num", p.num));
        const content = el("div", "budget-pillar__content");
        content.appendChild(el("strong", null, p.title));
        content.appendChild(document.createTextNode(p.text));
        li.appendChild(content);
        pillarsHost.appendChild(li);
      });
    }

    // Contact Modal Cards
    const cxCardsHost = document.querySelector(".cx-cards");
    if (cxCardsHost && Array.isArray(contact.cards)) {
      cxCardsHost.innerHTML = "";
      contact.cards.forEach(function (card) {
        const link = el("a", "cx-fade cx-card");
        if (card.type === "whatsapp" && cleanWa) {
          link.href = "https://wa.me/" + cleanWa + "?text=" + encodeURIComponent(card.message || "");
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        } else {
          link.href = "mailto:" + email + "?subject=" + encodeURIComponent(card.subject || "Consulta de arquitectura");
        }

        const fill = el("span", "cx-card__fill");
        fill.setAttribute("aria-hidden", "true");
        link.appendChild(fill);

        const meta = el("span", "cx-card__meta");
        meta.appendChild(el("span", "cx-card__note", card.label + " · " + card.note));
        meta.appendChild(el("span", "cx-card__title", card.title));
        link.appendChild(meta);

        const iconWrap = el("span", "cx-card__icon");
        iconWrap.innerHTML =
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>';
        link.appendChild(iconWrap);

        cxCardsHost.appendChild(link);
      });
    }
  }

  // ==========================================================================
  // 2. SPLIT TEXT & HOVER REVEAL ARTESANALES
  // ==========================================================================
  function splitElementToChars(element) {
    if (element.dataset.splitDone === "true") {
      return Array.from(element.querySelectorAll(".char"));
    }
    const rawText = (element.textContent || "").trim();
    element.setAttribute("aria-label", rawText);
    element.dataset.splitDone = "true";

    const chars = [];
    const childNodes = Array.from(element.childNodes);
    element.innerHTML = "";

    childNodes.forEach(function (node) {
      if (node.nodeType === Node.ELEMENT_NODE && node.tagName === "BR") {
        element.appendChild(document.createElement("br"));
        return;
      }
      const text = node.textContent || "";
      const parts = text.split(/(\s+)/);
      parts.forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          element.appendChild(document.createTextNode(" "));
          return;
        }
        const wordWrap = el("span", "split-word");
        wordWrap.setAttribute("aria-hidden", "true");
        Array.from(part).forEach(function (ch) {
          const mask = el("span", "char-mask");
          const charSpan = el("span", "char", ch);
          mask.appendChild(charSpan);
          wordWrap.appendChild(mask);
          chars.push(charSpan);
        });
        element.appendChild(wordWrap);
      });
    });

    return chars;
  }

  function initTextReveals(scope, onlyLocal) {
    const root = scope || document;
    const selector = onlyLocal
      ? "[data-reveal-01]"
      : "[data-reveal-01]:not([data-reveal-local])";
    const targets = Array.from(root.querySelectorAll(selector));

    window.gsap.set(targets, { visibility: "visible" });

    targets.forEach(function (node) {
      const chars = splitElementToChars(node);
      if (!chars.length) return;

      const isScroll = node.hasAttribute("data-scroll");
      const dur = parseFloat(node.dataset.duration);
      const stag = parseFloat(node.dataset.stagger);
      const duration = Number.isNaN(dur) ? 1 : dur;
      const stagger = Number.isNaN(stag) ? 0.02 : stag;
      const ease = node.dataset.ease || "expo.out";

      if (reducedMotion) {
        window.gsap.set(chars, { yPercent: 0 });
        return;
      }

      const vars = {
        yPercent: 110,
        duration: duration,
        stagger: stagger,
        ease: ease,
        immediateRender: true
      };

      if (isScroll) {
        const triggerSection = node.closest("section") || node;
        vars.scrollTrigger = {
          trigger: triggerSection,
          start: "top 65%",
          once: true
        };
      }

      window.gsap.from(chars, vars);
    });
  }

  function initHoverReveals() {
    if (reducedMotion) return;
    document.querySelectorAll("[data-hover-reveal]").forEach(function (node) {
      if (node.dataset.hoverRevealInitialized === "true") return;
      const text = (node.textContent || "").trim();
      if (!text) return;
      node.dataset.hoverRevealInitialized = "true";

      const track = el("span", "hover-reveal-track");
      track.setAttribute("aria-hidden", "true");
      const line1 = el("span", "hover-reveal-line");
      const line2 = el("span", "hover-reveal-line");

      const chars1 = [];
      const chars2 = [];
      Array.from(text).forEach(function (ch) {
        const c1 = el("span", "hover-reveal-char", ch);
        const c2 = el("span", "hover-reveal-char", ch);
        line1.appendChild(c1);
        line2.appendChild(c2);
        chars1.push(c1);
        chars2.push(c2);
      });

      track.appendChild(line1);
      track.appendChild(line2);
      node.setAttribute("aria-label", text);
      node.textContent = "";
      node.appendChild(track);

      window.gsap.set(chars1, { yPercent: 0 });
      window.gsap.set(chars2, { yPercent: 110 });

      node.addEventListener("mouseenter", function () {
        window.gsap.to(chars1, {
          yPercent: -110,
          duration: 0.4,
          stagger: 0.02,
          ease: "power3.out",
          overwrite: "auto"
        });
        window.gsap.to(chars2, {
          yPercent: 0,
          duration: 0.4,
          stagger: 0.02,
          ease: "power3.out",
          overwrite: "auto"
        });
      });

      node.addEventListener("mouseleave", function () {
        window.gsap.to(chars1, {
          yPercent: 0,
          duration: 0.35,
          stagger: 0.015,
          ease: "power3.out",
          overwrite: "auto"
        });
        window.gsap.to(chars2, {
          yPercent: 110,
          duration: 0.35,
          stagger: 0.015,
          ease: "power3.out",
          overwrite: "auto"
        });
      });
    });
  }

  // ==========================================================================
  // 3. LENIS SMOOTH SCROLL + GSAP TICKER SYNC
  // ==========================================================================
  function initSmoothScroll() {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    if (typeof window.Lenis !== "function") return null;

    lenis = new window.Lenis({
      autoRaf: false,
      smoothWheel: !reducedMotion
    });

    lenis.on("scroll", window.ScrollTrigger.update);
    window.gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
    });
    window.gsap.ticker.lagSmoothing(0);

    document.addEventListener("click", function (e) {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      e.preventDefault();
      scrollToTarget(hash);
    });

    return lenis;
  }

  // ==========================================================================
  // 4. NAVBAR + DROPDOWN + MODAL DE CONTACTO CORTINA
  // ==========================================================================
  function initNavbarAndModal() {
    const nav = document.querySelector(".site-nav");
    const menuWrap = document.querySelector(".menu-wrap");
    const toggleBtn = document.querySelector(".menu-toggle");
    const siteMenu = document.getElementById("site-menu");
    const menuList = document.querySelector(".site-menu__list");
    const menuItems = Array.from(document.querySelectorAll("#site-menu .menu-item"));

    let isOpen = false;
    let leaveTimer = null;
    let pointerType = "mouse";

    window.gsap.fromTo(
      nav,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.2 }
    );

    window.gsap.set(siteMenu, { height: 0 });
    window.gsap.set(menuItems, { yPercent: 110 });

    const menuTl = window.gsap
      .timeline({ paused: true, defaults: { ease: "power3.out" } })
      .to(siteMenu, { height: "auto", duration: 0.5 }, 0)
      .to(menuItems, { yPercent: 0, duration: 0.6, stagger: 0.05 }, 0.05);

    function setMenuOpen(next) {
      if (isOpen === next) return;
      isOpen = next;
      menuWrap.classList.toggle("is-open", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) {
        siteMenu.removeAttribute("inert");
        menuTl.timeScale(1).play();
      } else {
        siteMenu.setAttribute("inert", "");
        menuTl.timeScale(1.8).reverse();
      }
    }

    menuWrap.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "mouse") {
        clearTimeout(leaveTimer);
        setMenuOpen(true);
      }
    });

    menuWrap.addEventListener("pointerleave", function (e) {
      if (e.pointerType === "mouse") {
        clearTimeout(leaveTimer);
        leaveTimer = setTimeout(function () {
          setMenuOpen(false);
        }, 150);
      }
    });

    toggleBtn.addEventListener("pointerdown", function (e) {
      pointerType = e.pointerType || "mouse";
    });

    toggleBtn.addEventListener("click", function (e) {
      if (pointerType !== "mouse" || e.detail === 0) {
        setMenuOpen(!isOpen);
      }
    });

    menuItems.forEach(function (item) {
      item.addEventListener("mouseenter", function () {
        menuList.classList.add("has-hover");
        item.classList.add("is-hovered");
      });
      item.addEventListener("mouseleave", function () {
        menuList.classList.remove("has-hover");
        item.classList.remove("is-hovered");
      });
      item.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("pointerdown", function (e) {
      if (isOpen && !menuWrap.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    // Modal de Contacto Cortina
    const modal = document.querySelector(".contact-modal");
    const cxContent = modal.querySelector(".cx-content");
    const cxMasks = modal.querySelectorAll(".cx-mask");
    const cxFades = modal.querySelectorAll(".cx-fade");
    const cxLines = modal.querySelectorAll(".cx-line");
    const closeBtn = modal.querySelector(".cx-close");
    const copyBtn = modal.querySelector(".cx-copy-btn");
    const copyLabel = modal.querySelector(".cx-copy-label");
    const triggers = document.querySelectorAll(".open-contact-trigger");

    let modalOpen = false;
    let lastFocused = null;
    let copyTimer = null;

    function openContactModal(e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (modalOpen) return;
      modalOpen = true;
      lastFocused = document.activeElement;
      setMenuOpen(false);
      if (lenis) lenis.stop();
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";

      modal.hidden = false;
      window.gsap.killTweensOf([modal, cxContent, cxMasks, cxFades, cxLines]);
      window.gsap.set(modal, { clipPath: "inset(100% 0 0 0)" });
      window.gsap.set(cxContent, { opacity: 1 });
      window.gsap.set(cxMasks, { yPercent: 110 });
      window.gsap.set(cxFades, { opacity: 0, y: 14 });
      window.gsap.set(cxLines, { scaleX: 0 });

      const tl = window.gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: function () {
          window.gsap.set(modal, { clearProps: "clipPath" });
        }
      });

      if (reducedMotion) {
        tl.set(cxMasks, { yPercent: 0 })
          .set(cxFades, { opacity: 1, y: 0 })
          .set(cxLines, { scaleX: 1 })
          .to(modal, { clipPath: "inset(0% 0 0 0)", duration: 0.25, ease: "none" });
      } else {
        tl.to(modal, { clipPath: "inset(0% 0 0 0)", duration: 0.95, ease: "expo.inOut" }, 0)
          .to(cxLines, { scaleX: 1, duration: 0.9, stagger: 0.08, ease: "power3.inOut" }, 0.55)
          .to(cxMasks, { yPercent: 0, duration: 0.9, stagger: 0.07, ease: "expo.out" }, 0.6)
          .to(cxFades, { opacity: 1, y: 0, duration: 0.7, stagger: 0.06 }, 0.8);
      }

      closeBtn.focus({ preventScroll: true });
    }

    function closeContactModal() {
      if (!modalOpen) return;
      modalOpen = false;
      window.gsap.killTweensOf([modal, cxContent]);
      window.gsap.set(modal, { clipPath: "inset(0% 0 0 0)" });

      const tl = window.gsap.timeline({
        onComplete: function () {
          modal.hidden = true;
          document.documentElement.style.overflow = "";
          document.body.style.overflow = "";
          if (lenis) lenis.start();
          if (lastFocused && typeof lastFocused.focus === "function") {
            lastFocused.focus({ preventScroll: true });
          }
        }
      });

      if (reducedMotion) {
        tl.to(modal, { opacity: 0, duration: 0.2, ease: "none" });
      } else {
        tl.to(cxContent, { opacity: 0, duration: 0.3, ease: "power2.in" })
          .to(modal, { clipPath: "inset(0 0 100% 0)", duration: 0.85, ease: "expo.inOut" }, 0.1);
      }
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", openContactModal);
    });

    closeBtn.addEventListener("click", closeContactModal);

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (modalOpen) closeContactModal();
        else if (isOpen) {
          setMenuOpen(false);
          toggleBtn.focus();
        }
      }
    });

    copyBtn.addEventListener("click", async function () {
      const email = (DATA.studio && DATA.studio.email) || "contacto@aml-arquitectura.com";
      try {
        await navigator.clipboard.writeText(email);
      } catch (err) {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e2) {}
        ta.remove();
      }
      copyLabel.textContent = "Copiado";
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        copyLabel.textContent = "Copiar";
      }, 1800);
    });
  }

  // ==========================================================================
  // 5. SECCIÓN HERO ENTRADA
  // ==========================================================================
  function playHeroEntrance() {
    window.gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".hero-image", { scale: 1.08, duration: 2, ease: "power2.out" })
      .from(".hero-actions", { y: 20, opacity: 0, duration: 0.8 }, "-=1.4")
      .from(".hero-meta-inner", { y: 15, opacity: 0, duration: 0.7 }, "-=1.1")
      .from(".hero-bottom-inner", { y: 15, opacity: 0, duration: 0.7 }, "-=1.0");
  }

  // ==========================================================================
  // 6. SALIDA DEL HERO AL SUBIR #arquitectura
  // ==========================================================================
  function initHeroExit() {
    const target = document.getElementById("arquitectura");
    const heroImageWrap = document.querySelector(".hero-image-wrap");
    const heroContent = document.querySelector(".hero-content");
    if (!target) return;

    const tl = window.gsap.timeline({
      scrollTrigger: {
        trigger: target,
        start: "top bottom",
        end: "top top",
        scrub: 0.8,
        invalidateOnRefresh: true
      }
    });

    if (heroImageWrap) tl.to(heroImageWrap, { scale: 1.12, ease: "none" }, 0);
    if (heroContent) tl.to(heroContent, { y: -80, opacity: 0, ease: "power2.in", duration: 0.45 }, 0);
  }

  // ==========================================================================
  // 7. ARQUITECTURA & CONSTRUCCIÓN (#arquitectura SLIDES DIVIDIDOS 01 / 02)
  // ==========================================================================
  function initResidenceSlides() {
    const section = document.getElementById("arquitectura");
    const stage = section.querySelector(".rs-stage");
    const swiper = section.querySelector(".rs-swiper");
    const items = window.gsap.utils.toArray(".rs-swiper-item", swiper);
    const imgs = window.gsap.utils.toArray(".rs-img", swiper);
    const slides = window.gsap.utils.toArray(".rs-slide", section);
    const slideData = DATA.residenceSlides || [];
    const firstSide = (slideData[0] && slideData[0].imageSide) || "right";

    function partsOf(slideEl) {
      return {
        text: slideEl.querySelector(".rs-text"),
        lines: slideEl.querySelectorAll(".rs-line"),
        counter: slideEl.querySelector(".rs-counter"),
        copyWrap: slideEl.querySelector(".rs-copy-wrap")
      };
    }

    const first = partsOf(slides[0]);
    window.gsap
      .timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: stage,
          start: "top 75%",
          once: true
        }
      })
      .fromTo(first.text, { yPercent: 105 }, { yPercent: 0, duration: 1.1 }, 0)
      .fromTo(swiper, { yPercent: 105 }, { yPercent: 0, duration: 1.1 }, 0.12)
      .fromTo(imgs[0], { scale: 1.25 }, { scale: 1, duration: 1.6 }, 0.12)
      .fromTo(first.lines, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.08 }, 0.5)
      .fromTo([first.counter, first.copyWrap], { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 }, 0.9);

    const mm = window.gsap.matchMedia();
    mm.add(
      {
        desktop: "(min-width: 1024px), (orientation: landscape) and (max-height: 500px) and (max-width: 1023px)",
        mobile: "(max-width: 1023px)"
      },
      function (ctx) {
        const isDesktop = ctx.conditions.desktop;
        const dir = firstSide === "right" ? -1 : 1;
        const rest = slides.slice(1).map(partsOf);

        window.gsap.set(items.slice(1), { yPercent: -100 });
        window.gsap.set(imgs.slice(1), { scale: 1.35, yPercent: 15 });
        window.gsap.set(rest.map(function (r) { return r.text; }), { yPercent: 105 });
        window.gsap.set(rest.flatMap(function (r) { return Array.from(r.lines); }), { yPercent: 110, opacity: 0 });
        window.gsap.set(rest.flatMap(function (r) { return [r.counter, r.copyWrap]; }), { y: 16, opacity: 0 });

        const stateTl = window.gsap.timeline({ paused: true });
        stateTl.addLabel("s0", 0);

        slides.forEach(function (slideEl, idx) {
          if (idx === 0) return;
          const p = partsOf(slideEl);
          const at = (idx - 1) * 1.1;
          const flipX = isDesktop && slideData[idx] && slideData[idx].imageSide !== firstSide;

          stateTl
            .to(swiper, { xPercent: flipX ? 100 * dir : 0, x: flipX ? 12 * dir : 0, duration: 0.9, ease: "power3.inOut" }, at)
            .to(items[idx - 1], { yPercent: 100, duration: 0.8, ease: "power3.inOut" }, at + 0.05)
            .to(items[idx], { yPercent: 0, duration: 0.8, ease: "power3.inOut" }, at + 0.05)
            .to(imgs[idx], { scale: 1, yPercent: 0, duration: 0.9, ease: "power2.out" }, at + 0.05)
            .to(imgs[idx - 1], { scale: 1.35, yPercent: -15, duration: 0.8, ease: "power2.in" }, at + 0.05)
            .to(p.text, { yPercent: 0, duration: 0.9, ease: "power3.inOut" }, at)
            .to(p.lines, { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power3.out" }, at + 0.5)
            .to([p.counter, p.copyWrap], { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: "power3.out" }, at + 0.65)
            .addLabel("s" + idx, at + 1.1);
        });

        let activeSlide = 0;
        let activeTween = null;
        const totalPct = (slides.length - 1) * 120 + 100;

        window.ScrollTrigger.create({
          trigger: stage,
          start: "top top",
          end: "+=" + totalPct + "%",
          pin: true,
          anticipatePin: 1,
          onUpdate: function (self) {
            const t = (self.progress * totalPct) / 120;
            const next = t < 0.3 ? 0 : Math.min(slides.length - 1, Math.floor(t - 0.3) + 1);
            if (next !== activeSlide) {
              activeSlide = next;
              if (activeTween) activeTween.kill();
              activeTween = stateTl.tweenTo("s" + next, { ease: "none" });
            }
          }
        });
      }
    );
  }

  // ==========================================================================
  // 8. INTERLUDIO NUBES BLANCAS (.ap-transition)
  // ==========================================================================
  function initWhiteCloudTransition() {
    const section = document.querySelector(".ap-transition");
    const clouds = section.querySelectorAll(".ap-transition-cloud");
    const wash = section.querySelector(".ap-transition-wash");
    const copy = section.querySelector(".ap-transition-copy");

    initTextReveals(section, true);

    window.gsap
      .timeline({
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "top 10%",
          scrub: 0.8,
          invalidateOnRefresh: true
        }
      })
      .fromTo(clouds[1], { yPercent: 10, opacity: 0 }, { yPercent: -30, opacity: 1, ease: "none", duration: 0.3 }, 0)
      .fromTo(clouds[0], { yPercent: 20, opacity: 0 }, { yPercent: -20, opacity: 1, ease: "none", duration: 0.5 }, 0)
      .fromTo(wash, { opacity: 0 }, { opacity: 1, ease: "none", duration: 0.3 }, 0.5)
      .fromTo(copy, { y: 36, opacity: 0 }, { y: 0, opacity: 1, ease: "power3.out", duration: 0.55 }, 0.85)
      .to({}, { duration: 0.01 }, 1.55);
  }

  // ==========================================================================
  // 9. SHOWCASE MORPHING DE 3 ÁREAS (#areas)
  // ==========================================================================
  function initSpacesShowcase() {
    const section = document.getElementById("areas");
    const stage = section.querySelector(".ap-stage");
    const imgs = window.gsap.utils.toArray(".ap-img", section);
    const inners = window.gsap.utils.toArray(".ap-img-inner", section);
    const heroPieces = window.gsap.utils.toArray(".ap-hero-piece", section);
    const textPanels = window.gsap.utils.toArray(".ap-text", section).map(function (panel) {
      return window.gsap.utils.toArray(".ap-piece", panel);
    });
    const labelEl = section.querySelector(".ap-label");
    const countCol = section.querySelector(".ap-count-col");

    const count = imgs.length;
    const totalScrollPct = 130 + 110 * count + 40;
    const mainIdx = function (step) { return step === 0 ? 0 : step - 1; };

    const RECTS = {
      desktop: {
        hero: { left: 0, top: 0, width: 100, height: 100, borderRadius: 0, opacity: 1 },
        main: { left: 27, top: 3.4, width: 45, height: 93.2, borderRadius: 28, opacity: 1 },
        prev: { left: 16.6, top: 3.4, width: 8.6, height: 18, borderRadius: 18, opacity: 1 },
        next: { left: 74, top: 78.6, width: 8.6, height: 18, borderRadius: 18, opacity: 1 },
        out: { left: 16.6, top: 3.4, width: 8.6, height: 18, borderRadius: 18, opacity: 0 },
        wait: { left: 74, top: 78.6, width: 8.6, height: 18, borderRadius: 18, opacity: 0 }
      },
      mobile: {
        hero: { left: 0, top: 0, width: 100, height: 100, borderRadius: 0, opacity: 1 },
        main: { left: 4, top: 3, width: 92, height: 50, borderRadius: 28, opacity: 1 },
        prev: { left: 4, top: 84, width: 22, height: 12, borderRadius: 18, opacity: 1 },
        next: { left: 74, top: 84, width: 22, height: 12, borderRadius: 18, opacity: 1 },
        out: { left: 4, top: 84, width: 22, height: 12, borderRadius: 18, opacity: 0 },
        wait: { left: 74, top: 84, width: 22, height: 12, borderRadius: 18, opacity: 0 }
      }
    };

    function rectCss(r) {
      return {
        left: r.left + "%",
        top: r.top + "%",
        width: r.width + "%",
        height: r.height + "%",
        borderRadius: r.borderRadius,
        opacity: r.opacity
      };
    }

    let currentState = -1;
    const labelFor = function (s) { return s < 0 ? "hidden" : "s" + s; };

    const mm = window.gsap.matchMedia();
    mm.add(
      {
        desktop: "(min-width: 1024px), (orientation: landscape) and (max-height: 500px) and (max-width: 1023px)",
        mobile: "(max-width: 1023px)"
      },
      function (ctx) {
        const isDesktop = ctx.conditions.desktop;
        const map = isDesktop ? RECTS.desktop : RECTS.mobile;

        function rectFor(imgIdx, step) {
          if (step === 0) return imgIdx === 0 ? map.hero : map.wait;
          const rel = imgIdx - (step - 1);
          if (rel <= -2) return map.out;
          if (rel === -1) return map.prev;
          if (rel === 0) return map.main;
          if (rel === 1) return map.next;
          return map.wait;
        }

        imgs.forEach(function (imgEl, idx) {
          window.gsap.set(imgEl, Object.assign({}, rectCss(rectFor(idx, 0)), { zIndex: count - idx }));
        });
        window.gsap.set(inners, {
          scale: function (i) { return i === 0 ? 1 : 1.2; }
        });
        window.gsap.set(heroPieces, { yPercent: 110, opacity: 0 });
        textPanels.forEach(function (p) {
          window.gsap.set(p, { yPercent: 110, opacity: 0 });
        });
        window.gsap.set(labelEl, { opacity: 0 });

        window.gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: "+=100%",
              scrub: 0.8,
              invalidateOnRefresh: true
            }
          })
          .fromTo(
            imgs[0],
            {
              clipPath: isDesktop
                ? "inset(24% 32% 24% 32% round 28px)"
                : "inset(30% 8% 30% 8% round 28px)"
            },
            { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut", duration: 1 },
            0
          )
          .fromTo(inners[0], { scale: 1.3 }, { scale: 1, ease: "power2.inOut", duration: 1 }, 0);

        const stateTl = window.gsap.timeline({ paused: true });
        stateTl.addLabel("hidden", 0);
        stateTl.fromTo(
          heroPieces,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.09, ease: "power3.out", immediateRender: false },
          0
        );
        stateTl.addLabel("s0", 1);

        for (let step = 1; step <= count; step++) {
          const at = 1 + (step - 1) * 1.2;
          const isFirst = step === 1;

          imgs.forEach(function (imgEl, idx) {
            const fromRect = rectFor(idx, step - 1);
            const toRect = rectFor(idx, step);
            if (fromRect !== toRect) {
              const enteringNext = fromRect === map.wait && toRect === map.next;
              stateTl.to(
                imgEl,
                Object.assign({}, rectCss(toRect), {
                  duration: isFirst && idx === 0 ? 1.1 : 0.9,
                  ease: "power3.inOut"
                }),
                enteringNext && isFirst ? at + 0.6 : at
              );
            }

            const prevScale = idx === mainIdx(step - 1) ? 1 : 1.2;
            const nextScale = idx === mainIdx(step) ? 1 : 1.2;
            if (prevScale !== nextScale) {
              stateTl.to(inners[idx], { scale: nextScale, duration: 0.9, ease: "power3.inOut" }, at);
            }
          });

          if (mainIdx(step) !== mainIdx(step - 1)) {
            stateTl.set(imgs[mainIdx(step)], { zIndex: 3 }, at);
            stateTl.set(imgs[mainIdx(step - 1)], { zIndex: 2 }, at);
          }

          if (isFirst) {
            stateTl.fromTo(
              heroPieces,
              { yPercent: 0, opacity: 1 },
              { yPercent: -110, opacity: 0, duration: 0.4, stagger: 0.05, ease: "power2.in", immediateRender: false },
              at
            );
          } else {
            stateTl.fromTo(
              textPanels[step - 2],
              { yPercent: 0, opacity: 1 },
              { yPercent: -110, opacity: 0, duration: 0.2, stagger: 0.03, ease: "power2.in", immediateRender: false },
              at
            );
          }

          stateTl.to(
            textPanels[step - 1],
            { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power3.out" },
            at + (isFirst ? 0.55 : 0.35)
          );

          if (isFirst) {
            stateTl.to(labelEl, { opacity: 1, duration: 0.6 }, at + 0.6);
          } else {
            stateTl.to(countCol, { yPercent: -(100 / count) * (step - 1), duration: 0.6, ease: "power3.inOut" }, at);
          }

          stateTl.set({}, {}, at + 1.2);
          stateTl.addLabel("s" + step, at + 1.2);
        }

        stateTl.seek(labelFor(currentState));

        let activeTween = null;
        window.ScrollTrigger.create({
          trigger: stage,
          start: "top top",
          end: "+=" + totalScrollPct + "%",
          pin: true,
          anticipatePin: 1,
          onUpdate: function (self) {
            const pPct = self.progress * totalScrollPct;
            const norm = (pPct - 100 - 30) / 110;
            const nextState = norm >= 0.6
              ? Math.min(count, Math.floor(norm - 0.6) + 1)
              : pPct >= 90
                ? 0
                : -1;

            if (nextState !== currentState) {
              currentState = nextState;
              if (activeTween) activeTween.kill();
              activeTween = stateTl.tweenTo(labelFor(nextState), { ease: "none" });
            }
          }
        });
      }
    );
  }

  // ==========================================================================
  // 10. TRÁMITES MUNICIPALES REVEAL (#tramites-municipales)
  // ==========================================================================
  function initTramitesSection() {
    const section = document.getElementById("tramites-municipales");
    if (!section || reducedMotion) return;

    const header = section.querySelector(".tramites-header");
    const cards = section.querySelectorAll(".tramite-card");
    const quick = section.querySelectorAll(".quick-area-card");

    window.gsap
      .timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true
        }
      })
      .fromTo(header, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 0)
      .fromTo(cards, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, stagger: 0.06, ease: "expo.out" }, 0.15)
      .fromTo(quick, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "expo.out" }, 0.35);
  }

  // ==========================================================================
  // 11. PORTAL EXPANSIVO (#proceso)
  // ==========================================================================
  function initTourPortal() {
    const section = document.getElementById("proceso");
    const stage = section.querySelector(".tour-stage");
    const box = section.querySelector(".tour-box");
    const inner = section.querySelector(".tour-inner");
    const pieces = window.gsap.utils.toArray(".tour-piece", section);
    const fadeBtn = section.querySelector(".tour-fade");
    const hint = section.querySelector(".tour-hint");
    const hintRing = section.querySelector(".tour-hint-ring");
    const hintIcon = section.querySelector(".tour-hint-icon");

    box.addEventListener("click", function (e) {
      if (e.target.closest("a")) return;
      scrollToTarget("#presupuesto");
    });
    box.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        scrollToTarget("#presupuesto");
      }
    });

    window.gsap.set(pieces, { yPercent: 110 });
    window.gsap.set(fadeBtn, { opacity: 0, y: 16 });
    window.gsap.set(hint, { opacity: 0, scale: 0.6 });

    const mm = window.gsap.matchMedia();
    mm.add(
      {
        desktop: "(min-width: 1024px)",
        mobile: "(max-width: 1023px)"
      },
      function (ctx) {
        const rect = ctx.conditions.desktop
          ? { left: 19, top: 14, width: 62, height: 72 }
          : { left: 4, top: 12, width: 92, height: 70 };

        window.gsap.set(box, {
          left: rect.left + "%",
          top: rect.top + "%",
          width: rect.width + "%",
          height: rect.height + "%",
          borderRadius: 28
        });

        const tl = window.gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            pin: true,
            anticipatePin: 1
          }
        });

        tl.to(box, { left: "0%", top: "0%", width: "100%", height: "100%", borderRadius: 0, ease: "power2.inOut", duration: 1 }, 0)
          .fromTo(inner, { scale: 1.2 }, { scale: 1, duration: 1 }, 0)
          .to(pieces, { yPercent: 0, ease: "power3.out", duration: 0.9, stagger: 0.08 }, 1)
          .to(fadeBtn, { opacity: 1, y: 0, ease: "power3.out", duration: 0.7 }, 1.45);

        if (!reducedMotion) {
          tl.to(hint, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, 2.15)
            .to(hintIcon, { y: -5, duration: 0.35, repeat: 5, yoyo: true, ease: "power1.inOut" }, 2.15)
            .fromTo(hintRing, { scale: 1, opacity: 0.6 }, { scale: 2, opacity: 0, duration: 0.7, repeat: 2, ease: "power1.out" }, 2.15)
            .to(hint, { opacity: 0, scale: 0.6, duration: 0.4, ease: "power2.in" }, 4.25);
        }

        tl.to({}, { duration: 0.35 });
      }
    );
  }

  // ==========================================================================
  // 12. FORMULARIO PRESUPUESTO (#presupuesto)
  // ==========================================================================
  function initBudgetSection() {
    const section = document.getElementById("presupuesto");
    const form = document.getElementById("budget-form");
    const tabsHost = section.querySelector(".budget-cat-tabs");
    const selectEl = document.getElementById("bf-service");
    const nameEl = document.getElementById("bf-name");
    const comunaEl = document.getElementById("bf-comuna");
    const phoneEl = document.getElementById("bf-phone");
    const emailEl = document.getElementById("bf-email");
    const msgEl = document.getElementById("bf-message");
    const mailBtn = section.querySelector(".bf-submit-mail");
    const feedback = section.querySelector(".bf-feedback");

    const cfg = DATA.budgetForm || {};
    const categories = cfg.categories || ["Arquitectura", "Trámites Municipales", "Construcción", "Otra consulta"];
    const optionsMap = cfg.optionsByCategory || {};
    let activeCategory = categories[0];

    function renderOptions(cat, desiredOption) {
      const list = optionsMap[cat] || [cat];
      selectEl.innerHTML = "";
      list.forEach(function (opt) {
        const optionEl = el("option", null, opt);
        optionEl.value = opt;
        selectEl.appendChild(optionEl);
      });
      if (desiredOption && list.indexOf(desiredOption) !== -1) {
        selectEl.value = desiredOption;
      }
    }

    function setCategory(cat, desiredOption) {
      if (categories.indexOf(cat) === -1) cat = categories[0];
      activeCategory = cat;
      tabsHost.querySelectorAll(".budget-cat-btn").forEach(function (btn) {
        const isAct = btn.dataset.category === cat;
        btn.classList.toggle("is-active", isAct);
        btn.setAttribute("aria-selected", String(isAct));
      });
      renderOptions(cat, desiredOption);
    }

    tabsHost.innerHTML = "";
    categories.forEach(function (cat) {
      const btn = el("button", "budget-cat-btn", cat);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.dataset.category = cat;
      btn.addEventListener("click", function () {
        setCategory(cat);
      });
      tabsHost.appendChild(btn);
    });

    setCategory(categories[0]);

    budgetApi = {
      select: function (category, option) {
        setCategory(category, option);
        feedback.classList.remove("is-error");
        feedback.textContent = "Seleccionado: " + (option || category) + ". Completa tus datos para evaluarlo.";
      }
    };

    function buildSummary() {
      const name = (nameEl.value || "").trim();
      const comuna = (comunaEl.value || "").trim();
      const phone = (phoneEl.value || "").trim();
      const email = (emailEl.value || "").trim();
      const detail = selectEl.value || activeCategory;
      const msg = (msgEl.value || "").trim();

      if (!name || !comuna || !phone) {
        feedback.classList.add("is-error");
        feedback.textContent = "Por favor completa Nombre, Comuna / Sector y Teléfono para evaluar tu caso.";
        return null;
      }

      feedback.classList.remove("is-error");
      return (
        "Hola AML, solicito evaluación previa y presupuesto:\n" +
        "- Área: " + activeCategory + "\n" +
        "- Trámite / Proyecto: " + detail + "\n" +
        "- Nombre: " + name + "\n" +
        "- Comuna / Sector: " + comuna + "\n" +
        "- Teléfono: " + phone + "\n" +
        (email ? "- Correo: " + email + "\n" : "") +
        (msg ? "- Detalle del caso: " + msg : "")
      );
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const text = buildSummary();
      if (!text) return;
      const wa = String((DATA.studio && DATA.studio.whatsappNumber) || "").replace(/[^\d]/g, "");
      if (!wa) {
        feedback.textContent = "Configura tu número de WhatsApp en js/data.js para enviar directo.";
        return;
      }
      feedback.textContent = "Abriendo WhatsApp con tu evaluación lista...";
      window.open("https://wa.me/" + wa + "?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
    });

    mailBtn.addEventListener("click", function () {
      const text = buildSummary();
      if (!text) return;
      const to = (DATA.studio && DATA.studio.email) || "contacto@aml-arquitectura.com";
      const subject = "Evaluación AML — " + (selectEl.value || activeCategory);
      feedback.textContent = "Abriendo tu cliente de correo con los datos del caso...";
      window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
    });

    if (!reducedMotion) {
      const frame = section.querySelector(".budget-frame");
      const pillars = section.querySelectorAll(".budget-pillar");
      window.gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true
          }
        })
        .fromTo(frame, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, 0)
        .fromTo(pillars, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: "expo.out" }, 0.25);
    }
  }

  // ==========================================================================
  // 13. FOOTER ENMARCADO (#contact)
  // ==========================================================================
  function initFooter() {
    const footer = document.getElementById("contact");
    const frame = footer.querySelector(".footer-frame");
    const rules = footer.querySelectorAll(".footer-rule");
    const reveals = footer.querySelectorAll(".footer-reveal");

    window.gsap
      .timeline({
        scrollTrigger: {
          trigger: footer,
          start: window.innerWidth < 1024 ? "top 92%" : "top 82%",
          once: true
        }
      })
      .fromTo(frame, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.2, ease: "power3.inOut" })
      .fromTo(rules, { scaleX: 0 }, { scaleX: 1, transformOrigin: "left center", duration: 0.7, ease: "power3.out" }, "-=0.65")
      .fromTo(reveals, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "expo.out" }, "-=0.35");
  }

  // ==========================================================================
  // 14. BOOT PRELOADER (00 -> 100 + WIPE + INICIO DE ESCENA)
  // ==========================================================================
  function runBootLoader(onComplete) {
    const loader = document.querySelector(".boot-loader");
    const bar = loader.querySelector(".boot-loader__bar");
    const countEl = loader.querySelector(".boot-loader__count");

    const state = { value: 0 };
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    function renderProgress() {
      const v = Math.round(state.value);
      bar.style.transform = "scaleX(" + state.value / 100 + ")";
      countEl.textContent = pad2(v);
      const track = loader.querySelector(".boot-loader__track");
      if (track) track.setAttribute("aria-valuenow", String(v));
    }

    renderProgress();

    const imgsToWait = Array.from(document.querySelectorAll("img"))
      .map(function (img) { return img.getAttribute("src"); })
      .filter(Boolean);
    const uniqueImgs = Array.from(new Set(imgsToWait));
    const totalTasks = 1 + uniqueImgs.length;
    let doneTasks = 0;

    function bumpProgress() {
      doneTasks += 1;
      const pct = Math.min(100, (doneTasks / totalTasks) * 100);
      window.gsap.to(state, {
        value: pct,
        duration: 0.45,
        ease: "power2.out",
        overwrite: true,
        onUpdate: renderProgress
      });
    }

    const fontPromise = (document.fonts ? document.fonts.ready : Promise.resolve())
      .catch(function () {})
      .finally(bumpProgress);

    const imgPromises = uniqueImgs.map(function (src) {
      return new Promise(function (resolve) {
        const im = new Image();
        im.onload = resolve;
        im.onerror = resolve;
        im.src = src;
      }).finally(bumpProgress);
    });

    const timeoutGuard = new Promise(function (resolve) {
      setTimeout(resolve, 2200);
    });

    Promise.race([Promise.all([fontPromise].concat(imgPromises)), timeoutGuard]).then(function () {
      window.gsap
        .timeline({
          onComplete: function () {
            loader.style.display = "none";
            loader.setAttribute("aria-hidden", "true");
            document.body.style.overflow = prevBodyOverflow;
            document.documentElement.style.overflow = prevHtmlOverflow;
            document.body.dataset.bootLoaderComplete = "true";
            if (typeof onComplete === "function") onComplete();
          }
        })
        .to(state, { value: 100, duration: 0.3, ease: "power2.out", overwrite: true, onUpdate: renderProgress })
        .to(loader, {
          clipPath: "inset(0 0 100% 0)",
          duration: reducedMotion ? 0.25 : 1.15,
          ease: "expo.inOut"
        });
    });
  }

  // ==========================================================================
  // ARRANQUE ORDENADO
  // ==========================================================================
  function init() {
    hydrateSiteData();

    if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") {
      const loader = document.querySelector(".boot-loader");
      if (loader) loader.style.display = "none";
      document.querySelectorAll("[data-reveal-01]").forEach(function (elNode) {
        elNode.style.visibility = "visible";
      });
      return;
    }

    window.gsap.registerPlugin(window.ScrollTrigger);

    initSmoothScroll();
    initNavbarAndModal();
    initHeroExit();
    initResidenceSlides();
    initWhiteCloudTransition();
    initSpacesShowcase();
    initTramitesSection();
    initTourPortal();
    initBudgetSection();
    initFooter();

    runBootLoader(function () {
      initTextReveals(document, false);
      initHoverReveals();
      playHeroEntrance();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          window.ScrollTrigger.refresh();
        });
      } else {
        window.ScrollTrigger.refresh();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
