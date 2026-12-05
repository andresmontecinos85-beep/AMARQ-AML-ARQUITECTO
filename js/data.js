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

  // 1B. SEGUIMIENTO GOOGLE ADS Y GOOGLE ANALYTICS (PEGA TUS IDS CUANDO LOS TENGAS)
  analytics: {
    googleAdsId: "",            // Ej: "AW-123456789"
    googleAdsWhatsappLabel: "", // Ej: "AbCdEfGhIjKlMnOpQrS"
    googleAdsFormLabel: "",     // Ej: "XyZ1234567890AbCdEf"
    ga4Id: ""                   // Ej: "G-XXXXXXXXXX"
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
      image: "assets/img/servicio-ampliacion.jpg",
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
      image: "assets/img/obra-proceso.jpg",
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
      image: "assets/img/servicio-regularizacion.jpg",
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
  // Para reemplazar por tus proyectos propios: guarda tus fotos en assets/img/proyectos/
  // y actualiza image, type, title y description en esta lista.
  projects: [
    {
      id: "casa-01-secano",
      type: "Casa nueva",
      title: "Casa de secano",
      description:
        "Un sendero de grava bordea un árbol de copa ancha y conduce a la entrada, hundida en un muro de tierra apisonada. Las franjas ocres del muro y el perfil bajo de la cubierta acompañan las lomas secas del fondo.",
      image: "assets/img/proyectos/casa-01-secano.jpg",
      category: "Arquitectura",
      option: "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +",
      featured: true
    },
    {
      id: "ampliacion-01-cocina-ladrillo",
      type: "Ampliación",
      title: "Cocina en casa de ladrillo",
      description:
        "Desde el patio se aprecia el encuentro entre el ladrillo de la vivienda y el revestimiento verde de la nueva cocina. La cubierta en dientes de sierra deja entrar luz desde arriba, mientras una ventana ancha abre el mesón hacia el patio.",
      image: "assets/img/proyectos/ampliacion-01-cocina-ladrillo.jpg",
      category: "Arquitectura",
      option: "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +",
      featured: true
    },
    {
      id: "quincho-07-barra-basalto-nogal",
      type: "Quincho",
      title: "Barra de basalto y nogal",
      description:
        "Una barra de basalto con tres taburetes acerca a los invitados a la parrilla. El nogal del mobiliario y la luz bajo los gabinetes dan calidez a la piedra oscura. El costado abierto al jardín deja libre el paso desde el comedor.",
      image: "assets/img/proyectos/quincho-07-barra-basalto-nogal.jpg",
      category: "Construcción",
      option: "Construcción — Construye tu idea",
      featured: true
    },
    {
      id: "comercial-01-panaderia",
      type: "Comercial",
      title: "Panadería de barrio",
      description:
        "La entrada abierta deja ver un mesón curvo de acero con una selección de hogazas y el horno al fondo del local. La luz de la mañana recorre los azulejos amarillos y el piso de mosaico hasta el umbral de la vereda.",
      image: "assets/img/proyectos/comercial-01-panaderia.jpg",
      category: "Trámites Municipales",
      option: "Cambio de destino o local comercial",
      featured: true
    },
    {
      id: "casa-02-coigues",
      type: "Casa nueva",
      title: "Casa entre coigües",
      description:
        "Dos volúmenes de madera oscura se alzan sobre un zócalo de piedra entre coigües y helechos. Las cubiertas a dos aguas enmarcan ventanales cálidos que se distinguen desde el sendero húmedo del bosque.",
      image: "assets/img/proyectos/casa-02-coigues.jpg",
      category: "Arquitectura",
      option: "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +",
      featured: true
    },
    {
      id: "quincho-10-borde-piscina",
      type: "Quincho",
      title: "Quincho al borde de la piscina",
      description:
        "El borde de la piscina acompaña una terraza techada de madera y acero negro. La barra de piedra clara mira al agua y permite conversar con quien cocina frente a la parrilla.",
      image: "assets/img/proyectos/quincho-10-borde-piscina.jpg",
      category: "Construcción",
      option: "Construcción — Construye tu idea",
      featured: true
    },
    {
      id: "ampliacion-02-segundo-piso",
      type: "Ampliación",
      title: "Segundo piso en el barrio",
      description:
        "Un segundo piso revestido con tejuelas grises se levanta detrás de la línea de la fachada amarilla de la vivienda original. Desde la calle todavía se distinguen el alero de tejas y las ventanas de la planta baja bajo la nueva cubierta metálica.",
      image: "assets/img/proyectos/ampliacion-02-segundo-piso.jpg",
      category: "Arquitectura",
      option: "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +"
    },
    {
      id: "ampliacion-03-taller-rural",
      type: "Ampliación",
      title: "Taller junto a la casa rural",
      description:
        "Un vano de piedra en el antiguo muro encalado comunica la casa con el nuevo taller de cerámica. Las vigas de madera y la franja alta de ventanas llevan la mirada a lo largo del recinto, donde la luz lateral alcanza las mesas de trabajo.",
      image: "assets/img/proyectos/ampliacion-03-taller-rural.jpg",
      category: "Arquitectura",
      option: "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +"
    },
    {
      id: "ampliacion-04-comedor-patio",
      type: "Ampliación",
      title: "Comedor en patio posterior",
      description:
        "El nuevo comedor ocupa parte del patio trasero de una casa de dos pisos. Sus puertas vidriadas abren el ancho de la mesa hacia un patio entre medianeros, y el pavimento húmedo refleja la luz del interior.",
      image: "assets/img/proyectos/ampliacion-04-comedor-patio.jpg",
      category: "Arquitectura",
      option: "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +"
    },
    {
      id: "ampliacion-05-escritorio-lateral",
      type: "Ampliación",
      title: "Escritorio en patio lateral",
      description:
        "El antiguo paso lateral se convierte en un escritorio con mesón corrido y repisas de madera. Una cubierta traslúcida ilumina el puesto de trabajo, y la ventana original de la casa conserva la conexión visual entre ambos espacios.",
      image: "assets/img/proyectos/ampliacion-05-escritorio-lateral.jpg",
      category: "Arquitectura",
      option: "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +"
    },
    {
      id: "ampliacion-06-dormitorio-estacionamiento",
      type: "Ampliación",
      title: "Dormitorio sobre el estacionamiento",
      description:
        "Un dormitorio revestido en listones verticales de madera se suma al segundo piso y cubre el estacionamiento. Desde la calle se distingue la ampliación junto al volumen original de la casa, que conserva su techo a dos aguas.",
      image: "assets/img/proyectos/ampliacion-06-dormitorio-estacionamiento.jpg",
      category: "Arquitectura",
      option: "Proyecto o diseño — Casa nueva, ampliación, remodelación, quinchos, terrazas, cubiertas y +"
    },
    {
      id: "quincho-01-parrilla-campo",
      type: "Quincho",
      title: "Parrilla de campo",
      description:
        "Bajo un techo de tejas y vigas de madera, la parrilla de piedra ocupa un extremo del comedor. Una mesa larga con bancos se abre hacia las parras, cuyas hojas proyectan sombras sobre el acceso.",
      image: "assets/img/proyectos/quincho-01-parrilla-campo.jpg",
      category: "Construcción",
      option: "Construcción — Construye tu idea"
    },
    {
      id: "quincho-03-refugio-lago",
      type: "Quincho",
      title: "Refugio junto al lago",
      description:
        "Desde la cabecera de la mesa se ven la parrilla de acero negro, la leña apilada y, al fondo, el lago entre los juncos. La cubierta inclinada de metal y los pilares de madera cobijan el comedor sin cerrar la vista hacia el agua.",
      image: "assets/img/proyectos/quincho-03-refugio-lago.jpg",
      category: "Construcción",
      option: "Construcción — Construye tu idea"
    },
    {
      id: "quincho-04-casa-pareada",
      type: "Quincho",
      title: "Parrilla en patio de casa pareada",
      description:
        "En el patio de una casa pareada, una cubierta metálica reúne la parrilla de ladrillo y la mesa familiar. La parrilla se apoya contra el medianero y deja un paso libre entre el comedor y la puerta de la casa.",
      image: "assets/img/proyectos/quincho-04-casa-pareada.jpg",
      category: "Construcción",
      option: "Construcción — Construye tu idea"
    },
    {
      id: "quincho-05-terraza-cubierta",
      type: "Quincho",
      title: "Quincho en terraza cubierta",
      description:
        "La terraza aprovecha su forma alargada con una banca corrida junto al muro y una parrilla de acero al fondo. Los azulejos verdes enmarcan la zona de cocción y una lucarna ilumina la mesa bajo la cubierta.",
      image: "assets/img/proyectos/quincho-05-terraza-cubierta.jpg",
      category: "Construcción",
      option: "Construcción — Construye tu idea"
    },
    {
      id: "quincho-06-patio-jardinera",
      type: "Quincho",
      title: "Patio con parrilla y jardinera",
      description:
        "Desde el living se abre la vista a un patio con parrilla metálica, mesa redonda y una jardinera elevada. Al atardecer, una guirnalda ilumina el comedor exterior bajo las ventanas de las casas vecinas.",
      image: "assets/img/proyectos/quincho-06-patio-jardinera.jpg",
      category: "Construcción",
      option: "Construcción — Construye tu idea"
    },
    {
      id: "quincho-08-comedor-lucarna",
      type: "Quincho",
      title: "Comedor bajo la lucarna",
      description:
        "La lucarna proyecta las sombras del follaje sobre el muro claro. Una mesa ovalada ocupa el eje entre la parrilla y el jardín lateral, visible a través del ventanal de piso a cielo.",
      image: "assets/img/proyectos/quincho-08-comedor-lucarna.jpg",
      category: "Construcción",
      option: "Construcción — Construye tu idea"
    },
    {
      id: "quincho-09-celosias-plegables",
      type: "Quincho",
      title: "Pabellón con celosías plegables",
      description:
        "Dos pares de celosías de madera se pliegan para abrir el pabellón al jardín. Al atardecer, la luz de la parrilla deja ver el comedor a un lado y un pequeño estar al otro.",
      image: "assets/img/proyectos/quincho-09-celosias-plegables.jpg",
      category: "Construcción",
      option: "Construcción — Construye tu idea"
    },
    {
      id: "quincho-11-vitrinas-mimbre",
      type: "Quincho",
      title: "Terraza con vitrinas y mimbre",
      description:
        "Una lámpara de mimbre cuelga sobre la mesa redonda junto al jardín. La vitrina iluminada se integra al revestimiento de madera y la parrilla ocupa el mesón contiguo, bajo una campana negra.",
      image: "assets/img/proyectos/quincho-11-vitrinas-mimbre.jpg",
      category: "Construcción",
      option: "Construcción — Construye tu idea"
    },
    {
      id: "quincho-12-patio-olivo",
      type: "Quincho",
      title: "Galería con patio de olivo",
      description:
        "El quincho se organiza alrededor de un olivo. Una banca corrida y tres lámparas de vidrio acompañan la galería hasta la parrilla del fondo, mientras el pavimento de terracota conecta los dos lados del patio.",
      image: "assets/img/proyectos/quincho-12-patio-olivo.jpg",
      category: "Construcción",
      option: "Construcción — Construye tu idea"
    },
    {
      id: "comercial-02-tienda-indumentaria",
      type: "Comercial",
      title: "Tienda de indumentaria",
      description:
        "La tienda ocupa una nave de gran altura que conserva sus cerchas metálicas a la vista. Las cortinas burdeos delimitan los probadores, mientras los percheros bajos mantienen despejada la perspectiva hacia el fondo del local.",
      image: "assets/img/proyectos/comercial-02-tienda-indumentaria.jpg",
      category: "Trámites Municipales",
      option: "Cambio de destino o local comercial"
    },
    {
      id: "comercial-03-floreria-esquina",
      type: "Comercial",
      title: "Florería de esquina",
      description:
        "La carpintería verde oscuro envuelve la esquina y enmarca dos vitrinas llenas de flores. Los ramos y baldes se prolongan hasta la entrada, donde el pavimento mojado refleja los tonos de la fachada.",
      image: "assets/img/proyectos/comercial-03-floreria-esquina.jpg",
      category: "Trámites Municipales",
      option: "Cambio de destino o local comercial"
    },
    {
      id: "comercial-04-minimercado",
      type: "Comercial",
      title: "Minimercado del condominio",
      description:
        "El minimercado ocupa la planta baja de un edificio residencial. Bajo el toldo, los cajones de frutas y verduras dan a una vereda arbolada con estacionamiento para bicicletas junto a la entrada.",
      image: "assets/img/proyectos/comercial-04-minimercado.jpg",
      category: "Trámites Municipales",
      option: "Cambio de destino o local comercial"
    },
    {
      id: "comercial-05-peluqueria",
      type: "Comercial",
      title: "Peluquería de barrio",
      description:
        "Tres espejos ovalados y un mueble azul claro ordenan los puestos de esta peluquería. El piso terracota se extiende hasta la vitrina, que deja entrar la luz de la calle y enmarca las fachadas de enfrente.",
      image: "assets/img/proyectos/comercial-05-peluqueria.jpg",
      category: "Trámites Municipales",
      option: "Cambio de destino o local comercial"
    },
    {
      id: "comercial-06-lavanderia",
      type: "Comercial",
      title: "Lavandería de barrio",
      description:
        "Las lavadoras ocupan un muro revestido con azulejos verde menta. Una mesa central sirve para doblar la ropa y una banca junto al ventanal ofrece un lugar de espera con vista a las casas del barrio.",
      image: "assets/img/proyectos/comercial-06-lavanderia.jpg",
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
