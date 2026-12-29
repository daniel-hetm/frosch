# Frosch

Eine kleine Seite über Frösche, gebaut mit Angular 22 und Angular Material.

| Seite           | Was es dort gibt                                                             |
| --------------- | ---------------------------------------------------------------------------- |
| `/home`         | Der „Special Frog“ und ein paar unbestreitbare Fakten                        |
| `/pictures`     | Alle Frösche; Karten werden beim Drüberfahren größer                         |
| `/favorite`     | Lieblingsfrosch wählen (wird nur lokal im Browser gespeichert)               |
| `/sandfall`     | Rieselnder Sand, in dem ein Pixelfrosch sitzt                                |
| `/pirates`      | Das Piratenspiel aus `../pirate-prototype`                                   |
| `/stream-table` | Die Wassersimulation aus `../stream-table`, braucht einen Browser mit WebGPU |
| `/weather`      | Wetter in Karlsruhe von Open-Meteo                                           |
| `/departures`   | Abfahrtstafeln von drei Haltestellen in Karlsruhe, mit Live-Daten des KVV    |
| `/water-hammer` | Druckstoß in der Druckrohrleitung eines Speicherkraftwerks                   |
| `/surge-tank`   | Schwingung im Wasserschloss                                                  |
| `/channel-flow` | Normalabfluss in Gerinnen und Rohren nach Gauckler-Manning-Strickler (GMS)   |
| `/weir`         | Wehrüberfall nach Poleni                                                     |
| `/frame`        | Stabstatik zum Zeichnen: Schnittgrößen, Auflagerkräfte und Biegung           |

## Befehle

```bash
npm install
npm start       # http://localhost:4200
npm run build   # Ergebnis in dist/
npm run games   # Piratenspiel und Stream table neu bauen und übernehmen
npm test        # braucht Chrome oder Chromium (ggf. CHROME_BIN setzen)
```

Angular 22 braucht Node ab 22.22.3 (oder ab 24.15). Damit es auch mit einem älteren
System-Node läuft, liegt ein passendes Node als Paket `node` im Projekt. Die npm-Befehle oben
benutzen es automatisch. Ist das System-Node aktuell, kann es weg: `npm uninstall node`.

## Spiele aktualisieren

`npm run build` kopiert alles aus `public` in die fertige Website, also auch die Spiele. Nach einer
Änderung am Spiel:

1. `npm run games` (oder nur eins: `npm run games:pirates`, `npm run games:stream-table`)
2. mit `npm start` ansehen, dann `public/games` committen und pushen

Vor dem Bauen das Spiel in seinem Projekt committen: Es bekommt seine Version aus git, und ohne Commit steht
`-dirty` darin.

Spiele, die ihre Version in `<meta name="version">` nennen, bekommen neben „Fullscreen“ einen Knopf „Download“.
Das Zip dafür packt `tools/pack-games.mjs` automatisch vor `npm start` und `npm run build`: das ganze Spiel in einer
Seite, die sich per Doppelklick öffnet. Es liegt nicht in git.

GitHub Actions (`.github/workflows/build.yml`) testet und baut die Website bei jedem Push. Von
`main` wird sie danach auf https://daniel-hetm.github.io/frosch/ veröffentlicht.

Bei einem Umzug zu einem anderen Anbieter: `--base-href` im Workflow an die neue Adresse anpassen.
Der Server muss für unbekannte Pfade `index.html` ausliefern, sonst geht das Neuladen auf
Unterseiten nicht. Bei GitHub Pages erledigt das die Kopie `404.html`.

## Daten von anderen Servern

Wetter und Abfahrten holt der Browser direkt bei [Open-Meteo](https://open-meteo.com/) und beim Fahrplanserver des
KVV, ohne Konto oder Schlüssel. Das passiert nur beim Öffnen der Seite und mit „Refresh“, höchstens alle fünf
Sekunden (`src/app/utils/live-data.ts`). Open-Meteo ist nur für nicht kommerzielle Seiten kostenlos. Die Schnittstelle
des KVV ist nicht offiziell dokumentiert und kann sich ändern.

Alles andere liegt auf der eigenen Seite, auch die Schrift Roboto (Paket `@fontsource-variable/roboto`).

## Aufbau

- `src/app/pages`: eine Komponente pro Route
- `src/app/components`: wiederverwendbare Teile (Froschkarte, Fakten, …)
- `src/app/services`: Froschdaten und der gespeicherte Lieblingsfrosch
- `src/app/utils`: Zahlen formatieren und Live-Daten abrufen
- `src/app/directives`: die Lupe für die Froschkarten

- `public/games`: die fertig gebauten Spiele. Hier nichts von Hand ändern, sondern im
  jeweiligen Projekt im Nachbarordner und dann `npm run games` ausführen.

Einen neuen Frosch hinzufügen: Bild nach `public/assets/images` legen und in
`src/app/services/frog-provider.ts` eintragen. Der Name muss eindeutig sein,
und die Lizenz des Fotos muss die Nutzung erlauben. Alle bisherigen Fotos sind CC0 oder gemeinfrei und
stammen von Wikimedia Commons, die Quellen stehen auf der Seite unter „Photo credits“.
