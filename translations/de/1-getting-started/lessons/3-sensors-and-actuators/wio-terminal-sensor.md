# Einen Sensor hinzufügen – Wio Terminal

In diesem Teil der Lektion verwendest du den Lichtsensor deines Wio Terminals.

## Hardware

Der Sensor für diese Lektion ist ein **Lichtsensor** mit einer [Fotodiode](https://wikipedia.org/wiki/Photodiode) zur Umwandlung von Licht in ein elektrisches Signal. Dieser analoge Sensor sendet einen ganzzahligen Wert zwischen 0 und 1.023, der die relative Lichtmenge angibt und keiner standardisierten Maßeinheit wie [Lux](https://wikipedia.org/wiki/Lux).

entspricht. Der Lichtsensor ist in das Wio Terminal integriert und durch das durchsichtige Kunststofffenster auf der Rückseite sichtbar.

![Der Lichtsensor auf der Rückseite des Wio Terminals](../../../../../translated_images/de/wio-light-sensor.b1f529f3c95f5165.webp)

## Den Lichtsensor programmieren

Das Gerät kann nun so programmiert werden, dass es den integrierten Lichtsensor verwendet.

### Aufgabe

Programmiere das Gerät.

1. Öffne das Nachtlichtprojekt in VS Code, das du im vorherigen Teil dieser Aufgabe erstellt hast

1. Füge die folgende Zeile am Ende der `setup` Funktion hinzu:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Diese Zeile konfiguriert die Pins, die zur Kommunikation mit der Sensorhardware verwendet werden.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Lösche den Inhalt der `loop` Funktion.

1. Füge den folgenden Code in die nun leere `loop` Funktion ein.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Dieser Code liest einen analogen Wert vom `WIO_LIGHT` Pin. Dabei wird ein Wert zwischen 0 und 1.023 vom integrierten Lichtsensor ausgelesen. Dieser Wert wird anschließend an die serielle Schnittstelle gesendet, sodass du ihn im Serial Monitor ablesen kannst, während dieser Code ausgeführt wird. `Serial.print` schreibt den Text ohne abschließenden Zeilenumbruch, sodass jede Zeile mit `Light value:` beginnt und mit dem tatsächlichen Lichtwert endet.

1. Füge eine kurze Verzögerung von einer Sekunde hinzu (1.000 ms) am Ende der `loop` Funktion, da die Lichtstärke nicht ständig überprüft werden muss. Eine Verzögerung senkt den Stromverbrauch des Geräts.

    ```cpp
    delay(1000);
    ```

1. Verbinde das Wio Terminal wieder mit deinem Computer und lade den neuen Code wie zuvor hoch.

1. Öffne den Serial Monitor. Die Lichtwerte werden im Terminal ausgegeben. Bedecke den Lichtsensor auf der Rückseite des Wio Terminals und lege ihn wieder frei; die Werte ändern sich.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 Du findest diesen Code im Ordner [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 Das Hinzufügen eines Sensors zu deinem Nachtlichtprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->