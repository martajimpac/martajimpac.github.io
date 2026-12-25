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
  "nav.apps": "Apps profesionales",
  "nav.projects": "Proyectos personales",
  "nav.skills": "Habilidades",

  "hero.eyebrow": "Desarrolladora Android · Valladolid, España",
  "hero.lead":
    "Graduada en Ingeniería Informática y desarrolladora Android con más de 3 años de experiencia profesional desarrollando y manteniendo apps en producción con Kotlin. He desarrollado apps de principio a fin como única desarrolladora Android y he contribuido a apps con cientos de miles de usuarios. Me centro en una arquitectura limpia, datos offline-first y código fiable y bien probado.",
  "hero.contact": "Contactar",

  "stats.years": "años de desarrollo Android profesional",
  "stats.pescarec": "descargas de PescaREC, desarrollada desde cero",
  "stats.crashfree.n": "99,98%",
  "stats.crashfree": "de usuarios sin fallos en PescaREC",
  "stats.ffcv": "descargas de FFCV, la app más grande en la que he trabajado",

  "exp.eyebrow": "Experiencia",
  "exp.title": "Experiencia profesional",
  "exp.date": "Mar 2023 — May 2026",
  "exp.role": "Desarrolladora Android",
  "exp.g1": "Apps desarrolladas de principio a fin",
  "exp.g2": "Contribuciones a apps en producción",
  "exp.g3": "Responsabilidades técnicas",
  "exp.g4": "Testing",
  "exp.t1":
    "Escribí <strong>tests unitarios de ViewModels</strong> con JUnit y MockK, validando el estado de la interfaz y la lógica de negocio de forma aislada de sus dependencias.",
  "exp.t2":
    "Probé <strong>flujos de datos asíncronos</strong> construidos con Coroutines y Flow, usando Turbine para verificar los valores emitidos.",
  "exp.t3":
    "Escribí <strong>tests de integración de repositorios</strong> con MockWebServer, validando cómo gestionan las respuestas de la API.",
  "exp.t4":
    "Añadí tests automatizados de interfaz con <strong>Espresso</strong>, mejorando la fiabilidad y la mantenibilidad de las apps.",
  "exp.b1":
    "Desarrollé <strong>PescaREC</strong> desde cero como <strong>única desarrolladora Android</strong> y la publiqué en Google Play: una app gubernamental para declaraciones de pesca recreativa, licencias, autorizaciones y representación de usuarios, con <strong>más de 50K descargas</strong> y un <strong>99,98% de usuarios sin fallos</strong>.",
  "exp.b9":
    "Desarrollé otras apps de principio a fin, como <strong>Smart Guardian</strong> (seguridad personal), Ríos de Luz (turismo), Ayuntamiento de Reinosa, IERP Fichajes, iERP Casa y Valladolid Now.",
  "exp.apps":
    "Participé en rediseños, nuevas funcionalidades y mantenimiento de apps en producción como <strong>FFCV (más de 500K descargas)</strong>, <strong>RFEBM (más de 100K)</strong>, RFET, iSquad, Radio Marca Valladolid y FERugby.",
  "exp.b5":
    "Desarrollé y mantuve <strong>apps para Android TV y Fire TV</strong> con Kotlin, Leanback y ExoPlayer/Media3, integrando streaming en directo y fuentes de contenido como HLS y YouTube.",
  "exp.b2":
    "Diseñé e implementé <strong>funcionalidades offline-first</strong> con Room, para que los usuarios consulten documentos guardados en local y gestionen borradores de informes sin conexión a internet.",
  "exp.b3":
    "Construí flujos de datos reactivos con <strong>Coroutines y Flow</strong> para gestionar el contexto del usuario y mantener la consistencia de los datos al cambiar entre usuarios representados.",
  "exp.b4":
    "Refactoricé apps Android existentes siguiendo <strong>Clean Architecture</strong>, mejorando la separación de responsabilidades, la modularidad y la mantenibilidad y reduciendo el acoplamiento entre capas.",
  "exp.b10": "Apliqué MVVM y MVI, usando <strong>Dagger Hilt</strong> para la inyección de dependencias.",
  "exp.b6":
    "Integré <strong>APIs REST y servicios de Firebase</strong> (Crashlytics, Cloud Messaging, Authentication) para la comunicación con el backend, notificaciones push, autenticación y monitorización.",
  "exp.b11": "Implementé funcionalidades de geolocalización y seguimiento en tiempo real con Google Maps API y osmdroid.",
  "exp.b8":
    "Implementé interfaces con <strong>Jetpack Compose</strong>, trasladando especificaciones de diseño a interfaces adaptables que siguen las guías de Material Design.",
  "exp.b12":
    "Trabajé con GitHub Actions y Bitbucket Pipelines en flujos de CI/CD y colaboré con diseñadores UX/UI y desarrolladores backend durante todo el ciclo de desarrollo.",

  "edu.eyebrow": "Formación",
  "edu.title": "Grado en Ingeniería Informática — Mención en Computación",
  "edu.school": "Universidad de Valladolid · 2018 — 2025",

  "built.eyebrow": "Profesional · Desde cero",
  "built.title": "Apps que he desarrollado de principio a fin",
  "built.sub": "Responsabilidad completa de la parte Android: arquitectura, implementación y publicación en producción.",
  "built.lead": "Única desarrolladora Android",
  "built.pescarec.metric": "Más de 50K descargas · 99,98% de usuarios sin fallos",
  "built.pescarec.desc":
    "App gubernamental en la que los usuarios gestionan declaraciones de pesca recreativa, licencias, autorizaciones y trámites de representación. Como única desarrolladora Android, la construí desde cero y asumí toda la parte Android, desde la primera línea de código hasta las versiones en producción y su publicación en Google Play.",
  "built.hl.title": "Aspectos técnicos",
  "built.hl1.t": "Datos offline-first",
  "built.hl1.d": "Room es la fuente de verdad local, así que los usuarios pueden consultar documentos guardados y gestionar borradores de informes sin conexión a internet.",
  "built.hl2.t": "Estado reactivo",
  "built.hl2.d": "Gestión reactiva del estado con Coroutines y Kotlin Flow, manteniendo la consistencia de los datos al cambiar entre usuarios representados.",
  "built.hl3.t": "Sincronización en segundo plano",
  "built.hl3.d": "Sincronización en segundo plano de los datos de la app con WorkManager.",
  "built.hl4.t": "Fiabilidad en producción",
  "built.hl4.d": "Corrección de errores en producción y mejoras de fiabilidad, con un 99,98% de usuarios sin fallos.",
  "built.sg.kicker": "De principio a fin",
  "built.jump": "Ver también otras apps en las que he participado, como FFCV y RFEBM ↓",
  "built.more": "Más apps desarrolladas de principio a fin",
  "shot.rl.home": "Inicio",
  "shot.rl.map": "Mapa de edificios",
  "shot.rl.pay": "Pago para iluminar un edificio (pantalla recreada)",
  "built.note":
    "Las versiones actuales en Google Play pueden incluir cambios realizados por otros desarrolladores después de mi salida de la empresa; esos cambios no son obra mía.",

  "app.smartguardian":
    "App de seguridad personal con alertas de emergencia automáticas, envío de ubicación GPS y monitorización en segundo plano.",
  "app.riosdeluz":
    "App oficial de la ruta Ríos de Luz de Valladolid. Permite descubrir los edificios de la ruta y consultar información sobre ellos, pagar desde el móvil para iluminarlos y ver en el mapa la ruta para llegar a cada uno, al estilo de Google Maps.",
  "app.reinosa": "App municipal con información turística, servicios públicos y eventos locales.",
  "app.fichajes": "Gestión de asistencia de empleados con fichaje de entrada y salida en tiempo real.",
  "app.casa": "App para que los vecinos consulten información de su comunidad y reserven zonas comunes.",
  "app.retired": "Retirada de Google Play",
  "app.valladolidnow":
    "App del Ayuntamiento de Valladolid que muestra ayudas y prestaciones públicas personalizadas según el perfil de cada usuario, como la edad o el sexo.",

  "contrib.eyebrow": "Profesional · Contribuciones",
  "contrib.title": "Otras apps de TOOOLS en las que he trabajado",
  "contrib.sub":
    "Rediseños, modernización, nuevas funcionalidades y mantenimiento continuo en federaciones deportivas, el ecosistema iSquad, medios y plataformas de streaming.",
  "contrib.downloads": "descargas",
  "contrib.note":
    "Cifras de descargas de Google Play. También he trabajado en otras apps del ecosistema iSquad, federaciones deportivas, turismo, medios y administración pública.",
  "contrib.left":
    "Trabajé en estas apps hasta mayo de 2026, cuando dejé TOOOLS. Otros desarrolladores pueden haber seguido actualizándolas, así que las últimas versiones de Google Play pueden incluir cambios que no son obra mía.",

  "proj.eyebrow": "Personales y académicos",
  "proj.title": "Proyectos personales",
  "proj.sub": "Desarrollados fuera de mi trabajo profesional: apps Android nativas y mi Trabajo Fin de Grado.",
  "proj.bloom.kicker": "Proyecto personal · Android",
  "proj.bloom.desc":
    "App Android nativa de seguimiento de hábitos con rachas, retos sociales con amigos, widgets para la pantalla de inicio, recordatorios programados y un asistente de chat con IA que da recomendaciones personalizadas a partir de las estadísticas semanales del usuario.",
  "proj.documind.kicker": "Proyecto personal · Android",
  "proj.documind.desc":
    "App que convierte tus PDF en cuadernos con los que puedes conversar. Usa generación aumentada por recuperación (RAG) para responder solo a partir de los documentos del usuario, citando la fuente y la página de cada respuesta. Desarrollo el proyecto completo: la app en Kotlin Multiplatform, el backend en FastAPI y la búsqueda vectorial. En desarrollo activo.",
  "proj.tfg.kicker": "Trabajo Fin de Grado · Cliente real",
  "proj.tfg.title": "Gestor de inspecciones de maquinaria",
  "proj.tfg.desc":
    "App desarrollada para la <strong>Subdelegación de Defensa de Valladolid</strong>. Más que un proyecto académico: se creó <strong>para usarse de verdad</strong>, ya que la Subdelegación tenía previsto utilizarla en sus inspecciones de seguridad de maquinaria. Sustituye el proceso manual por checklists guiados, informes PDF generados automáticamente y un código QR único para cada inspección.",

  "skills.eyebrow": "Herramientas",
  "skills.title": "Habilidades técnicas",
  "skills.android": "Android",
  "skills.ui": "Interfaz",
  "skills.arch": "Arquitectura y concurrencia",
  "skills.data": "Persistencia y red",
  "skills.offline": "Offline-first",
  "skills.testing": "Testing y CI",
  "skills.testing.note": "Tests unitarios y de integración de ViewModels, repositorios y flujos asíncronos.",
  "skills.extra": "Otras tecnologías",
  "skills.tools": "Herramientas:",
  "skills.ai": "Desarrollo asistido por IA con Claude y Cursor, usando Spec-Driven Development",

  "tag.sports": "Deporte",
  "tag.media": "Medios",
  "tag.streaming": "Streaming",
  "tag.grants": "Ayudas públicas",
  "tag.personalisation": "Personalización",
  "tag.publicadmin": "Administración pública",
  "tag.safety": "Seguridad",
  "tag.background": "Servicios en segundo plano",
  "tag.tourism": "Turismo",
  "tag.maps": "Mapas",
  "tag.payments": "Pagos",
  "tag.business": "Empresa",
  "tag.realtime": "Tiempo real",
  "tag.community": "Comunidad",
  "tag.bookings": "Reservas",
  "link.play": "Ver en Google Play ↗",
  "link.video": "▶ Ver el vídeo",
  "link.github": "Ver en GitHub ↗",

  "contact.title": "Hablemos.",
  "contact.sub": "Abierta a nuevas oportunidades como desarrolladora Android. Español (nativo) · Inglés (C1).",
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

/* ---------- Tabs ----------
   The tab bar shows one group of sections at a time. Without JavaScript every section stays visible. */
const panels = document.querySelectorAll("[data-tab]");
const tabLinks = document.querySelectorAll(".tabs a");

function showTab(tab) {
  panels.forEach((el) => (el.hidden = el.dataset.tab !== tab));
  tabLinks.forEach((a) => {
    if (a.hash === `#${tab}`) {
      a.setAttribute("aria-current", "true");
      // On small screens the bar scrolls sideways: keep the active tab in view
      a.parentElement.scrollLeft = a.offsetLeft - 24;
    } else a.removeAttribute("aria-current");
  });
}

function openHash() {
  const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (!target) return;
  if (target.dataset.tab) showTab(target.dataset.tab);
  target.scrollIntoView();
}

showTab("projects");
openHash();
addEventListener("hashchange", openHash);
// Clicking the link of the current hash fires no hashchange
tabLinks.forEach((a) => a.addEventListener("click", () => a.hash === location.hash && openHash()));

/* ---------- Motion extras ---------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Scroll progress bar
const bar = document.createElement("div");
bar.className = "progress";
document.body.prepend(bar);
const updateBar = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
addEventListener("scroll", updateBar, { passive: true });
updateBar();

// Cursor spotlight on cards
document.querySelectorAll(".card, .skill, .job").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

// Count-up for download numbers (e.g. "500K+")
if (!reduceMotion) {
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      countObserver.unobserve(el);
      const [, num, suffix] = el.dataset.final.match(/^(\d+)(.*)$/);
      const target = +num, start = performance.now(), dur = 1400;
      const step = (t) => {
        const p = Math.min((t - start) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll(".mini-num").forEach((el) => {
    if (!/^\d+/.test(el.textContent.trim())) return;
    el.dataset.final = el.textContent.trim();
    el.textContent = "0" + el.dataset.final.replace(/^\d+/, "");
    countObserver.observe(el);
  });
}
