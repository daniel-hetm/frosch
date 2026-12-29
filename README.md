# Frosch

Eine kleine Seite über Frösche, gebaut mit Angular 22 und Angular Material.

| Seite       | Was es dort gibt                                               |
| ----------- | -------------------------------------------------------------- |
| `/home`     | Der „Special Frog“ und ein paar unbestreitbare Fakten          |
| `/pictures` | Alle Frösche; Karten werden beim Drüberfahren größer           |
| `/favorite` | Lieblingsfrosch wählen (wird nur lokal im Browser gespeichert) |
| `/sandfall` | Rieselnder Sand, in dem ein Pixelfrosch sitzt                  |

## Befehle

```bash
npm install
npm start       # http://localhost:4200
npm run build   # Ergebnis in dist/
npm test        # braucht Chrome oder Chromium (ggf. CHROME_BIN setzen)
```

Angular 22 braucht Node ab 22.22.3 (oder ab 24.15). Damit es auch mit einem älteren
System-Node läuft, liegt ein passendes Node als Paket `node` im Projekt. Die npm-Befehle oben
benutzen es automatisch. Ist das System-Node aktuell, kann es weg: `npm uninstall node`.

## Aufbau

- `src/app/pages`: eine Komponente pro Route
- `src/app/components`: wiederverwendbare Teile (Froschkarte, Fakten, …)
- `src/app/services`: Froschdaten und der gespeicherte Lieblingsfrosch
- `src/app/directives`: die Lupe für die Froschkarten

Einen neuen Frosch hinzufügen: Bild nach `public/assets/images` legen und in
`src/app/services/frog-provider.ts` eintragen. Der Name muss eindeutig sein.
