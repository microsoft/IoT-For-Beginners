# Dhibiti taa yako ya usiku kupitia Intaneti - Wio Terminal

Katika sehemu hii ya somo, utajisajili kupokea amri zinazotumwa kutoka kwa broker ya MQTT kwenda kwenye Wio Terminal yako.

## Jisajili kupokea amri

Hatua inayofuata ni kujisajili kupokea amri zinazotumwa kutoka kwa broker ya MQTT, na kuzifanyia kazi.

### Kazi

Jisajili kupokea amri.

1. Fungua mradi wa taa ya usiku katika VS Code.

1. Ongeza msimbo ufuatao chini ya `config.h` faili ili kufafanua jina la mada ya amri:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Kigezo `SERVER_COMMAND_TOPIC` ndiyo mada ambayo kifaa kitajisajili ili kupokea amri za LED.

1. Ongeza mstari ufuatao mwishoni mwa `reconnectMQTTClient` kazi ili kujisajili kwenye mada ya amri wakati mteja wa MQTT anapounganishwa tena:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Ongeza msimbo ufuatao chini ya `reconnectMQTTClient` kazi.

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

    Kazi hii itakuwa callback ambayo mteja wa MQTT ataiita anapopokea ujumbe kutoka kwa seva.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Ongeza msimbo ufuatao kwenye `createMQTTClient` kazi:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Msimbo huu huweka `clientCallback` kuwa callback itakayoitwa ujumbe unapopokelewa kutoka kwa broker ya MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Pakia msimbo kwenye Wio Terminal yako, kisha utumie Serial Monitor kuona viwango vya mwanga vinavyotumwa kwa broker ya MQTT.

1. Rekebisha viwango vya mwanga vinavyotambuliwa na kifaa chako halisi au pepe. Utaona ujumbe ukipokelewa na amri zikitumwa kwenye terminal. Pia utaona LED ikiwashwa na kuzimwa kulingana na kiwango cha mwanga.

> Unaweza kupata msimbo huu katika [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) folda.

😀 Umefanikiwa kupanga kifaa chako kujibu amri kutoka kwa broker ya MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->