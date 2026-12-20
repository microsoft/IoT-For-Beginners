# Styr natlampen over internettet – Wio Terminal

I denne del af lektionen abonnerer du på kommandoer, der sendes fra en MQTT-broker til din Wio Terminal.

## Abonnér på kommandoer

Det næste trin er at abonnere på kommandoerne, der sendes fra MQTT-brokeren, og reagere på dem.

### Opgave

Abonnér på kommandoer.

1. Åbn natlampeprojektet i VS Code.

1. Tilføj følgende kode nederst i `config.h` filen for at definere emnenavnet for kommandoerne:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Den `SERVER_COMMAND_TOPIC` er det emne, som enheden abonnerer på for at modtage LED-kommandoer.

1. Tilføj følgende linje sidst i `reconnectMQTTClient` funktionen for at abonnere på kommandoemnet, når MQTT-klienten genopretter forbindelsen:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Tilføj følgende kode under `reconnectMQTTClient` funktionen.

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

    Denne funktion fungerer som callback, som MQTT-klienten kalder, når den modtager en besked fra serveren.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Tilføj følgende kode i `createMQTTClient` funktionen:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Denne kode angiver `clientCallback` som den callback-funktion, der skal kaldes, når der modtages en besked fra MQTT-brokeren.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Upload koden til din Wio Terminal, og brug Serial Monitor til at se lysniveauerne, der sendes til MQTT-brokeren.

1. Justér de lysniveauer, som din fysiske eller virtuelle enhed registrerer. Du vil se beskeder blive modtaget og kommandoer blive sendt i terminalen. Du vil også se LED'en blive tændt og slukket afhængigt af lysniveauet.

> 💁 Du kan finde denne kode i mappen [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) .

😀 Du har kodet din enhed, så den reagerer på kommandoer fra en MQTT-broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->