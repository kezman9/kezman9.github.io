// Rysuje kafelki z games.json. Żeby dodać grę, nie trzeba zmieniać tego pliku (patrz AGENTS.md).
import { odezwijSie } from './dzwieki.js';
import { okazjaNa } from './okazje.js';
import { czapka, rysunek } from './rysunki.js';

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

function las(id, ile, wysokosc, ziarno) {
  let d = '';
  let czapy = '';
  for (let i = 0; i <= ile; i++) {
    const x = (i * 1600) / ile;
    const h = wysokosc * (0.68 + 0.32 * Math.abs(Math.sin(i * ziarno)));
    const w = h * 0.3;
    const y = 260 - h;
    d += `M${x} ${y}Q${x + w * 0.3} ${y + h * 0.25} ${x + w * 0.65} ${y + h * 0.36}H${x + w * 0.4}Q${x + w * 0.6} ${y + h * 0.6} ${x + w} ${y + h * 0.7}V260H${x - w}V${y + h * 0.7}Q${x - w * 0.6} ${y + h * 0.6} ${x - w * 0.4} ${y + h * 0.36}H${x - w * 0.65}Q${x - w * 0.3} ${y + h * 0.25} ${x} ${y}Z`;
    czapy += `M${x} ${y}Q${x + w * 0.3} ${y + h * 0.25} ${x + w * 0.65} ${y + h * 0.36}L${x + w * 0.3} ${y + h * 0.27}L${x} ${y + h * 0.34}L${x - w * 0.3} ${y + h * 0.27}L${x - w * 0.65} ${y + h * 0.36}Q${x - w * 0.3} ${y + h * 0.25} ${x} ${y}Z`;
  }
  document.getElementById(id).setAttribute('d', d);
  return czapy;
}
las('las-daleki', 22, 215, 2.3);
document.getElementById('snieg-na-lesie').setAttribute('d', las('las-bliski', 15, 235, 1.7));

function dzis() {
  const podglad = /^(\d\d)-(\d\d)$/.exec(new URLSearchParams(location.search).get('dzien'));
  return podglad ? new Date(new Date().getFullYear(), podglad[1] - 1, podglad[2]) : new Date();
}
const okazja = okazjaNa(dzis());
const zwierzaki = [...document.querySelectorAll('.zwierz')];

if (okazja) {
  const haslo = document.getElementById('haslo');
  const zwykle = haslo.textContent;
  const guzik = element('button', 'okazja');
  let powrot;
  guzik.type = 'button';
  guzik.setAttribute('aria-label', 'Co dziś za dzień?');
  guzik.innerHTML = rysunek(okazja.rysunek);
  const pokaz = (tekst) => {
    haslo.textContent = tekst;
    haslo.classList.toggle('odkryte', tekst !== zwykle);
  };
  guzik.addEventListener('click', () => {
    clearTimeout(powrot);
    if (haslo.classList.contains('odkryte')) return pokaz(zwykle);
    pokaz(okazja.tekst);
    zwierzaki.forEach((z, i) => setTimeout(() => z.classList.add('hop'), i * 90));
    powrot = setTimeout(pokaz, 8000, zwykle);
  });
  document.getElementById('litera-o').replaceWith(guzik);
  if (okazja.czapka) for (const z of zwierzaki) z.insertAdjacentHTML('beforeend', czapka(okazja.czapka));
}

const KONFETTI = ['#f0485a', '#ffc21f', '#2aa9f0', '#7ed03c', '#c58af0'];
if (okazja?.pada || document.documentElement.dataset.pora !== 'lato') {
  document.querySelector('.opad').append(...Array.from({ length: 18 }, (_, i) => {
    const platek = element('i');
    platek.style.left = `${(i * 37 + 4) % 100}%`;
    platek.style.animationDuration = `${8 + ((i * 5) % 7)}s`;
    if (okazja?.pada === 'konfetti') {
      platek.className = 'konfetti';
      platek.style.setProperty('--k', KONFETTI[i % KONFETTI.length]);
    } else if (okazja?.pada) {
      platek.className = 'rysowane';
      platek.innerHTML = rysunek(okazja.pada);
    }
    platek.style.animationDelay = `${-((i * 3.7) % 14)}s`;
    return platek;
  }));
}

for (const zwierzak of zwierzaki) {
  zwierzak.addEventListener('pointerdown', () => zwierzak.classList.add('hop'));
  zwierzak.addEventListener('click', () => odezwijSie(zwierzak.dataset.glos));
  zwierzak.addEventListener('animationend', () => zwierzak.classList.remove('hop'));
}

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

navigator.serviceWorker?.register('/sw.js').catch(console.error);
