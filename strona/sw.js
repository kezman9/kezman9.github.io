// Praca bez internetu. Najpierw sieć, potem kopia, więc po publikacji nie trzeba podbijać wersji.
// UWAGA: ten plik ma zasięg całej domeny, czyli także /turlanki/ i innych gier.
// Dlatego obsługuje wyłącznie własne ścieżki i nie rusza cudzych pamięci podręcznych.
const PAMIEC = 'polana-v1';
const STALE = [
  '/', '/styl.css', '/app.js', '/dzwieki.js', '/okazje.js', '/rysunki.js', '/scena.js', '/podroz.js', '/games.json', '/manifest.webmanifest',
  '/czcionki/baloo2-latin.woff2', '/czcionki/baloo2-latin-ext.woff2',
  '/ikony/ikona.svg', '/ikony/ikona-192.png',
  ...['krolik', 'lis', 'sowa', 'mis', 'jez', 'zaba'].map((z) => `/zwierzaki/${z}.svg`),
];
const wlasna = (sciezka) => STALE.includes(sciezka) || /^\/(obrazki|zwierzaki|czcionki|ikony)\//.test(sciezka);

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const pamiec = await caches.open(PAMIEC);
    await pamiec.addAll(STALE);
    const gry = await (await pamiec.match('/games.json')).json();
    await pamiec.addAll(gry.map((g) => `/obrazki/${g.id}.svg`));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const nazwa of await caches.keys()) {
      if (nazwa.startsWith('polana-') && nazwa !== PAMIEC) await caches.delete(nazwa);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const adres = new URL(e.request.url);
  if (e.request.method !== 'GET' || adres.origin !== location.origin || !wlasna(adres.pathname)) return;

  const zSieci = fetch(e.request).then(async (odpowiedz) => {
    if (odpowiedz.ok) await (await caches.open(PAMIEC)).put(adres.pathname, odpowiedz.clone());
    return odpowiedz;
  });
  e.waitUntil(zSieci.catch(() => {}));
  e.respondWith((async () => {
    const zKopii = async () => (await caches.open(PAMIEC)).match(adres.pathname);
    const poCzasie = new Promise((gotowe) => setTimeout(gotowe, 3000)).then(zKopii);
    try {
      return (await Promise.race([zSieci, poCzasie])) ?? (await zSieci);
    } catch {
      return (await zKopii()) ?? Response.error();
    }
  })());
});
