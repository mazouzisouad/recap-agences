// Mode hors connexion : garde une copie de l'appli sur le téléphone pour qu'elle
// s'ouvre même sans réseau. Les données (récaps) sont gérées à part par Firebase,
// qui met les envois en attente et les expédie dès que la connexion revient.
const CACHE = 'recap-v3';
const FICHIERS = ['./', 'index.html', 'config.js', 'icon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest',
  'vendor/firebase/firebase-app-compat.js', 'vendor/firebase/firebase-auth-compat.js', 'vendor/firebase/firebase-firestore-compat.js'];
const POLICES = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const local = url.origin === self.location.origin, police = POLICES.includes(url.hostname);
  if (!local && !police) return; // Firebase et le reste : jamais mis en cache ici
  // Réseau d'abord (pour avoir toujours la dernière version), copie si pas de réseau.
  // Fichiers de l'appli : toujours redemandés au serveur (sans copie périmée), pour voir les nouveautés tout de suite.
  const demande = local ? fetch(url.href, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(req);
  e.respondWith(demande.then(r => {
    if (r.ok || r.type === 'opaque') { const copie = r.clone(); caches.open(CACHE).then(c => c.put(req, copie)); }
    return r;
  }).catch(() => caches.match(req, { ignoreSearch: local }).then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
