# Erstelle einen effizienteren Bewässerungszyklus

## Anleitung

In dieser Lektion wurde behandelt, wie ein Relais über Sensordaten gesteuert werden kann und wie dieses Relais wiederum eine Pumpe für ein Bewässerungssystem steuern kann. Bei einer bestimmten Menge Erde sollte sich die Bodenfeuchtigkeit immer auf dieselbe Weise verändern, wenn eine Pumpe eine festgelegte Zeit lang läuft. Das bedeutet, dass du ermitteln kannst, wie viele Sekunden Bewässerung einer bestimmten Abnahme des Bodenfeuchtigkeitswerts entsprechen. Anhand dieser Daten kannst du ein besser steuerbares Bewässerungssystem erstellen.

Bei dieser Aufgabe berechnest du, wie lange die Pumpe laufen sollte, damit die Bodenfeuchtigkeit um einen bestimmten Wert steigt.

> ⚠️ Wenn du virtuelle IoT-Hardware verwendest, kannst du diesen Prozess durchlaufen, die Ergebnisse aber simulieren, indem du den Bodenfeuchtigkeitswert für jede Sekunde, in der das Relais eingeschaltet ist, manuell um einen festen Betrag erhöhst.

1. Beginne mit trockener Erde. Miss die Bodenfeuchtigkeit.

1. Gib eine festgelegte Menge Wasser hinzu, entweder indem du die Pumpe 1 Sekunde lang laufen lässt oder indem du eine festgelegte Menge hineingießt.

    > Die Pumpe sollte immer mit gleichbleibender Leistung laufen, sodass sie in jeder Sekunde dieselbe Wassermenge fördert.

1. Warte, bis sich die Bodenfeuchtigkeit stabilisiert hat, und lies den Wert ab.

1. Wiederhole dies mehrmals und erstelle eine Tabelle mit den Ergebnissen. Unten findest du ein Beispiel für eine solche Tabelle.

    | Gesamte Pumpenlaufzeit | Bodenfeuchtigkeit | Abnahme |
    | --- | --: | -: |
    | Trocken | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Berechne die durchschnittliche Zunahme der Bodenfeuchtigkeit pro Sekunde Bewässerung. Im obigen Beispiel sinkt der Messwert pro Sekunde Bewässerung durchschnittlich um 20,3.

1. Nutze diese Daten, um die Effizienz deines Servercodes zu verbessern, indem du die Pumpe so lange laufen lässt, wie nötig ist, um die gewünschte Bodenfeuchtigkeit zu erreichen.

## Bewertungskriterien

| Kriterien | Hervorragend | Ausreichend | Verbesserungsbedarf |
| -------- | --------- | -------- | ----------------- |
| Bodenfeuchtigkeitsdaten erfassen | Kann nach dem Hinzufügen festgelegter Wassermengen mehrere Messwerte erfassen | Kann einige Messwerte mit festgelegten Wassermengen erfassen | Kann nur ein oder zwei Messwerte erfassen oder keine festgelegten Wassermengen verwenden |
| Servercode kalibrieren | Kann die durchschnittliche Abnahme des Bodenfeuchtigkeitswerts berechnen und den Servercode entsprechend aktualisieren | Kann die durchschnittliche Abnahme berechnen, aber den Servercode nicht aktualisieren, oder kann den Durchschnitt nicht korrekt berechnen, verwendet diesen Wert aber, um den Servercode korrekt zu aktualisieren | Kann keinen Durchschnitt berechnen oder den Servercode aktualisieren |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->