// Datos estructurados (schema.org) para Google y los asistentes de IA.
// Todo sale de content/curso.ts: al cambiar una convocatoria, un precio o una pregunta, esto se actualiza solo.
// No se publica nada sin confirmar: sin año de fundación, sin cifra de estudiantes y sin cupos.
import { escuela, curso, convocatoria, preguntas, horarioConvocatoria } from "../content/curso";

const DIA_EN: Record<string, string> = { lunes: "Monday", martes: "Tuesday", miercoles: "Wednesday", jueves: "Thursday", viernes: "Friday", sabado: "Saturday", domingo: "Sunday" };
// "C$ 850" → "850"
const monto = (t: string) => t.replace(/[^\d.]/g, "");

export function datosEstructurados(sitio: string, imagen: string, descripcion: string) {
  const escuelaId = `${sitio}#escuela`;
  const lugar = {
    "@type": "PostalAddress",
    streetAddress: escuela.sede.senas,
    addressLocality: escuela.ciudad,
    addressNeighborhood: escuela.zona,
    addressCountry: "NI",
  };
  const organizacion = {
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": escuelaId,
    name: escuela.nombre,
    description: descripcion,
    url: sitio,
    image: imagen,
    telephone: escuela.telefono,
    address: lugar,
    geo: { "@type": "GeoCoordinates", latitude: escuela.coordenadas.lat, longitude: escuela.coordenadas.lng },
    hasMap: escuela.mapa,
    areaServed: { "@type": "City", name: escuela.ciudad },
    openingHoursSpecification: escuela.atencionSemanal.map((a) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: a.dias, opens: a.abre, closes: a.cierra })),
    sameAs: escuela.redes.map((r) => r.url),
  };

  const abre = horarioConvocatoria();
  const ofertas = [
    { "@type": "Offer", name: "Mensualidad", price: monto(curso.mensualidad.cs), priceCurrency: "NIO", availability: "https://schema.org/InStock", url: sitio },
    { "@type": "Offer", name: "Matrícula (pago único)", price: monto(curso.matricula.cs), priceCurrency: "NIO", availability: "https://schema.org/InStock", url: sitio },
  ];
  // Solo si hay convocatoria abierta: fecha de inicio y clase semanal del grupo que abre.
  const instancia = abre && {
    "@type": "CourseInstance",
    courseMode: "onsite",
    startDate: convocatoria.inicio.fecha,
    inLanguage: "es",
    location: { "@type": "Place", name: escuela.sede.titulo, address: lugar },
    courseSchedule: {
      "@type": "Schedule",
      repeatFrequency: "P1W",
      byDay: DIA_EN[abre.id],
      startTime: convocatoria.inicio.desde,
      endTime: convocatoria.inicio.hasta,
      scheduleTimezone: "America/Managua",
    },
  };
  const curso_ = {
    "@type": "Course",
    "@id": `${sitio}#curso`,
    name: curso.nombre,
    description: "Curso presencial de filosofía aplicada a la vida diaria. Una clase por semana durante 8 meses, sin conocimientos previos.",
    inLanguage: "es",
    provider: { "@id": escuelaId },
    timeRequired: "P8M",
    educationalCredentialAwarded: "Certificado de participación",
    offers: ofertas,
    ...(instancia ? { hasCourseInstance: instancia } : {}),
  };

  const faq = {
    "@type": "FAQPage",
    mainEntity: preguntas.map((p) => ({ "@type": "Question", name: p.pregunta, acceptedAnswer: { "@type": "Answer", text: p.respuesta } })),
  };
  const web = { "@type": "WebSite", "@id": `${sitio}#sitio`, name: escuela.nombre, url: sitio, inLanguage: "es", publisher: { "@id": escuelaId } };

  return { "@context": "https://schema.org", "@graph": [organizacion, web, curso_, faq] };
}
