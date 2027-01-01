// Lista gier. Ten plik celowo niczego nie importuje na stałe: gry mają działać nawet wtedy,
// gdy zawiedzie scena, dźwięki albo podróż w czasie (dodatki.js).
// Rysuje kafelki z games.json. Żeby dodać grę, nie trzeba zmieniać tego pliku (patrz AGENTS.md).
const DNI_NOWOSCI = 30;
const KLUCZ = 'polana:ostatnia'; // wszystkie gry dzielą localStorage tej domeny, stąd przedrostek

const lista = document.getElementById('gry');

function ostatnia() {
  try { return localStorage.getItem(KLUCZ); } catch { return null; }
}
function zapamietaj(id) {
  try { localStorage.setItem(KLUCZ, id); } catch { /* tryb prywatny: trudno */ }
}

function czyNowa(gra) {
  if (!gra.dodano) return false;
  const [rok, miesiac, dzien] = gra.dodano.split('-').map(Number);
  return Date.now() < new Date(rok, miesiac - 1, dzien + DNI_NOWOSCI).getTime();
}

function element(tag, klasa, tekst) {
  const e = document.createElement(tag);
  if (klasa) e.className = klasa;
  if (tekst) e.textContent = tekst;
  return e;
}

function kafelek(gra, graneOstatnio) {
  const li = element('li');
  const a = element('a', 'gra');
  a.href = gra.adres;
  a.addEventListener('click', () => zapamietaj(gra.id));

  const obrazek = element('img');
  obrazek.src = `/obrazki/${gra.id}.svg`;
  obrazek.alt = '';

  const tekst = element('div', 'tekst');
  tekst.append(element('h3', '', gra.nazwa), element('p', '', gra.opis), element('span', 'wiek', `od ${gra.wiek} lat`));
  a.append(obrazek, tekst);

  const znaczek = graneOstatnio ? 'Ostatnio grane' : czyNowa(gra) ? 'Nowe' : '';
  if (znaczek) a.append(element('span', 'znaczek', znaczek));
  li.append(a);
  return li;
}

function rysuj(gry) {
  const id = ostatnia();
  const kolejnosc = [...gry].sort((a, b) => (b.id === id) - (a.id === id));
  lista.replaceChildren(...kolejnosc.map((gra) => kafelek(gra, gra.id === id)));
}

import('./dodatki.js').catch((blad) => console.error('Dodatki nie działają:', blad));

try {
  const odpowiedz = await fetch('/games.json');
  if (!odpowiedz.ok) throw new Error(`games.json: ${odpowiedz.status}`);
  const gry = await odpowiedz.json();
  rysuj(gry);
  // Powrót przyciskiem Wstecz pokazuje stronę z pamięci, więc odświeżamy „Ostatnio grane”.
  addEventListener('pageshow', (e) => { if (e.persisted) rysuj(gry); });
} catch (blad) {
  console.error(blad);
  document.getElementById('blad').hidden = false;
}
