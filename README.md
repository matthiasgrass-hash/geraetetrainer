# Gerätetrainer

Web-App fürs Fitnessstudio: Muskel antippen, passendes Gerät finden und die richtige Ausführung als Animation sehen.

- 14 Muskelbereiche auf einer Körperkarte (vorn und hinten)
- Zwei Designs: dunkel mit Mann, hell mit Frau als Figur
- 28 Übungen an Maschinen und Kabelzug mit Einstellung, Schritten, Atmung und häufigen Fehlern
- Eigener Plan, Satz-Tagebuch und Pausentimer
- Läuft offline, sobald die App einmal geöffnet war
- Einträge bleiben auf dem Gerät. Sichern und Übertragen unter Training → Datensicherung

## Auf den Homescreen

iPhone/iPad: Seite in Safari öffnen, Teilen → Zum Home-Bildschirm. Android: in Chrome Menü → App installieren.

## Aufbau

- `style.css` Aussehen (dunkel: Glas-Optik auf Nachtblau, hell: Flieder und Magenta)
- `data.js` Muskeln und Übungstexte
- `scene.js` Zeichnung und Bewegung der Geräte
- `app.js` Bedienung und Speicher
- `sw.js` Offline-Betrieb (bei jeder Änderung `CACHE` und `VERSION` in `app.js` hochzählen, erst dann bekommen installierte Apps das Update)

Kein Build-Schritt nötig. Veröffentlicht über GitHub Pages aus dem Branch `main`. Schriften: Poppins und Plus Jakarta Sans (SIL Open Font License).
