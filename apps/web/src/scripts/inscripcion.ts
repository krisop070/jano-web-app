// Interacción del flujo de conversión (PRD F3): modal de inscripción + formularios con estados reales.
// - Cualquier [data-inscribir="…"] abre el modal con ese horario preseleccionado.
// - Validación por campo (mensajes en voseo), estado "Enviando…", éxito en el mismo lugar y error de envío.
// - Sin servicio configurado (data-endpoint vacío) funciona en modo demostración: simula el envío.

const OPCION_GENERAL = "General";

const textosError = {
  nombreVacio: "Escribí tu nombre completo.",
  whatsappVacio: "Escribí tu número de WhatsApp.",
  whatsappInvalido: "Revisá el número: deben ser 8 dígitos, por ejemplo 8888 8888.",
  horarioVacio: "Elegí un horario o la opción de orientación.",
  envio: "No pudimos enviar tus datos. Probá de nuevo o escribinos por WhatsApp.",
};

// Acepta 8 dígitos de Nicaragua (empiezan en 2, 5, 7 u 8), con o sin +505, espacios o guiones.
function normalizarTelefono(valor: string): string | null {
  let digitos = valor.replace(/\D/g, "");
  if (digitos.length === 11 && digitos.startsWith("505")) digitos = digitos.slice(3);
  return /^[2578]\d{7}$/.test(digitos) ? digitos : null;
}

function mostrarError(form: HTMLFormElement, campo: string, mensaje: string) {
  const control = form.elements.namedItem(campo) as HTMLInputElement | HTMLSelectElement | null;
  const salida = form.querySelector<HTMLElement>(`[data-error="${campo}"]`);
  if (salida) salida.textContent = mensaje;
  control?.setAttribute("aria-invalid", mensaje ? "true" : "false");
}

function validar(form: HTMLFormElement): { nombre: string; whatsapp: string; horario: string } | null {
  const datos = new FormData(form);
  const nombre = String(datos.get("nombre") ?? "").trim();
  const telefono = normalizarTelefono(String(datos.get("whatsapp") ?? ""));
  const telefonoCrudo = String(datos.get("whatsapp") ?? "").trim();
  const horario = String(datos.get("horario") ?? "");

  const errores: [string, string][] = [
    ["nombre", nombre.length >= 3 ? "" : textosError.nombreVacio],
    ["whatsapp", telefono ? "" : telefonoCrudo ? textosError.whatsappInvalido : textosError.whatsappVacio],
    ["horario", horario ? "" : textosError.horarioVacio],
  ];
  errores.forEach(([campo, mensaje]) => mostrarError(form, campo, mensaje));

  const primero = errores.find(([, m]) => m);
  if (primero) {
    (form.elements.namedItem(primero[0]) as HTMLElement | null)?.focus();
    return null;
  }
  return { nombre, whatsapp: `+505${telefono}`, horario };
}

function reiniciar(caja: HTMLElement) {
  const form = caja.querySelector<HTMLFormElement>("[data-formulario]");
  const exito = caja.querySelector<HTMLElement>("[data-exito]");
  if (!form || !exito) return;
  form.hidden = false;
  exito.hidden = true;
  ["nombre", "whatsapp", "horario"].forEach((c) => mostrarError(form, c, ""));
  form.querySelector(".error-envio")?.remove();
}

async function enviar(form: HTMLFormElement) {
  const datos = validar(form);
  if (!datos) return;

  const boton = form.querySelector<HTMLButtonElement>("[data-enviar]");
  const textoOriginal = boton?.textContent ?? "";
  form.querySelector(".error-envio")?.remove();
  form.setAttribute("aria-busy", "true");
  if (boton) { boton.disabled = true; boton.textContent = "Enviando…"; }

  try {
    const endpoint = form.dataset.endpoint ?? "";
    if (endpoint) {
      const respuesta = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...datos, tipo: form.querySelector<HTMLSelectElement>("[data-horario]")?.selectedOptions[0]?.dataset.tipo ?? "inscripcion" }),
      });
      if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    } else {
      await new Promise((r) => setTimeout(r, 900)); // Modo demostración.
    }

    const caja = form.closest<HTMLElement>("[data-formulario-caja]");
    const exito = caja?.querySelector<HTMLElement>("[data-exito]");
    const tipo = form.querySelector<HTMLSelectElement>("[data-horario]")?.selectedOptions[0]?.dataset.tipo;
    if (exito) {
      // Éxito personalizado: confirma qué eligió, cuándo le escriben y qué sigue.
      const plazo = exito.dataset.tiempoRespuesta ?? "";
      const nombre = datos.nombre.split(/\s+/)[0];
      const titulo = exito.querySelector<HTMLElement>("[data-exito-titulo]");
      const texto = exito.querySelector<HTMLElement>("[data-exito-texto]");
      if (titulo) titulo.textContent = `¡Listo, ${nombre}! Recibimos tus datos`;
      if (texto) {
        texto.textContent =
          // El horario nunca va al final: termina en "p. m." y duplicaría el punto.
          tipo === "aviso" ? `Te anotamos para el horario ${datos.horario} y te avisamos por WhatsApp apenas abra ese grupo.`
          : tipo === "orientacion" ? `Te escribimos por WhatsApp ${plazo} para ayudarte a elegir el horario.`
          : `Para el horario ${datos.horario}, te escribimos por WhatsApp ${plazo} y confirmamos tu lugar.`;
      }
      const enlace = exito.querySelector<HTMLAnchorElement>("[data-exito-whatsapp]");
      if (enlace) {
        const mensaje = tipo === "aviso"
          ? `Hola, soy ${datos.nombre}. Quiero que me avisen cuando abra el grupo: ${datos.horario}`
          : `Hola, soy ${datos.nombre}. Acabo de dejar mis datos para el horario: ${datos.horario}`;
        enlace.href = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(mensaje)}`;
      }
    }
    form.hidden = true;
    form.reset();
    if (exito) { exito.hidden = false; exito.focus(); }
    registrarConversion(datos.horario);
  } catch {
    const aviso = document.createElement("p");
    aviso.className = "error-envio";
    aviso.setAttribute("role", "alert");
    aviso.textContent = textosError.envio;
    boton?.insertAdjacentElement("afterend", aviso);
  } finally {
    form.removeAttribute("aria-busy");
    if (boton) { boton.disabled = false; boton.textContent = textoOriginal; }
  }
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

function abrirModal(valor: string) {
  const modal = document.querySelector<HTMLDialogElement>("dialog[data-modal]");
  if (!modal) return false;
  // "General" (botones del hero, header y pasos) = sin horario elegido todavía.
  const elegido = valor === OPCION_GENERAL ? "" : valor;
  const titulo = modal.querySelector<HTMLElement>("[data-modal-titulo]");
  const subtitulo = modal.querySelector<HTMLElement>("[data-modal-subtitulo]");
  const opcion = elegido ? modal.querySelector<HTMLOptionElement>(`[data-horario] option[value="${CSS.escape(elegido)}"]`) : null;
  const tipo = opcion?.dataset.tipo;
  if (titulo) titulo.textContent = tipo === "aviso" ? "Quiero que me avisen" : "Quiero inscribirme";
  if (subtitulo) {
    subtitulo.textContent = tipo === "aviso" ? `Cuando abra el horario ${elegido}` : tipo === "convocatoria" ? `Horario: ${elegido}` : "";
    subtitulo.hidden = !subtitulo.textContent;
  }

  const caja = modal.querySelector<HTMLElement>("[data-formulario-caja]");
  if (caja) reiniciar(caja);
  const selector = modal.querySelector<HTMLSelectElement>("[data-horario]");
  if (selector) {
    const coincide = Array.from(selector.options).some((o) => o.value === elegido);
    selector.value = coincide ? elegido : "";
  }
  modal.showModal();
  document.documentElement.classList.add("modal-abierto");
  modal.querySelector<HTMLInputElement>('input[name="nombre"]')?.focus();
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
      if (abrirModal(disparador.dataset.inscribir ?? "")) e.preventDefault();
      return;
    }
    const modal = objetivo.closest<HTMLDialogElement>("dialog[data-modal]");
    if (objetivo.closest("[data-cerrar-modal]") || (modal && objetivo === modal && gestoDesdeFondo)) modal?.close();
  });

  document.addEventListener("close", (e) => {
    if ((e.target as HTMLElement).matches?.("dialog[data-modal]")) document.documentElement.classList.remove("modal-abierto");
  }, true);

  // En captura: corre antes que el router de Astro, que si no navegaría a /confirmacion.
  document.addEventListener("submit", (e) => {
    const form = e.target as HTMLFormElement;
    if (!form.matches("[data-formulario]")) return;
    e.preventDefault();
    e.stopPropagation();
    void enviar(form);
  }, true);

  // Al corregir un campo con error, el mensaje se va apenas el valor es válido.
  document.addEventListener("input", (e) => {
    const control = e.target as HTMLInputElement;
    const form = control.closest<HTMLFormElement>("[data-formulario]");
    if (!form || control.getAttribute("aria-invalid") !== "true") return;
    const valor = control.value.trim();
    const valido =
      control.name === "nombre" ? valor.length >= 3 :
      control.name === "whatsapp" ? normalizarTelefono(valor) !== null :
      valor !== "";
    if (valido) mostrarError(form, control.name, "");
  });
  document.addEventListener("change", (e) => {
    const control = e.target as HTMLSelectElement;
    const form = control.closest<HTMLFormElement>("[data-formulario]");
    if (form && control.name === "horario" && control.value) mostrarError(form, "horario", "");
  });
}
