import { defineConfig } from "astro/config";

// Dirección pública del sitio: el ÚNICO lugar donde se cambia (canónica, sitemap, robots, Open Graph y datos estructurados salen de aquí).
// Hoy: dominio propio (espaciojano.com, servido por GitHub Pages; el archivo public/CNAME lo mantiene).
// Para volver a la dirección de GitHub Pages: PUBLIC_SITE_URL=https://krisop070.github.io PUBLIC_BASE=/jano-web-app pnpm build
const SITE = process.env.PUBLIC_SITE_URL ?? "https://espaciojano.com";
const BASE = process.env.PUBLIC_BASE ?? "/";

export default defineConfig({ site: SITE, base: BASE });
