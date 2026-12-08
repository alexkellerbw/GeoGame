# Weltquiz

Geographie-Quiz als installierbare Web-App: Länder auf der Weltkarte finden, Flaggen erkennen und Länder an ihrem Umriss erraten – jeweils mit Stoppuhr und eigener Bestenliste.

## Spielen

Die App läuft über GitHub Pages. Auf dem Handy die Seite öffnen und zum Startbildschirm hinzufügen:

- **iPhone (Safari):** Teilen-Symbol → „Zum Home-Bildschirm“
- **Android (Chrome):** Menü (⋮) → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“

Nach dem ersten Öffnen mit Internet lädt die App Karte, Flaggen und Schriften im Hintergrund und funktioniert danach auch offline.

## Spielmodi

- **Kartenspiel:** Ein Land wird genannt und muss auf der Weltkarte angeklickt werden. Mit Regionsauswahl und Hard Mode (gefundene Länder bleiben nicht markiert).
- **Flaggenspiel:** Eine Flagge wird gezeigt, der Ländername wird eingetippt (mit Vorschlägen). 10, 25, 50 oder alle Flaggen pro Runde.
- **Umrissspiel:** Ein Länderumriss wird gezeigt, aus vier ähnlichen Ländern wird das richtige gewählt. 10, 25, 50 oder alle Umrisse pro Runde.

Die Bestenliste wird nur auf dem jeweiligen Gerät gespeichert (im Browser-Speicher).

## Dateien

- `index.html` – die komplette App
- `manifest.webmanifest`, `icons/` – App-Name und Symbole für den Startbildschirm
- `sw.js` – Service Worker für Offline-Betrieb

## Datenquellen

- Kartendaten: [amCharts 5 Geodata](https://github.com/amcharts/amcharts5-geodata); Ersatzquellen auf Basis von [Natural Earth](https://www.naturalearthdata.com/)
- Flaggen: [country-flag-icons](https://gitlab.com/catamphetamine/country-flag-icons)
- Bibliotheken: [D3](https://d3js.org/), [TopoJSON](https://github.com/topojson/topojson)
