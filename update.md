# Portfolio — Formato y Proyectos

## Formato del portfolio

**Estructura general:** sitio de una sola página (single-page), estático, en español.

| Elemento | Detalle |
|---|---|
| Archivos raíz | `index.html`, `Style.css`, `script.js`, `cv.js` |
| Framework | Bootstrap 5.3.8 (CDN) + Bootstrap Icons 1.11.3 |
| Iconos / logos | Devicon (CDN) para la grilla de tecnologías |
| Tipografías | Google Fonts — `Sora` (títulos) y `DM Sans` (texto) |
| Assets | `assets/img/fotoPerfil.jpg` (el CV ya no es un PDF fijo: se genera en el navegador) |
| Idioma | `<html lang="es">` |
| Responsive | Sí, vía clases Bootstrap (`col-md-4`, `row g-4`, etc.) |

**Secciones (en orden):**

1. **Navbar** — fija arriba (`fixed-top`): Inicio · Proyectos · Tecnologías · Sobre mí + enlaces a CV (abre el generador), GitHub, LinkedIn y botón de copiar email (`data-email`).
2. **Hero** — foto de perfil, nombre, subtítulo ("Estudiante de Desarrollo de Software · Buenos Aires, Argentina"), botones "Ver proyectos" y "GitHub".
3. **Proyectos** — grilla de tarjetas (`card-proyecto`), 3 por fila en desktop.
4. **Tecnologías** — grilla de íconos Devicon con etiqueta.
5. **Sobre mí** — texto de presentación.
6. **Footer** — iconos de redes, email y copyright.

**Formato de cada tarjeta de proyecto:**

```html
<div class="col-md-4">
  <div class="card-proyecto h-100">
    <img src="..." class="card-img-top" alt="...">      <!-- imagen de portada -->
    <div class="card-body">
      <h5 class="card-title">Título</h5>
      <p class="card-text">Descripción corta (1 línea)</p>
      <div class="tags tecnologia mt-2">
        <span>Tech</span> <!-- tags de tecnología -->
      </div>
    </div>
    <div class="card-footer-custom">
      <a href="#" class="btn-ver-mas w-100" data-bs-toggle="modal"
         data-bs-target="#projectModal"
         data-title="..."                 <!-- título del modal -->
         data-description="..."           <!-- descripción larga -->
         data-images='["ruta/1.png", ...]'
         data-repo="https://..."          <!-- opcional: repositorio -->
         data-visit="https://..."         <!-- opcional: sitio en vivo -->
         data-download="archivo.zip">     <!-- opcional: descarga directa -->
        Ver más
      </a>
    </div>
  </div>
</div>
```

- El modal (`#projectModal`) es único y reutilizable: `script.js` lee los atributos `data-*` y arma el carrusel, la descripción y los botones (Repositorio / Descargar / Visitar). Los botones no usados se ocultan con `d-none`.
- El modal `#cvModal` ya no muestra el mensaje "CV no disponible": ahora aloja el **CV generado** (ver sección siguiente).

---

## Generador de CV

El botón **CV** del navbar (`#cvBtn`) ya no abre un PDF fijo: arma el CV en el navegador con la información que ya está publicada en el portfolio y ofrece descargarlo / imprimirlo como PDF.

| Elemento | Detalle |
|---|---|
| Archivo | `cv.js` (cargado con `defer` en `index.html`) + `html2pdf.js` 0.10.2 (CDN) |
| Punto de entrada | `window.openCV()` — la invoca `script.js` al hacer click en `#cvBtn` |
| Modal | `#cvModal` → `#cvPreview` (preview) + botones `#cvDownloadBtn` (primario) y `#cvPrintBtn` |
| **Descarga** | `cvDownloadPDF()` → crea el contenedor off-screen `#cvExport`, renderiza con `html2pdf()` (A4, `margin:10`, `scale:2`, `pagebreak: css+legacy`) y dispara la descarga nativa como `CV_MatiasBasterra.pdf`. Botón pasa a "Generando…" y `disabled` mientras trabaja; `finally` limpia `#cvExport` y restaura el botón |
| **Impresión** | `cvPrint()` rellena `#cvPrintArea` **síncronamente en el mismo tick del click** (los móviles exigen gesto activo) y llama a `window.print()`; el CSS `@media print` oculta todo `body > *` menos `#cvPrintArea`. Limpieza por `afterprint` + respaldo a los 3 s |
| Fallback | Si `html2pdf` no cargó (sin CDN) o lanza error → `cvDownloadPDF()` cae automáticamente a `cvPrint()` |
| Contenedores | `#cvExport` (off-screen, `left:-10000px`, ancho 794px = A4 a 96 dpi) y `#cvPrintArea` (`display:none` en pantalla, único visible al imprimir) |
| Foto de perfil | `cvPhoto()` lee `assets/img/fotoPerfil.jpg` y la convierte a data URL vía canvas (así imprime sin depender de rutas); si el canvas queda bloqueado (protocolo `file://`), usa la ruta relativa como respaldo |
| Hoja de estilos | `CV_CSS`, scope `.cv-doc`, incrustada en el preview y en el `<head>` del documento a imprimir |

**Datos que consume (todo leído del DOM, sin duplicar información):**

- **Encabezado** — `.hero-title` (nombre), `.hero-subtitle` (rol + ubicación, separados por `·`), `.hero-desc` (objetivo) y la **foto de perfil** (`.cv-photo`, 96px, borde azul `--accent`).
- **Contacto** — `data-email` del `.navbar .email-copy`, `a[href*="github.com"]` y `a[href*="linkedin.com"]` del navbar.
- **Sobre mí** — párrafos de `#sobre-mi`.
- **Tecnologías** — `.tech-grid .tecnologia-item p`.
- **Proyectos** — cada `.card-proyecto` **activa**: título, descripción corta, `data-description` (larga), tags y enlaces `data-visit` / `data-repo`.

**Datos hardcodeados (no salen del DOM):** al inicio de `cv.js` están los datos tomados del **CV de referencia** (`DOC-20260909-WA0013.pdf`):

| Constante | Contenido |
|---|---|
| `CV_TELEFONO` / `CV_UBICACION` / `CV_PORTAFOLIO` | +54 11 3360-3216 · Monte Grande, Buenos Aires · matibas0903.github.io (se suman al bloque de contacto) |
| `CV_RESUMEN` | Resumen profesional. **Si está vacío (`""`)**, el CV usa el "Sobre mí" del portfolio en su lugar |
| `CV_EDUCACION` | Tecnicatura en Desarrollo de Software — UPE — 2023 – En curso |
| `CV_EXPERIENCIA` | 3 puestos: Soporte Técnico freelance (2024 – presente), Almacén 24hs POS (2025-2026), Centurión Aguri SRL (2024-2025) |
| `CV_HABILIDADES_EXTRA` | Se **suman** a la grilla del portfolio: C, SQL, .NET, Modelado UML, Testing (caja negra) |
| `CV_IDIOMAS` | Español (nativo) — Inglés (básico) |

Formato de los arrays de educación/experiencia (objetos editables a mano):

```js
{ titulo|cargo, institucion|empresa, periodo, detalle, detalles: ["viñeta", ...] }
```

- `detalles` (array) dibuja viñetas; `detalle` (string) dibuja un párrafo. Pueden usarse juntos.
- Si un array queda vacío, la sección **no se imprime**.

**Secciones del CV generado:** Encabezado (foto + nombre, rol, ubicación) + contacto (email, tel, portfolio, GitHub, LinkedIn) · Objetivo · Resumen profesional (o "Sobre mí") · Educación · Experiencia · Habilidades técnicas (+ idiomas) · Proyectos (con links) · pie "CV generado desde el portfolio".

> Si cambia una card, una tecnología o el email en `index.html`, el CV se actualiza solo. Educación, experiencia, resumen, teléfono e idiomas se editan directo en `cv.js` (ver arriba); para sumar secciones nuevas hay que ampliar `cvMarkup()`.

---

## Lista de proyectos

### 1. Geven — Punto de Venta ✅ (activo)
- **Descripción:** Aplicación de escritorio WinForms con base de datos local: control de stock e importación/exportación en Excel.
- **Stack:** C# · .NET · WinForms · SQLite · Excel
- **Imágenes:** `Geven.images/Geven 1-4.png`
- **Repositorio:** https://github.com/Matibas0903/Geven-Punto-de-Venta
- **Descarga:** `Geven.Setup.zip`
- **Estado:** visible en la grilla

### 2. Menu Web ✅ (activo)
- **Descripción:** Menú web dinámico para restaurantes con login seguro: gestión de productos, categorías, promociones y precios en tiempo real.
- **Stack:** PHP · JavaScript · MySQL · Bootstrap · Railway
- **Imágenes:** `Menu_Web/Home.png`, `Login.png`, `Panel.png`, `Editar.png`
- **Repositorio:** https://github.com/Matibas0903/MenuWeb
- **Sitio en vivo:** https://digitalmenu.free.nf/?i=1
- **Estado:** visible en la grilla

### 3. Pac-Man Web ⏸ (comentada)
- **Descripción:** Versión web del clásico Pac-Man en canvas, responsive e integrable en cualquier página. Incluye control de fantasmas y animaciones.
- **Stack:** HTML5 · CSS · JavaScript · Canvas
- **Imágenes:** `gamePac-man/InGame.png`, `Victory.png`, `GameOver.png`
- **Jugable en:** `gamePac-man/pacman.html`
- **Repositorio:** — (sin enlace configurado)
- **Estado:** card **comentada** en `index.html`

### 4. Página Web para Profesional ⏸ (comentada)
- **Descripción:** Sitio moderno para profesionales independientes que buscan conseguir clientes online.
- **Stack:** HTML · CSS · Bootstrap
- **Archivos:** `Plantilla para Profesional/` (index.html, style.css, script.js)
- **Estado:** card **comentada** en `index.html` (líneas ~237-259); link directo a `Plantilla para Profesional/index.html`

### 5. Catálogo Web ⏸ (comentada)
- **Descripción:** Web de catálogo moderna para tiendas, optimizada para móviles con contacto rápido.
- **Stack:** HTML · CSS · Bootstrap · JavaScript
- **Archivos:** `Plantilla para Catalogo web/` (index.html, style.css, script.js)
- **Estado:** card **comentada** en `index.html` (líneas ~261-286); link directo a `Plantilla para Catalogo web/index.html`

---
### 6. GastroApp ✅ (activo)
- **Descripción:** Proyecto académico/comercial para la gestión de gastronómicos y experiencia de cliente: carta digital con QR, pedidos en mesa, cocina, reservas, salón y estadísticas comerciales.
- **Stack:** Laravel · React · MySQL · AWS · OpenCode
- **Sitio en vivo:** https://resto-app.upe-proyectos.online/
- **Portada:** `GastroApp/Carta.png`
- **Carrusel (20 imágenes):** `login`, `Carta`, `Pedido`, `Reserva_1/2`, `Ingreso_cliente`, `Cocina`, `Mesas`, `Crear_Mesa`, `Stats_1/2/3`, `Carta_config`, `Config_1/2`, `QR`, `MP`, `Aumento_1`, `Automento_2`, `GastroApp_Logo`
- **Estado:** visible en la grilla

### 7. Iguana Barber ⏸ (comentada)
- **Descripción:** Proyecto freelance para barbería local: sistema de turnos online.
- **Stack:** Laravel · MySQL · OpenCode
- **Sitio en vivo:** https://turnosbarber.site.je/
- **Imágenes:** carpeta `Iguana_Barber/` lista (13 capturas: login, panel, cliente, admin y configuración en modo claro/oscuro) — **aún sin cablear** en la card (portada provisoria: `Plantilla para Profesional/Plantilla Profesional.png`)
- **Estado:** card **comentada** en `index.html`

---

## Resumen de estado

| Proyecto | Visible | Repo | Live / Download |
|---|---|---|---|
| Geven | ✅ | ✅ | ✅ (zip) |
| Menu Web | ✅ | ✅ | ✅ (sitio) |
| Pac-Man Web | ❌ comentada | ❌ | ✅ (juego local) |
| Plantilla Profesional | ❌ comentada | ❌ | ✅ (archivo local) |
| Plantilla Catálogo | ❌ comentada | ❌ | ✅ (archivo local) |
| GastroApp | ✅ | ❌ | ✅ (sitio) |
| Iguana Barber | ❌ comentada | ❌ | ✅ (sitio) |
