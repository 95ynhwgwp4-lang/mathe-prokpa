/* Mathe-Lernkartei 2CD – Vokabeln. Erzeugt von baue_app.py aus der Vokabel-Excel (Bewertung Version 6)
   und den Kartenarten Version 2. Nicht von Hand ändern. Die ID eines Begriffs nie ändern. */
window.KAPITEL = [{"k": "T", "name": "Teilbarkeit"}, {"k": "S", "name": "Symmetrie und Koordinatensystem"}];
window.VOKABELN = [
{
"id": "T01",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Grundbegriffe",
"begriff": "Teiler",
"frage": "Was ist ein Teiler?",
"muster": "Teiler sind jene Zahlen, die eine natürliche Zahl ohne Rest teilen.",
"hinweis": "Beispiel: Die Teiler von 12 sind 1, 2, 3, 4, 6, 12.",
"m": [
"Rest / restlos / geht auf / aufgeht / glatt / ohne Komma / genau / passt / hineinpass",
"teilt / teilen / teilbar / dividier / geteilt / durch / hineinpass / passt / rein geht / reingeht / hinein geht / hineingeht / reinpasst"
],
"m2": [],
"auch": [
"Zahlen, durch die man eine Zahl ohne Rest dividieren kann",
"Zahl, die genau in eine andere Zahl hineinpasst"
],
"zweifel": [
"Vielfach"
],
"verneinung_ok": [],
"eule_richtig": "Eine Zahl, durch die man eine andere Zahl ohne Rest dividieren kann.",
"eule_falsch": [
"Eine Zahl, die man erhält, wenn man eine Zahl mit 2, 3, 4 … multipliziert.",
"Das Ergebnis einer Division.",
"Eine Zahl, die nur durch 1 und sich selbst teilbar ist."
],
"loewe_text": "Teiler sind jene Zahlen, die eine [natürliche] Zahl ohne [Rest] teilen.",
"loewe_ablenker": [
"Komma",
"Vielfache"
],
"skizze": "",
"umkehr": {
"text": "Jene Zahlen, die eine natürliche Zahl ohne Rest teilen. Wie heißen sie?",
"antwort": "Teiler",
"auch": [],
"zweifel": [
"Teilermenge"
],
"falsch": [
"Vielfache",
"Primzahlen",
"Ziffernsumme"
],
"nochmal": []
},
"rf": [
{
"satz": "3 ist ein Teiler von 12.",
"stimmt": true,
"warum": "12 : 3 = 4, es bleibt kein Rest.",
"falsch": "Weil 3 · 12 = 36 ist."
},
{
"satz": "5 ist ein Teiler von 12.",
"stimmt": false,
"warum": "12 : 5 geht nicht ohne Rest (Rest 2).",
"falsch": "5 ist ungerade, und ungerade Zahlen sind nie Teiler."
},
{
"satz": "1 ist ein Teiler jeder natürlichen Zahl.",
"stimmt": true,
"warum": "Jede Zahl lässt sich ohne Rest durch 1 dividieren.",
"falsch": "Weil 1 eine Primzahl ist."
},
{
"satz": "24 ist ein Teiler von 12.",
"stimmt": false,
"warum": "24 ist ein Vielfaches von 12, kein Teiler.",
"falsch": "Ein Teiler muss immer kleiner als 10 sein."
}
],
"bg": {
"aufgabe": "Welche Zahlen sind Teiler von 18?",
"b": [
"1",
"6",
"9"
],
"g": [
{
"t": "4",
"warum": "18 : 4 geht nicht ohne Rest."
},
{
"t": "36",
"warum": "36 ist ein Vielfaches von 18, kein Teiler."
},
{
"t": "5",
"warum": "18 : 5 geht nicht ohne Rest."
}
]
}
},
{
"id": "T02",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Grundbegriffe",
"begriff": "Teilermenge",
"frage": "Was ist die Teilermenge einer Zahl?",
"muster": "Die Teilermenge enthält alle Teiler einer natürlichen Zahl, z. B. T₁₂ = {1, 2, 3, 4, 6, 12}.",
"hinweis": "",
"m": [
"alle / sämtliche / Menge / gesamten / jeden / jede",
"Teiler / teilen / teilbar / teilt / dividier"
],
"m2": [],
"auch": [
"die Menge aller Teiler einer Zahl",
"alle Zahlen, durch die eine Zahl teilbar ist"
],
"zweifel": [
"Vielfach"
],
"verneinung_ok": [],
"eule_richtig": "Alle Teiler einer Zahl, z. B. T₆ = {1, 2, 3, 6}.",
"eule_falsch": [
"Alle Vielfachen einer Zahl, z. B. {6, 12, 18, …}.",
"Nur der größte Teiler einer Zahl.",
"Alle Primzahlen, die kleiner als die Zahl sind."
],
"loewe_text": "Die Teilermenge enthält [alle] [Teiler] einer natürlichen Zahl.",
"loewe_ablenker": [
"Vielfachen",
"einige"
],
"skizze": "",
"umkehr": {
"text": "Alle Teiler einer natürlichen Zahl, zusammen angeschrieben, z. B. {1, 2, 3, 4, 6, 12}. Wie heißt das?",
"antwort": "Teilermenge",
"auch": [
"Menge der Teiler",
"Menge aller Teiler"
],
"zweifel": [
"Teiler"
],
"falsch": [
"Vielfachenmenge",
"Primfaktoren",
"Zahlenpaar"
],
"nochmal": []
},
"rf": [
{
"satz": "T₁₀ = {1, 2, 5, 10}",
"stimmt": true,
"warum": "Das sind alle Zahlen, durch die 10 ohne Rest teilbar ist.",
"falsch": "Das sind alle Zahlen, die kleiner als 10 sind."
},
{
"satz": "T₉ = {3, 9}",
"stimmt": false,
"warum": "Die 1 fehlt. Richtig ist T₉ = {1, 3, 9}.",
"falsch": "Die 9 darf nicht in ihrer eigenen Teilermenge stehen."
},
{
"satz": "Die Zahl selbst gehört immer zu ihrer Teilermenge.",
"stimmt": true,
"warum": "Jede Zahl ist durch sich selbst teilbar, z. B. 8 : 8 = 1.",
"falsch": "Weil jede Zahl eine Primzahl ist."
},
{
"satz": "T₆ = {6, 12, 18, …}",
"stimmt": false,
"warum": "Das ist die Vielfachenmenge V₆. Richtig ist T₆ = {1, 2, 3, 6}.",
"falsch": "Es fehlt nur die 1, sonst wäre es richtig."
}
],
"bg": {
"aufgabe": "Welche Teilermengen sind richtig?",
"b": [
"T₈ = {1, 2, 4, 8}",
"T₇ = {1, 7}",
"T₁₅ = {1, 3, 5, 15}"
],
"g": [
{
"t": "T₈ = {2, 4}",
"warum": "1 und 8 fehlen."
},
{
"t": "T₅ = {5, 10, 15, …}",
"warum": "Das ist die Vielfachenmenge V₅."
},
{
"t": "T₁₂ = {1, 2, 3, 4, 12}",
"warum": "6 fehlt."
}
]
}
},
{
"id": "T03",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Grundbegriffe",
"begriff": "Vielfachenmenge",
"frage": "Was ist die Vielfachenmenge einer Zahl?",
"muster": "Die Vielfachenmenge enthält jene Zahlen, die Vielfache einer natürlichen Zahl sind, z. B. V₄ = {4, 8, 12, …}.",
"hinweis": "",
"m": [
"Vielfache / mal / multiplizier / Einmaleins / Reihe / malgenommen / malnehmen"
],
"m2": [],
"auch": [
"alle Ergebnisse, wenn man die Zahl mit 1, 2, 3 multipliziert",
"die Einmaleinsreihe einer Zahl",
"die durch die Zahl teilbar",
"die durch diese Zahl teilbar"
],
"zweifel": [
"Teiler"
],
"verneinung_ok": [],
"eule_richtig": "Alle Vielfachen einer Zahl, z. B. V₃ = {3, 6, 9, 12, …}.",
"eule_falsch": [
"Alle Teiler einer Zahl, z. B. {1, 3}.",
"Alle Zahlen, die kleiner als die Zahl sind.",
"Alle Primzahlen, durch die die Zahl teilbar ist."
],
"loewe_text": "Die Vielfachenmenge enthält jene Zahlen, die [Vielfache] einer natürlichen Zahl sind, z. B. V₃ = {3, 6, 9, …}.",
"loewe_ablenker": [
"Teiler",
"Primzahlen"
],
"skizze": "",
"umkehr": {
"text": "Jene Zahlen, die Vielfache einer natürlichen Zahl sind, zusammen angeschrieben, z. B. {4, 8, 12, …}. Wie heißt das?",
"antwort": "Vielfachenmenge",
"auch": [
"Menge der Vielfachen",
"Menge aller Vielfachen"
],
"zweifel": [
"Vielfache"
],
"falsch": [
"Teilermenge",
"Primfaktoren",
"Ziffernsumme"
],
"nochmal": []
},
"rf": [
{
"satz": "V₅ = {5, 10, 15, 20, …}",
"stimmt": true,
"warum": "Das sind 1 · 5, 2 · 5, 3 · 5, 4 · 5 und so weiter.",
"falsch": "Das sind alle Zahlen, in denen eine 5 vorkommt."
},
{
"satz": "V₄ = {1, 2, 4}",
"stimmt": false,
"warum": "Das ist die Teilermenge T₄. Richtig ist V₄ = {4, 8, 12, …}.",
"falsch": "Es fehlt die 3."
},
{
"satz": "Die Vielfachenmenge einer Zahl hört nie auf.",
"stimmt": true,
"warum": "Man kann immer weiter multiplizieren. Darum stehen am Ende drei Punkte.",
"falsch": "Weil jede Zahl unendlich viele Teiler hat."
},
{
"satz": "21 gehört zur Vielfachenmenge V₆.",
"stimmt": false,
"warum": "21 : 6 geht nicht ohne Rest. In V₆ liegen 18 und 24.",
"falsch": "21 ist ungerade, und ungerade Zahlen sind nie Vielfache."
}
],
"bg": {
"aufgabe": "Welche Zahlen gehören zur Vielfachenmenge V₇?",
"b": [
"14",
"49",
"70"
],
"g": [
{
"t": "1",
"warum": "1 ist ein Teiler von 7, kein Vielfaches."
},
{
"t": "27",
"warum": "27 : 7 geht nicht ohne Rest."
},
{
"t": "17",
"warum": "17 : 7 geht nicht ohne Rest."
}
]
}
},
{
"id": "R02",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Teilbarkeitsregeln",
"begriff": "Teilbarkeitsregel 2",
"frage": "Wann ist eine Zahl durch 2 teilbar?",
"muster": "Wenn sie gerade ist, also 0, 2, 4, 6 oder 8 an der Einerstelle steht.",
"hinweis": "Beispiel: 2 | 16, aber 2 ∤ 999.",
"m": [
"gerade / 2 4 6 8 / Einerstelle durch 2 / letzte Ziffer durch 2 / letzte Zahl durch 2 / Einer durch 2 / hinten durch 2"
],
"m2": [],
"auch": [
"wenn die letzte Ziffer gerade ist",
"wenn sie auf 0, 2, 4, 6 oder 8 endet"
],
"zweifel": [
"ungerade",
"Quersumme"
],
"verneinung_ok": [],
"eule_richtig": "Wenn an der Einerstelle 0, 2, 4, 6 oder 8 steht.",
"eule_falsch": [
"Wenn die Quersumme durch 2 teilbar ist.",
"Wenn an der Einerstelle 1, 3, 5, 7 oder 9 steht.",
"Wenn die letzten zwei Ziffern 00 sind."
],
"loewe_text": "Eine Zahl ist durch 2 teilbar, wenn sie [gerade] ist, also 0, 2, 4, 6 oder 8 an der [Einerstelle] steht.",
"loewe_ablenker": [
"ungerade",
"Quersumme"
],
"skizze": "",
"umkehr": {
"text": "Zu welcher Teilbarkeitsregel gehört dieser Satz? Eine Zahl ist durch ▢ teilbar, wenn sie gerade ist, also 0, 2, 4, 6 oder 8 an der Einerstelle steht.",
"antwort": "2",
"auch": [
"zwei",
"Regel für 2",
"2er-Regel"
],
"zweifel": [],
"falsch": [
"4",
"5",
"10"
],
"nochmal": []
},
"rf": [
{
"satz": "348 ist durch 2 teilbar.",
"stimmt": true,
"warum": "An der Einerstelle steht 8, die Zahl ist gerade.",
"falsch": "Die Ziffernsumme 15 ist durch 2 teilbar."
},
{
"satz": "235 ist durch 2 teilbar.",
"stimmt": false,
"warum": "An der Einerstelle steht 5, die Zahl ist ungerade.",
"falsch": "235 ist durch 5 teilbar, darum kann sie nicht durch 2 teilbar sein."
},
{
"satz": "Für die Teilbarkeit durch 2 genügt ein Blick auf die Einerstelle.",
"stimmt": true,
"warum": "Ist die Einerstelle 0, 2, 4, 6 oder 8, ist die Zahl durch 2 teilbar.",
"falsch": "Weil die Zehnerstelle bei jeder Zahl gerade ist."
},
{
"satz": "Eine Zahl ist durch 2 teilbar, wenn ihre Ziffernsumme gerade ist.",
"stimmt": false,
"warum": "Gegenbeispiel: 11 hat die Ziffernsumme 2, ist aber ungerade.",
"falsch": "Die Ziffernsumme braucht man nur bei der Regel für 9."
}
],
"bg": {
"aufgabe": "Welche Zahlen sind durch 2 teilbar?",
"b": [
"74",
"1 000",
"3 516"
],
"g": [
{
"t": "47",
"warum": "An der Einerstelle steht 7."
},
{
"t": "2 223",
"warum": "An der Einerstelle steht 3."
},
{
"t": "805",
"warum": "An der Einerstelle steht 5."
}
]
}
},
{
"id": "R05",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Teilbarkeitsregeln",
"begriff": "Teilbarkeitsregel 5",
"frage": "Wann ist eine Zahl durch 5 teilbar?",
"muster": "Wenn die Einerstelle 0 oder 5 ist.",
"hinweis": "Beispiel: 5 | 10, aber 5 ∤ 3584.",
"m": [
"0 / null",
"5 / fünf",
"Einerstelle / letzte / endet / Ende / hinten / Einer / Schluss / aufhört"
],
"m2": [],
"auch": [
"wenn sie auf 0 oder 5 endet",
"wenn die letzte Ziffer 0 oder 5 ist"
],
"zweifel": [
"Quersumme"
],
"verneinung_ok": [],
"eule_richtig": "Wenn an der Einerstelle 0 oder 5 steht.",
"eule_falsch": [
"Wenn die Quersumme durch 5 teilbar ist.",
"Wenn an der Einerstelle nur 5 stehen darf.",
"Wenn die Zahl ungerade ist."
],
"loewe_text": "Eine Zahl ist durch 5 teilbar, wenn die [Einerstelle] 0 oder [5] ist.",
"loewe_ablenker": [
"Zehnerstelle",
"Quersumme",
"2"
],
"skizze": "",
"umkehr": {
"text": "Zu welcher Teilbarkeitsregel gehört dieser Satz? Eine Zahl ist durch ▢ teilbar, wenn die Einerstelle 0 oder 5 ist.",
"antwort": "5",
"auch": [
"fünf",
"Regel für 5",
"5er-Regel"
],
"zweifel": [],
"falsch": [
"10",
"25",
"2"
],
"nochmal": []
},
"rf": [
{
"satz": "1 205 ist durch 5 teilbar.",
"stimmt": true,
"warum": "An der Einerstelle steht 5.",
"falsch": "Die Ziffernsumme 8 ist durch 5 teilbar."
},
{
"satz": "552 ist durch 5 teilbar.",
"stimmt": false,
"warum": "An der Einerstelle steht 2. Nur 0 oder 5 sind erlaubt.",
"falsch": "552 ist gerade, und gerade Zahlen sind nie durch 5 teilbar."
},
{
"satz": "Jede Zahl, die auf 0 endet, ist durch 5 teilbar.",
"stimmt": true,
"warum": "Die Regel lautet: Einerstelle 0 oder 5.",
"falsch": "Weil 0 durch nichts teilbar ist."
},
{
"satz": "Jede Zahl, in der eine 5 vorkommt, ist durch 5 teilbar.",
"stimmt": false,
"warum": "Nur die Einerstelle zählt: 51 ist nicht durch 5 teilbar.",
"falsch": "Das stimmt nur bei dreistelligen Zahlen."
}
],
"bg": {
"aufgabe": "Welche Zahlen sind durch 5 teilbar?",
"b": [
"85",
"1 230",
"905"
],
"g": [
{
"t": "58",
"warum": "Die 5 steht vorne, an der Einerstelle steht 8."
},
{
"t": "552",
"warum": "An der Einerstelle steht 2."
},
{
"t": "1 501",
"warum": "An der Einerstelle steht 1."
}
]
}
},
{
"id": "R10",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Teilbarkeitsregeln",
"begriff": "Teilbarkeitsregel 10",
"frage": "Wann ist eine Zahl durch 10 teilbar?",
"muster": "Wenn die Einerstelle 0 ist.",
"hinweis": "Beispiel: 10 | 20, aber 10 ∤ 111.",
"m": [
"0 / null",
"Einerstelle / letzte / endet / Ende / hinten / Einer / Schluss / aufhört"
],
"m2": [],
"auch": [
"wenn sie auf 0 endet",
"wenn die letzte Ziffer eine 0 ist"
],
"zweifel": [
"Quersumme",
"0 oder 5"
],
"verneinung_ok": [],
"eule_richtig": "Wenn an der Einerstelle 0 steht.",
"eule_falsch": [
"Wenn an der Einerstelle 0 oder 5 steht.",
"Wenn die Quersumme 10 ergibt.",
"Wenn die Zahl gerade ist."
],
"loewe_text": "Eine Zahl ist durch 10 teilbar, wenn die [Einerstelle] [0] ist.",
"loewe_ablenker": [
"Zehnerstelle",
"5"
],
"skizze": "",
"umkehr": {
"text": "Zu welcher Teilbarkeitsregel gehört dieser Satz? Eine Zahl ist durch ▢ teilbar, wenn die Einerstelle 0 ist.",
"antwort": "10",
"auch": [
"zehn",
"Regel für 10",
"10er-Regel"
],
"zweifel": [],
"falsch": [
"5",
"2",
"25"
],
"nochmal": []
},
"rf": [
{
"satz": "4 560 ist durch 10 teilbar.",
"stimmt": true,
"warum": "An der Einerstelle steht 0.",
"falsch": "Die Ziffernsumme 15 ist durch 10 teilbar."
},
{
"satz": "1 005 ist durch 10 teilbar.",
"stimmt": false,
"warum": "An der Einerstelle steht 5. 1 005 ist durch 5 teilbar, aber nicht durch 10.",
"falsch": "1 005 hat nur zwei Nullen, man braucht drei."
},
{
"satz": "Jede Zahl, die durch 10 teilbar ist, ist auch durch 5 teilbar.",
"stimmt": true,
"warum": "Sie endet auf 0, und 0 erfüllt auch die Regel für 5.",
"falsch": "Weil 10 und 5 beide ungerade sind."
},
{
"satz": "Jede Zahl, die durch 5 teilbar ist, ist auch durch 10 teilbar.",
"stimmt": false,
"warum": "Gegenbeispiel: 15 ist durch 5 teilbar, aber nicht durch 10.",
"falsch": "Keine Zahl ist zugleich durch 5 und durch 10 teilbar."
}
],
"bg": {
"aufgabe": "Welche Zahlen sind durch 10 teilbar?",
"b": [
"70",
"1 200",
"4 010"
],
"g": [
{
"t": "105",
"warum": "An der Einerstelle steht 5, nicht 0."
},
{
"t": "1 001",
"warum": "An der Einerstelle steht 1."
},
{
"t": "98",
"warum": "An der Einerstelle steht 8."
}
]
}
},
{
"id": "R04",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Teilbarkeitsregeln",
"begriff": "Teilbarkeitsregel 4",
"frage": "Wann ist eine Zahl durch 4 teilbar?",
"muster": "Wenn die aus Einer- und Zehnerziffer gebildete Zahl durch 4 teilbar ist.",
"hinweis": "Beispiel: 4 | 732, weil 4 | 700 und 4 | 32.",
"m": [
"Zehner / letzten zwei / letzten beiden / letzten 2 / zwei Ziffern / 2 Ziffern / zweistellig / hinteren zwei / hinteren beiden",
"4 / vier"
],
"m2": [],
"auch": [
"wenn die letzten zwei Ziffern eine durch 4 teilbare Zahl bilden",
"wenn die letzten beiden Ziffern durch 4 teilbar sind"
],
"zweifel": [
"Quersumme"
],
"verneinung_ok": [],
"eule_richtig": "Wenn die Zahl aus Zehner- und Einerziffer durch 4 teilbar ist.",
"eule_falsch": [
"Wenn an der Einerstelle 4 steht.",
"Wenn die Quersumme durch 4 teilbar ist.",
"Wenn die Zahl gerade ist."
],
"loewe_text": "Eine Zahl ist durch 4 teilbar, wenn die aus [Einer]- und [Zehnerziffer] gebildete Zahl durch 4 teilbar ist.",
"loewe_ablenker": [
"Hunderterziffer",
"Quersumme"
],
"skizze": "",
"umkehr": {
"text": "Zu welcher Teilbarkeitsregel gehört dieser Satz? Eine Zahl ist durch ▢ teilbar, wenn die aus Einer- und Zehnerziffer gebildete Zahl durch ▢ teilbar ist. Beispiel: 732 erfüllt die Regel, 750 nicht.",
"antwort": "4",
"auch": [
"vier",
"Regel für 4",
"4er-Regel"
],
"zweifel": [],
"falsch": [
"25",
"2",
"3"
],
"nochmal": []
},
"rf": [
{
"satz": "1 316 ist durch 4 teilbar.",
"stimmt": true,
"warum": "Die Zahl aus Zehner- und Einerziffer ist 16, und 16 ist durch 4 teilbar.",
"falsch": "An der Einerstelle steht 6, und 6 ist durch 4 teilbar."
},
{
"satz": "Jede gerade Zahl ist durch 4 teilbar.",
"stimmt": false,
"warum": "Gegenbeispiel: 14 ist gerade, aber nicht durch 4 teilbar.",
"falsch": "Gerade Zahlen sind nie durch 4 teilbar."
},
{
"satz": "Bei der Regel für 4 schaut man auf die Zahl aus Zehner- und Einerziffer.",
"stimmt": true,
"warum": "Genau das sagt die Regel.",
"falsch": "Weil 4 eine zweistellige Zahl ist."
},
{
"satz": "534 ist durch 4 teilbar, weil an der Einerstelle eine 4 steht.",
"stimmt": false,
"warum": "Die Einerstelle allein reicht nicht. 34 ist nicht durch 4 teilbar, also auch 534 nicht.",
"falsch": "534 ist ungerade."
}
],
"bg": {
"aufgabe": "Welche Zahlen sind durch 4 teilbar?",
"b": [
"732",
"1 016",
"500"
],
"g": [
{
"t": "427",
"warum": "27 ist nicht durch 4 teilbar."
},
{
"t": "34",
"warum": "34 ist gerade, aber nicht durch 4 teilbar."
},
{
"t": "1 014",
"warum": "14 ist nicht durch 4 teilbar."
}
]
},
"reihe": {
"aufgabe": "Ist 732 durch 4 teilbar? Bring die Schritte in die richtige Reihenfolge.",
"schritte": [
"Zehner- und Einerziffer ansehen: 732 → 32",
"Prüfen: 32 : 4 = 8, ohne Rest",
"Ergebnis: 732 ist durch 4 teilbar"
]
}
},
{
"id": "R25",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Teilbarkeitsregeln",
"begriff": "Teilbarkeitsregel 25",
"frage": "Wann ist eine Zahl durch 25 teilbar?",
"muster": "Wenn die aus Einer- und Zehnerziffer gebildete Zahl durch 25 teilbar ist.",
"hinweis": "Beispiel: 25 | 775, weil 25 | 700 und 25 | 75.",
"m": [
"Zehner / letzten zwei / letzten beiden / letzten 2 / zwei Ziffern / 2 Ziffern / zweistellig / hinteren zwei / hinteren beiden / 00 25 50 75",
"25 / fünfundzwanzig"
],
"m2": [
"00",
"25",
"50",
"75",
"endet / aufhört / Ende / hinten / letzten"
],
"auch": [
"wenn sie auf 00, 25, 50 oder 75 endet",
"wenn die letzten zwei Ziffern durch 25 teilbar sind"
],
"zweifel": [
"Quersumme"
],
"verneinung_ok": [],
"eule_richtig": "Wenn sie auf 00, 25, 50 oder 75 endet.",
"eule_falsch": [
"Wenn an der Einerstelle 5 steht.",
"Wenn die Quersumme durch 25 teilbar ist.",
"Wenn sie auf 0 oder 5 endet."
],
"loewe_text": "Eine Zahl ist durch 25 teilbar, wenn die aus [Einer]- und [Zehnerziffer] gebildete Zahl durch 25 teilbar ist.",
"loewe_ablenker": [
"Hunderterziffer",
"Quersumme"
],
"skizze": "",
"umkehr": {
"text": "Zu welcher Teilbarkeitsregel gehört dieser Satz? Eine Zahl ist durch ▢ teilbar, wenn die aus Einer- und Zehnerziffer gebildete Zahl durch ▢ teilbar ist. Beispiel: 775 erfüllt die Regel, 732 nicht.",
"antwort": "25",
"auch": [
"fünfundzwanzig",
"Regel für 25",
"25er-Regel"
],
"zweifel": [],
"falsch": [
"4",
"5",
"10"
],
"nochmal": []
},
"rf": [
{
"satz": "3 450 ist durch 25 teilbar.",
"stimmt": true,
"warum": "Zehner- und Einerziffer bilden 50, und 50 ist durch 25 teilbar.",
"falsch": "An der Einerstelle steht 0, und das reicht für 25."
},
{
"satz": "1 255 ist durch 25 teilbar.",
"stimmt": false,
"warum": "Zehner- und Einerziffer bilden 55. 55 ist nicht durch 25 teilbar.",
"falsch": "1 255 ist ungerade, und ungerade Zahlen sind nie durch 25 teilbar."
},
{
"satz": "Eine Zahl ist durch 25 teilbar, wenn sie auf 00, 25, 50 oder 75 endet.",
"stimmt": true,
"warum": "Das sind genau die Endungen, die durch 25 teilbar sind.",
"falsch": "Weil 25 eine Primzahl ist."
},
{
"satz": "Jede Zahl, die auf 5 endet, ist durch 25 teilbar.",
"stimmt": false,
"warum": "Gegenbeispiel: 35 endet auf 5, ist aber nicht durch 25 teilbar.",
"falsch": "Zahlen, die auf 5 enden, sind nur durch 5 teilbar."
}
],
"bg": {
"aufgabe": "Welche Zahlen sind durch 25 teilbar?",
"b": [
"775",
"1 350",
"2 000"
],
"g": [
{
"t": "545",
"warum": "45 ist nicht durch 25 teilbar."
},
{
"t": "1 210",
"warum": "10 ist nicht durch 25 teilbar."
},
{
"t": "260",
"warum": "60 ist nicht durch 25 teilbar."
}
]
},
"reihe": {
"aufgabe": "Ist 1 375 durch 25 teilbar? Bring die Schritte in die richtige Reihenfolge.",
"schritte": [
"Zehner- und Einerziffer ansehen: 1 375 → 75",
"Prüfen: 75 : 25 = 3, ohne Rest",
"Ergebnis: 1 375 ist durch 25 teilbar"
]
}
},
{
"id": "R03",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Teilbarkeitsregeln",
"begriff": "Teilbarkeitsregel 3",
"frage": "Wann ist eine Zahl durch 3 teilbar?",
"muster": "Wenn die Ziffernsumme (Quersumme) durch 3 teilbar ist.",
"hinweis": "Beispiel: 3 | 123, weil 1 + 2 + 3 = 6.",
"m": [
"Ziffernsumme / Quersumme / Summe der Ziffern / Ziffern zusammen / Ziffern addiert / Ziffern plus / alle Ziffern",
"3 / drei"
],
"m2": [],
"auch": [
"wenn die Quersumme durch 3 teilbar ist",
"wenn man alle Ziffern zusammenzählt und das Ergebnis durch 3 teilbar ist"
],
"zweifel": [
"Einerstelle",
"letzte Ziffer"
],
"verneinung_ok": [],
"eule_richtig": "Wenn die Ziffernsumme (Quersumme) durch 3 teilbar ist.",
"eule_falsch": [
"Wenn an der Einerstelle 3, 6 oder 9 steht.",
"Wenn die letzten zwei Ziffern durch 3 teilbar sind.",
"Wenn die Zahl ungerade ist."
],
"loewe_text": "Eine Zahl ist durch 3 teilbar, wenn die [Ziffernsumme] (Quersumme) durch [3] teilbar ist.",
"loewe_ablenker": [
"Einerstelle",
"9"
],
"skizze": "",
"umkehr": {
"text": "Zu welcher Teilbarkeitsregel gehört dieser Satz? Eine Zahl ist durch ▢ teilbar, wenn die Ziffernsumme (Quersumme) durch ▢ teilbar ist. Beispiel: 123 erfüllt die Regel, denn 1 + 2 + 3 = 6.",
"antwort": "3",
"auch": [
"drei",
"Regel für 3",
"3er-Regel"
],
"zweifel": [],
"falsch": [
"9",
"5",
"4"
],
"nochmal": []
},
"rf": [
{
"satz": "471 ist durch 3 teilbar.",
"stimmt": true,
"warum": "4 + 7 + 1 = 12, und 12 ist durch 3 teilbar.",
"falsch": "Zehner- und Einerziffer bilden 71, und 71 ist durch 3 teilbar."
},
{
"satz": "472 ist durch 3 teilbar.",
"stimmt": false,
"warum": "4 + 7 + 2 = 13, und 13 ist nicht durch 3 teilbar.",
"falsch": "472 ist gerade, und gerade Zahlen sind nie durch 3 teilbar."
},
{
"satz": "Jede Zahl, die auf 3 endet, ist durch 3 teilbar.",
"stimmt": false,
"warum": "Gegenbeispiel: 13 endet auf 3, die Ziffernsumme 4 ist aber nicht durch 3 teilbar.",
"falsch": "Es stimmt nur für Zahlen, die auf 6 oder 9 enden."
},
{
"satz": "Jede Zahl, die durch 9 teilbar ist, ist auch durch 3 teilbar.",
"stimmt": true,
"warum": "Ist die Ziffernsumme durch 9 teilbar, dann auch durch 3.",
"falsch": "Weil jede ungerade Zahl durch 3 teilbar ist."
}
],
"bg": {
"aufgabe": "Welche Zahlen sind durch 3 teilbar?",
"b": [
"471",
"1 002",
"87"
],
"g": [
{
"t": "113",
"warum": "Endet auf 3, aber 1 + 1 + 3 = 5."
},
{
"t": "223",
"warum": "2 + 2 + 3 = 7."
},
{
"t": "1 000",
"warum": "1 + 0 + 0 + 0 = 1."
}
]
},
"reihe": {
"aufgabe": "Ist 471 durch 3 teilbar? Bring die Schritte in die richtige Reihenfolge.",
"schritte": [
"Ziffernsumme bilden: 4 + 7 + 1 = 12",
"Prüfen: 12 ist durch 3 teilbar",
"Ergebnis: 471 ist durch 3 teilbar"
]
}
},
{
"id": "R09",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Teilbarkeitsregeln",
"begriff": "Teilbarkeitsregel 9",
"frage": "Wann ist eine Zahl durch 9 teilbar?",
"muster": "Wenn die Ziffernsumme (Quersumme) durch 9 teilbar ist.",
"hinweis": "Beispiel: 9 | 819, weil 8 + 1 + 9 = 18.",
"m": [
"Ziffernsumme / Quersumme / Summe der Ziffern / Ziffern zusammen / Ziffern addiert / Ziffern plus / alle Ziffern",
"9 / neun"
],
"m2": [],
"auch": [
"wenn die Quersumme durch 9 teilbar ist",
"wenn man alle Ziffern zusammenzählt und das Ergebnis durch 9 teilbar ist"
],
"zweifel": [
"Einerstelle",
"letzte Ziffer"
],
"verneinung_ok": [],
"eule_richtig": "Wenn die Ziffernsumme (Quersumme) durch 9 teilbar ist.",
"eule_falsch": [
"Wenn an der Einerstelle 9 steht.",
"Wenn die Ziffernsumme durch 3 teilbar ist.",
"Wenn die letzten zwei Ziffern durch 9 teilbar sind."
],
"loewe_text": "Eine Zahl ist durch 9 teilbar, wenn die [Ziffernsumme] (Quersumme) durch [9] teilbar ist.",
"loewe_ablenker": [
"Einerstelle",
"3"
],
"skizze": "",
"umkehr": {
"text": "Zu welcher Teilbarkeitsregel gehört dieser Satz? Eine Zahl ist durch ▢ teilbar, wenn die Ziffernsumme (Quersumme) durch ▢ teilbar ist. Beispiel: 819 erfüllt die Regel (8 + 1 + 9 = 18), 123 nicht (1 + 2 + 3 = 6).",
"antwort": "9",
"auch": [
"neun",
"Regel für 9",
"9er-Regel"
],
"zweifel": [],
"falsch": [
"3",
"5",
"4"
],
"nochmal": []
},
"rf": [
{
"satz": "3 528 ist durch 9 teilbar.",
"stimmt": true,
"warum": "3 + 5 + 2 + 8 = 18, und 18 ist durch 9 teilbar.",
"falsch": "Zehner- und Einerziffer bilden 28, und 28 ist durch 9 teilbar."
},
{
"satz": "1 236 ist durch 9 teilbar.",
"stimmt": false,
"warum": "1 + 2 + 3 + 6 = 12. 12 ist durch 3 teilbar, aber nicht durch 9.",
"falsch": "1 236 ist gerade, und gerade Zahlen sind nie durch 9 teilbar."
},
{
"satz": "Jede Zahl, die durch 3 teilbar ist, ist auch durch 9 teilbar.",
"stimmt": false,
"warum": "Gegenbeispiel: 12 ist durch 3 teilbar, aber nicht durch 9.",
"falsch": "Es stimmt nur für ungerade Zahlen."
},
{
"satz": "8 100 ist durch 9 teilbar.",
"stimmt": true,
"warum": "8 + 1 + 0 + 0 = 9, und 9 ist durch 9 teilbar.",
"falsch": "Weil 8 100 auf 00 endet."
}
],
"bg": {
"aufgabe": "Welche Zahlen sind durch 9 teilbar?",
"b": [
"819",
"4 500",
"1 017"
],
"g": [
{
"t": "39",
"warum": "Endet auf 9, aber 3 + 9 = 12."
},
{
"t": "129",
"warum": "1 + 2 + 9 = 12 ist durch 3, aber nicht durch 9 teilbar."
},
{
"t": "1 000",
"warum": "1 + 0 + 0 + 0 = 1."
}
]
},
"reihe": {
"aufgabe": "Ist 3 528 durch 9 teilbar? Bring die Schritte in die richtige Reihenfolge.",
"schritte": [
"Ziffernsumme bilden: 3 + 5 + 2 + 8 = 18",
"Prüfen: 18 ist durch 9 teilbar",
"Ergebnis: 3 528 ist durch 9 teilbar"
]
}
},
{
"id": "P01",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Primzahlen, ggT und kgV",
"begriff": "Primzahl",
"frage": "Was ist eine Primzahl?",
"muster": "Eine Primzahl ist eine natürliche Zahl, die genau zwei Teiler hat: die 1 und sich selbst.",
"hinweis": "1 ist keine Primzahl (nur ein Teiler).",
"m": [
"1 / eins / zwei Teiler / 2 Teiler",
"selbs / selber / zwei Teiler / 2 Teiler"
],
"m2": [],
"auch": [
"Zahl, die nur durch 1 und sich selbst teilbar ist",
"Zahl mit genau zwei Teilern"
],
"zweifel": [
"ungerade"
],
"verneinung_ok": [],
"eule_richtig": "Eine Zahl mit genau zwei Teilern: 1 und sich selbst.",
"eule_falsch": [
"Jede ungerade Zahl.",
"Eine Zahl, die durch 2 teilbar ist.",
"Eine Zahl mit genau einem Teiler."
],
"loewe_text": "Eine Primzahl ist eine natürliche Zahl, die genau [zwei] Teiler hat: die [1] und sich [selbst].",
"loewe_ablenker": [
"drei",
"0",
"Vielfache"
],
"skizze": "",
"umkehr": {
"text": "Eine natürliche Zahl, die genau zwei Teiler hat: die 1 und sich selbst. Wie heißt sie?",
"antwort": "Primzahl",
"auch": [
"Primzahlen"
],
"zweifel": [
"Primfaktor"
],
"falsch": [
"ungerade Zahl",
"Teiler",
"Vielfaches"
],
"nochmal": []
},
"rf": [
{
"satz": "13 ist eine Primzahl.",
"stimmt": true,
"warum": "13 hat genau zwei Teiler: 1 und 13.",
"falsch": "13 hat drei Teiler: 1, 3 und 13."
},
{
"satz": "1 ist eine Primzahl.",
"stimmt": false,
"warum": "1 hat nur einen Teiler. Eine Primzahl braucht genau zwei.",
"falsch": "1 ist eine gerade Zahl."
},
{
"satz": "Alle ungeraden Zahlen sind Primzahlen.",
"stimmt": false,
"warum": "Gegenbeispiel: 9 ist ungerade, hat aber die Teiler 1, 3 und 9.",
"falsch": "2 ist die einzige ungerade Primzahl."
},
{
"satz": "2 ist eine Primzahl.",
"stimmt": true,
"warum": "2 hat genau zwei Teiler: 1 und 2. Sie ist die einzige gerade Primzahl.",
"falsch": "2 hat nur einen Teiler."
}
],
"bg": {
"aufgabe": "Welche Zahlen sind Primzahlen?",
"b": [
"2",
"13",
"29"
],
"g": [
{
"t": "1",
"warum": "1 hat nur einen Teiler."
},
{
"t": "9",
"warum": "9 hat die Teiler 1, 3 und 9."
},
{
"t": "51",
"warum": "51 = 3 · 17, also auch durch 3 teilbar."
}
]
}
},
{
"id": "P02",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Primzahlen, ggT und kgV",
"begriff": "Primfaktoren",
"frage": "Was sind Primfaktoren?",
"muster": "Jede zusammengesetzte Zahl lässt sich als Produkt von Primzahlen schreiben. Diese Primzahlen heißen Primfaktoren.",
"hinweis": "",
"m": [
"Primzahl",
"Produkt / mal / multiplizier / zerleg / malgenommen / malnimm / mal nimm / mal gerechnet / ergeben"
],
"m2": [],
"auch": [
"die Primzahlen, in die man eine Zahl zerlegen kann",
"Primzahlen, die multipliziert die Zahl ergeben"
],
"zweifel": [
"Summe",
"plus"
],
"verneinung_ok": [],
"eule_richtig": "Die Primzahlen, deren Produkt die Zahl ergibt, z. B. 12 = 2 · 2 · 3.",
"eule_falsch": [
"Alle Teiler einer Zahl.",
"Alle Primzahlen, die kleiner als die Zahl sind.",
"Primzahlen, deren Summe die Zahl ergibt."
],
"loewe_text": "Jede zusammengesetzte Zahl lässt sich als [Produkt] von [Primzahlen] schreiben. Diese Primzahlen heißen Primfaktoren.",
"loewe_ablenker": [
"Summe",
"Vielfachen"
],
"skizze": "",
"umkehr": {
"text": "Jede zusammengesetzte Zahl lässt sich als Produkt von Primzahlen schreiben. Wie heißen diese Primzahlen?",
"antwort": "Primfaktoren",
"auch": [
"Primfaktor"
],
"zweifel": [
"Primfaktorzerlegung",
"PFZ",
"Primzahlen"
],
"falsch": [
"Teilermenge",
"Vielfache",
"teilerfremde Zahlen"
],
"nochmal": []
},
"rf": [
{
"satz": "12 = 2 · 2 · 3 ist eine Zerlegung in Primfaktoren.",
"stimmt": true,
"warum": "2, 2 und 3 sind Primzahlen, ihr Produkt ist 12.",
"falsch": "Weil 2 + 2 + 3 = 12 ist."
},
{
"satz": "12 = 3 · 4 ist eine Zerlegung in Primfaktoren.",
"stimmt": false,
"warum": "4 ist keine Primzahl. Richtig ist 12 = 2 · 2 · 3.",
"falsch": "3 ist keine Primzahl."
},
{
"satz": "Primfaktoren sind immer Primzahlen.",
"stimmt": true,
"warum": "Darum heißen sie Primfaktoren.",
"falsch": "Weil Primfaktoren immer ungerade sind."
},
{
"satz": "Die Primfaktoren von 10 sind 1, 2, 5 und 10.",
"stimmt": false,
"warum": "Das ist die Teilermenge von 10. Die Primfaktoren sind 2 und 5, denn 10 = 2 · 5.",
"falsch": "Nur die 10 ist zu groß, sonst wäre es richtig."
}
],
"bg": {
"aufgabe": "Welche Zerlegungen bestehen nur aus Primfaktoren?",
"b": [
"12 = 2 · 2 · 3",
"30 = 2 · 3 · 5",
"49 = 7 · 7"
],
"g": [
{
"t": "12 = 3 · 4",
"warum": "4 ist keine Primzahl."
},
{
"t": "18 = 2 · 9",
"warum": "9 ist keine Primzahl."
},
{
"t": "20 = 1 · 2 · 2 · 5",
"warum": "1 ist keine Primzahl."
}
]
}
},
{
"id": "P03",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Primzahlen, ggT und kgV",
"begriff": "ggT",
"frage": "Was bedeutet ggT? Schreib die Abkürzung aus und erkläre sie.",
"muster": "ggT heißt größter gemeinsamer Teiler. Das ist die größte Zahl, durch die beide Zahlen teilbar sind.",
"hinweis": "Beispiel: ggT(12, 18) = 6.",
"m": [
"größte",
"gemeinsam",
"Teiler / teilbar / teilen / teilt / dividier / hineinpass / passt / geht auf / aufgeht / ohne Rest"
],
"m2": [
"größt",
"durch die beide / durch die die beiden / durch welche beide / in beide / beide teilt / die beiden teilt / in die beiden"
],
"auch": [],
"zweifel": [
"kleinst",
"Vielfach"
],
"verneinung_ok": [],
"eule_richtig": "größter gemeinsamer Teiler: die größte Zahl, durch die beide Zahlen teilbar sind.",
"eule_falsch": [
"größter gemeinsamer Teiler: die größte Zahl, die durch beide Zahlen teilbar ist.",
"größter gemeinsamer Teiler: der größte Teiler einer einzigen Zahl.",
"größtes gemeinsames Vielfaches: die beiden Zahlen miteinander multipliziert."
],
"loewe_text": "ggT heißt [größter] [gemeinsamer] Teiler. Das ist die größte Zahl, durch die beide Zahlen [teilbar] sind.",
"loewe_ablenker": [
"kleinster",
"Vielfaches"
],
"skizze": "",
"umkehr": {
"text": "Die größte Zahl, durch die zwei gegebene Zahlen teilbar sind, z. B. 6 bei 12 und 18. Wie heißt sie? (Abkürzung oder ausgeschrieben)",
"antwort": "ggT",
"auch": [
"größter gemeinsamer Teiler"
],
"zweifel": [
"gemeinsamer Teiler"
],
"falsch": [
"kgV",
"Teilermenge",
"Primfaktor"
],
"nochmal": []
},
"rf": [
{
"satz": "ggT(12, 18) = 6",
"stimmt": true,
"warum": "6 ist die größte Zahl, durch die 12 und 18 teilbar sind.",
"falsch": "6 ist die kleinste Zahl, durch die 12 und 18 teilbar sind."
},
{
"satz": "ggT(12, 18) = 3",
"stimmt": false,
"warum": "3 ist ein gemeinsamer Teiler, aber nicht der größte. 6 ist größer.",
"falsch": "3 ist kein Teiler von 18."
},
{
"satz": "ggT heißt größter gemeinsamer Teiler.",
"stimmt": true,
"warum": "So steht es im Heft.",
"falsch": "Das g steht für „gerade“."
},
{
"satz": "ggT(4, 6) = 12",
"stimmt": false,
"warum": "12 ist das kgV von 4 und 6. Der ggT ist 2.",
"falsch": "Der ggT ist immer 1."
}
],
"bg": {
"aufgabe": "Welche Angaben zum ggT stimmen?",
"b": [
"ggT(12, 18) = 6",
"ggT(8, 12) = 4",
"ggT(5, 7) = 1"
],
"g": [
{
"t": "ggT(12, 18) = 3",
"warum": "3 ist ein gemeinsamer Teiler, aber nicht der größte."
},
{
"t": "ggT(4, 6) = 12",
"warum": "12 ist das kgV, der ggT ist 2."
},
{
"t": "ggT(10, 15) = 10",
"warum": "15 ist nicht durch 10 teilbar. Der ggT ist 5."
}
]
}
},
{
"id": "P04",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Primzahlen, ggT und kgV",
"begriff": "teilerfremd",
"frage": "Wann sind zwei Zahlen teilerfremd?",
"muster": "Zahlen, die außer 1 keinen gemeinsamen Teiler haben, heißen teilerfremd.",
"hinweis": "Achtung: teilerfremde Zahlen müssen keine Primzahlen sein (8 und 9).",
"m": [
"1 / eins",
"kein / keine / keinen / nur / einzig",
"gemeinsam / beide / ggT"
],
"m2": [],
"auch": [
"ggT 1",
"ggT ist 1",
"ggT gleich 1",
"ggT eins",
"ggT ist eins",
"Zahlen, deren einziger gemeinsamer Teiler 1 ist"
],
"zweifel": [
"Primzahl"
],
"verneinung_ok": [
"kein",
"keine",
"keinen"
],
"eule_richtig": "Wenn sie außer 1 keinen gemeinsamen Teiler haben, z. B. 8 und 9.",
"eule_falsch": [
"Wenn sie überhaupt keine Teiler haben.",
"Wenn beide Zahlen Primzahlen sind.",
"Wenn sie außer 2 keinen gemeinsamen Teiler haben."
],
"loewe_text": "Zahlen, die außer [1] keinen [gemeinsamen] Teiler haben, heißen teilerfremd.",
"loewe_ablenker": [
"2",
"größten"
],
"skizze": "",
"umkehr": {
"text": "Zwei Zahlen, die außer 1 keinen gemeinsamen Teiler haben, z. B. 8 und 9. Wie nennt man solche Zahlen?",
"antwort": "teilerfremd",
"auch": [
"teilerfremde Zahlen"
],
"zweifel": [],
"falsch": [
"Primzahlen",
"Vielfache",
"gerade Zahlen"
],
"nochmal": []
},
"rf": [
{
"satz": "8 und 9 sind teilerfremd.",
"stimmt": true,
"warum": "Ihr einziger gemeinsamer Teiler ist 1.",
"falsch": "Weil 8 und 9 Primzahlen sind."
},
{
"satz": "6 und 9 sind teilerfremd.",
"stimmt": false,
"warum": "Beide sind durch 3 teilbar.",
"falsch": "Eine gerade und eine ungerade Zahl sind nie teilerfremd."
},
{
"satz": "Teilerfremde Zahlen müssen Primzahlen sein.",
"stimmt": false,
"warum": "Gegenbeispiel: 8 und 9 sind teilerfremd, aber keine Primzahlen.",
"falsch": "Teilerfremde Zahlen haben gar keine Teiler."
},
{
"satz": "Ist der ggT zweier Zahlen 1, dann sind sie teilerfremd.",
"stimmt": true,
"warum": "Dann haben sie außer 1 keinen gemeinsamen Teiler.",
"falsch": "Weil 1 keine Teiler hat."
}
],
"bg": {
"aufgabe": "Welche Zahlenpaare sind teilerfremd?",
"b": [
"8 und 9",
"4 und 15",
"7 und 10"
],
"g": [
{
"t": "6 und 9",
"warum": "Beide sind durch 3 teilbar."
},
{
"t": "10 und 15",
"warum": "Beide sind durch 5 teilbar."
},
{
"t": "4 und 6",
"warum": "Beide sind durch 2 teilbar."
}
]
}
},
{
"id": "P05",
"kap": "T",
"kapitel": "Teilbarkeit",
"thema": "Primzahlen, ggT und kgV",
"begriff": "kgV",
"frage": "Was bedeutet kgV? Schreib die Abkürzung aus und erkläre sie.",
"muster": "kgV heißt kleinstes gemeinsames Vielfaches. Das ist die kleinste Zahl unter den gemeinsamen Vielfachen, also die kleinste Zahl, die durch beide Zahlen teilbar ist.",
"hinweis": "Beispiel: kgV(4, 6) = 12.",
"m": [
"kleinst / kleine",
"gemeinsam",
"Vielfach"
],
"m2": [
"kleinst / kleine",
"die durch beide / die durch die beiden / von beiden teilbar / in der Vielfachenmenge von beiden / beide hineinpassen / beide reinpassen / beide passen"
],
"auch": [],
"zweifel": [
"größt",
"Teiler"
],
"verneinung_ok": [],
"eule_richtig": "kleinstes gemeinsames Vielfaches: die kleinste Zahl, die durch beide Zahlen teilbar ist, z. B. kgV(4, 6) = 12.",
"eule_falsch": [
"kleinster gemeinsamer Teiler: bei allen Zahlen die 1.",
"kleinstes gemeinsames Vielfaches: die kleinste Zahl, durch die beide Zahlen teilbar sind.",
"kleinstes gemeinsames Vielfaches: die kleinere der beiden Zahlen."
],
"loewe_text": "kgV heißt [kleinstes] gemeinsames [Vielfaches]. Das ist die kleinste Zahl unter den [gemeinsamen] Vielfachen.",
"loewe_ablenker": [
"größtes",
"Teiler"
],
"skizze": "",
"umkehr": {
"text": "Die kleinste Zahl unter den gemeinsamen Vielfachen zweier Zahlen, z. B. 12 bei 4 und 6. Wie heißt sie? (Abkürzung oder ausgeschrieben)",
"antwort": "kgV",
"auch": [
"kleinstes gemeinsames Vielfaches"
],
"zweifel": [
"gemeinsames Vielfaches"
],
"falsch": [
"ggT",
"Vielfachenmenge",
"Primfaktor"
],
"nochmal": []
},
"rf": [
{
"satz": "kgV(4, 6) = 12",
"stimmt": true,
"warum": "12 ist die kleinste Zahl, die in V₄ und in V₆ vorkommt.",
"falsch": "Weil 4 · 6 = 12 ist."
},
{
"satz": "kgV(4, 6) = 24",
"stimmt": false,
"warum": "24 ist ein gemeinsames Vielfaches, aber nicht das kleinste.",
"falsch": "24 ist kein Vielfaches von 6."
},
{
"satz": "kgV heißt kleinstes gemeinsames Vielfaches.",
"stimmt": true,
"warum": "So steht es im Heft.",
"falsch": "Das k steht für „kein“."
},
{
"satz": "kgV(3, 5) = 1",
"stimmt": false,
"warum": "1 ist der ggT von 3 und 5. Das kgV ist 15.",
"falsch": "Das kgV ist 8, denn 3 + 5 = 8."
}
],
"bg": {
"aufgabe": "Welche Angaben zum kgV stimmen?",
"b": [
"kgV(4, 6) = 12",
"kgV(3, 5) = 15",
"kgV(2, 8) = 8"
],
"g": [
{
"t": "kgV(4, 6) = 24",
"warum": "24 ist ein gemeinsames Vielfaches, aber nicht das kleinste."
},
{
"t": "kgV(6, 9) = 3",
"warum": "3 ist der ggT. Das kgV ist 18."
},
{
"t": "kgV(5, 10) = 50",
"warum": "50 ist nicht das kleinste. Das kgV ist 10."
}
]
},
"reihe": {
"aufgabe": "kgV(4, 6) wie im Heft bestimmen. Bring die Schritte in die richtige Reihenfolge.",
"schritte": [
"Die größere Zahl nehmen: 6",
"1 · 6 = 6. Passt 4 hinein? Nein",
"2 · 6 = 12. Passt 4 hinein? Ja",
"kgV(4, 6) = 12"
]
}
},
{
"id": "K01",
"kap": "S",
"kapitel": "Symmetrie und Koordinatensystem",
"thema": "Kreis",
"begriff": "Kreis",
"frage": "Was ist ein Kreis?",
"muster": "Ein Kreis besteht aus allen Punkten, die vom Mittelpunkt gleich weit entfernt sind.",
"hinweis": "",
"m": [
"Punkte / Linie / rund",
"Mittelpunkt / Mitte / Zentrum / M",
"gleich weit / gleichen Abstand / gleich entfernt / gleicher Abstand / gleich lang / gleiche Entfernung / selben Abstand / Radius"
],
"m2": [],
"auch": [
"eine runde Linie, bei der jeder Punkt gleich weit vom Mittelpunkt entfernt ist"
],
"zweifel": [
"Endpunkt",
"A und B"
],
"verneinung_ok": [],
"eule_richtig": "Alle Punkte, die vom Mittelpunkt gleich weit entfernt sind.",
"eule_falsch": [
"Alle Punkte, die von zwei Punkten A und B gleich weit entfernt sind.",
"Eine Strecke durch den Mittelpunkt.",
"Eine Fläche mit vier gleich langen Seiten."
],
"loewe_text": "Ein Kreis besteht aus allen [Punkten], die vom [Mittelpunkt] gleich [weit] entfernt sind.",
"loewe_ablenker": [
"Endpunkten",
"Strecken"
],
"skizze": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Kreis mit Mittelpunkt M\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><circle cx=\"120\" cy=\"90\" r=\"70\" stroke-width=\"2\"/><circle cx=\"120\" cy=\"90\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><text x=\"126\" y=\"108\" fill=\"#000\" stroke=\"none\" font-size=\"16\" font-style=\"italic\">M<\/text><\/svg>",
"umkehr": {
"text": "Er besteht aus allen Punkten, die vom Mittelpunkt gleich weit entfernt sind. Wie heißt er?",
"antwort": "Kreis",
"auch": [],
"zweifel": [
"Kreislinie"
],
"falsch": [
"Durchmesser",
"Radius",
"Ursprung"
],
"nochmal": []
},
"rf": [
{
"satz": "Alle Punkte eines Kreises sind vom Mittelpunkt gleich weit entfernt.",
"stimmt": true,
"warum": "So ist der Kreis im Heft festgelegt.",
"falsch": "Alle Punkte sind voneinander gleich weit entfernt."
},
{
"satz": "Ein Kreis hat zwei Mittelpunkte.",
"stimmt": false,
"warum": "Ein Kreis hat genau einen Mittelpunkt M.",
"falsch": "Ein Kreis hat gar keinen Mittelpunkt."
},
{
"satz": "Der Mittelpunkt liegt auf der Kreislinie.",
"stimmt": false,
"warum": "M liegt innen. Die Punkte der Kreislinie sind alle gleich weit von M entfernt.",
"falsch": "M liegt außerhalb des Kreises."
},
{
"satz": "Mit einem Zirkel kann man einen Kreis zeichnen.",
"stimmt": true,
"warum": "Die Zirkelspitze steht im Mittelpunkt, die Zirkelöffnung ist der Radius.",
"falsch": "Der Zirkel zieht nur gerade Linien."
}
],
"bg": {
"aufgabe": "Welche Figuren sind Kreise?",
"b": [
"mit dem Zirkel gezeichneter Kreis mit Mittelpunkt M",
"Rand einer Münze",
"kleiner Kreis mit Radius 1 cm"
],
"g": [
{
"t": "Oval (Ei-Form)",
"warum": "Nicht alle Punkte sind gleich weit von der Mitte entfernt."
},
{
"t": "Quadrat",
"warum": "Die Ecken sind weiter von der Mitte entfernt als die Seitenmitten."
},
{
"t": "halber Kreisbogen",
"warum": "Er ist nicht geschlossen, es fehlt die Hälfte."
}
]
},
"reihe": {
"aufgabe": "Einen Kreis mit dem Zirkel zeichnen. Bring die Schritte in die richtige Reihenfolge.",
"schritte": [
"Mittelpunkt M markieren",
"Zirkel auf den Radius einstellen",
"Zirkelspitze in M einstechen",
"Kreislinie ziehen"
]
},
"bild": {
"svg": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Kreis mit Mittelpunkt M\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><circle cx=\"120\" cy=\"90\" r=\"70\" stroke-width=\"2\"/><circle cx=\"120\" cy=\"90\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><text x=\"126\" y=\"108\" fill=\"#000\" stroke=\"none\" font-size=\"16\" font-style=\"italic\">M<\/text><\/svg>",
"frage": "Wie heißt diese Figur?",
"antwort": "Kreis",
"auch": [],
"zweifel": [
"Kreislinie"
],
"falsch": [
"Radius",
"Durchmesser",
"Koordinatensystem"
],
"nochmal": []
}
},
{
"id": "K02",
"kap": "S",
"kapitel": "Symmetrie und Koordinatensystem",
"thema": "Kreis",
"begriff": "Kreislinie",
"frage": "Was ist die Kreislinie?",
"muster": "Die Kreislinie k ist der Rand der Kreisfläche.",
"hinweis": "",
"m": [
"Rand / Umrandung / außen / äußer / Grenze / Umriss / begrenz / rundherum / rundum / um den Kreis",
"Kreis / Fläche"
],
"m2": [],
"auch": [
"die Linie, die den Kreis begrenzt",
"die Linie außen um den Kreis"
],
"zweifel": [
"Mittelpunkt zum",
"durch den Mittelpunkt"
],
"verneinung_ok": [],
"eule_richtig": "Der Rand der Kreisfläche.",
"eule_falsch": [
"Die Strecke vom Mittelpunkt zum Rand.",
"Die ganze Fläche innerhalb des Kreises.",
"Eine Linie durch den Mittelpunkt."
],
"loewe_text": "Die Kreislinie k ist der [Rand] der [Kreisfläche].",
"loewe_ablenker": [
"Mittelpunkt",
"Radius"
],
"skizze": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Kreis, Kreislinie dick\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><circle cx=\"120\" cy=\"90\" r=\"70\" stroke-width=\"6\"/><circle cx=\"120\" cy=\"90\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><text x=\"126\" y=\"108\" fill=\"#000\" stroke=\"none\" font-size=\"16\" font-style=\"italic\">M<\/text><text x=\"178\" y=\"30\" fill=\"#000\" stroke=\"none\" font-size=\"20\" font-style=\"italic\">k<\/text><\/svg>",
"umkehr": {
"text": "Sie ist der Rand der Kreisfläche. Wie heißt sie?",
"antwort": "Kreislinie",
"auch": [],
"zweifel": [
"Kreis",
"Rand",
"Umfang"
],
"falsch": [
"Radius",
"Durchmesser",
"Streckensymmetrale"
],
"nochmal": [
"k"
]
},
"rf": [
{
"satz": "Die Kreislinie ist der Rand der Kreisfläche.",
"stimmt": true,
"warum": "So steht es im Heft.",
"falsch": "Die Kreislinie geht durch den Mittelpunkt."
},
{
"satz": "Die Kreislinie geht durch den Mittelpunkt.",
"stimmt": false,
"warum": "Durch M geht der Durchmesser. Die Kreislinie ist der Rand.",
"falsch": "Die Kreislinie liegt außerhalb des Kreises, weit weg vom Rand."
},
{
"satz": "Jeder Punkt der Kreislinie ist gleich weit vom Mittelpunkt entfernt.",
"stimmt": true,
"warum": "Dieser Abstand ist der Radius.",
"falsch": "Dieser Abstand ist der Durchmesser."
},
{
"satz": "Die Kreislinie ist die ganze Fläche innerhalb des Kreises.",
"stimmt": false,
"warum": "Das ist die Kreisfläche. Die Kreislinie ist nur ihr Rand.",
"falsch": "Die Fläche innen heißt Radius."
}
],
"bg": {
"aufgabe": "Wo ist die Kreislinie hervorgehoben?",
"b": [
"der ganze Rand dick",
"der Rand dick, mit k beschriftet",
"die Linie, die der Zirkel zeichnet"
],
"g": [
{
"t": "Strecke von M zum Rand",
"warum": "Das ist der Radius."
},
{
"t": "Strecke durch M von Rand zu Rand",
"warum": "Das ist der Durchmesser."
},
{
"t": "die Fläche innen grau",
"warum": "Das ist die Kreisfläche, nicht ihr Rand."
}
]
},
"bild": {
"svg": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Kreis, Kreislinie dick\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><circle cx=\"120\" cy=\"90\" r=\"70\" stroke-width=\"6\"/><circle cx=\"120\" cy=\"90\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><text x=\"126\" y=\"108\" fill=\"#000\" stroke=\"none\" font-size=\"16\" font-style=\"italic\">M<\/text><line x1=\"215\" y1=\"20\" x2=\"172\" y2=\"42\" stroke-width=\"2.5\"/><path d=\"M178.0 34.0 L172 42 L182.0 41.8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><\/svg>",
"frage": "Wie heißt die dick gezeichnete Linie?",
"antwort": "Kreislinie",
"auch": [],
"zweifel": [
"Kreis",
"Rand",
"Umfang"
],
"falsch": [
"Radius",
"Durchmesser",
"Streckensymmetrale"
],
"nochmal": [
"k"
]
}
},
{
"id": "K03",
"kap": "S",
"kapitel": "Symmetrie und Koordinatensystem",
"thema": "Kreis",
"begriff": "Radius",
"frage": "Was ist der Radius?",
"muster": "Der Radius r ist der Abstand vom Mittelpunkt M zur Kreislinie k.",
"hinweis": "",
"m": [
"Mittelpunkt / Mitte / Zentrum / M",
"Kreislinie / Rand / außen / k / zum Kreis / bis zum Kreis / Umfang"
],
"m2": [
"halbe / halber / Hälfte / halb so",
"Durchmesser"
],
"auch": [
"halber Durchmesser",
"Hälfte des Durchmessers"
],
"zweifel": [
"Rand zu Rand",
"durch den Mittelpunkt",
"durch die Mitte",
"doppelt"
],
"verneinung_ok": [],
"eule_richtig": "Der Abstand vom Mittelpunkt zur Kreislinie.",
"eule_falsch": [
"Eine Strecke durch den Mittelpunkt von Rand zu Rand.",
"Der Rand der Kreisfläche.",
"Der Abstand zwischen zwei Kreisen."
],
"loewe_text": "Der Radius r ist der [Abstand] vom [Mittelpunkt] M zur [Kreislinie] k.",
"loewe_ablenker": [
"Durchmesser",
"Endpunkt"
],
"skizze": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Kreis mit Radius\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><circle cx=\"120\" cy=\"90\" r=\"70\" stroke-width=\"2\"/><line x1=\"120\" y1=\"90\" x2=\"190\" y2=\"90\" stroke-width=\"5\"/><circle cx=\"120\" cy=\"90\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><text x=\"112\" y=\"112\" fill=\"#000\" stroke=\"none\" font-size=\"16\" font-style=\"italic\">M<\/text><text x=\"150\" y=\"82\" fill=\"#000\" stroke=\"none\" font-size=\"20\" font-style=\"italic\">r<\/text><\/svg>",
"umkehr": {
"text": "Der Abstand vom Mittelpunkt M zur Kreislinie k. Wie heißt er?",
"antwort": "Radius",
"auch": [],
"zweifel": [],
"falsch": [
"Durchmesser",
"Kreislinie",
"Ursprung"
],
"nochmal": [
"r"
]
},
"rf": [
{
"satz": "Der Radius ist der Abstand vom Mittelpunkt zur Kreislinie.",
"stimmt": true,
"warum": "So steht es im Heft.",
"falsch": "Der Radius geht von Rand zu Rand."
},
{
"satz": "Der Radius ist doppelt so lang wie der Durchmesser.",
"stimmt": false,
"warum": "Umgekehrt: Der Durchmesser ist doppelt so lang wie der Radius.",
"falsch": "Radius und Durchmesser sind gleich lang."
},
{
"satz": "Ist der Durchmesser 10 cm lang, dann ist der Radius 5 cm lang.",
"stimmt": true,
"warum": "Der Radius ist halb so lang wie der Durchmesser.",
"falsch": "Der Radius ist immer 5 cm lang."
},
{
"satz": "Der Radius geht von Rand zu Rand durch den Mittelpunkt.",
"stimmt": false,
"warum": "Das ist der Durchmesser. Der Radius geht nur vom Mittelpunkt bis zur Kreislinie.",
"falsch": "Der Radius geht von Rand zu Rand, aber nicht durch M."
}
],
"bg": {
"aufgabe": "Welche dick gezeichneten Strecken sind ein Radius?",
"b": [
"von M nach rechts bis zur Kreislinie",
"von M nach oben bis zur Kreislinie",
"von M schräg nach links unten bis zur Kreislinie"
],
"g": [
{
"t": "von Rand zu Rand durch M",
"warum": "Das ist der Durchmesser."
},
{
"t": "von M nur bis zur halben Strecke zum Rand",
"warum": "Sie endet nicht an der Kreislinie."
},
{
"t": "von Rand zu Rand, an M vorbei",
"warum": "Sie geht nicht vom Mittelpunkt aus."
}
]
},
"bild": {
"svg": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Kreis mit Radius\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><circle cx=\"120\" cy=\"90\" r=\"70\" stroke-width=\"2\"/><line x1=\"120\" y1=\"90\" x2=\"190\" y2=\"90\" stroke-width=\"5\"/><circle cx=\"120\" cy=\"90\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><text x=\"112\" y=\"112\" fill=\"#000\" stroke=\"none\" font-size=\"16\" font-style=\"italic\">M<\/text><\/svg>",
"frage": "Wie heißt die dick gezeichnete Strecke?",
"antwort": "Radius",
"auch": [],
"zweifel": [],
"falsch": [
"Durchmesser",
"Kreislinie",
"Ursprung"
],
"nochmal": [
"r"
]
}
},
{
"id": "K04",
"kap": "S",
"kapitel": "Symmetrie und Koordinatensystem",
"thema": "Kreis",
"begriff": "Durchmesser",
"frage": "Was ist der Durchmesser?",
"muster": "Der Durchmesser d halbiert den Kreis. Er ist eine Strecke durch den Mittelpunkt von Rand zu Rand und doppelt so lang wie der Radius.",
"hinweis": "",
"m": [
"halbiert / halbieren / Hälfte / Hälften / Mittelpunkt / Mitte / Zentrum / doppelt / zweimal / 2 mal / 2x",
"Kreis / Rand / Radius / Strecke / Linie / durch den Mittelpunkt / durch die Mitte / durch M"
],
"m2": [],
"auch": [
"doppelter Radius",
"zweimal der Radius",
"2 Radien",
"zwei Radien",
"Strecke durch den Mittelpunkt",
"Linie durch die Mitte",
"halbiert den Kreis"
],
"zweifel": [
"halbe Radius",
"halber Radius",
"Mittelpunkt zum Rand",
"Mittelpunkt zur Kreislinie",
"Mitte zum Rand",
"Mittelpunkt bis zum Rand"
],
"verneinung_ok": [],
"eule_richtig": "Eine Strecke durch den Mittelpunkt von Rand zu Rand, doppelt so lang wie der Radius.",
"eule_falsch": [
"Der Abstand vom Mittelpunkt zur Kreislinie.",
"Der halbe Radius.",
"Die Länge der ganzen Kreislinie."
],
"loewe_text": "Der Durchmesser d [halbiert] den Kreis. Er ist [doppelt] so lang wie der [Radius].",
"loewe_ablenker": [
"halb",
"Umfang"
],
"skizze": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Kreis mit Durchmesser\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><circle cx=\"120\" cy=\"90\" r=\"70\" stroke-width=\"2\"/><line x1=\"50\" y1=\"90\" x2=\"190\" y2=\"90\" stroke-width=\"5\"/><circle cx=\"120\" cy=\"90\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><text x=\"112\" y=\"112\" fill=\"#000\" stroke=\"none\" font-size=\"16\" font-style=\"italic\">M<\/text><text x=\"80\" y=\"82\" fill=\"#000\" stroke=\"none\" font-size=\"20\" font-style=\"italic\">d<\/text><\/svg>",
"umkehr": {
"text": "Eine Strecke durch den Mittelpunkt von Rand zu Rand. Sie halbiert den Kreis und ist doppelt so lang wie der Radius. Wie heißt sie?",
"antwort": "Durchmesser",
"auch": [],
"zweifel": [],
"falsch": [
"Radius",
"Kreislinie",
"Streckensymmetrale"
],
"nochmal": [
"d"
]
},
"rf": [
{
"satz": "Der Durchmesser halbiert den Kreis.",
"stimmt": true,
"warum": "So steht es im Heft.",
"falsch": "Er geht nur vom Mittelpunkt zum Rand."
},
{
"satz": "Ist der Radius 4 cm lang, dann ist der Durchmesser 2 cm lang.",
"stimmt": false,
"warum": "Der Durchmesser ist doppelt so lang wie der Radius: 8 cm.",
"falsch": "Der Durchmesser ist gleich lang wie der Radius: 4 cm."
},
{
"satz": "Der Durchmesser geht durch den Mittelpunkt.",
"stimmt": true,
"warum": "Er verläuft von Rand zu Rand durch M.",
"falsch": "Er läuft am Rand entlang."
},
{
"satz": "Der Durchmesser ist der Abstand vom Mittelpunkt zur Kreislinie.",
"stimmt": false,
"warum": "Das ist der Radius.",
"falsch": "Das ist die Kreislinie."
}
],
"bg": {
"aufgabe": "Welche dick gezeichneten Strecken sind ein Durchmesser?",
"b": [
"waagrecht durch M von Rand zu Rand",
"senkrecht durch M von Rand zu Rand",
"schräg durch M von Rand zu Rand"
],
"g": [
{
"t": "von M zur Kreislinie",
"warum": "Das ist der Radius."
},
{
"t": "von Rand zu Rand, an M vorbei",
"warum": "Sie geht nicht durch den Mittelpunkt."
},
{
"t": "durch M, aber nur bis zur halben Strecke zum Rand",
"warum": "Sie reicht nicht von Rand zu Rand."
}
]
},
"bild": {
"svg": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Kreis mit Durchmesser\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><circle cx=\"120\" cy=\"90\" r=\"70\" stroke-width=\"2\"/><line x1=\"50\" y1=\"90\" x2=\"190\" y2=\"90\" stroke-width=\"5\"/><circle cx=\"120\" cy=\"90\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><text x=\"112\" y=\"112\" fill=\"#000\" stroke=\"none\" font-size=\"16\" font-style=\"italic\">M<\/text><\/svg>",
"frage": "Wie heißt die dick gezeichnete Strecke?",
"antwort": "Durchmesser",
"auch": [],
"zweifel": [],
"falsch": [
"Radius",
"Streckensymmetrale",
"x-Achse"
],
"nochmal": [
"d"
]
}
},
{
"id": "K05",
"kap": "S",
"kapitel": "Symmetrie und Koordinatensystem",
"thema": "Kreis",
"begriff": "konzentrisch",
"frage": "Wann sind Kreise konzentrisch?",
"muster": "Konzentrische Kreise besitzen denselben Mittelpunkt.",
"hinweis": "",
"m": [
"gleich / selbe / gemeinsam / einen / ein Mittelpunkt",
"Mittelpunkt / Mitte / Zentrum"
],
"m2": [],
"auch": [
"Kreise mit demselben Mittelpunkt",
"Kreise ineinander mit gleicher Mitte"
],
"zweifel": [
"Radius",
"gleich groß"
],
"verneinung_ok": [],
"eule_richtig": "Wenn sie denselben Mittelpunkt haben.",
"eule_falsch": [
"Wenn sie denselben Radius haben.",
"Wenn sie sich in genau einem Punkt berühren.",
"Wenn sie nebeneinander liegen."
],
"loewe_text": "Konzentrische Kreise besitzen [denselben] [Mittelpunkt].",
"loewe_ablenker": [
"Radius",
"verschiedenen"
],
"skizze": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"drei Kreise mit gemeinsamem Mittelpunkt\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><circle cx=\"120\" cy=\"90\" r=\"24\" stroke-width=\"2\"/><circle cx=\"120\" cy=\"90\" r=\"46\" stroke-width=\"2\"/><circle cx=\"120\" cy=\"90\" r=\"70\" stroke-width=\"2\"/><circle cx=\"120\" cy=\"90\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><text x=\"124\" y=\"106\" fill=\"#000\" stroke=\"none\" font-size=\"14\" font-style=\"italic\">M<\/text><\/svg>",
"umkehr": {
"text": "So nennt man Kreise, die denselben Mittelpunkt besitzen.",
"antwort": "konzentrisch",
"auch": [
"konzentrische Kreise"
],
"zweifel": [],
"falsch": [
"parallel",
"symmetrisch",
"teilerfremd"
],
"nochmal": []
},
"rf": [
{
"satz": "Konzentrische Kreise haben denselben Mittelpunkt.",
"stimmt": true,
"warum": "So steht es im Heft.",
"falsch": "Weil sie gleich groß sind."
},
{
"satz": "Konzentrische Kreise müssen gleich groß sein.",
"stimmt": false,
"warum": "Sie haben denselben Mittelpunkt, aber meist verschiedene Radien.",
"falsch": "Konzentrische Kreise müssen verschiedene Mittelpunkte haben."
},
{
"satz": "Die Ringe einer Zielscheibe sind konzentrische Kreise.",
"stimmt": true,
"warum": "Alle Ringe haben dieselbe Mitte.",
"falsch": "Alle Ringe sind gleich groß."
},
{
"satz": "Zwei gleich große Kreise, die nebeneinander liegen, sind konzentrisch.",
"stimmt": false,
"warum": "Ihre Mittelpunkte sind verschieden.",
"falsch": "Konzentrische Kreise müssen sich schneiden."
}
],
"bg": {
"aufgabe": "Wo sind die Kreise konzentrisch?",
"b": [
"Zielscheibe",
"zwei Kreise um denselben Punkt M, r = 2 cm und r = 3 cm",
"drei Kreise um denselben Punkt M"
],
"g": [
{
"t": "zwei gleich große Kreise nebeneinander",
"warum": "Sie haben verschiedene Mittelpunkte."
},
{
"t": "kleiner Kreis im großen, aber nicht in der Mitte",
"warum": "Die Mittelpunkte sind verschieden."
},
{
"t": "fünf Ringe, die sich überschneiden",
"warum": "Jeder Ring hat einen eigenen Mittelpunkt."
}
]
},
"bild": {
"svg": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"drei Kreise mit gemeinsamem Mittelpunkt\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><circle cx=\"120\" cy=\"90\" r=\"24\" stroke-width=\"2\"/><circle cx=\"120\" cy=\"90\" r=\"46\" stroke-width=\"2\"/><circle cx=\"120\" cy=\"90\" r=\"70\" stroke-width=\"2\"/><circle cx=\"120\" cy=\"90\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><text x=\"124\" y=\"106\" fill=\"#000\" stroke=\"none\" font-size=\"14\" font-style=\"italic\">M<\/text><\/svg>",
"frage": "Wie nennt man diese Kreise?",
"antwort": "konzentrisch",
"auch": [
"konzentrische Kreise"
],
"zweifel": [],
"falsch": [
"parallel",
"symmetrisch",
"teilerfremd"
],
"nochmal": []
}
},
{
"id": "S01",
"kap": "S",
"kapitel": "Symmetrie und Koordinatensystem",
"thema": "Symmetrie",
"begriff": "Streckensymmetrale",
"frage": "Was ist die Streckensymmetrale einer Strecke AB?",
"muster": "Auf der Streckensymmetrale s_AB der Strecke AB liegen alle Punkte, die von den Endpunkten A und B gleich weit entfernt sind.",
"hinweis": "",
"m": [
"gleich weit / gleichen Abstand / gleich entfernt / gleicher Abstand / gleich lang / gleiche Entfernung / selben Abstand",
"Endpunkt / A B / Enden / A und B"
],
"m2": [
"normal / senkrecht / rechten Winkel / 90 / rechtwinklig",
"Mitte / halbiert / Mittelpunkt / halbieren"
],
"auch": [
"Gerade, die normal durch die Mitte der Strecke geht",
"halbiert die Strecke im rechten Winkel"
],
"zweifel": [
"parallel"
],
"verneinung_ok": [],
"eule_richtig": "Alle Punkte, die von den Endpunkten A und B gleich weit entfernt sind.",
"eule_falsch": [
"Alle Punkte, die vom Mittelpunkt gleich weit entfernt sind.",
"Die Strecke zwischen A und B.",
"Eine Gerade, die parallel zur Strecke AB liegt."
],
"loewe_text": "Auf der Streckensymmetrale der Strecke AB liegen alle Punkte, die von den [Endpunkten] A und B [gleich] weit entfernt sind.",
"loewe_ablenker": [
"Mittelpunkt",
"verschieden"
],
"skizze": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Strecke AB mit Streckensymmetrale\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><line x1=\"40\" y1=\"135\" x2=\"200\" y2=\"135\" stroke-width=\"2\"/><circle cx=\"40\" cy=\"135\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><circle cx=\"200\" cy=\"135\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><text x=\"28\" y=\"158\" fill=\"#000\" stroke=\"none\" font-size=\"18\">A<\/text><text x=\"198\" y=\"158\" fill=\"#000\" stroke=\"none\" font-size=\"18\">B<\/text><line x1=\"120\" y1=\"12\" x2=\"120\" y2=\"172\" stroke-width=\"4.5\"/><path d=\"M120 125 h10 v10\" stroke-width=\"1.6\"/><circle cx=\"120\" cy=\"40\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><text x=\"128\" y=\"36\" fill=\"#000\" stroke=\"none\" font-size=\"18\">P<\/text><line x1=\"120\" y1=\"40\" x2=\"40\" y2=\"135\" stroke-width=\"1.8\" stroke-dasharray=\"6 5\"/><line x1=\"120\" y1=\"40\" x2=\"200\" y2=\"135\" stroke-width=\"1.8\" stroke-dasharray=\"6 5\"/><text x=\"128\" y=\"172\" fill=\"#000\" stroke=\"none\" font-size=\"20\" font-style=\"italic\">s<\/text><text x=\"138\" y=\"177\" fill=\"#000\" stroke=\"none\" font-size=\"11\">AB<\/text><\/svg>",
"umkehr": {
"text": "Auf ihr liegen alle Punkte, die von den Endpunkten A und B einer Strecke gleich weit entfernt sind. Wie heißt sie?",
"antwort": "Streckensymmetrale",
"auch": [
"Symmetrale"
],
"zweifel": [
"Mittelsenkrechte",
"Symmetrieachse"
],
"falsch": [
"Durchmesser",
"x-Achse",
"Kreislinie"
],
"nochmal": []
},
"rf": [
{
"satz": "Jeder Punkt der Streckensymmetrale von AB ist von A und B gleich weit entfernt.",
"stimmt": true,
"warum": "So steht es im Heft.",
"falsch": "Weil sie parallel zu AB liegt."
},
{
"satz": "Die Streckensymmetrale steht normal auf die Strecke AB.",
"stimmt": true,
"warum": "Sie geht im rechten Winkel durch die Mitte von AB.",
"falsch": "Sie geht durch den Punkt A."
},
{
"satz": "Die Streckensymmetrale ist parallel zur Strecke AB.",
"stimmt": false,
"warum": "Sie steht normal auf AB.",
"falsch": "Sie liegt genau auf der Strecke AB."
},
{
"satz": "Die Streckensymmetrale von AB geht durch den Punkt A.",
"stimmt": false,
"warum": "A ist von B weiter entfernt als von A. Die Streckensymmetrale geht durch die Mitte von AB.",
"falsch": "Sie geht durch A und durch B."
}
],
"bg": {
"aufgabe": "Die Strecke AB ist 6 cm lang. Welche Punkte liegen auf ihrer Streckensymmetrale?",
"b": [
"die Mitte von AB",
"ein Punkt, der von A und von B je 4 cm entfernt ist",
"ein Punkt, der von A und von B je 10 cm entfernt ist"
],
"g": [
{
"t": "der Punkt A",
"warum": "A ist von A 0 cm und von B 6 cm entfernt."
},
{
"t": "ein Punkt, der von A 2 cm und von B 4 cm entfernt ist",
"warum": "Die beiden Abstände sind verschieden."
},
{
"t": "ein Punkt auf der Verlängerung von AB über B hinaus",
"warum": "Er ist näher bei B als bei A."
}
]
},
"bild": {
"svg": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Strecke AB mit Streckensymmetrale\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><line x1=\"40\" y1=\"135\" x2=\"200\" y2=\"135\" stroke-width=\"2\"/><circle cx=\"40\" cy=\"135\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><circle cx=\"200\" cy=\"135\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><text x=\"28\" y=\"158\" fill=\"#000\" stroke=\"none\" font-size=\"18\">A<\/text><text x=\"198\" y=\"158\" fill=\"#000\" stroke=\"none\" font-size=\"18\">B<\/text><line x1=\"120\" y1=\"12\" x2=\"120\" y2=\"172\" stroke-width=\"4.5\"/><path d=\"M120 125 h10 v10\" stroke-width=\"1.6\"/><circle cx=\"120\" cy=\"40\" r=\"3.5\" fill=\"#000\" stroke=\"none\"/><text x=\"128\" y=\"36\" fill=\"#000\" stroke=\"none\" font-size=\"18\">P<\/text><line x1=\"120\" y1=\"40\" x2=\"40\" y2=\"135\" stroke-width=\"1.8\" stroke-dasharray=\"6 5\"/><line x1=\"120\" y1=\"40\" x2=\"200\" y2=\"135\" stroke-width=\"1.8\" stroke-dasharray=\"6 5\"/><\/svg>",
"frage": "Wie heißt die dick gezeichnete Gerade?",
"antwort": "Streckensymmetrale",
"auch": [
"Symmetrale"
],
"zweifel": [
"Mittelsenkrechte",
"Symmetrieachse"
],
"falsch": [
"Durchmesser",
"Radius",
"y-Achse"
],
"nochmal": []
}
},
{
"id": "KS01",
"kap": "S",
"kapitel": "Symmetrie und Koordinatensystem",
"thema": "Koordinatensystem",
"begriff": "Koordinatensystem",
"frage": "Was ist ein Koordinatensystem?",
"muster": "Zwei Zahlenstrahlen (Koordinatenachsen), die aufeinander normal stehen und denselben Anfangspunkt (Ursprung) haben. Damit kann man die Lage eines Punktes eindeutig festlegen.",
"hinweis": "",
"m": [
"zwei / 2 / Achsen / Zahlenstrahlen / x Achse / y Achse",
"normal / senkrecht / rechten Winkel / 90 / rechtwinklig",
"Ursprung / Anfangspunkt / schneiden / kreuzen / gleichen Punkt / Lage / Punkt"
],
"m2": [
"Achse / Zahlenstrahl",
"Lage / Position / Koordinaten / Punkte einzeichnen / Punkte eintragen / Punkte angeben / wo ein Punkt"
],
"auch": [
"zwei Achsen, mit denen man die Lage von Punkten angeben kann"
],
"zweifel": [
"parallel"
],
"verneinung_ok": [],
"eule_richtig": "Zwei Zahlenstrahlen, die normal aufeinander stehen und denselben Anfangspunkt haben.",
"eule_falsch": [
"Zwei Zahlenstrahlen, die parallel zueinander liegen.",
"Ein einzelner Zahlenstrahl mit Pfeil.",
"Ein Netz aus Kästchen ohne Zahlen."
],
"loewe_text": "Ein Koordinatensystem besteht aus zwei [Zahlenstrahlen], die aufeinander [normal] stehen und denselben Anfangspunkt ([Ursprung]) haben.",
"loewe_ablenker": [
"parallel",
"Endpunkt"
],
"skizze": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Koordinatensystem\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><line x1=\"34\" y1=\"150\" x2=\"232.0\" y2=\"150\" stroke-width=\"2.5\"/><path d=\"M223.0 154.3 L232.0 150 L223.0 145.7\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"34\" y1=\"150\" x2=\"34\" y2=\"18.0\" stroke-width=\"2.5\"/><path d=\"M38.3 27.0 L34 18.0 L29.7 27.0\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"64\" y1=\"146\" x2=\"64\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"60\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"94\" y1=\"146\" x2=\"94\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"90\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"124\" y1=\"146\" x2=\"124\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"120\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"154\" y1=\"146\" x2=\"154\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"150\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><line x1=\"184\" y1=\"146\" x2=\"184\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"180\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">5<\/text><line x1=\"214\" y1=\"146\" x2=\"214\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"210\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">6<\/text><line x1=\"30\" y1=\"120\" x2=\"38\" y2=\"120\" stroke-width=\"1.5\"/><text x=\"17\" y=\"125\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"30\" y1=\"90\" x2=\"38\" y2=\"90\" stroke-width=\"1.5\"/><text x=\"17\" y=\"95\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"30\" y1=\"60\" x2=\"38\" y2=\"60\" stroke-width=\"1.5\"/><text x=\"17\" y=\"65\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"30\" y1=\"30\" x2=\"38\" y2=\"30\" stroke-width=\"1.5\"/><text x=\"17\" y=\"35\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><text x=\"20\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">0<\/text><text x=\"230.0\" y=\"172\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">x<\/text><text x=\"44\" y=\"22.0\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">y<\/text><\/svg>",
"umkehr": {
"text": "Zwei Zahlenstrahlen, die aufeinander normal stehen und denselben Anfangspunkt haben. Damit kann man die Lage eines Punktes eindeutig festlegen. Wie heißt das Ganze?",
"antwort": "Koordinatensystem",
"auch": [],
"zweifel": [
"Koordinatenachsen",
"Achsen"
],
"falsch": [
"Zahlenstrahl",
"Streckensymmetrale",
"Ursprung"
],
"nochmal": []
},
"rf": [
{
"satz": "Ein Koordinatensystem besteht aus zwei Zahlenstrahlen.",
"stimmt": true,
"warum": "Sie heißen Koordinatenachsen.",
"falsch": "Sie heißen Kreislinien."
},
{
"satz": "Die beiden Achsen stehen aufeinander normal.",
"stimmt": true,
"warum": "Sie bilden einen rechten Winkel.",
"falsch": "Sie liegen parallel nebeneinander."
},
{
"satz": "Die beiden Achsen sind parallel.",
"stimmt": false,
"warum": "Sie stehen aufeinander normal.",
"falsch": "Sie liegen übereinander auf derselben Linie."
},
{
"satz": "Die beiden Achsen haben verschiedene Anfangspunkte.",
"stimmt": false,
"warum": "Sie haben denselben Anfangspunkt, den Ursprung.",
"falsch": "Die x-Achse beginnt bei 0, die y-Achse bei 1."
}
],
"bg": {
"aufgabe": "Welche Bilder zeigen ein Koordinatensystem?",
"b": [
"zwei Zahlenstrahlen, normal aufeinander, gemeinsamer Anfangspunkt 0",
"dasselbe mit dem Punkt P(3|2)",
"dasselbe, Achsen mit x und y beschriftet"
],
"g": [
{
"t": "zwei parallele Zahlenstrahlen",
"warum": "Die Achsen müssen aufeinander normal stehen."
},
{
"t": "ein einzelner Zahlenstrahl",
"warum": "Es braucht zwei Achsen."
},
{
"t": "zwei Zahlenstrahlen, die sich schräg schneiden",
"warum": "Sie stehen nicht normal aufeinander."
}
]
},
"bild": {
"svg": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Koordinatensystem\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><line x1=\"34\" y1=\"150\" x2=\"232.0\" y2=\"150\" stroke-width=\"2.5\"/><path d=\"M223.0 154.3 L232.0 150 L223.0 145.7\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"34\" y1=\"150\" x2=\"34\" y2=\"18.0\" stroke-width=\"2.5\"/><path d=\"M38.3 27.0 L34 18.0 L29.7 27.0\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"64\" y1=\"146\" x2=\"64\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"60\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"94\" y1=\"146\" x2=\"94\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"90\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"124\" y1=\"146\" x2=\"124\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"120\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"154\" y1=\"146\" x2=\"154\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"150\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><line x1=\"184\" y1=\"146\" x2=\"184\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"180\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">5<\/text><line x1=\"214\" y1=\"146\" x2=\"214\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"210\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">6<\/text><line x1=\"30\" y1=\"120\" x2=\"38\" y2=\"120\" stroke-width=\"1.5\"/><text x=\"17\" y=\"125\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"30\" y1=\"90\" x2=\"38\" y2=\"90\" stroke-width=\"1.5\"/><text x=\"17\" y=\"95\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"30\" y1=\"60\" x2=\"38\" y2=\"60\" stroke-width=\"1.5\"/><text x=\"17\" y=\"65\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"30\" y1=\"30\" x2=\"38\" y2=\"30\" stroke-width=\"1.5\"/><text x=\"17\" y=\"35\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><text x=\"20\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">0<\/text><text x=\"230.0\" y=\"172\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">x<\/text><text x=\"44\" y=\"22.0\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">y<\/text><\/svg>",
"frage": "Wie heißt das Ganze?",
"antwort": "Koordinatensystem",
"auch": [],
"zweifel": [
"Koordinatenachsen",
"Achsen"
],
"falsch": [
"Zahlenstrahl",
"Streckensymmetrale",
"Kreis"
],
"nochmal": []
}
},
{
"id": "KS02",
"kap": "S",
"kapitel": "Symmetrie und Koordinatensystem",
"thema": "Koordinatensystem",
"begriff": "Ursprung",
"frage": "Was ist der Ursprung im Koordinatensystem?",
"muster": "Der Ursprung ist der gemeinsame Anfangspunkt (0|0) der Zahlenstrahlen (Achsen).",
"hinweis": "",
"m": [
"0 0 / Nullpunkt / Null / 0 / Anfangspunkt / Anfang / Start / Beginn",
"Achse / Zahlenstrahl / schneiden / treffen / kreuzen / gemeinsam / Koordinatensystem"
],
"m2": [
"schneiden / kreuzen / treffen / Schnittpunkt / Kreuzung / berühren",
"Achse / Zahlenstrahl / x / y"
],
"auch": [
"0 0",
"Schnittpunkt der Achsen",
"Nullpunkt"
],
"zweifel": [
"Mittelpunkt eines Kreises"
],
"verneinung_ok": [],
"eule_richtig": "Der gemeinsame Anfangspunkt (0|0) der Achsen.",
"eule_falsch": [
"Der Punkt (1|1).",
"Das Ende der x-Achse.",
"Der Mittelpunkt eines Kreises."
],
"loewe_text": "Der Ursprung ist der gemeinsame [Anfangspunkt] (0|0) der [Zahlenstrahlen].",
"loewe_ablenker": [
"Endpunkt",
"Mittelpunkt"
],
"skizze": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Koordinatensystem\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><line x1=\"34\" y1=\"150\" x2=\"232.0\" y2=\"150\" stroke-width=\"2.5\"/><path d=\"M223.0 154.3 L232.0 150 L223.0 145.7\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"34\" y1=\"150\" x2=\"34\" y2=\"18.0\" stroke-width=\"2.5\"/><path d=\"M38.3 27.0 L34 18.0 L29.7 27.0\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"64\" y1=\"146\" x2=\"64\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"60\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"94\" y1=\"146\" x2=\"94\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"90\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"124\" y1=\"146\" x2=\"124\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"120\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"154\" y1=\"146\" x2=\"154\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"150\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><line x1=\"184\" y1=\"146\" x2=\"184\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"180\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">5<\/text><line x1=\"214\" y1=\"146\" x2=\"214\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"210\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">6<\/text><line x1=\"30\" y1=\"120\" x2=\"38\" y2=\"120\" stroke-width=\"1.5\"/><text x=\"17\" y=\"125\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"30\" y1=\"90\" x2=\"38\" y2=\"90\" stroke-width=\"1.5\"/><text x=\"17\" y=\"95\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"30\" y1=\"60\" x2=\"38\" y2=\"60\" stroke-width=\"1.5\"/><text x=\"17\" y=\"65\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"30\" y1=\"30\" x2=\"38\" y2=\"30\" stroke-width=\"1.5\"/><text x=\"17\" y=\"35\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><text x=\"20\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">0<\/text><text x=\"230.0\" y=\"172\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">x<\/text><text x=\"44\" y=\"22.0\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">y<\/text><circle cx=\"34\" cy=\"150\" r=\"6\" fill=\"#000\" stroke=\"none\"/><line x1=\"104\" y1=\"75\" x2=\"43\" y2=\"141\" stroke-width=\"2.5\"/><path d=\"M45.9 131.4 L43 141 L52.3 137.3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"106\" y=\"70\" fill=\"#000\" stroke=\"none\" font-size=\"14\">Ursprung<\/text><\/svg>",
"umkehr": {
"text": "Der gemeinsame Anfangspunkt (0|0) der Zahlenstrahlen im Koordinatensystem. Wie heißt er?",
"antwort": "Ursprung",
"auch": [
"Nullpunkt"
],
"zweifel": [
"Anfangspunkt"
],
"falsch": [
"Mittelpunkt",
"Endpunkt",
"x-Achse"
],
"nochmal": []
},
"rf": [
{
"satz": "Der Ursprung hat die Koordinaten (0|0).",
"stimmt": true,
"warum": "Er ist der gemeinsame Anfangspunkt der Achsen.",
"falsch": "Er ist der Endpunkt der x-Achse."
},
{
"satz": "Im Ursprung schneiden sich die x-Achse und die y-Achse.",
"stimmt": true,
"warum": "Beide Achsen beginnen dort.",
"falsch": "Der Ursprung ist der Mittelpunkt eines Kreises."
},
{
"satz": "Der Ursprung hat die Koordinaten (1|1).",
"stimmt": false,
"warum": "Der Ursprung ist (0|0).",
"falsch": "Der Ursprung ist (0|1)."
},
{
"satz": "Der Ursprung liegt am Ende der x-Achse.",
"stimmt": false,
"warum": "Er ist der Anfangspunkt beider Achsen.",
"falsch": "Er liegt am Ende der y-Achse."
}
],
"bg": {
"aufgabe": "Welche Angaben beschreiben den Ursprung?",
"b": [
"der Punkt (0|0)",
"der Schnittpunkt von x-Achse und y-Achse",
"der gemeinsame Anfangspunkt der Achsen"
],
"g": [
{
"t": "der Punkt (1|1)",
"warum": "Der Ursprung hat die Koordinaten (0|0)."
},
{
"t": "der Punkt (0|3)",
"warum": "Er liegt auf der y-Achse, aber nicht am Anfang."
},
{
"t": "das Ende der x-Achse",
"warum": "Der Ursprung ist der Anfang, nicht das Ende."
}
]
},
"bild": {
"svg": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Koordinatensystem\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><line x1=\"34\" y1=\"150\" x2=\"232.0\" y2=\"150\" stroke-width=\"2.5\"/><path d=\"M223.0 154.3 L232.0 150 L223.0 145.7\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"34\" y1=\"150\" x2=\"34\" y2=\"18.0\" stroke-width=\"2.5\"/><path d=\"M38.3 27.0 L34 18.0 L29.7 27.0\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"64\" y1=\"146\" x2=\"64\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"60\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"94\" y1=\"146\" x2=\"94\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"90\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"124\" y1=\"146\" x2=\"124\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"120\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"154\" y1=\"146\" x2=\"154\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"150\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><line x1=\"184\" y1=\"146\" x2=\"184\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"180\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">5<\/text><line x1=\"214\" y1=\"146\" x2=\"214\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"210\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">6<\/text><line x1=\"30\" y1=\"120\" x2=\"38\" y2=\"120\" stroke-width=\"1.5\"/><text x=\"17\" y=\"125\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"30\" y1=\"90\" x2=\"38\" y2=\"90\" stroke-width=\"1.5\"/><text x=\"17\" y=\"95\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"30\" y1=\"60\" x2=\"38\" y2=\"60\" stroke-width=\"1.5\"/><text x=\"17\" y=\"65\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"30\" y1=\"30\" x2=\"38\" y2=\"30\" stroke-width=\"1.5\"/><text x=\"17\" y=\"35\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><text x=\"20\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">0<\/text><text x=\"230.0\" y=\"172\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">x<\/text><text x=\"44\" y=\"22.0\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">y<\/text><circle cx=\"34\" cy=\"150\" r=\"6\" fill=\"#000\" stroke=\"none\"/><line x1=\"104\" y1=\"75\" x2=\"43\" y2=\"141\" stroke-width=\"2.5\"/><path d=\"M45.9 131.4 L43 141 L52.3 137.3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><\/svg>",
"frage": "Wie heißt der markierte Punkt?",
"antwort": "Ursprung",
"auch": [
"Nullpunkt"
],
"zweifel": [
"Anfangspunkt",
"Schnittpunkt"
],
"falsch": [
"Mittelpunkt",
"Endpunkt",
"x-Achse"
],
"nochmal": []
}
},
{
"id": "KS03",
"kap": "S",
"kapitel": "Symmetrie und Koordinatensystem",
"thema": "Koordinatensystem",
"begriff": "x-Achse",
"frage": "Was ist die x-Achse?",
"muster": "Die x-Achse ist die waagrechte Achse, die 1. Achse.",
"hinweis": "Merkhilfe im Heft: x kommt vor y im Alphabet.",
"m": [
"waagrecht / waagerecht / horizontal / liegend / quer / erste / 1 / links nach rechts / seitlich / nach rechts"
],
"m2": [],
"auch": [],
"zweifel": [
"senkrecht",
"vertikal",
"zweite"
],
"verneinung_ok": [],
"eule_richtig": "Die waagrechte Achse (1. Achse).",
"eule_falsch": [
"Die senkrechte Achse (2. Achse).",
"Der Punkt, an dem sich die Achsen schneiden.",
"Eine schräge Linie durch den Ursprung."
],
"loewe_text": "Die x-Achse ist die [waagrechte] Achse, die [1.] Achse.",
"loewe_ablenker": [
"senkrechte",
"2."
],
"skizze": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Koordinatensystem\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><line x1=\"34\" y1=\"150\" x2=\"232.0\" y2=\"150\" stroke-width=\"4.5\"/><path d=\"M223.0 154.3 L232.0 150 L223.0 145.7\" stroke-width=\"4.5\" stroke-linejoin=\"round\"/><line x1=\"34\" y1=\"150\" x2=\"34\" y2=\"18.0\" stroke-width=\"2.5\"/><path d=\"M38.3 27.0 L34 18.0 L29.7 27.0\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"64\" y1=\"146\" x2=\"64\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"60\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"94\" y1=\"146\" x2=\"94\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"90\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"124\" y1=\"146\" x2=\"124\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"120\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"154\" y1=\"146\" x2=\"154\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"150\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><line x1=\"184\" y1=\"146\" x2=\"184\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"180\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">5<\/text><line x1=\"214\" y1=\"146\" x2=\"214\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"210\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">6<\/text><line x1=\"30\" y1=\"120\" x2=\"38\" y2=\"120\" stroke-width=\"1.5\"/><text x=\"17\" y=\"125\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"30\" y1=\"90\" x2=\"38\" y2=\"90\" stroke-width=\"1.5\"/><text x=\"17\" y=\"95\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"30\" y1=\"60\" x2=\"38\" y2=\"60\" stroke-width=\"1.5\"/><text x=\"17\" y=\"65\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"30\" y1=\"30\" x2=\"38\" y2=\"30\" stroke-width=\"1.5\"/><text x=\"17\" y=\"35\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><text x=\"20\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">0<\/text><text x=\"230.0\" y=\"172\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">x<\/text><text x=\"44\" y=\"22.0\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">y<\/text><\/svg>",
"umkehr": {
"text": "Die waagrechte Achse im Koordinatensystem, die 1. Achse. Wie heißt sie?",
"antwort": "x-Achse",
"auch": [
"1. Achse",
"erste Achse"
],
"zweifel": [],
"falsch": [
"y-Achse",
"Ursprung",
"Zahlenpaar"
],
"nochmal": [
"x"
]
},
"rf": [
{
"satz": "Die x-Achse ist die waagrechte Achse.",
"stimmt": true,
"warum": "So steht es im Heft.",
"falsch": "Weil x die 2. Achse ist."
},
{
"satz": "Die x-Achse ist die 2. Achse.",
"stimmt": false,
"warum": "x kommt im Alphabet vor y. Die x-Achse ist die 1. Achse.",
"falsch": "Die x-Achse ist die 3. Achse."
},
{
"satz": "Der Punkt (5|0) liegt auf der x-Achse.",
"stimmt": true,
"warum": "Seine y-Koordinate ist 0.",
"falsch": "Seine x-Koordinate ist 0."
},
{
"satz": "Der Punkt (0|5) liegt auf der x-Achse.",
"stimmt": false,
"warum": "Seine x-Koordinate ist 0, er liegt auf der y-Achse.",
"falsch": "Er liegt im Ursprung."
}
],
"bg": {
"aufgabe": "Welche Punkte liegen auf der x-Achse?",
"b": [
"(4|0)",
"(1|0)",
"(6|0)"
],
"g": [
{
"t": "(0|4)",
"warum": "Er liegt auf der y-Achse."
},
{
"t": "(2|2)",
"warum": "Seine y-Koordinate ist nicht 0."
},
{
"t": "(3|1)",
"warum": "Seine y-Koordinate ist nicht 0."
}
]
},
"bild": {
"svg": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Koordinatensystem\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><line x1=\"34\" y1=\"150\" x2=\"232.0\" y2=\"150\" stroke-width=\"4.5\"/><path d=\"M223.0 154.3 L232.0 150 L223.0 145.7\" stroke-width=\"4.5\" stroke-linejoin=\"round\"/><line x1=\"34\" y1=\"150\" x2=\"34\" y2=\"18.0\" stroke-width=\"2.5\"/><path d=\"M38.3 27.0 L34 18.0 L29.7 27.0\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"64\" y1=\"146\" x2=\"64\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"60\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"94\" y1=\"146\" x2=\"94\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"90\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"124\" y1=\"146\" x2=\"124\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"120\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"154\" y1=\"146\" x2=\"154\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"150\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><line x1=\"184\" y1=\"146\" x2=\"184\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"180\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">5<\/text><line x1=\"214\" y1=\"146\" x2=\"214\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"210\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">6<\/text><line x1=\"30\" y1=\"120\" x2=\"38\" y2=\"120\" stroke-width=\"1.5\"/><text x=\"17\" y=\"125\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"30\" y1=\"90\" x2=\"38\" y2=\"90\" stroke-width=\"1.5\"/><text x=\"17\" y=\"95\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"30\" y1=\"60\" x2=\"38\" y2=\"60\" stroke-width=\"1.5\"/><text x=\"17\" y=\"65\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"30\" y1=\"30\" x2=\"38\" y2=\"30\" stroke-width=\"1.5\"/><text x=\"17\" y=\"35\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><text x=\"20\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">0<\/text><\/svg>",
"frage": "Wie heißt die dick gezeichnete Achse?",
"antwort": "x-Achse",
"auch": [
"1. Achse",
"erste Achse"
],
"zweifel": [],
"falsch": [
"y-Achse",
"Ursprung",
"Durchmesser"
],
"nochmal": [
"x"
]
}
},
{
"id": "KS04",
"kap": "S",
"kapitel": "Symmetrie und Koordinatensystem",
"thema": "Koordinatensystem",
"begriff": "y-Achse",
"frage": "Was ist die y-Achse?",
"muster": "Die y-Achse ist die senkrechte Achse, die 2. Achse.",
"hinweis": "",
"m": [
"senkrecht / vertikal / hoch / stehend / zweite / 2 / oben nach unten / unten nach oben / aufrecht / rauf / nach oben / aufwärts"
],
"m2": [],
"auch": [],
"zweifel": [
"waagrecht",
"waagerecht",
"horizontal",
"erste"
],
"verneinung_ok": [],
"eule_richtig": "Die senkrechte Achse (2. Achse).",
"eule_falsch": [
"Die waagrechte Achse (1. Achse).",
"Der Punkt, an dem sich die Achsen schneiden.",
"Eine schräge Linie durch den Ursprung."
],
"loewe_text": "Die y-Achse ist die [senkrechte] Achse, die [2.] Achse.",
"loewe_ablenker": [
"waagrechte",
"1."
],
"skizze": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Koordinatensystem\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><line x1=\"34\" y1=\"150\" x2=\"232.0\" y2=\"150\" stroke-width=\"2.5\"/><path d=\"M223.0 154.3 L232.0 150 L223.0 145.7\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"34\" y1=\"150\" x2=\"34\" y2=\"18.0\" stroke-width=\"4.5\"/><path d=\"M38.3 27.0 L34 18.0 L29.7 27.0\" stroke-width=\"4.5\" stroke-linejoin=\"round\"/><line x1=\"64\" y1=\"146\" x2=\"64\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"60\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"94\" y1=\"146\" x2=\"94\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"90\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"124\" y1=\"146\" x2=\"124\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"120\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"154\" y1=\"146\" x2=\"154\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"150\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><line x1=\"184\" y1=\"146\" x2=\"184\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"180\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">5<\/text><line x1=\"214\" y1=\"146\" x2=\"214\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"210\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">6<\/text><line x1=\"30\" y1=\"120\" x2=\"38\" y2=\"120\" stroke-width=\"1.5\"/><text x=\"17\" y=\"125\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"30\" y1=\"90\" x2=\"38\" y2=\"90\" stroke-width=\"1.5\"/><text x=\"17\" y=\"95\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"30\" y1=\"60\" x2=\"38\" y2=\"60\" stroke-width=\"1.5\"/><text x=\"17\" y=\"65\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"30\" y1=\"30\" x2=\"38\" y2=\"30\" stroke-width=\"1.5\"/><text x=\"17\" y=\"35\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><text x=\"20\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">0<\/text><text x=\"230.0\" y=\"172\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">x<\/text><text x=\"44\" y=\"22.0\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">y<\/text><\/svg>",
"umkehr": {
"text": "Die senkrechte Achse im Koordinatensystem, die 2. Achse. Wie heißt sie?",
"antwort": "y-Achse",
"auch": [
"2. Achse",
"zweite Achse"
],
"zweifel": [],
"falsch": [
"x-Achse",
"Ursprung",
"Streckensymmetrale"
],
"nochmal": [
"y"
]
},
"rf": [
{
"satz": "Die y-Achse ist die senkrechte Achse.",
"stimmt": true,
"warum": "So steht es im Heft.",
"falsch": "Weil y im Alphabet vor x kommt."
},
{
"satz": "Die y-Achse ist die 1. Achse.",
"stimmt": false,
"warum": "x kommt im Alphabet vor y. Die y-Achse ist die 2. Achse.",
"falsch": "Die y-Achse ist waagrecht."
},
{
"satz": "Der Punkt (0|3) liegt auf der y-Achse.",
"stimmt": true,
"warum": "Seine x-Koordinate ist 0.",
"falsch": "Seine y-Koordinate ist 0."
},
{
"satz": "Der Punkt (3|0) liegt auf der y-Achse.",
"stimmt": false,
"warum": "Seine y-Koordinate ist 0, er liegt auf der x-Achse.",
"falsch": "Seine x-Koordinate ist 0."
}
],
"bg": {
"aufgabe": "Welche Punkte liegen auf der y-Achse?",
"b": [
"(0|2)",
"(0|5)",
"(0|1)"
],
"g": [
{
"t": "(2|0)",
"warum": "Er liegt auf der x-Achse."
},
{
"t": "(3|3)",
"warum": "Seine x-Koordinate ist nicht 0."
},
{
"t": "(1|4)",
"warum": "Seine x-Koordinate ist nicht 0."
}
]
},
"bild": {
"svg": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Koordinatensystem\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><line x1=\"34\" y1=\"150\" x2=\"232.0\" y2=\"150\" stroke-width=\"2.5\"/><path d=\"M223.0 154.3 L232.0 150 L223.0 145.7\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"34\" y1=\"150\" x2=\"34\" y2=\"18.0\" stroke-width=\"4.5\"/><path d=\"M38.3 27.0 L34 18.0 L29.7 27.0\" stroke-width=\"4.5\" stroke-linejoin=\"round\"/><line x1=\"64\" y1=\"146\" x2=\"64\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"60\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"94\" y1=\"146\" x2=\"94\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"90\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"124\" y1=\"146\" x2=\"124\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"120\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"154\" y1=\"146\" x2=\"154\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"150\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><line x1=\"184\" y1=\"146\" x2=\"184\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"180\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">5<\/text><line x1=\"214\" y1=\"146\" x2=\"214\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"210\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">6<\/text><line x1=\"30\" y1=\"120\" x2=\"38\" y2=\"120\" stroke-width=\"1.5\"/><text x=\"17\" y=\"125\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"30\" y1=\"90\" x2=\"38\" y2=\"90\" stroke-width=\"1.5\"/><text x=\"17\" y=\"95\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"30\" y1=\"60\" x2=\"38\" y2=\"60\" stroke-width=\"1.5\"/><text x=\"17\" y=\"65\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"30\" y1=\"30\" x2=\"38\" y2=\"30\" stroke-width=\"1.5\"/><text x=\"17\" y=\"35\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><text x=\"20\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">0<\/text><\/svg>",
"frage": "Wie heißt die dick gezeichnete Achse?",
"antwort": "y-Achse",
"auch": [
"2. Achse",
"zweite Achse"
],
"zweifel": [],
"falsch": [
"x-Achse",
"Ursprung",
"Streckensymmetrale"
],
"nochmal": [
"y"
]
}
},
{
"id": "KS05",
"kap": "S",
"kapitel": "Symmetrie und Koordinatensystem",
"thema": "Koordinatensystem",
"begriff": "Lage eines Punktes",
"frage": "Wodurch ist die Lage eines Punktes im Koordinatensystem festgelegt?",
"muster": "Die Lage eines Punktes ist durch seine beiden Koordinaten (ein Zahlenpaar) eindeutig bestimmt, z. B. P(3|2).",
"hinweis": "",
"m": [
"Koordinate / Zahlenpaar / x und y / x y / zwei Zahlen / 2 Zahlen / x Wert / x Koordinate"
],
"m2": [],
"auch": [
"zuerst x, dann y",
"mit zwei Zahlen, x und y"
],
"zweifel": [],
"verneinung_ok": [],
"eule_richtig": "Durch seine beiden Koordinaten, ein Zahlenpaar wie P(3|2).",
"eule_falsch": [
"Durch seinen Abstand zum Ursprung.",
"Nur durch seine x-Koordinate.",
"Durch die Nummer des Kästchens."
],
"loewe_text": "Die Lage eines Punktes ist durch seine beiden [Koordinaten] (ein [Zahlenpaar]) eindeutig bestimmt, z. B. P(3|2).",
"loewe_ablenker": [
"Achsen",
"Abstand"
],
"skizze": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Koordinatensystem\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><line x1=\"34\" y1=\"150\" x2=\"232.0\" y2=\"150\" stroke-width=\"2.5\"/><path d=\"M223.0 154.3 L232.0 150 L223.0 145.7\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"34\" y1=\"150\" x2=\"34\" y2=\"18.0\" stroke-width=\"2.5\"/><path d=\"M38.3 27.0 L34 18.0 L29.7 27.0\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"64\" y1=\"146\" x2=\"64\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"60\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"94\" y1=\"146\" x2=\"94\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"90\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"124\" y1=\"146\" x2=\"124\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"120\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"154\" y1=\"146\" x2=\"154\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"150\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><line x1=\"184\" y1=\"146\" x2=\"184\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"180\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">5<\/text><line x1=\"214\" y1=\"146\" x2=\"214\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"210\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">6<\/text><line x1=\"30\" y1=\"120\" x2=\"38\" y2=\"120\" stroke-width=\"1.5\"/><text x=\"17\" y=\"125\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"30\" y1=\"90\" x2=\"38\" y2=\"90\" stroke-width=\"1.5\"/><text x=\"17\" y=\"95\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"30\" y1=\"60\" x2=\"38\" y2=\"60\" stroke-width=\"1.5\"/><text x=\"17\" y=\"65\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"30\" y1=\"30\" x2=\"38\" y2=\"30\" stroke-width=\"1.5\"/><text x=\"17\" y=\"35\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><text x=\"20\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">0<\/text><text x=\"230.0\" y=\"172\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">x<\/text><text x=\"44\" y=\"22.0\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">y<\/text><line x1=\"34\" y1=\"150.1\" x2=\"123\" y2=\"150\" stroke-width=\"3\"/><path d=\"M114.0 154.4 L123 150 L114.0 145.7\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"124\" y1=\"150\" x2=\"124\" y2=\"96\" stroke-width=\"3\"/><path d=\"M128.3 105.0 L124 96 L119.7 105.0\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"124\" cy=\"90\" r=\"5\" fill=\"#000\" stroke=\"none\"/><text x=\"132\" y=\"84\" fill=\"#000\" stroke=\"none\" font-size=\"15\">P(3|2)<\/text><\/svg>",
"umkehr": {
"text": "Sie ist durch die beiden Koordinaten eines Punktes (ein Zahlenpaar) eindeutig bestimmt, z. B. bei P(3|2). Was ist gemeint?",
"antwort": "Lage eines Punktes",
"auch": [
"Lage des Punktes",
"Lage",
"wo der Punkt liegt"
],
"zweifel": [
"Position"
],
"falsch": [
"Ursprung",
"Koordinatensystem",
"x-Achse"
],
"nochmal": []
},
"rf": [
{
"satz": "Die Lage eines Punktes ist durch seine beiden Koordinaten festgelegt.",
"stimmt": true,
"warum": "So steht es im Heft.",
"falsch": "Jeder Punkt hat nur eine Koordinate."
},
{
"satz": "Bei P(3|2) ist 3 die x-Koordinate.",
"stimmt": true,
"warum": "Zuerst kommt x, dann y.",
"falsch": "Zuerst kommt y, dann x."
},
{
"satz": "P(3|2) und Q(2|3) liegen an derselben Stelle.",
"stimmt": false,
"warum": "Die Reihenfolge zählt: zuerst x, dann y.",
"falsch": "P und Q haben verschiedene Buchstaben, darum liegen sie woanders."
},
{
"satz": "Für die Lage eines Punktes genügt die x-Koordinate.",
"stimmt": false,
"warum": "Gegenbeispiel: (3|1) und (3|4) haben dieselbe x-Koordinate, liegen aber an verschiedenen Stellen.",
"falsch": "Man braucht drei Koordinaten."
}
],
"bg": {
"aufgabe": "Welche Angaben legen die Lage eines Punktes eindeutig fest?",
"b": [
"P(3|2)",
"x = 4 und y = 1",
"vom Ursprung 5 nach rechts, dann 2 nach oben"
],
"g": [
{
"t": "x = 3",
"warum": "Es fehlt die y-Koordinate."
},
{
"t": "2 Einheiten vom Ursprung entfernt",
"warum": "Das trifft auf viele Punkte zu."
},
{
"t": "irgendwo rechts oben",
"warum": "Das ist nicht eindeutig."
}
]
},
"reihe": {
"aufgabe": "Den Punkt P(3|2) einzeichnen. Bring die Schritte in die richtige Reihenfolge.",
"schritte": [
"Beim Ursprung (0|0) beginnen",
"3 nach rechts gehen (x-Koordinate)",
"2 nach oben gehen (y-Koordinate)",
"Punkt markieren und mit P beschriften"
]
},
"bild": {
"svg": "<svg viewBox=\"0 0 240 180\" role=\"img\" aria-label=\"Koordinatensystem\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Atkinson Next,Arial,sans-serif\" font-size=\"16\" fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><line x1=\"34\" y1=\"150\" x2=\"232.0\" y2=\"150\" stroke-width=\"2.5\"/><path d=\"M223.0 154.3 L232.0 150 L223.0 145.7\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"34\" y1=\"150\" x2=\"34\" y2=\"18.0\" stroke-width=\"2.5\"/><path d=\"M38.3 27.0 L34 18.0 L29.7 27.0\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"64\" y1=\"146\" x2=\"64\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"60\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"94\" y1=\"146\" x2=\"94\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"90\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"124\" y1=\"146\" x2=\"124\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"120\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"154\" y1=\"146\" x2=\"154\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"150\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><line x1=\"184\" y1=\"146\" x2=\"184\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"180\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">5<\/text><line x1=\"214\" y1=\"146\" x2=\"214\" y2=\"154\" stroke-width=\"1.5\"/><text x=\"210\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">6<\/text><line x1=\"30\" y1=\"120\" x2=\"38\" y2=\"120\" stroke-width=\"1.5\"/><text x=\"17\" y=\"125\" fill=\"#000\" stroke=\"none\" font-size=\"13\">1<\/text><line x1=\"30\" y1=\"90\" x2=\"38\" y2=\"90\" stroke-width=\"1.5\"/><text x=\"17\" y=\"95\" fill=\"#000\" stroke=\"none\" font-size=\"13\">2<\/text><line x1=\"30\" y1=\"60\" x2=\"38\" y2=\"60\" stroke-width=\"1.5\"/><text x=\"17\" y=\"65\" fill=\"#000\" stroke=\"none\" font-size=\"13\">3<\/text><line x1=\"30\" y1=\"30\" x2=\"38\" y2=\"30\" stroke-width=\"1.5\"/><text x=\"17\" y=\"35\" fill=\"#000\" stroke=\"none\" font-size=\"13\">4<\/text><text x=\"20\" y=\"170\" fill=\"#000\" stroke=\"none\" font-size=\"13\">0<\/text><text x=\"230.0\" y=\"172\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">x<\/text><text x=\"44\" y=\"22.0\" fill=\"#000\" stroke=\"none\" font-size=\"17\" font-style=\"italic\">y<\/text><line x1=\"34\" y1=\"150.1\" x2=\"123\" y2=\"150\" stroke-width=\"3\"/><path d=\"M114.0 154.4 L123 150 L114.0 145.7\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"124\" y1=\"150\" x2=\"124\" y2=\"96\" stroke-width=\"3\"/><path d=\"M128.3 105.0 L124 96 L119.7 105.0\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"124\" cy=\"90\" r=\"5\" fill=\"#000\" stroke=\"none\"/><text x=\"132\" y=\"84\" fill=\"#000\" stroke=\"none\" font-size=\"15\">P(3|2)<\/text><\/svg>",
"frage": "Was legen die beiden Zahlen 3 und 2 eindeutig fest?",
"antwort": "die Lage des Punktes P",
"auch": [
"Lage eines Punktes",
"Lage",
"wo P liegt",
"wo der Punkt liegt"
],
"zweifel": [
"Position",
"Koordinaten"
],
"falsch": [
"den Ursprung",
"die Länge der x-Achse",
"den Abstand zum Ursprung"
],
"nochmal": []
}
}
];
window.NOCHMAL_HINWEIS = "Schreibe den Begriff vollständig aus.";
