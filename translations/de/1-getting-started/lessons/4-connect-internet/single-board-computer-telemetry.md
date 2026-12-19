# Steuere dein Nachtlicht über das Internet – virtuelle IoT-Hardware und Raspberry Pi

In diesem Teil der Lektion sendest du Telemetriedaten mit Lichtwerten von deinem Raspberry Pi oder virtuellen IoT-Gerät an einen MQTT-Broker.

## Telemetriedaten veröffentlichen

Im nächsten Schritt erstellst du ein JSON-Dokument mit Telemetriedaten und sendest es an den MQTT-Broker.

### Aufgabe

Veröffentliche Telemetriedaten auf dem MQTT-Broker.

1. Öffne das Nachtlichtprojekt in VS Code.

1. Wenn du ein virtuelles IoT-Gerät verwendest, stelle sicher, dass das Terminal in der virtuellen Umgebung ausgeführt wird. Wenn du einen Raspberry Pi verwendest, nutzt du keine virtuelle Umgebung.

1. Füge den folgenden Import am Anfang der `app.py` Datei hinzu:

    ```python
    import json
    ```

    Die `json` Bibliothek wird verwendet, um die Telemetriedaten als JSON-Dokument zu kodieren.

1. Füge Folgendes nach der `client_name` Deklaration hinzu:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Das `client_telemetry_topic` ist das MQTT-Thema, auf dem das Gerät die Lichtwerte veröffentlichen wird.

1. Ersetze den Inhalt der `while True:` Schleife am Ende der Datei durch Folgendes:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Dieser Code verpackt den Lichtwert in ein JSON-Dokument und veröffentlicht es auf dem MQTT-Broker. Anschließend wartet er, um die Häufigkeit zu verringern, mit der Nachrichten gesendet werden.

1. Führe den Code genauso aus wie den Code aus dem vorherigen Teil der Aufgabe. Wenn du ein virtuelles IoT-Gerät verwendest, stelle sicher, dass die CounterFit-App ausgeführt wird und der Lichtsensor und die LED an den richtigen Pins eingerichtet wurden.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Diesen Code findest du im [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) Ordner oder im [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) Ordner.

😀 Du hast erfolgreich Telemetriedaten von deinem Gerät gesendet.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->