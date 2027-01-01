// Wszystko poza listą gier: las, scena dnia, głosy zwierzaków i podróż w czasie.
import { odezwijSie } from './dzwieki.js';
import { pokazDzien, zwierzaki } from './scena.js';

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
pokazDzien(dzis(), { pora: document.documentElement.dataset.pora });

for (const zwierzak of zwierzaki) {
  zwierzak.addEventListener('pointerdown', () => zwierzak.classList.add('hop'));
  zwierzak.addEventListener('click', () => odezwijSie(zwierzak.dataset.glos));
  zwierzak.addEventListener('animationend', () => zwierzak.classList.remove('hop'));
}

import('./podroz.js').catch((blad) => console.error('Podróż w czasie nie działa:', blad));
