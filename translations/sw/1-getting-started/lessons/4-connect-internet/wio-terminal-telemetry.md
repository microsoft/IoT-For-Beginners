# Dhibiti taa yako ya usiku kupitia Intaneti - Wio Terminal

Katika sehemu hii ya somo, utatuma telemetry yenye viwango vya mwanga kutoka kwenye Wio Terminal yako hadi kwa broker ya MQTT.

## Sakinisha maktaba za JSON za Arduino

Njia maarufu ya kutuma ujumbe kupitia MQTT ni kutumia JSON. Kuna maktaba ya Arduino ya JSON inayorahisisha kusoma na kuandika hati za JSON.

### Kazi

Sakinisha maktaba ya Arduino JSON.

1. Fungua mradi wa taa ya usiku katika VS Code.

1. Ongeza yafuatayo kama mstari wa ziada kwenye `lib_deps` orodha katika `platformio.ini` faili:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Hii huingiza [ArduinoJson](https://arduinojson.org), maktaba ya Arduino ya JSON.

## Chapisha telemetry

Hatua inayofuata ni kuunda hati ya JSON yenye telemetry na kuituma kwa broker ya MQTT.

### Kazi - chapisha telemetry

Chapisha telemetry kwa broker ya MQTT.

1. Ongeza msimbo ufuatao chini ya `config.h` faili ili kufafanua jina la mada ya telemetry kwa broker ya MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Kigezo `CLIENT_TELEMETRY_TOPIC` ndicho mada ambayo kifaa kitachapishia viwango vya mwanga.

1. Fungua `main.cpp` faili

1. Ongeza yafuatayo `#include` agizo mwanzoni mwa faili:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Ongeza msimbo ufuatao ndani ya `loop` kitendakazi, kabla tu ya `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    Msimbo huu husoma kiwango cha mwanga na kuunda hati ya JSON kwa kutumia ArduinoJson iliyo na kiwango hicho. Kisha hati hii husawazishwa kuwa mfuatano wa herufi na kuchapishwa kwenye mada ya MQTT ya telemetry na mteja wa MQTT.

1. Pakia msimbo kwenye Wio Terminal yako, kisha utumie Serial Monitor kuona viwango vya mwanga vinavyotumwa kwa broker ya MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Unaweza kupata msimbo huu katika folda ya [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Umefanikiwa kutuma telemetry kutoka kwenye kifaa chako.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->