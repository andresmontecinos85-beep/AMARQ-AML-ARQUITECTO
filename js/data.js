/**
 * ============================================================================
 * ARCHIVO DE DATOS EDITABLES DEL SITIO — AML
 * ============================================================================
 * Modifica tus datos, áreas base, trámites DOM, opiniones y formulario
 * directamente en este archivo. Al guardar y recargar index.html en el
 * navegador, todos los cambios se reflejan automáticamente.
 */

window.SITE_DATA = {
  // 1. DATOS DEL ESTUDIO Y CONTACTO
  studio: {
    name: "AML",
    fullName: "AML arquitectura",
    subtitle: "arquitectura",
    phoneDisplay: "+56 9 9827 3635",
    // Número para enlaces de WhatsApp (código de país + número, sin '+' ni espacios)
    whatsappNumber: "56998273635",
    whatsappDefaultMessage: "Hola, me gustaría hablar con un arquitecto para evaluar mi proyecto.",
    email: "amarq.arquitecto@gmail.com",
    instagramHandle: "@aml.arquitectura",
    instagramUrl: "https://instagram.com/",
    hours: "Lunes a Viernes · 9:00 a 18:30 hrs",
    locationSummary: "Visitas técnicas a terreno y evaluación previa online",
    licenseNote: "AML arquitectura"
  },

  // 2. HERO FULLSCREEN STICKY (VERSIÓN 2)
  hero: {
    image: "assets/img/hero-moderno.jpg",
    imageAlt: "Arquitectura contemporánea en hormigón visto, acero y vidrio — AML arquitectura",
    titleLines: ["Arquitectura,", "construcción y trámites."],
    meta: [
      { label: "Arquitectura", href: "#areas", highlightCard: "arquitectura-diseno" },
      { label: "Construcción", href: "#card-construccion", highlightCard: "construccion" },
      { label: "Trámites Municipales", href: "#tramites-municipales" },
      { label: "Evaluación Previa", href: "#presupuesto" }
    ],
    quoteLines: [
      "Transformamos tus ideas en proyectos viables.",
      "Evaluamos tu proyecto desde el primer día para ofrecerte soluciones claras y eficientes."
    ]
  },

  // 3. LAS 3 ÁREAS BASE (DESPUÉS DEL HERO EN FORMATO 3 COLUMNAS)
  baseAreas: [
    {
      id: "arquitectura-diseno",
      eyebrow: "01 · Arquitectura",
      title: "Proyecto o diseño",
      category: "Arquitectura",
      option: "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +",
      image: "assets/img/servicio-ampliacion.png",
      shortSummary:
        "Casa nueva, ampliación o remodelación, quinchos, terrazas, cubiertas, y +",
      highlights: [
        "Ampliaciones y remodelaciones en viviendas o casas en condominio",
        "Diseño de quinchos, terrazas, pérgolas y cubiertas integradas",
        "Proyectos de casa nueva con planimetría y especialidades coordinadas"
      ],
      modalDescription:
        "Desarrollamos proyectos de arquitectura y diseño adaptados a tu vivienda o terreno. Revisamos estructura existente, normativa aplicable y preparamos planos completos para tramitar permisos o ejecutar en obra con claridad.",
      deliverables: [
        "Levantamiento y diagnóstico técnico de la propiedad existente",
        "Anteproyecto arquitectónico con distribución y vistas 3D",
        "Planimetría ejecutiva de arquitectura y coordinación estructural",
        "Antecedentes listos para permiso municipal o licitación de obra"
      ]
    },
    {
      id: "construccion",
      eyebrow: "02 · Construcción",
      title: "Construye tu idea.",
      category: "Construcción",
      option: "Construcción — Construye tu idea",
      image: "assets/img/obra-proceso.png",
      shortSummary:
        "Ejecución de obra nueva, ampliaciones, remodelaciones, quinchos y terrazas con cubicación previa y control técnico.",
      highlights: [
        "Cubicación y presupuesto desglosado por partidas antes de iniciar",
        "Ejecución en viviendas, condominios, quinchos, terrazas y cubiertas",
        "Supervisión técnica periódica y control de terminaciones"
      ],
      modalDescription:
        "Llevamos tu proyecto del plano a la realidad con partidas claras, cronograma definido y seguimiento técnico en terreno para evitar improvisaciones y sobrecostos.",
      deliverables: [
        "Cubicación métrica y presupuesto comparativo por etapas de obra",
        "Planificación de avance, materiales y coordinación de cuadrillas",
        "Supervisión técnica continua en obra gruesa y terminaciones",
        "Pruebas de instalaciones y entrega final ordenada"
      ]
    },
    {
      id: "tramites-dom",
      eyebrow: "03 · Trámites Municipales",
      title: "Trámites Municipales",
      category: "Trámites Municipales",
      option: "Ley del Mono (Ley 20.898)",
      image: "assets/img/servicio-regularizacion.png",
      shortSummary:
        "Regularizaciones, permisos, recepciones, cambios de destino, subdivisiones y loteos ante la Dirección de Obras Municipales.",
      highlights: [
        "Ley del Mono (Ley 20.898) y regularización de viviendas o ampliaciones",
        "Permiso de edificación, recepción definitiva y cambio de destino",
        "Fusión, subdivisión de terrenos y proyectos de loteo"
      ],
      modalDescription:
        "Evaluamos primero qué tiene permiso y qué no en tu propiedad. Definimos el procedimiento municipal exacto, reunimos solo los antecedentes mínimos necesarios y gestionamos el expediente en la DOM hasta obtener resolución.",
      deliverables: [
        "Estudio previo de factibilidad y revisión de expedientes antiguos",
        "Levantamiento en terreno de superficies con y sin permiso",
        "Confección y firma profesional de planos y formularios DOM",
        "Ingreso, respuesta a observaciones y seguimiento hasta aprobación"
      ]
    }
  ],

  // 4. DETALLE DE TRÁMITES DOM (#tramites-municipales)
  tramites: [
    {
      num: "01",
      title: "Ley del Mono",
      description: "Regulariza tu vivienda o ampliación con la Ley 20.898",
      option: "Ley del Mono (Ley 20.898)"
    },
    {
      num: "02",
      title: "Regularizar mi casa o ampliación",
      description:
        "Levantamiento, revisión normativa y planos para regularizar construcciones sin permiso.",
      option: "Regularizar mi casa o ampliación"
    },
    {
      num: "03",
      title: "Recepción definitiva o permiso",
      description: "Obra nueva o ampliación con permiso",
      option: "Recepción definitiva o permiso"
    },
    {
      num: "04",
      title: "Cambio de destino o local comercial",
      description: "De vivienda a local, oficina u otro uso",
      option: "Cambio de destino o local comercial"
    },
    {
      num: "05",
      title: "Fusión o subdivisión",
      description: "Unir o dividir un terreno",
      option: "Fusión o subdivisión"
    },
    {
      num: "06",
      title: "Loteo",
      description: "Dividir un terreno en varios lotes con urbanización",
      option: "Loteo"
    }
  ],

  // 5. GALERÍA DE PROYECTOS DE REFERENCIA (#proyectos)
  // Para reemplazar por tus proyectos propios: guarda tus fotos en assets/img/
  // y actualiza image, type, title y meta en esta lista.
  projects: [
    {
      type: "Casa nueva",
      title: "Vivienda unifamiliar en hormigón y madera",
      meta: "Arquitectura y Construcción · Imagen referencial",
      image: "assets/img/servicio-construccion.png",
      category: "Arquitectura",
      option: "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +"
    },
    {
      type: "Ampliación",
      title: "Ampliación integrada al jardín con deck exterior",
      meta: "Ampliación y Remodelación · Imagen referencial",
      image: "assets/img/hero-arquitectura.png",
      category: "Arquitectura",
      option: "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +"
    },
    {
      type: "Quincho",
      title: "Quincho equipado con pérgola de madera e isla",
      meta: "Diseño y Obra · Imagen referencial",
      image: "assets/img/servicio-quincho.png",
      category: "Construcción",
      option: "Construcción — Construye tu idea"
    },
    {
      type: "Comercial",
      title: "Habilitación de local en hormigón visto y madera",
      meta: "Arquitectura y Trámites Municipales · Imagen referencial",
      image: "assets/img/servicio-habilitacion.png",
      category: "Trámites Municipales",
      option: "Cambio de destino o local comercial"
    }
  ],

  // 6. PILARES DE EVALUACIÓN PREVIA ("Antes de presupuestar, evaluamos tu caso")
  evaluationPillars: [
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

  // 6. OPCIONES DINÁMICAS DEL FORMULARIO PRESUPUESTO
  budgetOptions: {
    categories: ["Arquitectura", "Construcción", "Trámites Municipales", "Otra consulta"],
    optionsByCategory: {
      Arquitectura: [
        "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +"
      ],
      Construcción: ["Construcción — Construye tu idea"],
      "Trámites Municipales": [
        "Ley del Mono (Ley 20.898)",
        "Regularizar mi casa o ampliación",
        "Recepción definitiva o permiso",
        "Cambio de destino o local comercial",
        "Fusión o subdivisión",
        "Loteo"
      ],
      "Otra consulta": ["Otra consulta — Cuéntanos tu caso"]
    }
  },

  // 7. OPINIONES DE CLIENTES
  reviews: [
    {
      quote:
        "Necesitábamos ampliar nuestra casa en condominio y hacer el quincho. Antes de darnos un valor revisaron qué tenía permiso y qué trámite correspondía, y todo salió según lo acordado.",
      author: "Martín y Laura G.",
      work: "Ampliación y quincho · 42 m²"
    },
    {
      quote:
        "Construimos nuestra terraza con cubierta y remodelamos el primer piso con total tranquilidad. Hubo orden en la obra y comunicación directa en cada etapa.",
      author: "Federico R.",
      work: "Terraza y remodelación · 34 m²"
    },
    {
      quote:
        "Nos ayudaron con la regularización por Ley del Mono y el cambio de destino de un local. Nos entregaron la ruta paso a paso y evitaron observaciones innecesarias en la municipalidad.",
      author: "Carolina P.",
      work: "Regularización y cambio de destino"
    }
  ]
};
