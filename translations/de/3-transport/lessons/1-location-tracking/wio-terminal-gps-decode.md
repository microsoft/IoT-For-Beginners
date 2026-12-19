# GPS-Daten dekodieren – Wio Terminal

In diesem Teil der Lektion dekodieren Sie die vom GPS-Sensor gelesenen NMEA-Nachrichten mit dem Wio Terminal und extrahieren den Breiten- und Längengrad.

## GPS-Daten dekodieren

Sobald die rohen NMEA-Daten über den seriellen Anschluss gelesen wurden, können sie mithilfe einer Open-Source-NMEA-Bibliothek dekodiert werden.

### Aufgabe – GPS-Daten dekodieren

Programmieren Sie das Gerät so, dass es die GPS-Daten dekodiert.

1. Öffnen Sie das `gps-sensor` App-Projekt, falls es nicht bereits geöffnet ist

1. Fügen Sie eine Bibliotheksabhängigkeit für die [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) Bibliothek zur Projektdatei hinzu. Diese Bibliothek enthält Code zum Dekodieren von NMEA-Daten. `platformio.ini` Datei hinzu. Diese Bibliothek enthält Code zum Dekodieren von NMEA-Daten.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. Fügen Sie in `main.cpp`eine Include-Direktive für die TinyGPSPlus-Bibliothek hinzu:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Deklarieren Sie unterhalb der Deklaration von `Serial3`ein TinyGPSPlus-Objekt zur Verarbeitung der NMEA-Sätze:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Ändern Sie den Inhalt der `printGPSData` -Funktion wie folgt:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    Dieser Code liest das nächste Zeichen vom seriellen UART-Anschluss in den `gps` NMEA-Decoder ein. Nach jedem Zeichen wird geprüft, ob der Decoder einen gültigen Satz gelesen hat, und anschließend, ob er eine gültige Position gelesen hat. Ist die Position gültig, wird sie zusammen mit der Anzahl der Satelliten, die zu dieser Positionsbestimmung beigetragen haben, an den seriellen Monitor gesendet.

1. Erstellen Sie den Code und laden Sie ihn auf das Wio Terminal hoch.

1. Nach dem Hochladen können Sie die GPS-Positionsdaten mithilfe des seriellen Monitors überwachen.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Diesen Code finden Sie im [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) Ordner.

😀 Ihr GPS-Sensorprogramm mit Daten-Dekodierung war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->