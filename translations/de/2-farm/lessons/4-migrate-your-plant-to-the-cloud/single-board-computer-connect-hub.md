# Verbinde dein IoT-Gerät mit der Cloud – Virtuelle IoT-Hardware und Raspberry Pi

In diesem Teil der Lektion verbindest du dein virtuelles IoT-Gerät oder deinen Raspberry Pi mit deinem IoT Hub, um Telemetriedaten zu senden und Befehle zu empfangen.

## Verbinde dein Gerät mit IoT Hub

Als Nächstes verbindest du dein Gerät mit IoT Hub.

### Aufgabe – Mit IoT Hub verbinden

1. Öffne den `soil-moisture-sensor` Ordner in VS Code. Stelle sicher, dass das virtuelle Environment im Terminal aktiviert ist, wenn du ein virtuelles IoT-Gerät verwendest.

1. Installiere einige zusätzliche Pip-Pakete:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` ist eine Bibliothek zur Kommunikation mit deinem IoT Hub.

1. Füge die folgenden Imports am Anfang der `app.py` Datei unterhalb der vorhandenen Imports hinzu:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Dieser Code importiert das SDK zur Kommunikation mit deinem IoT Hub.

1. Entferne die `import paho.mqtt.client as mqtt` Zeile, da diese Bibliothek nicht mehr benötigt wird. Entferne den gesamten MQTT-Code einschließlich der Themennamen sowie sämtlichen Code, der `mqtt_client` und die `handle_command`. Behalte die `while True:` , lösche einfach die `mqtt_client.publish` Zeile aus dieser Schleife.

1. Füge den folgenden Code unterhalb der Import-Anweisungen hinzu:

    ```python
    connection_string = "<connection string>"
    ```

    Ersetze `<connection string>` durch die Verbindungszeichenfolge für das Gerät, die du zuvor in dieser Lektion abgerufen hast.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Füge unterhalb dieses Codes Folgendes hinzu, um ein Geräteclientobjekt zu erstellen, das mit IoT Hub kommunizieren kann, und um die Verbindung herzustellen:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Führe diesen Code aus. Dein Gerät wird eine Verbindung herstellen.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Telemetriedaten senden

Nachdem dein Gerät nun verbunden ist, kannst du Telemetriedaten statt an den MQTT-Broker an IoT Hub senden.

### Aufgabe – Telemetriedaten senden

1. Füge den folgenden Code innerhalb der `while True` Schleife direkt vor dem sleep-Aufruf hinzu:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Dieser Code erstellt eine IoT-Hub- `Message` Message mit dem Bodenfeuchtigkeitsmesswert als JSON-Zeichenfolge und sendet sie anschließend als Gerät-zu-Cloud-Nachricht an IoT Hub.

## Befehle verarbeiten

Dein Gerät muss einen Befehl vom Servercode verarbeiten, um das Relais zu steuern. Dieser wird als Direktmethodenanforderung gesendet.

## Aufgabe – Eine Direktmethodenanforderung verarbeiten

1. Füge den folgenden Code vor der `while True` Schleife hinzu:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Damit wird eine Methode definiert, `handle_method_request`, die aufgerufen wird, wenn IoT Hub eine Direktmethode aufruft. Jede Direktmethode hat einen Namen, und dieser Code erwartet eine Methode namens `relay_on` um das Relais einzuschalten, und `relay_off` um es auszuschalten.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Direktmethoden erfordern eine Antwort, die dem aufrufenden Code mitteilt, dass sie verarbeitet wurden. Füge den folgenden Code am Ende der `handle_method_request` Funktion hinzu, um eine Antwort auf die Anforderung zu erstellen:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Dieser Code sendet eine Antwort auf die Direktmethodenanforderung mit dem HTTP-Statuscode 200 und übermittelt sie an IoT Hub.

1. Füge den folgenden Code unterhalb dieser Funktionsdefinition hinzu:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Dieser Code weist den IoT-Hub-Client an, die `handle_method_request` Funktion aufzurufen, wenn eine Direktmethode aufgerufen wird.

> 💁 Diesen Code findest du im [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) oder [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) Ordner.

😀 Dein Bodenfeuchtigkeitssensorprogramm ist mit deinem IoT Hub verbunden!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->