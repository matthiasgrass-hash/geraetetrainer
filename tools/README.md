# Körpermodell

`body3d.bin` entsteht aus dem Grundmodell von [MakeHuman](https://github.com/makehumancommunity/makehuman) (Assets unter CC0 1.0).

1. `base.obj`, `default.mhskel` (beide aus `makehuman/data`), `default_weights.mhw` und die in `base.py` genannten `.target`-Dateien in diesen Ordner laden.
2. `pip install numpy trimesh embreex pillow scipy`
3. `python make.py` schreibt `body3d.bin` und Kontrollbilder.

Die Muskelbereiche stehen als Umrisse in `fields()`, die Kleidung in `cloth()`.
Die App braucht diesen Ordner nicht.
