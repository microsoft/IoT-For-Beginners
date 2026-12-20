# Steuere dein Nachtlicht über das Internet – Wio Terminal

In diesem Teil der Lektion sendest du Telemetriedaten mit Lichtstärken von deinem Wio Terminal an den MQTT-Broker.

## Installiere die JSON-Arduino-Bibliotheken

Eine beliebte Methode, Nachrichten über MQTT zu senden, ist die Verwendung von JSON. Es gibt eine Arduino-Bibliothek für JSON, die das Lesen und Schreiben von JSON-Dokumenten erleichtert.

### Aufgabe

Installiere die Arduino-JSON-Bibliothek.

1. Öffne das Nachtlichtprojekt in VS Code.

1. Füge Folgendes als zusätzliche Zeile zur `lib_deps` Liste in der `platformio.ini` Datei hinzu:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Dies importiert [ArduinoJson](https://arduinojson.org), eine Arduino-Bibliothek für JSON.

## Telemetriedaten veröffentlichen

Im nächsten Schritt erstellst du ein JSON-Dokument mit Telemetriedaten und sendest es an den MQTT-Broker.

### Aufgabe – Telemetriedaten veröffentlichen

Veröffentliche Telemetriedaten beim MQTT-Broker.

1. Füge den folgenden Code am Ende der `config.h` Datei ein, um den Namen des Telemetrie-Themas für den MQTT-Broker festzulegen:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Das `CLIENT_TELEMETRY_TOPIC` ist das Thema, an das das Gerät Lichtstärken veröffentlicht.

1. Öffne die `main.cpp` Datei

1. Füge die folgende `#include` Direktive am Anfang der Datei hinzu:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Füge den folgenden Code in die `loop` Funktion ein, direkt vor dem `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    Dieser Code liest die Lichtstärke aus und erstellt mit ArduinoJson ein JSON-Dokument, das diesen Wert enthält. Anschließend wird es in eine Zeichenfolge serialisiert und vom MQTT-Client im MQTT-Telemetrie-Thema veröffentlicht.

1. Lade den Code auf dein Wio Terminal hoch und verwende den seriellen Monitor, um die an den MQTT-Broker gesendeten Lichtstärken anzuzeigen.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Diesen Code findest du im [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) Ordner.

😀 Du hast erfolgreich Telemetriedaten von deinem Gerät gesendet.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->