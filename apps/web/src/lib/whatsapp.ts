import { escuela, mensajeWhatsApp } from "../content/curso";

// Enlace a WhatsApp con mensaje prellenado.
export function enlaceWhatsApp(mensaje = mensajeWhatsApp): string {
  return `https://wa.me/${escuela.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
