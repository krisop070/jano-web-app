// Medición con Google Analytics: en qué paso del camino a la inscripción se va la gente (docs/medicion.md).
// Nunca se envían nombres, teléfonos, códigos ni el texto de los mensajes de WhatsApp.
// Fuera de espaciojano.com no hay Analytics (layouts/Base.astro), así que esto no hace nada.
const evento = (nombre: string, datos: Record<string, string> = {}) =>
  (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("event", nombre, datos);

const lugarDe = (el: Element) =>
  el.closest("dialog") ? "ventana"
    : el.closest("header.header") ? "encabezado"
    : el.closest("footer.footer, body > footer, .lienzo > footer") ? "pie"
    : el.closest("section[id]")?.id ?? "otro";

const inscrito = () => document.documentElement.classList.contains("inscrito");

// En captura: se lee el estado antes de que el sitio reaccione al clic.
document.addEventListener("click", (e) => {
  const objetivo = e.target as Element;
  const boton = objetivo.closest?.("[data-inscribir]");
  if (boton && !inscrito()) evento("tocar_inscribirme", { lugar: lugarDe(boton) });
  const whatsapp = objetivo.closest?.('a[href*="wa.me/"]');
  if (whatsapp) evento("contacto_whatsapp", { lugar: lugarDe(whatsapp), ya_inscrito: inscrito() ? "si" : "no" });
}, true);

// Una vez por visita a la página.
let empezo = false;
document.addEventListener("input", (e) => {
  const form = (e.target as Element).closest?.("[data-wizard], [data-form-inline]");
  if (!form || empezo) return;
  empezo = true;
  evento("empezar_formulario", { lugar: form.matches("[data-wizard]") ? "ventana" : "horarios" });
});

let observador: IntersectionObserver | undefined;
document.addEventListener("astro:page-load", () => {
  empezo = false;
  observador?.disconnect();
  const precios = document.getElementById("horarios");
  if (!precios || !("IntersectionObserver" in window)) return;
  // "Vio el precio": la sección llega a la mitad de la pantalla.
  observador = new IntersectionObserver((entradas) => {
    if (!entradas.some((x) => x.isIntersecting)) return;
    evento("ver_precios");
    observador?.disconnect();
  }, { rootMargin: "0px 0px -50% 0px" });
  observador.observe(precios);
});
