# Chapisha halijoto - Vifaa vya IoT Pepe na Raspberry Pi

Katika sehemu hii ya somo, utachapisha kupitia MQTT thamani za halijoto zilizotambuliwa na Raspberry Pi au Kifaa cha IoT Pepe ili zitumike baadaye kukokotoa GDD.

## Chapisha halijoto

Baada ya halijoto kusomwa, inaweza kuchapishwa kupitia MQTT kwa msimbo fulani wa 'seva' ambao utasoma thamani hizo na kuzihifadhi tayari kwa matumizi katika ukokotoaji wa GDD.

### Kazi - chapisha halijoto

Panga kifaa kuchapisha data ya halijoto.

1. Fungua `temperature-sensor` mradi wa programu ikiwa bado haujaufungua

1. Rudia hatua ulizofuata katika somo la 4 ili kuunganisha kwenye MQTT na kutuma data ya telemetry. Utatumia broker ileile ya umma ya Mosquitto.

    Hatua za kufanya hivi ni:

    - Ongeza kifurushi cha pip cha MQTT
    - Ongeza msimbo wa kuunganisha kwenye broker ya MQTT
    - Ongeza msimbo wa kuchapisha data ya telemetry

    > ⚠️ Rejelea [maelekezo ya kuunganisha kwenye MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) na [maelekezo ya kutuma data ya telemetry](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) kutoka somo la 4 ikihitajika.

1. Hakikisha kwamba `client_name` kinaonyesha jina la mradi huu:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Kwa data ya telemetry, badala ya kutuma thamani ya mwanga, tuma thamani ya halijoto iliyosomwa kutoka kwenye kitambuzi cha DHT kwenye sifa ya hati ya JSON inayoitwa `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Thamani ya halijoto haihitaji kusomwa mara nyingi sana - haitabadilika sana kwa muda mfupi, kwa hiyo weka `time.sleep` iwe dakika 10:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 `sleep` huchukua muda kwa sekunde, kwa hiyo ili kurahisisha kusoma thamani hupitishwa kama matokeo ya hesabu. Sekunde 60 kwa dakika, kwa hiyo mara 10 (sekunde 60 kwa dakika) hutoa muda wa kusubiri wa dakika 10.

1. Endesha msimbo kwa njia ileile uliyotumia kuendesha msimbo katika sehemu iliyotangulia ya kazi hii. Ikiwa unatumia kifaa pepe cha IoT, hakikisha kwamba programu ya CounterFit inafanya kazi na kwamba vitambuzi vya unyevunyevu na halijoto vimeundwa kwenye pini sahihi.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Unaweza kupata msimbo huu katika folda ya [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) au folda ya [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) folder.

😀 Umefanikiwa kuchapisha halijoto kama data ya telemetry kutoka kwenye kifaa chako.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->