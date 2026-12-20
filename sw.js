"use strict";
/* PrevTech - Controle de Protocolos e Ofícios: service worker.
   Cacheia SOMENTE o app shell (página, manifesto e ícones).
   Nunca cacheia respostas da API nem anexos: qualquer requisição para
   outro domínio (servidor de licenças) ou não-GET passa direto. */

const CACHE_NAME = "prevtech-protocolos-oficios-shell-v2";
const SHELL = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  // API, downloads e qualquer outro domínio: rede direto, sem cache.
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  // Navegação: rede primeiro (pega versão nova), cache como reserva.
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put("index.html", copy));
          return response;
        })
        .catch(() => caches.match("index.html"))
    );
    return;
  }
  // Arquivos do shell: cache primeiro, rede como reserva.
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
