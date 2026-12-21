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
    "Ingeniera Informática con más de 3 años desarrollando apps móviles en producción. He participado en el desarrollo, rediseño y evolución de muchas apps Android de administración pública, deporte, pesca, turismo, streaming, medios y seguridad personal.",
  "hero.cv": "Descargar CV",
  "hero.contact": "Contactar",


  "skills.eyebrow": "Herramientas",
  "skills.title": "Habilidades técnicas",

  "skills.lang": "Lenguajes y multiplataforma",
  "skills.android": "Android",
  "skills.arch": "Arquitectura y asincronía",
  "skills.backend": "Backend y cloud",
  "skills.testing": "Testing y calidad",
  "skills.tools": "Herramientas e IA",
  "skills.features": "Funcionalidades que he desarrollado",
  "skills.uitests": "Tests de UI",
  "skills.unitint": "Tests unitarios y de integración",
  "feat.maps": "Mapas y localización GPS",
  "feat.bg": "Servicios en segundo plano",
  "feat.push": "Notificaciones push",
  "feat.offline": "Offline-first y sincronización",
  "feat.stream": "Streaming en directo (HLS)",
  "feat.pay": "Integración de pagos",
  "feat.auth": "Autenticación y perfiles de usuario",
  "feat.widgets": "Widgets de pantalla de inicio",
  "feat.pdf": "Generación de PDF",
  "feat.qr": "Códigos QR",
  "feat.llm": "Chatbots con IA e integración de LLMs",
  "feat.release": "Publicación en Google Play",
  "exp.eyebrow": "Experiencia",
  "exp.title": "Dónde he trabajado",
  "exp.date": "Jun 2023 — May 2026",
  "exp.role": "Desarrolladora Android · TOOOLS",
  "exp.b1":
    "Desarrollé <strong>PescaREC desde cero</strong> y participé en su publicación en Google Play: una app gubernamental en producción para declaraciones de pesca, autorizaciones y representación de usuarios, que alcanza <strong>más de 50K descargas</strong> y un <strong>99,98% de usuarios sin fallos</strong>.",
  "exp.apps":
    "Participé en rediseños, nuevas funcionalidades y mantenimiento de otras apps con gran volumen de usuarios como <strong>FFCV (más de 500K descargas)</strong>, <strong>RFEBM (más de 100K)</strong>, RFET, iSquad, Radio Marca Valladolid y FERugby.",
  "exp.b2":
    "Diseñé e implementé <strong>funcionalidades offline-first</strong> con Room, para que los usuarios consulten documentos guardados en local y gestionen borradores de informes sin conexión a internet.",
  "exp.b3":
    "Construí flujos de datos reactivos para gestionar el contexto del usuario y mantener la consistencia de los datos al cambiar entre usuarios representados.",
  "exp.b4":
    "Refactoricé apps Android existentes siguiendo <strong>Clean Architecture</strong>, mejorando la separación de responsabilidades, la modularidad y la mantenibilidad y reduciendo el acoplamiento entre capas.",
  "exp.b5":
    "Desarrollé y mantuve <strong>apps para Android TV y Fire TV</strong> con Kotlin, Leanback y ExoPlayer/Media3, integrando streaming en directo y fuentes de contenido como HLS y YouTube.",
  "exp.b6":
    "Integré <strong>APIs REST y servicios de Firebase</strong> (Crashlytics, Cloud Messaging, Authentication) para la comunicación con el backend, notificaciones push, autenticación y monitorización.",
  "exp.b7":
    "Escribí tests unitarios y de integración con JUnit, MockK, Turbine y MockWebServer para validar ViewModels, flujos de datos asíncronos y repositorios.",
  "exp.b8":
    "Implementé interfaces con <strong>Jetpack Compose</strong>, trasladando especificaciones de diseño a interfaces adaptables siguiendo las guías de Material Design.",
  "edu.eyebrow": "Formación",
  "edu.title": "Grado en Ingeniería Informática — Mención en Computación",
  "edu.school": "Universidad de Valladolid · 2018 — 2025",

  "built.eyebrow": "01 — Desde cero",
  "built.title": "Aplicaciones que he desarrollado de principio a fin",
  "built.sub": "Responsabilidad completa de la parte Android: arquitectura, implementación y publicación en producción.",
  "built.lead": "Única desarrolladora Android",
  "built.pescarec.metric": "Más de 50K descargas",
  "built.pescarec.desc":
    "Como única desarrolladora Android, construí la app desde cero, asumiendo toda la parte Android del proyecto: desde la primera línea de código hasta las versiones en producción. Los usuarios gestionan declaraciones de pesca recreativa, licencias, autorizaciones y trámites de representación.",
  "app.smartguardian":
    "App de seguridad personal con alertas de emergencia automáticas, envío de ubicación GPS y monitorización en segundo plano.",
  "app.riosdeluz":
    "App turística de Valladolid con mapas interactivos, geolocalización, navegación GPS, pagos e información sobre monumentos históricos.",
  "app.reinosa": "App municipal con información turística, servicios públicos y eventos locales.",
  "app.fichajes": "Gestión de asistencia de empleados con fichaje de entrada y salida en tiempo real.",
  "app.casa": "App para que los vecinos consulten información de su comunidad y reserven zonas comunes.",
  "app.retired": "Retirada de Google Play",
  "app.valladolidnow": "App del Ayuntamiento de Valladolid que muestra ayudas y prestaciones públicas personalizadas según el perfil de cada usuario, como la edad o el sexo.",

  "contrib.downloads": "descargas",
  "tag.sports": "Deporte",
  "tag.media": "Medios",
  "tag.streaming": "Streaming",
  "tag.grants": "Ayudas públicas",
  "tag.personalisation": "Personalización",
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
    "Descargas en Google Play. Además de otras apps del ecosistema iSquad, federaciones deportivas, turismo, medios y administración pública.",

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
  "contact.sub": "Abierta a nuevas oportunidades en Android y desarrollo móvil. Español (nativo) · Inglés (C1).",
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
