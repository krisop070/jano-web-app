---
description: Sincroniza los tokens y la guía de estilo desde el UI kit de Figma
---

Sincroniza el código con el sistema de diseño de Figma (fuente de verdad).

Archivo: https://www.figma.com/design/SCzhnXrkHeMSnKuMUpzvt7/Jano---UI-kit (fileKey `SCzhnXrkHeMSnKuMUpzvt7`).
Páginas: Read me (0:1), Styles & Foundations (1:2), Components (1:3).

Pasos:
1. `create_session` con el fileKey y luego lee las variables con `get_variable_defs` en cada sección de Foundations
   (Tipografía 19:2, Color 23:2, Espaciado 29:2, Grilla 29:177, Radios 31:2, Efectos 31:131, Iconografía 32:56, Motion 33:22,
   Accesibilidad 33:174, Lenguaje gráfico 34:25, Logo 36:25, Botánica 76:440). "Doc shell", "Prueba tipográfica" e "Ilustración aguada" (132:697) son de apoyo: no generan tokens.
   La guía de "Ilustración aguada" vive en `docs/ilustracion.md`; al regenerar `docs/design.md`, conservar el enlace a ese archivo.
   Conservar también los enlaces a `docs/componentes.md` y `docs/flujo-inscripcion.md`, y las secciones "Acabado de pared" y "Estándar visual del sitio".
   **Lee también los estilos**, que `get_variable_defs` no devuelve: con un `use_figma` de solo lectura lista los estilos de color
   (`getLocalPaintStylesAsync`: degradados `Gradient/*` → `--gradient-*`) y de efecto (`getLocalEffectStylesAsync`: `Shadow/*`, `Focus/Ring`, `Blur/Glass`).
   Usa `get_metadata` (o un listado de los hijos de la página) para detectar secciones nuevas. Lee Components (1:3) y su contenido con `get_design_context`.
   Los componentes `Botánica/*` son copias de `apps/web/src/lib/botanica.ts`: la fuente de verdad de sus formas es el código, no Figma.
2. Compara con `packages/design-tokens/tokens.css`. **Muestra el diff (agregados, cambios, eliminados) antes de escribir.**
3. Actualiza `packages/design-tokens/tokens.css` (nombres `--kebab-case` idénticos a las variables de Figma) y `docs/design.md`.
   Si cambia algo de grilla, tipografía móvil o motion, ajusta también `base.css`.
4. Si hay componentes nuevos o cambiados, avisa qué componentes de `apps/web` deben actualizarse; no los reescribas sin confirmar.
5. Ejecuta `pnpm build` para verificar y deja los cambios sin commit para que la persona los revise.

Reglas: no inventes valores que Figma no entregue (márcalos como "Pendiente"); no edites tokens a mano fuera de este flujo.
