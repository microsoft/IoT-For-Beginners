# Nähe erkennen – Raspberry Pi

In diesem Teil der Lektion fügst du deinem Raspberry Pi einen Näherungssensor hinzu und liest damit Entfernungen aus.

## Hardware

Der Raspberry Pi benötigt einen Näherungssensor.

Der Sensor, den du verwenden wirst, ist ein [Grove-Time-of-Flight-Abstandssensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Dieser Sensor verwendet ein Laser-Entfernungsmodul, um Entfernungen zu erkennen. Der Messbereich dieses Sensors reicht von 10 mm bis 2000 mm (1 cm bis 2 m), und er liefert in diesem Bereich recht genaue Werte. Entfernungen über 1000 mm werden als 8109 mm ausgegeben.

Der Laser-Entfernungsmesser befindet sich auf der Rückseite des Sensors, also auf der dem Grove-Anschluss gegenüberliegenden Seite.

Dies ist ein I<sup>2</sup>C-Sensor.

### Den Time-of-Flight-Sensor anschließen

Der Grove-Time-of-Flight-Sensor kann an den Raspberry Pi angeschlossen werden.

#### Aufgabe – den Time-of-Flight-Sensor anschließen

Schließe den Time-of-Flight-Sensor an.

![Ein Grove-Time-of-Flight-Sensor](../../../../../translated_images/de/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Stecke ein Ende eines Grove-Kabels in den Anschluss des Time-of-Flight-Sensors. Es lässt sich nur in einer Richtung einstecken.

1. Schalte den Raspberry Pi aus und verbinde das andere Ende des Grove-Kabels mit einer der I<sup>2</sup>C-Buchsen mit der Kennzeichnung **I<sup>2</sup>C** auf dem am Pi angeschlossenen Grove-Base-Hat. Diese Buchsen befinden sich in der unteren Reihe, am gegenüberliegenden Ende der GPIO-Pins und neben dem Steckplatz für das Kamerakabel.

![Der Grove-Time-of-Flight-Sensor, angeschlossen an die I²C-Buchse](../../../../../translated_images/de/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Den Time-of-Flight-Sensor programmieren

Der Raspberry Pi kann jetzt so programmiert werden, dass er den angeschlossenen Time-of-Flight-Sensor verwendet.

### Aufgabe – den Time-of-Flight-Sensor programmieren

Programmiere das Gerät.

1. Schalte den Pi ein und warte, bis er gestartet ist.

1. Öffne den `fruit-quality-detector` Code in VS Code, entweder direkt auf dem Pi oder über die Remote-SSH-Erweiterung.

1. Installiere das rpi-vl53l0x-Pip-Paket, ein Python-Paket zur Ansteuerung eines VL53L0X-Time-of-Flight-Abstandssensors. Installiere es mit diesem pip-Befehl

    ```sh
    pip install rpi-vl53l0x
    ```

1. Erstelle in diesem Projekt eine neue Datei mit dem Namen `distance-sensor.py`.

    > 💁 Eine einfache Möglichkeit, mehrere IoT-Geräte zu simulieren, besteht darin, für jedes Gerät eine andere Python-Datei zu verwenden und sie dann gleichzeitig auszuführen.

1. Füge dieser Datei den folgenden Code hinzu:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Damit werden die Grove-I<sup>2</sup>C-Bus-Bibliothek und eine Sensorbibliothek für die im Grove-Time-of-Flight-Sensor verbaute Sensorhardware importiert.

1. Füge darunter den folgenden Code hinzu, um auf den Sensor zuzugreifen:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Mit diesem Code wird ein Abstandssensor über den Grove-I<sup>2</sup>C-Bus definiert und anschließend gestartet.

1. Füge zum Schluss eine Endlosschleife hinzu, die Entfernungen ausliest:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Dieser Code wartet, bis ein Wert vom Sensor ausgelesen werden kann, und gibt ihn dann in der Konsole aus.

1. Führe diesen Code aus.

    > 💁 Vergiss nicht, dass diese Datei `distance-sensor.py`! heißt. Achte darauf, sie mit Python und nicht mit `app.py`.

1. In der Konsole werden Entfernungswerte angezeigt. Platziere Objekte in der Nähe des Sensors, dann siehst du die gemessene Entfernung:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Der Entfernungsmesser befindet sich auf der Rückseite des Sensors. Achte deshalb darauf, beim Messen die richtige Seite zu verwenden.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/de/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Diesen Code findest du im Ordner [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Dein Näherungssensor-Programm funktioniert!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->