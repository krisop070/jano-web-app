# Publicar el sitio

El sitio vive en **https://espaciojano.com**, servido por Cloudflare (Workers con archivos estáticos, proyecto `jano-web`, cuenta de Jano).

## Publicar un cambio
Desde `apps/web`, con Node 22 y el archivo `.env` (lleva `PUBLIC_FORM_ENDPOINT`; no se sube al repositorio):

```
pnpm deploy        # compila y publica en https://espaciojano.com
```

La primera vez, `npx wrangler login` abre el navegador para autorizar la cuenta de Cloudflare.

## Probar antes de publicar: https://dev.espaciojano.com
Para ver una rama o cambios nuevos sin tocar el sitio real, desde la rama que quieras probar:

```
pnpm deploy:dev    # compila (carpeta dist-dev) y publica en https://dev.espaciojano.com
```

La versión dev es igual al sitio, pero:
- el título lleva `[DEV]`, tiene `noindex` y su `robots.txt` bloquea a los buscadores;
- el formulario está en modo demostración: no guarda nada en Google Sheets;
- cada vez que se publica reemplaza a la anterior (solo hay una versión dev a la vez).

Es pública: cualquiera con el enlace la ve. Si hace falta que sea privada, se protege con Cloudflare Access (Zero Trust, gratis hasta 50 personas).

## Cómo está armado
- `apps/web/wrangler.jsonc`: sitio real (carpeta `dist`, dominios `espaciojano.com` y `www.espaciojano.com`).
- `apps/web/wrangler.dev.jsonc`: versión de pruebas (carpeta `dist-dev`, dominio `dev.espaciojano.com`).
- `apps/web/worker.js` (común a los dos): redirige `http` a `https` y `www` al dominio sin `www`; el resto lo sirve de los archivos estáticos.
- DNS en Cloudflare: los registros de los dominios los crea Cloudflare solo al desplegar. Se conserva el `TXT` de `google-site-verification` (Search Console).
- Antes se publicaba en GitHub Pages (rama `gh-pages`). Esa rama queda sin uso; `krisop070.github.io/jano-web-app` redirige al dominio nuevo.

## Mejoras posibles
- Compilar y publicar automáticamente en cada `push` (Cloudflare Workers Builds): requiere guardar `PUBLIC_FORM_ENDPOINT` como variable de entorno en Cloudflare.
