# Jano · Estándar de componentes

Medidas y estilos que usa hoy el sitio (`apps/web`). Colores, tipografía y escala de espaciado: [`design.md`](design.md).
Si algo difiere entre este archivo y la sección "Estándar visual del sitio" de `design.md`, vale este.

## Botones
Píldora (`--radius-boton` = `--radius-full`), texto con verbo, peso medio. Al presionar se encogen (`scale(0.97)`).

| Tipo | Componente | Estilo | Uso |
|---|---|---|---|
| Principal | `Button.astro` | petrol-600, texto claro, resplandor `0 12px 24px` petrol-600 al 25 % (hover: petrol-700) | La acción más importante de la vista |
| Arena (footer) | `Button.astro` | sand-300, texto oscuro, resplandor arena `0 12px 24px` al 25 % | Sobre fondo oscuro |
| Arena (barra inferior) | `Button.astro` `variante="secundario"` | resplandor `0 8px 20px` sand-300 al 28 % | Barra fija móvil |
| WhatsApp de tarjeta | `BotonWhatsapp.astro` | translúcido, borde interior petrol-700 al 20 %, icono 16, `--font-size-label-default` | Portada, tarjeta del curso, cierres de sección, formulario y resumen |
| WhatsApp del footer | `Button.astro` `variante="whatsapp"` | contorno claro sobre fondo oscuro, icono 20 | Solo el footer |

**Medidas**
- Móvil, grande: 48 px de alto; en secciones y footer, ancho `min(100%, 16rem)` centrado.
- Escritorio, grande: 48 px. Botón del header: 44 px.
- Barra inferior y botones compactos: 44 px (mínimo táctil).
- Resumen de inscripción: los dos botones de 18rem de ancho (`.exito-btn`), principal arriba y sin icono.

**Orden**
- WhatsApp primero y principal después en las secciones.
- En móvil, en la tarjeta del curso va primero el principal. La portada y "Cómo funciona" muestran solo el principal.

**Corregir datos:** "Cancelar" y "Guardar cambios" (compacto, 44 px) a la par y centrados.

> En Figma: componentes **Botón** y **Enlace de acción** (página Components); láminas de estándares y de flujo (Styles & Foundations).


## Enlaces de acción
| Tipo | Estilo | Ejemplo |
|---|---|---|
| Acción | icono 16 + texto de enlace (petrol-700), peso medio, sin subrayado, área 44 px | "Corregir mis datos", "Corregir" |
| Borrar | tenue, sin icono, **subrayado** | "Inscribir a otra persona" (con la nota "Tu inscripción sigue guardada…" encima) |
| Dentro de un párrafo | color de enlace y peso medio | "Google Maps o Waze" |

## Etiquetas y datos (tarjeta del curso y resumen)
- Etiqueta: icono 16 + texto pequeño en color secundario.
- Etiqueta → dato: `margin-block-end: var(--space-8)` en el `dt`.
- Dirección → "Ver ubicación en…": `var(--space-12)`.
- La dirección se llama **"Dirección"** en el resumen y "Cómo llegar" en la tarjeta.

**Rótulos del footer** ("Visitanos", "Cómo llegar", "Horario de atención", "Escríbenos"): todos iguales, mayúsculas pequeñas, semibold, sand-300.

**Píldora de próxima apertura** (`BannerApertura.astro`, variante `arena`): mismo alto en portada y tarjeta, texto `--color-texto-deep` (sand-700).

## Espaciados
| Dónde | Valor |
|---|---|
| Sección, arriba y abajo | 48 móvil · 96 / 48 desde 768 px |
| Antetítulo → título → bajada (`.encabezado`) | `--space-8` |
| Encabezado → contenido | `--layout-block-gap` |
| Tarjeta del curso, entre bloques | `--space-32` |
| Tarjeta: precio → píldora | `--space-24` |
| Tarjeta: píldora → título | `--space-4` |
| Entre botones apilados | `--space-12` |

## Tarjetas
Radio `--radius-superficie` (16 px). Clubes y charlas: foto a sangre arriba, sin degradado ni padding; título y texto debajo; sin textura sobre la foto.

## Campos
Etiqueta visible fuera de la caja, ayuda debajo, error en texto debajo del campo. WhatsApp con prefijo fijo `+505`.

## Preguntas frecuentes (una sola fuente)

La sección "Preguntas frecuentes" (`Confianza.astro`) y el panel del botón flotante (`PanelDudas.astro`) leen la misma lista: `preguntas` en `apps/web/src/content/curso.ts`.

- Para agregar, quitar o cambiar una pregunta, editá solo esa lista. Se refleja en los dos lugares.
- No escribas preguntas ni respuestas directamente en los componentes.
- Con `mapas: true`, la respuesta suma los enlaces a Google Maps y Waze (`EnlacesMapas.astro`).

## Menú móvil

Panel petrol-900 a pantalla completa que forma una sola superficie con la cabecera (logo en blanco, acabado de pared suave). **Inicio** y **Sobre Jano – Espacio Cultural** en Playfair `heading-h3`, cada uno con una línea de detalle y flecha; la página actual va en sand-300. El Jano bifronte es marca de agua al pie. Abajo, ubicación, WhatsApp en píldora y redes. Bloquea el fondo, se cierra con la X o Esc y oculta las barras flotantes. Al elegir una opción, esta se enciende y avanza, las demás se atenúan y después de 360 ms navega (sin espera con `prefers-reduced-motion`). En escritorio los enlaces van en línea ("El curso", "Horarios y precio", "Cómo funciona", "Sobre Jano").

## Botón "Regresar"

Píldora de 44px con borde petrol-700 al 20 %, fondo blanco translúcido, texto petrol-700 e ícono de flecha. Al pasar el cursor la flecha se corre; al presionar se hunde. Lo usa la página institucional (`Header` con la prop `regresar`).

## Etiqueta de estado

`EtiquetaEstado.astro` (`estado="hecho" | "actual"`): píldora pequeña, `label-small` medium, relleno lateral 8.

| Estado | Texto | Fondo | Texto color |
|---|---|---|---|
| hecho | "Hecho" | green-50 | text-success |
| actual | "En curso" | petrol-50 | petrol-700 |

La usan el seguimiento de la inscripción y "Cómo funciona". En Figma: componente **Etiqueta de estado**.

## Éxito de la inscripción
`SelloExito` (lámina "sello" en aguada y lápiz, pintada con `tools/ilustraciones/laminas/sello-exito.js`; brota una vez, quieta con `prefers-reduced-motion`) y `PasosInscripcion` (lista ordenada de 4 pasos: marca verde con check = hecho, aro petrol-700 con punto que late = en curso, aro gris = pendiente; conector verde hasta donde se avanzó). Los usan el modal y el formulario de escritorio. Los pasos y su lógica están en `docs/flujo-inscripcion.md`.
