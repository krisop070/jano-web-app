# Referencias visuales y lenguaje botánico

Dirección de estilo para el sitio de Jano. Complementa a `design.md`: los valores (color, tipografía, espaciado) siguen saliendo de Figma; este documento define el ambiente y el uso de las ilustraciones.

## Referencia

- [jingtheory.com](https://jingtheory.com/) y 7 capturas de su app (carpeta local `~/Desktop/referencias`, no versionada).
- Se toma **el ambiente**, no los activos: las ilustraciones de jingtheory no se copian ni se reutilizan.

### Qué tomamos
- Atmósfera serena: neblina, acuarela, mucho aire alrededor del contenido.
- Fondos con degradados suaves (verde niebla, azul cielo, crema, coral pálido).
- Tarjetas claras y muy redondeadas, con brillo suave en lugar de sombras duras.
- Titulares serif grandes y finos; texto de apoyo breve.
- Texto oscuro azulado (petróleo) en lugar de negro.
- Tono directo, en segunda persona y calmado.

### Qué no tomamos
- La baja densidad de información en todas las pantallas: el PRD exige horarios, sede, duración y costos visibles. La atmósfera va en el hero y las transiciones; la logística va en bloques limpios y legibles.
- Texto gris claro sobre fondos pastel: no cumple WCAG AA.
- Paisajes chinos como imagen principal: no representan a una escuela de filosofía en Managua.

## Lenguaje botánico

Jano estudia varias civilizaciones. Cada una se evoca con una planta, nunca con íconos religiosos ni clichés (pirámides, dragones, columnas).

| Motivo | Civilización | Uso sugerido |
|---|---|---|
| Olivo | Grecia | Motivo principal de la marca |
| Laurel | Roma | Logros, cierre de secciones |
| Bambú | China | Acentos verticales |
| Loto | Egipto · India | Momentos de calma (confirmación) |
| Pipal (higuera sagrada) | India | Hoja suelta, detalle |
| Separador | — | Divisor entre secciones |

Pendiente: un motivo local de Nicaragua para que el conjunto no sea solo "mundo antiguo".

### Reglas de uso
- **Sutil:** parcialmente fuera del encuadre, nunca detrás de texto que deba leerse. Opacidad `--opacity-decorative` (0.24) sobre crema o blanco; `--opacity-muted` (0.64) sobre `--gradient-neblina`, como en el hero de Figma.
- **Uno por bloque:** un solo motivo por tarjeta o sección (en el hero se admite una rama más un loto).
- **No es elemento de marca:** puede convivir con la greca o la línea de recorrido en la misma vista.
- **Imagen principal mientras no haya fotos propias.** Cuando existan fotos reales, se suman con las reglas de fotografía de Figma.
- **Color por token:** los motivos usan `currentColor`; el color se asigna con un token (`color: var(--color-…)`). En Figma, `icon/brand`.
- **Decorativos:** llevan `aria-hidden="true"`; no transmiten información.
- **Sin ornamento en logística y formulario:** la información se lee primero.
- **Movimiento:** vaivén lento con `--duration-ambient` (8 s, en bucle), desactivado con `prefers-reduced-motion`. Aún no implementado.

## Implementación

- Generador: `apps/web/src/lib/botanica.ts`. Las formas se calculan al compilar; el navegador recibe SVG estático, sin JavaScript.
- Componente: `apps/web/src/components/ui/Botanica.astro`.

```astro
<div style="color: var(--color-green-600); opacity: var(--opacity-decorative)">
  <Botanica motivo="olivo" semilla={11} />
</div>
```

- `semilla` cambia la variación (posición y tamaño de las hojas) de olivo, laurel, bambú y separador. La misma semilla siempre produce la misma forma.

## En Figma

- Sección **Foundations / Botánica** (nodo `76:440`): los 6 motivos como componentes `Botánica/*` y un hero de ejemplo sobre `Gradient/Neblina`.
- **Fuente de verdad de las formas: el código.** Los componentes de Figma son copias de referencia: no se editan allí. Tras cambiar `botanica.ts`, se vuelven a subir (semilla 7).
- Cada hoja está separada en dos capas, "Relleno" y "Trazo", con la opacidad en el nodo y no en la pintura. Motivo: Figma no hereda a las instancias la opacidad de una pintura enlazada a una variable.
- Para tarjetas de ambiente se usan `--radius-card` (32px) y `--shadow-card`; no hacen falta tokens nuevos.
- Los ornamentos provisionales de Lenguaje gráfico (Bust, Column, Laurel, Leaf, Blob) siguen allí, sin cambios: son un sistema aparte.
