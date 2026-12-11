# Pflanzenwachstum mit IoT vorhersagen

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-5.42b234299279d263.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicken Sie auf das Bild, um eine größere Version anzuzeigen.

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Einführung

Pflanzen benötigen bestimmte Dinge zum Wachsen – Wasser, Kohlendioxid, Nährstoffe, Licht und Wärme. In dieser Lektion erfahren Sie, wie Sie die Wachstums- und Reifungsraten von Pflanzen berechnen, indem Sie die Lufttemperatur messen.

In dieser Lektion behandeln wir:

* [Digitale Landwirtschaft](#digital-agriculture)
* [Warum ist die Temperatur in der Landwirtschaft wichtig?](#why-is-temperature-important-when-farming)
* [Umgebungstemperatur messen](#measure-ambient-temperature)
* [Wachstumsgradtage (GDD)](#growing-degree-days)
* [GDD anhand von Daten eines Temperatursensors berechnen](#calculate-gdd-using-temperature-sensor-data)

## Digitale Landwirtschaft

Die digitale Landwirtschaft verändert die Art und Weise, wie wir Landwirtschaft betreiben. Dabei werden Werkzeuge eingesetzt, um Daten aus der Landwirtschaft zu erfassen, zu speichern und zu analysieren. Wir befinden uns derzeit in einer Phase, die vom Weltwirtschaftsforum als „Vierte Industrielle Revolution“ bezeichnet wird. Der Aufstieg der digitalen Landwirtschaft wird als „Vierte Agrarrevolution“ oder „Landwirtschaft 4.0“ bezeichnet.

> 🎓 Der Begriff „digitale Landwirtschaft“ umfasst auch die gesamte „Wertschöpfungskette der Landwirtschaft“, also den kompletten Weg vom Feld bis auf den Tisch. Dazu gehört die Überwachung der Qualität der Erzeugnisse während des Transports und der Verarbeitung, ebenso wie Lager- und E-Commerce-Systeme sowie sogar Apps zur Traktorenvermietung.!

Diese Veränderungen ermöglichen es Landwirten, ihre Erträge zu steigern, weniger Dünger und Pestizide einzusetzen und Wasser effizienter zu nutzen. Obwohl Sensoren und andere Geräte vor allem in wohlhabenderen Ländern eingesetzt werden, sinken ihre Preise allmählich, wodurch sie auch in Entwicklungsländern leichter zugänglich werden.

Zu den durch die digitale Landwirtschaft ermöglichten Methoden gehören:

* Temperaturmessung – durch Temperaturmessungen können Landwirte das Wachstum und die Reife von Pflanzen vorhersagen.
* Automatisierte Bewässerung – dabei wird die Bodenfeuchtigkeit gemessen und das Bewässerungssystem eingeschaltet, wenn der Boden zu trocken ist, statt nach einem festen Zeitplan zu bewässern. Eine zeitgesteuerte Bewässerung kann dazu führen, dass Pflanzen während einer heißen, trockenen Periode zu wenig oder bei Regen zu viel Wasser erhalten. Wenn Landwirte nur dann bewässern, wenn der Boden es benötigt, können sie ihren Wasserverbrauch optimieren.
* Schädlingsbekämpfung – Landwirte können Kameras an automatisierten Robotern oder Drohnen einsetzen, um nach Schädlingen zu suchen, und dann nur dort Pestizide ausbringen, wo sie benötigt werden. So lässt sich der Pestizideinsatz verringern und der Abfluss von Pestiziden in die örtlichen Wasservorräte reduzieren.

✅ Recherchieren Sie. Welche anderen Methoden werden eingesetzt, um die Erträge in der Landwirtschaft zu verbessern?

> 🎓 Der Begriff „Präzisionslandwirtschaft“ bezeichnet die Beobachtung, Messung und gezielte Behandlung von Pflanzen auf Ebene einzelner Felder oder sogar einzelner Feldbereiche. Dazu gehört die Messung von Wasser-, Nährstoff- und Schädlingswerten sowie eine gezielte Reaktion darauf, beispielsweise indem nur ein kleiner Teil eines Feldes bewässert wird.

## Warum ist die Temperatur in der Landwirtschaft wichtig?

Beim Lernen über Pflanzen erfahren die meisten Schülerinnen und Schüler, dass Wasser, Licht, Kohlendioxid (CO<sub>2</sub>) und Nährstoffe unverzichtbar sind. Pflanzen brauchen außerdem Wärme zum Wachsen – deshalb blühen sie im Frühling, wenn die Temperaturen steigen, deshalb können Schneeglöckchen oder Narzissen nach einer kurzen Wärmeperiode früh sprießen, und deshalb eignen sich Warmhäuser und Gewächshäuser so gut für das Pflanzenwachstum.

> 🎓 Warmhäuser und Gewächshäuser erfüllen eine ähnliche Aufgabe, unterscheiden sich jedoch in einem wichtigen Punkt. Warmhäuser werden künstlich beheizt und ermöglichen es Landwirten, die Temperaturen genauer zu steuern. Gewächshäuser nutzen die Sonne als Wärmequelle und bieten normalerweise nur über Fenster oder andere Öffnungen die Möglichkeit, Wärme entweichen zu lassen.

Pflanzen haben eine Basis- oder Mindesttemperatur, eine optimale Temperatur und eine Höchsttemperatur, die alle auf den durchschnittlichen Tagestemperaturen basieren.

* Basistemperatur – dies ist die minimale durchschnittliche Tagestemperatur, die eine Pflanze zum Wachsen benötigt.
* Optimale Temperatur – dies ist die durchschnittliche Tagestemperatur, bei der das größte Wachstum erzielt wird.
* Höchsttemperatur – dies ist die höchste Temperatur, die eine Pflanze verträgt. Wird sie überschritten, stellt die Pflanze ihr Wachstum ein, um Wasser zu sparen und am Leben zu bleiben.

> 💁 Das sind Durchschnittstemperaturen, die sich aus den Tages- und Nachttemperaturen ergeben. Außerdem benötigen Pflanzen tagsüber und nachts unterschiedliche Temperaturen, damit sie effizienter Fotosynthese betreiben und nachts Energie sparen können.

Jede Pflanzenart hat unterschiedliche Basis-, Optimal- und Höchsttemperaturen. Deshalb gedeihen manche Pflanzen in heißen Ländern und andere in kälteren Ländern.

✅ Recherchieren Sie. Finden Sie für Pflanzen in Ihrem Garten, Ihrer Schule oder einem örtlichen Park heraus, ob Sie deren Basistemperatur ermitteln können.

![Ein Diagramm, in dem die Wachstumsrate mit steigender Temperatur zunimmt und anschließend bei zu hohen Temperaturen wieder abnimmt](../../../../../translated_images/de/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Das Diagramm oben zeigt beispielhaft die Wachstumsrate in Abhängigkeit von der Temperatur. Bis zur Basistemperatur findet kein Wachstum statt. Die Wachstumsrate steigt bis zur optimalen Temperatur an und sinkt nach Erreichen dieses Höchstwerts wieder. Bei der Höchsttemperatur kommt das Wachstum zum Stillstand.

Die Form dieses Diagramms unterscheidet sich je nach Pflanzenart. Bei manchen fällt die Wachstumsrate oberhalb der optimalen Temperatur stärker ab, bei anderen steigt sie von der Basis- bis zur optimalen Temperatur langsamer an.

> 💁 Um das bestmögliche Wachstum zu erzielen, muss ein Landwirt die drei Temperaturwerte kennen und die Form der Diagramme für die angebauten Pflanzen verstehen.

Wenn ein Landwirt die Temperatur steuern kann, beispielsweise in einem kommerziellen Warmhaus, kann er sie für seine Pflanzen optimieren. In einem kommerziellen Warmhaus, in dem beispielsweise Tomaten angebaut werden, wird die Temperatur tagsüber auf etwa 25 °C und nachts auf 20 °C eingestellt, um das schnellste Wachstum zu erzielen.

> 🍅 In Kombination mit künstlicher Beleuchtung, Dünger und kontrollierten CO<sub>2</sub> -Werten können kommerzielle Anbaubetriebe das ganze Jahr über Pflanzen anbauen und ernten.

## Umgebungstemperatur messen

Temperatursensoren können mit IoT-Geräten verwendet werden, um die Umgebungstemperatur zu messen.

### Aufgabe – Temperatur messen

Arbeiten Sie die entsprechende Anleitung durch, um mit Ihrem IoT-Gerät die Temperatur zu überwachen:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Einplatinencomputer – Raspberry Pi](pi-temp.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device-temp.md)

## Wachstumsgradtage

Wachstumsgradtage (auch als Wachstumsgradeinheiten bekannt) sind eine Methode, das Pflanzenwachstum anhand der Temperatur zu messen. Wenn eine Pflanze ausreichend Wasser, Nährstoffe und CO<sub>2</sub>zur Verfügung hat, bestimmt die Temperatur ihre Wachstumsrate.

Wachstumsgradtage, kurz GDD, werden für jeden Tag als durchschnittliche Temperatur in Celsius berechnet, die über der Basistemperatur der Pflanze liegt. Jede Pflanze benötigt eine bestimmte Anzahl an GDD, um zu wachsen, zu blühen oder Erzeugnisse hervorzubringen und eine Ernte auszubilden. Je mehr GDD pro Tag anfallen, desto schneller wächst die Pflanze.

> 🇺🇸 In den USA können Wachstumsgradtage auch in Fahrenheit berechnet werden. 5 GDD<sup>C</sup> (Wachstumsgradtage in Celsius) entsprechen 9 GDD<sup>F</sup> (Wachstumsgradtagen in Fahrenheit).

Die vollständige Formel für GDD ist etwas kompliziert, aber es gibt eine vereinfachte Gleichung, die häufig als gute Näherung verwendet wird:

![GDD = T max + T min geteilt durch 2, davon T base abziehen](../../../../../translated_images/de/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – dies ist die Anzahl der Wachstumsgradtage
* **T<sub>max</sub>** – dies ist die tägliche Höchsttemperatur in Grad Celsius
* **T<sub>min</sub>** – dies ist die tägliche Mindesttemperatur in Grad Celsius
* **T<sub>base</sub>** – dies ist die Basistemperatur der Pflanze in Grad Celsius

> 💁 Es gibt Varianten, die T<sub>max</sub> über 30 °C oder T<sub>min</sub> unter T<sub>base</sub>berücksichtigen, aber diese lassen wir vorerst außer Acht.

### Beispiel – Mais/Mais 🌽

Je nach Sorte benötigt Mais (oder Korn) zwischen 800 und 2.700 GDD bis zur Reife. Die Basistemperatur beträgt 10 °C.

Am ersten Tag oberhalb der Basistemperatur wurden folgende Temperaturen gemessen:

| Messung | Temperatur °C |
| :---------- | :-----: |
| Höchstwert     | 16      |
| Tiefstwert     | 12      |

Setzen wir diese Zahlen in unsere Berechnung ein:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Damit ergibt sich folgende Berechnung:

![GDD = 16 + 12 geteilt durch 2, davon 10 abgezogen; das ergibt 4](../../../../../translated_images/de/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Der Mais erhielt an diesem Tag 4 GDD. Angenommen, eine Maissorte benötigt bis zur Reife 800 GDD, dann benötigt sie weitere 796 GDD, um reif zu werden.

✅ Recherchieren Sie. Finden Sie für Pflanzen in Ihrem Garten, Ihrer Schule oder einem örtlichen Park heraus, ob Sie die Anzahl der GDD ermitteln können, die bis zur Reife oder zur Ausbildung einer Ernte benötigt wird.

## GDD anhand von Daten eines Temperatursensors berechnen

Pflanzen wachsen nicht nach einem festen Zeitplan – man kann beispielsweise keinen Samen pflanzen und wissen, dass die Pflanze genau 100 Tage später Früchte tragen wird. Als Landwirt kann man stattdessen ungefähr einschätzen, wie lange eine Pflanze zum Wachsen braucht, und dann täglich überprüfen, wann die Ernte reif ist.

Auf einem großen Bauernhof bedeutet dies einen erheblichen Arbeitsaufwand und birgt das Risiko, dass der Landwirt unerwartet früh erntereife Pflanzen übersieht. Durch die Messung der Temperaturen kann der Landwirt die von einer Pflanze erhaltenen GDD berechnen und muss daher erst dann genauer nachsehen, wenn die Reifezeit näher rückt.

Indem ein Landwirt mit einem IoT-Gerät Temperaturdaten erfasst, kann er automatisch benachrichtigt werden, wenn Pflanzen kurz vor der Reife stehen. Eine typische Architektur dafür sieht vor, dass die IoT-Geräte die Temperatur messen und diese Telemetriedaten über das Internet mithilfe eines Protokolls wie MQTT veröffentlichen. Servercode empfängt diese Daten dann und speichert sie an einem geeigneten Ort, beispielsweise in einer Datenbank. So lassen sich die Daten später analysieren, etwa mit einem nächtlichen Prozess, der die GDD für den jeweiligen Tag berechnet, die GDD für jede Kultur bis dahin aufsummiert und eine Benachrichtigung sendet, wenn eine Pflanze kurz vor der Reife steht.

![Telemetriedaten werden an einen Server gesendet und anschließend in einer Datenbank gespeichert](../../../../../translated_images/de/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Der Servercode kann die Daten auch ergänzen. So kann das IoT-Gerät beispielsweise eine Kennung veröffentlichen, die angibt, um welches Gerät es sich handelt. Der Servercode kann diese Kennung verwenden, um den Standort des Geräts und die von ihm überwachten Kulturen zu ermitteln. Außerdem kann er grundlegende Daten wie die aktuelle Uhrzeit hinzufügen, da manche IoT-Geräte nicht über die erforderliche Hardware verfügen, um die genaue Uhrzeit zu erfassen, oder zusätzlichen Code benötigen, um die aktuelle Uhrzeit über das Internet abzurufen.

✅ Warum könnten verschiedene Felder deiner Meinung nach unterschiedliche Temperaturen haben?

### Aufgabe – Temperaturdaten veröffentlichen

Arbeiten Sie die entsprechende Anleitung durch, um mit Ihrem IoT-Gerät Temperaturdaten über MQTT zu veröffentlichen, damit sie später analysiert werden können:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles IoT-Gerät](single-board-computer-temp-publish.md)

### Aufgabe – Temperaturdaten erfassen und speichern

Sobald das IoT-Gerät Telemetriedaten veröffentlicht, kann der Servercode so geschrieben werden, dass er diese Daten abonniert und speichert. Statt sie in einer Datenbank zu speichern, speichert der Servercode sie in einer Datei mit durch Kommas getrennten Werten (CSV) Datei. CSV-Dateien speichern Daten zeilenweise als Text, wobei die einzelnen Werte durch Kommas und die Datensätze durch Zeilenumbrüche getrennt werden. Sie sind eine praktische, menschenlesbare und weit verbreitete Möglichkeit, Daten in einer Datei zu speichern.

Die CSV-Datei enthält zwei Spalten: *Datum* und *Temperatur*. Die *Datum* -Spalte enthält das aktuelle Datum und die Uhrzeit, zu der die Nachricht beim Server eingegangen ist. Die *Temperatur* stammt aus der Telemetrienachricht.

1. Wiederholen Sie die Schritte aus Lektion 4, um Servercode zu erstellen, der Telemetriedaten abonniert. Sie müssen keinen Code zum Veröffentlichen von Befehlen hinzufügen.

    Gehen Sie dazu wie folgt vor:

    * Konfigurieren und aktivieren Sie eine virtuelle Python-Umgebung

    * Installieren Sie das pip-Paket paho-mqtt

    * Schreiben Sie den Code, der MQTT-Nachrichten abruft, die zum Telemetrie-Thema veröffentlicht werden

      > ⚠️ Bei Bedarf finden Sie in [der Anleitung aus Lektion 4 Informationen zum Erstellen einer Python-App, die Telemetriedaten empfängt](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Benennen Sie den Ordner für dieses Projekt `temperature-sensor-server`.

1. Stellen Sie sicher, dass `client_name` dieses Projekt widerspiegelt:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Fügen Sie die folgenden Imports am Anfang der Datei unterhalb der vorhandenen Imports ein:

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

    Mit diesem Code werden Konstanten für den Namen der zu schreibenden Datei und für die Namen der Spaltenüberschriften der CSV-Datei deklariert. Die erste Zeile einer CSV-Datei enthält üblicherweise die durch Kommas getrennten Spaltenüberschriften.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Füge den folgenden Code am Ende der `handle_telemetry` Funktion hinzu:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Dieser Code öffnet die CSV-Datei und hängt dann eine neue Zeile an. Die Zeile enthält das aktuelle Datum und die aktuelle Uhrzeit in einem für Menschen lesbaren Format, gefolgt von der vom IoT-Gerät empfangenen Temperatur. Die Daten werden im [ISO-8601-Format](https://wikipedia.org/wiki/ISO_8601) mit Zeitzone, aber ohne Mikrosekunden gespeichert.

1. Führe diesen Code wie zuvor aus und stelle sicher, dass dein IoT-Gerät Daten sendet. Eine CSV-Datei namens `temperature.csv` wird im selben Ordner erstellt. Wenn du sie öffnest, siehst du das Datum/und die Uhrzeiten sowie die Temperaturmessungen:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Führe diesen Code eine Weile aus, um Daten zu erfassen. Idealerweise solltest du ihn einen ganzen Tag lang ausführen, um genügend Daten für die GDD-Berechnungen zu sammeln.

    > 💁 Wenn du das virtuelle IoT-Gerät verwendest, aktiviere das Kontrollkästchen „Zufällig“ und lege einen Bereich fest, damit nicht jedes Mal dieselbe Temperatur zurückgegeben wird.
    ![Aktiviere das Kontrollkästchen „Zufällig“ und lege einen Bereich fest](../../../../../translated_images/de/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Wenn du das einen ganzen Tag lang ausführen möchtest, musst du sicherstellen, dass der Computer, auf dem dein Servercode läuft, nicht in den Ruhezustand wechselt. Ändere dazu entweder die Energieeinstellungen oder führe etwas wie [dieses Python-Skript aus, das das System wach hält](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Diesen Code findest du im Ordner [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Aufgabe – GDD anhand der gespeicherten Daten berechnen

Sobald der Server Temperaturdaten erfasst hat, lässt sich der GDD-Wert für eine Pflanze berechnen.

So gehst du dabei manuell vor:

1. Ermittle die Basistemperatur der Pflanze. Bei Erdbeeren beträgt die Basistemperatur beispielsweise 10 °C.

1. Ermittle anhand der `temperature.csv`die höchste und niedrigste Temperatur des Tages

1. Berechne den GDD-Wert mithilfe der zuvor angegebenen Formel

Wenn die Höchsttemperatur des Tages beispielsweise 25 °C und die Tiefsttemperatur 12 °C beträgt:

![GDD = (25 + 12) geteilt durch 2, anschließend 10 vom Ergebnis abziehen; das ergibt 8,5](../../../../../translated_images/de/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Die Erdbeeren haben also **8.5** GDD erhalten. Erdbeeren benötigen etwa 250 GDD, um Früchte zu tragen – bis dahin dauert es also noch eine Weile.

---

## 🚀 Herausforderung

Pflanzen benötigen zum Wachsen mehr als nur Wärme. Was brauchen sie noch?

Finde heraus, ob es Sensoren gibt, mit denen sich diese Faktoren messen lassen. Gibt es auch Aktoren, mit denen sich diese Werte steuern lassen? Wie würdest du ein oder mehrere IoT-Geräte zusammenstellen, um das Pflanzenwachstum zu optimieren?

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Rückblick und Selbststudium

* Lies mehr über digitale Landwirtschaft auf der [Wikipedia-Seite zur digitalen Landwirtschaft](https://wikipedia.org/wiki/Digital_agriculture). Lies auch mehr über Präzisionslandwirtschaft auf der [Wikipedia-Seite zur Präzisionslandwirtschaft](https://wikipedia.org/wiki/Precision_agriculture).
* Die vollständige Berechnung der Growing Degree Days ist komplizierter als die hier vorgestellte vereinfachte Berechnung. Auf der [Wikipedia-Seite zu Growing Degree Days](https://wikipedia.org/wiki/Growing_degree-day).
* erfährst du mehr über die kompliziertere Gleichung und den Umgang mit Temperaturen unterhalb des Basiswerts. [Auch bei den heutigen Anbaumethoden könnte es in Zukunft zu Nahrungsmittelknappheit kommen. In diesem](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## YouTube-Video über die Hightech-Farmen der Zukunft

[Visualisiere GDD-Daten mit einem Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->