// Kalendarz okazji. W taki dzień litera „o” w napisie Polana zmienia się w rysunek z rysunki.js,
// a po dotknięciu hasło pod napisem mówi, co dziś za dzień.
// Wpis: [data MM-DD, tekst do 48 znaków, rysunek, dodatki]
// Dodatki: czapka ('mikolaj', 'urodziny', 'korona', 'wianek'), pada ('konfetti' albo nazwa rysunku).

export const STALE = [
  ['01-01', 'Szczęśliwego Nowego Roku!', 'fajerwerk', { czapka: 'urodziny', pada: 'konfetti' }],
  ['01-04', 'Dziś Dzień Braille’a, pisma z kropek.', 'kropki'],
  ['01-06', 'Dziś święto Trzech Króli.', 'gwiazda', { czapka: 'korona' }],
  ['01-15', 'Dziś urodziny Wikipedii!', 'glob'],
  ['01-18', 'Dziś Dzień Kubusia Puchatka. Mniam, miodek!', 'miod'],
  ['01-19', 'Dziś Dzień Popcornu. Chrup, chrup!', 'popcorn'],
  ['01-21', 'Dziś Dzień Babci. Zadzwoń do babci!', 'kwiat', { pada: 'serce' }],
  ['01-22', 'Dziś Dzień Dziadka. Uściskaj dziadka!', 'kapelusz', { pada: 'serce' }],
  ['01-24', 'Dziś Dzień Edukacji.', 'ksiazka'],
  ['01-28', 'Dziś Dzień Klocków. Co zbudujesz?', 'klocek'],
  ['01-31', 'Dziś Dzień Iluzjonistów. Czary-mary!', 'cylinder'],
  ['02-02', 'Dziś Dzień Mokradeł, domu żab i ptaków.', 'kaczka'],
  ['02-09', 'Dziś Dzień Pizzy. Smacznego!', 'pizza'],
  ['02-11', 'Dziś Dzień Dziewcząt i Kobiet w Nauce.', 'kolba'],
  ['02-13', 'Dziś Dzień Radia. Halo, halo!', 'radio'],
  ['02-14', 'Dziś Walentynki. Powiedz komuś coś miłego!', 'serce', { pada: 'serce' }],
  ['02-17', 'Dziś Dzień Kota. Miau!', 'kot'],
  ['02-19', 'Dziś urodziny Mikołaja Kopernika.', 'planeta'],
  ['02-21', 'Dziś Dzień Języka Ojczystego. Ą, ę, ź!', 'dymek'],
  ['02-26', 'Dziś Dzień Dinozaura. Raaar!', 'dinozaur'],
  ['02-27', 'Dziś Dzień Niedźwiedzia Polarnego.', 'polarny'],
  ['02-29', 'Ten dzień zdarza się raz na cztery lata!', 'kalendarz'],
  ['03-03', 'Dziś Dzień Dzikiej Przyrody.', 'lisc'],
  ['03-08', 'Dziś Dzień Kobiet. Kwiatek dla Ciebie!', 'tulipan', { pada: 'tulipan' }],
  ['03-10', 'Dziś Dzień Mężczyzn.', 'mucha'],
  ['03-14', 'Dziś Dzień Liczby Pi: 3,14.', 'pi'],
  ['03-20', 'Dziś Dzień Szczęścia. Uśmiechnij się!', 'usmiech'],
  ['03-21', 'Dziś pierwszy dzień wiosny!', 'kwiat', { czapka: 'wianek' }],
  ['03-22', 'Dziś Dzień Wody. Zakręć kran!', 'kropla', { pada: 'kropla' }],
  ['03-23', 'Dziś Dzień Meteorologii. Jaka dziś pogoda?', 'pogoda'],
  ['03-27', 'Dziś Dzień Teatru. Brawo!', 'maska'],
  ['04-01', 'Prima aprilis! Uważaj na żarty.', 'nosek'],
  ['04-02', 'Dziś Dzień Książki dla Dzieci.', 'ksiazka'],
  ['04-07', 'Dziś Dzień Zdrowia. Zjedz jabłko!', 'jablko'],
  ['04-12', 'W tym dniu człowiek poleciał w kosmos.', 'rakieta'],
  ['04-15', 'Dziś Dzień Sztuki. Namaluj coś!', 'paleta'],
  ['04-22', 'Dziś Dzień Ziemi. Dbajmy o nią!', 'ziemia'],
  ['04-23', 'Dziś Dzień Książki. Co czytasz?', 'ksiazka'],
  ['04-25', 'Dziś Dzień Pingwina. Człap, człap!', 'pingwin'],
  ['04-29', 'Dziś Dzień Tańca. Zatańcz!', 'nuta'],
  ['04-30', 'Dziś Dzień Jazzu.', 'trabka', { pada: 'nuta' }],
  ['05-01', 'Dziś Święto Pracy. Czas odpocząć!', 'kask'],
  ['05-02', 'Dziś Dzień Flagi. Biało-czerwona!', 'flaga'],
  ['05-03', 'Dziś Święto Konstytucji 3 Maja.', 'kotylion'],
  ['05-04', 'Dziś Dzień Strażaka. Dziękujemy!', 'helm'],
  ['05-09', 'Dziś Dzień Europy.', 'europa'],
  ['05-12', 'Dziś Dzień Pielęgniarek. Dziękujemy!', 'plaster'],
  ['05-15', 'Dziś Dzień Rodziny.', 'dom', { pada: 'serce' }],
  ['05-18', 'Dziś Dzień Muzeów.', 'waza'],
  ['05-20', 'Dziś Dzień Pszczół. Bzzz!', 'pszczola'],
  ['05-21', 'Dziś Dzień Herbaty.', 'kubek'],
  ['05-23', 'Dziś Dzień Żółwia. Bez pośpiechu!', 'zolw'],
  ['05-25', 'Dziś Dzień Piłki Nożnej. Gol!', 'pilka'],
  ['05-26', 'Dziś Dzień Matki. Przytul mamę!', 'serce', { pada: 'serce' }],
  ['05-28', 'Dziś Dzień Hamburgera.', 'burger'],
  ['06-01', 'Dziś Dzień Dziecka. To Twoje święto!', 'balon', { czapka: 'urodziny', pada: 'konfetti' }],
  ['06-03', 'Dziś Dzień Roweru. Dzyń, dzyń!', 'kolo'],
  ['06-05', 'Dziś Dzień Środowiska.', 'drzewo'],
  ['06-08', 'Dziś Dzień Oceanów. Plusk!', 'ryba'],
  ['06-18', 'Dziś Dzień Pikniku.', 'arbuz'],
  ['06-21', 'Dziś Święto Muzyki. Zagrajmy!', 'nuta', { pada: 'nuta' }],
  ['06-22', 'Lato! Słońce świeci teraz najdłużej.', 'slonce'],
  ['06-23', 'Dziś Dzień Ojca. Przytul tatę!', 'mucha', { pada: 'serce' }],
  ['06-24', 'Dziś imieniny Jana. Pora na wianki!', 'kwiat', { czapka: 'wianek' }],
  ['06-30', 'Dziś Dzień Asteroid. Ziuuu!', 'kometa'],
  ['07-01', 'Dziś Dzień Psa. Hau, hau!', 'pies'],
  ['07-02', 'Dziś Dzień UFO. Pip, pip!', 'ufo'],
  ['07-07', 'Dziś Dzień Czekolady. Pycha!', 'czekolada'],
  ['07-16', 'Dziś Dzień Węża. Sss!', 'waz'],
  ['07-17', 'Dziś Dzień Emoji.', 'usmiech'],
  ['07-20', 'Dziś Dzień Szachów. Szach i mat!', 'pionek'],
  ['07-29', 'Dziś Dzień Tygrysa.', 'tygrys'],
  ['07-30', 'Dziś Dzień Przyjaźni. Pozdrów przyjaciela!', 'serce'],
  ['08-08', 'Dziś Międzynarodowy Dzień Kota. Mrrr!', 'kot'],
  ['08-10', 'Dziś Dzień Lwa. Wrrr!', 'lew'],
  ['08-12', 'Dziś Dzień Słonia. Tru-tu-tu!', 'slon'],
  ['08-13', 'Dziś Dzień Osób Leworęcznych.', 'dlon'],
  ['08-15', 'Dziś Święto Wojska Polskiego.', 'flaga'],
  ['08-19', 'Dziś Dzień Fotografii. Uśmiech!', 'aparat'],
  ['09-15', 'Dziś Dzień Kropki. Zostaw swój ślad!', 'kropka'],
  ['09-19', 'Dziś mówimy jak piraci. Arrr!', 'pirat'],
  ['09-21', 'Dziś Dzień Pokoju.', 'golab'],
  ['09-22', 'Dziś Dzień bez Samochodu. Na rower!', 'kolo'],
  ['09-23', 'Dziś pierwszy dzień jesieni!', 'lisc'],
  ['09-26', 'Dziś Dzień Języków. Hello! Hola!', 'dymek'],
  ['09-27', 'Dziś Dzień Turystyki. Dokąd jedziemy?', 'kompas'],
  ['09-30', 'Dziś Dzień Chłopaka.', 'latawiec'],
  ['10-01', 'Dziś Dzień Muzyki.', 'nuta', { pada: 'nuta' }],
  ['10-04', 'Dziś Dzień Zwierząt. To nasze święto!', 'lapka', { czapka: 'urodziny' }],
  ['10-08', 'Dziś Dzień Ośmiornicy. Osiem ramion!', 'osmiornica'],
  ['10-10', 'Dziś Dzień Drzewa.', 'drzewo'],
  ['10-14', 'Dziś Dzień Nauczyciela. Dziękujemy!', 'jablko'],
  ['10-16', 'Dziś Dzień Żywności i Chleba.', 'chleb'],
  ['10-20', 'Dziś Dzień Leniwca. Zieeew…', 'leniwiec'],
  ['10-25', 'Dziś Dzień Makaronu.', 'makaron'],
  ['10-28', 'Dziś Dzień Animacji. Zaczynamy seans!', 'klaps'],
  ['10-31', 'Dziś Halloween. Buu!', 'dynia'],
  ['11-05', 'Dziś Dzień Postaci z Bajek.', 'korona', { czapka: 'korona' }],
  ['11-11', 'Dziś Święto Niepodległości.', 'kotylion'],
  ['11-13', 'Dziś Dzień Dobroci. Zrób coś miłego!', 'serce'],
  ['11-17', 'Dziś Dzień Czarnego Kota. Miau!', 'czarnykot'],
  ['11-20', 'Dziś Dzień Praw Dziecka.', 'balon'],
  ['11-21', 'Dziś Dzień Życzliwości. Miłego dnia!', 'usmiech'],
  ['11-25', 'Dziś Dzień Pluszowego Misia.', 'mis'],
  ['11-29', 'Dziś Andrzejki. Lejemy wosk!', 'klucz'],
  ['12-04', 'Dziś Barbórka, święto górników.', 'czako'],
  ['12-05', 'Dziś Dzień Wolontariusza.', 'dlon'],
  ['12-06', 'Dziś Mikołajki! Zajrzyj do buta.', 'prezent', { czapka: 'mikolaj' }],
  ['12-11', 'Dziś Dzień Gór.', 'gora'],
  ['12-14', 'Dziś Dzień Małpy. U-u-a-a!', 'malpa'],
  ['12-22', 'Zima! Od dziś dni są coraz dłuższe.', 'platek'],
  ['12-24', 'Dziś Wigilia. Wypatruj pierwszej gwiazdki!', 'gwiazda', { czapka: 'mikolaj' }],
  ['12-25', 'Wesołych Świąt!', 'choinka', { czapka: 'mikolaj' }],
  ['12-26', 'Wesołych Świąt!', 'bombka', { czapka: 'mikolaj' }],
  ['12-31', 'Dziś sylwester. Do zobaczenia za rok!', 'fajerwerk', { czapka: 'urodziny', pada: 'konfetti' }],
];

/** Niedziela wielkanocna w kalendarzu gregoriańskim. */
export function wielkanoc(rok) {
  const a = rok % 19, b = Math.floor(rok / 100), c = rok % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return new Date(rok, Math.floor(n / 31) - 1, (n % 31) + 1);
}

const przesun = (data, dni) => new Date(data.getFullYear(), data.getMonth(), data.getDate() + dni);
/** Pierwszy taki dzień tygodnia (0 to niedziela) od podanej daty włącznie. */
const odDnia = (data, dzienTygodnia) => przesun(data, (dzienTygodnia - data.getDay() + 7) % 7);
const klucz = (d) => `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Okazje bez stałej daty. Mają pierwszeństwo przed stałymi. */
export function ruchome(rok) {
  const w = wielkanoc(rok);
  const wrzesien = new Date(rok, 8, 1);
  const szkola = [0, 5, 6].includes(wrzesien.getDay()) ? odDnia(wrzesien, 1) : wrzesien;
  return [
    [w, 'Wesołych Świąt Wielkanocnych!', 'pisanka', { pada: 'pisanka' }],
    [przesun(w, 1), 'Śmigus-dyngus! Uwaga, woda!', 'kropla', { pada: 'kropla' }],
    [przesun(w, -7), 'Dziś Niedziela Palmowa.', 'palma'],
    [przesun(w, -52), 'Dziś tłusty czwartek. Czas na pączka!', 'paczek', { pada: 'paczek' }],
    [odDnia(new Date(rok, 0, 25), 0), 'W styczniu gra Wielka Orkiestra!', 'serce', { pada: 'serce' }],
    [odDnia(new Date(rok, 2, 25), 0), 'Zmiana czasu. Dziś śpimy krócej!', 'zegar'],
    [odDnia(new Date(rok, 9, 25), 0), 'Zmiana czasu. Dziś śpimy dłużej!', 'zegar'],
    [odDnia(new Date(rok, 5, 21), 5), 'Hurra, wakacje!', 'slonce', { pada: 'konfetti' }],
    [szkola, 'Witaj, szkoło!', 'plecak'],
    [new Date(rok, 0, 256), 'Dziś Dzień Programisty. 256. dzień roku!', 'robot'],
  ].map(([data, ...reszta]) => [klucz(data), ...reszta]);
}

export function okazjaNa(data) {
  const wpis = [...ruchome(data.getFullYear()), ...STALE].find(([kiedy]) => kiedy === klucz(data));
  if (!wpis) return null;
  const [, tekst, rysunek, dodatki] = wpis;
  return { tekst, rysunek, ...dodatki };
}

export const poraRoku = (data) => ['zima', 'wiosna', 'lato', 'jesien'][Math.floor(((data.getMonth() + 1) % 12) / 3)];

/** Najbliższy inny dzień z okazją: `kierunek` 1 to później, -1 wcześniej. */
export function sasiedniaOkazja(data, kierunek) {
  let dzien = przesun(data, kierunek);
  while (!okazjaNa(dzien)) dzien = przesun(dzien, kierunek);
  return dzien;
}
