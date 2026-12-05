/**
 * ============================================================================
 * ARCHIVO DE DATOS EDITABLES DEL SITIO — AML
 * ============================================================================
 * Modifica tus datos, textos, imágenes y enlaces directamente aquí.
 * Al guardar y recargar index.html en el navegador, todo se actualiza solo.
 */

window.SITE_DATA = {
  // 1. DATOS DEL ESTUDIO Y CONTACTO
  studio: {
    brandMark: "AML",
    footerMark: "AML",
    name: "AML Arquitectura",
    phoneDisplay: "+56 9 0000 0000",
    // Número para enlaces de WhatsApp (código de país + número, sin '+' ni espacios)
    whatsappNumber: "56900000000",
    email: "contacto@aml-arquitectura.com",
    instagramHandle: "@aml.arquitectura",
    instagramUrl: "https://instagram.com/",
    websiteUrl: "https://instagram.com/",
    licenseNote: "Arquitectura · Trámites Municipales · Construcción",
    availabilityText: "Evaluaciones y presupuestos 2026",
    availabilityBadge: "Evaluamos tu caso",
    tagline: "Proyecto, trámite y obra."
  },

  // 2. HERO PRINCIPAL
  hero: {
    image: "assets/img/hero-arquitectura.png",
    imageAlt: "Arquitectura residencial, trámites municipales y construcción AML",
    titleLines: ["Arquitectura,", "trámites y obra."],
    primaryCta: { label: "Evaluar mi caso", href: "#presupuesto" },
    secondaryCta: { label: "Ver servicios", href: "#arquitectura" },
    meta: ["Arquitectura", "Trámites Municipales", "Construcción", "Evaluación Previa"],
    quoteLines: [
      "Proyecto, regularización municipal y construcción en un solo lugar.",
      "Antes de presupuestar, evaluamos tu caso con claridad."
    ]
  },

  // 3. SLIDES DIVIDIDOS (#arquitectura: ARQUITECTURA / CONSTRUCCIÓN)
  residenceSlides: [
    {
      bg: "#181818",
      fg: "#FFFFFF",
      imageSide: "right",
      eyebrow: "ARQUITECTURA",
      lines: ["Proyecto", "o diseño."],
      copy: "Casa nueva, ampliación o remodelación, quinchos, terrazas, cubiertas, y +.",
      ctaLabel: "Cotizar arquitectura →",
      serviceCategory: "Arquitectura",
      serviceOption: "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +",
      image: {
        src: "assets/img/servicio-ampliacion.png",
        alt: "Proyecto de arquitectura y ampliación residencial"
      }
    },
    {
      bg: "#F5F5F3",
      fg: "#181818",
      imageSide: "left",
      eyebrow: "CONSTRUCCIÓN",
      lines: ["Construye", "tu idea."],
      copy: "Ejecutamos tu proyecto con planos claros y control técnico. ¿Otra consulta? Cuéntanos tu caso.",
      ctaLabel: "Cotizar construcción →",
      serviceCategory: "Construcción",
      serviceOption: "Construcción — Construye tu idea",
      secondaryCtaLabel: "Otra consulta →",
      secondaryCategory: "Otra consulta",
      secondaryOption: "Otra consulta — Cuéntanos tu caso",
      image: {
        src: "assets/img/servicio-construccion.png",
        alt: "Construcción de obra residencial"
      }
    }
  ],

  // 5. INTERLUDIO BLANCO
  interlude: {
    eyebrow: "AML · 3 ÁREAS",
    headingLines: ["Del proyecto al permiso,", "del plano a la obra."]
  },

  // 6. SHOWCASE DE LAS 3 ÁREAS (#areas)
  spacesShowcase: {
    heroEyebrow: "Servicios AML",
    heroLines: ["Tres áreas,", "un solo equipo."],
    counterLabel: "Áreas AML",
    rooms: [
      {
        eyebrow: "01 · Arquitectura",
        lines: ["Proyecto", "o diseño."],
        copy: "Casa nueva, ampliación o remodelación, quinchos, terrazas, cubiertas, y +.",
        details: "Casa nueva · Ampliación · Remodelación · Quinchos · Terrazas · Cubiertas",
        image: {
          src: "assets/img/servicio-quincho.png",
          alt: "Quincho, terraza y diseño arquitectónico",
          position: "50% 50%"
        }
      },
      {
        eyebrow: "02 · Trámites Municipales",
        lines: ["Permisos y", "regularización."],
        copy: "Ley del Mono (Ley 20.898), regularización de vivienda o ampliación, recepción definitiva, cambio de destino, fusión, subdivisión y loteo.",
        details: "Ley 20.898 · Recepción definitiva · Cambio de destino · Subdivisión · Loteo",
        image: {
          src: "assets/img/servicio-regularizacion.png",
          alt: "Planos y tramitación municipal",
          position: "50% 50%"
        }
      },
      {
        eyebrow: "03 · Construcción",
        lines: ["Construye", "tu idea."],
        copy: "Llevamos tu proyecto a obra con cubicación clara, dirección técnica y terminaciones cuidadas. Si tienes otra consulta, cuéntanos tu caso.",
        details: "Obra nueva · Ampliaciones · Quinchos · Terrazas · Otra consulta",
        image: {
          src: "assets/img/obra-proceso.png",
          alt: "Construcción de obra en ejecución",
          position: "50% 50%"
        }
      }
    ]
  },

  // 7. TRÁMITES MUNICIPALES Y ACCESOS RÁPIDOS (#tramites-municipales)
  tramites: {
    eyebrow: "TRÁMITES MUNICIPALES",
    title: "Gestión municipal y regularizaciones.",
    subtitle: "Selecciona el trámite que necesitas para pre-cargarlo en la evaluación previa.",
    items: [
      {
        num: "01",
        title: "Ley del Mono",
        description: "Regulariza tu vivienda o ampliación con la Ley 20.898",
        category: "Trámites Municipales",
        option: "Ley del Mono (Ley 20.898)"
      },
      {
        num: "02",
        title: "Regularizar mi casa o ampliación",
        description: "Evaluación de factibilidad y regularización de superficies construidas sin permiso.",
        category: "Trámites Municipales",
        option: "Regularizar mi casa o ampliación"
      },
      {
        num: "03",
        title: "Recepción definitiva o permiso",
        description: "Obra nueva o ampliación con permiso",
        category: "Trámites Municipales",
        option: "Recepción definitiva o permiso"
      },
      {
        num: "04",
        title: "Cambio de destino o local comercial",
        description: "De vivienda a local, oficina u otro uso",
        category: "Trámites Municipales",
        option: "Cambio de destino o local comercial"
      },
      {
        num: "05",
        title: "Fusión o subdivisión",
        description: "Unir o dividir un terreno",
        category: "Trámites Municipales",
        option: "Fusión o subdivisión"
      },
      {
        num: "06",
        title: "Loteo",
        description: "Dividir un terreno en varios lotes con urbanización",
        category: "Trámites Municipales",
        option: "Loteo"
      }
    ],
    quickLinks: [
      {
        tag: "Arquitectura",
        title: "Proyecto o diseño",
        description: "Casa nueva, ampliación o remodelación, quinchos, terrazas, cubiertas, y +",
        category: "Arquitectura",
        option: "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +"
      },
      {
        tag: "Construcción",
        title: "Construye tu idea.",
        description: "Ejecución de obra nueva, ampliaciones, quinchos, terrazas y remodelaciones.",
        category: "Construcción",
        option: "Construcción — Construye tu idea"
      },
      {
        tag: "Otra consulta",
        title: "Cuéntanos tu caso",
        description: "¿No encaja en una categoría exacta? Escríbenos y revisamos cómo ayudarte.",
        category: "Otra consulta",
        option: "Otra consulta — Cuéntanos tu caso"
      }
    ]
  },

  // 8. PORTAL EXPANSIVO (#proceso)
  tourPortal: {
    image: "assets/img/servicio-habilitacion.png",
    imageAlt: "Evaluación previa de proyectos, permisos y obras AML",
    eyebrow: "AML · Evaluación Previa",
    controls: [
      { keys: ["01"], label: "Factibilidad" },
      { keys: ["02"], label: "Ruta" },
      { keys: ["03"], label: "Presupuesto" }
    ],
    heading: "Evaluamos tu caso.",
    copy: "Antes de presupuestar revisamos la normativa aplicable, separamos lo que tiene permiso de lo que no y te entregamos una conclusión clara.",
    ctaLabel: "Ir al formulario →",
    ctaHref: "#presupuesto"
  },

  // 9. FORMULARIO PRESUPUESTO (#presupuesto)
  budgetForm: {
    eyebrow: "FORMULARIO PRESUPUESTO",
    title: "Antes de presupuestar, evaluamos tu caso",
    pillars: [
      {
        num: "01",
        title: "Factibilidad:",
        text: "qué procedimiento aplica y si tu propiedad se puede regularizar."
      },
      {
        num: "02",
        title: "Ruta:",
        text: "separamos lo que tiene permiso de lo que no, y lo antiguo de lo nuevo."
      },
      {
        num: "03",
        title: "Antecedentes mínimos:",
        text: "solo lo necesario para evaluar."
      },
      {
        num: "04",
        title: "Conclusión clara:",
        text: "favorable, con condiciones o desfavorable, y el presupuesto del trámite."
      }
    ],
    categories: ["Arquitectura", "Trámites Municipales", "Construcción", "Otra consulta"],
    optionsByCategory: {
      Arquitectura: [
        "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +"
      ],
      "Trámites Municipales": [
        "Ley del Mono (Ley 20.898)",
        "Regularizar mi casa o ampliación",
        "Recepción definitiva o permiso",
        "Cambio de destino o local comercial",
        "Fusión o subdivisión",
        "Loteo"
      ],
      Construcción: ["Construcción — Construye tu idea"],
      "Otra consulta": ["Otra consulta — Cuéntanos tu caso"]
    }
  },

  // 10. MODAL DE CONTACTO
  contact: {
    badge: "Evaluación previa y consultas",
    headingTop: "Cuéntanos tu caso.",
    headingBottom: "Te damos una ruta y conclusión clara.",
    description:
      "Arquitectura, trámites municipales (Ley del Mono, permisos, recepciones, cambio de destino, subdivisiones, loteos) y construcción.",
    cards: [
      {
        type: "whatsapp",
        label: "Arquitectura & Construcción",
        note: "Proyecto o diseño, ampliaciones, quinchos y terrazas",
        title: "Consultar por WhatsApp",
        message: "Hola AML, quiero evaluar un proyecto de arquitectura o construcción."
      },
      {
        type: "mailto",
        label: "Trámites Municipales & Regularizaciones",
        note: "Ley del Mono, permisos, recepciones, subdivisiones y loteos",
        title: "Enviar consulta por correo",
        subject: "Evaluación AML — Trámite Municipal / Presupuesto"
      }
    ]
  }
};
