// Głosy zwierzaków z Web Audio API, bez plików dźwiękowych.
// Każdy głos dostaje kontekst, wyjście i czas startu, dzięki czemu da się go też wyrenderować w teście.

/** Ton o płynnie zmieniającej się wysokości. `wysokosci` rozkładają się równo na czas trwania. */
function ton(k, wyjscie, t, { fala = 'sine', wysokosci, czas, sila = 0.5, drganie = 0, filtr = 0 }) {
  const osc = k.createOscillator();
  const glosnosc = k.createGain();
  osc.type = fala;
  osc.frequency.setValueAtTime(wysokosci[0], t);
  wysokosci.slice(1).forEach((f, i) => osc.frequency.exponentialRampToValueAtTime(f, t + (czas * (i + 1)) / (wysokosci.length - 1)));
  obwiednia(glosnosc.gain, t, czas, sila);

  let koniec = osc;
  if (filtr) {
    const dolny = k.createBiquadFilter();
    dolny.type = 'lowpass';
    dolny.frequency.value = filtr;
    koniec = osc.connect(dolny);
  }
  if (drganie) {
    // Szybkie przyciszanie i zgłaśnianie: chropowatość rechotu i pomruku.
    const lfo = k.createOscillator();
    const glebokosc = k.createGain();
    const tremolo = k.createGain();
    lfo.type = 'square';
    lfo.frequency.value = drganie;
    glebokosc.gain.value = 0.45;
    tremolo.gain.value = 0.55;
    lfo.connect(glebokosc).connect(tremolo.gain);
    koniec = koniec.connect(tremolo);
    lfo.start(t);
    lfo.stop(t + czas);
  }
  koniec.connect(glosnosc).connect(wyjscie);
  osc.start(t);
  osc.stop(t + czas);
}

/** Krótki szum przez filtr: węszenie i oddech. */
function szum(k, wyjscie, t, { srodek, czas, sila = 0.5 }) {
  const probki = k.createBuffer(1, Math.ceil(k.sampleRate * czas), k.sampleRate);
  const dane = probki.getChannelData(0);
  for (let i = 0; i < dane.length; i++) dane[i] = Math.random() * 2 - 1;
  const zrodlo = k.createBufferSource();
  const filtr = k.createBiquadFilter();
  const glosnosc = k.createGain();
  zrodlo.buffer = probki;
  filtr.type = 'bandpass';
  filtr.frequency.value = srodek;
  filtr.Q.value = 2;
  obwiednia(glosnosc.gain, t, czas, sila);
  zrodlo.connect(filtr).connect(glosnosc).connect(wyjscie);
  zrodlo.start(t);
}

function obwiednia(parametr, t, czas, sila) {
  parametr.setValueAtTime(0.0001, t);
  parametr.exponentialRampToValueAtTime(sila, t + Math.min(0.04, czas * 0.3));
  parametr.setValueAtTime(sila, t + czas * 0.6);
  parametr.exponentialRampToValueAtTime(0.0001, t + czas);
}

export const GLOSY = {
  krolik(k, w, t) {
    for (const d of [0, 0.16]) ton(k, w, t + d, { wysokosci: [900, 1500, 1200], czas: 0.11, sila: 0.35 });
  },
  lis(k, w, t) {
    for (const d of [0, 0.2, 0.4]) ton(k, w, t + d, { fala: 'sawtooth', wysokosci: [480, 950, 420], czas: 0.15, sila: 0.4, filtr: 1800 });
  },
  sowa(k, w, t) {
    ton(k, w, t, { wysokosci: [370, 400, 380], czas: 0.24, sila: 0.7 });
    ton(k, w, t + 0.36, { wysokosci: [370, 410, 330], czas: 0.6, sila: 0.7 });
  },
  mis(k, w, t) {
    ton(k, w, t, { fala: 'sawtooth', wysokosci: [120, 165, 105], czas: 0.8, sila: 0.8, drganie: 26, filtr: 750 });
  },
  jez(k, w, t) {
    for (const d of [0, 0.13, 0.26, 0.48, 0.61]) szum(k, w, t + d, { srodek: 1500, czas: 0.1, sila: 0.9 });
  },
  zaba(k, w, t) {
    for (const d of [0, 0.34]) ton(k, w, t + d, { fala: 'sawtooth', wysokosci: [230, 290, 340], czas: 0.26, sila: 0.7, drganie: 48, filtr: 1500 });
  },
};

let kontekst;
let cisza = 0;

/** Odzywa się zwierzak. W trakcie poprzedniego głosu nic nie robi, żeby szybkie stukanie nie robiło hałasu. */
export async function odezwijSie(zwierzak) {
  try {
    kontekst ??= new AudioContext();
    if (kontekst.state !== 'running') await kontekst.resume();
    if (kontekst.currentTime < cisza) return;
    cisza = kontekst.currentTime + 0.5;
    const glosnosc = kontekst.createGain();
    glosnosc.gain.value = 0.5;
    glosnosc.connect(kontekst.destination);
    GLOSY[zwierzak]?.(kontekst, glosnosc, kontekst.currentTime + 0.02);
  } catch (blad) {
    console.warn('Bez dźwięku:', blad);
  }
}
