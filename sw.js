// Guarda a página e as fotos para funcionar sem sinal dentro do mercado.
importScripts('itens.js');
const C = 'mercado-v2';
const ARQ = ['./', 'itens.js', 'creditos.js', ...SETORES.flatMap(s => s.itens.flatMap(i => i.fotos.map(f => `fotos/${f}.webp`)))];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(ARQ)).then(() => skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const rede = fetch(e.request).then(r => {
    if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); }
    return r;
  });
  // sinal fraco: depois de 3 s usa a cópia guardada
  const guardada = () => caches.match(e.request, { ignoreSearch: true });
  const espera = new Promise(ok => setTimeout(ok, 3000)).then(guardada).then(r => r || rede);
  e.respondWith(Promise.race([rede, espera]).catch(() => guardada().then(r => r || Response.error())));
});
