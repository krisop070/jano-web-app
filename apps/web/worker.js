// Delante de los archivos estáticos del sitio: lleva http a https y www.espaciojano.com a espaciojano.com (301); sirve todo lo demás tal cual.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.protocol === "http:" || url.hostname === "www.espaciojano.com") {
      url.protocol = "https:";
      url.hostname = "espaciojano.com";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
