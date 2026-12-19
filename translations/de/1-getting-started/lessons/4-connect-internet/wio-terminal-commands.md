# Steuere dein Nachtlicht über das Internet – Wio Terminal

In diesem Teil der Lektion abonnierst du Befehle, die von einem MQTT-Broker an dein Wio Terminal gesendet werden.

## Befehle abonnieren

Als Nächstes abonnierst du die vom MQTT-Broker gesendeten Befehle und reagierst darauf.

### Aufgabe

Abonniere Befehle.

1. Öffne das Nachtlichtprojekt in VS Code.

1. Füge den folgenden Code am Ende der `config.h` Datei hinzu, um den Topic-Namen für die Befehle zu definieren:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Der Wert von `SERVER_COMMAND_TOPIC` ist das Topic, das das Gerät abonniert, um LED-Befehle zu empfangen.

1. Füge die folgende Zeile am Ende der `reconnectMQTTClient` Funktion hinzu, um das Befehlstopic zu abonnieren, wenn die MQTT-Verbindung des Clients wiederhergestellt wird:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Füge den folgenden Code unterhalb der `reconnectMQTTClient` Funktion ein.

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    Diese Funktion dient als Callback, den der MQTT-Client aufruft, wenn er eine Nachricht vom Server empfängt.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Füge den folgenden Code zur `createMQTTClient` Funktion hinzu:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Dieser Code legt `clientCallback` als Callback fest, der aufgerufen wird, wenn eine Nachricht vom MQTT-Broker empfangen wird.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Lade den Code auf dein Wio Terminal hoch und verwende den seriellen Monitor, um die an den MQTT-Broker gesendeten Lichtstärken anzuzeigen.

1. Ändere die von deinem physischen oder virtuellen Gerät erfassten Lichtstärken. Im Terminal siehst du, wie Nachrichten empfangen und Befehle gesendet werden. Außerdem siehst du, wie die LED abhängig von der Lichtstärke ein- und ausgeschaltet wird.

> 💁 Diesen Code findest du im [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) Ordner.

😀 Du hast dein Gerät erfolgreich so programmiert, dass es auf Befehle von einem MQTT-Broker reagiert.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->