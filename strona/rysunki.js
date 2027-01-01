// Rysunki do okazji, pole 40 × 40. Kontur i jego grubość ustawia `rysunek()`.
const T = '#3b2a20';
const oko = (x, y, r = 1.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${T}" stroke="none"/>`;
const oczy = (y = 20, dx = 6) => oko(20 - dx, y) + oko(20 + dx, y);
const usta = (y = 28) => `<path d="M16 ${y}q4 4 8 0" fill="none"/>`;
const kolo = (kolor, r = 16) => `<circle cx="20" cy="20" r="${r}" fill="${kolor}"/>`;
const uszyKota = (k) => `<path d="M6 19L7 4L17 9ZM34 19L33 4L23 9Z" fill="${k}"/>`;
const uszyOkragle = (k, r = 5) => `<circle cx="8" cy="9" r="${r}" fill="${k}"/><circle cx="32" cy="9" r="${r}" fill="${k}"/>`;
const pyszczek = (k, y = 27) => `<ellipse cx="20" cy="${y}" rx="7.500" ry="5.500" fill="${k}" stroke="none"/><ellipse cx="20" cy="${y - 2.5}" rx="2.500" ry="1.800" fill="${T}" stroke="none"/><path d="M17 ${y + 1}q3 3 6 0" fill="none" stroke-width="1.500"/>`;
const glowa = (k) => `<ellipse cx="20" cy="22" rx="15.500" ry="14.500" fill="${k}"/>`;
const wasy = '<path d="M3 23l7 1M3 29l7-2M37 23l-7 1M37 29l-7-2" fill="none" stroke-width="1.300"/>';

export const RYSUNKI = {
  // zwierzęta
  kot: uszyKota('#f2a054') + glowa('#f2a054') + '<path d="M20 8v5M15 9l1 4M25 9l-1 4" stroke="#c8743a" fill="none"/>' + oczy() + pyszczek('#fff1dc') + wasy,
  czarnykot: uszyKota('#4a4458') + glowa('#4a4458') + '<ellipse cx="13" cy="20" rx="3.500" ry="4" fill="#ffd24d"/><ellipse cx="27" cy="20" rx="3.500" ry="4" fill="#ffd24d"/>' + oko(13, 20) + oko(27, 20) + '<path d="M18 26h4l-2 2.500z" fill="#ff9cb0" stroke="none"/>' + '<g stroke="#fff">' + wasy + '</g>',
  pies: glowa('#e8c08a') + '<path d="M9 9Q0 12 3 27Q9 28 11 14ZM31 9Q40 12 37 27Q31 28 29 14Z" fill="#9a623a"/>' + oczy() + pyszczek('#fff1dc') + '<path d="M18 31q2 6 4 0z" fill="#ff8f9f" stroke-width="1.500"/>',
  mis: uszyOkragle('#b87a48') + glowa('#b87a48') + oczy() + pyszczek('#f1cfa3') + '<path d="M29 11l3 3M32 11l-3 3" stroke-width="1.500"/>',
  polarny: uszyOkragle('#fff') + glowa('#fff') + oczy() + pyszczek('#dcebf5'),
  malpa: '<circle cx="5" cy="20" r="4.500" fill="#f1cfa3"/><circle cx="35" cy="20" r="4.500" fill="#f1cfa3"/>' + glowa('#8a5a3a') + '<path d="M20 15Q12 8 9 18Q9 23 12 25Q12 34 20 34Q28 34 28 25Q31 23 31 18Q28 8 20 15Z" fill="#f1cfa3" stroke="none"/>' + oczy(20, 5) + usta(27),
  leniwiec: glowa('#b59a78') + '<ellipse cx="20" cy="22" rx="11" ry="10" fill="#f0dfc0" stroke="none"/><path d="M8 19q4-2 8 3M32 19q-4-2-8 3" stroke="#7a5c40" stroke-width="5" fill="none"/><path d="M11 21q2 2 4 0M25 21q2 2 4 0" fill="none"/><ellipse cx="20" cy="25" rx="2.500" ry="1.800" fill="#3b2a20" stroke="none"/>' + usta(29),
  lew: '<path d="M20 2l5 3 6-1 2 6 5 4-2 6 2 6-5 4-2 6-6-1-5 3-5-3-6 1-2-6-5-4 2-6-2-6 5-4 2-6 6 1z" fill="#c8702a"/><circle cx="20" cy="20" r="12" fill="#ffc861"/>' + oczy(18, 5) + pyszczek('#fff1dc', 25),
  tygrys: uszyOkragle('#ff9a3d') + glowa('#ff9a3d') + '<path d="M20 8v6M14 9l2 4M26 9l-2 4M5 21l5 1M5 26l5-1M35 21l-5 1M35 26l-5-1" fill="none"/>' + oczy() + pyszczek('#fff'),
  slon: '<ellipse cx="7" cy="18" rx="6.500" ry="10" fill="#8fa9c4"/><ellipse cx="33" cy="18" rx="6.500" ry="10" fill="#8fa9c4"/><circle cx="20" cy="17" r="12" fill="#b3c8dd"/><path d="M16 20Q15 36 24 37Q29 37 28 32Q23 34 24 20Z" fill="#b3c8dd"/>' + oczy(16, 6),
  pingwin: '<ellipse cx="20" cy="20" rx="14" ry="17" fill="#3d4a66"/><path d="M20 12Q14 7 11 14Q9 34 20 35Q31 34 29 14Q26 7 20 12Z" fill="#fff" stroke="none"/>' + oczy(16, 4) + '<path d="M16 20h8l-4 5z" fill="#ffae2b"/><path d="M11 37h7M22 37h7" stroke="#ffae2b" stroke-width="3"/>',
  kaczka: '<path d="M6 24Q6 35 20 35Q36 35 36 21Q30 25 25 22Q28 6 17 6Q8 6 10 17Q12 20 6 24Z" fill="#ffd24d"/><path d="M10 13L2 16L10 18Z" fill="#ff8a34"/>' + oko(15, 12),
  golab: '<path d="M4 16Q9 9 15 14Q20 4 33 5Q29 9 30 12L36 14Q32 29 19 29L10 35Q13 27 11 21Z" fill="#fff"/>' + oko(9.5, 16, 1.4) + '<path d="M4 17q-1 7 4 8" fill="none" stroke="#4da04a"/>',
  pszczola: '<ellipse cx="14" cy="11" rx="6" ry="9" fill="#dff1ff" transform="rotate(-20 14 11)"/><ellipse cx="25" cy="11" rx="6" ry="9" fill="#dff1ff" transform="rotate(20 25 11)"/><ellipse cx="20" cy="25" rx="16" ry="11" fill="#ffcf33"/><path d="M17 14.500v21M25 15.500v19" stroke-width="4.500"/>' + oko(9, 23) + '<path d="M8 28q2 2 4 0" fill="none" stroke-width="1.500"/>',
  zolw: '<circle cx="34" cy="20" r="5" fill="#8fd06a"/><path d="M8 30v5h5v-5M24 30v5h5v-5" fill="#8fd06a"/><path d="M3 30Q3 10 17 10Q31 10 31 30Z" fill="#4f9d57"/><path d="M12 11l4 8h6l3-7M16 19l-4 11M22 19l3 11" fill="none"/>' + oko(35, 19, 1.4),
  ryba: '<path d="M28 20L38 11V29Z" fill="#ff8a34"/><ellipse cx="17" cy="20" rx="15" ry="11.500" fill="#ffae4d"/><path d="M15 9q6 11 0 22M22 11q4 9 0 18" fill="none" stroke="#fff"/>' + oko(8, 18) + '<path d="M4 24q3 1 4-1" fill="none" stroke-width="1.500"/>',
  osmiornica: '<path d="M6 34Q3 28 8 25V16Q8 4 20 4T32 16V25Q37 28 34 34Q29 36 28 30Q27 37 22 35Q20 33 20 30Q20 33 18 35Q13 37 12 30Q11 36 6 34Z" fill="#c58af0"/>' + oczy(17, 5) + usta(22),
  waz: '<path d="M8 33H28Q35 33 35 27T28 21H15Q9 21 9 15T15 8H25" fill="none" stroke-width="10"/><path d="M8 33H28Q35 33 35 27T28 21H15Q9 21 9 15T15 8H25" fill="none" stroke="#7ed03c" stroke-width="6"/>' + oko(24, 7, 1.5) + '<path d="M30 8h4l2-2M34 8l2 2" stroke="#e0405a" fill="none" stroke-width="1.500"/>',
  dinozaur: '<path d="M4 34Q3 24 12 22Q17 20 17 13Q17 4 27 4Q37 4 37 11Q37 16 28 16Q27 24 30 34H24L22 29H15L13 34Z" fill="#7ecb6b"/><path d="M9 22l0-5 4 3 0-6 4 3" fill="#ffb34d"/>' + oko(27, 9) + '<path d="M30 13h6" stroke-width="1.500"/>',
  lapka: kolo('#ffd9a8') + '<g fill="#9a623a" stroke="none"><ellipse cx="20" cy="25" rx="6.500" ry="5.500"/><circle cx="11" cy="18" r="2.800"/><circle cx="17" cy="12.500" r="2.800"/><circle cx="23.500" cy="12.500" r="2.800"/><circle cx="29" cy="18" r="2.800"/></g>',
  // przyroda i niebo
  kwiat: ['20 9', '30 16', '26 28', '14 28', '10 16'].map((p) => `<circle cx="${p.split(' ')[0]}" cy="${p.split(' ')[1]}" r="7.500" fill="#ff9cc0"/>`).join('') + '<circle cx="20" cy="20" r="6" fill="#ffd24d"/>',
  tulipan: '<path d="M20 22V38M20 34Q29 33 30 25Q22 25 20 32" fill="#5cb84a"/><path d="M9 6L15 11L20 4L25 11L31 6Q34 25 20 25Q6 25 9 6Z" fill="#f0485a"/>',
  lisc: '<path d="M8 33Q2 8 34 5Q36 34 11 30Z" fill="#e8872b"/><path d="M5 37L26 14M14 27v-8M19 22h8" fill="none"/>',
  drzewo: '<path d="M17 25h6v13h-6z" fill="#a9713f"/><path d="M20 3Q31 3 31 12Q38 15 35 22Q32 28 20 28Q8 28 5 22Q2 15 9 12Q9 3 20 3Z" fill="#6cc062"/>',
  choinka: '<path d="M17 31h6v7h-6z" fill="#a9713f"/><path d="M20 6L30 18H26L34 32H6L14 18H10Z" fill="#4aa564"/><path d="M20 1l1.500 3 3.500.500-2.500 2.500.500 3.500-3-1.700-3 1.700.500-3.500L15 4.500l3.500-.500z" fill="#ffd24d" stroke-width="1.200"/><g stroke="none"><circle cx="17" cy="17" r="2" fill="#f0485a"/><circle cx="24" cy="24" r="2" fill="#ffd24d"/><circle cx="14" cy="27" r="2" fill="#7cc8ff"/></g>',
  palma: '<path d="M20 38V14" stroke-width="4" stroke="#a9713f"/>' + ['#f0485a', '#ffd24d', '#7ed03c', '#ff9cc0'].map((k, i) => `<ellipse cx="20" cy="${27 - i * 6.5}" rx="${9 - i}" ry="4.500" fill="${k}"/>`).join(''),
  kropla: '<path d="M20 3Q33 19 33 26A13 12 0 0 1 7 26Q7 19 20 3Z" fill="#5cb8f5"/><path d="M13 26q1 6 6 7" stroke="#fff" fill="none"/>',
  gora: '<path d="M2 34L15 8L23 22L28 15L38 34Z" fill="#8ea4c0"/><path d="M15 8L9.500 19l4-2 3 3 3-4z" fill="#fff"/>',
  platek: '<g stroke="#3a8fd0" stroke-width="3" fill="none"><path id="p" d="M20 3V37M15 6l5 5 5-5M15 34l5-5 5 5"/><path transform="rotate(60 20 20)" d="M20 3V37M15 6l5 5 5-5M15 34l5-5 5 5"/><path transform="rotate(120 20 20)" d="M20 3V37M15 6l5 5 5-5M15 34l5-5 5 5"/></g>'.replace(' id="p"', ''),
  slonce: '<path d="M20 1v38M1 20h38M6.500 6.500l27 27M33.500 6.500l-27 27" stroke="#ff9f1c" stroke-width="3.500"/><circle cx="20" cy="20" r="12" fill="#ffd24d"/>' + oczy(18, 4) + usta(22),
  pogoda: '<circle cx="26" cy="14" r="9" fill="#ffd24d"/><path d="M11 32A7 7 0 0 1 11 18Q14 11 21 14T27 20A6 6 0 0 1 28 32Z" fill="#fff"/>',
  ziemia: kolo('#5cb8f5') + '<path d="M9 9Q18 7 19 13T12 21Q6 21 4.500 17ZM24 18Q34 15 35.500 21Q33 32 26 34Q21 27 24 18Z" fill="#6cc062" stroke-width="1.500"/>',
  planeta: '<circle cx="20" cy="20" r="12" fill="#ffb34d"/><path d="M10 15h19M9 23h22" stroke="#e8872b" fill="none"/><path d="M9 17Q-2 25 3 27Q12 30 27 20Q40 12 36 9Q34 8 29 11" fill="none" stroke-width="3" stroke="#8a6bd1"/>',
  kometa: '<path d="M30 3L12 14M37 10L25 27M36 4L20 20" stroke="#ff9f1c" stroke-width="3"/><circle cx="15" cy="25" r="11" fill="#b9a48f"/><circle cx="12" cy="22" r="2.500" fill="#98826d" stroke="none"/><circle cx="19" cy="28" r="3" fill="#98826d" stroke="none"/>',
  gwiazda: '<path d="M20 2l5.500 11.500L38 15l-9 9 2 13-11-6-11 6 2-13-9-9 12.500-1.500z" fill="#ffd24d"/>' + oczy(20, 4) + usta(24),
  // jedzenie
  miod: '<path d="M8 13h24Q37 22 32 35H8Q3 22 8 13Z" fill="#c8702a"/><path d="M7 7h26v6Q31 13 31 18T26 18Q26 14 21 14T15 22T10 14H7Z" fill="#ffc21f"/>',
  popcorn: '<path d="M7 15h26l-4 22H11Z" fill="#fff"/><path d="M13 15l2 22h4l-1-22ZM22 15l-1 22h4l2-22Z" fill="#f0485a" stroke="none"/><path d="M7 15h26l-4 22H11Z" fill="none"/><path d="M7 15Q3 9 9 8Q11 2 17 5Q22 0 26 5Q33 4 32 10Q36 13 33 15Z" fill="#ffeaa0"/>',
  pizza: '<path d="M4 9Q20 0 36 9L20 38Z" fill="#ffd061"/><path d="M4 9Q20 0 36 9L34 13Q20 5 6 13Z" fill="#c8843f"/><circle cx="16" cy="17" r="3" fill="#e0405a"/><circle cx="25" cy="18" r="3" fill="#e0405a"/><circle cx="20" cy="27" r="3" fill="#e0405a"/>',
  jablko: '<path d="M20 12Q8 5 5 17Q4 34 15 36Q20 34 25 36Q36 34 35 17Q32 5 20 12Z" fill="#f0485a"/><path d="M20 12Q19 6 22 2" fill="none"/><path d="M22 8Q26 2 32 4Q29 10 22 8Z" fill="#6cc062"/>',
  arbuz: '<path d="M3 13H37Q35 34 20 34T3 13Z" fill="#4aa564"/><path d="M7 13H33Q31 29 20 29T7 13Z" fill="#ff6b78" stroke="none"/>' + oko(14, 18, 1.5) + oko(20, 23, 1.5) + oko(26, 18, 1.5),
  burger: '<path d="M4 17Q5 4 20 4T36 17Z" fill="#e8a050"/><path d="M4 26h32v3Q36 35 30 35H10Q4 35 4 29Z" fill="#e8a050"/><path d="M4 21h32v5H4z" fill="#7a4526"/><path d="M3 18q4 5 8 1 4 5 8 1 5 5 9 1 5 4 9-2z" fill="#6cc062"/><path d="M13 10h.1M20 8h.1M27 10h.1" stroke="#fff"/>',
  czekolada: '<path d="M7 4h26v32H7z" fill="#7a4526"/><path d="M20 4v18M7 13h26" fill="none"/><path d="M5 22l5-3 5 3 5-3 5 3 5-3 5 3v14H5z" fill="#f0485a"/><path d="M12 30h16" stroke="#fff"/>',
  kubek: '<path d="M30 17q8 0 7 7t-9 6" fill="none" stroke-width="3"/><path d="M5 14h26v14Q31 36 23 36H13Q5 36 5 28Z" fill="#7cc8ff"/><path d="M13 9q-3-3 0-6M22 9q-3-3 0-6" fill="none"/>',
  chleb: '<path d="M7 34V20Q1 16 5 9Q10 4 20 4T35 9Q39 16 33 20V34Z" fill="#d9964a"/><path d="M11 30V18Q7 14 10 11Q14 8 20 8T30 11Q33 14 29 18V30Z" fill="#ffe3b3" stroke="none"/>',
  makaron: '<path d="M4 20h32Q35 36 20 36T4 20Z" fill="#7cc8ff"/><path d="M7 20Q8 8 14 14Q14 4 21 10Q27 4 28 13Q34 10 33 20Z" fill="#ffd66b"/><path d="M12 20q0-6 5-5t4 5M22 20q-1-7 6-5" fill="none" stroke-width="1.500"/>',
  paczek: '<ellipse cx="20" cy="22" rx="17" ry="14" fill="#d9914a"/><path d="M5 18Q8 7 20 7T35 18Q33 25 28 21Q25 27 20 22Q14 27 11 21Q7 24 5 18Z" fill="#fff"/><path d="M14 14l3 1M23 12l2 3M27 17l3-1M18 18l2-1" stroke="#ff8a34"/>',
  // zabawa, sztuka, nauka
  klocek: '<path d="M7 9h9v6H7zM24 9h9v6h-9z" fill="#e0405a"/><path d="M3 14h34v21H3z" fill="#f0485a"/>',
  balon: '<path d="M20 30Q16 34 21 39" fill="none"/><ellipse cx="20" cy="16" rx="13" ry="14.500" fill="#f0485a"/><path d="M17 30h6l-3-4z" fill="#f0485a"/><path d="M12 14q1-6 6-7" stroke="#fff" fill="none"/>',
  latawiec: '<path d="M20 2L34 16L20 32L6 16Z" fill="#5cb8f5"/><path d="M20 2L34 16H6Z" fill="#ffd24d"/><path d="M20 2v30M20 32q6 2 2 7" fill="none"/>',
  pilka: kolo('#fff') + '<path d="M20 13l7 5-3 8h-8l-3-8z" fill="#3b2a20"/><path d="M20 13V4M27 18l8-3M24 26l5 7M16 26l-5 7M13 18l-8-3" fill="none"/>',
  kolo: kolo('none') + '<circle cx="20" cy="20" r="16" fill="#fff" fill-opacity=".55" stroke-width="4"/><path d="M20 4v32M4 20h32M8.500 8.500l23 23M31.500 8.500l-23 23" stroke-width="1.200"/><circle cx="20" cy="20" r="4" fill="#f0485a"/>',
  pionek: '<path d="M8 36h24v-4Q27 30 25 20H15Q13 30 8 32Z" fill="#fffaf0"/><path d="M12 20h16" stroke-width="3"/><circle cx="20" cy="11" r="7.500" fill="#fffaf0"/>',
  nuta: '<path d="M14 30V7L33 3V26" fill="none" stroke-width="3.500"/><ellipse cx="9.500" cy="31" rx="6" ry="5" fill="#8a6bd1"/><ellipse cx="28.500" cy="27" rx="6" ry="5" fill="#8a6bd1"/>',
  trabka: '<path d="M3 16v8h15l16 9V7L18 16Z" fill="#ffc21f"/><path d="M10 16v-6M15 16v-6M20 15V9" stroke-width="3"/><path d="M9 24q0 8 7 8t7-5" fill="none" stroke-width="3"/>',
  paleta: '<path d="M20 5Q37 5 37 19Q37 27 29 26Q24 25 25 30Q26 36 19 36Q3 35 3 20Q4 5 20 5Z" fill="#f0d3a0"/><g stroke-width="1.500"><circle cx="12" cy="14" r="3.500" fill="#f0485a"/><circle cx="22" cy="11" r="3.500" fill="#ffd24d"/><circle cx="30" cy="17" r="3.500" fill="#5cb8f5"/><circle cx="11" cy="24" r="3.500" fill="#6cc062"/></g>',
  maska: '<path d="M4 7Q20 13 36 7Q38 36 20 37Q2 36 4 7Z" fill="#ffd24d"/><path d="M10 17q4-4 7 0M23 17q3-4 7 0" fill="none"/><path d="M11 23Q20 27 29 23Q28 33 20 33T11 23Z" fill="#e0405a"/>',
  klaps: '<path d="M3 16h34v20H3z" fill="#4a4458"/><path d="M3 15L35 5l2 6L4 20Z" fill="#fff"/><path d="M10 13l4 5M19 10l4 5M28 7l4 5" stroke-width="3.500"/><path d="M17 22v9l8-4.500z" fill="#ffd24d"/>',
  aparat: '<path d="M12 10l3-5h10l3 5z" fill="#8ea4c0"/><rect x="3" y="10" width="34" height="24" rx="4" fill="#5c7fb8"/><circle cx="20" cy="22" r="9" fill="#fff"/><circle cx="20" cy="22" r="5" fill="#4a4458"/><circle cx="32" cy="15" r="1.500" fill="#ffd24d" stroke="none"/>',
  ksiazka: '<path d="M20 10Q12 4 3 7V32Q12 29 20 35Q28 29 37 32V7Q28 4 20 10Z" fill="#fffaf0"/><path d="M20 10V35M8 13q5-1 8 2M8 20q5-1 8 2M32 13q-5-1-8 2M32 20q-5-1-8 2" fill="none" stroke-width="1.700"/>',
  kolba: '<path d="M15 4h10M17 4v11L5 32Q4 37 9 37H31Q36 37 35 32L23 15V4" fill="#fff"/><path d="M11 25H29L34 33Q34 36 31 36H9Q6 36 6 33Z" fill="#6fdc7c"/><circle cx="17" cy="30" r="2" fill="#fff" stroke="none"/><circle cx="24" cy="32" r="1.500" fill="#fff" stroke="none"/>',
  glob: kolo('#dfe9f5') + '<path d="M20 4Q8 20 20 36Q32 20 20 4ZM4 20h32M7 12h26M7 28h26" fill="none"/>',
  radio: '<path d="M10 11L30 2" /><rect x="3" y="11" width="34" height="24" rx="5" fill="#ff8a34"/><circle cx="14" cy="23" r="7.500" fill="#fffaf0"/><circle cx="14" cy="23" r="2.500" fill="#3b2a20"/><path d="M26 18h7M26 23h7" stroke="#fffaf0"/><circle cx="29.500" cy="29.500" r="2.500" fill="#ffd24d"/>',
  robot: '<path d="M20 8V3" /><circle cx="20" cy="3.500" r="2.500" fill="#f0485a"/><path d="M2 18v8M38 18v8" stroke-width="4"/><rect x="5" y="8" width="30" height="27" rx="7" fill="#a9c4dd"/><rect x="10" y="14" width="20" height="9" rx="4.500" fill="#3d4a66"/><circle cx="15.500" cy="18.500" r="2" fill="#6fdc7c" stroke="none"/><circle cx="24.500" cy="18.500" r="2" fill="#6fdc7c" stroke="none"/><path d="M14 29h12" />',
  rakieta: '<path d="M13 20L5 28L13 30ZM27 20L35 28L27 30Z" fill="#f0485a"/><path d="M15 31Q20 45 25 31Z" fill="#ffb34d"/><path d="M20 1Q30 10 26 31H14Q10 10 20 1Z" fill="#fff"/><circle cx="20" cy="15" r="4.500" fill="#5cb8f5"/>',
  ufo: '<path d="M11 18Q11 5 20 5T29 18Z" fill="#c9f0ff"/><ellipse cx="20" cy="22" rx="18" ry="7.500" fill="#a78bfa"/><g fill="#ffd24d" stroke="none"><circle cx="9" cy="22" r="2"/><circle cx="20" cy="25" r="2"/><circle cx="31" cy="22" r="2"/></g><circle cx="20" cy="13" r="3.500" fill="#7ed03c" stroke-width="1.500"/><path d="M12 31l-3 6M20 32v6M28 31l3 6" stroke="#ffd24d"/>',
  // znaki i symbole
  serce: '<path d="M20 36Q1 22 4 12Q8 2 20 11Q32 2 36 12Q39 22 20 36Z" fill="#f0485a"/><path d="M9 15q0-5 5-5" stroke="#fff" fill="none"/>',
  usmiech: kolo('#ffd24d') + oczy(16, 5.5) + '<path d="M11 22H29Q27 31 20 31T11 22Z" fill="#b8324a"/>',
  nosek: kolo('#ffe3c4') + oczy(14, 6) + '<circle cx="20" cy="20" r="5" fill="#f0385a"/><path d="M10 25Q20 36 30 25" fill="none"/>',
  kropki: kolo('#fffaf0', 17) + '<g fill="#3b2a20" stroke="none"><circle cx="15" cy="12" r="3"/><circle cx="25" cy="20" r="3"/><circle cx="15" cy="28" r="3"/></g><g fill="none" stroke-width="1.300"><circle cx="25" cy="12" r="2.500"/><circle cx="15" cy="20" r="2.500"/><circle cx="25" cy="28" r="2.500"/></g>',
  kropka: kolo('#2aa9f0') + '<circle cx="14" cy="14" r="4" fill="#fff" fill-opacity=".6" stroke="none"/>',
  pi: kolo('#ffd9a8') + '<path d="M10 15Q12 12 16 12H30M16 12Q16 22 12 28M25 12V24Q25 29 29 27" fill="none" stroke-width="3.500"/>',
  dymek: '<path d="M20 4Q37 4 37 17T20 30Q16 30 13 29L5 36L7 26Q3 22 3 17Q3 4 20 4Z" fill="#fff"/><path d="M11 17h.1M20 17h.1M29 17h.1" stroke-width="5"/>',
  kalendarz: '<rect x="4" y="7" width="32" height="29" rx="4" fill="#fffaf0"/><path d="M4 15V11Q4 7 8 7H32Q36 7 36 11V15Z" fill="#f0485a"/><path d="M12 3v7M28 3v7" /><path d="M10 22q1-3 4-2t0 6l-4 5h7" fill="none"/><circle cx="26" cy="23.500" r="3.500" fill="none"/><path d="M29.500 23Q30 30 24 31" fill="none"/>',
  zegar: kolo('#fffaf0', 17) + '<path d="M20 10V20L27 24" fill="none" stroke-width="3"/><path d="M20 4v2M20 34v2M4 20h2M34 20h2" />',
  kompas: kolo('#fffaf0', 17) + '<path d="M28 9L23 23L17 17Z" fill="#f0485a"/><path d="M12 31L17 17L23 23Z" fill="#5c7fb8"/>',
  europa: kolo('#2b4fb8', 17) + Array.from({ length: 12 }, (_, i) => `<circle cx="${(20 + 11 * Math.sin((i * Math.PI) / 6)).toFixed(1)}" cy="${(20 - 11 * Math.cos((i * Math.PI) / 6)).toFixed(1)}" r="1.800" fill="#ffd24d" stroke="none"/>`).join(''),
  flaga: '<path d="M7 38V3" stroke-width="3"/><path d="M8 5Q18 1 24 5T37 5V16Q30 20 24 16T8 16Z" fill="#fff"/><path d="M8 16Q18 12 24 16T37 16V27Q30 31 24 27T8 27Z" fill="#e0304a"/>',
  kotylion: '<path d="M14 26l-4 12 6-2 4 3 4-3 6 2-4-12z" fill="#e0304a"/><circle cx="20" cy="17" r="15" fill="#e0304a"/><circle cx="20" cy="17" r="9" fill="#fff"/>',
  // ubrania i przedmioty
  kapelusz: '<path d="M10 25Q8 7 20 8Q32 7 30 25Z" fill="#8a6b4a"/><ellipse cx="20" cy="27" rx="18" ry="5" fill="#8a6b4a"/><path d="M10 20h20v5H10z" fill="#4a4458"/>',
  cylinder: '<path d="M10 5h20l-2 24H12Z" fill="#4a4458"/><ellipse cx="20" cy="30" rx="17" ry="5" fill="#4a4458"/><path d="M11.500 21h17l-.500 6h-16z" fill="#e0405a"/>',
  mucha: '<path d="M20 20L4 9Q1 20 4 31ZM20 20L36 9Q39 20 36 31Z" fill="#5c7fb8"/><rect x="15.500" y="14.500" width="9" height="11" rx="3" fill="#3d5f9a"/>',
  kask: '<path d="M5 27Q5 7 20 7T35 27Z" fill="#ffc21f"/><path d="M16 7.500V20M24 7.500V20" fill="none"/><path d="M2 27h36v5H2z" fill="#ffc21f"/>',
  helm: '<path d="M6 26Q6 6 20 6T34 26Z" fill="#e0304a"/><path d="M1 27Q20 19 39 27L37 33Q20 26 3 33Z" fill="#e0304a"/><path d="M20 10l5 3v5q0 4-5 6-5-2-5-6v-5z" fill="#ffd24d"/>',
  czako: '<path d="M9 13h22v21H9z" fill="#3d3a48"/><path d="M6 34h28v3H6z" fill="#3d3a48"/><path d="M17 13Q12 1 20 1T23 13Z" fill="#f0485a"/><path d="M14 20l12 10M26 20L14 30" stroke="#ffd24d" stroke-width="3"/>',
  pirat: '<circle cx="20" cy="22" r="15" fill="#ffd9b8"/><path d="M4 16Q20 6 36 16Q36 3 20 3T4 16Z" fill="#e0405a"/><path d="M5 17L33 23" /><ellipse cx="27" cy="22" rx="5" ry="4.500" fill="#3b2a20"/>' + oko(13, 23) + '<path d="M12 29q8 6 16 0" fill="none"/>',
  korona: '<path d="M4 33L2 11L12 20L20 6L28 20L38 11L36 33Z" fill="#ffc21f"/><circle cx="20" cy="26" r="3" fill="#e0405a"/><circle cx="11" cy="27" r="2" fill="#5cb8f5"/><circle cx="29" cy="27" r="2" fill="#5cb8f5"/>',
  plecak: '<path d="M14 9q0-6 6-6t6 6" fill="none" stroke-width="3"/><path d="M7 36V18Q7 8 20 8T33 18V36Z" fill="#5c7fb8"/><rect x="11" y="23" width="18" height="13" rx="3" fill="#ffd24d"/><path d="M11 28h18M14 16h12" fill="none"/>',
  plaster: '<g transform="rotate(-35 20 20)"><rect x="2" y="12" width="36" height="16" rx="8" fill="#f3c79a"/><path d="M13 12h14v16H13z" fill="#ffe6cc"/><path d="M20 16v8M16 20h8" stroke="#e0405a" stroke-width="3"/></g>',
  dom: '<path d="M7 18h26v18H7z" fill="#fff1dc"/><path d="M2 20L20 4L38 20Z" fill="#e0604a"/><path d="M20 33Q12 27 14 23Q17 20 20 24Q23 20 26 23Q28 27 20 33Z" fill="#f0485a" stroke-width="1.500"/>',
  waza: '<path d="M14 3h12v5Q36 14 34 24Q31 33 26 37H14Q9 33 6 24Q4 14 14 8Z" fill="#e0844a"/><path d="M6 18h28M7 26h26M9 22l4-3 4 3 4-3 4 3 4-3 3 3" fill="none"/>',
  dlon: '<path d="M12 36Q4 28 4 21Q7 18 11 24V9Q11 6 13.500 6T16 9V5Q16 2 18.500 2T21 5V7Q21 4 23.500 4T26 7V11Q26 9 28.500 9T31 12V26Q31 33 27 37Z" fill="#ffd9b8"/><path d="M16 9v9M21 7v11M26 11v8" fill="none"/>',
  klucz: '<circle cx="12" cy="12" r="9" fill="#ffc21f"/><circle cx="12" cy="12" r="3.500" fill="#fff"/><path d="M18 19L33 34M27 28l4-4M32 33l4-4" fill="none" stroke-width="4"/>',
  prezent: '<path d="M6 18h28v19H6z" fill="#5cb8f5"/><path d="M3 11h34v8H3z" fill="#7cc8ff"/><path d="M17 11h6v26h-6z" fill="#f0485a"/><path d="M20 11Q7 9 10 4T20 11Q30 -1 31 5T20 11Z" fill="#f0485a"/>',
  bombka: '<path d="M16 3h8v6h-8z" fill="#ffc21f"/><circle cx="20" cy="23" r="15" fill="#e0304a"/><path d="M6 19q7 5 14 0t14 0M6 27q7 5 14 0t14 0" stroke="#fff" fill="none"/>',
  pisanka: '<path d="M20 2Q34 14 34 25T20 38T6 25T20 2Z" fill="#ff9cc0"/><path d="M8 17q3 4 6 0t6 0 6 0 6 0" stroke="#fff" fill="none" stroke-width="3"/><path d="M7 28q3 4 6.500 0t6.500 0 6.500 0 6.500 0" stroke="#ffd24d" fill="none" stroke-width="3"/>',
  dynia: '<path d="M18 9Q17 4 22 2" fill="none" stroke="#4d8a3a" stroke-width="4"/><ellipse cx="20" cy="23" rx="17" ry="14" fill="#ff8a2b"/><path d="M14 10.500Q9 23 14 36M26 10.500Q31 23 26 36" fill="none" stroke="#d9661a"/><path d="M10 21l3-5 4 5zM23 21l4-5 3 5z" fill="#3b2a20"/><path d="M10 26h20Q27 33 20 33T10 26Z" fill="#3b2a20"/>',
  fajerwerk: '<g fill="none" stroke-width="3.500">' + ['#f0485a', '#ffc21f', '#2aa9f0', '#7ed03c', '#c58af0', '#ff8a34', '#ff7dad', '#2bc4a0'].map((k, i) => `<path transform="rotate(${i * 45} 20 20)" stroke="${k}" d="M20 13V5M20 1.500h.1"/>`).join('') + '</g><circle cx="20" cy="20" r="3.500" fill="#fff"/>',
};

export const rysunek = (nazwa) => `<svg viewBox="-1 -1 42 42" aria-hidden="true"><g stroke="${T}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${RYSUNKI[nazwa]}</g></svg>`;

// Czapki: pole 40 × 30, dolna krawędź siada na głowie.
export const CZAPKI = {
  mikolaj: '<path d="M6 24Q8 4 27 3Q36 5 36 14Q30 9 28 11Q34 17 34 24Z" fill="#e0304a"/><rect x="3" y="21" width="34" height="8" rx="4" fill="#fff"/><circle cx="36" cy="15" r="4" fill="#fff"/>',
  urodziny: '<path d="M20 3L31 29H9Z" fill="#5cb8f5"/><path d="M16 13l8 4M13 20l14 6" stroke="#ffd24d" stroke-width="3"/><circle cx="20" cy="4" r="3.500" fill="#f0485a"/>',
  korona: '<path d="M7 29L5 12L13 19L20 8L27 19L35 12L33 29Z" fill="#ffc21f"/><circle cx="20" cy="23" r="2.500" fill="#e0405a"/>',
  wianek: '<path d="M4 26Q20 16 36 26" fill="none" stroke="#4aa564" stroke-width="5"/>' + [[6, 25, '#ff9cc0'], [13, 22, '#ffd24d'], [20, 20.5, '#fff'], [27, 22, '#ff9cc0'], [34, 25, '#ffd24d']].map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="3.500" fill="${k}" stroke-width="1.500"/>`).join(''),
};
// Zimowe czapki na zwykłe dni: każdy zwierzak ma swoją.
// Żaba celowo jej nie ma: czapka wchodziła między jej duże oczy. Pole 40 × 30 jak wyżej.
const pompon = (k) => `<circle cx="20" cy="5" r="4.500" fill="${k}"/>`;
const welniana = (k, sciagacz, wzor) => `<path d="M5 24Q5 7 20 7T35 24Z" fill="${k}"/>${wzor}<rect x="3" y="21" width="34" height="8" rx="4" fill="${sciagacz}"/><path d="M10 23v4M16 23v4M24 23v4M30 23v4" stroke-width="1.200" fill="none"/>`;
const paski = (k) => `<path d="M8 16.500Q20 12 32 16.500" stroke="${k}" stroke-width="3.500" fill="none"/>`;
const zygzak = (k) => `<path d="M8.500 17l4-4 4 4 3.500-4 3.500 4 4-4 4 4" stroke="${k}" stroke-width="2.200" fill="none"/>`;
const kropeczki = (k) => `<g fill="${k}" stroke="none"><circle cx="12" cy="16" r="1.900"/><circle cx="20" cy="13.500" r="1.900"/><circle cx="28" cy="16" r="1.900"/></g>`;
export const ZIMOWE = {
  krolik: welniana('#ff8fb0', '#fff', kropeczki('#fff')) + pompon('#fff'),
  lis: welniana('#2a9d8f', '#f6e7c8', paski('#f6e7c8')) + pompon('#f6e7c8'),
  sowa: welniana('#8a6bd1', '#ffd24d', zygzak('#ffd24d')) + pompon('#ffd24d'),
  mis: welniana('#e0404f', '#fff', zygzak('#fff')) + pompon('#fff'),
  jez: welniana('#3f7fd6', '#bfe3ff', paski('#bfe3ff')) + pompon('#bfe3ff'),
};
const rama = (klasa, tresc) => `<svg class="czapka ${klasa}" viewBox="0 0 40 30" aria-hidden="true"><g stroke="${T}" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round">${tresc}</g></svg>`;
export const czapkaZimowa = (zwierzak) => (ZIMOWE[zwierzak] ? rama('zimowa', ZIMOWE[zwierzak]) : '');
export const czapka = (nazwa) => `<svg class="czapka" viewBox="0 0 40 30" aria-hidden="true"><g stroke="${T}" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round">${CZAPKI[nazwa]}</g></svg>`;
