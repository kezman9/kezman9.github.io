// Pilnuje, żeby nowy kafelek był kompletny. Komunikaty mówią, co poprawić.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const strona = new URL('../strona/', import.meta.url);
const gry = JSON.parse(readFileSync(new URL('games.json', strona), 'utf8'));
const WYMAGANE = ['id', 'nazwa', 'opis', 'wiek', 'adres'];
const DOZWOLONE = [...WYMAGANE, 'dodano'];

test('identyfikatory i adresy się nie powtarzają', () => {
  for (const pole of ['id', 'adres']) {
    const wartosci = gry.map((g) => g[pole]);
    assert.equal(new Set(wartosci).size, wartosci.length, `powtórzone pole „${pole}” w games.json`);
  }
});

for (const [i, gra] of gry.entries()) {
  test(`gra ${gra.id ?? `nr ${i + 1}`}`, () => {
    for (const pole of WYMAGANE) assert.ok(pole in gra, `brakuje pola „${pole}”`);
    for (const pole of Object.keys(gra)) assert.ok(DOZWOLONE.includes(pole), `nieznane pole „${pole}”`);
    assert.match(gra.id, /^[a-z0-9-]+$/, 'id: tylko małe litery bez ogonków, cyfry i myślnik');
    assert.ok(gra.nazwa.length >= 2 && gra.nazwa.length <= 24, 'nazwa: od 2 do 24 znaków');
    assert.ok(gra.opis.length >= 10 && gra.opis.length <= 60, `opis: od 10 do 60 znaków, jest ${gra.opis.length}`);
    assert.match(gra.opis, /[.!?]$/, 'opis: jedno zdanie zakończone znakiem');
    assert.ok(Number.isInteger(gra.wiek) && gra.wiek >= 5 && gra.wiek <= 18, 'wiek: liczba całkowita od 5 do 18');
    assert.match(gra.adres, /^https:\/\/\S+\/$/, 'adres: pełny https:// zakończony ukośnikiem');
    if ('dodano' in gra) {
      const data = new Date(`${gra.dodano}T00:00:00Z`);
      assert.ok(!Number.isNaN(data.getTime()) && data.toISOString().startsWith(gra.dodano), 'dodano: istniejąca data RRRR-MM-DD');
    }

    const plik = new URL(`obrazki/${gra.id}.svg`, strona);
    assert.ok(existsSync(plik), `brakuje obrazka strona/obrazki/${gra.id}.svg`);
    const svg = readFileSync(plik, 'utf8');
    assert.match(svg, /^<svg[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/, 'obrazek: brak xmlns, przeglądarka go nie pokaże');
    assert.match(svg, /viewBox="0 0 320 200"/, 'obrazek: viewBox musi być „0 0 320 200”');
    assert.doesNotMatch(svg, /<(script|text|image|foreignObject)\b/, 'obrazek: bez skryptów, tekstu i osadzonych zdjęć; litery rysuj jako path');
    assert.ok(svg.length < 30_000, 'obrazek: najwyżej 30 kB');
  });
}

test('każdy obrazek ma swoją grę', () => {
  for (const plik of readdirSync(new URL('obrazki/', strona))) {
    assert.ok(gry.some((g) => `${g.id}.svg` === plik), `obrazek ${plik} nie ma wpisu w games.json`);
  }
});
