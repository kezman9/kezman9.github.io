# Polana: wskazówki dla agentów

Strona startowa z kafelkami gier: https://kezman9.github.io/
Zwykły HTML, CSS i JavaScript, bez budowania i bez zależności. Publikowany jest katalog `strona/`.

## Jak dodać grę

Zmieniasz dokładnie dwa pliki. HTML, CSS, `app.js` i `sw.js` zostają bez zmian.

Pracujesz w repozytorium gry? Sklonuj Polanę obok (`https://github.com/kezman9/kezman9.github.io`).
Jeśli nie masz do niej prawa zapisu, dołącz repozytorium do sesji albo poproś o to użytkownika.

1. **Wpis** na końcu `strona/games.json`:

   ```json
   {
     "id": "moja-gra",
     "nazwa": "Moja gra",
     "opis": "Jedno krótkie zdanie, co się w niej robi.",
     "wiek": 6,
     "adres": "https://kezman9.github.io/moja-gra/",
     "dodano": "2027-01-15"
   }
   ```

   | Pole | Zasada |
   |---|---|
   | `id` | małe litery bez ogonków, cyfry, myślnik; najlepiej nazwa repozytorium |
   | `nazwa` | do 24 znaków |
   | `opis` | jedno zdanie, do 60 znaków |
   | `wiek` | najniższy wiek, liczba od 5; nie wiesz, zapytaj użytkownika |
   | `adres` | pełny adres opublikowanej gry, z ukośnikiem na końcu |
   | `dodano` | dzisiejsza data; przez 30 dni kafelek ma znaczek „Nowe” |

2. **Obrazek** `strona/obrazki/<id>.svg`. Zacznij od kopii `docs/szablon-obrazka.svg`:
   - `viewBox="0 0 320 200"`, kolorowe tło na całej powierzchni,
   - kontur `#3b2a20` o grubości 4, zaokrąglone końce, płaskie kolory,
   - jeden duży przedmiot z gry, czytelny przy szerokości 170 px; możesz dodać zwierzaka ze `strona/zwierzaki/`,
   - lewy górny róg bez ważnych szczegółów, bo tam pojawia się znaczek,
   - litery i cyfry jako `path`, bez `<text>`.

3. **Sprawdzenie**: `npm test` (nic nie trzeba instalować), potem `npm run dev` i obejrzenie kafelka na http://localhost:8000 przy 390 px i 1280 px.

4. **Publikacja**: najpierw upewnij się, że adres gry działa, potem commit i push na `main`. Testy muszą przejść, wtedy strona publikuje się sama.

## Powrót z gry do Polany

Każda gra ma na ekranie startowym (nie w trakcie gry) przycisk z domkiem: zwykły link `<a href="https://kezman9.github.io/" aria-label="Wróć do Polany">`, co najmniej 48 × 48 px, w stylu pozostałych przycisków gry.

## Zasady

- Interfejs i dokumentacja po polsku.
- Cele dotykowe co najmniej 48 px.
- Wszystkie gry dzielą jedną domenę, a więc `localStorage` i pamięć podręczną. Klucze Polany zaczynają się od `polana:`, a pamięci od `polana-`. Nie usuwaj cudzych.
- `strona/sw.js` obejmuje zasięgiem całą domenę, więc obsługuje tylko ścieżki Polany. Każdy nowy plik strony (poza `obrazki/`) dopisz do `STALE`, inaczej nie zadziała bez internetu.
- Publikacja wpisuje wersję do `sw.js`. Nowa wersja włącza się dopiero po pobraniu całego zestawu plików i wtedy strona sama się odświeża. Nie wracaj do strategii „najpierw sieć” plik po pliku: mieszała wersje i znikała przez to lista gier.
- `app.js` rysuje listę gier i nie może zależeć od niczego innego. Dodatki ładuje `dodatki.js`.
- Pora roku zależy od miesiąca (`data-pora` na `<html>`). Każdą obejrzysz przez `/?pora=zima`, `wiosna`, `lato`, `jesien`; kolory są w `styl.css`.
- Okazje (litera „o” zmienia się w rysunek, jak Google Doodle) są w `strona/okazje.js`, a rysunki 40 × 40 w `strona/rysunki.js`. Nowa okazja to jeden wiersz w `STALE`, w kolejności dat. Datę najpierw potwierdź w źródle. Podgląd: `/?dzien=02-17` albo ukryty panel „Podróż w czasie”, który otwierają słoje na końcu kłody (`strona/podroz.js`).
- Wygląd danego dnia ustawia `pokazDzien()` w `strona/scena.js`. Musi dać się wołać wielokrotnie i niczego nie zostawiać po poprzednim dniu.
- Repozytorium jest publiczne: nie wpisuj do okazji imion ani urodzin dzieci.
- Zimą zwierzaki noszą czapki z `ZIMOWE` w `rysunki.js`, chyba że okazja ma własną `czapka`. Żaba celowo jest bez zimowej.
- Tryb dnia i nocy to `data-tryb` na `<html>` (`dzien`, `noc`). W `styl.css` używaj `[data-tryb='noc']`, nie `prefers-color-scheme`, bo dotknięcie słońca lub księżyca zmienia tryb.
- Księżyc w trybie nocnym pokazuje prawdziwą fazę z `strona/ksiezyc.js` (widok z Polski).
- Głosy zwierzaków są w `strona/dzwieki.js`, tylko z Web Audio API, bez plików audio.
- Strona jest dla rodziny i znajomych: zostaw `noindex` w `index.html`.
- Nigdy nie commituj `.env` ani tokenów.
