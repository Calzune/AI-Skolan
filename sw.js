// Sparar appens filer i telefonen så att den startar utan nät.
// VERSION och FILER skrivs av "node bygg.mjs". Ändra dem inte för hand.
const VERSION = 'ac78c11161';
const FILER = ["./","app.js","labb.js","stil.css","bilder.js","exempel.js","manifest.webmanifest","innehall/del01.js","innehall/del02.js","innehall/del03.js","innehall/del04.js","innehall/del05.js","innehall/del06.js","innehall/del07.js","innehall/del08.js","innehall/del09.js","innehall/del10.js","innehall/genomgangar.js","innehall/provfragor.js","innehall/traning.js","typsnitt/familjen-grotesk.woff2","typsnitt/figtree.woff2","typsnitt/typsnitt.css","vendor/matter.min.js","vendor/phaser.min.js","ikoner/apple-touch-icon.png","ikoner/ikon-192.png","ikoner/ikon-512.png","ikoner/ikon-mask-512.png","ikoner/ikon.svg"];
const NAMN = 'byggskolan-' + VERSION;

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(NAMN).then(c => c.addAll(FILER.map(f => new Request(f, { cache: 'reload' })))));
});

// Den nya versionen väntar tills användaren trycker på Uppdatera.
self.addEventListener('message', ev => { if (ev.data === 'byt') self.skipWaiting(); });

self.addEventListener('activate', ev => {
  // Fler appar delar adress på github.io. Rör bara egna sparade filer.
  ev.waitUntil(caches.keys().then(n => Promise.all(n.filter(x => x.startsWith('byggskolan-') && x !== NAMN).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', ev => {
  const u = new URL(ev.request.url);
  if (ev.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(new URL('./', location).pathname)) return;
  const sida = ev.request.mode === 'navigate';
  ev.respondWith(caches.open(NAMN).then(async c => await c.match(sida ? './' : ev.request, { ignoreSearch: true }) || fetch(ev.request)));
});
