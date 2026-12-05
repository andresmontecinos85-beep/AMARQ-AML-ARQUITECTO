/**
 * ============================================================================
 * AML — MOTOR DE INTERACCIÓN, HIDRATACIÓN, HERO ANIMADO Y SCROLL MOTION
 * ============================================================================
 * Combina el Hero fullscreen sticky (V2) con el recorrido limpio y directo
 * en 4 bloques (Áreas Base, Trámites DOM, Opiniones y Formulario Presupuesto).
 */

(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const studio = data.studio || {};
  const analytics = data.analytics || {};
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let lenis = null;
  let activeService = null;
  let lastFocusedEl = null;
  let activeCategory =
    (data.budgetOptions && data.budgetOptions.categories && data.budgetOptions.categories[0]) ||
    "Arquitectura";
  let activeProjectFilter = "Todos";
  let showAllProjects = false;
  let activeProjectList = [];
  let activeProjectIndex = -1;

  /* --------------------------------------------------------------------------
     UTILIDADES DOM Y SCROLL
     -------------------------------------------------------------------------- */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function scrollToSection(selector) {
    if (selector === "#inicio" || selector === "#top") {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.05 });
      } else {
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
      }
      return;
    }

    const target = document.querySelector(selector);
    if (!target) return;

    if (lenis) {
      lenis.scrollTo(target, { offset: -76, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  }

  /* --------------------------------------------------------------------------
     1. HIDRATACIÓN DE DATOS DEL ESTUDIO Y DEL HERO
     -------------------------------------------------------------------------- */
  function hydrateStudioData() {
    const textMap = {
      name: studio.name,
      fullName: studio.fullName || studio.name,
      subtitle: studio.subtitle,
      phoneDisplay: studio.phoneDisplay,
      email: studio.email,
      instagramHandle: studio.instagramHandle,
      hours: studio.hours,
      licenseNote: studio.licenseNote
    };

    Object.keys(textMap).forEach((key) => {
      if (!textMap[key]) return;
      document.querySelectorAll(`[data-site="${key}"]`).forEach((node) => {
        node.textContent = textMap[key];
      });
    });

    const cleanWa = String(studio.whatsappNumber || "").replace(/[^\d]/g, "");
    const waMessage = String(studio.whatsappDefaultMessage || "").trim();
    const waHref = cleanWa
      ? `https://wa.me/${cleanWa}${waMessage ? `?text=${encodeURIComponent(waMessage)}` : ""}`
      : "#presupuesto";
    document.querySelectorAll('[data-site="wa-link"]').forEach((node) => {
      node.setAttribute("href", waHref);
    });

    const cleanPhone = String(studio.phoneDisplay || "").replace(/[^\d+]/g, "");
    document.querySelectorAll('[data-site="phone-link"]').forEach((node) => {
      if (cleanPhone) node.setAttribute("href", `tel:${cleanPhone}`);
    });

    document.querySelectorAll('[data-site="email-link"]').forEach((node) => {
      if (studio.email) node.setAttribute("href", `mailto:${studio.email}`);
    });

    document.querySelectorAll('[data-site="instagram-link"]').forEach((node) => {
      if (studio.instagramUrl) node.setAttribute("href", studio.instagramUrl);
    });

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function hydrateHeroData() {
    const hero = data.hero || {};
    const heroImg = document.querySelector(".hero-image");
    if (heroImg && hero.image) {
      heroImg.src = hero.image;
      heroImg.alt = hero.imageAlt || "";
    }

    const heroTitle = document.querySelector(".hero-title-line");
    if (heroTitle && Array.isArray(hero.titleLines)) {
      heroTitle.innerHTML = "";
      hero.titleLines.forEach((line, idx) => {
        heroTitle.appendChild(document.createTextNode(line));
        if (idx < hero.titleLines.length - 1) {
          heroTitle.appendChild(document.createElement("br"));
        }
      });
    }

    const primaryCta = document.getElementById("hero-primary-cta");
    if (primaryCta && hero.primaryCta) {
      primaryCta.textContent = hero.primaryCta.label;
      const parentLink = primaryCta.closest("a");
      if (parentLink && hero.primaryCta.href) {
        parentLink.setAttribute("href", hero.primaryCta.href);
      }
    }

    const secondaryCta = document.getElementById("hero-secondary-cta");
    if (secondaryCta && hero.secondaryCta) {
      secondaryCta.textContent = hero.secondaryCta.label;
      const parentLink = secondaryCta.closest("a");
      if (parentLink && hero.secondaryCta.href) {
        parentLink.setAttribute("href", hero.secondaryCta.href);
      }
    }

    const metaInner = document.querySelector(".hero-meta-inner");
    if (metaInner && Array.isArray(hero.meta)) {
      metaInner.innerHTML = "";
      hero.meta.forEach((item) => {
        const cfg = typeof item === "string" ? { label: item, href: "#areas" } : item;
        const link = el("a", "hero-meta-link", cfg.label);
        link.setAttribute("href", cfg.href || "#areas");
        if (cfg.highlightCard) {
          link.setAttribute("data-highlight-card", cfg.highlightCard);
        }
        link.setAttribute("data-reveal-01", "chars");
        metaInner.appendChild(link);
      });
    }

    const heroQuote = document.querySelector(".hero-quote");
    if (heroQuote && Array.isArray(hero.quoteLines)) {
      heroQuote.innerHTML = "";
      hero.quoteLines.forEach((line, idx) => {
        heroQuote.appendChild(document.createTextNode(line));
        if (idx < hero.quoteLines.length - 1) {
          heroQuote.appendChild(document.createElement("br"));
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     2. RENDERIZADO DE SECCIONES DESDE SITE_DATA
     -------------------------------------------------------------------------- */
  function renderBaseAreas() {
    const container = document.getElementById("areas-grid");
    if (!container || !Array.isArray(data.baseAreas)) return;

    container.innerHTML = data.baseAreas
      .map(
        (area) => `
        <article class="service-card reveal" id="card-${escapeHtml(area.id)}">
          <div class="service-card__media">
            <img src="${escapeHtml(area.image)}" alt="${escapeHtml(area.title)}" class="parallax-img" loading="lazy">
          </div>
          <div class="service-card__body">
            <span class="service-card__eyebrow">${escapeHtml(area.eyebrow)}</span>
            <h3 class="service-card__title">${escapeHtml(area.title)}</h3>
            <p class="service-card__summary">${escapeHtml(area.shortSummary)}</p>
            <ul class="service-card__list">
              ${(area.highlights || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
            </ul>
            <div class="service-card__footer">
              <button type="button" class="text-link" data-open-service="${escapeHtml(area.id)}">
                Ver alcance y detalles →
              </button>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-prefill-category="${escapeHtml(area.category)}"
                data-prefill-option="${escapeHtml(area.option)}"
                data-prefill-message="Hola AML, quiero evaluar un proyecto en ${escapeHtml(area.category)}. "
              >
                Evaluar
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderTramites() {
    const container = document.getElementById("tramites-grid");
    if (!container || !Array.isArray(data.tramites)) return;

    container.innerHTML = data.tramites
      .map(
        (item) => `
        <article class="tramite-card reveal">
          <div class="tramite-card__top">
            <span class="tramite-card__num">${escapeHtml(item.num)}</span>
            <h3 class="tramite-card__title">${escapeHtml(item.title)}</h3>
            <p class="tramite-card__desc">${escapeHtml(item.description)}</p>
          </div>
          <div class="tramite-card__footer">
            <button
              type="button"
              class="text-link"
              data-prefill-category="Trámites Municipales"
              data-prefill-option="${escapeHtml(item.option)}"
              data-prefill-message="Hola AML, necesito evaluar el trámite: ${escapeHtml(item.title)}. "
            >
              Evaluar este trámite →
            </button>
          </div>
        </article>
      `
      )
      .join("");
  }

  function getProjectFilterTypes(projects) {
    const preferredOrder = ["Casa nueva", "Ampliación", "Quincho", "Comercial"];
    const present = new Set(projects.map((p) => p.type));
    const ordered = preferredOrder.filter((t) => present.has(t));
    projects.forEach((p) => {
      if (p.type && !ordered.includes(p.type)) ordered.push(p.type);
    });
    return ["Todos", ...ordered];
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const filtersHost = document.getElementById("projects-filters");
    const moreHost = document.getElementById("projects-more");
    const allProjects = Array.isArray(data.projects) ? data.projects : [];
    if (!grid || !allProjects.length) return;

    if (filtersHost) {
      const types = getProjectFilterTypes(allProjects);
      filtersHost.innerHTML = types
        .map((type) => {
          const count =
            type === "Todos"
              ? allProjects.length
              : allProjects.filter((p) => p.type === type).length;
          const isActive = activeProjectFilter === type;
          return `
            <button
              type="button"
              class="project-filter-btn ${isActive ? "is-active" : ""}"
              role="tab"
              aria-selected="${isActive ? "true" : "false"}"
              data-project-filter="${escapeHtml(type)}"
            >
              <span>${escapeHtml(type)}</span>
              <span class="project-filter-btn__count">${count}</span>
            </button>
          `;
        })
        .join("");

      filtersHost.querySelectorAll("[data-project-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextFilter = btn.getAttribute("data-project-filter");
          if (nextFilter === activeProjectFilter) return;
          activeProjectFilter = nextFilter;
          showAllProjects = false;
          renderProjects();
          if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        });
      });
    }

    const filtered =
      activeProjectFilter === "Todos"
        ? allProjects
        : allProjects.filter((p) => p.type === activeProjectFilter);

    const previewLimit = 6;
    const isLimited =
      activeProjectFilter === "Todos" && !showAllProjects && filtered.length > previewLimit;
    const visibleProjects = isLimited ? filtered.slice(0, previewLimit) : filtered;
    activeProjectList = visibleProjects;

    grid.innerHTML = visibleProjects
      .map(
        (project, idx) => `
        <article
          class="project-card"
          role="button"
          tabindex="0"
          data-open-project-index="${idx}"
          aria-label="Ver proyecto: ${escapeHtml(project.title)}"
        >
          <div class="project-card__media">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" loading="lazy">
            <span class="project-card__tag">${escapeHtml(project.type)}</span>
          </div>
          <div class="project-card__body">
            <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
            <p class="project-card__desc">${escapeHtml(project.description || "")}</p>
            <span class="project-card__hint">Ver proyecto →</span>
          </div>
        </article>
      `
      )
      .join("");

    if (moreHost) {
      if (activeProjectFilter === "Todos" && filtered.length > previewLimit) {
        moreHost.hidden = false;
        moreHost.innerHTML = `
          <button type="button" class="btn btn--secondary" id="toggle-all-projects-btn">
            ${showAllProjects ? "Mostrar menos" : `Ver los ${filtered.length} proyectos`}
          </button>
        `;
        const toggleBtn = document.getElementById("toggle-all-projects-btn");
        if (toggleBtn) {
          toggleBtn.addEventListener("click", () => {
            showAllProjects = !showAllProjects;
            renderProjects();
            if (window.ScrollTrigger) window.ScrollTrigger.refresh();
          });
        }
      } else {
        moreHost.hidden = true;
        moreHost.innerHTML = "";
      }
    }
  }

  function renderReviews() {
    const container = document.getElementById("reviews-grid");
    if (!container || !Array.isArray(data.reviews)) return;

    container.innerHTML = data.reviews
      .map(
        (review) => `
        <article class="review-card reveal">
          <p class="review-card__quote">“${escapeHtml(review.quote)}”</p>
          <div class="review-card__author">
            <strong>${escapeHtml(review.author)}</strong>
            <span>${escapeHtml(review.work)}</span>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderEvalPillars() {
    const container = document.getElementById("eval-pillars");
    if (!container || !Array.isArray(data.evaluationPillars)) return;

    container.innerHTML = data.evaluationPillars
      .map(
        (pillar) => `
        <li class="eval-pillar reveal">
          <span class="eval-pillar__num">${escapeHtml(pillar.num)}</span>
          <div class="eval-pillar__body">
            <strong>${escapeHtml(pillar.title)}</strong>${escapeHtml(pillar.text)}
          </div>
        </li>
      `
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     3. FORMULARIO PRESUPUESTO DINÁMICO + PREFILL DESDE ÁREAS Y TRÁMITES DOM
     -------------------------------------------------------------------------- */
  function renderCategoryTabs() {
    const tabsHost = document.getElementById("budget-cat-tabs");
    const categories = (data.budgetOptions && data.budgetOptions.categories) || [];
    if (!tabsHost || !categories.length) return;

    tabsHost.innerHTML = categories
      .map(
        (cat, idx) => `
        <button
          type="button"
          class="budget-cat-btn ${idx === 0 ? "is-active" : ""}"
          role="tab"
          aria-selected="${idx === 0 ? "true" : "false"}"
          data-budget-cat="${escapeHtml(cat)}"
        >
          ${escapeHtml(cat)}
        </button>
      `
      )
      .join("");

    tabsHost.querySelectorAll("[data-budget-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setActiveBudgetCategory(btn.getAttribute("data-budget-cat"));
      });
    });

    setActiveBudgetCategory(categories[0]);
  }

  function setActiveBudgetCategory(category, preferredOption) {
    const budgetCfg = data.budgetOptions || {};
    const optionsMap = budgetCfg.optionsByCategory || {};
    if (!category || !optionsMap[category]) return;

    activeCategory = category;

    const hiddenCat = document.getElementById("categoria");
    if (hiddenCat) hiddenCat.value = category;

    const tabsHost = document.getElementById("budget-cat-tabs");
    if (tabsHost) {
      tabsHost.querySelectorAll("[data-budget-cat]").forEach((btn) => {
        const isActive = btn.getAttribute("data-budget-cat") === category;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", isActive ? "true" : "false");
      });
    }

    const selectEl = document.getElementById("servicio");
    if (selectEl) {
      const options = optionsMap[category] || [];
      selectEl.innerHTML = options
        .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
        .join("");

      if (preferredOption && options.includes(preferredOption)) {
        selectEl.value = preferredOption;
      }
    }
  }

  function goToBudgetWithPrefill(category, optionValue, messagePrefix) {
    if (category) {
      setActiveBudgetCategory(category, optionValue);
    }

    const msgEl = document.getElementById("mensaje");
    const nameEl = document.getElementById("nombre");
    const cardEl = document.getElementById("contact-form-card");

    if (msgEl && messagePrefix && !msgEl.value.trim()) {
      msgEl.value = messagePrefix;
    }

    scrollToSection("#presupuesto");

    if (cardEl) {
      cardEl.classList.add("is-highlighted");
      setTimeout(() => {
        cardEl.classList.remove("is-highlighted");
      }, 1500);
    }

    setTimeout(() => {
      if (nameEl) nameEl.focus({ preventScroll: true });
    }, 450);
  }

  function bindGlobalTriggers() {
    document.addEventListener("click", (event) => {
      const projectCard = event.target.closest("[data-open-project-index]");
      if (projectCard) {
        const idx = Number(projectCard.getAttribute("data-open-project-index"));
        if (!Number.isNaN(idx)) {
          openProjectModal(idx, projectCard);
        }
        return;
      }

      const serviceBtn = event.target.closest("[data-open-service]");
      if (serviceBtn) {
        openServiceModal(serviceBtn.getAttribute("data-open-service"), serviceBtn);
        return;
      }

      const prefillBtn = event.target.closest("[data-prefill-category]");
      if (prefillBtn) {
        const cat = prefillBtn.getAttribute("data-prefill-category");
        const opt = prefillBtn.getAttribute("data-prefill-option");
        const msg = prefillBtn.getAttribute("data-prefill-message") || "";
        goToBudgetWithPrefill(cat, opt, msg);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const projectCard = event.target.closest("[data-open-project-index]");
      if (!projectCard) return;
      event.preventDefault();
      const idx = Number(projectCard.getAttribute("data-open-project-index"));
      if (!Number.isNaN(idx)) {
        openProjectModal(idx, projectCard);
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. MODAL DE DETALLE POR ÁREA BASE
     -------------------------------------------------------------------------- */
  function openModalElement(modalId, triggerEl) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    lastFocusedEl = triggerEl || document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
    const closeBtn = modal.querySelector(".modal__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModalElement(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lenis) lenis.start();
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus({ preventScroll: true });
      lastFocusedEl = null;
    }
  }

  function findServiceById(serviceId) {
    const areas = Array.isArray(data.baseAreas) ? data.baseAreas : [];
    return areas.find((item) => item.id === serviceId) || null;
  }

  function openServiceModal(serviceId, triggerEl) {
    const service = findServiceById(serviceId);
    if (!service) return;

    activeService = service;

    const eyebrowEl = document.getElementById("service-modal-eyebrow");
    const titleEl = document.getElementById("service-modal-title");
    const imgEl = document.getElementById("service-modal-img");
    const descEl = document.getElementById("service-modal-desc");
    const listEl = document.getElementById("service-modal-list");

    if (eyebrowEl && service.eyebrow) eyebrowEl.textContent = service.eyebrow;
    if (titleEl) titleEl.textContent = service.title;
    if (imgEl) {
      imgEl.src = service.image;
      imgEl.alt = service.title;
    }
    if (descEl) descEl.textContent = service.modalDescription;
    if (listEl) {
      listEl.innerHTML = (service.deliverables || [])
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");
    }

    openModalElement("service-modal", triggerEl);
  }

  function updateProjectModalView() {
    if (!activeProjectList.length) return;
    const total = activeProjectList.length;
    activeProjectIndex = ((activeProjectIndex % total) + total) % total;
    const project = activeProjectList[activeProjectIndex];
    if (!project) return;

    const imgEl = document.getElementById("project-modal-img");
    const typeEl = document.getElementById("project-modal-type");
    const counterEl = document.getElementById("project-modal-counter");
    const titleEl = document.getElementById("project-modal-title");
    const descEl = document.getElementById("project-modal-desc");

    if (imgEl) {
      imgEl.src = project.image;
      imgEl.alt = project.title;
    }
    if (typeEl) typeEl.textContent = project.type || "Proyecto";
    if (counterEl) {
      counterEl.textContent = `${String(activeProjectIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
    if (titleEl) titleEl.textContent = project.title || "";
    if (descEl) descEl.textContent = project.description || "";
  }

  function openProjectModal(index, triggerEl) {
    if (!activeProjectList.length) return;
    activeProjectIndex = index;
    updateProjectModalView();
    openModalElement("project-modal", triggerEl);
  }

  function setupModals() {
    document.querySelectorAll("[data-close-modal]").forEach((node) => {
      node.addEventListener("click", () => {
        closeModalElement(node.getAttribute("data-close-modal"));
      });
    });

    const serviceCta = document.getElementById("service-modal-cta");
    if (serviceCta) {
      serviceCta.addEventListener("click", () => {
        const chosen = activeService;
        closeModalElement("service-modal");
        if (chosen) {
          goToBudgetWithPrefill(
            chosen.category,
            chosen.option,
            `Hola AML, quiero evaluar un proyecto en ${chosen.category} (${chosen.title}). `
          );
        }
      });
    }

    const prevBtn = document.getElementById("project-modal-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        activeProjectIndex -= 1;
        updateProjectModalView();
      });
    }

    const nextBtn = document.getElementById("project-modal-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        activeProjectIndex += 1;
        updateProjectModalView();
      });
    }

    const projectCta = document.getElementById("project-modal-cta");
    if (projectCta) {
      projectCta.addEventListener("click", () => {
        const chosen = activeProjectList[activeProjectIndex];
        closeModalElement("project-modal");
        if (chosen) {
          goToBudgetWithPrefill(
            chosen.category,
            chosen.option,
            `Hola, me interesa cotizar un proyecto similar a "${chosen.title}" (${chosen.type}). `
          );
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      const projectModal = document.getElementById("project-modal");
      const isProjectModalOpen = projectModal && !projectModal.hidden;

      if (event.key === "Escape") {
        closeModalElement("service-modal");
        closeModalElement("project-modal");
        closeMobileDrawer();
      } else if (isProjectModalOpen && event.key === "ArrowLeft") {
        event.preventDefault();
        activeProjectIndex -= 1;
        updateProjectModalView();
      } else if (isProjectModalOpen && event.key === "ArrowRight") {
        event.preventDefault();
        activeProjectIndex += 1;
        updateProjectModalView();
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. HEADER ADAPTATIVO SOBRE HERO + MENÚ MÓVIL + ANCLAS SUAVES
     -------------------------------------------------------------------------- */
  function updateHeaderScrollState() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const heroEl = document.querySelector(".hero-section");
    const threshold = heroEl ? Math.max(40, heroEl.offsetHeight - 84) : 16;
    header.classList.toggle("is-scrolled", window.scrollY >= threshold);
  }

  function setupNavigation() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");

    updateHeaderScrollState();
    window.addEventListener("scroll", updateHeaderScrollState, { passive: true });
    window.addEventListener("resize", updateHeaderScrollState, { passive: true });

    if (menuToggle && drawer) {
      menuToggle.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        drawer.setAttribute("aria-hidden", String(!isOpen));
        if (header) header.classList.toggle("is-drawer-open", isOpen);
        document.body.style.overflow = isOpen ? "hidden" : "";
        if (lenis) {
          if (isOpen) lenis.stop();
          else lenis.start();
        }
      });

      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          closeMobileDrawer();
        });
      });
    }

    document.addEventListener("click", (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      if (hash !== "#inicio" && hash !== "#top" && !document.querySelector(hash)) return;
      event.preventDefault();
      closeMobileDrawer();

      const highlightId = anchor.getAttribute("data-highlight-card");
      const scrollTarget =
        highlightId && window.innerWidth > 768 ? "#areas" : hash;
      scrollToSection(scrollTarget);

      if (highlightId) {
        const cardEl = document.getElementById(`card-${highlightId}`);
        if (cardEl) {
          cardEl.classList.add("is-highlighted");
          setTimeout(() => {
            cardEl.classList.remove("is-highlighted");
          }, 1600);
        }
      }
    });
  }

  function closeMobileDrawer() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!menuToggle || !drawer || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    drawer.setAttribute("aria-hidden", "true");
    if (header) header.classList.remove("is-drawer-open");
    document.body.style.overflow = "";
    if (lenis) lenis.start();
  }

  /* --------------------------------------------------------------------------
     6. FORMULARIO DE EVALUACIÓN Y PRESUPUESTO (WHATSAPP + EMAIL)
     -------------------------------------------------------------------------- */
  function setupContactForm() {
    const form = document.getElementById("contact-form");
    const emailBtn = document.getElementById("send-email-btn");
    const feedbackEl = document.getElementById("form-feedback");
    if (!form) return;

    function clearErrors() {
      form.querySelectorAll(".form-error").forEach((node) => {
        node.textContent = "";
      });
      if (feedbackEl) {
        feedbackEl.hidden = true;
        feedbackEl.textContent = "";
      }
    }

    function setFieldError(fieldName, message) {
      const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
      if (errorEl) errorEl.textContent = message;
    }

    function validateAndGetValues() {
      clearErrors();
      const categoria = (form.categoria && form.categoria.value.trim()) || activeCategory;
      const nombre = form.nombre.value.trim();
      const telefono = form.telefono.value.trim();
      const servicio = form.servicio.value.trim();
      const zona = form.zona.value.trim();
      const email = form.email ? form.email.value.trim() : "";
      const mensaje = form.mensaje.value.trim();

      let isValid = true;

      if (nombre.length < 2) {
        setFieldError("nombre", "Ingresa tu nombre y apellido.");
        isValid = false;
      }
      if (telefono.length < 6) {
        setFieldError("telefono", "Ingresa un teléfono o WhatsApp válido.");
        isValid = false;
      }
      if (!servicio) {
        setFieldError("servicio", "Selecciona el servicio o trámite a evaluar.");
        isValid = false;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError("email", "Ingresa un correo electrónico válido.");
        isValid = false;
      }
      if (mensaje.length < 10) {
        setFieldError("mensaje", "Cuéntanos brevemente tu caso (mínimo 10 caracteres).");
        isValid = false;
      }

      if (!isValid) return null;
      return { categoria, nombre, telefono, servicio, zona, email, mensaje };
    }

    function buildMessageText(values) {
      const lines = [
        `Hola ${studio.name || "AML"}, solicito evaluación previa desde la web.`,
        `• Área: ${values.categoria}`,
        `• Servicio / Trámite: ${values.servicio}`,
        `• Nombre: ${values.nombre}`,
        `• Teléfono: ${values.telefono}`
      ];
      if (values.zona) lines.push(`• Comuna / Sector: ${values.zona}`);
      if (values.email) lines.push(`• Correo: ${values.email}`);
      lines.push(`• Caso: ${values.mensaje}`);
      return lines.join("\n");
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const values = validateAndGetValues();
      if (!values) return;

      const text = encodeURIComponent(buildMessageText(values));
      const waNumber = String(studio.whatsappNumber || "56998273635").replace(/[^\d]/g, "");
      const url = `https://wa.me/${waNumber}?text=${text}`;

      window.open(url, "_blank", "noopener");
      trackLeadEvent("generate_lead", analytics.googleAdsFormLabel, {
        method: "whatsapp",
        category: values.categoria
      });

      if (feedbackEl) {
        feedbackEl.textContent =
          "Se abrió WhatsApp con el resumen de tu caso listo para enviar. Si no se abrió automáticamente, utiliza los datos de contacto.";
        feedbackEl.hidden = false;
      }
    });

    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        const values = validateAndGetValues();
        if (!values) return;

        const subject = encodeURIComponent(
          `Evaluación AML — ${values.categoria}: ${values.servicio}`
        );
        const body = encodeURIComponent(buildMessageText(values));
        const targetEmail = studio.email || "amarq.arquitecto@gmail.com";
        window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
        trackLeadEvent("generate_lead", analytics.googleAdsFormLabel, {
          method: "email",
          category: values.categoria
        });

        if (feedbackEl) {
          feedbackEl.textContent =
            "Se abrió tu aplicación de correo con los antecedentes de tu consulta listos para enviar.";
          feedbackEl.hidden = false;
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     7. ANIMACIONES DEL HERO (V2) + MOVIMIENTO EN SCROLL (LENIS + GSAP)
     -------------------------------------------------------------------------- */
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

    childNodes.forEach((node) => {
      if (node.nodeType === Node.ELEMENT_NODE && node.tagName === "BR") {
        element.appendChild(document.createElement("br"));
        return;
      }
      const text = node.textContent || "";
      const parts = text.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          element.appendChild(document.createTextNode(" "));
          return;
        }
        const wordWrap = el("span", "split-word");
        wordWrap.setAttribute("aria-hidden", "true");
        Array.from(part).forEach((ch) => {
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

  function initHeroTextReveals() {
    const targets = Array.from(document.querySelectorAll("[data-reveal-01]"));
    if (!targets.length || !window.gsap) return;

    window.gsap.set(targets, { visibility: "visible" });

    targets.forEach((node) => {
      const chars = splitElementToChars(node);
      if (!chars.length) return;
      window.gsap.from(chars, {
        yPercent: 110,
        duration: 1.0,
        stagger: 0.018,
        ease: "expo.out",
        immediateRender: true
      });
    });
  }

  function initHoverReveals() {
    if (prefersReduced || !window.gsap) return;
    document.querySelectorAll("[data-hover-reveal]").forEach((node) => {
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
      Array.from(text).forEach((ch) => {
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

      const triggerTarget = node.closest("a") || node;
      triggerTarget.addEventListener("mouseenter", () => {
        window.gsap.to(chars1, {
          yPercent: -110,
          duration: 0.38,
          stagger: 0.018,
          ease: "power3.out",
          overwrite: "auto"
        });
        window.gsap.to(chars2, {
          yPercent: 0,
          duration: 0.38,
          stagger: 0.018,
          ease: "power3.out",
          overwrite: "auto"
        });
      });

      triggerTarget.addEventListener("mouseleave", () => {
        window.gsap.to(chars1, {
          yPercent: 0,
          duration: 0.32,
          stagger: 0.014,
          ease: "power3.out",
          overwrite: "auto"
        });
        window.gsap.to(chars2, {
          yPercent: 110,
          duration: 0.32,
          stagger: 0.014,
          ease: "power3.out",
          overwrite: "auto"
        });
      });
    });
  }

  function playHeroEntrance() {
    if (!window.gsap) return;
    window.gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".hero-image", { scale: 1.08, duration: 1.9, ease: "power2.out" }, 0)
      .from(".hero-meta-inner", { y: 14, opacity: 0, duration: 0.7 }, 0.4)
      .from(".hero-bottom-inner", { y: 14, opacity: 0, duration: 0.7 }, 0.48);
  }

  function initHeroExit() {
    const pageContent = document.getElementById("page-content");
    const heroImageWrap = document.querySelector(".hero-image-wrap");
    const heroContent = document.querySelector(".hero-content");
    if (!pageContent || !window.gsap || !window.ScrollTrigger) return;

    const tl = window.gsap.timeline({
      scrollTrigger: {
        trigger: pageContent,
        start: "top bottom",
        end: "top top",
        scrub: 0.7,
        invalidateOnRefresh: true
      }
    });

    if (heroImageWrap) tl.to(heroImageWrap, { scale: 1.12, ease: "none" }, 0);
    if (heroContent) tl.to(heroContent, { y: -80, opacity: 0, ease: "power2.in", duration: 0.5 }, 0);
  }

  function setupScrollMotion() {
    const hasGsap = !!(window.gsap && window.ScrollTrigger);

    if (prefersReduced) return;

    if (!hasGsap) {
      document.documentElement.classList.add("js-fallback-reveal");
      const items = document.querySelectorAll(".reveal");
      if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.1 }
        );
        items.forEach((node) => obs.observe(node));
      } else {
        items.forEach((node) => node.classList.add("is-visible"));
      }
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add("js-gsap-ready");

    // 1. Lenis smooth scroll sincronizado con ScrollTrigger
    if (typeof window.Lenis === "function") {
      lenis = new window.Lenis({
        duration: 1.05,
        smoothWheel: true
      });

      lenis.on("scroll", () => {
        ScrollTrigger.update();
        updateHeaderScrollState();
      });

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    // 2. Barra superior hairline de progreso
    const progressEl = document.getElementById("scroll-progress");
    if (progressEl) {
      gsap.to(progressEl, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.15
        }
      });
    }

    // 3. Hero V2 entrada + salida sticky al deslizar el contenido
    initHeroTextReveals();
    initHoverReveals();
    playHeroEntrance();
    initHeroExit();

    // 4. Parallax sutil en imágenes de tarjetas
    document.querySelectorAll(".page-content .parallax-img").forEach((img) => {
      const wrap = img.parentElement;
      if (!wrap) return;
      gsap.fromTo(
        img,
        { yPercent: -6, scale: 1.12 },
        {
          yPercent: 6,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    });

    // 5. Revelados escalonados al hacer scroll
    document.querySelectorAll(".page-content .section-header").forEach((header) => {
      gsap.from(header, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: header,
          start: "top 88%",
          once: true
        }
      });
    });

    const staggerGroups = [
      { parent: "#areas-grid", child: ".service-card" },
      { parent: ".other-inquiry-bar", child: null },
      { parent: "#tramites-grid", child: ".tramite-card" },
      { parent: "#reviews-grid", child: ".review-card" },
      { parent: "#eval-pillars", child: ".eval-pillar" },
      { parent: "#presupuesto", child: ".contact-form-card" }
    ];

    staggerGroups.forEach((group) => {
      const host = document.querySelector(group.parent);
      if (!host) return;
      const targets = group.child ? host.querySelectorAll(group.child) : [host];
      if (!targets.length) return;

      gsap.from(targets, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: host,
          start: "top 86%",
          once: true
        }
      });
    });

    // 6. Indicador de sección activa en la navegación
    const navSections = [
      "#areas",
      "#tramites-municipales"
    ];

    navSections.forEach((selector) => {
      const section = document.querySelector(selector);
      const navLink = document.querySelector(`.main-nav a[href="${selector}"]`);
      if (!section || !navLink) return;

      ScrollTrigger.create({
        trigger: section,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => {
          navLink.classList.toggle("is-active", self.isActive);
        }
      });
    });

    window.addEventListener("load", () => {
      ScrollTrigger.refresh();
      updateHeaderScrollState();
    });
  }

  /* --------------------------------------------------------------------------
     8. SEGUIMIENTO DE CONVERSIONES (GOOGLE ADS / GA4) Y ATRIBUCIÓN UTM / GCLID
     -------------------------------------------------------------------------- */
  function captureAttributionParams() {
    try {
      const params = new URLSearchParams(window.location.search);
      const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"];
      const captured = {};
      keys.forEach((key) => {
        const val = params.get(key);
        if (val) captured[key] = val;
      });
      if (Object.keys(captured).length) {
        sessionStorage.setItem("amarq_attribution", JSON.stringify(captured));
      }
    } catch (_) {}
  }

  function getAttributionParams() {
    try {
      const raw = sessionStorage.getItem("amarq_attribution");
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function initAnalyticsTags() {
    const adsId = String(analytics.googleAdsId || "").trim();
    const ga4Id = String(analytics.ga4Id || "").trim();
    const primaryId = adsId || ga4Id;
    if (!primaryId) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    if (adsId) window.gtag("config", adsId);
    if (ga4Id) window.gtag("config", ga4Id);

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryId)}`;
    document.head.appendChild(script);
  }

  function trackLeadEvent(eventName, adsLabel, extraParams) {
    if (typeof window.gtag !== "function") return;
    const attribution = getAttributionParams();
    const payload = Object.assign({}, attribution, extraParams || {});
    window.gtag("event", eventName, payload);

    const adsId = String(analytics.googleAdsId || "").trim();
    const cleanLabel = String(adsLabel || "").trim();
    if (adsId && cleanLabel) {
      window.gtag("event", "conversion", {
        send_to: `${adsId}/${cleanLabel}`
      });
    }
  }

  function setupAnalyticsAndTracking() {
    captureAttributionParams();
    initAnalyticsTags();

    document.addEventListener("click", (event) => {
      if (event.target.closest('[data-site="wa-link"]')) {
        trackLeadEvent("whatsapp_click", analytics.googleAdsWhatsappLabel, {
          source: "direct_whatsapp"
        });
      } else if (event.target.closest('[data-site="email-link"]')) {
        trackLeadEvent("email_click", "", {
          source: "direct_email"
        });
      }
    });
  }

  /* --------------------------------------------------------------------------
     INICIALIZACIÓN GENERAL
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateStudioData();
    hydrateHeroData();
    renderBaseAreas();
    renderTramites();
    renderProjects();
    renderReviews();
    renderEvalPillars();
    renderCategoryTabs();
    bindGlobalTriggers();
    setupModals();
    setupNavigation();
    setupContactForm();
    setupAnalyticsAndTracking();
    setupScrollMotion();
  });
})();
