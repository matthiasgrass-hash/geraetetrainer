// Ernährungstipps. Richtwerte: Deutsche Gesellschaft für Ernährung (Positionspapiere Protein 2020 und Flüssigkeit 2019 im Sport,
// "Gut essen und trinken" 2024) und Morton u. a. 2018 (über 1,6 g Eiweiß je kg kein weiterer Muskelzuwachs).
// Eiweißangaben sind gerundete Durchschnittswerte.
const FOOD={
ziele:{
 fit:{n:'Fit bleiben',g:[.8,1.2],why:'Bis etwa 5 Stunden Sport pro Woche reichen 0,8 g Eiweiß pro kg Körpergewicht. Ab 65 Jahren sollte es mindestens 1 g sein.',t:['Iss bunt und überwiegend pflanzlich: Gemüse, Obst, Vollkorn, Hülsenfrüchte.','Plane feste Mahlzeiten. Wer regelmäßig isst, greift seltener zu Süßem.','Leg an Trainingstagen eine Portion Kohlenhydrate drauf, wenn dir sonst die Kraft fehlt.','Gönn dir auch mal etwas. Entscheidend ist, was du meistens isst.']},
 muskel:{n:'Muskeln aufbauen',g:[1.2,1.6],why:'Mehr als 1,6 g pro kg bringen im Schnitt keine zusätzlichen Muskeln. Der Trainingsreiz zählt mehr als der Shake.',t:['Verteil dein Eiweiß auf 3 bis 4 Mahlzeiten am Tag.','Iss etwas mehr, als du verbrauchst: 200 bis 300 kcal am Tag genügen.','Spar nicht an Kohlenhydraten. Sie liefern die Energie für schwere Sätze.','Schlaf 7 bis 9 Stunden. Muskeln wachsen in der Erholung.']},
 ab:{n:'Abnehmen',g:[1.2,1.6],why:'Genug Eiweiß macht satt und hilft, beim Abnehmen Muskeln zu behalten. Bei starkem Übergewicht rechne mit deinem Zielgewicht.',t:['Iss nur etwas weniger, als du verbrauchst: 300 bis 500 kcal am Tag. Ein halbes Kilo pro Woche ist ein gutes Tempo.','Mach den halben Teller mit Gemüse voll. Das sättigt mit wenig Kalorien.','Trink Wasser statt Limo und Saft. Das spart oft am meisten.','Trainiere weiter mit Gewichten, damit vor allem Fett verschwindet und nicht Muskeln.']}},
tipps:[
 ['Trinken über den Tag','Stell dir morgens eine Flasche Wasser hin. Rund 1,5 Liter am Tag sind ein guter Richtwert, an Trainingstagen und bei Hitze mehr.'],
 ['Fünf am Tag','Fünf Portionen Obst und Gemüse. Eine Portion ist etwa eine Hand voll.'],
 ['Linsen und Bohnen','Hülsenfrüchte liefern Eiweiß, Ballaststoffe und Eisen zugleich. Bau sie jede Woche ein, auch aus der Dose.'],
 ['Vollkorn statt hell','Tausch Brot, Nudeln und Reis gegen die Vollkornvariante. Das hält länger satt.'],
 ['Eine kleine Hand Nüsse','25 g Nüsse am Tag liefern gute Fette. Am besten ungesalzen.'],
 ['Fisch einplanen','Ein- bis zweimal Fisch pro Woche, davon einmal fetter Fisch wie Lachs oder Hering. Pflanzliche Alternative: Raps-, Lein- und Walnussöl.'],
 ['Weniger Wurst','Höchstens 300 g Fleisch und Wurst pro Woche empfiehlt die DGE. Wurst enthält oft viel Salz und verstecktes Fett.'],
 ['Vorkochen spart Ausreden','Koch die doppelte Menge. Dann wartet nach dem Training schon eine richtige Mahlzeit auf dich.'],
 ['Frühstück mit Eiweiß','Skyr, Quark oder Sojajoghurt mit Haferflocken und Obst hält bis mittags satt.'],
 ['Eisen besser aufnehmen','Iss zu Linsen, Hafer und Spinat etwas mit Vitamin C, zum Beispiel Paprika oder ein Glas Orangensaft.'],
 ['Langsam essen','Leg das Besteck zwischendurch ab. Dein Körper meldet erst nach etwa 20 Minuten, dass er satt ist.'],
 ['Getränke zählen mit','Limo, Saft und Alkohol enthalten viele Kalorien und machen kaum satt.'],
 ['Alkohol bremst','Alkohol verschlechtert Schlaf und Erholung. Lass ihn am besten weg, besonders nach dem Training.'],
 ['Nicht hungrig einkaufen','Mit einer Einkaufsliste und nach dem Essen landet weniger Süßes im Wagen.'],
 ['Tiefkühlgemüse ist gut','Es wird kurz nach der Ernte eingefroren und behält viele Vitamine. Ideal, wenn es schnell gehen muss.']],
zeit:[
 ['2 bis 3 Stunden vorher','Normale Mahlzeit mit Kohlenhydraten und etwas Eiweiß, nicht zu fett. Zum Beispiel Nudeln mit Gemüse und Hähnchen oder Linsen.'],
 ['30 bis 60 Minuten vorher','Bei Hunger ein kleiner Snack: Banane, Reiswaffeln oder eine Scheibe Toast mit Honig.'],
 ['Während des Trainings','Bis zu einer Stunde musst du nichts trinken, wenn du vorher genug getrunken hast. Dauert es länger, trink alle 15 bis 20 Minuten 100 bis 200 ml Wasser.'],
 ['Danach','Wasser und in den nächsten Stunden eine Mahlzeit mit 20 bis 40 g Eiweiß und Kohlenhydraten. Auf die Minute kommt es nicht an.']],
eiweiss:[['Magerquark','250 g',30],['Skyr','200 g',22],['Hähnchenbrust','150 g roh',35],['Lachs','125 g roh',25],['Tofu','150 g',20,1],['Linsen','200 g gekocht',18,1],['Kichererbsen','150 g aus der Dose',11,1],['Eier','2 Stück',14],['Haferflocken','60 g',8,1],['Nüsse','25 g',5,1]],
essen:[
 ['Frühstück: Skyr mit Hafer','60 g Haferflocken, 200 g Skyr, eine Hand Beeren. Am Abend vorher mischen.',30],
 ['Schnell: Quark mit Banane','250 g Magerquark, eine Banane, 25 g Nüsse.',35],
 ['Fürs Studio: Vollkornbrot','2 Scheiben Vollkornbrot, 150 g Hüttenkäse, Gurke und Tomate.',25],
 ['Mittag: Linsen-Bowl','200 g gekochte Linsen, Vollkornreis, Paprika, Spinat, 50 g Feta.',30],
 ['Abend: Lachs mit Brokkoli','125 g Lachs, 250 g Kartoffeln, 200 g Brokkoli, etwas Rapsöl.',35],
 ['Vegan: Tofu-Pfanne','150 g Tofu, 80 g Vollkornnudeln, buntes Gemüse, Sojasauce.',35]],
irrtum:[
 ['„Ohne Eiweißpulver keine Muskeln“','Stimmt nicht. Pulver ist bequem, aber mit normalen Lebensmitteln schaffst du deine Menge auch.'],
 ['„Kohlenhydrate am Abend machen dick“','Es zählt, wie viel du insgesamt isst, nicht die Uhrzeit.'],
 ['„Nach 30 Minuten ist es zu spät“','Wichtiger als der Zeitpunkt ist, dass du über den Tag genug Eiweiß isst.']]};
