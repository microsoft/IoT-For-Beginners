# Ein Bild mit einem IoT-Edge-basierten Bildklassifikator klassifizieren – Wio Terminal

In diesem Teil der Lektion verwenden Sie den Bildklassifikator, der auf dem IoT-Edge-Gerät ausgeführt wird.

## Den IoT-Edge-Klassifikator verwenden

Das IoT-Gerät kann so umgeleitet werden, dass es den IoT-Edge-Bildklassifikator verwendet. Die URL für den Bildklassifikator lautet `http://<IP address or name>/image`, ersetzen Sie `<IP address or name>` durch die IP-Adresse oder den Hostnamen des Computers, auf dem IoT Edge ausgeführt wird.

### Aufgabe – den IoT-Edge-Klassifikator verwenden

1. Öffnen Sie das `fruit-quality-detector` App-Projekt, falls es nicht bereits geöffnet ist.

1. Der Bildklassifikator wird als REST-API über HTTP und nicht über HTTPS ausgeführt. Daher muss für den Aufruf ein WiFi-Client verwendet werden, der nur HTTP-Aufrufe unterstützt. Das bedeutet, dass das Zertifikat nicht benötigt wird. Löschen Sie `CERTIFICATE` aus der `config.h` Datei.

1. Die Vorhersage-URL in der `config.h` Datei muss auf die neue URL aktualisiert werden. Sie können auch `PREDICTION_KEY` löschen, da dies nicht benötigt wird.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Ersetzen Sie `<URL>` durch die URL Ihres Klassifikators.

1. Ändern Sie in `main.cpp`die Include-Anweisung für den WiFi Client Secure, damit die standardmäßige HTTP-Version eingebunden wird:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Ändern Sie die Deklaration von `WiFiClient` in die HTTP-Version:

    ```cpp
    WiFiClient client;
    ```

1. Wählen Sie die Zeile aus, die das Zertifikat für den WiFi-Client festlegt. Entfernen Sie die Zeile `client.setCACert(CERTIFICATE);` aus der `connectWiFi` Funktion.

1. Entfernen Sie in der `classifyImage` Funktion die `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` Zeile, die den Vorhersageschlüssel im Header festlegt.

1. Laden Sie Ihren Code hoch und führen Sie ihn aus. Richten Sie die Kamera auf etwas Obst und drücken Sie die C-Taste. Die Ausgabe wird im seriellen Monitor angezeigt:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Diesen Code finden Sie im [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) Ordner.

😀 Ihr Programm zur Klassifizierung der Obstqualität war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->