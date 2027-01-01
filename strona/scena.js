// Wygląd polany w danym dniu: pora roku, rysunek w napisie, czapki i to, co pada z nieba.
// pokazDzien() można wołać wielokrotnie, za każdym razem ustawia scenę od nowa.
import { fazaKsiezyca, rysunekKsiezyca } from './ksiezyc.js';
import { okazjaNa, poraRoku } from './okazje.js';
import { czapka, czapkaZimowa, rysunek } from './rysunki.js';

const KONFETTI = ['#f0485a', '#ffc21f', '#2aa9f0', '#7ed03c', '#c58af0'];
const html = document.documentElement;
const litera = document.getElementById('litera-o');
const haslo = document.getElementById('haslo');
const slonce = document.querySelector('.slonce');
const opad = document.querySelector('.opad');
export const zwierzaki = [...document.querySelectorAll('.zwierz')];
const ZWYKLE = haslo.textContent;
let powrot;

function ustawHaslo(tekst) {
  clearTimeout(powrot);
  haslo.textContent = tekst;
  haslo.classList.toggle('odkryte', tekst !== ZWYKLE);
}

function platki(okazja) {
  return Array.from({ length: 18 }, (_, i) => {
    const platek = document.createElement('i');
    platek.style.left = `${(i * 37 + 4) % 100}%`;
    platek.style.animationDuration = `${8 + ((i * 5) % 7)}s`;
    platek.style.animationDelay = `${-((i * 3.7) % 14)}s`;
    if (okazja?.pada === 'konfetti') {
      platek.className = 'konfetti';
      platek.style.setProperty('--k', KONFETTI[i % KONFETTI.length]);
    } else if (okazja?.pada) {
      platek.className = 'rysowane';
      platek.innerHTML = rysunek(okazja.pada);
    }
    return platek;
  });
}

function literaZRysunkiem(okazja) {
  const guzik = document.createElement('button');
  guzik.type = 'button';
  guzik.className = 'okazja';
  guzik.setAttribute('aria-label', 'Co dziś za dzień?');
  guzik.innerHTML = rysunek(okazja.rysunek);
  guzik.addEventListener('click', () => {
    if (haslo.classList.contains('odkryte')) return ustawHaslo(ZWYKLE);
    ustawHaslo(okazja.tekst);
    zwierzaki.forEach((z, i) => setTimeout(() => z.classList.add('hop'), i * 90));
    powrot = setTimeout(ustawHaslo, 8000, ZWYKLE);
  });
  return guzik;
}

/** `odkryj`: od razu pokaż nazwę okazji. `pora`: wymuś porę roku zamiast wynikającej z daty. */
export function pokazDzien(data, { odkryj = false, pora = poraRoku(data) } = {}) {
  const okazja = okazjaNa(data);
  html.dataset.pora = pora;
  // Faza na wieczór danego dnia. W dzień ten sam element jest słońcem, rysunek pokazuje tylko tryb nocny.
  slonce.innerHTML = rysunekKsiezyca(fazaKsiezyca(new Date(data.getFullYear(), data.getMonth(), data.getDate(), 21)));
  ustawHaslo(odkryj && okazja ? okazja.tekst : ZWYKLE);

  litera.toggleAttribute('data-rysunek', Boolean(okazja));
  if (okazja) {
    litera.removeAttribute('aria-hidden');
    litera.replaceChildren(literaZRysunkiem(okazja));
  } else {
    litera.setAttribute('aria-hidden', 'true');
    litera.textContent = 'o';
  }

  for (const z of zwierzaki) {
    z.querySelector('.czapka')?.remove();
    // Czapka od święta ma pierwszeństwo przed zimową.
    if (okazja?.czapka) z.insertAdjacentHTML('beforeend', czapka(okazja.czapka));
    else if (pora === 'zima') z.insertAdjacentHTML('beforeend', czapkaZimowa(z.dataset.glos));
  }
  opad.replaceChildren(...(okazja?.pada || pora !== 'lato' ? platki(okazja) : []));
}
