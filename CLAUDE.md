# Jano Espacio Cultural – Web App

## Descripción del proyecto
Este proyecto es, en una primera etapa, el **sitio web de la Escuela de Filosofía Jano Espacio Cultural**.

## Hoja de ruta
1. **Fase 1 – Sitio web institucional:** presentar la escuela, su propuesta cultural y filosófica, y la información de contacto.
2. **Fase 2 – Aplicación web administrativa:** escalar el proyecto a una pequeña aplicación web para la administración de la escuela.

## Convenciones
- Idioma del contenido del sitio y de la comunicación: español.
- Mantener la arquitectura simple y preparada para crecer hacia la fase administrativa.

## Estructura (monorepo pnpm)
- `apps/web` – sitio institucional (Astro). En la fase 2 se añade `apps/admin`.
- `packages/design-tokens` – `tokens.css` y `base.css`, compartidos por todas las apps.
- `docs/design.md` – guía de estilo (color, tipografía, espaciado, grilla, motion, accesibilidad, tono y voz).
- Requiere Node 22 (`.nvmrc`) y pnpm. Comandos: `pnpm dev`, `pnpm build`.

## Sistema de diseño
- **Fuente de verdad: Figma** ("Jano - UI kit", fileKey `SCzhnXrkHeMSnKuMUpzvt7`). El código la sigue; no se edita `tokens.css` a mano.
- Tras cambios en Figma, ejecutar `/sync-design` (ver `.claude/commands/sync-design.md`).
- Antes de tocar botones, enlaces, etiquetas o espaciados, leer `docs/componentes.md`; para la inscripción y sus estados, `docs/flujo-inscripcion.md`.
- **Siempre tokens, nunca valores sueltos** (`var(--color-text-primary)`, `var(--space-24)`…). Preferir tokens semánticos sobre primitivos.
- Antes de escribir textos de la interfaz, leer "Tono y voz" en `docs/design.md` (voseo, frases cortas, botones con verbo).
- **Ilustraciones nuevas:** seguir `docs/ilustracion.md` (estilo "aguada y lápiz", se pintan con `tools/ilustraciones/`).
- Accesibilidad WCAG 2.1 AA: foco visible, áreas táctiles de 44px, respetar `prefers-reduced-motion`, `lang="es"`.
