# Jano · Medición

Google Analytics 4, ID `G-WSJZMN23M7` (cuenta de la escuela). **Solo se carga en espaciojano.com**: ni en pruebas locales ni en dev.espaciojano.com.

Código: `layouts/Base.astro` (carga) y `scripts/medicion.ts` (eventos).

## El camino a la inscripción
| Paso | Evento | Detalle |
|---|---|---|
| 1. Entra | `page_view` | automático, con el origen de la visita |
| 2. Ve el precio | `ver_precios` | la sección "Horarios y precio" llega a media pantalla |
| 3. Quiere inscribirse | `tocar_inscribirme` | `lugar`: desde qué parte |
| 4. Empieza a escribir | `empezar_formulario` | `lugar`: ventana u horarios |
| 5. Envía sus datos | `generate_lead` | solo la primera vez (`scripts/inscripcion.ts`) |
| Aparte | `contacto_whatsapp` | `lugar` y `ya_inscrito` |

**Métrica norte del PRD** (interesados que terminan inscritos): `generate_lead` dice quién dejó sus datos; quién pagó se ve en la hoja de inscripciones (columna "Matrícula pagada").

## Privacidad
No se envían nombres ni teléfonos. En Google Analytics, dentro de "Medición mejorada", **"Clics de salida" debe estar desactivado**: guarda la dirección completa de los enlaces, y los de WhatsApp llevan el nombre de la persona.
