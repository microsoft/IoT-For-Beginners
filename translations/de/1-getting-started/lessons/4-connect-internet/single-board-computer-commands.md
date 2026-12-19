# Steuere dein Nachtlicht über das Internet – virtuelle IoT-Hardware und Raspberry Pi

In diesem Teil der Lektion abonnierst du Befehle, die von einem MQTT-Broker an deinen Raspberry Pi oder dein virtuelles IoT-Gerät gesendet werden.

## Befehle abonnieren

Als Nächstes abonnierst du die vom MQTT-Broker gesendeten Befehle und reagierst darauf.

### Aufgabe

Abonniere Befehle.

1. Öffne das Nachtlichtprojekt in VS Code.

1. Wenn du ein virtuelles IoT-Gerät verwendest, stelle sicher, dass das Terminal in der virtuellen Umgebung ausgeführt wird. Wenn du einen Raspberry Pi verwendest, brauchst du keine virtuelle Umgebung.

1. Füge den folgenden Code nach den Definitionen von `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Das `server_command_topic` ist das MQTT-Topic, das das Gerät abonniert, um LED-Befehle zu empfangen.

1. Füge den folgenden Code direkt oberhalb der Hauptschleife, nach der `mqtt_client.loop_start()` Zeile ein:

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    Dieser Code definiert eine Funktion, `handle_command`, die eine Nachricht als JSON-Dokument einliest und nach dem Wert der `led_on` Eigenschaft sucht. Wenn sie auf `True` gesetzt ist, wird die LED eingeschaltet, andernfalls wird sie ausgeschaltet.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Führe den Code genauso aus wie den Code aus dem vorherigen Teil der Aufgabe. Wenn du ein virtuelles IoT-Gerät verwendest, stelle sicher, dass die CounterFit-App läuft und der Lichtsensor sowie die LED an den richtigen Pins erstellt wurden.

1. Passe die von deinem physischen oder virtuellen Gerät erkannten Lichtstärken an. Empfangene Nachrichten und gesendete Befehle werden im Terminal ausgegeben. Je nach Lichtstärke wird außerdem die LED ein- und ausgeschaltet.

> 💁 Diesen Code findest du im [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) Ordner oder im [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) Ordner.

😀 Du hast dein Gerät erfolgreich so programmiert, dass es auf Befehle von einem MQTT-Broker reagiert.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->