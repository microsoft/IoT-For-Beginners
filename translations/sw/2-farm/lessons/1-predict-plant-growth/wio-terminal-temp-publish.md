# Chapisha halijoto - Wio Terminal

Katika sehemu hii ya somo, utachapisha thamani za halijoto zilizotambuliwa na Wio Terminal kupitia MQTT ili ziweze kutumiwa baadaye kukokotoa GDD.

## Chapisha halijoto

Baada ya halijoto kusomwa, inaweza kuchapishwa kupitia MQTT kwa msimbo fulani wa ‘seva’ ambao utasoma thamani hizo na kuzihifadhi ili zitumiwe kukokotoa GDD. Vidhibiti vidogo vidogo havisomi muda kutoka kwenye Intaneti wala kufuatilia muda kwa kutumia saa ya wakati halisi moja kwa moja; kifaa kinahitaji kuratibiwa kufanya hivyo, ikiwa kina maunzi yanayohitajika.

Ili kurahisisha mambo katika somo hili, muda hautatumwa pamoja na data ya kitambuzi; badala yake, msimbo wa seva unaweza kuuongeza baadaye inapopokea ujumbe.

### Kazi

Ratibu kifaa ili kichapishe data ya halijoto.

1. Fungua `temperature-sensor` mradi wa Wio Terminal

1. Rudia hatua ulizofuata katika somo la 4 ili kuunganisha kwenye MQTT na kutuma data ya telemetry. Utatumia broker ileile ya umma ya Mosquitto.

    Hatua za kufanya hivyo ni:

    - Ongeza maktaba za Seeed WiFi na MQTT kwenye `.ini` faili
    - Ongeza faili ya usanidi na msimbo wa kuunganisha kwenye WiFi
    - Ongeza msimbo wa kuunganisha kwenye broker ya MQTT
    - Ongeza msimbo wa kuchapisha data ya telemetry

    > ⚠️ Rejelea [maelekezo ya kuunganisha kwenye MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) na [maelekezo ya kutuma data ya telemetry](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) kutoka somo la 4 ikihitajika.

1. Hakikisha kwamba `CLIENT_NAME` katika `config.h` faili ya kichwa inaonyesha mradi huu:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Kwa data ya telemetry, badala ya kutuma thamani ya mwanga, tuma thamani ya halijoto iliyosomwa kutoka kwenye kitambuzi cha DHT katika kipengele cha hati ya JSON kinachoitwa `temperature` kwa kubadilisha `loop` kazi katika `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Thamani ya halijoto haihitaji kusomwa mara nyingi sana—haitabadilika sana katika muda mfupi, kwa hivyo weka `delay` katika `loop` kazi iwe dakika 10:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Kazi ya `delay` hupokea muda kwa milisekunde, kwa hivyo ili kurahisisha kusoma, thamani hupitishwa kama matokeo ya hesabu. Kuna 1,000ms katika sekunde moja na 60s katika dakika moja, kwa hivyo 10 x (60s katika dakika moja) x (1000ms katika sekunde moja) hutoa ucheleweshaji wa dakika 10.

1. Pakia hii kwenye Wio Terminal yako, na utumie kifuatiliaji cha mfululizo kuona halijoto ikitumwa kwa broker ya MQTT.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Unaweza kupata msimbo huu katika [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) folda.

😀 Umefanikiwa kuchapisha halijoto kama data ya telemetry kutoka kwenye kifaa chako.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->