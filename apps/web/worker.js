// Delante de los archivos estáticos del sitio: lleva http a https (en cualquier dominio) y
// www.espaciojano.com a espaciojano.com (301); sirve todo lo demás tal cual.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const aHttps = url.protocol === "http:";
    const desdeWww = url.hostname === "www.espaciojano.com";
    if (aHttps || desdeWww) {
      url.protocol = "https:";
      if (desdeWww) url.hostname = "espaciojano.com";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
