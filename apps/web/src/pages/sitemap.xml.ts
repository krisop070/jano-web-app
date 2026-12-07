import type { APIRoute } from "astro";

// Páginas que Google debe indexar. "Sobre Jano" sigue como borrador (noindex): agregarla aquí cuando se publique de verdad.
const rutas = [""];

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  const urls = rutas.map((r) => `  <url><loc>${new URL(base + r, site).href}</loc></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
