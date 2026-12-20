# Valdykite naktinę lemputę internetu – Wio Terminal

Šioje pamokos dalyje siųsite telemetrijos duomenis apie šviesos lygį iš savo Wio Terminal į MQTT brokerį.

## Įdiekite JSON bibliotekas, skirtas Arduino

Populiarus būdas siųsti pranešimus per MQTT – naudoti JSON. Yra Arduino skirta JSON biblioteka, kuri palengvina JSON dokumentų skaitymą ir rašymą.

### Užduotis

Įdiekite Arduino JSON biblioteką.

1. Atidarykite naktinės lemputės projektą naudodami VS Code.

1. Pridėkite toliau pateiktą eilutę kaip papildomą eilutę į `lib_deps` sąrašą `platformio.ini` faile:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Taip įtraukiama [ArduinoJson](https://arduinojson.org), Arduino JSON biblioteka.

## Paskelbkite telemetrijos duomenis

Kitas žingsnis – sukurti JSON dokumentą su telemetrijos duomenimis ir išsiųsti jį į MQTT brokerį.

### Užduotis – paskelbti telemetrijos duomenis

Paskelbkite telemetrijos duomenis MQTT brokeriui.

1. Pridėkite toliau pateiktą kodą į failo `config.h` failą, kad apibrėžtumėte MQTT brokerio telemetrijos temos pavadinimą:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Pavadinimas `CLIENT_TELEMETRY_TOPIC` nurodo temą, į kurią įrenginys skelbs šviesos lygio duomenis.

1. Atidarykite `main.cpp` failą

1. Pridėkite toliau pateiktą `#include` direktyvą failo pradžioje:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Įtraukite toliau pateiktą kodą į `loop` funkciją, prieš pat `delay`:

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

    Šis kodas nuskaito šviesos lygį ir naudodamas ArduinoJson sukuria JSON dokumentą, kuriame pateikiamas šis lygis. Tada MQTT klientas jį serializuoja į eilutę ir paskelbia MQTT telemetrijos temoje.

1. Įkelkite kodą į savo Wio Terminal ir naudodami nuosekliojo prievado monitorių stebėkite į MQTT brokerį siunčiamus šviesos lygio duomenis.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Šį kodą galite rasti aplanke [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Sėkmingai išsiuntėte telemetrijos duomenis iš savo įrenginio.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->