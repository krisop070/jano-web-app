import { defineConfig } from "astro/config";

// Dirección pública del sitio: el ÚNICO lugar donde se cambia (canónica, sitemap, robots, Open Graph y datos estructurados salen de aquí).
// Hoy: dominio propio, espaciojano.com, servido por Cloudflare (ver docs/publicar.md).
const SITE = process.env.PUBLIC_SITE_URL ?? "https://espaciojano.com";
const BASE = process.env.PUBLIC_BASE ?? "/";

export default defineConfig({ site: SITE, base: BASE });
