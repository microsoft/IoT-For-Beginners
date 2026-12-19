# Temperatur veröffentlichen – Virtuelle IoT-Hardware und Raspberry Pi

In diesem Teil der Lektion veröffentlichst du die vom Raspberry Pi oder virtuellen IoT-Gerät erfassten Temperaturwerte über MQTT, damit sie später zur Berechnung von GDD verwendet werden können.

## Die Temperatur veröffentlichen

Sobald die Temperatur erfasst wurde, kann sie über MQTT an einen „Server“-Code veröffentlicht werden, der die Werte ausliest und speichert, damit sie für eine GDD-Berechnung verwendet werden können.

### Aufgabe – Temperatur veröffentlichen

Programmiere das Gerät so, dass es die Temperaturdaten veröffentlicht.

1. Öffne das `temperature-sensor` App-Projekt, falls es nicht bereits geöffnet ist

1. Wiederhole die Schritte aus Lektion 4, um eine Verbindung zu MQTT herzustellen und Telemetriedaten zu senden. Du verwendest denselben öffentlichen Mosquitto-Broker.

    Die Schritte dafür sind:

    - Füge das MQTT-Pip-Paket hinzu
    - Füge den Code hinzu, um eine Verbindung zum MQTT-Broker herzustellen
    - Füge den Code hinzu, um Telemetriedaten zu veröffentlichen

    > ⚠️ Lies bei Bedarf die [Anweisungen zum Herstellen einer MQTT-Verbindung](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) und die [Anweisungen zum Senden von Telemetriedaten](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) aus Lektion 4.

1. Stelle sicher, dass der `client_name` den Namen dieses Projekts widerspiegelt:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Sende für die Telemetriedaten statt eines Lichtwerts den vom DHT-Sensor erfassten Temperaturwert in einer Eigenschaft des JSON-Dokuments mit dem Namen `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Der Temperaturwert muss nicht sehr oft erfasst werden – er ändert sich in kurzer Zeit kaum. Stelle daher den `time.sleep` auf 10 Minuten ein:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 Die `sleep` Funktion erwartet die Zeit in Sekunden. Damit der Wert leichter lesbar ist, wird er als Ergebnis einer Berechnung übergeben. Eine Minute hat 60 Sekunden, also ergibt 10 × (60 Sekunden pro Minute) eine Verzögerung von 10 Minuten.

1. Führe den Code auf dieselbe Weise aus wie den Code aus dem vorherigen Teil der Aufgabe. Wenn du ein virtuelles IoT-Gerät verwendest, stelle sicher, dass die CounterFit-App läuft und die Feuchtigkeits- und Temperatursensoren an den richtigen Pins eingerichtet wurden.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Diesen Code findest du im [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) Ordner oder im [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) Ordner.

😀 Du hast die Temperatur erfolgreich als Telemetriedaten von deinem Gerät veröffentlicht.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->