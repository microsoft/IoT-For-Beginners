# Ovládajte nočné svetlo cez internet – Wio Terminal

V tejto časti lekcie sa prihlásite na odber príkazov odosielaných z MQTT brokera do zariadenia Wio Terminal.

## Prihlásenie na odber príkazov

Ďalším krokom je prihlásiť sa na odber príkazov odosielaných z MQTT brokera a reagovať na ne.

### Úloha

Prihláste sa na odber príkazov.

1. Otvorte projekt nočného svetla vo VS Code.

1. Na koniec súboru `config.h` pridajte nasledujúci kód, ktorý definuje názov témy pre príkazy:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Premenná `SERVER_COMMAND_TOPIC` je téma, na odber ktorej sa zariadenie prihlási, aby prijímalo príkazy pre LED.

1. Na koniec funkcie `reconnectMQTTClient` pridajte nasledujúci riadok, aby ste sa po opätovnom pripojení klienta MQTT prihlásili na odber témy príkazov:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Pod funkciu `reconnectMQTTClient` pridajte nasledujúci kód.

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

    Táto funkcia bude funkciou spätného volania, ktorú klient MQTT zavolá po prijatí správy zo servera.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Do funkcie `createMQTTClient` pridajte nasledujúci kód:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Tento kód nastaví `clientCallback` ako funkciu spätného volania, ktorá sa zavolá po prijatí správy od MQTT brokera.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Nahrajte kód do zariadenia Wio Terminal a pomocou sériového monitora sledujte úrovne osvetlenia odosielané do MQTT brokera.

1. Upravte úrovne osvetlenia zaznamenávané fyzickým alebo virtuálnym zariadením. V termináli uvidíte prijaté správy a odoslané príkazy. Uvidíte tiež, ako sa LED zapína a vypína v závislosti od úrovne osvetlenia.

> 💁 Tento kód nájdete v priečinku [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) .

😀 Úspešne ste naprogramovali zariadenie tak, aby reagovalo na príkazy z MQTT brokera.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->