# Nähe erkennen – Virtuelle IoT-Hardware

In diesem Teil der Lektion fügst du deinem virtuellen IoT-Gerät einen Näherungssensor hinzu und liest damit die Entfernung aus.

## Hardware

Das virtuelle IoT-Gerät verwendet einen simulierten Entfernungssensor.

Bei einem physischen IoT-Gerät würdest du einen Sensor mit einem Laser-Entfernungsmodul verwenden, um die Entfernung zu erkennen.

### Den Entfernungssensor zu CounterFit hinzufügen

Um einen virtuellen Entfernungssensor zu verwenden, musst du der CounterFit-App einen hinzufügen.

#### Aufgabe – Den Entfernungssensor zu CounterFit hinzufügen

Füge der CounterFit-App den Entfernungssensor hinzu.

1. Öffne die `fruit-quality-detector` Datei in VS Code und stelle sicher, dass die virtuelle Umgebung aktiviert ist.

1. Installiere ein zusätzliches Pip-Paket, um einen CounterFit-Shim zu installieren, der mit Entfernungssensoren kommunizieren kann, indem er das [rpi-vl53l0x-Pip-Paket](https://pypi.org/project/rpi-vl53l0x/)simuliert, ein Python-Paket, das mit [einem VL53L0X-Time-of-Flight-Entfernungssensor](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/)interagiert. Stelle sicher, dass du es in einem Terminal installierst, in dem die virtuelle Umgebung aktiviert ist.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Stelle sicher, dass die CounterFit-Web-App ausgeführt wird.

1. Erstelle einen Entfernungssensor:

    1. Wähle im *Sensor erstellen* Feld im Bereich *Sensoren* das *Sensortyp* Feld aus und wähle *Entfernung*.

    1. Lasse die *Einheiten* auf `Millimeter`

    1. Dieser Sensor ist ein I<sup>2</sup>C-Sensor, stelle also die Adresse auf `0x29`. Bei einem physischen VL53L0X-Sensor wäre diese Adresse fest codiert.

    1. Wähle die **Hinzufügen** Schaltfläche aus, um den Entfernungssensor zu erstellen.

    ![Einstellungen des Entfernungssensors](../../../../../translated_images/de/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Der Entfernungssensor wird erstellt und in der Sensorenliste angezeigt.

    ![Der erstellte Entfernungssensor](../../../../../translated_images/de/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Den Entfernungssensor programmieren

Das virtuelle IoT-Gerät kann nun so programmiert werden, dass es den simulierten Entfernungssensor verwendet.

### Aufgabe – Den Time-of-Flight-Sensor programmieren

1. Erstelle eine neue Datei im `fruit-quality-detector` Projekt namens `distance-sensor.py`.

    > 💁 Eine einfache Möglichkeit, mehrere IoT-Geräte zu simulieren, besteht darin, jedes in einer anderen Python-Datei zu erstellen und sie dann gleichzeitig auszuführen.

1. Stelle mit dem folgenden Code eine Verbindung zu CounterFit her:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Füge darunter den folgenden Code hinzu:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Damit wird der Sensorbibliotheks-Shim für den VL53L0X-Time-of-Flight-Sensor importiert.

1. Füge darunter den folgenden Code hinzu, um auf den Sensor zuzugreifen:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Dieser Code deklariert einen Entfernungssensor und startet ihn anschließend.

1. Füge schließlich eine Endlosschleife hinzu, um Entfernungen auszulesen:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Dieser Code wartet, bis ein Wert vom Sensor ausgelesen werden kann, und gibt ihn dann auf der Konsole aus.

1. Führe diesen Code aus.

    > 💁 Vergiss nicht, dass diese Datei `distance-sensor.py`! Achte darauf, dies mit Python auszuführen und nicht mit `app.py`.

1. Die Entfernungsmessungen werden auf der Konsole angezeigt. Ändere den Wert in CounterFit, damit sich auch dieser Wert ändert, oder verwende Zufallswerte.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Diesen Code findest du im [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) Ordner.

😀 Dein Näherungssensorprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->