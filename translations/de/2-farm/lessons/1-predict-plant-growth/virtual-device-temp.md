# Temperatur messen – Virtuelle IoT-Hardware

In diesem Teil der Lektion fügen Sie Ihrem virtuellen IoT-Gerät einen Temperatursensor hinzu.

## Virtuelle Hardware

Das virtuelle IoT-Gerät verwendet einen simulierten digitalen Grove-Feuchtigkeits- und Temperatursensor. So entspricht dieses Labor der Verwendung eines Raspberry Pi mit einem physischen Grove-DHT11-Sensor.

Der Sensor kombiniert einen **Temperatursensor** mit einem **Feuchtigkeitssensor**, aber in diesem Labor interessiert Sie nur die Komponente des Temperatursensors. Bei einem physischen IoT-Gerät wäre der Temperatursensor ein [Thermistor](https://wikipedia.org/wiki/Thermistor) der die Temperatur misst, indem er eine Änderung des Widerstands bei einer Temperaturänderung erfasst. Temperatursensoren sind in der Regel digitale Sensoren, die den gemessenen Widerstand intern in eine Temperatur in Grad Celsius umwandeln (oder in Kelvin oder Fahrenheit).

### Sensoren zu CounterFit hinzufügen

Um einen virtuellen Feuchtigkeits- und Temperatursensor zu verwenden, müssen Sie der CounterFit-App die beiden Sensoren hinzufügen

#### Aufgabe – Sensoren zu CounterFit hinzufügen

Fügen Sie der CounterFit-App die Feuchtigkeits- und Temperatursensoren hinzu.

1. Erstellen Sie auf Ihrem Computer in einem Ordner namens `temperature-sensor` eine neue Python-App mit einer einzelnen Datei namens `app.py` und einer virtuellen Python-Umgebung, und fügen Sie die CounterFit-Pip-Pakete hinzu.

    > ⚠️ Bei Bedarf finden Sie [die Anleitung zum Erstellen und Einrichten eines CounterFit-Python-Projekts in Lektion 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installieren Sie ein zusätzliches Pip-Paket, um einen CounterFit-Shim für den DHT11-Sensor zu installieren. Führen Sie die Installation in einem Terminal mit aktivierter virtueller Umgebung aus.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Stellen Sie sicher, dass die CounterFit-Web-App ausgeführt wird

1. Erstellen Sie einen Feuchtigkeitssensor:

    1. Wählen Sie im Feld *Sensor erstellen* im Bereich *Sensoren* das Dropdown-Menü *Sensortyp* aus und wählen Sie *Luftfeuchtigkeit*.

    1. Lassen Sie *Einheiten* auf *Prozent*

    1. Stellen Sie sicher, dass *Pin* auf *5*

    1. eingestellt ist. Wählen Sie die Schaltfläche **Hinzufügen** aus, um den Feuchtigkeitssensor an Pin 5 zu erstellen

    ![Einstellungen des Feuchtigkeitssensors](../../../../../translated_images/de/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Der Feuchtigkeitssensor wird erstellt und in der Sensorliste angezeigt.

    ![Der erstellte Feuchtigkeitssensor](../../../../../translated_images/de/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Erstellen Sie einen Temperatursensor:

    1. Wählen Sie im Feld *Sensor erstellen* im Bereich *Sensoren* das Dropdown-Menü *Sensortyp* aus und wählen Sie *Temperatur*.

    1. Lassen Sie *Einheiten* auf *Celsius*

    1. Stellen Sie sicher, dass *Pin* auf *6*

    1. eingestellt ist. Wählen Sie die Schaltfläche **Hinzufügen** aus, um den Temperatursensor an Pin 6 zu erstellen

    ![Einstellungen des Temperatursensors](../../../../../translated_images/de/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Der Temperatursensor wird erstellt und in der Sensorliste angezeigt.

    ![Der erstellte Temperatursensor](../../../../../translated_images/de/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Temperatursensor-App programmieren

Die Temperatursensor-App kann nun mithilfe der CounterFit-Sensoren programmiert werden.

### Aufgabe – Temperatursensor-App programmieren

Programmieren Sie die Temperatursensor-App.

1. Stellen Sie sicher, dass die `temperature-sensor` App in VS Code geöffnet ist

1. Öffnen Sie die `app.py` Datei

1. Fügen Sie am Anfang von `app.py` den folgenden Code ein, um die App mit CounterFit zu verbinden:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Fügen Sie der `app.py` Datei den folgenden Code hinzu, um die erforderlichen Bibliotheken zu importieren:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Die `from seeed_dht import DHT` Anweisung importiert die `DHT` Sensorklasse, um mithilfe eines Shims aus dem `counterfit_shims_seeed_python_dht` Modul mit einem virtuellen Grove-Temperatursensor zu interagieren.

1. Fügen Sie nach dem obigen Code den folgenden Code hinzu, um eine Instanz der Klasse zu erstellen, die den virtuellen Feuchtigkeits- und Temperatursensor verwaltet:

    ```python
    sensor = DHT("11", 5)
    ```

    Damit wird eine Instanz der `DHT` Klasse deklariert, die den virtuellen **L**uftfeuchtigkeits- **L**uftfeuchtigkeit und **T**emperatursensor verwaltet. Der erste Parameter teilt dem Code mit, dass es sich um einen virtuellen *DHT11* Sensor handelt. Der zweite Parameter teilt dem Code mit, dass der Sensor an Port `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Fügen Sie nach dem obigen Code eine Endlosschleife hinzu, die den Wert des Temperatursensors abfragt und in der Konsole ausgibt:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Der Aufruf von `sensor.read()` gibt ein Tupel aus Luftfeuchtigkeit und Temperatur zurück. Sie benötigen nur den Temperaturwert, daher wird die Luftfeuchtigkeit ignoriert. Anschließend wird der Temperaturwert in der Konsole ausgegeben.

1. Fügen Sie am Ende von `loop` eine kurze Pause von zehn Sekunden ein, da die Temperaturwerte nicht kontinuierlich überprüft werden müssen. Eine Pause verringert den Stromverbrauch des Geräts.

    ```python
    time.sleep(10)
    ```

1. Führen Sie im VS-Code-Terminal mit aktivierter virtueller Umgebung den folgenden Befehl aus, um Ihre Python-App zu starten:

    ```sh
    python app.py
    ```

1. Ändern Sie in der CounterFit-App den Wert des Temperatursensors, den die App auslesen wird. Sie können dies auf zwei Arten tun:

    * Geben Sie eine Zahl in das Feld *Wert* des Temperatursensors ein und wählen Sie anschließend die Schaltfläche **Festlegen** aus. Die eingegebene Zahl ist der vom Sensor zurückgegebene Wert.

    * Aktivieren Sie das Kontrollkästchen *Zufällig* und geben Sie einen *Mindest-* und einen *Höchstwert* ein. Wählen Sie anschließend die Schaltfläche **Festlegen** aus. Bei jeder Messung des Sensors wird ein zufälliger Wert zwischen *Mindestwert* und *Höchstwert*.

    Die festgelegten Werte sollten in der Konsole angezeigt werden. Ändern Sie die Einstellungen für *Wert* oder *Zufällig* um zu sehen, wie sich der Wert ändert.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Diesen Code finden Sie im Ordner [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Ihr Programm für den Temperatursensor funktioniert erfolgreich!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->