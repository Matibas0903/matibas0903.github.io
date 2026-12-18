// ── Generador de CV ─────────────────────────────────────────────────
// Arma el CV a partir de la información ya publicada en el portfolio:
// hero, "Sobre mí", grilla de tecnologías y cards de proyectos.
// No duplica datos: si cambia una card o una tecnología, el CV cambia.

const CV_EMAIL_FALLBACK = "basterramatias2020@gmail.com";

// ── Datos hardcodeados del CV ───────────────────────────────────────
// Referencia: CV actualizado (DOC-20260909-WA0013.pdf).
// No salen del DOM: se editan a mano acá. Si un array queda vacío,
// la sección no se imprime en el CV.

const CV_TELEFONO = "+54 11 3360-3216";
const CV_UBICACION = "Monte Grande, Buenos Aires";
const CV_PORTAFOLIO = "matibas0903.github.io";

// Resumen profesional. Si está vacío ("") se usa el "Sobre mí" del portfolio.
const CV_RESUMEN =
  "Estudiante de la Tecnicatura en Desarrollo de Software con enfoque en soluciones prácticas para negocios. " +
  "Experiencia en el desarrollo de sistemas de gestión de stock y menús digitales. " +
  "Sólidos conocimientos en programación orientada a objetos y arquitectura de bases de datos.";

// Se suman a las tecnologías de la grilla del portfolio.
const CV_HABILIDADES_EXTRA = ["C", "SQL", ".NET", "Modelado UML", "Testing (caja negra)"];

const CV_IDIOMAS = "Español (nativo) — Inglés (básico)";

const CV_EDUCACION = [
  {
    titulo: "Tecnicatura en Desarrollo de Software",
    institucion: "Universidad Provincial de Ezeiza (UPE)",
    periodo: "2023 – En curso",
  },
];

const CV_EXPERIENCIA = [
  {
    cargo: "Soporte Técnico Informático & Asistencia IT",
    empresa: "Servicios Freelance / Independiente",
    periodo: "Enero 2024 – Presente",
    detalles: [
      "Soporte técnico a profesionales y estudios técnicos: asistencia presencial y remota (AnyDesk) para proyectistas y técnicos del área de instalaciones y relevamientos.",
      "Mantenimiento y diagnóstico de hardware: reparación de estaciones de trabajo, detección de fallas en RAM, placas de video y fuentes, y ejecución de upgrades físicos.",
      "Administración de sistemas y licenciamiento: instalación, optimización y activación de Windows, configuración de software técnico y herramientas de oficina.",
      "Respaldo de datos y redes: conectividad LAN/Wi-Fi, gestión de periféricos y asistencia en el respaldo de documentación técnica y planos.",
    ],
  }/*,
  {
    cargo: "Mantenimiento de Sistemas y Atención al Cliente",
    empresa: "Almacén 24hs",
    periodo: "2025 – 2026",
    detalles: [
      "Implementación y mantenimiento técnico del sistema de punto de venta (POS).",
      "Administración de stock, generación de informes de ventas y registro automatizado de productos.",
    ],
  },
  {
    cargo: "Operario de Depósito",
    empresa: "Centurión Aguri SRL",
    periodo: "Junio 2024 – Febrero 2025",
    detalles: [
      "Gestión de inventario y control de stock mediante herramientas avanzadas de Excel.",
      "Coordinación de logística y reparto de mercadería.",
    ],
  },*/
];

// ── Recolección de datos ────────────────────────────────────────────
function cvCollect() {
  const text = (sel) => {
    const el = document.querySelector(sel);
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  };

  const nav = document.querySelector(".navbar");

  const subtitle = text(".hero-subtitle");
  const [role, location] = subtitle.split("·").map((s) => s.trim());

  const email =
    (document.querySelector(".navbar .email-copy")?.dataset.email ||
      CV_EMAIL_FALLBACK);

  const skills = [...document.querySelectorAll(".tech-grid .tecnologia-item p")]
    .map((p) => p.textContent.trim())
    .filter(Boolean);

  const projects = [...document.querySelectorAll(".card-proyecto")]
    .map((card) => {
      const btn = card.querySelector(".btn-ver-mas");
      return {
        title: card.querySelector(".card-title")?.textContent.trim() || "",
        desc: card.querySelector(".card-text")?.textContent.trim() || "",
        long: btn?.dataset.description || "",
        tags: [...card.querySelectorAll(".tags span")]
          .map((s) => s.textContent.trim())
          .filter(Boolean),
        visit: btn?.dataset.visit || "",
        repo: btn?.dataset.repo || "",
      };
    })
    .filter((p) => p.title);

  const about = [...document.querySelectorAll("#sobre-mi p")]
    .map((p) => p.textContent.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  return {
    name: text(".hero-title"),
    role: role || subtitle,
    location: CV_UBICACION || location || "Buenos Aires, Argentina",
   // goal: text(".hero-desc"),
    email,
    phone: CV_TELEFONO,
    portfolio: CV_PORTAFOLIO,
    github: nav?.querySelector('a[href*="github.com"]')?.href || "",
    linkedin: nav?.querySelector('a[href*="linkedin.com"]')?.href || "",
    about,
    skills,
    projects,
  };
}

// ── Estilos (impresión A4) ──────────────────────────────────────────
const CV_CSS = `
  .cv-doc {
    background: #ffffff; color: #1f2937;
    font-family: 'DM Sans', Arial, Helvetica, sans-serif;
    font-size: 12.5px; line-height: 1.55;
    width: 100%; max-width: 760px; margin: 0 auto;
    padding: 34px 38px; box-sizing: border-box;
    border-radius: 8px;
  }
  .cv-doc * { box-sizing: border-box; }
  .cv-doc .cv-header { display: flex; align-items: center; gap: 18px; margin-bottom: 12px; }
  .cv-doc .cv-photo {
    width: 96px; height: 96px; flex: 0 0 96px;
    object-fit: cover; border-radius: 50%;
    border: 3px solid #2563eb; box-shadow: 0 2px 8px rgba(0,0,0,.15);
  }
  .cv-doc .cv-head-text { min-width: 0; }
  .cv-doc .cv-name {
    font-family: 'Sora', Arial, sans-serif; font-size: 27px; font-weight: 700;
    color: #0f172a; margin: 0 0 4px;
  }
  .cv-doc .cv-role { font-size: 14px; color: #2563eb; font-weight: 600; margin: 0 0 2px; }
  .cv-doc .cv-loc { font-size: 12.5px; color: #6b7280; margin: 0; }
  .cv-doc .cv-contact {
    display: flex; flex-wrap: wrap; gap: 6px 16px;
    font-size: 12px; color: #374151; padding-bottom: 14px;
    border-bottom: 2px solid #2563eb; margin-bottom: 16px;
  }
  .cv-doc .cv-contact span { display: inline-flex; align-items: center; gap: 5px; }
  .cv-doc .cv-contact b { color: #0f172a; font-weight: 600; }
  .cv-doc .cv-goal {
    background: #f3f6ff; border-left: 3px solid #2563eb;
    padding: 8px 12px; margin: 0 0 16px; border-radius: 0 4px 4px 0;
    color: #1f2937; font-size: 12.5px;
  }
  .cv-doc .cv-section { margin-bottom: 16px; }
  .cv-doc .cv-h2 {
    font-family: 'Sora', Arial, sans-serif; font-size: 13px; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.08em; color: #0f172a;
    margin: 0 0 8px; padding-bottom: 4px; border-bottom: 1px solid #e5e7eb;
  }
  .cv-doc .cv-skills { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; list-style: none; }
  .cv-doc .cv-skills li {
    background: #eef2ff; color: #1e3a8a; border: 1px solid #dbe4ff;
    padding: 3px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 600;
  }
  .cv-doc .cv-project { margin-bottom: 11px; page-break-inside: avoid; }  .cv-doc .cv-project-head { display: flex; justify-content: space-between; gap: 10px; align-items: baseline; }
  .cv-doc .cv-project-title {
    font-family: 'Sora', Arial, sans-serif; font-size: 13.5px; font-weight: 600; color: #0f172a;
    margin: 0;
  }
  .cv-doc .cv-project-tags { font-size: 11px; color: #6b7280; text-align: right; }
  .cv-doc .cv-project-desc { margin: 3px 0 3px; color: #374151; }
  .cv-doc .cv-links { font-size: 11px; color: #2563eb; word-break: break-all; }
  .cv-doc .cv-links a { color: #2563eb; text-decoration: none; }
  .cv-doc .cv-entry { margin-bottom: 10px; page-break-inside: avoid; }
  .cv-doc .cv-entry-head {
    display: flex; justify-content: space-between; gap: 10px; align-items: baseline;
  }
  .cv-doc .cv-entry-title {
    font-family: 'Sora', Arial, sans-serif; font-size: 13.5px; font-weight: 600;
    color: #0f172a; margin: 0;
  }
  .cv-doc .cv-entry-period { font-size: 11.5px; color: #6b7280; white-space: nowrap; }
  .cv-doc .cv-entry-org { font-size: 12.5px; color: #2563eb; font-weight: 600; margin: 2px 0 2px; }
  .cv-doc .cv-entry-detail { font-size: 12px; color: #374151; margin: 0; }
  .cv-doc .cv-entry-list { margin: 4px 0 0; padding-left: 17px; }
  .cv-doc .cv-entry-list li { font-size: 12px; color: #374151; margin-bottom: 2px; }
  .cv-doc .cv-idiomas { font-size: 12px; color: #374151; margin: 8px 0 0; }
  .cv-doc .cv-idiomas b { color: #0f172a; }
  .cv-doc .cv-about p { margin: 0 0 7px; color: #374151; }
  .cv-doc .cv-footer {
    margin-top: 18px; padding-top: 8px; border-top: 1px solid #e5e7eb;
    font-size: 10.5px; color: #9ca3af; text-align: center;
  }
  @media print {
    .cv-doc { max-width: none; padding: 0; border-radius: 0; }
  }
`;

// ── Foto de perfil ──────────────────────────────────────────────────
// Se convierte a data URL para que la impresión (iframe) no dependa de
// rutas relativas. Si falla, se usa la ruta original como respaldo.
const CV_PHOTO_SRC = "assets/img/fotoPerfil.jpg";

function cvPhoto(src = CV_PHOTO_SRC) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        canvas.getContext("2d").drawImage(img, 0, 0);
        resolve(canvas.toDataURL("image/jpeg", 0.92));
      } catch (e) {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });
}

// ── Markup ──────────────────────────────────────────────────────────
function cvEsc(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cvMarkup(d, photo) {
  // Educación y experiencia vienen de las constantes hardcodeadas
  // (CV_EDUCACION / CV_EXPERIENCIA), no del DOM.
  const entries = (list) =>
    (list || [])
      .map((e) => {
        const title = e.titulo || e.cargo || "";
        const org = e.institucion || e.empresa || "";
        const period = e.periodo || "";
        const bullets =
          Array.isArray(e.detalles) && e.detalles.length
            ? `<ul class="cv-entry-list">${e.detalles
                .map((item) => `<li>${cvEsc(item)}</li>`)
                .join("")}</ul>`
            : "";
        return `
        <div class="cv-entry">
          <div class="cv-entry-head">
            <p class="cv-entry-title">${cvEsc(title)}</p>
            ${period ? `<span class="cv-entry-period">${cvEsc(period)}</span>` : ""}
          </div>
          ${org ? `<p class="cv-entry-org">${cvEsc(org)}</p>` : ""}
          ${e.detalle ? `<p class="cv-entry-detail">${cvEsc(e.detalle)}</p>` : ""}
          ${bullets}
        </div>`;
      })
      .join("");

  const education = CV_EDUCACION.length
    ? `<section class="cv-section">
         <h2 class="cv-h2">Educación</h2>
         ${entries(CV_EDUCACION)}
       </section>`
    : "";

  const experience = CV_EXPERIENCIA.length
    ? `<section class="cv-section">
         <h2 class="cv-h2">Experiencia</h2>
         ${entries(CV_EXPERIENCIA)}
       </section>`
    : "";

  // Resumen profesional hardcodeado; si está vacío, se usa el "Sobre mí" del DOM.
  const resumen = (CV_RESUMEN || "").trim();
  const aboutSection = resumen
    ? `<section class="cv-section">
         <h2 class="cv-h2">Resumen profesional</h2>
         <div class="cv-about"><p>${cvEsc(resumen)}</p></div>
       </section>`
    : about
    ? `<section class="cv-section">
         <h2 class="cv-h2">Sobre mí</h2>
         <div class="cv-about">${about}</div>
       </section>`
    : "";

  const skills = [...d.skills].filter(
    (s, i, arr) => s && arr.indexOf(s) === i
  );

  const skillsSection = skills.length
    ? `<section class="cv-section">
         <h2 class="cv-h2">Habilidades técnicas</h2>
         <ul class="cv-skills">${skills.map((s) => `<li>${cvEsc(s)}</li>`).join("")}</ul>
         ${CV_IDIOMAS ? `<p class="cv-idiomas"><b>Idiomas:</b> ${cvEsc(CV_IDIOMAS)}</p>` : ""}
       </section>`
    : "";

  const contact = [
    d.email && `<span><b>Email:</b> ${cvEsc(d.email)}</span>`,
    d.phone && `<span><b>Tel:</b> ${cvEsc(d.phone)}</span>`,
    d.portfolio && `<span><b>Portfolio:</b> ${cvEsc(d.portfolio)}</span>`,
    d.github && `<span><b>GitHub:</b> ${cvEsc(d.github.replace(/^https?:\/\//, ""))}</span>`,
    d.linkedin && `<span><b>LinkedIn:</b> ${cvEsc(d.linkedin.replace(/^https?:\/\//, ""))}</span>`,
  ]
    .filter(Boolean)
    .join("");

  const projects = d.projects
    .map((p) => {
      const links = [p.visit && p.visit, p.repo && p.repo]
        .filter(Boolean)
        .map((url) => `<a href="${cvEsc(url)}">${cvEsc(url)}</a>`)
        .join(" · ");

      return `
        <div class="cv-project">
          <div class="cv-project-head">
            <p class="cv-project-title">${cvEsc(p.title)}</p>
            <span class="cv-project-tags">${p.tags.map(cvEsc).join(" · ")}</span>
          </div>
          <p class="cv-project-desc">${cvEsc(p.long || p.desc)}</p>
          ${links ? `<div class="cv-links">${links}</div>` : ""}
        </div>`;
    })
    .join("");

  const about = d.about.map((p) => `<p>${cvEsc(p)}</p>`).join("");

  return `
    <div class="cv-doc">
      <header class="cv-header">
        <img class="cv-photo" src="${cvEsc(photo || CV_PHOTO_SRC)}" alt="${cvEsc(d.name)}" />
        <div class="cv-head-text">
          <h1 class="cv-name">${cvEsc(d.name)}</h1>
          <p class="cv-role">${cvEsc(d.role)}</p>
          <p class="cv-loc">${cvEsc(d.location)}</p>
        </div>
      </header>

      <div class="cv-contact">${contact}</div>
      ${d.goal ? `<p class="cv-goal">${cvEsc(d.goal)}</p>` : ""}

      ${aboutSection}

      ${education}

      ${experience}

     

      ${projects ? `
      <section class="cv-section">
        <h2 class="cv-h2">Proyectos</h2>
        ${projects}
      </section>` : ""}

 ${skillsSection}

      <div class="cv-footer">CV generado desde el portfolio · ${cvEsc(d.name)}</div>
    </div>`;
}

// ── Impresión en la propia página (fallback + botón "Imprimir") ─────
// Sin iframe y sin setTimeout: se rellena el área y se llama a print()
// en el mismo tick del click (los móviles exigen gesto de usuario activo).
function cvPrint() {
  const area = document.getElementById("cvPrintArea");
  if (!area) return;

  // La foto se usa por ruta relativa: en esta página ya está cargada
  // (la usa el hero), así que sale en el PDF sin volver a descargarla.
  area.innerHTML = cvMarkup(cvCollect(), CV_PHOTO_SRC);

  let done = false;
  const cleanup = () => {
    if (done) return;
    done = true;
    area.innerHTML = "";
    window.removeEventListener("afterprint", cleanup);
  };

  window.addEventListener("afterprint", cleanup);
  window.print();
  setTimeout(cleanup, 3000); // respaldo si el navegador no dispara afterprint
}

// ── Descarga directa en .pdf (html2pdf.js) ──────────────────────────
// Genera el archivo y dispara la descarga nativa del navegador
// ("Guardar PDF" en Android/Brave/Samsung Internet).
async function cvDownloadPDF() {
  const btn = document.getElementById("cvDownloadBtn");
  const label = btn ? btn.querySelector(".btn-label") : null;
  const originalLabel = label ? label.textContent : "";

  if (btn) btn.disabled = true;
  if (label) label.textContent = "Generando…";

  let box = null;

  try {
    if (typeof window.html2pdf !== "function") {
      throw new Error("html2pdf.js no está disponible (¿sin conexión?)");
    }

    const data = cvCollect();
    const photo = await cvPhoto();

    // Contenedor off-screen: html2canvas necesita layout real
    // (no sirve display:none), pero no debe verse en pantalla.
    box = document.createElement("div");
    box.id = "cvExport";
    box.setAttribute("aria-hidden", "true");
    box.innerHTML = cvMarkup(data, photo);
    document.body.appendChild(box);

    await html2pdf()
      .set({
        margin: 10,
        filename: "CV_MatiasBasterra.pdf",
        image: { type: "jpeg", quality: 0.96 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
          logging: false,
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["css", "legacy"] },
      })
      .from(box.querySelector(".cv-doc"))
      .save();
  } catch (err) {
    // Fallback: impresión nativa en la propia página.
    console.warn("No se pudo descargar el PDF, se usa impresión:", err);
    cvPrint();
  } finally {
    if (box) box.remove();
    if (btn) btn.disabled = false;
    if (label && originalLabel) label.textContent = originalLabel;
  }
}

// ── API pública (la usa script.js) ──────────────────────────────────
window.openCV = async function () {
  const preview = document.getElementById("cvPreview");
  if (!preview) return;

  // Estilos del CV en <head>: impresión y export no dependen de que el
  // preview se haya renderizado.
  if (!document.getElementById("cvStyles")) {
    const style = document.createElement("style");
    style.id = "cvStyles";
    style.textContent = CV_CSS;
    document.head.appendChild(style);
  }

  const data = cvCollect();
  const photo = await cvPhoto();

  preview.innerHTML = cvMarkup(data, photo);

  const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("cvModal"));
  modal.show();

  const downloadBtn = document.getElementById("cvDownloadBtn");
  if (downloadBtn && !downloadBtn.dataset.bound) {
    downloadBtn.dataset.bound = "1";
    downloadBtn.addEventListener("click", () => {
      cvDownloadPDF();
    });
  }

  const printBtn = document.getElementById("cvPrintBtn");
  if (printBtn && !printBtn.dataset.bound) {
    printBtn.dataset.bound = "1";
    printBtn.addEventListener("click", () => {
      cvPrint();
    });
  }
};
