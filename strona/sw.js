// Praca bez internetu i spójne wersje.
// Każda publikacja ma własny, kompletny zestaw plików. Nowa wersja włącza się dopiero, gdy pobierze się
// cała, więc nowa strona nigdy nie dostanie starego skryptu ani stylu.
// WERSJA jest podmieniana przy publikacji (deploy.yml). Lokalnie nic nie jest zapamiętywane.
// UWAGA: ten plik ma zasięg całej domeny, czyli także /turlanki/ i innych gier.
// Dlatego obsługuje wyłącznie własne ścieżki i nie rusza cudzych pamięci podręcznych.
const WERSJA = 'lokalna';
const PAMIEC = `polana-${WERSJA}`;
const STALE = [
  '/', '/styl.css', '/app.js', '/dodatki.js', '/dzwieki.js', '/okazje.js', '/rysunki.js', '/scena.js', '/ksiezyc.js', '/podroz.js',
  '/games.json', '/manifest.webmanifest',
  '/czcionki/baloo2-latin.woff2', '/czcionki/baloo2-latin-ext.woff2',
  '/ikony/ikona.svg', '/ikony/ikona-192.png',
  ...['krolik', 'lis', 'sowa', 'mis', 'jez', 'zaba'].map((z) => `/zwierzaki/${z}.svg`),
];

// Parametr w adresie i „reload” omijają pamięć przeglądarki i serwerów pośrednich.
async function pobierz(pamiec, sciezka) {
  const odpowiedz = await fetch(`${sciezka}?v=${WERSJA}`, { cache: 'reload' });
  if (!odpowiedz.ok) throw new Error(`${sciezka}: ${odpowiedz.status}`);
  await pamiec.put(sciezka, odpowiedz);
}

self.addEventListener('install', (e) => {
  if (WERSJA === 'lokalna') return self.skipWaiting();
  e.waitUntil((async () => {
    const pamiec = await caches.open(PAMIEC);
    await Promise.all(STALE.map((s) => pobierz(pamiec, s)));
    const gry = await (await pamiec.match('/games.json')).json();
    await Promise.all(gry.map((g) => pobierz(pamiec, `/obrazki/${g.id}.svg`)));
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
  const wlasna = STALE.includes(adres.pathname) || adres.pathname.startsWith('/obrazki/');
  if (WERSJA === 'lokalna' || e.request.method !== 'GET' || adres.origin !== location.origin || !wlasna) return;
  e.respondWith((async () => (await (await caches.open(PAMIEC)).match(adres.pathname)) ?? fetch(e.request))());
});
