# Jano · Guía de estilo

Fuente de verdad: archivo de Figma **Jano - UI kit** (v0.1). El código consume los tokens de
`packages/design-tokens/tokens.css`. Para actualizar tras cambios en Figma, usar `/sync-design`.

Documentos que acompañan: [`componentes.md`](componentes.md) (botones, enlaces, etiquetas, espaciados) y [`flujo-inscripcion.md`](flujo-inscripcion.md) (recorrido y estados).

> Regla de oro: en el código **siempre tokens, nunca valores sueltos** (`var(--color-text-primary)`, no `#1b2b31`).

## Marca y audiencia
Escuela de filosofía en Managua (Los Robles). Cultura cercana, sin barreras: no hace falta saber filosofía.
Idioma del sitio: español (`lang="es"`).

## Color
- **Marca:** petróleo `--color-petrol-600` (#016b87), arena `--color-sand-300` (#e0bd93), terracota `--color-terracota-500` (#d1573b).
- **Fondo de página:** `--color-surface-page` (#fffbf3). Tarjetas: `--color-surface-card` (blanco).
- **Usar semánticos, no primitivos:** `text-*`, `surface-*`, `border-*`, `action-*`, `icon-*`, `status-*`.
- **Primitivos** (`--color-<familia>-<50…900>`) solo para definir semánticos o casos excepcionales.
- Estados: success (verde), warning (ámbar), error (rojo), info (petróleo).

## Tipografía
| Rol | Familia | Mobile (<768px) | Desktop (≥768px) |
|---|---|---|---|
| Display hero | Playfair Display | 40 / 48 | 64 / 72 |
| Display number | Playfair Display semibold | 36 / 44 | 44 / 52 |
| H1 · H2 | Playfair Display | 32/40 · 28/36 | 48/56 · 36/44 |
| H3 · H4 | Playfair Display semibold | 24/32 · 20/28 | 28/36 · 22/30 |
| Body large · reading | Poppins · DM Sans (lectura larga) | 17 / 28 | 18 / 30 |
| Body default · small | Poppins | 16/26 · 14/22 | igual |
| Label large · default · small | Poppins medium | 16/24 · 14/20 · 12/16 | igual |
| Eyebrow | Poppins medium, mayúsculas, tracking 0.06em | 13 / 20 | 14 / 20 |
| Caption | Poppins | 12 / 18 | igual |

- Mobile hasta 767px, desktop desde 768px (tablet usa la escala de desktop). Los tokens `--font-size-*` cambian solos con el breakpoint.
- Campos y botones con 16px mínimo. Nunca texto clave en Caption.
- Texto corrido: 65–75 caracteres por línea.

## Espaciado
Escala: 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120 (`--space-*`).
Layout: `--layout-section-gap` 64 / 80 / 120 (mobile / tablet / desktop) · `--layout-stack-gap` 24 · `--layout-block-gap` 48 · `--card-padding` 40 · `--card-gap` 16.
Controles: alto 40 / 48 / 56 (`--control-sm|md|lg`).

## Grilla y breakpoints (mobile primero)
| | Mobile | Tablet | Desktop |
|---|---|---|---|
| Rango | hasta 767px | 768–1023px | desde 1024px |
| Columnas | 4 | 8 | 12 |
| Gutter | 16 | 24 | 24 |
| Margen | 20 | 32 | 120 |
| Ancho máx. | 100% | 100% | 1200 |

Usar la clase `.container` y los tokens `--grid-*`. Patrones: hero 6+6, texto corrido 7 col, ficha de curso 8 centradas,
tarjetas 1/2/3 por fila, formulario 5 col junto al resumen en desktop, FAQ en acordeón. Un solo set de breakpoints.

## Radios y bordes
xs 4 · sm 8 · md 12 · lg 16 · xl 24 · 2xl 32 · full 999. Roles: botón y tag pill (999), input 12, tarjeta 32,
tarjeta interna 16, imagen 24, alerta 24. Bordes: 1px (default), 1.5px (strong), 2px (foco).

## Efectos
Sombras: `--shadow-subtle`, `--shadow-card`, `--shadow-raised`, `--shadow-overlay`. Foco: `--focus-ring` + borde `--color-border-focus`.
Vidrio: `--color-surface-glass` + blur 16. Opacidades: 1 / .64 / .4 / .24. Overlays: `--color-overlay-image|scrim|hover`.
Texto sobre fotos siempre con overlay o gradiente.

Degradados (`--gradient-*`, estilos de color en Figma):

| Token | Valor | Uso |
|---|---|---|
| `--gradient-marca` | 135°, petrol-500 → petrol-800 | Hero, bandas de CTA y portada |
| `--gradient-petroleo-arena` | 135°, petrol-600 → sand-300 | Banners y piezas de campaña |
| `--gradient-atardecer` | 135°, sand-300 → terracota-400 | Ilustraciones y resaltados cálidos |
| `--gradient-papel` | 135°, neutral-0 → sand-100 | Fondos de sección sutiles |
| `--gradient-noche` | 135°, neutral-900 → petrol-800 | Footer y bloques de cita |
| `--gradient-overlay-foto` | 180°, alpha-ink-0 → alpha-ink-64 | Sobre fotos con texto encima |
| `--gradient-neblina` | 180°, petrol-100 → neutral-0 | Fondos de ambiente con motivos botánicos |

## Acabado de pared (repello fino)
Textura de pared muy fina que unifica fondo, tarjetas, fotos y botones. Código: `apps/web/src/styles/fondo-sitio.css`.

**Receta** (SVG en data URI, mosaico de 320×320):
- `feTurbulence`: `fractalNoise`, `baseFrequency 0.6`, `numOctaves 3`, `seed 4`, `stitchTiles stitch`.
- `feDiffuseLighting`: `surfaceScale 0.9`, luz blanca; `feDistantLight` azimut 235, elevación 55.

| Superficie | Mezcla | Opacidad |
|---|---|---|
| Fondos claros (secciones, panel de preguntas) | `multiply` | .12 |
| Fondos oscuros (certificado, footer, cabecera del panel) | `soft-light` | .45 |

**Cómo se aplica:** un `::after` por encima de la sección (`pointer-events: none`), para que las tarjetas tomen el mismo acabado. El formulario de inscripción también lo lleva.

**Excepciones:** las polaroids, la hoja del certificado y las fotos de clubes y charlas quedan limpias (en esas tarjetas el acabado va solo en la tarjeta).

**No hacer:** subir la opacidad o agrandar el grano: debe sentirse, no verse.

**Fondo cálido** (acompaña en "En Jano creemos", "Qué se estudia", "Si sos estudiante" y "Cómo funciona"): neutral-100 al 65% sobre blanco y dos círculos suaves de terracota-100 al 28%, que se desplazan con la sección.

## Iconografía
Trazo 1.75px, grilla 24px. Tamaños: 16 / 20 / 24 / 32 (`--icon-*`). Color con `--color-icon-*`. El área táctil se amplía con relleno, no con el ícono.

## Movimiento
Duraciones: instant 100 · fast 150 · base 250 · slow 400 · slower 600 ms · ambient 8000 ms. Curvas: standard, enter, exit, gentle (`--easing-*`).
Patrones: hover de botón fast+standard; presionar botón instant (escala 98%); hover de tarjeta fast (sombra card→raised, sube 2px);
acordeón base; confirmación base+enter (fundido y sube 8px); secciones al scroll slow+gentle (16px, una sola vez); menú móvil base/fast.
Solo animar opacidad, color y transform. Respetar `prefers-reduced-motion`. Sin rebotes, giros ni carruseles automáticos. Nada pasa de 600ms, salvo el vaivén de ambiente de los motivos botánicos
(`--duration-ambient`, en bucle, solo decorativo y desactivado con `prefers-reduced-motion`).

## Lenguaje gráfico e ilustración
Concepto "El umbral" (Jano, dios de las puertas): marcos, arcos y transiciones. Elementos de marca: greca y línea de recorrido,
uno por vista. Mucho crema, poco color (60 % neutros · 25 % petróleo · 10 % arena). Mientras no haya fotos propias, la imagen
principal es la ilustración botánica, que no cuenta como elemento de marca. Detalle en `docs/referencias.md`.

Suite clásico-botánica: 18 láminas de trazo clásico en 5 grupos (personajes, escenas, culturas y paisajes, botánica, iconos), cada una con
número de archivo. En Figma están en "Suite" (Styles & Foundations) con el componente `Suite/Tarjeta`; en código, `apps/web/src/lib/suite.ts`
y `components/ui/Suite.astro`. El papel de la lámina coincide con el de la tarjeta (`mix-blend-mode: multiply`).

**Aguada y lápiz** (láminas que representan ideas: café, aire, ideas, conversación): estilo, pigmentos y receta en
[`ilustracion.md`](ilustracion.md). Antes de crear una ilustración nueva, leer ese archivo y reutilizar sus pinceles.

## Accesibilidad (WCAG 2.1 AA)
Contraste 4.5:1 (texto) y 3:1 (texto grande) · área táctil mínima 44px (`--touch-min`) · foco visible siempre · un solo H1 por página con títulos en orden ·
alt descriptivo en fotos · formularios con etiqueta visible y errores en texto (no solo color) · botón de WhatsApp con texto, no solo ícono · navegación completa con Tab · `lang="es"`.

## Tono y voz
Cercana, clara, cálida y honesta: como alguien del equipo que te recibe en la puerta.
1. **Voseo:** "Escribinos", "¿Tenés dudas?", "Sumate cuando quieras".
2. **Frases cortas:** una idea por oración.
3. **Datos con formato fijo:** `Martes · 6:30 – 8:00 p. m. · C$850 al mes`.
4. **Botones con verbo:** "Quiero inscribirme", "Escribir por WhatsApp". Nunca "Enviar" ni "Clic aquí".
5. **Sin barreras:** repetir que no se necesita saber filosofía.
6. **Opcional es opcional:** clubes y charlas siempre "si querés".

Tono por momento: descubrir (inspirador y cotidiano) · evaluar (directo y concreto) · decidir (tranquilizador) · confirmar (agradecido, con próximo paso) · error (calmo, sin culpas).
Solo prometer lo que Jano cumple hoy.

## Estándar visual del sitio (referencia "Atenea")
Lo define `apps/web/src/styles/jano.css` (variables al inicio) y se aplica a todas las secciones; todo deriva de tokens del UI kit.
No cambia contenido, tipografía ni colores: solo jerarquía, tamaños y espaciado.

- **Título de sección:** etiqueta en mayúscula (`.eyebrow`, espaciado `--tracking-etiqueta` = 3× el token) → título serif → **línea dorada corta** (`--regla-color` = sand-400, 48 × 3 px) → bajada en DM Sans. Se obtiene con `.encabezado` (o `.regla` en títulos sueltos).
- **Superficies** (tarjetas, fichas, paneles, modal, menú móvil): radio `--radius-superficie` (= `--radius-lg`, 16 px), borde fino `--color-border-subtle` y sombra muy suave `--sombra-superficie` (= `--shadow-subtle`). Sombras mayores solo para elementos que flotan (botón primario al pasar el cursor, botón de WhatsApp).
- **Botones:** píldora, `--radius-boton` (= `--radius-full`). Detalle en [`componentes.md`](componentes.md).
- **Ritmo vertical:** secciones con `padding-block` 48 px en móvil y 96 / 48 px desde 768 px; bloque de encabezado a `--layout-block-gap` (48 px) del contenido.
- **Excepciones deliberadas:** marcos tipo polaroid y cuadros colgados (radio `--radius-xs`), certificado y hero.

Para cambiar el estándar de todo el sitio basta editar esas variables.

## Componentes del MVP (pendientes en Figma)
Botón primario y secundario, botón de WhatsApp, campo y formulario breve (3 campos), ficha de curso y dato logístico,
confirmación, preguntas frecuentes, header y footer. Se construyen solo con los fundamentos de arriba.

## Dos estilos, una marca

| | Cálido (actual) | Institucional |
|---|---|---|
| Para | Cercanía y calma: inicio, curso, clubes | Confianza y formalidad: Sobre Jano, menú móvil |
| Color | Arena y papel | Petróleo: fondo petrol-50, hoja blanca, menú petrol-900 |
| Forma | Secciones, aguadas y plantas | Una sola hoja tipo documento, sin líneas ni separadores |
| Texto | Poppins en interfaz, DM Sans en lectura | DM Sans en toda la hoja; títulos en Playfair |

Comparten tipografías, botones, logo, textura de pared, espaciados y voz.

### Página institucional (Sobre Jano)
- **Hoja:** borde y sombra de las polaroids (`--radius-xs`), logo de 96px arriba a la izquierda, todo alineado a la izquierda.
- **Jerarquía:** título `heading-h3`, subtítulos `heading-h4`, texto `body-default` (16px). Entre bloques, 32px; del subtítulo a su texto, 8px.
- **Ancho:** 60rem en escritorio; en móvil, 8px de margen.
- **Cierre:** bloque petrol-50 con "¿Querés empezar?", la fecha del próximo grupo y un solo botón, "Conocer el curso".
- **Navegación:** sin menú del sitio. "Regresar al curso" (lleva a la sección "El curso") va en barra lateral fija en escritorio y en el encabezado, junto al menú de hamburguesa, en móvil.
