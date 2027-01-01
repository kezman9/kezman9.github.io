// Faza księżyca liczona na miejscu, bez internetu (J. Meeus, „Astronomical Algorithms”, rozdz. 48).

const RAD = Math.PI / 180;

/** `oswietlenie` od 0 (nów) do 1 (pełnia), `rosnie`: czy księżyca przybywa. */
export function fazaKsiezyca(data) {
  const T = (data.getTime() / 86400000 + 2440587.5 - 2451545) / 36525;
  const D = (297.8501921 + 445267.1114034 * T) * RAD; // średnia odległość kątowa od Słońca
  const M = (357.5291092 + 35999.0502909 * T) * RAD; // anomalia Słońca
  const m = (134.9633964 + 477198.8675055 * T) * RAD; // anomalia Księżyca
  const kat = D / RAD + 6.289 * Math.sin(m) - 2.1 * Math.sin(M) + 1.274 * Math.sin(2 * D - m)
    + 0.658 * Math.sin(2 * D) + 0.214 * Math.sin(2 * m) + 0.11 * Math.sin(D);
  return { oswietlenie: (1 - Math.cos(kat * RAD)) / 2, rosnie: ((kat % 360) + 360) % 360 < 180 };
}

/** Widok z Polski: przybywający księżyc świeci z prawej strony, ubywający z lewej. */
export function rysunekKsiezyca({ oswietlenie, rosnie }) {
  const rx = (50 * Math.abs(1 - 2 * oswietlenie)).toFixed(2);
  const jasna = `M50 0A50 50 0 0 1 50 100A${rx} 50 0 0 ${oswietlenie > 0.5 ? 1 : 0} 50 0Z`;
  const odbicie = rosnie ? '' : ' transform="translate(100 0) scale(-1 1)"';
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <defs><clipPath id="jasna-strona"><path d="${jasna}"${odbicie}/></clipPath></defs>
    <circle class="ciemna" cx="50" cy="50" r="49"/>
    <g clip-path="url(#jasna-strona)">
      <circle class="jasna" cx="50" cy="50" r="50"/>
      <g class="kratery"><circle cx="34" cy="32" r="11"/><circle cx="66" cy="26" r="6"/><circle cx="62" cy="58" r="13"/><circle cx="30" cy="66" r="7"/><circle cx="48" cy="82" r="5"/><circle cx="82" cy="46" r="5"/></g>
    </g>
  </svg>`;
}
