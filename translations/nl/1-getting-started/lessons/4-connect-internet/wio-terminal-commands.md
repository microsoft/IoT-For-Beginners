# Bedien je nachtlampje via internet - Wio Terminal

In dit deel van de les abonneer je je op opdrachten die van een MQTT-broker naar je Wio Terminal worden verzonden.

## Abonneren op opdrachten

De volgende stap is je abonneren op de opdrachten die vanaf de MQTT-broker worden verzonden en erop reageren.

### Taak

Abonneer je op opdrachten.

1. Open het nachtlampjesproject in VS Code.

1. Voeg de volgende code onderaan het `config.h` bestand toe om de topicnaam voor de opdrachten te definiëren:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    De `SERVER_COMMAND_TOPIC` is het topic waarop het apparaat zich abonneert om LED-opdrachten te ontvangen.

1. Voeg de volgende regel toe aan het einde van de `reconnectMQTTClient` functie om je op het opdrachtentopic te abonneren wanneer de MQTT-client opnieuw verbinding maakt:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Voeg de volgende code toe onder de `reconnectMQTTClient` functie.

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

    Deze functie is de callback die de MQTT-client aanroept wanneer deze een bericht van de server ontvangt.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Voeg de volgende code toe aan de `createMQTTClient` functie:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Deze code stelt de `clientCallback` in als callback die wordt aangeroepen wanneer een bericht van de MQTT-broker wordt ontvangen.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Upload de code naar je Wio Terminal en gebruik de seriële monitor om de lichtniveaus te bekijken die naar de MQTT-broker worden verzonden.

1. Pas de lichtniveaus aan die door je fysieke of virtuele apparaat worden gedetecteerd. Je ziet berichten worden ontvangen en opdrachten worden verzonden in de terminal. Je ziet ook dat de LED wordt in- en uitgeschakeld, afhankelijk van het lichtniveau.

> 💁 Je vindt deze code in de [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) map.

😀 Je hebt je apparaat met succes geprogrammeerd om op opdrachten van een MQTT-broker te reageren.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->