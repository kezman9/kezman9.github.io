import { test } from 'node:test';
import assert from 'node:assert/strict';
import { okazjaNa, poraRoku, ruchome, sasiedniaOkazja, STALE, wielkanoc } from '../strona/okazje.js';
import { CZAPKI, RYSUNKI } from '../strona/rysunki.js';

const wszystkie = [...STALE, ...ruchome(2027)];

test('każda okazja jest kompletna', () => {
  for (const [data, tekst, rysunek, dodatki = {}] of wszystkie) {
    const d = new Date(`2028-${data}T12:00:00Z`); // rok przestępny
    assert.ok(d.toISOString().slice(5, 10) === data, `zła data ${data}`);
    assert.ok(tekst.length <= 48, `${data}: tekst ma ${tekst.length} znaków, najwyżej 48`);
    assert.ok(rysunek in RYSUNKI, `${data}: brak rysunku „${rysunek}”`);
    for (const pole of Object.keys(dodatki)) assert.ok(['czapka', 'pada'].includes(pole), `${data}: nieznany dodatek „${pole}”`);
    if (dodatki.czapka) assert.ok(dodatki.czapka in CZAPKI, `${data}: brak czapki`);
    if (dodatki.pada) assert.ok(dodatki.pada === 'konfetti' || dodatki.pada in RYSUNKI, `${data}: nie ma czym padać`);
  }
});

test('stałe daty są po kolei i bez powtórzeń', () => {
  const daty = STALE.map(([d]) => d);
  assert.deepEqual(daty, [...new Set(daty)].sort());
});

test('każdy rysunek jest używany', () => {
  const uzyte = new Set(wszystkie.flatMap(([, , r, d]) => [r, d?.pada]));
  for (const nazwa of Object.keys(RYSUNKI)) assert.ok(uzyte.has(nazwa), `rysunek „${nazwa}” bez okazji`);
});

test('święta ruchome', () => {
  const dzien = (r, m, d) => okazjaNa(new Date(r, m - 1, d))?.tekst ?? '';
  for (const [r, m, d] of [[2024, 3, 31], [2025, 4, 20], [2026, 4, 5], [2027, 3, 28], [2028, 4, 16], [2038, 4, 25]]) {
    assert.equal(wielkanoc(r).toDateString(), new Date(r, m - 1, d).toDateString());
  }
  assert.match(dzien(2027, 2, 4), /pączka/);
  assert.match(dzien(2027, 3, 29), /dyngus/);
  assert.match(dzien(2027, 9, 1), /szkoło/);
  assert.match(dzien(2028, 9, 4), /szkoło/); // 1 września to piątek
  assert.match(dzien(2027, 6, 25), /wakacje/);
  assert.match(dzien(2027, 9, 13), /Programisty/);
  assert.match(dzien(2028, 9, 12), /Programisty/);
  assert.equal(okazjaNa(new Date(2027, 1, 3)), null);
});

test('pory roku według miesiąca', () => {
  const pory = Array.from({ length: 12 }, (_, m) => poraRoku(new Date(2027, m, 1))[0]).join('');
  assert.equal(pory, 'zzwwwllljjjz');
});

test('sąsiednia okazja przechodzi przez koniec roku i wraca', () => {
  const sylwester = new Date(2027, 11, 31);
  const nowyRok = sasiedniaOkazja(sylwester, 1);
  assert.equal(nowyRok.toDateString(), new Date(2028, 0, 1).toDateString());
  assert.equal(sasiedniaOkazja(nowyRok, -1).toDateString(), sylwester.toDateString());
});
