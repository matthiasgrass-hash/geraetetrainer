# Körpermodell

`body3d.bin` entsteht aus dem Grundmodell von [MakeHuman](https://github.com/makehumancommunity/makehuman) (Assets unter CC0 1.0).

1. `base.obj`, `default.mhskel` (beide aus `makehuman/data`), `default_weights.mhw` und die in `base.py` genannten `.target`-Dateien in diesen Ordner laden.
2. `pip install numpy trimesh embreex pillow scipy`
3. `python make.py` schreibt `body3d.bin` und Kontrollbilder.

Die Muskelbereiche stehen als Umrisse in `fields()`, die Kleidung in `cloth()`.
Die App braucht diesen Ordner nicht.

## Symbole für Mann und Frau
`node tools/symbole.js ORDNER` rendert beide Figuren aus `body3d.bin` in Pose, `python tools/symbole.py ORDNER` schneidet sie zu `icons/mann.webp` und `icons/frau.webp` zu. (Seit Version 46 ersetzt durch Linien-Symbole direkt in `index.html`.)

## Muskelrelief der Übungsfiguren
`python muskeln.py` (braucht zusätzlich `rtree`) baut die Dateien in `relief/`: Normalen je Figur, Furchen, Muskelnummern und die UV-Punkte.
Jeder Muskel steht dort als Faserbündel mit Ansatz, Mitte und Ende. `ex3d.js` setzt die Körper damit in die Haltungen der Übungen.

## Esstagebuch
`essen.js` enthält die Lebensmittel (eine Zeile je Eintrag, Aufbau steht oben in der Datei), `tagebuch.js` die Bedienung.
Fotos wertet Google Gemini aus, mit dem eigenen Schlüssel der Person. Niemals einen Schlüssel in dieses Repo legen: Es ist öffentlich.

## App-Symbol
`node tools/appsymbol.js ORDNER` rendert beide Muskelfiguren mit glatten Köpfen ohne Gesicht, `python tools/appsymbol.py ORDNER` setzt daraus alle Größen in `icons/` zusammen, auch die Fassung für runde Symbole.
