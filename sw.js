// G9 Planer – Service Worker: macht die Seite installierbar und startet sie auch ohne Netz.
// Die Seite selbst kommt immer frisch aus dem Netz (Updates sofort), der Speicher ist nur Rückfall.
// Karten, Routen, Verkehr, Ladesäulen und ABRP gehen direkt ins Netz und werden nie zwischengespeichert.
const C = 'g9-app-2';
const LOCAL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './statistik/', './statistik/index.html'];
const LIBS = ['https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
              'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(async c => {
    await c.addAll(LOCAL);
    await Promise.all(LIBS.map(u => c.add(u).catch(() => {})));
  }).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('g9-app-') && k !== C).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const timeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Versionsprüfung der Seite: immer direkt ins Netz, nichts speichern
  if (u.origin === location.origin && u.searchParams.has('chk')) return;

  // Seite: zuerst Netz (max. 6 s), sonst gespeicherte Fassung
  if (r.mode === 'navigate' && u.origin === location.origin) {
    // Planer und Statistik getrennt speichern (sonst käme ohne Netz die falsche Seite)
    const stat = u.pathname.includes('/statistik/'), key = stat ? './statistik/index.html' : './index.html';
    e.respondWith(timeout(fetch(r), 6000).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(key, cp)); }
      return res;
    }).catch(() => caches.match(key).then(m => m || caches.match(stat ? './statistik/' : './'))));
    return;
  }

  // Eigene Dateien, Leaflet und Schrift: aus dem Speicher, im Hintergrund auffrischen
  const lib = u.origin === location.origin || LIBS.includes(r.url) ||
    u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (!lib) return;
  e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(r);
    const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
