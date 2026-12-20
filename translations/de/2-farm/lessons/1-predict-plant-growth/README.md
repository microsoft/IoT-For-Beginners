# Pflanzenwachstum mit IoT vorhersagen

![Ein sketchnoteartiger Überblick über diese Lektion](../../../../../translated_images/de/lesson-5.42b234299279d263.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicken Sie auf das Bild, um eine größere Version anzuzeigen.

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Einführung

Pflanzen brauchen bestimmte Dinge zum Wachsen – Wasser, Kohlendioxid, Nährstoffe, Licht und Wärme. In dieser Lektion erfahren Sie, wie Sie Wachstums- und Reiferaten von Pflanzen berechnen können, indem Sie die Lufttemperatur messen.

In dieser Lektion behandeln wir:

* [Digitale Landwirtschaft](#digital-agriculture)
* [Warum ist die Temperatur in der Landwirtschaft wichtig?](#why-is-temperature-important-when-farming)
* [Umgebungstemperatur messen](#measure-ambient-temperature)
* [Wachstumsgradtage (GDD)](#growing-degree-days)
* [GDD anhand von Temperatursensordaten berechnen](#calculate-gdd-using-temperature-sensor-data)

## Digitale Landwirtschaft

Die digitale Landwirtschaft verändert die Art und Weise, wie wir Landwirtschaft betreiben, indem sie Werkzeuge zur Erfassung, Speicherung und Analyse landwirtschaftlicher Daten nutzt. Wir befinden uns derzeit in einer Phase, die das Weltwirtschaftsforum als „Vierte Industrielle Revolution“ bezeichnet. Der Aufstieg der digitalen Landwirtschaft wird als „Vierte Agrarrevolution“ oder „Landwirtschaft 4.0“ bezeichnet.

> 🎓 Der Begriff digitale Landwirtschaft umfasst auch die gesamte „Wertschöpfungskette der Landwirtschaft“, also den gesamten Weg vom Feld bis auf den Teller. Dazu gehört die Nachverfolgung der Produktqualität während des Transports und der Verarbeitung von Lebensmitteln sowie Lager- und E-Commerce-Systeme und sogar Apps zur Traktormiete.!

Diese Veränderungen ermöglichen es Landwirten, die Erträge zu steigern, weniger Dünger und Pestizide einzusetzen und Wasser effizienter zu nutzen. Obwohl Sensoren und andere Geräte hauptsächlich in wohlhabenderen Ländern eingesetzt werden, sinken ihre Preise allmählich, wodurch sie auch in Entwicklungsländern leichter zugänglich werden.

Zu den durch die digitale Landwirtschaft ermöglichten Techniken gehören:

* Temperaturmessung – Durch Temperaturmessungen können Landwirte das Wachstum und die Reife von Pflanzen vorhersagen.
* Automatisierte Bewässerung – Messung der Bodenfeuchtigkeit und Einschalten von Bewässerungssystemen, wenn der Boden zu trocken ist, statt nach einem Zeitplan zu bewässern. Zeitgesteuerte Bewässerung kann dazu führen, dass Pflanzen während einer heißen, trockenen Periode zu wenig oder bei Regen zu viel Wasser erhalten. Wenn Landwirte nur dann bewässern, wenn der Boden es benötigt, können sie ihren Wasserverbrauch optimieren.
* Schädlingsbekämpfung – Landwirte können Kameras an automatisierten Robotern oder Drohnen einsetzen, um nach Schädlingen zu suchen, und anschließend nur dort Pestizide ausbringen, wo sie benötigt werden. So lässt sich die eingesetzte Pestizidmenge verringern und der Abfluss von Pestiziden in die örtlichen Wasservorräte reduzieren.

✅ Recherchieren Sie. Welche anderen Techniken werden eingesetzt, um die landwirtschaftlichen Erträge zu steigern?

> 🎓 Der Begriff „Präzisionslandwirtschaft“ bezeichnet die Beobachtung, Messung und gezielte Bewirtschaftung von Pflanzen auf Ebene einzelner Felder oder sogar einzelner Teilflächen. Dazu gehört, Wasser-, Nährstoff- und Schädlingswerte zu messen und gezielt darauf zu reagieren, etwa indem nur ein kleiner Teil eines Feldes bewässert wird.

## Warum ist die Temperatur in der Landwirtschaft wichtig?

Beim Lernen über Pflanzen erfahren die meisten Schülerinnen und Schüler, wie wichtig Wasser, Licht, Kohlendioxid (CO<sub>2</sub>) und Nährstoffe sind. Pflanzen brauchen auch Wärme zum Wachsen. Deshalb blühen sie im Frühling, wenn die Temperaturen steigen, können Schneeglöckchen oder Narzissen nach einer kurzen Warmperiode früh austreiben und eignen sich Warmhäuser und Gewächshäuser so gut für den Pflanzenanbau.

> 🎓 Warmhäuser und Gewächshäuser erfüllen eine ähnliche Aufgabe, unterscheiden sich aber in einem wichtigen Punkt. Warmhäuser werden künstlich beheizt und ermöglichen es Landwirten, die Temperatur genauer zu steuern. Gewächshäuser nutzen die Sonne als Wärmequelle; meist lässt sich die Temperatur nur durch Fenster oder andere Öffnungen regulieren, über die Wärme entweichen kann.

Pflanzen haben eine Basis- oder Mindesttemperatur, eine optimale Temperatur und eine Höchsttemperatur. Diese beziehen sich alle auf die durchschnittlichen Tagestemperaturen.

* Basistemperatur – Dies ist die tägliche Durchschnittstemperatur, die mindestens erforderlich ist, damit eine Pflanze wächst.
* Optimaltemperatur – Dies ist die tägliche Durchschnittstemperatur, bei der das Wachstum am stärksten ist.
* Höchsttemperatur – Dies ist die höchste Temperatur, die eine Pflanze verträgt. Wird sie überschritten, stellt die Pflanze ihr Wachstum ein, um Wasser zu sparen und am Leben zu bleiben.

> 💁 Es handelt sich um Durchschnittstemperaturen, die sich aus den Temperaturen am Tag und in der Nacht ergeben. Pflanzen benötigen außerdem tagsüber und nachts unterschiedliche Temperaturen, damit sie effizienter Photosynthese betreiben und nachts Energie sparen können.

Jede Pflanzenart hat unterschiedliche Basis-, Optimal- und Höchsttemperaturen. Deshalb gedeihen manche Pflanzen in heißen Ländern und andere in kälteren Ländern.

✅ Recherchieren Sie. Finden Sie für beliebige Pflanzen in Ihrem Garten, Ihrer Schule oder einem örtlichen Park heraus, ob Sie deren Basistemperatur ermitteln können.

![Ein Diagramm, in dem die Wachstumsrate mit steigender Temperatur zunimmt und anschließend sinkt, wenn die Temperatur zu hoch wird](../../../../../translated_images/de/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Das Diagramm oben zeigt ein Beispiel für den Zusammenhang zwischen Wachstumsrate und Temperatur. Unterhalb der Basistemperatur findet kein Wachstum statt. Die Wachstumsrate steigt bis zur Optimaltemperatur an und sinkt nach diesem Höchstwert wieder. Bei der Höchsttemperatur kommt das Wachstum zum Stillstand.

Die Form dieses Diagramms unterscheidet sich je nach Pflanzenart. Bei manchen fällt die Wachstumsrate oberhalb der Optimaltemperatur stärker ab, bei anderen steigt sie langsamer von der Basis- zur Optimaltemperatur an.

> 💁 Um das bestmögliche Wachstum zu erzielen, müssen Landwirte die drei Temperaturwerte kennen und die Form der Diagramme für die angebauten Pflanzen verstehen.

Wenn Landwirte die Temperatur beeinflussen können, zum Beispiel in einem gewerblichen Warmhaus, können sie die Bedingungen für ihre Pflanzen optimieren. In einem gewerblichen Warmhaus, in dem Tomaten angebaut werden, kann die Temperatur beispielsweise tagsüber auf etwa 25 °C und nachts auf 20 °C eingestellt werden, um das schnellste Wachstum zu erzielen.

> 🍅 In Kombination mit künstlicher Beleuchtung, Dünger und kontrollierten CO<sub>2</sub> -Werten können gewerbliche Anbaubetriebe das ganze Jahr über Pflanzen anbauen und ernten.

## Umgebungstemperatur messen

Mit IoT-Geräten lassen sich Umgebungstemperaturen mithilfe von Temperatursensoren messen.

### Aufgabe – Temperatur messen

Arbeiten Sie die passende Anleitung durch, um die Temperaturen mit Ihrem IoT-Gerät zu überwachen:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Einplatinencomputer – Raspberry Pi](pi-temp.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device-temp.md)

## Wachstumsgradtage

Wachstumsgradtage (auch als Wachstumseinheiten bezeichnet) sind eine Methode, das Pflanzenwachstum anhand der Temperatur zu messen. Wenn eine Pflanze genügend Wasser, Nährstoffe und CO<sub>2</sub>hat, bestimmt die Temperatur die Wachstumsrate.

Wachstumsgradtage, kurz GDD, werden für jeden Tag als durchschnittliche Temperatur in Grad Celsius berechnet, die über der Basistemperatur der Pflanze liegt. Jede Pflanze benötigt eine bestimmte Anzahl an GDD, um zu wachsen, zu blühen oder eine Ernte auszubilden und auszureifen. Je mehr GDD pro Tag anfallen, desto schneller wächst die Pflanze.

> 🇺🇸 In den USA können Wachstumsgradtage auch mit Fahrenheit berechnet werden. 5 GDD<sup>C</sup> (Wachstumsgradtage in Celsius) entsprechen 9 GDD<sup>F</sup> (Wachstumsgradtage in Fahrenheit).

Die vollständige Formel für GDD ist etwas kompliziert. Es gibt jedoch eine vereinfachte Gleichung, die oft als gute Näherung verwendet wird:

![GDD = T max + T min geteilt durch 2, davon T base abziehen](../../../../../translated_images/de/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – dies ist die Anzahl der Wachstumsgradtage
* **T<sub>max</sub>** – dies ist die tägliche Höchsttemperatur in Grad Celsius
* **T<sub>min</sub>** – dies ist die tägliche Mindesttemperatur in Grad Celsius
* **T<sub>base</sub>** – dies ist die Basistemperatur der Pflanze in Grad Celsius

> 💁 Es gibt Varianten, die T<sub>max</sub> über 30 °C oder T<sub>min</sub> unter T<sub>base</sub>berücksichtigen. Diese lassen wir hier jedoch außer Acht.

### Beispiel – Mais/Mais 🌽

Je nach Sorte benötigt Mais (oder Kukuruz) zwischen 800 und 2.700 GDD bis zur Reife. Die Basistemperatur beträgt 10 °C.

Am ersten Tag oberhalb der Basistemperatur wurden die folgenden Temperaturen gemessen:

| Messung | Temperatur °C |
| :---------- | :-----: |
| Höchstwert     | 16      |
| Mindestwert     | 12      |

Setzen wir diese Zahlen in unsere Berechnung ein:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Daraus ergibt sich folgende Berechnung:

![GDD = 16 + 12 geteilt durch 2, davon 10 abziehen; das ergibt 4](../../../../../translated_images/de/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Der Mais erhielt an diesem Tag 4 GDD. Angenommen, eine Maissorte benötigt 800 GDD bis zur Reife, dann benötigt sie noch weitere 796 GDD, um auszureifen.

✅ Recherchieren Sie. Finden Sie für beliebige Pflanzen in Ihrem Garten, Ihrer Schule oder einem örtlichen Park heraus, ob Sie die Anzahl der GDD ermitteln können, die bis zur Reife oder zur Ausbildung einer Ernte benötigt wird.

## GDD anhand von Temperatursensordaten berechnen

Pflanzen wachsen nicht nach einem festen Zeitplan – man kann zum Beispiel keinen Samen pflanzen und sicher wissen, dass die Pflanze genau 100 Tage später Früchte trägt. Als Landwirt kann man stattdessen ungefähr abschätzen, wie lange eine Pflanze zum Wachsen braucht, und dann täglich prüfen, wann die Pflanzen erntereif sind.

Auf einem großen Hof bedeutet das einen erheblichen Arbeitsaufwand. Außerdem besteht das Risiko, dass der Landwirt Pflanzen übersieht, die unerwartet früh erntereif sind. Durch Temperaturmessungen können Landwirte die GDD berechnen, die eine Pflanze angesammelt hat. So müssen sie erst dann genauer nachsehen, wenn die erwartete Reifezeit näher rückt.

Mithilfe eines IoT-Geräts können Landwirte Temperaturdaten erfassen und automatisch benachrichtigt werden, wenn sich Pflanzen der Reife nähern. Eine typische Architektur dafür sieht vor, dass IoT-Geräte die Temperatur messen und diese Telemetriedaten anschließend über das Internet übertragen, beispielsweise mit MQTT. Serverseitiger Code empfängt die Daten und speichert sie an einem Ort, etwa in einer Datenbank. So können die Daten später analysiert werden, zum Beispiel durch einen nächtlichen Prozess, der die GDD des Tages berechnet, die bisherigen GDD für jede Kulturpflanze summiert und eine Meldung ausgibt, wenn sich eine Pflanze der Reife nähert.

![Telemetriedaten werden an einen Server gesendet und anschließend in einer Datenbank gespeichert](../../../../../translated_images/de/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Der serverseitige Code kann die Daten außerdem um zusätzliche Informationen ergänzen. Das IoT-Gerät kann beispielsweise eine Kennung übertragen, die angibt, um welches Gerät es sich handelt. Der serverseitige Code kann damit den Standort des Geräts sowie die von ihm überwachten Pflanzen ermitteln. Außerdem kann er grundlegende Daten wie die aktuelle Uhrzeit hinzufügen, da manche IoT-Geräte nicht über die nötige Hardware verfügen, um die genaue Uhrzeit zu erfassen, oder zusätzlichen Code benötigen, um sie über das Internet abzurufen.

✅ Warum gibt es Ihrer Meinung nach in verschiedenen Feldern möglicherweise unterschiedliche Temperaturen?

### Aufgabe – Temperaturdaten veröffentlichen

Arbeiten Sie die passende Anleitung durch, um mit Ihrem IoT-Gerät Temperaturdaten über MQTT zu veröffentlichen, damit sie später analysiert werden können:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles IoT-Gerät](single-board-computer-temp-publish.md)

### Aufgabe – Temperaturdaten erfassen und speichern

Sobald das IoT-Gerät Telemetriedaten veröffentlicht, kann serverseitiger Code geschrieben werden, der diese Daten abonniert und speichert. Statt sie in einer Datenbank zu speichern, schreibt der serverseitige Code sie in eine Datei mit kommagetrennten Werten (CSV) -Datei. CSV-Dateien speichern Daten als Textzeilen, wobei die einzelnen Werte durch Kommas und die Datensätze durch Zeilenumbrüche getrennt sind. Sie sind eine praktische, für Menschen lesbare und weithin unterstützte Möglichkeit, Daten in einer Datei zu speichern.

Die CSV-Datei enthält zwei Spalten – *Datum* und *Temperatur*. Die Spalte *Datum* wird auf das aktuelle Datum und die Uhrzeit gesetzt, zu der die Nachricht vom Server empfangen wurde; die *Temperatur* stammt aus der Telemetrienachricht.

1. Wiederholen Sie die Schritte aus Lektion 4, um serverseitigen Code zum Abonnieren von Telemetriedaten zu erstellen. Sie müssen keinen Code zum Veröffentlichen von Befehlen hinzufügen.

    Die Schritte dazu sind:

    * Konfigurieren und aktivieren Sie eine virtuelle Python-Umgebung

    * Installieren Sie das pip-Paket paho-mqtt

    * Schreiben Sie den Code, der auf dem Telemetrie-Thema veröffentlichte MQTT-Nachrichten empfängt

      > ⚠️ Bei Bedarf können Sie auf [die Anweisungen in Lektion 4 zum Erstellen einer Python-App für den Empfang von Telemetriedaten zurückgreifen](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Benennen Sie den Ordner für dieses Projekt `temperature-sensor-server`.

1. Stellen Sie sicher, dass der `client_name` zu diesem Projekt passt:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Fügen Sie die folgenden Imports unterhalb der vorhandenen Imports am Anfang der Datei ein:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Damit werden eine Bibliothek zum Lesen von Dateien, eine Bibliothek für die Arbeit mit CSV-Dateien und eine Bibliothek für Datums- und Zeitangaben importiert.

1. Fügen Sie den folgenden Code vor der `handle_telemetry` Funktion ein:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Dieser Code definiert Konstanten für den Namen der zu schreibenden Datei und für die Spaltenüberschriften der CSV-Datei. Die erste Zeile einer CSV-Datei enthält üblicherweise durch Kommas getrennte Spaltenüberschriften.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Füge den folgenden Code am Ende der `handle_telemetry` Funktion hinzu:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Dieser Code öffnet die CSV-Datei und fügt dann am Ende eine neue Zeile hinzu. Die Zeile enthält das aktuelle Datum und die Uhrzeit in einem menschenlesbaren Format, gefolgt von der vom IoT-Gerät empfangenen Temperatur. Die Daten werden im [ISO-8601-Format](https://wikipedia.org/wiki/ISO_8601) mit Zeitzone, jedoch ohne Mikrosekunden gespeichert.

1. Führe diesen Code wie zuvor aus und stelle sicher, dass dein IoT-Gerät Daten sendet. Eine CSV-Datei namens `temperature.csv` wird im selben Ordner erstellt. Wenn du sie öffnest, siehst du Datum und/Uhrzeiten sowie Temperaturmessungen:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Führe diesen Code eine Weile aus, um Daten zu erfassen. Idealerweise solltest du ihn einen ganzen Tag lang ausführen, damit genügend Daten für GDD-Berechnungen gesammelt werden.

    > 💁 Wenn du ein Virtual IoT Device verwendest, aktiviere das Kontrollkästchen „random“ und lege einen Bereich fest, damit nicht jedes Mal dieselbe Temperatur zurückgegeben wird.
    ![Aktiviere das Kontrollkästchen „random“ und lege einen Bereich fest](../../../../../translated_images/de/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Wenn du den Code einen ganzen Tag lang ausführen möchtest, musst du sicherstellen, dass der Computer, auf dem dein Servercode ausgeführt wird, nicht in den Energiesparmodus wechselt. Ändere dazu entweder die Energieeinstellungen oder führe etwas aus wie [dieses Python-Skript, das das System aktiv hält](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Du findest diesen Code im [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) Ordner.

### Aufgabe – GDD anhand der gespeicherten Daten berechnen

Sobald der Server Temperaturdaten erfasst hat, lässt sich der GDD-Wert für eine Pflanze berechnen.

Die Schritte zur manuellen Berechnung sind:

1. Ermittle die Basistemperatur der Pflanze. Bei Erdbeeren beträgt die Basistemperatur beispielsweise 10 °C.

1. Ermittle anhand der `temperature.csv`die höchste und niedrigste Temperatur des Tages

1. Verwende die zuvor angegebene GDD-Berechnung, um den GDD-Wert zu berechnen

Wenn die Höchsttemperatur des Tages beispielsweise 25 °C und die Tiefsttemperatur 12 °C beträgt:

![GDD = (25 + 12) geteilt durch 2, anschließend 10 vom Ergebnis abziehen. Das ergibt 8,5.](../../../../../translated_images/de/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Daher haben die Erdbeeren **8.5** GDD aufgenommen. Erdbeeren benötigen etwa 250 GDD, um Früchte zu tragen – es dauert also noch eine Weile.

---

## 🚀 Herausforderung

Pflanzen brauchen zum Wachsen mehr als nur Wärme. Was benötigen sie noch?

Finde heraus, ob es Sensoren gibt, die diese Werte messen können. Gibt es auch Aktoren, mit denen sich diese Werte steuern lassen? Wie würdest du ein oder mehrere IoT-Geräte zusammenstellen, um das Pflanzenwachstum zu optimieren?

## Quiz nach der Vorlesung

[Quiz nach der Vorlesung](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Wiederholung und Selbststudium

* Lies mehr über digitale Landwirtschaft auf der [Wikipedia-Seite zur digitalen Landwirtschaft](https://wikipedia.org/wiki/Digital_agriculture). Lies auch mehr über Präzisionslandwirtschaft auf der [Wikipedia-Seite zur Präzisionslandwirtschaft](https://wikipedia.org/wiki/Precision_agriculture).
* Die vollständige Berechnung der Growing Degree Days ist komplizierter als die hier angegebene vereinfachte Berechnung. Lies mehr über die komplexere Gleichung und den Umgang mit Temperaturen unterhalb des Basiswerts auf der [Wikipedia-Seite zu Growing Degree Days](https://wikipedia.org/wiki/Growing_degree-day).
* Lebensmittel könnten in Zukunft knapp werden, selbst wenn wir weiterhin dieselben Anbaumethoden verwenden. Erfahre mehr über Hightech-Anbaumethoden in diesem [YouTube-Video „Hi-Tech Farms of Future“](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Aufgabe

[GDD-Daten mit einem Jupyter Notebook visualisieren](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->