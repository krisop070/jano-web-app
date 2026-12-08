# Publicar el sitio

El sitio vive en **https://espaciojano.com**, servido por Cloudflare (Workers con archivos estáticos, proyecto `jano-web`, cuenta de Jano).

## Publicar un cambio
Desde `apps/web`, con Node 22 y el archivo `.env` (lleva `PUBLIC_FORM_ENDPOINT`; no se sube al repositorio):

```
pnpm build
npx wrangler deploy
```

La primera vez, `npx wrangler login` abre el navegador para autorizar la cuenta de Cloudflare.

## Cómo está armado
- `apps/web/wrangler.jsonc`: nombre del proyecto, carpeta `dist` y los dominios `espaciojano.com` y `www.espaciojano.com`.
- `apps/web/worker.js`: redirige `http` a `https` y `www` al dominio sin `www`; el resto lo sirve de `dist`.
- DNS en Cloudflare: los registros de los dominios los crea Cloudflare solo al desplegar. Se conserva el `TXT` de `google-site-verification` (Search Console).
- Antes se publicaba en GitHub Pages (rama `gh-pages`). Esa rama queda sin uso; `krisop070.github.io/jano-web-app` redirige al dominio nuevo.

## Mejoras posibles
- Compilar y publicar automáticamente en cada `push` (Cloudflare Workers Builds): requiere guardar `PUBLIC_FORM_ENDPOINT` como variable de entorno en Cloudflare.
