# Controlla la tua luce notturna tramite Internet - Wio Terminal

In questa parte della lezione, ti iscriverai ai comandi inviati da un broker MQTT al tuo Wio Terminal.

## Iscriversi ai comandi

Il passaggio successivo consiste nell'iscriversi ai comandi inviati dal broker MQTT e rispondere a essi.

### Attività

Iscriviti ai comandi.

1. Apri il progetto della luce notturna in VS Code.

1. Aggiungi il codice seguente alla fine del `config.h` file per definire il nome dell'argomento per i comandi:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Il `SERVER_COMMAND_TOPIC` è l'argomento a cui il dispositivo si iscriverà per ricevere i comandi del LED.

1. Aggiungi la riga seguente alla fine della `reconnectMQTTClient` funzione per iscriversi all'argomento dei comandi quando il client MQTT si riconnette:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Aggiungi il codice seguente sotto la `reconnectMQTTClient` funzione.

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

    Questa funzione sarà il callback che il client MQTT chiamerà quando riceve un messaggio dal server.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Aggiungi il codice seguente alla `createMQTTClient` funzione:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Questo codice imposta il `clientCallback` come callback da chiamare quando si riceve un messaggio dal broker MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Carica il codice sul tuo Wio Terminal e usa il Monitor seriale per vedere i livelli di luminosità inviati al broker MQTT.

1. Regola i livelli di luminosità rilevati dal tuo dispositivo fisico o virtuale. Vedrai i messaggi ricevuti e i comandi inviati nel terminale. Vedrai anche il LED accendersi e spegnersi in base al livello di luminosità.

> 💁 Puoi trovare questo codice nella cartella [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) .

😀 Hai programmato correttamente il tuo dispositivo per rispondere ai comandi di un broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->