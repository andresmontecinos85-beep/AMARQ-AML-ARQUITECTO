(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const studio = data.studio || {};
  let activeServiceTitle = "";
  let activeProject = null;
  let lastFocusedEl = null;

  /* --------------------------------------------------------------------------
     1. HIDRATAR DATOS DEL ESTUDIO EN TODO EL SITIO
     -------------------------------------------------------------------------- */
  function hydrateStudioData() {
    const textMap = {
      name: studio.name,
      subtitle: studio.subtitle,
      phoneDisplay: studio.phoneDisplay,
      email: studio.email,
      instagramHandle: studio.instagramHandle,
      hours: studio.hours,
      locationSummary: studio.locationSummary,
      licenseNote: studio.licenseNote,
      heroCaption: studio.heroCaption
    };

    Object.keys(textMap).forEach((key) => {
      if (!textMap[key]) return;
      document.querySelectorAll(`[data-site="${key}"]`).forEach((el) => {
        el.textContent = textMap[key];
      });
    });

    const waHref = `https://wa.me/${studio.whatsappNumber || ""}`;
    document.querySelectorAll('[data-site="wa-link"]').forEach((el) => {
      el.setAttribute("href", waHref);
    });

    const cleanPhone = (studio.phoneDisplay || "").replace(/[^\d+]/g, "");
    document.querySelectorAll('[data-site="phone-link"]').forEach((el) => {
      if (cleanPhone) el.setAttribute("href", `tel:${cleanPhone}`);
    });

    document.querySelectorAll('[data-site="email-link"]').forEach((el) => {
      if (studio.email) el.setAttribute("href", `mailto:${studio.email}`);
    });

    document.querySelectorAll('[data-site="instagram-link"]').forEach((el) => {
      if (studio.instagramUrl) el.setAttribute("href", studio.instagramUrl);
    });

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* --------------------------------------------------------------------------
     2. RENDERIZADO DE SECCIONES DESDE SITE_DATA
     -------------------------------------------------------------------------- */
  function renderProcess() {
    const container = document.getElementById("process-grid");
    if (!container || !Array.isArray(data.process)) return;

    container.innerHTML = data.process
      .map(
        (item) => `
        <article class="process-step reveal">
          <span class="process-step__num">${escapeHtml(item.step)}</span>
          <h3 class="process-step__title">${escapeHtml(item.title)}</h3>
          <p class="process-step__desc">${escapeHtml(item.description)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderServices() {
    const container = document.getElementById("services-grid");
    if (!container || !Array.isArray(data.services)) return;

    const cardsHtml = data.services
      .map(
        (service) => `
        <article class="service-card reveal">
          <div class="service-card__media">
            <img src="${escapeHtml(service.image)}" alt="${escapeHtml(service.title)}" loading="lazy">
          </div>
          <div class="service-card__body">
            <h3 class="service-card__title">${escapeHtml(service.title)}</h3>
            <p class="service-card__summary">${escapeHtml(service.shortSummary)}</p>
            <ul class="service-card__list">
              ${(service.highlights || [])
                .map((point) => `<li>${escapeHtml(point)}</li>`)
                .join("")}
            </ul>
            <div class="service-card__footer">
              <button type="button" class="text-link" data-open-service="${escapeHtml(service.id)}">
                Ver alcance y detalles →
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    // Sexta tarjeta para mantener la grilla simétrica 3x2
    const ctaCardHtml = `
      <article class="service-card service-card--cta reveal">
        <div>
          <span class="eyebrow">Asesoramiento previo</span>
          <h3 class="service-card__title">¿Tenés otra consulta técnica o necesitás evaluar un inmueble?</h3>
          <p>
            También realizamos informes de factibilidad antes de comprar o alquilar, reformas parciales y dirección de obra por etapas.
          </p>
        </div>
        <div>
          <a href="#contacto" class="btn btn--primary">Hacer una consulta directa</a>
        </div>
      </article>
    `;

    container.innerHTML = cardsHtml + ctaCardHtml;

    container.querySelectorAll("[data-open-service]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openServiceModal(btn.getAttribute("data-open-service"), btn);
      });
    });
  }

  function renderProjects(filterCategory) {
    const container = document.getElementById("projects-grid");
    if (!container || !Array.isArray(data.projects)) return;

    const filtered =
      !filterCategory || filterCategory === "all"
        ? data.projects
        : data.projects.filter((project) => project.category === filterCategory);

    container.innerHTML = filtered
      .map(
        (project) => `
        <article class="project-card reveal is-visible">
          <div class="project-card__media">
            <img src="${escapeHtml(project.coverImage)}" alt="${escapeHtml(project.title)}" loading="lazy">
            <span class="project-card__tag">${escapeHtml(project.categoryLabel)}</span>
          </div>
          <div class="project-card__body">
            <div class="project-card__meta">
              <span>${escapeHtml(project.location)}</span>
              <span>·</span>
              <span>${escapeHtml(project.area)}</span>
              <span>·</span>
              <span>${escapeHtml(project.duration)}</span>
            </div>
            <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
            <p class="project-card__summary">${escapeHtml(project.summary)}</p>
            <div class="project-card__footer">
              <span class="project-card__stages-hint">${(project.stages || []).length} etapas documentadas</span>
              <button type="button" class="text-link" data-open-project="${escapeHtml(project.id)}">
                Ver etapa por etapa →
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    container.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectModal(btn.getAttribute("data-open-project"), btn);
      });
    });
  }

  function renderPillars() {
    const container = document.getElementById("pillars-grid");
    if (!container || !Array.isArray(data.pillars)) return;

    container.innerHTML = data.pillars
      .map(
        (pillar) => `
        <article class="pillar-card reveal">
          <h3 class="pillar-card__title">${escapeHtml(pillar.title)}</h3>
          <p class="pillar-card__desc">${escapeHtml(pillar.description)}</p>
        </article>
      `
      )
      .join("");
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

  function renderZones() {
    const container = document.getElementById("zones-grid");
    if (!container || !Array.isArray(data.zones)) return;

    container.innerHTML = data.zones
      .map(
        (zone) => `
        <div class="zone-item reveal">
          <span class="zone-item__dot" aria-hidden="true"></span>
          <span>${escapeHtml(zone)}</span>
        </div>
      `
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     3. FILTROS DE PROYECTOS
     -------------------------------------------------------------------------- */
  function setupProjectFilters() {
    const filterBar = document.getElementById("project-filters");
    if (!filterBar) return;

    const buttons = filterBar.querySelectorAll("[data-filter]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        renderProjects(btn.getAttribute("data-filter"));
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. MODALES (SERVICIOS Y CASOS DE ESTUDIO POR ETAPAS)
     -------------------------------------------------------------------------- */
  function openModalElement(modalId, triggerEl) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    lastFocusedEl = triggerEl || document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModalElement(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function openServiceModal(serviceId, triggerEl) {
    const service = (data.services || []).find((s) => s.id === serviceId);
    if (!service) return;

    activeServiceTitle = service.title;

    const titleEl = document.getElementById("service-modal-title");
    const imgEl = document.getElementById("service-modal-img");
    const descEl = document.getElementById("service-modal-desc");
    const listEl = document.getElementById("service-modal-list");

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

  function openProjectModal(projectId, triggerEl) {
    const project = (data.projects || []).find((p) => p.id === projectId);
    if (!project) return;

    activeProject = project;

    const catEl = document.getElementById("project-modal-category");
    const titleEl = document.getElementById("project-modal-title");
    const metaEl = document.getElementById("project-modal-meta");
    const tabsEl = document.getElementById("project-stage-tabs");

    if (catEl) catEl.textContent = project.categoryLabel;
    if (titleEl) titleEl.textContent = project.title;
    if (metaEl) {
      metaEl.textContent = `${project.location} · ${project.area} · ${project.duration} · ${project.year}`;
    }

    if (tabsEl && Array.isArray(project.stages)) {
      tabsEl.innerHTML = project.stages
        .map(
          (stage, index) => `
          <button
            type="button"
            class="stage-tab ${index === 0 ? "is-active" : ""}"
            role="tab"
            aria-selected="${index === 0 ? "true" : "false"}"
            data-stage-index="${index}"
          >
            <span class="stage-tab__num">Etapa ${escapeHtml(stage.step)}</span>
            <span class="stage-tab__label">${escapeHtml(stage.label)}</span>
          </button>
        `
        )
        .join("");

      tabsEl.querySelectorAll("[data-stage-index]").forEach((tabBtn) => {
        tabBtn.addEventListener("click", () => {
          const idx = Number(tabBtn.getAttribute("data-stage-index"));
          setProjectStage(idx);
        });
      });

      setProjectStage(0);
    }

    openModalElement("project-modal", triggerEl);
  }

  function setProjectStage(index) {
    if (!activeProject || !Array.isArray(activeProject.stages)) return;
    const stage = activeProject.stages[index];
    if (!stage) return;

    const tabsEl = document.getElementById("project-stage-tabs");
    if (tabsEl) {
      tabsEl.querySelectorAll(".stage-tab").forEach((tab, i) => {
        const isActive = i === index;
        tab.classList.toggle("is-active", isActive);
        tab.setAttribute("aria-selected", isActive ? "true" : "false");
      });
    }

    const imgEl = document.getElementById("project-stage-img");
    const titleEl = document.getElementById("project-stage-title");
    const descEl = document.getElementById("project-stage-desc");

    if (imgEl) {
      imgEl.src = stage.image;
      imgEl.alt = `${activeProject.title} — ${stage.label}`;
    }
    if (titleEl) titleEl.textContent = `Etapa ${stage.step}: ${stage.label}`;
    if (descEl) descEl.textContent = stage.description;
  }

  function goToContactWithPrefill(serviceValue, messagePrefix) {
    const selectEl = document.getElementById("servicio");
    const msgEl = document.getElementById("mensaje");
    const contactSection = document.getElementById("contacto");

    if (selectEl && serviceValue) {
      const optionExists = Array.from(selectEl.options).some(
        (opt) => opt.value === serviceValue
      );
      if (optionExists) {
        selectEl.value = serviceValue;
      }
    }

    if (msgEl && messagePrefix && !msgEl.value.trim()) {
      msgEl.value = messagePrefix;
    }

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }

    setTimeout(() => {
      if (msgEl) msgEl.focus();
    }, 350);
  }

  function setupModals() {
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => {
        closeModalElement(el.getAttribute("data-close-modal"));
      });
    });

    const serviceCta = document.getElementById("service-modal-cta");
    if (serviceCta) {
      serviceCta.addEventListener("click", () => {
        const chosen = activeServiceTitle;
        closeModalElement("service-modal");
        goToContactWithPrefill(
          chosen,
          `Hola, quisiera consultar por el servicio de ${chosen}. `
        );
      });
    }

    const projectCta = document.getElementById("project-modal-cta");
    if (projectCta) {
      projectCta.addEventListener("click", () => {
        const project = activeProject;
        closeModalElement("project-modal");
        if (project) {
          goToContactWithPrefill(
            project.categoryLabel,
            `Hola, vi el proyecto "${project.title}" y me gustaría consultar por un trabajo similar. `
          );
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeModalElement("service-modal");
        closeModalElement("project-modal");
        closeMobileDrawer();
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. HEADER STICKY Y MENÚ MÓVIL
     -------------------------------------------------------------------------- */
  function setupNavigation() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");

    window.addEventListener(
      "scroll",
      () => {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    if (menuToggle && drawer) {
      menuToggle.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        drawer.setAttribute("aria-hidden", String(!isOpen));
        document.body.style.overflow = isOpen ? "hidden" : "";
      });

      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          closeMobileDrawer();
        });
      });
    }
  }

  function closeMobileDrawer() {
    const menuToggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!menuToggle || !drawer || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* --------------------------------------------------------------------------
     6. FORMULARIO DE CONTACTO (WHATSAPP + EMAIL)
     -------------------------------------------------------------------------- */
  function setupContactForm() {
    const form = document.getElementById("contact-form");
    const emailBtn = document.getElementById("send-email-btn");
    const feedbackEl = document.getElementById("form-feedback");
    if (!form) return;

    function clearErrors() {
      form.querySelectorAll(".form-error").forEach((el) => {
        el.textContent = "";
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
      const nombre = form.nombre.value.trim();
      const telefono = form.telefono.value.trim();
      const servicio = form.servicio.value.trim();
      const zona = form.zona.value.trim();
      const mensaje = form.mensaje.value.trim();

      let isValid = true;

      if (nombre.length < 2) {
        setFieldError("nombre", "Ingresá tu nombre y apellido.");
        isValid = false;
      }
      if (telefono.length < 6) {
        setFieldError("telefono", "Ingresá un teléfono o WhatsApp válido.");
        isValid = false;
      }
      if (!servicio) {
        setFieldError("servicio", "Seleccioná un tipo de trabajo.");
        isValid = false;
      }
      if (mensaje.length < 10) {
        setFieldError("mensaje", "Contanos brevemente qué necesitás (mínimo 10 caracteres).");
        isValid = false;
      }

      if (!isValid) return null;
      return { nombre, telefono, servicio, zona, mensaje };
    }

    function buildMessageText(values) {
      const lines = [
        `Hola, te escribo desde la web de ${studio.name || "Arquitectura"}.`,
        `• Nombre: ${values.nombre}`,
        `• Teléfono: ${values.telefono}`,
        `• Servicio: ${values.servicio}`
      ];
      if (values.zona) {
        lines.push(`• Zona / Barrio: ${values.zona}`);
      }
      lines.push(`• Consulta: ${values.mensaje}`);
      return lines.join("\n");
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const values = validateAndGetValues();
      if (!values) return;

      const text = encodeURIComponent(buildMessageText(values));
      const waNumber = studio.whatsappNumber || "5491100000000";
      const url = `https://wa.me/${waNumber}?text=${text}`;

      window.open(url, "_blank", "noopener");

      if (feedbackEl) {
        feedbackEl.textContent =
          "Se abrió WhatsApp con tu consulta prearmada. Si no se abrió automáticamente, podés escribirnos usando los datos de contacto.";
        feedbackEl.hidden = false;
      }
    });

    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        const values = validateAndGetValues();
        if (!values) return;

        const subject = encodeURIComponent(
          `Consulta de arquitectura: ${values.servicio} — ${values.nombre}`
        );
        const body = encodeURIComponent(buildMessageText(values));
        const targetEmail = studio.email || "contacto@tu-estudio.com";
        window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;

        if (feedbackEl) {
          feedbackEl.textContent =
            "Se abrió tu aplicación de correo con el detalle de la consulta listo para enviar.";
          feedbackEl.hidden = false;
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     7. ANIMACIONES SUTILES DE APARICIÓN
     -------------------------------------------------------------------------- */
  function setupRevealAnimations() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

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
      { threshold: 0.1 }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
     UTILIDAD
     -------------------------------------------------------------------------- */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* --------------------------------------------------------------------------
     INICIALIZACIÓN
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateStudioData();
    renderProcess();
    renderServices();
    renderProjects("all");
    renderPillars();
    renderReviews();
    renderZones();
    setupProjectFilters();
    setupModals();
    setupNavigation();
    setupContactForm();
    setupRevealAnimations();
  });
})();
