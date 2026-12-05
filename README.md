# AML — Sitio Web de Arquitectura & Diseño, Trámites DOM y Construcción

Sitio web estático profesional (sin compilación ni dependencias locales) diseñado para abrir directamente haciendo doble clic en `index.html` (`file://`) o publicar en cualquier hosting estático (Netlify, Vercel, GitHub Pages, etc.).

## Estructura actual (directa y sin repeticiones)

- **Hero Fullscreen Sticky:** portada de alto impacto con animación de caracteres al cargar, enlaces con efecto hover-reveal y transición sticky al hacer scroll.
- **Diseño editorial en blanco puro (`#FFFFFF`) y Roboto:** barra superior adaptativa y desplazamiento fluido con **Lenis + GSAP ScrollTrigger**.
- **Secciones del sitio:**
  1. **Las 3 áreas base (`#areas`):**
     - **01 · Arquitectura & Diseño:** *Proyecto o diseño — Casa nueva, ampliación o remodelación, quinchos, terrazas, cubiertas, y +*.
     - **02 · Trámites DOM:** *Trámites Municipales* (Ley 20.898, permisos, recepciones, cambios de destino, subdivisiones y loteos).
     - **03 · Construcción:** *Construye tu idea.*
     - Incluye acceso horizontal a **Otra consulta — Cuéntanos tu caso** y ficha modal por área.
  2. **Trámites Municipales (`#tramites-municipales`):** 6 tarjetas directas (*Ley del Mono*, *Regularizar mi casa o ampliación*, *Recepción definitiva o permiso*, *Cambio de destino o local comercial*, *Fusión o subdivisión* y *Loteo*) que preseleccionan el trámite en el formulario.
  3. **Opiniones de clientes (`#opiniones`):** experiencias resumidas.
  4. **Formulario Presupuesto (`#presupuesto`):** *Antes de presupuestar, evaluamos tu caso* (Factibilidad, Ruta, Antecedentes mínimos, Conclusión clara) y envío por WhatsApp o correo electrónico.

## Estructura de carpetas

- `index.html`: estructura HTML principal.
- `css/styles.css`: sistema visual en blanco (`#FFFFFF`), Roboto y estilos responsivos.
- `js/data.js`: **archivo editable** con datos de contacto, áreas base, trámites DOM, opiniones y formulario.
- `js/main.js`: hidratación de datos, animaciones GSAP/Lenis, modal de área y validaciones del formulario.
- `assets/img/`: fotografías e imágenes locales del estudio.

## Respaldos guardados

- `version-1-guardada/`: respaldo intacto de la versión 1 original.
- `version-2-stillform-guardada/`: respaldo intacto de la versión 2 completa estilo Stillform.
