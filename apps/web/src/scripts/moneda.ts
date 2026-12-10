// Moneda elegida con el selector C$ | USD. Se respeta en todo el sitio (ficha, formulario, pasos, resumen y
// mensaje de WhatsApp) y el navegador la recuerda. Cada precio trae las dos versiones: [data-cs] y [data-usd].
export type Moneda = "cs" | "usd";
const CLAVE = "jano:moneda";
let elegida: Moneda | null = null; // respaldo si el navegador no deja guardar

export function leerMoneda(): Moneda {
  if (elegida) return elegida;
  try { return localStorage.getItem(CLAVE) === "usd" ? "usd" : "cs"; } catch { return "cs"; }
}

function pintar() {
  // Sin selector en la página no hay precios en dólares que mostrar.
  if (!document.querySelector("[data-usd]")) return;
  const moneda = leerMoneda();
  document.querySelectorAll<HTMLElement>("[data-cs]").forEach((el) => (el.hidden = moneda !== "cs"));
  document.querySelectorAll<HTMLElement>("[data-usd]").forEach((el) => (el.hidden = moneda !== "usd"));
  document.querySelectorAll<HTMLButtonElement>("[data-moneda]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.moneda === moneda)));
}

document.addEventListener("click", (e) => {
  const boton = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-moneda]");
  if (!boton) return;
  elegida = boton.dataset.moneda === "usd" ? "usd" : "cs";
  try { localStorage.setItem(CLAVE, elegida); } catch { /* sin almacenamiento */ }
  document.querySelectorAll("[data-precios]").forEach((tarjeta) => tarjeta.classList.add("cambiada")); // anima las cifras
  pintar();
  document.dispatchEvent(new CustomEvent("jano:moneda"));
});
// Otra pestaña cambió la moneda.
window.addEventListener("storage", (e) => { if (e.key === CLAVE) { elegida = null; pintar(); document.dispatchEvent(new CustomEvent("jano:moneda")); } });
document.addEventListener("astro:page-load", pintar);
pintar();
