# Valdykite savo naktinę lemputę internetu – Wio Terminal

Šioje pamokos dalyje prenumeruosite komandas, siunčiamas iš MQTT tarpininko į jūsų Wio Terminal.

## Komandų prenumeravimas

Kitas žingsnis – prenumeruoti iš MQTT tarpininko siunčiamas komandas ir į jas reaguoti.

### Užduotis

Prenumeruokite komandas.

1. Atidarykite naktinės lemputės projektą VS Code.

1. Pridėkite šį kodą `config.h` failo pabaigoje, kad apibrėžtumėte komandų temos pavadinimą:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Konstanta `SERVER_COMMAND_TOPIC` yra tema, kurią įrenginys prenumeruos, kad gautų LED komandas.

1. Pridėkite šią eilutę `reconnectMQTTClient` funkcijos pabaigoje, kad vėl prisijungus MQTT klientui būtų prenumeruojama komandų tema:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Pridėkite šį kodą po `reconnectMQTTClient` funkcijos.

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

    Ši funkcija bus atgalinio iškvietimo funkcija, kurią MQTT klientas iškvies, kai gaus pranešimą iš serverio.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Pridėkite šį kodą į `createMQTTClient` funkciją:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Šis kodas nustato `clientCallback` kaip atgalinio iškvietimo funkciją, kuri bus iškviesta gavus pranešimą iš MQTT tarpininko.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Įkelkite kodą į Wio Terminal ir naudodami nuosekliojo prievado monitorių stebėkite į MQTT tarpininką siunčiamus šviesos lygius.

1. Pakeiskite fizinio arba virtualaus įrenginio aptinkamus šviesos lygius. Terminale matysite gaunamus pranešimus ir siunčiamas komandas. Taip pat matysite, kaip LED įsijungia ir išsijungia, priklausomai nuo šviesos lygio.

> 💁 Šį kodą rasite aplanke [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) aplanke.

😀 Sėkmingai užprogramavote įrenginį reaguoti į MQTT tarpininko siunčiamas komandas.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->