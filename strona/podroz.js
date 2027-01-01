// Ukryta „podróż w czasie”. Otwiera ją dotknięcie słojów na końcu kłody.
// Nic nie zapisuje: zamknięcie panelu albo odświeżenie strony wraca do dzisiejszego dnia.
import { sasiedniaOkazja } from './okazje.js';
import { pokazDzien } from './scena.js';

const sloje = document.getElementById('sloje');
const panel = document.getElementById('podroz');
const pole = document.getElementById('podroz-data');
const naTekst = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const zTekstu = (t) => new Date(...t.split('-').map((n, i) => Number(n) - (i === 1 ? 1 : 0)));

let wybrana = new Date();

function przejdz(data) {
  const tekst = naTekst(data);
  if (tekst < pole.min || tekst > pole.max) return;
  wybrana = data;
  pole.value = tekst;
  pokazDzien(data, { odkryj: true });
}

function otworz() {
  panel.hidden = false;
  sloje.setAttribute('aria-expanded', 'true');
  document.body.classList.add('w-podrozy');
  scrollTo({ top: 0 });
  przejdz(new Date());
  panel.focus({ preventScroll: true });
}

function zamknij() {
  panel.hidden = true;
  sloje.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('w-podrozy');
  pokazDzien(new Date());
  sloje.focus({ preventScroll: true });
}

sloje.addEventListener('click', () => (panel.hidden ? otworz() : zamknij()));
document.getElementById('podroz-zamknij').addEventListener('click', zamknij);
document.getElementById('podroz-dzis').addEventListener('click', () => przejdz(new Date()));
document.getElementById('podroz-wstecz').addEventListener('click', () => przejdz(sasiedniaOkazja(wybrana, -1)));
document.getElementById('podroz-dalej').addEventListener('click', () => przejdz(sasiedniaOkazja(wybrana, 1)));
// Niepełna data w trakcie wpisywania ma pustą wartość: wtedy scena zostaje, jaka była.
pole.addEventListener('change', () => { if (pole.value && pole.validity.valid) przejdz(zTekstu(pole.value)); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) zamknij(); });
