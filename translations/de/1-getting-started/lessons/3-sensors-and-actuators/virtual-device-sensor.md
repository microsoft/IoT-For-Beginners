# Ein Nachtlicht erstellen – virtuelle IoT-Hardware

In diesem Teil der Lektion fügen Sie Ihrem virtuellen IoT-Gerät einen Lichtsensor hinzu.

## Virtuelle Hardware

Das Nachtlicht benötigt einen Sensor, der in der CounterFit-App erstellt wird.

Der Sensor ist ein **Lichtsensor**. In einem physischen IoT-Gerät wäre es eine [Fotodiode](https://wikipedia.org/wiki/Photodiode) , die Licht in ein elektrisches Signal umwandelt. Lichtsensoren sind analoge Sensoren, die einen ganzzahligen Wert zurückgeben, der die relative Lichtmenge angibt und keiner standardisierten Maßeinheit wie [Lux](https://wikipedia.org/wiki/Lux).

### Sensoren zu CounterFit hinzufügen

Um einen virtuellen Lichtsensor zu verwenden, müssen Sie ihn der CounterFit-App hinzufügen.

#### Aufgabe – Sensoren zu CounterFit hinzufügen

Fügen Sie der CounterFit-App den Lichtsensor hinzu.

1. Stellen Sie sicher, dass die CounterFit-Web-App aus dem vorherigen Teil dieser Aufgabe noch läuft. Falls nicht, starten Sie sie.

1. Erstellen Sie einen Lichtsensor:

    1. Geben Sie im *Create sensor* Feld im *Sensors* Bereich das Dropdownmenü für das *Sensor type* Feld auf und wählen Sie *Light*.

    1. Lassen Sie *Units* auf *NoUnits*

    1. Stellen Sie sicher, dass der *Pin* auf *0*

    1. Wählen Sie die Schaltfläche **Add** aus, um den Lichtsensor an Pin 0 zu erstellen.

    ![Einstellungen des Lichtsensors](../../../../../translated_images/de/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Der Lichtsensor wird erstellt und in der Sensorliste angezeigt.

    ![Der erstellte Lichtsensor](../../../../../translated_images/de/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Den Lichtsensor programmieren

Das Gerät kann nun so programmiert werden, dass es den integrierten Lichtsensor verwendet.

### Aufgabe – den Lichtsensor programmieren

Programmieren Sie das Gerät.

1. Öffnen Sie das Nachtlichtprojekt, das Sie im vorherigen Teil dieser Aufgabe erstellt haben, in VS Code. Beenden Sie das Terminal und erstellen Sie es neu, um sicherzustellen, dass es gegebenenfalls in der virtuellen Umgebung ausgeführt wird.

1. Öffnen Sie die `app.py` Datei

1. Fügen Sie den folgenden Code am Anfang der `app.py` Datei zusammen mit den übrigen `import` Import-Anweisungen ein, um einige benötigte Bibliotheken zu importieren:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Die `import time` Anweisung importiert das Python- `time` Modul, das später in dieser Aufgabe verwendet wird.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Fügen Sie den folgenden Code am Ende der Datei ein, um Instanzen von Klassen zu erstellen, die den Lichtsensor verwalten:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Die Zeile `light_sensor = GroveLightSensor(0)` erstellt eine Instanz der `GroveLightSensor` Klasse und verbindet sie mit Pin **0** – dem CounterFit-Grove-Pin, an den der Lichtsensor angeschlossen ist.

1. Fügen Sie nach dem obigen Code eine Endlosschleife hinzu, die den Wert des Lichtsensors abfragt und in der Konsole ausgibt:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Damit wird der aktuelle Lichtpegel mithilfe der Eigenschaft `light` der `GroveLightSensor` Klasse ausgelesen. Diese Eigenschaft liest den analogen Wert vom Pin aus. Anschließend wird dieser Wert in der Konsole ausgegeben.

1. Fügen Sie am Ende der `while` Schleife eine kurze Pause von einer Sekunde ein, da die Lichtpegel nicht ständig überprüft werden müssen. Eine Pause verringert den Stromverbrauch des Geräts.

    ```python
    time.sleep(1)
    ```

1. Führen Sie im VS-Code-Terminal Folgendes aus, um Ihre Python-App zu starten:

    ```sh
    python3 app.py
    ```

    Die Lichtwerte werden in der Konsole ausgegeben. Anfangs beträgt dieser Wert 0.

1. Ändern Sie in der CounterFit-App den Wert des Lichtsensors, den die App ausliest. Dazu gibt es zwei Möglichkeiten:

    * Geben Sie im Feld *Value* für den Lichtsensor eine Zahl ein und wählen Sie dann die Schaltfläche **Set** aus. Die eingegebene Zahl wird als Wert vom Sensor zurückgegeben.

    * Aktivieren Sie das Kontrollkästchen *Random* und geben Sie einen *Min* und einen *Max* Wert ein. Wählen Sie dann die Schaltfläche **Set** aus. Bei jeder Messung des Sensors wird eine zufällige Zahl zwischen *Min* und *Max*.

    Die festgelegten Werte werden in der Konsole ausgegeben. Ändern Sie die Einstellungen *Value* oder *Random* , damit sich der Wert ändert.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Diesen Code finden Sie im Ordner [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Ihr Nachtlichtprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->