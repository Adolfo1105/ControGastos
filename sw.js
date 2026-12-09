// Nombre de la memoria caché donde se guardan los archivos de la app
const CACHE = "mis-gastos-v1";
// Lista de archivos necesarios para que la app abra sin internet
const ARCHIVOS = ["./", "index.html", "estilos.css", "app.js", "manifest.json", "icono-192.png", "icono-512.png"];

// "install" ocurre la primera vez que el navegador registra este archivo
self.addEventListener("install", (evento) => {
  // Espera hasta que todos los archivos queden copiados en la caché
  evento.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ARCHIVOS)));
}); // Fin de la instalación

// "fetch" ocurre cada vez que la app pide un archivo
self.addEventListener("fetch", (evento) => {
  // Primero intenta traerlo de internet; si falla (sin conexión), usa la copia guardada
  evento.respondWith(fetch(evento.request).catch(() => caches.match(evento.request)));
}); // Fin del pedido
