# SEO y datos para buscadores y asistentes de IA

Todo es técnico y sin cambios visibles. Los datos salen de `apps/web/src/content/curso.ts`: al editar ahí, se actualiza solo.

## Qué hay
| Pieza | Dónde | Notas |
|---|---|---|
| Dirección pública del sitio | `apps/web/astro.config.mjs` (`SITE` y `BASE`) | **Único lugar** para cambiarla al tener dominio. De aquí salen la URL canónica, el sitemap, robots, Open Graph y los datos estructurados. |
| URL canónica y Open Graph | `layouts/Base.astro` | Las páginas `noindex` no llevan canónica. |
| Datos estructurados (JSON-LD) | `lib/seo.ts` → `pages/index.astro` | Escuela (`EducationalOrganization` + `LocalBusiness`), sitio, curso con su convocatoria y preguntas frecuentes. |
| Sitemap | `pages/sitemap.xml.ts` | Solo la portada. Sumar "Sobre Jano" aquí cuando deje de ser borrador. |
| robots.txt | `pages/robots.txt.ts` | Permite todo y apunta al sitemap. Solo lo leen los buscadores con dominio propio. |
| Imagen para compartir | `apps/web/public/og-jano.png` (1200×630) | **Provisional**: generada con el logo y el Jano bifronte. Reemplazarla por una foto o arte definitivo con el mismo nombre y tamaño. |

## Convocatorias (varias al año)
Se cambian solo en `convocatoria` de `curso.ts`: `abierta`, `horario`, `mes`, `inicio` (fecha y horas) y `fecha` (texto). Con `abierta: false` los datos estructurados dejan de anunciar fecha de inicio.

## Lo que NO se publica a propósito
- Año de fundación (pendiente de confirmar).
- Cifra de estudiantes (`curso.personas`: no coincide con el borrador de Sobre Jano).
- Cupos (`convocatoria.cupos` en `null`).
- Precios: se publican los de `curso.ts` (C$ 850 mensualidad, C$ 370 matrícula). Confirmarlos.

## Al tener dominio
1. En `astro.config.mjs`: `SITE = "https://tudominio.com"` y `BASE = "/"`.
2. Recompilar y publicar. Enviar el sitemap en Google Search Console.
3. Crear el perfil de Google Business y sumar su enlace a `sameAs` en `lib/seo.ts`.

## Medir
Lighthouse sobre `astro preview` (móvil, tres corridas; la primera puede salir contaminada si el equipo está ocupado).
Línea base (7 dic 2026): rendimiento 100 · accesibilidad 94 · buenas prácticas 100 · SEO 100 · 723 KiB.
