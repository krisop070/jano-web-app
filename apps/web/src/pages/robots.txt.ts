import type { APIRoute } from "astro";

// Solo lo leen los buscadores cuando el sitio está en la raíz de un dominio (no en github.io/jano-web-app).
// Permite a todos (buscadores y asistentes de IA) y apunta al sitemap.
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(`${base}sitemap.xml`, site).href}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
