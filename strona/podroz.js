// Ukryta „podróż w czasie”. Otwiera ją dotknięcie słojów na końcu kłody.
// Nic nie zapisuje: zamknięcie panelu albo odświeżenie strony wraca do dzisiejszego dnia.
import { sasiedniaOkazja } from './okazje.js';
import { pokazDzien } from './scena.js';

const sloje = document.getElementById('sloje');
const panel = document.getElementById('podroz');
const dzien = document.getElementById('podroz-dzien');
const miesiac = document.getElementById('podroz-miesiac');

const ileDni = (m) => new Date(2028, m + 1, 0).getDate(); // rok przestępny, więc luty ma 29 dni

/** Dzień w bieżącym roku. 29 lutego istnieje co cztery lata, wtedy bierzemy najbliższy taki rok. */
function wTymRoku(m, d) {
  let rok = new Date().getFullYear();
  while (new Date(rok, m, d).getMonth() !== m) rok++;
  return new Date(rok, m, d);
}

let wybrana = new Date();

function przejdz(m, d) {
  wybrana = wTymRoku(m, Math.min(d, ileDni(m)));
  miesiac.selectedIndex = m;
  dzien.replaceChildren(...Array.from({ length: ileDni(m) }, (_, i) => new Option(i + 1)));
  dzien.selectedIndex = wybrana.getDate() - 1;
  pokazDzien(wybrana, { odkryj: true });
}
const przejdzDoDaty = (data) => przejdz(data.getMonth(), data.getDate());

function otworz() {
  panel.hidden = false;
  sloje.setAttribute('aria-expanded', 'true');
  document.body.classList.add('w-podrozy');
  scrollTo({ top: 0 });
  przejdzDoDaty(new Date());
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
document.getElementById('podroz-dzis').addEventListener('click', () => przejdzDoDaty(new Date()));
document.getElementById('podroz-wstecz').addEventListener('click', () => przejdzDoDaty(sasiedniaOkazja(wybrana, -1)));
document.getElementById('podroz-dalej').addEventListener('click', () => przejdzDoDaty(sasiedniaOkazja(wybrana, 1)));
for (const lista of [dzien, miesiac]) lista.addEventListener('change', () => przejdz(miesiac.selectedIndex, dzien.selectedIndex + 1));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) zamknij(); });
