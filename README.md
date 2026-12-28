# shapeMe

Web-App fürs Fitnessstudio: Muskel antippen, passendes Gerät finden und die richtige Ausführung als Animation sehen.

- 14 Muskelbereiche auf einer drehbaren 3D-Figur
- Figur Mann oder Frau, dazu je Figur ein heller oder dunkler Modus (Menü)
- 28 Übungen an Maschinen und Kabelzug mit Einstellung, Schritten, Atmung und häufigen Fehlern
- Eigener Plan, Satz-Tagebuch und Pausentimer
- Läuft offline, sobald die App einmal geöffnet war
- Einträge bleiben auf dem Gerät. Sichern und Übertragen unter Menü → Datensicherung

## Auf den Homescreen

iPhone/iPad: Seite in Safari öffnen, Teilen → Zum Home-Bildschirm. Android: in Chrome Menü → App installieren.

## Aufbau

- `style.css` Aussehen (dunkel: Anthrazit mit blauem Leuchten, hell: gleicher Aufbau in Flieder und Magenta)
- `modus.css` Farben und Bilder für Mann hell und Frau dunkel. `data-fig=f` ist die Frau, `data-look=light` der helle Modus. Bilder: `-m` Mann dunkel, `-h` Mann hell, `-f` Frau hell, `-d` Frau dunkel
- `data.js` Muskeln und Übungstexte
- `food.js` Ernährungstipps, Mahlzeiten und Richtwerte (mit Quellen)
- `glas.css` Glas-Design für beide Figuren, Farben als Variablen oben (Schrift Outfit, SIL Open Font License)
- `klar.css` liegt über `glas.css`: ruhiges Milchglas mit einer feinen Kante, schlichte Leiste
- `skin.js` Hauttipps
- `recipes.js` Rezepte der Woche (wechseln montags), Fotos in `rezepte/` (mit KI erzeugt)
- `scene.js` Zeichnung und Bewegung der Geräte
- `home.js` Übungen mit dem eigenen Körpergewicht und fertige Workouts mit Timer
- `dehnen.js` Dehnübungen, fertige Dehnabläufe und ihre Haltungen in 3D
- `planer.js` baut aus den Antworten im Fragebogen ein Wochenprogramm (Aufwärmen, Muskeltraining, Kardio, Dehnen); Fragen und Regeln stehen oben in der Datei
- `kardio.js` Kardiogeräte, Programme mit Timer und ihre Bewegungen in 3D
- `animals.js`, `gustav3d.bin` Verwandlung: Gorilla, Panda und Aura (Gorilla-Körper aus `tools/gustav.py`)
- `figure3d.js`, `body3d.bin` drehbare 3D-Figur (Modell aus MakeHuman-Daten, CC0; siehe `tools/`)
- `app.js` Bedienung und Speicher
- `bg/` Hintergrundbilder (mit KI erzeugt), je Figur in einer Farbwelt
- `sw.js` Offline-Betrieb (bei jeder Änderung `CACHE` und `VERSION` in `app.js` hochzählen, erst dann bekommen installierte Apps das Update)

Kein Build-Schritt nötig. Veröffentlicht über GitHub Pages aus dem Branch `main`. Schrift: Inter (SIL Open Font License).

## Bewegung der Figur

`dance.js`: Ohne Berührung macht die 3D-Figur ab 6 Sekunden zufällig gemischte Dehnübungen (`FID`, keine wiederholt sich, bevor alle dran waren), tanzt ab 18 und dreht ab 24 Sekunden durch. Der Zufalls-Tänzer (`surprise`) spiegelt und mischt Tänze und erfindet eigene Schrittfolgen. Ab 30 Sekunden verwandelt sie sich mit goldener Aura: der Mann in Gorilla Gustav, die Frau in Panda Lisa (`animals.js`, eigene Figuren). Antippen holt die normale Figur zurück. Zeiten stehen oben in der Datei. Bei reduzierter Bewegung im Betriebssystem bleibt sie still.
