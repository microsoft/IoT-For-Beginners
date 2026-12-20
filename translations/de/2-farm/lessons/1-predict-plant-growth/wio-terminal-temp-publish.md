# Temperatur veröffentlichen – Wio Terminal

In diesem Teil der Lektion veröffentlichst du die vom Wio Terminal erfassten Temperaturwerte über MQTT, damit sie später zur Berechnung der GDD verwendet werden können.

## Temperatur veröffentlichen

Sobald die Temperatur gemessen wurde, kann sie über MQTT an einen „Server“-Code gesendet werden, der die Werte ausliest und speichert, damit sie für eine GDD-Berechnung bereitstehen. Mikrocontroller lesen die Uhrzeit nicht von Haus aus aus dem Internet aus und verfolgen sie auch nicht mit einer Echtzeituhr. Das Gerät muss dafür programmiert werden, sofern es über die nötige Hardware verfügt.

Um die Sache für diese Lektion zu vereinfachen, wird die Uhrzeit nicht zusammen mit den Sensordaten gesendet. Stattdessen kann der Servercode sie später hinzufügen, wenn er die Nachrichten empfängt.

### Aufgabe

Programmiere das Gerät so, dass es die Temperaturdaten veröffentlicht.

1. Öffne das `temperature-sensor` Wio-Terminal-Projekt

1. Wiederhole die Schritte aus Lektion 4, um eine Verbindung zu MQTT herzustellen und Telemetriedaten zu senden. Du verwendest denselben öffentlichen Mosquitto-Broker.

    Die Schritte dafür sind:

    - Füge die Seeed-WiFi- und MQTT-Bibliotheken zur `.ini` Datei hinzu
    - Füge die Konfigurationsdatei und den Code hinzu, um eine Verbindung zu WiFi herzustellen
    - Füge den Code hinzu, um eine Verbindung zum MQTT-Broker herzustellen
    - Füge den Code zum Veröffentlichen von Telemetriedaten hinzu

    > ⚠️ Beachte bei Bedarf die [Anleitung zum Herstellen einer MQTT-Verbindung](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) und die [Anleitung zum Senden von Telemetriedaten](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) aus Lektion 4.

1. Stelle sicher, dass die `CLIENT_NAME` in der `config.h` Header-Datei dieses Projekt widerspiegelt:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Sende für die Telemetriedaten statt eines Lichtwerts den vom DHT-Sensor gemessenen Temperaturwert in einer Eigenschaft des JSON-Dokuments namens `temperature` indem du die `loop` Funktion in `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Der Temperaturwert muss nicht sehr oft gemessen werden – er ändert sich in kurzer Zeit kaum. Lege daher die `delay` in der `loop` Funktion auf 10 Minuten fest:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Die `delay` Funktion erwartet die Zeit in Millisekunden. Damit der Wert leichter lesbar ist, wird er als Ergebnis einer Berechnung übergeben. 1.000 ms pro Sekunde, 60 s pro Minute, also 10 x (60 s pro Minute) x (1.000 ms pro Sekunde) ergibt eine Verzögerung von 10 Minuten.

1. Lade den Code auf dein Wio Terminal hoch und verwende den seriellen Monitor, um zu sehen, wie die Temperatur an den MQTT-Broker gesendet wird.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Diesen Code findest du im [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) Ordner.

😀 Du hast die Temperatur erfolgreich als Telemetriedaten von deinem Gerät veröffentlicht.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->