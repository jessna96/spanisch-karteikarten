# Spanisch Karteikarten

Offline-fähige Lern-App (PWA) für Vokabeln aus spanischen Kurzgeschichten.

- `index.html` – die App (Lernstand wird im Browser des Geräts gespeichert)
- `cards.json` – alle Karten; neue Wörter werden hier ergänzt
- `sw.js` – Service Worker für den Offline-Modus

Kartenformat in `cards.json`:

```json
{"id": "c-esquina", "es": "la esquina", "de": "die (Straßen-)Ecke", "typ": "Substantiv, f.",
 "satz_es": "…", "satz_de": "…", "added": "2026-12-17T21:51:02Z"}
```
