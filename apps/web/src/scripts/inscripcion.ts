// Interacción del onboarding de inscripción (PRD F3): asistente de 2 pasos dentro del modal.
// - Cualquier [data-inscribir] abre el modal. No hay elección de horario: solo se inscribe al grupo convocado
//   (el formulario trae su horario y tipo en data-horario / data-tipo; sin convocatoria el tipo es "aviso").
// - Un solo paso (tus datos) → éxito en el mismo lugar.
// - Tras enviar, el navegador lo recuerda hasta que empieza el curso: los botones pasan a "Ver mi inscripción".
// - Validación por campo (mensajes en voseo), estado "Enviando…" y error de envío.
// - Sin servicio configurado (data-endpoint vacío) funciona en modo demostración: simula el envío.

const textosError = {
  nombreVacio: "Escribí tu nombre completo.",
  whatsappVacio: "Escribí tu número de WhatsApp.",
  whatsappInvalido: "Revisá el número: deben ser 8 dígitos, por ejemplo 8888 8888.",
  envio: "No pudimos enviar tus datos. Probá de nuevo o escribinos por WhatsApp.",
  numeroUsado: "Ese número ya está en otra inscripción. Si es tuyo, escribinos por WhatsApp y lo resolvemos.",
};

// Acepta 8 dígitos de Nicaragua (empiezan en 2, 5, 7 u 8), con o sin +505, espacios o guiones.
function normalizarTelefono(valor: string): string | null {
  let digitos = valor.replace(/\D/g, "");
  if (digitos.length === 11 && digitos.startsWith("505")) digitos = digitos.slice(3);
  return /^[2578]\d{7}$/.test(digitos) ? digitos : null;
}

function mostrarError(form: HTMLFormElement, campo: string, mensaje: string) {
  const control = form.elements.namedItem(campo);
  const salida = form.querySelector<HTMLElement>(`[data-error="${campo}"]`);
  if (salida) salida.textContent = mensaje;
  if (control instanceof HTMLInputElement && control.type !== "radio") control.setAttribute("aria-invalid", mensaje ? "true" : "false");
}

const estado = { horario: "", tipo: "" as "" | "convocatoria" | "aviso" };

function partes(form: HTMLFormElement) {
  const q = <T extends HTMLElement>(s: string) => form.querySelector<T>(s)!;
  return {
    paso: q("[data-paso]"),
    cuerpo: q("[data-cuerpo]"),
    enviar: q<HTMLButtonElement>("[data-enviar]"),
    exito: q("[data-exito]"),
  };
}

// ── Lo que la persona ya envió (solo en su navegador). ──
// `id`: lo asigna el servicio al inscribirse; permite corregir la misma inscripción. `duplicado`: ese número ya estaba registrado.
type Inscripcion = { nombre: string; whatsapp: string; horario: string; tipo: string; hasta: string; id?: string; codigo?: string; duplicado?: boolean };
type Respuesta = { id?: string; codigo?: string; duplicado?: boolean };
const CLAVE = "jano:inscripcion";
const TEXTO_VER = "Ver mi inscripción";
const TIEMPO_MAXIMO = 20_000; // ms de espera al servicio de inscripciones

const formModal = () => document.querySelector<HTMLFormElement>("[data-wizard]");

// Vale solo para la convocatoria actual y hasta el día en que empieza el curso.
function leer(): Inscripcion | null {
  try {
    const d = JSON.parse(localStorage.getItem(CLAVE) ?? "null") as Inscripcion | null;
    if (!d || d.hasta !== (formModal()?.dataset.hasta ?? d.hasta)) return null;
    if (d.hasta && Date.now() > Date.parse(`${d.hasta}T23:59:59-06:00`)) return null;
    return d;
  } catch { return null; }
}

function guardar(datos: { nombre: string; whatsapp: string; horario: string }, tipo: string, r: Respuesta = {}) {
  const nueva = !leer() && !r.duplicado;
  try { localStorage.setItem(CLAVE, JSON.stringify({ ...datos, tipo, hasta: formModal()?.dataset.hasta ?? "", ...(r.id ? { id: r.id } : {}), ...(r.codigo ? { codigo: r.codigo } : {}), ...(r.duplicado ? { duplicado: true } : {}) })); } catch { /* sin almacenamiento */ }
  aplicar();
  return nueva;
}

// Un solo botón de calendario: Apple abre el archivo .ics en su Calendario; el resto, Google Calendar ya rellenado.
function prepararCalendario() {
  if (/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) return;
  document.querySelectorAll<HTMLAnchorElement>("a[data-agendar]").forEach((a) => {
    a.href = a.dataset.agendar!;
    a.removeAttribute("download");
    a.target = "_blank";
    a.rel = "noopener";
  });
}

// Si ya envió sus datos, WhatsApp abre con el mismo mensaje del resumen (nombre y horario).
function actualizarWhatsapp(d: Inscripcion | null) {
  const form = formModal();
  if (!form) return;
  document.querySelectorAll<HTMLAnchorElement>("a.enlace-wa:not([data-exito-whatsapp])").forEach((a) => {
    a.dataset.hrefOriginal ??= a.href;
    a.href = d ? textosExito(form, d.tipo, d).enlace : a.dataset.hrefOriginal;
  });
}

// Refleja el estado en todo el sitio: botones, barra, "Cómo funciona" y formulario de escritorio.
function aplicar() {
  prepararCalendario();
  const d = leer();
  document.documentElement.classList.toggle("inscrito", Boolean(d));
  document.querySelectorAll<HTMLElement>("[data-inscribir]").forEach((b) => {
    b.dataset.textoOriginal ??= b.textContent?.trim() ?? "";
    b.textContent = d ? (b.closest("[data-barra]") ? "Ver" : TEXTO_VER) : b.dataset.textoOriginal;
    if (d && b.closest("[data-barra]")) b.setAttribute("aria-label", TEXTO_VER);
    else b.removeAttribute("aria-label");
  });
  document.querySelectorAll<HTMLFormElement>("[data-form-inline]").forEach((f) => pintarEnLinea(f, d));
  actualizarWhatsapp(d);
}

function pintarEnLinea(form: HTMLFormElement, d: Inscripcion | null) {
  const cuerpo = form.querySelector<HTMLElement>("[data-form-cuerpo]")!;
  const exito = form.querySelector<HTMLElement>("[data-exito-inline]")!;
  modoCorregir(form, false);
  cuerpo.hidden = Boolean(d);
  exito.hidden = !d;
  if (!d) return;
  const t = textosExito(form, d.tipo, d);
  exito.querySelector<HTMLElement>("[data-exito-titulo]")!.textContent = t.titulo;
  exito.querySelector<HTMLElement>("[data-exito-texto]")!.textContent = t.texto;
  exito.querySelector<HTMLAnchorElement>("[data-exito-whatsapp]")!.href = t.enlace;
  pintarCodigo(exito, d);
  // Sin token (número ya registrado) no se puede corregir: se resolvería por WhatsApp.
  exito.querySelector<HTMLElement>("[data-corregir-inline]")!.hidden = Boolean(d.duplicado);
  exito.querySelector<HTMLElement>("[data-exito-resumen]")!.textContent = `${d.nombre} · ${verTelefono(d.whatsapp)} · ${d.horario}`;
}

function rellenar(form: HTMLFormElement, d: Inscripcion) {
  (form.elements.namedItem("nombre") as HTMLInputElement).value = d.nombre;
  (form.elements.namedItem("whatsapp") as HTMLInputElement).value = d.whatsapp.slice(4);
}

// "Inscribir a otra persona" borra lo que recuerda el navegador. Si fue sin querer, durante 8 s un toast permite deshacerlo.
const TIEMPO_DESHACER = 8000;
let deshacerActivo: { toast: HTMLElement; temporizador: number } | null = null;
function cerrarDeshacer() {
  if (!deshacerActivo) return;
  const { toast, temporizador } = deshacerActivo;
  deshacerActivo = null;
  window.clearTimeout(temporizador);
  toast.classList.add("saliendo");
  toast.addEventListener("animationend", () => toast.remove(), { once: true });
  window.setTimeout(() => toast.remove(), 400); // por si el navegador no anima (movimiento reducido)
}

function ofrecerDeshacer(copia: { inscripcion: string | null; nombre: string | null }, enModal: boolean) {
  if (!copia.inscripcion) return;
  cerrarDeshacer();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.style.setProperty("--toast-duracion", `${TIEMPO_DESHACER}ms`);
  // Ícono: lámina "deshacer" pintada en aguada y lápiz; viene de una plantilla de la página, que ya trae la imagen optimizada.
  const icono = document.querySelector<HTMLTemplateElement>("template[data-toast-icono]")?.content.cloneNode(true);
  const texto = document.createElement("div");
  texto.className = "toast-texto";
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "toast-accion";
  boton.textContent = "Deshacer";
  boton.addEventListener("click", () => {
    cerrarDeshacer();
    try {
      localStorage.setItem(CLAVE, copia.inscripcion!);
      if (copia.nombre !== null) localStorage.setItem("jano:nombre", copia.nombre);
    } catch { /* sin almacenamiento */ }
    document.dispatchEvent(new CustomEvent("jano:nombre", { detail: copia.nombre ?? "" }));
    aplicar();
    const d = leer();
    if (!d) return;
    if (enModal) { const m = formModal(); if (m) { mostrarExito(m, d, d.tipo); partes(m).exito.focus(); } }
    else document.querySelector<HTMLElement>("[data-form-inline] [data-exito-inline]")?.focus();
  });
  toast.append(...(icono ? [icono] : []), texto, boton);
  // Dentro del modal, el toast debe vivir en el propio <dialog>: lo demás queda detrás de él.
  const dialogo = document.querySelector<HTMLElement>("dialog[data-modal][open]");
  (dialogo ?? document.body).append(toast);
  toast.classList.toggle("en-modal", Boolean(dialogo));
  // En el modal se apoya justo encima del pie, midiendo su altura real (cambia según el texto y el ancho).
  const pie = dialogo?.querySelector<HTMLElement>("[data-pie]");
  // Se mide desde el borde inferior del diálogo hasta el borde superior del pie (incluye el margen de abajo, que en escritorio es mayor).
  if (dialogo && pie) toast.style.setProperty("--toast-base", `${Math.max(0, Math.round(dialogo.getBoundingClientRect().bottom - pie.getBoundingClientRect().top))}px`);
  // El texto se escribe después de insertarlo para que los lectores de pantalla lo anuncien.
  requestAnimationFrame(() => {
    const titulo = document.createElement("strong");
    titulo.textContent = "Formulario limpio";
    const detalle = document.createElement("span");
    detalle.textContent = "Ya podés inscribir a otra persona.";
    texto.append(titulo, detalle);
  });
  deshacerActivo = { toast, temporizador: window.setTimeout(cerrarDeshacer, TIEMPO_DESHACER) };
}

function borrar() {
  try { localStorage.removeItem(CLAVE); localStorage.removeItem("jano:nombre"); } catch { /* sin almacenamiento */ }
  document.dispatchEvent(new CustomEvent("jano:nombre", { detail: "" }));
  document.querySelectorAll<HTMLFormElement>("[data-form-inline]").forEach((f) => f.reset());
  const form = formModal();
  if (form) reiniciar(form);
  aplicar();
}

// Al corregir: aparece "Cancelar" y el botón de envío pasa a "Guardar cambios".
function modoCorregir(form: HTMLFormElement, si: boolean) {
  form.toggleAttribute("data-corrigiendo", si);
  const cancelar = form.querySelector<HTMLElement>("[data-cancelar]");
  if (cancelar) cancelar.hidden = !si;
  const boton = form.querySelector<HTMLButtonElement>("[data-enviar], [data-enviar-inline]");
  if (!boton) return;
  boton.dataset.textoOriginal ??= boton.textContent?.trim() ?? "";
  boton.textContent = si ? "Guardar cambios" : boton.dataset.textoOriginal;
}

// Mismos datos que ya se enviaron: no se manda de nuevo.
function sinCambios(datos: { nombre: string; whatsapp: string }) {
  const d = leer();
  return Boolean(d && d.nombre === datos.nombre && d.whatsapp === datos.whatsapp);
}

// Pantalla de éxito del modal (también es "Ver mi inscripción").
// El código (J-0001) es el que la persona puede decirnos por WhatsApp. Solo lo devuelve el servicio al inscribirse:
// si el número ya estaba registrado (o no hay servicio) no se muestra nada, porque cualquiera podría escribir un número ajeno.
function pintarCodigo(contenedor: HTMLElement, d: { codigo?: string }) {
  const caja = contenedor.querySelector<HTMLElement>("[data-exito-codigo-caja]");
  if (!caja) return;
  caja.hidden = !d.codigo;
  const valor = caja.querySelector<HTMLElement>("[data-exito-codigo]")!;
  valor.innerHTML = "Tu código: <strong></strong>";
  valor.querySelector("strong")!.textContent = d.codigo ?? "";
  const info = caja.querySelector<HTMLElement>("[data-info-texto]")!;
  info.textContent = "Es tu número de inscripción. Mencionalo cuando nos escribas por WhatsApp y te damos seguimiento más rápido.";
  // Cada vez que se pinta, la explicación vuelve a estar cerrada.
  info.hidden = true;
  caja.querySelector("[data-info-codigo]")?.setAttribute("aria-expanded", "false");
}

function mostrarExito(form: HTMLFormElement, d: { nombre: string; whatsapp: string; horario: string; codigo?: string; duplicado?: boolean }, tipo: string) {
  modoCorregir(form, false);
  const p = partes(form);
  const t = textosExito(form, tipo, d);
  p.exito.querySelector<HTMLElement>("[data-exito-titulo]")!.textContent = t.titulo;
  p.exito.querySelector<HTMLElement>("[data-exito-texto]")!.textContent = t.texto;
  const enlace = form.querySelector<HTMLAnchorElement>("[data-exito-whatsapp]");
  if (enlace) enlace.href = t.enlace;
  pintarCodigo(p.exito, d);
  const corregirModal = p.exito.querySelector<HTMLElement>("[data-corregir]");
  if (corregirModal) corregirModal.hidden = Boolean(d.duplicado);
  const telefono = p.exito.querySelector<HTMLElement>("[data-exito-telefono]");
  if (telefono) telefono.textContent = verTelefono(d.whatsapp);
  p.paso.hidden = true;
  // El pie sigue visible, pero muestra solo las acciones del éxito (WhatsApp y agendar).
  form.dataset.estado = "exito";
  p.exito.hidden = false;
}

function validarDatos(form: HTMLFormElement, horario = estado.horario): { nombre: string; whatsapp: string; horario: string } | null {
  const datos = new FormData(form);
  const nombre = String(datos.get("nombre") ?? "").trim();
  const crudo = String(datos.get("whatsapp") ?? "").trim();
  const telefono = normalizarTelefono(crudo);
  const errores: [string, string][] = [
    ["nombre", nombre.length >= 3 ? "" : textosError.nombreVacio],
    ["whatsapp", telefono ? "" : crudo ? textosError.whatsappInvalido : textosError.whatsappVacio],
  ];
  errores.forEach(([campo, mensaje]) => mostrarError(form, campo, mensaje));
  const primero = errores.find(([, m]) => m);
  if (primero) {
    (form.elements.namedItem(primero[0]) as HTMLElement | null)?.focus();
    return null;
  }
  return { nombre, whatsapp: `+505${telefono}`, horario };
}

function reiniciar(form: HTMLFormElement) {
  const p = partes(form);
  form.reset();
  modoCorregir(form, false);
  estado.horario = form.dataset.horario ?? "";
  estado.tipo = (form.dataset.tipo ?? "") as typeof estado.tipo;
  delete form.dataset.estado;
  p.exito.hidden = true;
  p.paso.hidden = false;
  ["nombre", "whatsapp"].forEach((c) => mostrarError(form, c, ""));
  form.querySelector(".error-envio")?.remove();
}

// Envía los datos al servicio configurado; sin servicio (data-endpoint vacío) simula el envío (modo demostración).
async function postear(form: HTMLFormElement, datos: { nombre: string; whatsapp: string; horario: string }, tipo: string): Promise<Respuesta> {
  const endpoint = form.dataset.endpoint ?? "";
  if (!endpoint) {
    await new Promise((r) => setTimeout(r, 900));
    return {};
  }
  // Formato "texto plano": es una petición simple y el navegador no hace consulta previa (Google Apps Script no la admite).
  // `id`: el de la inscripción anterior de este navegador (para corregirla en lugar de duplicarla). `web`: campo trampa contra robots.
  const cuerpo = {
    ...datos, tipo: tipo || "inscripcion", convocatoria: formModal()?.dataset.hasta ?? "", id: leer()?.id ?? "",
    web: String(new FormData(form).get("web") ?? ""),
  };
  // Apps Script a veces tarda mucho o se cuelga: pasados 20 s se corta y se avisa, en vez de dejar "Enviando…" para siempre.
  const respuesta = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(cuerpo), signal: AbortSignal.timeout(TIEMPO_MAXIMO) });
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
  const r = (await respuesta.json()) as Respuesta & { ok?: boolean; error?: string };
  if (!r.ok) throw new Error(r.error ?? "envio");
  // Corregir a un número que ya pertenece a otra inscripción: no se cambia nada y se avisa.
  if (r.duplicado && leer()?.id) throw new Error("numero-usado");
  return { id: r.id || undefined, codigo: r.codigo || undefined, duplicado: r.duplicado };
}

// Textos de la pantalla de éxito (los usan el modal y el formulario en línea).
// "+50588888888" -> "+505 8888 8888"
const verTelefono = (t: string) => `${t.slice(0, 4)} ${t.slice(4, 8)} ${t.slice(8)}`;

function textosExito(form: HTMLFormElement, tipo: string, datos: { nombre: string; whatsapp: string; horario: string; codigo?: string; duplicado?: boolean }) {
  const nombre = datos.nombre.split(/\s+/)[0];
  return {
    titulo: datos.duplicado ? `¡Hola de nuevo, ${nombre}! Ya estás registrado` : `¡Listo, ${nombre}! Datos enviados`,
    texto: datos.duplicado ? "Ese número ya estaba en nuestra lista. Te escribimos por WhatsApp para confirmar tu cupo."
      : tipo === "aviso" ? "Te escribiremos por WhatsApp apenas abra el próximo grupo."
      : "Te escribimos por WhatsApp para confirmar tu cupo.",
    enlace: `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(tipo === "aviso"
      ? `Hola, soy ${datos.nombre}. Quiero que me avisen cuando abra el próximo grupo.`
      : `Hola, soy ${datos.nombre}. Acabo de dejar mis datos para el horario: ${datos.horario}${datos.codigo ? `. Mi código es ${datos.codigo}` : ""}`)}`,
  };
}

// Formulario en línea de la sección Horarios (desktop): mismo flujo, sin pasos; el éxito reemplaza al formulario.
async function enviarEnLinea(form: HTMLFormElement) {
  const tipo = form.dataset.tipo ?? "convocatoria";
  const datos = validarDatos(form, form.dataset.horario ?? "");
  if (!datos) return;
  if (sinCambios(datos)) { pintarEnLinea(form, leer()); form.querySelector<HTMLElement>("[data-exito-inline]")?.focus(); return; }
  const cuerpo = form.querySelector<HTMLElement>("[data-form-cuerpo]")!;
  const exito = form.querySelector<HTMLElement>("[data-exito-inline]")!;
  const boton = form.querySelector<HTMLButtonElement>("[data-enviar-inline]")!;
  const original = boton.textContent ?? "";
  form.querySelector(".error-envio")?.remove();
  form.setAttribute("aria-busy", "true");
  boton.disabled = true; boton.dataset.cargando = ""; boton.textContent = "Enviando…";
  try {
    const r = await postear(form, datos, tipo);
    const nueva = guardar(datos, tipo, r);
    exito.focus();
    recordarNombre(datos.nombre);
    if (nueva) registrarConversion(datos.horario);
  } catch (e) {
    const aviso = document.createElement("p");
    aviso.className = "error-envio";
    aviso.setAttribute("role", "alert");
    aviso.textContent = e instanceof Error && e.message === "numero-usado" ? textosError.numeroUsado : textosError.envio;
    cuerpo.append(aviso);
  } finally {
    form.removeAttribute("aria-busy");
    boton.disabled = false; delete boton.dataset.cargando;
    boton.textContent = form.hasAttribute("data-corrigiendo") ? original : boton.dataset.textoOriginal ?? original;
  }
}

// Desde el éxito: volver a los datos (ya rellenos) para corregirlos.
function corregir(form: HTMLFormElement) {
  const d = leer();
  reiniciar(form);
  if (d) { rellenar(form, d); modoCorregir(form, true); }
  form.querySelector<HTMLInputElement>('input[name="whatsapp"]')?.focus();
}

async function enviar(form: HTMLFormElement) {
  const datos = validarDatos(form);
  if (!datos) return;
  const p = partes(form);
  const previo = leer();
  if (previo && sinCambios(datos)) { reiniciar(form); mostrarExito(form, previo, previo.tipo); p.exito.focus(); return; }
  const textoOriginal = p.enviar.textContent ?? "";
  form.querySelector(".error-envio")?.remove();
  form.setAttribute("aria-busy", "true");
  p.enviar.disabled = true; p.enviar.dataset.cargando = ""; p.enviar.textContent = "Enviando…";

  try {
    const r = await postear(form, datos, estado.tipo);

    const nueva = guardar(datos, estado.tipo, r);
    mostrarExito(form, { ...datos, ...(r.codigo ? { codigo: r.codigo } : {}), ...(r.duplicado ? { duplicado: true } : {}) }, estado.tipo);
    p.exito.focus();
    recordarNombre(datos.nombre);
    if (nueva) registrarConversion(datos.horario);
  } catch (e) {
    const aviso = document.createElement("p");
    aviso.className = "error-envio";
    aviso.setAttribute("role", "alert");
    aviso.textContent = e instanceof Error && e.message === "numero-usado" ? textosError.numeroUsado : textosError.envio;
    p.paso.append(aviso);
  } finally {
    form.removeAttribute("aria-busy");
    p.enviar.disabled = false; delete p.enviar.dataset.cargando;
    p.enviar.textContent = form.hasAttribute("data-corrigiendo") ? textoOriginal : p.enviar.dataset.textoOriginal ?? textoOriginal;
  }
}

// El nombre queda en el navegador de la persona para mostrarlo en el certificado de muestra.
function recordarNombre(nombre: string) {
  try { localStorage.setItem("jano:nombre", nombre); } catch { /* sin almacenamiento: no pasa nada */ }
  document.dispatchEvent(new CustomEvent("jano:nombre", { detail: nombre }));
}

// Conversión (métrica norte del PRD): el éxito ocurre en el modal, sin cambiar de página,
// así que se registra una vista virtual de /confirmacion, igual que en el sitemap.
// Funciona con la analítica que se instale (Google Tag Manager, Google Analytics o Plausible); sin ninguna, no hace nada.
function registrarConversion(horario: string) {
  const w = window as unknown as {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    plausible?: (evento: string, opciones?: Record<string, unknown>) => void;
  };
  const ruta = `${import.meta.env.BASE_URL.replace(/\/?$/, "/")}confirmacion`;
  w.dataLayer?.push({ event: "page_view", page_path: ruta, page_title: "Confirmación", horario });
  w.gtag?.("event", "page_view", { page_path: ruta, page_title: "Confirmación" });
  w.gtag?.("event", "generate_lead", { horario });
  w.plausible?.("pageview", { u: `${location.origin}${ruta}` });
  document.dispatchEvent(new CustomEvent("jano:inscripcion", { detail: { horario, ruta } }));
}

// En escritorio no hay modal: se va a "Horarios y precio", donde está el formulario junto a la ficha.
function irAHorarios() {
  const seccion = document.getElementById("horarios");
  if (!seccion || !window.matchMedia("(min-width: 1024px)").matches) return false;
  const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  seccion.scrollIntoView({ behavior: reducir ? "auto" : "smooth", block: "start" });
  // El foco acompaña al desplazamiento: queda listo para escribir el nombre.
  seccion.querySelector<HTMLInputElement>('[data-form-inline] input[name="nombre"]')?.focus({ preventScroll: true });
  return true;
}

function abrirModal() {
  const modal = document.querySelector<HTMLDialogElement>("dialog[data-modal]");
  const form = modal?.querySelector<HTMLFormElement>("[data-wizard]");
  if (!modal || !form) return false;
  reiniciar(form);
  const d = leer();
  if (d) mostrarExito(form, d, d.tipo);
  modal.showModal();
  document.documentElement.classList.add("modal-abierto");
  (d ? partes(form).exito : form.querySelector<HTMLElement>("[data-paso] h2"))?.focus({ preventScroll: true });
  return true;
}

// Registro único (con transiciones entre páginas el script no se vuelve a ejecutar).
if (!(window as unknown as { __janoInscripcion?: boolean }).__janoInscripcion) {
  (window as unknown as { __janoInscripcion?: boolean }).__janoInscripcion = true;

  // El clic en el fondo cierra solo si el gesto también empezó en el fondo:
  // seleccionar texto dentro del formulario y soltar afuera no debe cerrar el modal.
  let gestoDesdeFondo = false;
  document.addEventListener("pointerdown", (e) => {
    gestoDesdeFondo = (e.target as HTMLElement).matches?.("dialog[data-modal]") ?? false;
  }, true);

  document.addEventListener("click", (e) => {
    const objetivo = e.target as HTMLElement;
    // El tooltip del código se cierra al tocar fuera de él.
    document.querySelectorAll<HTMLElement>("[data-info-texto]:not([hidden])").forEach((t) => {
      const caja = t.closest("[data-exito-codigo-caja]")!;
      if (!caja.contains(objetivo)) { t.hidden = true; caja.querySelector("[data-info-codigo]")?.setAttribute("aria-expanded", "false"); }
    });
    const info = objetivo.closest<HTMLElement>("[data-info-codigo]");
    if (info) {
      const texto = info.closest("[data-exito-codigo-caja]")!.querySelector<HTMLElement>("[data-info-texto]")!;
      texto.hidden = !texto.hidden;
      info.setAttribute("aria-expanded", String(!texto.hidden));
      return;
    }
    const disparador = objetivo.closest<HTMLElement>("[data-inscribir]");
    if (disparador && typeof HTMLDialogElement === "function") {
      // El botón del encabezado abre siempre el modal, sin mover la página.
      if (!disparador.closest("[data-header]") && !leer() && irAHorarios()) { e.preventDefault(); return; }
      if (abrirModal()) e.preventDefault();
      return;
    }
    const modal = objetivo.closest<HTMLDialogElement>("dialog[data-modal]");
    if (objetivo.closest("[data-cerrar-modal]") || (modal && objetivo === modal && gestoDesdeFondo)) { modal?.close(); return; }

    if (objetivo.closest("[data-borrar]")) {
      const enModal = Boolean(modal);
      let copia: { inscripcion: string | null; nombre: string | null } = { inscripcion: null, nombre: null };
      try { copia = { inscripcion: localStorage.getItem(CLAVE), nombre: localStorage.getItem("jano:nombre") }; } catch { /* sin almacenamiento */ }
      borrar();
      ofrecerDeshacer(copia, enModal);
      document.querySelector<HTMLInputElement>(`${enModal ? "[data-wizard]" : "[data-form-inline]"} input[name="nombre"]`)?.focus();
      return;
    }
    if (objetivo.closest("[data-corregir-inline]")) {
      const enLinea = objetivo.closest<HTMLFormElement>("[data-form-inline]")!;
      const d = leer();
      enLinea.querySelector<HTMLElement>("[data-exito-inline]")!.hidden = true;
      enLinea.querySelector<HTMLElement>("[data-form-cuerpo]")!.hidden = false;
      if (d) { rellenar(enLinea, d); modoCorregir(enLinea, true); }
      enLinea.querySelector<HTMLInputElement>('input[name="whatsapp"]')?.focus();
      return;
    }
    // Cancelar la corrección: vuelve al resumen sin enviar nada.
    if (objetivo.closest("[data-cancelar]")) {
      const f = objetivo.closest<HTMLFormElement>("form")!;
      const d = leer();
      f.querySelectorAll(".error-envio").forEach((e) => e.remove());
      ["nombre", "whatsapp"].forEach((c) => mostrarError(f, c, ""));
      if (f.matches("[data-form-inline]")) {
        pintarEnLinea(f, d);
        f.querySelector<HTMLElement>("[data-exito-inline]")?.focus();
      } else if (d) {
        reiniciar(f);
        mostrarExito(f, d, d.tipo);
        partes(f).exito.focus();
      }
      return;
    }
    const form = objetivo.closest<HTMLFormElement>("[data-wizard]");
    if (form && objetivo.closest("[data-corregir]")) corregir(form);
  });

  document.addEventListener("close", (e) => {
    if ((e.target as HTMLElement).matches?.("dialog[data-modal]")) document.documentElement.classList.remove("modal-abierto");
  }, true);

  // Escape cierra el tooltip del código (y no el modal, mientras haya uno abierto).
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const t = document.querySelector<HTMLElement>("[data-info-texto]:not([hidden])");
    if (!t) return;
    t.hidden = true; e.stopPropagation(); e.preventDefault();
    const b = t.closest("[data-exito-codigo-caja]")!.querySelector<HTMLElement>("[data-info-codigo]");
    b?.setAttribute("aria-expanded", "false"); b?.focus();
  }, true);
  document.addEventListener("astro:page-load", aplicar);
  window.addEventListener("storage", aplicar); // otra pestaña
  aplicar();

  // Enter envía. En captura: corre antes que el router de Astro.
  document.addEventListener("submit", (e) => {
    const form = e.target as HTMLFormElement;
    if (form.matches("[data-form-inline]")) { e.preventDefault(); e.stopPropagation(); void enviarEnLinea(form); return; }
    if (!form.matches("[data-wizard]")) return;
    e.preventDefault();
    e.stopPropagation();
    if (form.dataset.estado !== "exito") void enviar(form);
  }, true);

  // Al corregir un campo con error, el mensaje se va apenas el valor es válido.
  document.addEventListener("input", (e) => {
    const control = e.target as HTMLInputElement;
    // Si ya empezó a escribir otra inscripción, el "Deshacer" dejaría de tener sentido.
    if (control.closest("[data-wizard], [data-form-inline]")) cerrarDeshacer();
    const form = control.closest<HTMLFormElement>("[data-wizard], [data-form-inline]");
    if (!form || control.getAttribute("aria-invalid") !== "true") return;
    const valor = control.value.trim();
    const valido = control.name === "nombre" ? valor.length >= 3 : control.name === "whatsapp" ? normalizarTelefono(valor) !== null : valor !== "";
    if (valido) mostrarError(form, control.name, "");
  });
}
