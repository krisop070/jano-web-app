import type { ImageMetadata } from "astro";
import fotoCharlas from "../assets/actividades/charlas.jpg";
import fotoAjedrez from "../assets/actividades/ajedrez.jpg";
import fotoAstronomia from "../assets/actividades/astronomia.jpg";
import fotoLectura from "../assets/actividades/lectura.jpg";
import fotoPatio from "../assets/fotos/patio-charla.jpg";
import fotoCurie from "../assets/fotos/charla-curie.jpg";
import fotoAbrazo from "../assets/fotos/abrazo.jpg";
// Contenido del sitio: única fuente para todas las secciones, el modal y la confirmación.
// Pendiente de confirmar con Jano: horarios, fechas de inicio y dirección exacta.

export const escuela = {
  nombre: "Jano – Espacio Cultural",
  ciudad: "Managua",
  zona: "Los Robles",
  direccion: "Managua, Los Robles, del MIFIC 1c al sur, costado derecho. Contiguo a la clínica Vida Saludable, Casa 25.",
  // La que muestra la ficha del curso.
  direccionCorta: "Los Robles, Managua · Del MIFIC 1c al sur, costado derecho. Contiguo a la clínica Vida Saludable, Casa 25.",
  // La sede, separada en título y señas para que se lea de un vistazo (ficha del curso).
  sede: { titulo: "Sede Managua - Los Robles", senas: "Del MIFIC 1c al sur, costado derecho. Contiguo a la clínica Vida Saludable, Casa 25." },
  atencion: "Lunes a viernes · 2:00 p. m. – 7:00 p. m. · Sábados · 8:00 a. m. – 12:00 m.",
  // El mismo horario de atención, separado por franja (pie de página).
  atencionDetalle: [
    { dias: "Lunes a viernes", horas: "2:00 p. m. – 7:00 p. m." },
    { dias: "Sábados", horas: "8:00 a. m. – 12:00 m." },
  ],
  // El mismo horario de atención para Google (datos estructurados). Mantenerlo igual que `atencionDetalle`.
  atencionSemanal: [
    { dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], abre: "14:00", cierra: "19:00" },
    { dias: ["Saturday"], abre: "08:00", cierra: "12:00" },
  ],
  // Coordenadas del pin de la sede (las mismas que usa el enlace de Waze).
  coordenadas: { lat: 12.1251604, lng: -86.2636965 },
  // "Cómo llegar": enlace del pin de la sede en Google Maps.
  mapa: "https://maps.app.goo.gl/hbte7U8QrHG9AF287",
  // Waze no abre desde el enlace de Google: se arma con las coordenadas del mismo pin ("Jano espacio cultural").
  waze: "https://waze.com/ul?ll=12.1251604%2C-86.2636965&navigate=yes",
  whatsapp: "50584039797", // +505 8403 9797. Formato internacional, sin "+" ni espacios.
  telefono: "+505 8403 9797", // Cómo se muestra el mismo número.
  redes: [
    { nombre: "Instagram", url: "https://www.instagram.com/espaciojano" },
    { nombre: "Facebook", url: "https://www.facebook.com/share/1DxguU5wdd/" },
  ],
};

export const mensajeWhatsApp = "Hola, me gustaría recibir información sobre el curso de filosofía en Managua";

// Datos comunes del programa: aplican a cualquier horario.
export const curso = {
  nombre: "Curso de Filosofía Práctica",
  duracion: "8 meses",
  modalidad: "Presencial",
  sede: "Los Robles, Managua",
  proximoInicio: "Lunes 2 de febrero",
  // Precios en córdobas y dólares. Con los dos `usd` cargados aparece el selector C$ | USD; vacío = no se muestra.
  matricula: { cs: "C$ 370", usd: "US$ 10" },
  personas: 2480, // Personas que han pasado por el curso (prueba social).
  mensualidad: { cs: "C$ 850", usd: "US$ 23" },
};

// Estado de apertura de cada horario: depende de los grupos que se abren en cada ciclo.
// Cambiar aquí cuando se confirme un grupo nuevo.
export type EstadoApertura = "abierto" | "proximo" | "por-confirmar";

export const estadosApertura: Record<EstadoApertura, string> = {
  abierto: "Inscripciones abiertas",
  proximo: "Próxima apertura",
  "por-confirmar": "Por confirmar",
};

export interface Horario {
  id: string;
  dia: string;
  hora: string;
  franja: string; // Momento del día, para escanear rápido.
  estado: EstadoApertura;
  nota?: string; // Etiqueta destacada opcional.
}

// Cada día es un grupo distinto: se elige uno.
export const horarios: Horario[] = [
  { id: "lunes", dia: "Lunes", hora: "6:30 p. m. – 8:00 p. m.", franja: "Después del trabajo", estado: "por-confirmar" },
  { id: "jueves", dia: "Jueves", hora: "6:30 p. m. – 8:00 p. m.", franja: "Después del trabajo", estado: "por-confirmar" },
  { id: "sabado", dia: "Sábados", hora: "2:00 p. m. – 4:00 p. m.", franja: "Fin de semana", estado: "por-confirmar", nota: "Ideal si trabajás entre semana" },
];

// ── Convocatoria ──
// Los horarios son fijos, pero en cada convocatoria se abre un solo grupo.
// Para un período sin convocatoria, poné `abierta: false`: todo el sitio pasa a "Quiero que me avisen".
export const convocatoria = {
  abierta: true,
  horario: "lunes",        // id del horario que abre (ver `horarios`)
  mes: "enero",
  // Inicio para el calendario (.ics): fecha y horas locales de Managua (UTC-6, sin horario de verano).
  inicio: { fecha: "2027-01-04", desde: "18:30", hasta: "20:00" },
  fecha: "4 de enero de 2027", // Primer lunes de enero de 2027: fecha de apertura que se muestra en la ficha.
  // Cupos del grupo que abre. Dejalo en null hasta que Jano confirme el número:
  // sin número confirmado el sitio no muestra urgencia (ni "cupos" ni el punto que late).
  cupos: null as number | null,
};
export const horarioConvocatoria = (): Horario | undefined =>
  convocatoria.abierta ? horarios.find((h) => h.id === convocatoria.horario) : undefined;
// Urgencia moderada: solo con convocatoria abierta y un número de cupos confirmado.
export const hayUrgencia = () => Boolean(horarioConvocatoria() && convocatoria.cupos);
export const textoCupos = () => (hayUrgencia() ? `${convocatoria.cupos} cupos` : "");
// "convocatoria": se inscribe en el grupo que abre · "aviso": queda anotado para cuando abra ese día.
export const tipoHorario = (h: Horario) => (horarioConvocatoria()?.id === h.id ? "convocatoria" : "aviso");
export const grupoDe = (h: Horario) => `grupo de los ${h.dia.toLowerCase()}`;
export const textoConvocatoria = () => {
  const h = horarioConvocatoria();
  return h ? `Próxima apertura · ${convocatoria.fecha}` : "Próxima convocatoria: a confirmar";
};
export const textoPersonas = () => `+${curso.personas.toLocaleString("en-US")} estudiantes lo han tomado`;
// Fecha de inicio que se muestra en el resumen del modal: "4 de enero de 2027" (sin repetir el día del grupo).
export const textoInicio = () => (horarioConvocatoria() ? convocatoria.fecha : "A confirmar");

// Enlace que abre Google Calendar con la primera clase ya rellenada (Android y computadoras; Apple usa el .ics).
export const enlaceGoogleCalendar = () => {
  const { fecha, desde, hasta } = convocatoria.inicio;
  const local = (hora: string) => `${fecha.replaceAll("-", "")}T${hora.replace(":", "")}00`;
  const datos = new URLSearchParams({
    action: "TEMPLATE",
    text: `Inicio del ${curso.nombre} · Jano`,
    dates: `${local(desde)}/${local(hasta)}`,
    ctz: "America/Managua",
    location: escuela.direccion,
    details: "Primera clase del curso. Te escribiremos por WhatsApp para confirmar tu cupo.",
  });
  return `https://calendar.google.com/calendar/render?${datos}`;
};

// Etiqueta legible de un horario, usada en la tarjeta, el modal y el selector.
export const etiquetaHorario = (h: Horario) => `${h.dia} · ${h.hora}`;

export const incluye = [
  "Una clase presencial por semana",
  "Material de apoyo",
  "Acceso a clubes y charlas",
];

// Sección "El curso": tres bloques (creemos · el curso · además del curso).
export const creemos = {
  antetitulo: "En Jano creemos",
  titulo: "La filosofía no es solo para académicos.",
  texto: "Vive en las preguntas que te hacés un día cualquiera:",
  preguntas: [
    "qué hacer con tu tiempo,",
    "cómo superar lo difícil,",
    "cómo cuidar a quienes querés,",
    "qué significa vivir bien.",
  ],
  imagenAlt: "Grupo conversando en ronda en un aula de Jano", // Foto real pendiente.
};

// "El curso": cuatro momentos, cada uno con una frase corta y un marco de imagen.
// `boceto` es un dibujo provisorio en blanco y negro. Para usar una foto real, agregá `imagen`
// (import desde src/assets) y `alt`: el boceto se reemplaza solo.
export interface Momento {
  lineas: string[];
  boceto: "escritorio" | "pausa" | "cafe" | "ronda" | "semana" | "sede";                      // etiqueta corta en mayúscula sobre la frase
  deco: "hoja" | "olivo" | "pipal" | "bambu" | "taza" | "aire" | "idea" | "gente"; // decoración junto a la frase (planta, taza de café, aire, idea o gente)
  formato: "vertical" | "horizontal";
  imagen?: ImageMetadata;
  alt?: string;
}

export const elCurso = {
  antetitulo: "El curso",
  titulo: "Cómo es el curso",
  // Narrativa (persona Valeria): sin requisitos → una pausa en tu semana → café antes de clase → la clase → personas afines.
  // Sin "imagen", el marco muestra un boceto provisorio.
  momentos: [
    { lineas: ["No necesitás experiencia ni formación previa: empezás desde cero."], rotulo: "Sin requisitos", deco: "hoja", boceto: "escritorio", formato: "horizontal",
      imagen: fotoPatio, alt: "Una charla de noche en el patio de Jano: el público sentado bajo las luces escucha al expositor." },
    { lineas: ["Después del trabajo o de un día pesado: un lugar para bajar el ritmo y reconectar con vos."], rotulo: "Te relajás", deco: "aire", boceto: "pausa", formato: "vertical",
      imagen: fotoCurie, alt: "Una expositora presenta «Marie Curie, la búsqueda de la verdad como forma de vida» ante su público." },
    { lineas: ["Mientras empieza la clase: conversás con quienes están, con un café o algo de la cafetería."], rotulo: "Cuando llegás", deco: "taza", boceto: "cafe", formato: "horizontal",
      imagen: fotoCurie, alt: "Una expositora presenta «Marie Curie, la búsqueda de la verdad como forma de vida» ante su público." },
    { lineas: ["Clases presenciales : Te vas con ideas nuevas y algo concreto que te sirve en tu semana."], rotulo: "Un espacio físico", deco: "idea", boceto: "ronda", formato: "vertical",
      imagen: fotoCurie, alt: "Una expositora presenta «Marie Curie, la búsqueda de la verdad como forma de vida» ante su público." },
    { lineas: ["Compartí ideas, intereses y experiencias", "Conocerás personas afines a temas relacionados con la filosofía, cultura y voluntariado."], rotulo: "Gente con quien conectar", deco: "gente", boceto: "sede", formato: "horizontal",
      imagen: fotoAbrazo, alt: "Dos personas se abrazan sonriendo durante un encuentro en Jano." },
  ] as Momento[],
  cierre: { titulo: "Una vez por semana, en Los Robles, Managua.", detalle: "Con material de apoyo en cada módulo." },
};

export const ademas = {
  antetitulo: "Si sos estudiante",
  titulo: "Y querés más, hay clubes y charlas",
  texto: "Podés participar cuando quieras en charlas y clubes de lectura, ajedrez, astronomía e historia. Muy pronto, también yoga.",
  // Al pasar el cursor (o tocar) cada cuadro se abre y muestra un texto corto a su lado.
  actividades: [
    { tipo: "charlas", titulo: "Charlas", texto: "Encuentros abiertos para pensar juntos.",
      imagen: fotoCharlas as ImageMetadata, alt: "Charla en Jano: una expositora presenta «Marie Curie, la búsqueda de la verdad como forma de vida» ante el público.",
      detalle: "Encuentros abiertos y sin costo sobre temas cotidianos, para hacernos preguntas y pensar en voz alta." },
    { tipo: "lectura", titulo: "Club de lectura", texto: "Leemos y conversamos en grupo.",
      imagen: fotoLectura as ImageMetadata, alt: "Integrantes del club de lectura de Jano reunidos en el aula, sonriendo.",
      detalle: "Elegimos un libro juntos, lo leés a tu ritmo y nos reunimos a conversar sobre lo que nos dejó." },
    { tipo: "ajedrez", titulo: "Club de ajedrez", texto: "Pensar la jugada, sin apuro.",
      imagen: fotoAjedrez as ImageMetadata, alt: "Partidas de ajedrez en mesas largas en el corredor de Jano.",
      detalle: "Si nunca jugaste, aprendés desde cero. Partidas tranquilas para pensar antes de mover." },
    { tipo: "astronomia", titulo: "Club de astronomía", texto: "Mirar el cielo y hacernos preguntas.",
      imagen: fotoAstronomia as ImageMetadata, alt: "Charla del club de astronomía en Jano: el expositor explica las fases de la Luna proyectadas en pantalla.",
      detalle: "Miramos el cielo juntos y conversamos sobre las preguntas que despierta. No hace falta saber de astronomía." },
    { tipo: "historia", titulo: "Club de historia", texto: "Entender el presente mirando atrás.",
      detalle: "Recorremos épocas y culturas para entender de dónde vienen nuestras ideas y cómo llegamos hasta hoy." },
    { tipo: "yoga", titulo: "Club de yoga", texto: "Cuerpo y mente, en calma.", proximamente: true,
      detalle: "Muy pronto: prácticas suaves de respiración y movimiento para acompañar la reflexión. Si te interesa, escribinos y te avisamos." },
  ] as { tipo: "charlas" | "lectura" | "ajedrez" | "astronomia" | "historia" | "yoga"; titulo: string; texto: string; detalle: string; imagen?: ImageMetadata; alt?: string; proximamente?: boolean }[],
  nota: "Todo es opcional: vos decidís cuánto querés involucrarte.",
};

// Qué se estudia (PRD F2): temas en lenguaje cotidiano, sin listas de autores.
export const temas = [
  { titulo: "Conocerte mejor", texto: "Aprenderás a entender quién sos, qué querés y sentar las bases de nuevos hábitos para tu día a día.", motivo: "pipal" },
  { titulo: "Convivir con otros", texto: "Desarrollarás habilidades para escuchar, relacionarte con los demás y atravesar conflictos con más calma.", motivo: "olivo" },
  { titulo: "Sabiduría de muchas culturas", texto: "Aprovecharás enseñanzas del pensamiento de oriente y occidente aplicadas a problemas reales.", motivo: "loto" },
  { titulo: "Vivir con sentido", texto: "Llevarás lo aprendido a tu trabajo, tu casa y tu tiempo libre. Es criterio que podés aplicar cuando más lo necesitás.", motivo: "laurel" },
] as const;

// Cómo es una clase presencial típica (PRD F1).
export const dinamica = [
  { titulo: "Llegás y te recibimos", texto: "Un espacio tranquilo, sin pantallas ni apuros." },
  { titulo: "Una idea para pensar", texto: "El facilitador presenta un tema con ejemplos de la vida diaria." },
  { titulo: "Conversamos en ronda", texto: "Cada quien comparte si quiere. No hay respuestas incorrectas." },
  { titulo: "Te llevás una pregunta", texto: "Algo concreto para observar durante tu semana." },
];

export const proceso = [
  { icono: "calendar", titulo: "Conocé el curso", texto: "Revisás horario, precio y ubicación, sin compromiso." },
  { icono: "whatsapp", titulo: "Déjanos tus datos", texto: "Completás un formulario corto o nos escribís por WhatsApp." },
  { icono: "check", titulo: "Confirmamos tu cupo", texto: "El equipo de Jano te contacta para confirmar tu espacio y la matrícula." },
  { icono: "map-pin", titulo: "Tu primera clase", texto: "Llegás a la sede en Los Robles y empezás desde cero." },
] as const;

// `mapas`: agrega después de la respuesta los enlaces a Google Maps y Waze.
export const preguntas: { pregunta: string; respuesta: string; mapas?: boolean }[] = [
  {
    pregunta: "¿Cómo se paga?",
    respuesta: "Podés pagar en efectivo, por transferencia o con tarjeta de crédito. Tu inscripción queda confirmada cuando pagás la matrícula y el primer mes.",
  },
  {
    pregunta: "¿Puedo pagar en dólares?",
    respuesta: "Sí. Mostramos los precios en córdobas y en dólares para que elijas la moneda que te quede más cómoda.",
  },
  {
    pregunta: "¿Cómo llego a la sede?",
    respuesta: "¡Te esperamos! Estamos en Los Robles, Managua: del MIFIC 1 cuadra al sur, costado derecho, contiguo a la clínica Vida Saludable, casa 25.",
    mapas: true,
  },
  {
    pregunta: "¿Qué pasa si falto a una clase?",
    respuesta: "¡No te preocupés! Tu instructor con gusto te ayuda a ponerte al día: pueden coordinar una reposición o te comparte un resumen de lo que se vio.",
  },
  {
    pregunta: "¿Quiénes son los instructores?",
    respuesta: "Quienes enseñan en Jano salieron de nuestras propias aulas: estudiaron la filosofía, la vivieron en la comunidad y recibieron formación para enseñarla. Conocen la experiencia desde el lugar donde vos empezás.",
  },
];

// Servicio que recibe el formulario. Vacío = modo demostración (no se guarda nada).
export const formulario = {
  endpoint: import.meta.env.PUBLIC_FORM_ENDPOINT ?? "",
};

// Temario del curso: tres etapas, 17 temas numerados de corrido (según el afiche de la escuela).
export const temario = [
  { antes: "Para conocerse", destacado: "a sí mismo", tono: "petroleo", lamina: "lector",
    temas: ["Filosofía natural", "El hombre y el cosmos", "La sabiduría de la India", "El Tíbet y la vida interior", "Filosofía budista", "Confucio"] },
  { antes: "Para iniciar", destacado: "el cambio", tono: "terracota", lamina: "columna",
    temas: ["El reto de vivir en sociedad", "Platón y el mito de la caverna", "Aristóteles y la felicidad", "Los estoicos y la fortaleza interior", "Plotino y el trabajo interior", "Egipto y lo sagrado"] },
  { antes: "Para construir", destacado: "el futuro", tono: "ambar", lamina: "pergamino",
    temas: ["Filosofía de la historia", "La importancia de la transmisión", "Historia y mitología", "Ciclos y ritmos naturales", "Libertad y destino"] },
] as const;
