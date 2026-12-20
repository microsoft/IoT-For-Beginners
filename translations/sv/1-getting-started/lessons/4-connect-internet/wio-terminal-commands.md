# Styr din nattlampa via Internet – Wio Terminal

I den här delen av lektionen prenumererar du på kommandon som skickas från en MQTT-mäklare till din Wio Terminal.

## Prenumerera på kommandon

Nästa steg är att prenumerera på kommandona som skickas från MQTT-mäklaren och svara på dem.

### Uppgift

Prenumerera på kommandon.

1. Öppna nattlampsprojektet i VS Code.

1. Lägg till följande kod längst ned i `config.h` filen för att definiera ämnesnamnet för kommandona:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Det `SERVER_COMMAND_TOPIC` är ämnet som enheten prenumererar på för att ta emot LED-kommandon.

1. Lägg till följande rad i slutet av `reconnectMQTTClient` funktionen för att prenumerera på kommandoämnet när MQTT-klienten återansluter:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Lägg till följande kod nedanför `reconnectMQTTClient` funktionen.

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

    Den här funktionen är återanropet som MQTT-klienten anropar när den tar emot ett meddelande från servern.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Lägg till följande kod i `createMQTTClient` funktionen:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Den här koden anger `clientCallback` som återanropet som ska anropas när ett meddelande tas emot från MQTT-mäklaren.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Ladda upp koden till din Wio Terminal och använd Serial Monitor för att se ljusnivåerna som skickas till MQTT-mäklaren.

1. Justera ljusnivåerna som din fysiska eller virtuella enhet känner av. Du ser meddelanden tas emot och kommandon skickas i terminalen. Du ser också hur LED-lampan tänds och släcks beroende på ljusnivån.

> 💁 Du hittar den här koden i [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) mappen.

😀 Du har lyckats programmera enheten så att den svarar på kommandon från en MQTT-mäklare.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->