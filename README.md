# Typewriter Quotes – Ausgangslage Modul 347

Eine kleine Next.js-App: Auf schwarzem Hintergrund erscheint in der Mitte ein
Zitat – Buchstabe für Buchstabe wie bei einer Schreibmaschine. Nach kurzer Zeit
wird es wieder gelöscht und das nächste Zitat erscheint (Round Robin über fünf
Zitate).

Diese App ist die Ausgangslage für die Übung zu Multi-Stage Builds.

## Lokal starten

Voraussetzung: Node.js 20 oder neuer.

```bash
npm install
npm run dev
```

Danach im Browser öffnen: http://localhost:3000

Sie sollten sofort sehen, ob alles läuft: Das erste Zitat wird Zeichen für
Zeichen geschrieben.

## Tests ausführen

```bash
npm test
```

Der Test prüft eine einfache Hilfsfunktion (`lib/sum.js`). Sie brauchen für die
Übung keine eigenen Tests zu schreiben – der Test ist bereits vorhanden und wird
in Aufgabe 3 in einer eigenen Docker-Stage ausgeführt.

## Produktiv bauen (für die Docker-Aufgaben relevant)

```bash
npm run build
npm start
```

In `next.config.js` ist `output: 'standalone'` gesetzt. Dadurch entsteht beim
Build unter `.next/standalone` ein eigenständiger Server (`server.js`), den Sie
im Multi-Stage Build in ein schlankes Laufzeit-Image kopieren.

## Projektstruktur

```
app/
  layout.js      Grundgerüst der Seite
  page.js        Schreibmaschinen-Logik (Client-Komponente)
  globals.css    Schwarzer Hintergrund, zentriertes hellgraues Zitat
lib/
  quotes.js      Die fünf Zitate
  sum.js         Hilfsfunktion für die Test-Stage
  sum.test.js    Der vorhandene Test
next.config.js   output: 'standalone'
.dockerignore    Schliesst node_modules, .next usw. vom Build-Kontext aus
```

## Eigene Zitate

Die Zitate stehen in `lib/quotes.js`. Sie können dort beliebig Einträge
ergänzen oder ändern – das Round-Robin passt sich automatisch an.
