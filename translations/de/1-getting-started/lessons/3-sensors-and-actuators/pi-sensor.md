# Ein Nachtlicht bauen – Raspberry Pi

In diesem Teil der Lektion fügst du deinem Raspberry Pi einen Lichtsensor hinzu.

## Hardware

Der Sensor für diese Lektion ist ein **Lichtsensor** der eine [Photodiode](https://wikipedia.org/wiki/Photodiode) verwendet, um Licht in ein elektrisches Signal umzuwandeln. Dieser analoge Sensor sendet einen ganzzahligen Wert von 0 bis 1.000, der die relative Lichtmenge angibt und keiner standardisierten Maßeinheit wie [Lux](https://wikipedia.org/wiki/Lux).

Der Lichtsensor ist ein externer Grove-Sensor und muss mit dem Grove Base Hat auf dem Raspberry Pi verbunden werden.

### Den Lichtsensor anschließen

Der Grove-Lichtsensor zur Erkennung der Lichtstärke muss mit dem Raspberry Pi verbunden werden.

#### Aufgabe – Den Lichtsensor anschließen

Schließe den Lichtsensor an

![Ein Grove-Lichtsensor](../../../../../translated_images/de/grove-light-sensor.b8127b7c434e632d.webp)

1. Stecke ein Ende eines Grove-Kabels in die Buchse am Lichtsensormodul. Es passt nur in einer Ausrichtung hinein.

1. Schließe bei ausgeschaltetem Raspberry Pi das andere Ende des Grove-Kabels an die analoge Buchse mit der Bezeichnung **A0** am Grove Base Hat an, der am Pi angebracht ist. Diese Buchse ist die zweite von rechts in der Buchsenreihe neben den GPIO-Pins.

![Der Grove-Lichtsensor ist an Buchse A0 angeschlossen](../../../../../translated_images/de/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Den Lichtsensor programmieren

Das Gerät kann jetzt mithilfe des Grove-Lichtsensors programmiert werden.

### Aufgabe – Den Lichtsensor programmieren

Programmiere das Gerät.

1. Schalte den Pi ein und warte, bis er hochgefahren ist

1. Öffne das Nachtlichtprojekt in VS Code, das du im vorherigen Teil dieser Aufgabe erstellt hast. Führe es entweder direkt auf dem Pi aus oder verbinde dich über die Remote-SSH-Erweiterung.

1. Öffne die `app.py` Datei und entferne den gesamten Code daraus

1. Füge den folgenden Code zur `app.py` Datei hinzu, um einige benötigte Bibliotheken zu importieren:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Die `import time` Anweisung importiert das `time` Modul, das später in dieser Aufgabe verwendet wird.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Füge den folgenden Code nach dem obigen Code ein, um eine Instanz der Klasse zu erstellen, die den Lichtsensor verwaltet:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Die Zeile `light_sensor = GroveLightSensor(0)` erstellt eine Instanz der `GroveLightSensor` Klasse und verbindet sie mit Pin **A0** – dem analogen Grove-Pin, an den der Lichtsensor angeschlossen ist.

1. Füge nach dem obigen Code eine Endlosschleife ein, die den Wert des Lichtsensors abfragt und in der Konsole ausgibt:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Damit wird mithilfe der `light` Eigenschaft der `GroveLightSensor` Klasse die aktuelle Lichtstärke auf einer Skala von 0 bis 1.023 ausgelesen. Diese Eigenschaft liest den Analogwert des Pins aus. Dieser Wert wird dann in der Konsole ausgegeben.

1. Füge am Ende der `loop` eine kurze Pause von einer Sekunde ein, da die Lichtstärke nicht fortlaufend überprüft werden muss. Eine Pause verringert den Stromverbrauch des Geräts.

    ```python
    time.sleep(1)
    ```

1. Führe im VS-Code-Terminal den folgenden Befehl aus, um deine Python-Anwendung zu starten:

    ```sh
    python3 app.py
    ```

    Die Lichtwerte werden in der Konsole ausgegeben. Bedecke den Lichtsensor und lege ihn wieder frei; die Werte ändern sich:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Diesen Code findest du im [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) Ordner.

😀 Das Hinzufügen eines Sensors zu deinem Nachtlichtprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->