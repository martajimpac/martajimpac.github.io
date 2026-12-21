document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Reveal on scroll ---------- */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ---------- Language switch (EN / ES) ----------
   English text lives in the HTML; Spanish translations live here. */
const ES = {
  "nav.experience": "Experiencia",
  "nav.apps": "Apps",
  "nav.projects": "Proyectos",
  "nav.contact": "Contacto",

  "hero.eyebrow": "Desarrolladora Android y Mobile · Valladolid, España",
  "hero.lead":
    "Ingeniera Informática con más de 3 años desarrollando apps móviles en producción. He participado en el desarrollo, rediseño y evolución de muchas de las apps Android de TOOOLS: administración pública, deporte, pesca, turismo, streaming, medios y seguridad personal.",
  "hero.cv": "Descargar CV",
  "hero.contact": "Contactar",

  "stats.years": "Años de experiencia profesional",
  "stats.apps": "Apps Android en producción",
  "stats.downloads": "Descargas acumuladas",
  "stats.scratch": "Apps creadas desde cero",

  "skills.eyebrow": "Herramientas",
  "skills.title": "Habilidades técnicas",
  "skills.core": "Lenguajes y base",
  "skills.arch": "Arquitectura",
  "skills.ui": "UI y multiplataforma",
  "skills.data": "Datos y persistencia",
  "skills.testing": "Testing y calidad",
  "skills.unitint": "Tests unitarios y de integración",
  "skills.backend": "Backend, herramientas e IA",

  "exp.eyebrow": "Experiencia",
  "exp.title": "Dónde he trabajado",
  "exp.date": "Mar 2023 — May 2026",
  "exp.role": "Desarrolladora Android · TOOOLS",
  "exp.b1":
    "Desarrollo y mantenimiento de apps Android nativas en producción (FFCV, RFEBM, iPesca, PescaREC, iSquad TV y más), algunas con más de <strong>500.000 descargas</strong>.",
  "exp.b2":
    "Desarrollo de funcionalidades con <strong>Kotlin</strong> y Android SDK aplicando <strong>Clean Architecture, MVVM</strong> y principios SOLID.",
  "exp.b3": "Interfaces de usuario con <strong>Jetpack Compose</strong> y XML siguiendo Material Design.",
  "exp.b4":
    "Funcionalidades multiplataforma con <strong>Kotlin Multiplatform</strong>, compartiendo lógica de negocio entre Android e iOS.",
  "exp.b5":
    "Integración de APIs REST y persistencia local con el patrón Repository y estrategias <strong>offline-first</strong>.",
  "exp.b6":
    "Gestión de flujos asíncronos con <strong>Coroutines y Flow</strong>, y tests unitarios, de integración y de UI.",
  "exp.b7":
    "Colaboración con equipos de UX/UI, backend y otros equipos técnicos en análisis de requisitos, diseño de soluciones y nuevas funcionalidades.",
  "edu.eyebrow": "Formación",
  "edu.title": "Grado en Ingeniería Informática — Mención en Computación",
  "edu.school": "Universidad de Valladolid · 2018 — 2025",

  "built.eyebrow": "01 — Desde cero",
  "built.title": "Aplicaciones que he desarrollado de principio a fin",
  "built.sub": "Responsabilidad completa de la parte Android: arquitectura, implementación y publicación en producción.",
  "built.lead": "Desarrolladora Android principal",
  "built.pescarec.metric": "Más de 50K descargas",
  "built.pescarec.desc":
    "Lideré el desarrollo Android y construí la app desde cero, asumiendo toda la parte Android del proyecto: desde la primera línea de código hasta las versiones en producción. Los usuarios gestionan declaraciones de pesca recreativa, licencias, autorizaciones y trámites de representación.",
  "app.smartguardian":
    "App de seguridad personal con alertas de emergencia automáticas, envío de ubicación GPS y monitorización en segundo plano.",
  "app.riosdeluz":
    "App turística de Valladolid con mapas interactivos, geolocalización, navegación GPS, pagos e información sobre monumentos históricos.",
  "app.reinosa": "App municipal con información turística, servicios públicos y eventos locales.",
  "app.fichajes": "Gestión de asistencia de empleados con fichaje de entrada y salida en tiempo real.",
  "app.casa": "App para que los vecinos consulten información de su comunidad y reserven zonas comunes.",
  "app.valladolidnow": "Proyecto digital municipal y empresarial para la ciudad de Valladolid.",

  "tag.publicadmin": "Administración pública",
  "tag.fishing": "Pesca",
  "tag.licensing": "Licencias",
  "tag.safety": "Seguridad",
  "tag.background": "Servicios en segundo plano",
  "tag.tourism": "Turismo",
  "tag.maps": "Mapas",
  "tag.payments": "Pagos",
  "tag.business": "Empresa",
  "tag.realtime": "Tiempo real",
  "tag.community": "Comunidad",
  "tag.bookings": "Reservas",
  "tag.documents": "Documentos",
  "link.play": "Ver en Google Play ↗",
  "link.github": "Ver en GitHub ↗",

  "contrib.eyebrow": "02 — Rediseño, funcionalidades y mantenimiento",
  "contrib.title": "Otras apps de TOOOLS en las que he trabajado",
  "contrib.sub":
    "Rediseños, modernización, nuevas funcionalidades y mantenimiento continuo en federaciones deportivas, el ecosistema iSquad, medios y plataformas de streaming.",
  "contrib.note":
    "Descargas en Google Play (longitud de barra en escala logarítmica). Además de otras apps del ecosistema iSquad, federaciones deportivas, turismo, medios y administración pública.",

  "proj.eyebrow": "03 — Personales y académicos",
  "proj.title": "Más allá de Android",
  "proj.sub": "Desarrollo full-stack y experimentos con LLMs.",
  "proj.tfg.kicker": "Trabajo Fin de Grado · 2025",
  "proj.tfg.title": "Gestor de inspecciones de maquinaria",
  "proj.tfg.desc":
    "App full-stack para la Subdelegación de Defensa de Valladolid que automatiza y digitaliza auditorías e inspecciones de maquinaria oficial, con informes PDF y códigos QR.",
  "proj.bloom.kicker": "Proyecto personal de IA",
  "proj.bloom.desc":
    "App de seguimiento de hábitos y retos sociales con widgets personalizados, gestión de eventos y un asistente conversacional con IA.",
  "proj.documind.kicker": "Proyecto de IA",
  "proj.documind.desc": "App de documentos con IA que explora el procesamiento de documentos y funcionalidades basadas en LLMs.",

  "contact.title": "Construyamos algo juntos.",
  "contact.sub": "Abierta a nuevas oportunidades en Android y desarrollo móvil. Español (nativo) · Inglés (B2).",
};

const i18nEls = document.querySelectorAll("[data-i18n]");
i18nEls.forEach((el) => (el.dataset.en = el.innerHTML));
const toggle = document.getElementById("lang-toggle");

function setLang(lang) {
  i18nEls.forEach((el) => {
    const key = el.dataset.i18n;
    el.innerHTML = lang === "es" && ES[key] ? ES[key] : el.dataset.en;
  });
  document.documentElement.lang = lang;
  toggle.textContent = lang === "es" ? "EN" : "ES";
  toggle.setAttribute("aria-label", lang === "es" ? "Switch to English" : "Cambiar a español");
  localStorage.setItem("lang", lang);
}

toggle.addEventListener("click", () => setLang(document.documentElement.lang === "es" ? "en" : "es"));

const saved = localStorage.getItem("lang");
setLang(saved || (navigator.language.toLowerCase().startsWith("es") ? "es" : "en"));
