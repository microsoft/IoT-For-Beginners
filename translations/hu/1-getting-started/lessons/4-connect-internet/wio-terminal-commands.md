# Vezéreld az éjszakai fényedet az interneten keresztül – Wio Terminal

A lecke ezen részében feliratkozol az MQTT-brókertől a Wio Terminalodra küldött parancsokra.

## Feliratkozás parancsokra

A következő lépésben feliratkozol az MQTT-brókertől küldött parancsokra, és reagálsz rájuk.

### Feladat

Iratkozz fel a parancsokra.

1. Nyisd meg a nightlight projektet a VS Code-ban.

1. Add hozzá a következő kódot a `config.h` fájl aljára, hogy meghatározd a parancsok témakörének nevét:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    A `SERVER_COMMAND_TOPIC` az a témakör, amelyre az eszköz feliratkozik, hogy LED-parancsokat fogadjon.

1. Add hozzá a következő sort a `reconnectMQTTClient` függvény végéhez, hogy az MQTT-kliens újracsatlakozásakor feliratkozzon a parancstémakörre:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Add hozzá a következő kódot a `reconnectMQTTClient` függvény alá.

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

    Ez a függvény lesz az a visszahívás, amelyet az MQTT-kliens hív meg, amikor üzenetet kap a szervertől.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Add hozzá a következő kódot a `createMQTTClient` függvényhez:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Ez a kód azt állítja be, hogy a `clientCallback` legyen az a visszahívási függvény, amelyet az MQTT-brókertől érkező üzenet fogadásakor hív meg a rendszer.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Töltsd fel a kódot a Wio Terminalodra, és a Serial Monitor segítségével figyeld az MQTT-brókernek küldött fényszinteket.

1. Módosítsd a fizikai vagy virtuális eszközöd által érzékelt fényszinteket. Látni fogod, ahogy üzenetek érkeznek, és parancsok kerülnek elküldésre a terminálban. Azt is láthatod, ahogy a LED a fényszinttől függően be- és kikapcsol.

> 💁 Ezt a kódot a [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) mappában találod.

😀 Sikeresen beprogramoztad az eszközödet, hogy reagáljon az MQTT-brókertől érkező parancsokra.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->