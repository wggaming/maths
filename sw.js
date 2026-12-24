/* Hors connexion : garde les jeux en cache pour jouer sans réseau (train, voiture, appli sur l'écran d'accueil).
   Pages et scripts : réseau d'abord (toujours la dernière version), cache si pas de réseau. Polices : cache d'abord.
   Ne touche ni aux statistiques (stats.js, GoatCounter), ni au paiement ni aux codes (autres domaines, requêtes POST). */
var CACHE = 'maths-v10';
var BASE = ["/", "/sauvegarde.js", "/bilan.html", "/js/bilan.js", "/index.html", "/legal.html", "/maths-ce1.html", "/maths-ce2.html", "/maths-cm1.html", "/maths-cm2.html", "/algebre-nombre-cache-cm1.html", "/coder-un-deplacement-cp.html", "/comparer-des-longueurs-cp.html", "/probabilites-cm1.html", "/suites-motifs-ordinaux-cp.html", "/maths-cp.html", "/ecran-accueil.js", "/jeux.css", "/js/commun.js", "/js/fidelite.js", "/js/maths.js", "/js/moteur.js", "/js/plus.js", "/favicon.svg", "/apple-touch-icon.png", "/icon-192.png"];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(BASE.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.origin === location.origin) {
    if (u.pathname.endsWith('stats.js')) return;
    /* 24/12 : toujours redemander au serveur si le fichier a changé. Sinon le navigateur pouvait mélanger une ancienne page et un nouveau script. */
    var net = r.mode === 'navigate' ? new Request(r.url, { cache: 'no-cache', redirect: 'manual', credentials: 'same-origin' }) : new Request(r, { cache: 'no-cache' });
    e.respondWith(fetch(net).then(function (res) {
      if (res.ok && res.type === 'basic') { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, copy); }); }
      return res;
    }).catch(function () {
      return caches.match(r, { ignoreSearch: true }).then(function (m) {
        return m || (r.mode === 'navigate' ? caches.match('/') : Response.error());
      });
    }));
  } else if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.match(r).then(function (m) {
      return m || fetch(r).then(function (res) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, copy); }); return res; });
    }));
  }
});
