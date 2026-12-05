/**
 * ============================================================================
 * ARCHIVO DE DATOS EDITABLES DEL SITIO
 * ============================================================================
 * Modificá tus datos personales, servicios, proyectos, reseñas y zonas
 * directamente en este archivo. Al guardar y recargar index.html en el
 * navegador, todos los cambios se reflejan automáticamente.
 */

window.SITE_DATA = {
  // 1. DATOS DEL ESTUDIO Y CONTACTO
  studio: {
    name: "Arq. [Tu Nombre]",
    shortMark: "ARQ",
    subtitle: "Arquitectura · Obra · Gestión Municipal",
    phoneDisplay: "+54 9 11 0000-0000",
    // Número para enlaces de WhatsApp (código de país + área + número, sin '+' ni espacios)
    whatsappNumber: "5491100000000",
    email: "contacto@tu-estudio.com",
    instagramHandle: "@tu.estudio.arq",
    instagramUrl: "https://instagram.com/",
    hours: "Lunes a Viernes · 9:00 a 18:00 hs",
    locationSummary: "Visitas presenciales en obra y asesoramiento online",
    licenseNote: "Arquitecto Matriculado",
    heroCaption: "Ampliación y galería en madera y hormigón · Ejemplo de obra terminada"
  },

  // 2. PASOS DE TRABAJO ("De la idea a la obra terminada")
  process: [
    {
      step: "01",
      title: "Visita y relevamiento",
      description:
        "Evaluamos el inmueble, escuchamos tus necesidades y verificamos medidas reales, orientaciones y normativa vigente."
    },
    {
      step: "02",
      title: "Anteproyecto y presupuesto",
      description:
        "Definimos distribución, materiales, etapas constructivas y un presupuesto claro antes de mover un ladrillo."
    },
    {
      step: "03",
      title: "Planos y gestión municipal",
      description:
        "Preparamos la documentación técnica, presentamos los expedientes y realizamos el seguimiento hasta su aprobación."
    },
    {
      step: "04",
      title: "Dirección y entrega",
      description:
        "Supervisamos la ejecución, coordinamos rubros y controlamos terminaciones hasta entregar el espacio listo para usar."
    }
  ],

  // 3. SERVICIOS PRINCIPALES
  services: [
    {
      id: "ampliaciones",
      title: "Ampliaciones",
      image: "assets/img/servicio-ampliacion.png",
      shortSummary:
        "Sumamos metros útiles integrando la nueva estructura con la vivienda existente sin perder luz ni coherencia.",
      highlights: [
        "Dormitorios, cocinas integradas y segundas plantas",
        "Cálculo estructural y adaptación a la construcción actual",
        "Continuidad estética en fachadas y terminaciones"
      ],
      modalDescription:
        "Diseñamos ampliaciones residenciales pensadas para mejorar la vida cotidiana y revalorizar la propiedad. Resolvemos desde la factibilidad estructural y el enlace con los techos existentes hasta los planos municipales y la dirección de obra.",
      deliverables: [
        "Relevamiento de la construcción existente",
        "Propuesta de anteproyecto en plantas y vistas 3D",
        "Planos ejecutivos de estructura, instalaciones y detalles",
        "Legajo municipal de ampliación y seguimiento de obra"
      ]
    },
    {
      id: "regularizaciones",
      title: "Regularizaciones",
      image: "assets/img/servicio-regularizacion.png",
      shortSummary:
        "Ponemos al día planos de obras construidas sin permiso o con modificaciones respecto al expediente original.",
      highlights: [
        "Relevamiento integral de superficies cubiertas y semicubiertas",
        "Planos conforme a obra y declaración de mejoras",
        "Gestión completa ante el municipio hasta la aprobación"
      ],
      modalDescription:
        "Si compraste una propiedad con metros sin declarar o realizaste reformas que necesitan figurar en el catastro municipal, nos encargamos del relevamiento técnico, la confección de los planos conforme a obra y toda la tramitación administrativa.",
      deliverables: [
        "Medición completa in situ de la propiedad",
        "Verificación de indicadores urbanísticos y retiros",
        "Confección y firma profesional de planos conforme a obra",
        "Presentación, seguimiento de observaciones y entrega de copia aprobada"
      ]
    },
    {
      id: "habilitaciones",
      title: "Habilitaciones",
      image: "assets/img/servicio-habilitacion.png",
      shortSummary:
        "Asesoramiento, adecuación espacial y documentación técnica para habilitar locales comerciales, oficinas y gastronomía.",
      highlights: [
        "Estudio previo de zonificación y factibilidad de uso",
        "Planos de habilitación, ventilación e higiene y seguridad",
        "Adecuación rápida para abrir tu local sin trabas"
      ],
      modalDescription:
        "Antes de alquilar o invertir en un local, verificamos que el rubro esté permitido y qué adecuaciones exige la normativa vigente. Te acompañamos con los planos de habilitación y la reforma necesaria para llegar a la inspección sin sorpresas.",
      deliverables: [
        "Informe previo de factibilidad según rubro y zonificación",
        "Relevamiento y diseño de adecuación interior / accesibilidad",
        "Planos reglamentarios para expediente de habilitación comercial",
        "Asistencia técnica ante inspecciones municipales"
      ]
    },
    {
      id: "construcciones",
      title: "Construcciones",
      image: "assets/img/servicio-construccion.png",
      shortSummary:
        "Obras nuevas y remodelaciones integrales con proyecto ejecutivo, cómputo de materiales y dirección técnica continua.",
      highlights: [
        "Viviendas unifamiliares, locales y refacciones totales",
        "Cómputo de materiales, planilla de rubros y cronograma",
        "Dirección de obra semanal con control de calidad"
      ],
      modalDescription:
        "Llevamos adelante proyectos de construcción desde los cimientos hasta los detalles finales. Trabajamos con documentación precisa para evitar improvisaciones en obra, optimizar recursos y cumplir con los plazos acordados.",
      deliverables: [
        "Proyecto arquitectónico completo y documentación ejecutiva",
        "Cómputo métrico y presupuesto comparativo por rubros",
        "Plan de avance de obra y coordinación de gremios",
        "Dirección técnica presencial y certificación de etapas"
      ]
    },
    {
      id: "quinchos-terrazas",
      title: "Quinchos y Terrazas",
      image: "assets/img/servicio-quincho.png",
      shortSummary:
        "Espacios exteriores funcionales para disfrutar todo el año: quinchos cerrados o abiertos, parrillas, pérgolas y decks.",
      highlights: [
        "Parrillas, mesadas de hormigón, barras e iluminación",
        "Pérgolas de madera o hierro, cerramientos vidriados y decks",
        "Integración fluida con el patio, jardín o terraza existente"
      ],
      modalDescription:
        "Proyectamos y construimos quinchos, galerías y terrazas con foco en la durabilidad de los materiales, el confort térmico, la buena extracción de humos y el vínculo visual con el exterior.",
      deliverables: [
        "Diseño de distribución, equipamiento y visuales",
        "Detalles constructivos de parrilla, tiraje, pérgola y pisos",
        "Cómputo de herrería, carpintería, revestimientos e iluminación",
        "Ejecución y seguimiento hasta el último detalle de terminación"
      ]
    }
  ],

  // 4. PROYECTOS POR ETAPAS (Inspirado en el formato caso de estudio paso a paso)
  projects: [
    {
      id: "quincho-lapacho",
      title: "Quincho y galería en madera y hormigón",
      category: "quinchos-terrazas",
      categoryLabel: "Quinchos y Terrazas",
      location: "Zona Norte",
      area: "42 m²",
      duration: "10 semanas",
      year: "2026",
      coverImage: "assets/img/servicio-quincho.png",
      summary:
        "Transformación de un fondo subutilizado en una galería semicubierta con pérgola de madera, parrilla de acero y mesada de hormigón visto.",
      stages: [
        {
          step: "01",
          label: "Relevamiento y diseño",
          image: "assets/img/servicio-regularizacion.png",
          description:
            "Se relevaron niveles del jardín y desagües existentes. Se proyectó una pérgola alineada con la carpintería de la cocina para ampliar el estar hacia el exterior."
        },
        {
          step: "02",
          label: "Gestión y ejecución",
          image: "assets/img/obra-proceso.png",
          description:
            "Ejecución de platea armada, mampostería portante para el núcleo de parrilla, conducto de tiraje independiente y estructura metálica con listones de madera."
        },
        {
          step: "03",
          label: "Resultado final",
          image: "assets/img/servicio-quincho.png",
          description:
            "Entrega con pisos de piedra travertino antideslizante, mesada monolítica, iluminación cálida embutida y espacio equipado para uso durante todo el año."
        }
      ]
    },
    {
      id: "ampliacion-estar-jardin",
      title: "Ampliación de estar y comedor al patio",
      category: "ampliaciones",
      categoryLabel: "Ampliaciones",
      location: "Zona Oeste",
      area: "36 m²",
      duration: "14 semanas",
      year: "2026",
      coverImage: "assets/img/servicio-ampliacion.png",
      summary:
        "Demolición controlada de muro posterior y construcción de un nuevo estar-comedor vidriado integrado al patio.",
      stages: [
        {
          step: "01",
          label: "Relevamiento y diseño",
          image: "assets/img/servicio-regularizacion.png",
          description:
            "Análisis estructural de la vivienda existente y planteo de viga de apeo para liberar por completo la visual hacia el fondo verde."
        },
        {
          step: "02",
          label: "Gestión y ejecución",
          image: "assets/img/obra-proceso.png",
          description:
            "Presentación de permiso de ampliación municipal, montaje de estructura de hormigón visto y colocación de carpinterías de aluminio negro con DVH."
        },
        {
          step: "03",
          label: "Resultado final",
          image: "assets/img/servicio-ampliacion.png",
          description:
            "Ambiente luminoso con pisos de roble, losa vista y continuidad nivelada hacia el jardín mediante paños corredizos de piso a techo."
        }
      ]
    },
    {
      id: "vivienda-dos-plantas",
      title: "Vivienda unifamiliar en dos plantas",
      category: "construcciones",
      categoryLabel: "Construcciones",
      location: "Barrio Privado · Zona Sur",
      area: "185 m²",
      duration: "8 meses",
      year: "2025",
      coverImage: "assets/img/servicio-construccion.png",
      summary:
        "Proyecto, documentación ejecutiva y dirección técnica de obra nueva resuelta en volúmenes puros de hormigón, revoque blanco y madera.",
      stages: [
        {
          step: "01",
          label: "Relevamiento y diseño",
          image: "assets/img/servicio-regularizacion.png",
          description:
            "Estudio de asoleamiento del lote y programa familiar en dos niveles: área social integrada en planta baja y tres dormitorios en planta alta."
        },
        {
          step: "02",
          label: "Gestión y ejecución",
          image: "assets/img/obra-proceso.png",
          description:
            "Aprobación de planos en municipio y consorcio, ejecución de estructura tradicional, cerramientos térmicos y seguimiento semanal de todos los gremios."
        },
        {
          step: "03",
          label: "Resultado final",
          image: "assets/img/servicio-construccion.png",
          description:
            "Vivienda terminada con parasoles de cedro, carpinterías de alta prestación y fachada de bajo mantenimiento."
        }
      ]
    },
    {
      id: "habilitacion-cafe-tienda",
      title: "Adecuación y habilitación de local comercial",
      category: "habilitaciones",
      categoryLabel: "Habilitaciones",
      location: "Centro · Avenida Principal",
      area: "68 m²",
      duration: "6 semanas",
      year: "2026",
      coverImage: "assets/img/servicio-habilitacion.png",
      summary:
        "Factibilidad comercial, reforma interior, adecuación de accesibilidad y gestión integral de habilitación municipal para cafetería de especialidad.",
      stages: [
        {
          step: "01",
          label: "Relevamiento y diseño",
          image: "assets/img/servicio-regularizacion.png",
          description:
            "Verificación previa de uso permitido, relevamiento de instalaciones existentes y diseño de barra, sector de elaboración y sanitario adaptado."
        },
        {
          step: "02",
          label: "Gestión y ejecución",
          image: "assets/img/obra-proceso.png",
          description:
            "Reforma seca rápida, renovación eléctrica reglamentaria, iluminación cálida y presentación de planos para habilitación comercial."
        },
        {
          step: "03",
          label: "Resultado final",
          image: "assets/img/servicio-habilitacion.png",
          description:
            "Local aprobado en primera inspección y abierto al público con estética contemporánea en cemento alisado y madera."
        }
      ]
    },
    {
      id: "regularizacion-vivienda-familiar",
      title: "Regularización integral de vivienda ampliada",
      category: "regularizaciones",
      categoryLabel: "Regularizaciones",
      location: "Radio Urbano",
      area: "140 m² relevados",
      duration: "8 semanas de gestión",
      year: "2025",
      coverImage: "assets/img/servicio-regularizacion.png",
      summary:
        "Relevamiento completo y confección de planos conforme a obra para regularizar una planta alta y quincho ejecutados años atrás.",
      stages: [
        {
          step: "01",
          label: "Relevamiento y diseño",
          image: "assets/img/servicio-regularizacion.png",
          description:
            "Medición total de la parcela, verificación de superficies cubiertas y semicubiertas, y contraste contra el plano antecedente."
        },
        {
          step: "02",
          label: "Gestión y ejecución",
          image: "assets/img/obra-proceso.png",
          description:
            "Armado de legajo municipal, cálculo de derechos de construcción y respuesta directa a las observaciones técnicas del área de Obras Particulares."
        },
        {
          step: "03",
          label: "Resultado final",
          image: "assets/img/servicio-ampliacion.png",
          description:
            "Entrega del plano conforme a obra aprobado, dejando la propiedad lista para escritura, venta o solicitud de crédito hipotecario."
        }
      ]
    },
    {
      id: "terraza-social-pergola",
      title: "Puesta en valor de terraza urbana",
      category: "quinchos-terrazas",
      categoryLabel: "Quinchos y Terrazas",
      location: "Centro · Piso 4",
      area: "32 m²",
      duration: "5 semanas",
      year: "2025",
      coverImage: "assets/img/hero-arquitectura.png",
      summary:
        "Impermeabilización técnica, deck de madera tratada, pérgola liviana y sector de parrilla en terraza descubierta.",
      stages: [
        {
          step: "01",
          label: "Relevamiento y diseño",
          image: "assets/img/servicio-regularizacion.png",
          description:
            "Evaluación de cargas admisibles de losa y pendientes pluviales para incorporar equipamiento sin sobrecargar la estructura existente."
        },
        {
          step: "02",
          label: "Gestión y ejecución",
          image: "assets/img/obra-proceso.png",
          description:
            "Renovación completa de membrana geotextil, nivelación de apoyos para deck flotante e instalación de iluminación exterior estanca."
        },
        {
          step: "03",
          label: "Resultado final",
          image: "assets/img/hero-arquitectura.png",
          description:
            "Terraza transformada en un nuevo espacio de encuentro al aire libre con mantenimiento mínimo y excelente drenaje."
        }
      ]
    }
  ],

  // 5. PILARES DE CONFIANZA ("Sobre mí / Por qué trabajar juntos")
  pillars: [
    {
      title: "Trato directo con el arquitecto",
      description:
        "Desde la primera visita hasta el final de la obra hablás siempre con el profesional a cargo de tu proyecto."
    },
    {
      title: "Proyecto y trámite en un solo lugar",
      description:
        "Integramos diseño, presupuesto, planos municipales, habilitaciones y dirección técnica para evitar intermediarios."
    },
    {
      title: "Claridad en plazos y costos",
      description:
        "Trabajamos con cómputos previos y etapas definidas para que sepas qué se hace cada semana y cuánto cuesta."
    },
    {
      title: "Soluciones a escala real",
      description:
        "La misma rigurosidad técnica tanto en una vivienda completa como en un quincho, una ampliación o una regularización."
    }
  ],

  // 6. OPINIONES DE CLIENTES
  reviews: [
    {
      quote:
        "Ampliamos el comedor hacia el patio y armamos el quincho. Lo que más valoramos fue el orden en la obra y que siempre tuvimos respuestas claras sobre los avances y gastos.",
      author: "Martín y Laura G.",
      work: "Ampliación y quincho · 45 m²"
    },
    {
      quote:
        "Necesitábamos regularizar planos antiguos para poder escriturar y al mismo tiempo habilitar el local de la planta baja. Se ocupó de todo el trámite municipal sin demoras.",
      author: "Carolina P.",
      work: "Regularización y habilitación comercial"
    },
    {
      quote:
        "Nos ayudó a aprovechar una terraza que no usábamos nunca. El diseño fue simple, funcional y hoy es el lugar de la casa donde más tiempo pasamos.",
      author: "Federico R.",
      work: "Terraza y pérgola · 32 m²"
    }
  ],

  // 7. ZONAS DE COBERTURA
  zones: [
    "Zona Norte",
    "Zona Oeste",
    "Zona Sur",
    "Centro / Radio Urbano",
    "Barrios Privados y Countries",
    "Locales sobre Avenidas",
    "Asesoramiento técnico online",
    "Regularizaciones y legajos a distancia"
  ]
};
