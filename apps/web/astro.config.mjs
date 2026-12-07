import { defineConfig } from "astro/config";

// Dirección pública del sitio: el ÚNICO lugar donde se cambia (canónica, sitemap, robots, Open Graph y datos estructurados salen de aquí).
// Hoy: GitHub Pages. Con dominio propio: SITE = "https://tudominio.com" y BASE = "/".
// También se puede fijar al compilar: PUBLIC_SITE_URL=https://tudominio.com PUBLIC_BASE=/ pnpm build
const SITE = process.env.PUBLIC_SITE_URL ?? "https://krisop070.github.io";
const BASE = process.env.PUBLIC_BASE ?? "/jano-web-app";

export default defineConfig({ site: SITE, base: BASE });
