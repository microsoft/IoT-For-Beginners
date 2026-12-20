# Ovládejte noční světlo přes internet – Wio Terminal

V této části lekce se přihlásíte k odběru příkazů odeslaných z MQTT brokeru do zařízení Wio Terminal.

## Přihlášení k odběru příkazů

Dalším krokem je přihlásit se k odběru příkazů odeslaných z MQTT brokeru a reagovat na ně.

### Úkol

Přihlaste se k odběru příkazů.

1. Otevřete projekt nočního světla ve VS Code.

1. Přidejte následující kód na konec souboru `config.h` a definujte název tématu pro příkazy:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Téma `SERVER_COMMAND_TOPIC` je téma, ke kterému se zařízení přihlásí, aby přijímalo příkazy pro LED.

1. Na konec `reconnectMQTTClient` funkce přidejte následující řádek, abyste se při opětovném připojení klienta MQTT přihlásili k odběru tématu příkazů:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Přidejte následující kód pod funkci `reconnectMQTTClient` .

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

    Tato funkce bude zpětným voláním, které klient MQTT zavolá, když přijme zprávu ze serveru.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Přidejte následující kód do funkce `createMQTTClient` :

    ```cpp
    client.setCallback(clientCallback);
    ```

    Tento kód nastaví `clientCallback` jako zpětné volání, které se zavolá při přijetí zprávy z MQTT brokeru.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Nahrajte kód do zařízení Wio Terminal a pomocí sériového monitoru sledujte hodnoty osvětlení odesílané do MQTT brokeru.

1. Upravte hodnoty osvětlení zjišťované vaším fyzickým nebo virtuálním zařízením. V terminálu uvidíte přijímané zprávy a odesílané příkazy. Také uvidíte, jak se LED zapíná a vypíná podle úrovně osvětlení.

> 💁 Tento kód najdete ve složce [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) .

😀 Úspěšně jste naprogramovali zařízení tak, aby reagovalo na příkazy z MQTT brokeru.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->