import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const strona = new URL('../strona/', import.meta.url);
const czytaj = (p) => readFileSync(new URL(p, strona), 'utf8');

test('lista gier nie zależy od innych skryptów', () => {
  assert.doesNotMatch(czytaj('app.js'), /^import\s.*from|^import\s*['"]/m);
});

test('sw.js zna wszystkie pliki strony', () => {
  const sw = czytaj('sw.js');
  assert.match(sw, /const WERSJA = 'lokalna';/, 'deploy.yml podmienia dokładnie ten wiersz');
  for (const plik of readdirSync(strona).filter((p) => /\.(js|css|json|webmanifest)$/.test(p) && p !== 'sw.js')) {
    assert.ok(sw.includes(`'/${plik}'`), `dopisz /${plik} do STALE`);
  }
  for (const [, sciezka] of sw.matchAll(/'\/([\w./-]+\.\w+)'/g)) assert.ok(existsSync(new URL(sciezka, strona)), `brak pliku ${sciezka}`);
});

test('każdy element szukany po id istnieje w index.html', () => {
  const html = czytaj('index.html');
  for (const plik of readdirSync(strona).filter((p) => p.endsWith('.js'))) {
    for (const [, id] of czytaj(plik).matchAll(/getElementById\('([\w-]+)'\)/g)) assert.ok(html.includes(`id="${id}"`), `${plik}: brak #${id}`);
  }
});
