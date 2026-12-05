// Interacción del onboarding de inscripción (PRD F3): asistente de 2 pasos dentro del modal.
// - Cualquier [data-inscribir] abre el modal. No hay elección de horario: solo se inscribe al grupo convocado
//   (el formulario trae su horario y tipo en data-horario / data-tipo; sin convocatoria el tipo es "aviso").
// - Pasos: 1 · el curso → 2 · tus datos → éxito en el mismo lugar.
// - Validación por campo (mensajes en voseo), estado "Enviando…" y error de envío.
// - Sin servicio configurado (data-endpoint vacío) funciona en modo demostración: simula el envío.

const TITULOS = ["El curso", "Tus datos"];
const TOTAL = TITULOS.length;

const textosError = {
  nombreVacio: "Escribí tu nombre completo.",
  whatsappVacio: "Escribí tu número de WhatsApp.",
  whatsappInvalido: "Revisá el número: deben ser 8 dígitos, por ejemplo 8888 8888.",
  envio: "No pudimos enviar tus datos. Probá de nuevo o escribinos por WhatsApp.",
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

// `origen`: paso con el que se abrió el modal (0 = ficha, 1 = datos). Si se abrió directo en los datos, "Atrás" lo cierra.
const estado = { actual: 0, origen: 0, horario: "", tipo: "" as "" | "convocatoria" | "aviso" };

function partes(form: HTMLFormElement) {
  const q = <T extends HTMLElement>(s: string) => form.querySelector<T>(s)!;
  return {
    pasos: [...form.querySelectorAll<HTMLElement>("[data-paso]")],
    segmentos: [...form.querySelectorAll<HTMLElement>("[data-seg]")],
    progresoTexto: q("[data-progreso-texto]"),
    cuerpo: q("[data-cuerpo]"),
    pie: q("[data-pie]"),
    atras: q<HTMLButtonElement>("[data-anterior]"),
    siguiente: q<HTMLButtonElement>("[data-siguiente]"),
    enviar: q<HTMLButtonElement>("[data-enviar]"),
    exito: q("[data-exito]"),
    cab: q("[data-cab]"),
    eco: form.querySelector<HTMLElement>("[data-eco]"),
  };
}

function ir(form: HTMLFormElement, k: number, enfocar = true) {
  if (k < 0 || k >= TOTAL) return;
  const p = partes(form);
  const atras = k < estado.actual;
  estado.actual = k;
  p.pasos.forEach((paso, j) => {
    paso.classList.toggle("activo", j === k);
    paso.classList.toggle("desde-atras", j === k && atras);
    paso.inert = j !== k;
  });
  p.segmentos.forEach((s, j) => { s.classList.toggle("actual", j === k); s.classList.toggle("hecho", j < k); });
  p.progresoTexto.textContent = `Paso ${k + 1} de ${TOTAL}`;
  form.style.setProperty("--avance", String(k / TOTAL));
  const porcentaje = form.querySelector("[data-porcentaje]");
  if (porcentaje) porcentaje.textContent = `${Math.round((k / TOTAL) * 100)}%`;
  p.atras.hidden = k === 0;
  p.siguiente.hidden = k === TOTAL - 1;
  p.enviar.hidden = k !== TOTAL - 1;
  if (p.eco) p.eco.hidden = k !== TOTAL - 1; // el resumen "día · hora · mensualidad" va encima del botón final
  p.cuerpo.scrollTo({ top: 0 });
  if (enfocar) {
    const objetivo = k === TOTAL - 1 ? p.pasos[k].querySelector<HTMLElement>('input[name="nombre"]') : p.pasos[k].querySelector<HTMLElement>("h2");
    objetivo?.focus({ preventScroll: true });
  }
}

function avanzar(form: HTMLFormElement) {
  ir(form, estado.actual + 1);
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
  estado.horario = form.dataset.horario ?? "";
  estado.tipo = (form.dataset.tipo ?? "") as typeof estado.tipo;
  delete form.dataset.estado;
  p.exito.hidden = true;
  p.cab.hidden = false;
  p.pie.hidden = false;
  p.cuerpo.querySelectorAll<HTMLElement>("[data-paso]").forEach((s) => (s.hidden = false));
  ["nombre", "whatsapp"].forEach((c) => mostrarError(form, c, ""));
  form.querySelector(".error-envio")?.remove();
}

// Envía los datos al servicio configurado; sin servicio (data-endpoint vacío) simula el envío (modo demostración).
async function postear(form: HTMLFormElement, datos: { nombre: string; whatsapp: string; horario: string }, tipo: string) {
  const endpoint = form.dataset.endpoint ?? "";
  if (endpoint) {
    const respuesta = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...datos, tipo: tipo || "inscripcion" }),
    });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
  } else {
    await new Promise((r) => setTimeout(r, 900));
  }
}

// Textos de la pantalla de éxito (los usan el modal y el formulario en línea).
// "+50588888888" -> "+505 8888 8888"
const verTelefono = (t: string) => `${t.slice(0, 4)} ${t.slice(4, 8)} ${t.slice(8)}`;

function textosExito(form: HTMLFormElement, tipo: string, datos: { nombre: string; whatsapp: string; horario: string }) {
  const nombre = datos.nombre.split(/\s+/)[0];
  return {
    titulo: `¡Listo, ${nombre}! Recibimos tus datos`,
    texto: tipo === "aviso" ? "Te escribiremos por WhatsApp apenas abra el próximo grupo."
      : "Te escribiremos por WhatsApp en menos de 24 horas para confirmar tu cupo.",
    enlace: `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(tipo === "aviso"
      ? `Hola, soy ${datos.nombre}. Quiero que me avisen cuando abra el próximo grupo.`
      : `Hola, soy ${datos.nombre}. Acabo de dejar mis datos para el horario: ${datos.horario}`)}`,
  };
}

// Formulario en línea de la sección Horarios (desktop): mismo flujo, sin pasos; el éxito reemplaza al formulario.
async function enviarEnLinea(form: HTMLFormElement) {
  const tipo = form.dataset.tipo ?? "convocatoria";
  const datos = validarDatos(form, form.dataset.horario ?? "");
  if (!datos) return;
  const cuerpo = form.querySelector<HTMLElement>("[data-form-cuerpo]")!;
  const exito = form.querySelector<HTMLElement>("[data-exito-inline]")!;
  const boton = form.querySelector<HTMLButtonElement>("[data-enviar-inline]")!;
  const original = boton.textContent ?? "";
  form.querySelector(".error-envio")?.remove();
  form.setAttribute("aria-busy", "true");
  boton.disabled = true; boton.textContent = "Enviando…";
  try {
    await postear(form, datos, tipo);
    const t = textosExito(form, tipo, datos);
    const titulo = exito.querySelector<HTMLElement>("[data-exito-titulo]");
    const texto = exito.querySelector<HTMLElement>("[data-exito-texto]");
    const enlace = exito.querySelector<HTMLAnchorElement>("[data-exito-whatsapp]");
    if (titulo) titulo.textContent = t.titulo;
    if (texto) texto.textContent = t.texto;
    if (enlace) enlace.href = t.enlace;
    cuerpo.hidden = true;
    exito.hidden = false;
    exito.focus();
    recordarNombre(datos.nombre);
    registrarConversion(datos.horario);
  } catch {
    const aviso = document.createElement("p");
    aviso.className = "error-envio";
    aviso.setAttribute("role", "alert");
    aviso.textContent = textosError.envio;
    cuerpo.append(aviso);
  } finally {
    form.removeAttribute("aria-busy");
    boton.disabled = false; boton.textContent = original;
  }
}

// Desde el éxito: volver al paso de datos para corregir el número (los campos conservan lo escrito).
function corregir(form: HTMLFormElement) {
  const p = partes(form);
  p.exito.hidden = true;
  p.pasos.forEach((s) => (s.hidden = false));
  p.pie.hidden = false;
  delete form.dataset.estado;
  ir(form, TOTAL - 1, false);
  form.querySelector<HTMLInputElement>('input[name="whatsapp"]')?.focus();
}

async function enviar(form: HTMLFormElement) {
  const datos = validarDatos(form);
  if (!datos) return;
  const p = partes(form);
  const textoOriginal = p.enviar.textContent ?? "";
  form.querySelector(".error-envio")?.remove();
  form.setAttribute("aria-busy", "true");
  p.enviar.disabled = true; p.enviar.textContent = "Enviando…";

  try {
    await postear(form, datos, estado.tipo);

    // Éxito personalizado: confirma qué eligió, cuándo le escriben y qué sigue.
    const t = textosExito(form, estado.tipo, datos);
    const titulo = p.exito.querySelector<HTMLElement>("[data-exito-titulo]");
    const texto = p.exito.querySelector<HTMLElement>("[data-exito-texto]");
    const enlace = p.exito.querySelector<HTMLAnchorElement>("[data-exito-whatsapp]");
    if (titulo) titulo.textContent = t.titulo;
    if (texto) texto.textContent = t.texto;
    if (enlace) enlace.href = t.enlace;
    const telefono = p.exito.querySelector<HTMLElement>("[data-exito-telefono]");
    if (telefono) telefono.textContent = verTelefono(datos.whatsapp);
    const horarioEnviado = datos.horario;
    p.pasos.forEach((s) => (s.hidden = true));
    // El pie sigue visible, pero muestra solo las acciones del éxito (WhatsApp y agendar).
    form.dataset.estado = "exito";
    p.exito.hidden = false;
    p.exito.focus();
    recordarNombre(datos.nombre);
    registrarConversion(horarioEnviado);
  } catch {
    const aviso = document.createElement("p");
    aviso.className = "error-envio";
    aviso.setAttribute("role", "alert");
    aviso.textContent = textosError.envio;
    p.pasos[TOTAL - 1].append(aviso);
  } finally {
    form.removeAttribute("aria-busy");
    p.enviar.disabled = false; p.enviar.textContent = textoOriginal;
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

// En escritorio no hay modal: se va a "Horarios e inversión", donde está el formulario junto a la ficha.
function irAHorarios() {
  const seccion = document.getElementById("horarios");
  if (!seccion || !window.matchMedia("(min-width: 1024px)").matches) return false;
  const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  seccion.scrollIntoView({ behavior: reducir ? "auto" : "smooth", block: "start" });
  // El foco acompaña al desplazamiento: queda listo para escribir el nombre.
  seccion.querySelector<HTMLInputElement>('[data-form-inline] input[name="nombre"]')?.focus({ preventScroll: true });
  return true;
}

// `paso` = 2 abre directo en "Tus datos" (para quien ya decidió inscribirse desde la ficha de Horarios e inversión).
function abrirModal(paso = 1) {
  const modal = document.querySelector<HTMLDialogElement>("dialog[data-modal]");
  const form = modal?.querySelector<HTMLFormElement>("[data-wizard]");
  if (!modal || !form) return false;
  reiniciar(form);
  estado.origen = paso === 2 ? TOTAL - 1 : 0;
  ir(form, estado.origen, false);
  modal.showModal();
  document.documentElement.classList.add("modal-abierto");
  form.querySelector<HTMLElement>(`[data-paso='${estado.actual}'] h2`)?.focus({ preventScroll: true });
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
    const disparador = objetivo.closest<HTMLElement>("[data-inscribir]");
    if (disparador && typeof HTMLDialogElement === "function") {
      if (irAHorarios()) { e.preventDefault(); return; }
      if (abrirModal(Number(disparador.dataset.inscribirPaso) || 1)) e.preventDefault();
      return;
    }
    const modal = objetivo.closest<HTMLDialogElement>("dialog[data-modal]");
    if (objetivo.closest("[data-cerrar-modal]") || (modal && objetivo === modal && gestoDesdeFondo)) { modal?.close(); return; }

    const form = objetivo.closest<HTMLFormElement>("[data-wizard]");
    if (!form) return;
    if (objetivo.closest("[data-anterior]")) {
      if (estado.actual <= estado.origen) modal?.close();
      else ir(form, estado.actual - 1);
    }
    else if (objetivo.closest("[data-corregir]")) corregir(form);
    else if (objetivo.closest("[data-siguiente]")) avanzar(form);
  });

  document.addEventListener("close", (e) => {
    if ((e.target as HTMLElement).matches?.("dialog[data-modal]")) document.documentElement.classList.remove("modal-abierto");
  }, true);

  // Enter avanza de paso; en el último, envía. En captura: corre antes que el router de Astro.
  document.addEventListener("submit", (e) => {
    const form = e.target as HTMLFormElement;
    if (form.matches("[data-form-inline]")) { e.preventDefault(); e.stopPropagation(); void enviarEnLinea(form); return; }
    if (!form.matches("[data-wizard]")) return;
    e.preventDefault();
    e.stopPropagation();
    if (estado.actual < TOTAL - 1) avanzar(form);
    else void enviar(form);
  }, true);

  // Al corregir un campo con error, el mensaje se va apenas el valor es válido.
  document.addEventListener("input", (e) => {
    const control = e.target as HTMLInputElement;
    const form = control.closest<HTMLFormElement>("[data-wizard], [data-form-inline]");
    if (!form || control.getAttribute("aria-invalid") !== "true") return;
    const valor = control.value.trim();
    const valido = control.name === "nombre" ? valor.length >= 3 : control.name === "whatsapp" ? normalizarTelefono(valor) !== null : valor !== "";
    if (valido) mostrarError(form, control.name, "");
  });
}
