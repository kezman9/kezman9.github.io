# Polana

Strona startowa z grami i aplikacjami do wspólnej zabawy i nauki.

**Wejdź:** https://kezman9.github.io/

Działa na telefonie, tablecie i komputerze, także bez internetu. Same gry działają offline po pierwszym otwarciu.
Ostatnio wybrana gra jest zapamiętywana tylko na urządzeniu.

## Nowa gra na liście

Jeden wpis w `strona/games.json` i jeden obrazek w `strona/obrazki/`. Kroki opisuje [AGENTS.md](AGENTS.md).
Agentowi pracującemu nad nową grą wystarczy powiedzieć:

> Dodaj tę grę do Polany według AGENTS.md z repozytorium kezman9/kezman9.github.io

## Uruchomienie

```
npm run dev     podgląd na http://localhost:8000
npm test        sprawdzenie listy gier i obrazków
```

Push na `main` uruchamia testy i publikuje stronę. Za pierwszym razem trzeba wybrać **Settings → Pages → Source: GitHub Actions**.
