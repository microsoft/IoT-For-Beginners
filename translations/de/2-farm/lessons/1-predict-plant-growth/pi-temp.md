# Temperatur messen – Raspberry Pi

In diesem Teil der Lektion fügst du deinem Raspberry Pi einen Temperatursensor hinzu.

## Hardware

Der Sensor, den du verwenden wirst, ist ein [DHT11-Feuchtigkeits- und Temperatursensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), der zwei Sensoren in einem Gehäuse vereint. Diese Sensoren sind recht beliebt; viele kommerziell erhältliche Sensoren kombinieren Temperatur, Luftfeuchtigkeit und manchmal auch den Luftdruck. Die Temperaturkomponente ist ein negativer Temperaturkoeffizient- (NTC) Thermistor, also ein Thermistor, dessen Widerstand mit steigender Temperatur abnimmt.

Dies ist ein digitaler Sensor und verfügt daher über einen integrierten ADC, der ein digitales Signal mit Temperatur- und Luftfeuchtigkeitsdaten erzeugt, die der Mikrocontroller auslesen kann.

### Den Temperatursensor anschließen

Der Grove-Temperatursensor kann an den Raspberry Pi angeschlossen werden.

#### Aufgabe

Den Temperatursensor anschließen

![Ein Grove-Temperatursensor](../../../../../translated_images/de/grove-dht11.07f8eafceee17004.webp)

1. Stecke ein Ende eines Grove-Kabels in die Buchse am Feuchtigkeits- und Temperatursensor. Es passt nur in einer Richtung hinein.

1. Schließe bei ausgeschaltetem Raspberry Pi das andere Ende des Grove-Kabels an die digitale Buchse mit der Kennzeichnung **D5** auf dem am Pi befestigten Grove Base Hat an. Diese Buchse ist die zweite von links in der Reihe neben den GPIO-Pins.

![Der Grove-Temperatursensor ist an Buchse A0 angeschlossen](../../../../../translated_images/de/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Den Temperatursensor programmieren

Das Gerät kann jetzt so programmiert werden, dass es den angeschlossenen Temperatursensor verwendet.

### Aufgabe

Programmiere das Gerät.

1. Schalte den Pi ein und warte, bis er gestartet ist

1. Starte VS Code entweder direkt auf dem Pi oder stelle über die Erweiterung Remote SSH eine Verbindung her.

    > ⚠️ Bei Bedarf findest du [die Anleitung zum Einrichten und Starten von VS Code in Lektion 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Erstelle im Terminal einen neuen Ordner im `pi` Home-Verzeichnis des Benutzers mit dem Namen `temperature-sensor`. Erstelle in diesem Ordner eine Datei mit dem Namen `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Öffne diesen Ordner in VS Code

1. Um den Temperatur- und Luftfeuchtigkeitssensor zu verwenden, muss ein zusätzliches Pip-Paket installiert werden. Führe im Terminal von VS Code den folgenden Befehl aus, um dieses Pip-Paket auf dem Pi zu installieren:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Füge den folgenden Code in die `app.py` -Datei ein, um die erforderlichen Bibliotheken zu importieren:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Die `from seeed_dht import DHT` -Anweisung importiert die `DHT` Sensor-Klasse zur Verwendung eines Grove-Temperatursensors aus dem `seeed_dht` -Modul.

1. Füge den folgenden Code nach dem obigen Code ein, um eine Instanz der Klasse zu erstellen, die den Temperatursensor verwaltet:

    ```python
    sensor = DHT("11", 5)
    ```

    Damit wird eine Instanz der `DHT` -Klasse erstellt, die den **D**igital **H**umidity- und **T**emperature-Sensor verwaltet. Der erste Parameter gibt an, dass der verwendete Sensor ein *DHT11* -Sensor ist – die verwendete Bibliothek unterstützt auch andere Varianten dieses Sensors. Der zweite Parameter gibt an, dass der Sensor mit dem digitalen Anschluss `D5` am Grove Base Hat verbunden ist.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Füge nach dem obigen Code eine Endlosschleife hinzu, die den Wert des Temperatursensors abfragt und in der Konsole ausgibt:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Der Aufruf von `sensor.read()` gibt ein Tupel mit Luftfeuchtigkeit und Temperatur zurück. Du benötigst nur den Temperaturwert, daher wird die Luftfeuchtigkeit ignoriert. Anschließend wird der Temperaturwert in der Konsole ausgegeben.

1. Füge am Ende der `loop` eine kurze Pause von zehn Sekunden ein, da die Temperatur nicht ständig überprüft werden muss. Eine Pause verringert den Stromverbrauch des Geräts.

    ```python
    time.sleep(10)
    ```

1. Führe im VS-Code-Terminal Folgendes aus, um deine Python-App zu starten:

    ```sh
    python3 app.py
    ```

    In der Konsole sollten Temperaturwerte ausgegeben werden. Erwärme den Sensor, indem du zum Beispiel deinen Daumen darauf legst oder einen Ventilator verwendest, und beobachte, wie sich die Werte ändern:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Diesen Code findest du im [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) -Ordner.

😀 Dein Temperatursensorprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->