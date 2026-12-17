/* Guarda o jogo no aparelho para funcionar sem internet.
   Toda publicação sobe a versão V; assim o celular troca a cópia antiga. */
const V = 'plenitude-0.90.0';
const FILES = ['./', 'index.html', 'css/estilo.css', 'css/peregrino.css', 'js/selo.js', 'fonts/Cardo-Regular.woff', 'fonts/Cardo-Italic.woff', 'fonts/Cardo-Bold.woff', 'fonts/FiraSans-Regular.woff', 'fonts/FiraSans-Medium.woff', 'fonts/FiraSans-SemiBold.woff', 'manifest.webmanifest', 'icone.svg', 'icone-192.png', 'icone-512.png',
  'js/arte.js', 'js/vozes.js', 'js/audio.js', 'js/motor.js', 'js/avaliacao.js', 'js/lugares.js', 'js/figuras.js', 'js/estudo.js', 'js/dados/estudo-abraao.js', 'js/dados/estudo-abraao2.js', 'js/dados/estudo-jaco-jose.js',
  'js/dados/eras.js', 'js/dados/origens.js', 'js/dados/abraao.js', 'js/dados/abraao2.js', 'js/dados/abraao3.js', 'js/dados/abraao4.js', 'js/dados/isaque.js', 'js/dados/jaco.js', 'js/dados/jose.js', 'js/dados/jose2.js', 'js/dados/revisao.js', 'js/dados/exodo.js', 'js/dados/exodo-cap.js', 'js/dados/exodo-cap2.js', 'js/dados/exodo-cap3.js', 'js/dados/exodo-cap4.js', 'js/dados/exodo-cap5.js', 'js/dados/exodo-cap6.js', 'js/dados/exodo-cap7.js', 'js/dados/exodo-cap8.js', 'js/dados/exodo-cap9.js', 'js/dados/levitico-cap.js', 'js/dados/levitico-cap2.js', 'js/dados/levitico-cap3.js', 'js/dados/levitico-cap4.js', 'js/dados/levitico-cap5.js', 'js/dados/numeros-cap.js', 'js/dados/numeros-cap2.js', 'js/dados/numeros-cap3.js', 'js/dados/numeros-cap4.js', 'js/dados/numeros-cap5.js', 'js/dados/numeros-cap6.js', 'js/dados/deuteronomio-cap.js', 'js/dados/deuteronomio-cap2.js', 'js/dados/deuteronomio-cap3.js', 'js/dados/deuteronomio-cap4.js', 'js/dados/deuteronomio-cap5.js', 'js/dados/josue-cap.js', 'js/dados/josue-cap2.js', 'js/dados/josue-cap3.js', 'js/dados/josue-cap4.js', 'js/dados/juizes-cap.js', 'js/dados/juizes-cap2.js', 'js/dados/juizes-cap3.js', 'js/dados/juizes-cap4.js', 'js/dados/samuel-cap.js', 'js/dados/samuel-cap2.js', 'js/dados/samuel-cap3.js', 'js/dados/samuel2-cap.js', 'js/dados/samuel2-cap2.js', 'js/dados/reis-cap.js', 'js/dados/reis-cap2.js', 'js/dados/reis2-cap.js', 'js/dados/reis2-cap2.js', 'js/dados/reis2-cap3.js', 'js/dados/cronicas-cap.js', 'js/dados/cronicas2-cap.js', 'js/dados/cronicas2-cap2.js', 'js/dados/esdras-cap.js', 'js/dados/neemias-cap.js', 'js/dados/neemias-cap2.js', 'js/dados/ester-cap.js', 'js/dados/ester-cap2.js', 'js/dados/jo-cap.js', 'js/dados/jo-cap2.js', 'js/dados/deserto.js', 'js/dados/deserto2.js', 'js/dados/lei.js', 'js/dados/festas.js', 'js/dados/terra.js', 'js/dados/terra2.js', 'js/dados/juizes.js', 'js/dados/rute.js', 'js/dados/geo.js', 'js/dados/lugares-info.js', 'js/dados/lugares-info2.js', 'js/dados/lugares-info3.js', 'js/mapa.js', 'js/fichas.js', 'js/dados/atlas.js', 'js/atlas.js', 'js/dados/mackintosh.js', 'js/dados/henry.js'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
/* Rede primeiro: quem está online sempre recebe a versão nova; sem internet, usa a cópia guardada. */
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  /* no-cache: o navegador confere com o servidor, para nunca misturar um index.html velho com scripts novos */
  const req = e.request.mode === 'navigate' ? new Request(e.request.url, {cache: 'no-cache', credentials: 'same-origin'}) : new Request(e.request, {cache: 'no-cache'});
  e.respondWith(fetch(req).then(r => {
    if(r && r.ok){ const c = r.clone(); caches.open(V).then(cache => cache.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
