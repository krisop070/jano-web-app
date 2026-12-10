// Archivo de calendario (.ics) con la primera clase del grupo que abre: se agrega al calendario con un toque.
// Se genera al compilar a partir de los datos del curso (content/curso.ts); nada se escribe a mano.
import { convocatoria, curso, escuela, horarioConvocatoria } from "../content/curso";

// Managua no usa horario de verano: UTC-6 todo el año.
const aUtc = (fecha: string, hora: string) =>
  new Date(`${fecha}T${hora}:00-06:00`).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
// Las líneas de un .ics escapan comas, punto y coma y saltos de línea.
const texto = (t: string) => t.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

export function GET() {
  const abre = horarioConvocatoria();
  const { fecha, desde, hasta } = convocatoria.inicio;
  const lineas = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Jano Espacio Cultural//Inicio del curso//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:inicio-${fecha}@jano-espacio-cultural`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`,
    `DTSTART:${aUtc(fecha, desde)}`,
    `DTEND:${aUtc(fecha, hasta)}`,
    `SUMMARY:${texto(`Inicio del ${curso.nombre} · Jano`)}`,
    `LOCATION:${texto(escuela.direccion)}`,
    `DESCRIPTION:${texto(`Primera clase del grupo de los ${(abre?.dia ?? "martes").toLowerCase()}. Tu cupo se confirma al pagar la matrícula y el primer mes.`)}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "DESCRIPTION:Mañana empieza el curso en Jano",
    "TRIGGER:-P1D",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return new Response(lineas.join("\r\n") + "\r\n", {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
