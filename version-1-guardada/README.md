# Sitio Web de Arquitectura

Página web minimalista cálida y ordenada para promocionar servicios de arquitectura: **ampliaciones, regularizaciones, habilitaciones, construcciones, quinchos y terrazas**.

## Cómo verla ahora mismo

Abrí el archivo `index.html` con doble clic en el Explorador de Windows (no requiere instalar programas ni servidores para funcionar).

---

## Cómo personalizar tus datos en 2 minutos

Toda la información editable está centralizada en un solo archivo: **`js/data.js`**.

1. Abrí `js/data.js` con el Bloc de notas, VS Code o cualquier editor de texto.
2. En la sección `studio`, reemplazá los datos de ejemplo por los tuyos:
   - `name`: Tu nombre o nombre del estudio (ej: `"Arq. Juan Pérez"`).
   - `phoneDisplay`: El teléfono visible en la página.
   - `whatsappNumber`: Tu número sin `+` ni espacios (ej: `"5491122334455"`).
   - `email`: Tu correo de consultas.
   - `instagramHandle` e `instagramUrl`: Tu perfil de Instagram.
   - `hours` y `licenseNote`: Horario de atención y matrícula profesional.
3. En las secciones `services`, `projects`, `reviews` y `zones` podés editar textos, agregar nuevas obras por etapas o cambiar las localidades donde trabajás.

---

## Cómo reemplazar las fotos por tus obras reales

Las imágenes actuales están guardadas en la carpeta **`assets/img/`**:

- `hero-arquitectura.png` — Foto principal de portada
- `servicio-ampliacion.png` — Servicio de ampliaciones
- `servicio-regularizacion.png` — Servicio de regularizaciones / planos
- `servicio-habilitacion.png` — Servicio de habilitaciones comerciales
- `servicio-construccion.png` — Servicio de construcciones / obra nueva
- `servicio-quincho.png` — Servicio de quinchos y terrazas
- `obra-proceso.png` — Foto intermedia de obra en ejecución (usada en los casos por etapas)

Para usar tus propias fotos, podés reemplazar cualquiera de esos archivos manteniendo el mismo nombre, o guardar tus fotos en `assets/img/` y actualizar el nombre en `js/data.js`.

---

## Cómo publicarla gratis en internet

Cuando tengas tus textos y fotos listos, podés subir esta carpeta completa a cualquiera de estos servicios gratuitos:

- **Netlify Drop:** Arrastrás la carpeta `PAGINA WEB` en [app.netlify.com/drop](https://app.netlify.com/drop) y queda online al instante.
- **Vercel / GitHub Pages:** Subís la carpeta como sitio estático (sin paso de compilación).
