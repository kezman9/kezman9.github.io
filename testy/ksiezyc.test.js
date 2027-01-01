import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fazaKsiezyca } from '../strona/ksiezyc.js';

const faza = (t) => fazaKsiezyca(new Date(t));

test('nów w chwili zaćmień Słońca', () => {
  for (const t of ['1999-08-11T11:09Z', '2024-04-08T18:21Z', '2026-08-12T17:37Z', '2027-08-02T10:05Z']) {
    assert.ok(faza(t).oswietlenie < 0.005, `${t}: ${faza(t).oswietlenie}`);
  }
});

test('pełnia w chwili zaćmień Księżyca', () => {
  for (const t of ['2018-07-27T20:21Z', '2025-03-14T06:55Z', '2025-09-07T18:09Z', '2026-03-03T11:38Z']) {
    assert.ok(faza(t).oswietlenie > 0.995, `${t}: ${faza(t).oswietlenie}`);
  }
});

test('po nowiu przybywa, po pełni ubywa', () => {
  const pierwszaKwadra = faza('2024-01-18T03:53Z');
  assert.ok(Math.abs(pierwszaKwadra.oswietlenie - 0.5) < 0.02 && pierwszaKwadra.rosnie);
  const ostatniaKwadra = faza('2024-01-04T03:30Z');
  assert.ok(Math.abs(ostatniaKwadra.oswietlenie - 0.5) < 0.02 && !ostatniaKwadra.rosnie);
});
