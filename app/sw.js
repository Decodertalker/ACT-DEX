const V = 'lgb-v1';
const ARCHIVOS = ['./','index.html','style.css','app.js','datos.js','logic.js','actas.js','xlsx.js','config.js','manifest.webmanifest','vendor/jszip.min.js','vendor/supabase.js','icons/icon-192.png','icons/icon-512.png','plantilla.xlsx'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && /^(lgb|actas)-/.test(x)).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // red primero para recibir actualizaciones; sin internet se usa la copia
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
