# Styr nattlyset ditt over Internett – Wio Terminal

I denne delen av leksjonen skal du abonnere på kommandoer som sendes fra en MQTT-megler til Wio Terminal-enheten din.

## Abonner på kommandoer

Neste trinn er å abonnere på kommandoene som sendes fra MQTT-megleren, og reagere på dem.

### Oppgave

Abonner på kommandoer.

1. Åpne nattlysprosjektet i VS Code.

1. Legg til følgende kode nederst i `config.h` -filen for å definere emnenavnet for kommandoene:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Variabelen `SERVER_COMMAND_TOPIC` er emnet enheten abonnerer på for å motta LED-kommandoer.

1. Legg til følgende linje på slutten av `reconnectMQTTClient` -funksjonen for å abonnere på kommandoemnet når MQTT-klienten kobles til igjen:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Legg til følgende kode nedenfor `reconnectMQTTClient` -funksjonen.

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

    Denne funksjonen blir tilbakeringingsfunksjonen som MQTT-klienten kaller når den mottar en melding fra serveren.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Legg til følgende kode i `createMQTTClient` -funksjonen:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Denne koden angir `clientCallback` som tilbakeringingsfunksjonen som skal kalles når en melding mottas fra MQTT-megleren.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Last opp koden til Wio Terminal, og bruk seriemonitoren til å se lysnivåene som sendes til MQTT-megleren.

1. Juster lysnivåene som registreres av den fysiske eller virtuelle enheten din. Du vil se meldinger bli mottatt og kommandoer bli sendt i terminalen. Du vil også se LED-en bli slått på og av, avhengig av lysnivået.

> 💁 Du finner denne koden i [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) -mappen.

😀 Du har kodet enheten din slik at den reagerer på kommandoer fra en MQTT-megler.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->