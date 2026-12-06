/* Guarda o jogo no aparelho para funcionar sem internet.
   Toda publicação sobe a versão V; assim o celular troca a cópia antiga. */
const V = 'ur-belem-0.5.0';
const FILES = ['./', 'index.html', 'css/estilo.css', 'manifest.webmanifest', 'icone.svg',
  'js/arte.js', 'js/audio.js', 'js/motor.js',
  'js/dados/eras.js', 'js/dados/abraao.js', 'js/dados/abraao2.js', 'js/dados/abraao3.js', 'js/dados/abraao4.js', 'js/dados/isaque.js', 'js/dados/jaco.js', 'js/dados/jose.js'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
