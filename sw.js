const CACHE = "agenda-v1";
const ARCHIVOS = ["./", "index.html", "app.js", "style.css", "apple-touch-icon.png"];

self.addEventListener("install", function (evento) {
  evento.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ARCHIVOS);
    })
  );
});

self.addEventListener("fetch", function (evento) {
  evento.respondWith(
    fetch(evento.request)
      .then(function (respuesta) {
        if (respuesta.ok) {
          const copia = respuesta.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put(evento.request, copia);
          });
        }
        return respuesta;
      })
      .catch(function () {
        return caches.match(evento.request);
      })
  );
});