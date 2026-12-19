# Unganisha kifaa chako cha IoT kwenye wingu - Wio Terminal

Katika sehemu hii ya somo, utaunganisha Wio Terminal yako kwenye IoT Hub yako ili kutuma data za telemetry na kupokea amri.

## Unganisha kifaa chako kwenye IoT Hub

Hatua inayofuata ni kuunganisha kifaa chako kwenye IoT Hub.

### Kazi - kuunganisha kwenye IoT Hub

1. Fungua `soil-moisture-sensor` mradi katika VS Code

1. Fungua `platformio.ini` faili. Ondoa utegemezi wa `knolleary/PubSubClient` maktaba. Hii ilitumika kuunganisha kwenye wakala wa umma wa MQTT, na haihitajiki ili kuunganisha kwenye IoT Hub.

1. Ongeza vitegemezi vifuatavyo vya maktaba:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Maktaba ya `Seeed Arduino RTC` hutoa msimbo wa kuingiliana na saa ya wakati halisi katika Wio Terminal, inayotumika kufuatilia muda. Maktaba zilizosalia huruhusu kifaa chako cha IoT kuunganishwa kwenye IoT Hub.

1. Ongeza yafuatayo mwishoni mwa `platformio.ini` faili:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Hii huweka alama ya mkusanyaji inayohitajika wakati wa kukusanya msimbo wa Arduino IoT Hub.

1. Fungua `config.h` faili ya kichwa. Ondoa mipangilio yote ya MQTT na uongeze thamani ifuatayo isiyobadilika ya mfuatano wa muunganisho wa kifaa:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Badilisha `<connection string>` kwa mfuatano wa muunganisho wa kifaa chako uliounakili awali.

1. Muunganisho wa IoT Hub hutumia tokeni inayotegemea muda. Hii ina maana kwamba kifaa cha IoT kinahitaji kujua saa ya sasa. Tofauti na mifumo ya uendeshaji kama Windows, macOS au Linux, vidhibiti vidogo havisawazishi saa ya sasa kiotomatiki kupitia Intaneti. Hii ina maana kwamba utahitaji kuongeza msimbo wa kupata saa ya sasa kutoka kwa seva ya [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) Mara tu muda unapopatikana, unaweza kuhifadhiwa katika saa ya wakati halisi ya Wio Terminal, ili kuruhusu muda sahihi kuombwa baadaye, mradi kifaa kisipoteze umeme. Ongeza faili mpya inayoitwa `ntp.h` yenye msimbo ufuatao:

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    Maelezo ya msimbo huu yako nje ya wigo wa somo hili. Unafafanua kitendakazi kinachoitwa `initTime` kinachopata saa ya sasa kutoka kwa seva ya NTP na kuitumia kuweka saa ya Wio Terminal.

1. Fungua `main.cpp` faili na uondoe msimbo wote wa MQTT, ikijumuisha faili ya kichwa ya `PubSubClient.h` , tamko la kigezo cha `PubSubClient` , `reconnectMQTTClient` na `createMQTTClient` mbinu, pamoja na miito yoyote ya vigezo na mbinu hizi. Faili hii inapaswa kuwa na msimbo wa kuunganisha kwenye WiFi, kupata unyevu wa udongo na kuunda hati ya JSON yenye data hiyo pekee.

1. Ongeza `#include` maelekezo yafuatayo mwanzoni mwa `main.cpp` faili ili kujumuisha faili za kichwa za maktaba za IoT Hub, na za kuweka muda:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Ongeza mwito ufuatao mwishoni mwa `setup` kitendakazi ili kuweka saa ya sasa:

    ```cpp
    initTime();
    ```

1. Ongeza tamko lifuatalo la kigezo mwanzoni mwa faili, mara tu chini ya maelekezo ya include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Hii hutangaza `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, kishikio cha muunganisho kwenye IoT Hub.

1. Chini ya hapa, ongeza msimbo ufuatao:

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    Hii hutangaza kitendakazi cha callback kitakachoitwa hali ya muunganisho kwenye IoT Hub inapobadilika, kama vile kuunganishwa au kukatika. Hali hiyo hutumwa kwenye mlango wa mfululizo.

1. Chini ya hapa, ongeza kitendakazi cha kuunganisha kwenye IoT Hub:

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    Msimbo huu huanzisha msimbo wa maktaba ya IoT Hub, kisha huunda muunganisho kwa kutumia mfuatano wa muunganisho katika faili ya kichwa ya `config.h` . Muunganisho huu hutumia MQTT. Muunganisho ukishindwa, taarifa hiyo hutumwa kwenye mlango wa mfululizo - ukiona hili kwenye matokeo, kagua mfuatano wa muunganisho. Hatimaye, callback ya hali ya muunganisho husanidiwa.

1. Iite kitendakazi hiki katika `setup` kitendakazi kilicho chini ya mwito wa `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Kama ilivyo kwa mteja wa MQTT, msimbo huu huendeshwa kwenye uzi mmoja, kwa hiyo unahitaji muda wa kuchakata ujumbe unaotumwa na hub na unaotumwa kwenye hub. Ongeza yafuatayo mwanzoni mwa `loop` kitendakazi ili kufanya hivyo:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Tengeneza na upakie msimbo huu. Utaona muunganisho katika kifuatiliaji cha mfululizo:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Katika matokeo unaweza kuona muda wa NTP ukipatikana, kisha mteja wa kifaa akiunganisha. Kuunganisha kunaweza kuchukua sekunde chache, kwa hiyo unaweza kuona unyevu wa udongo katika matokeo wakati kifaa kinaendelea kuunganisha.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Tuma data za telemetry

Sasa kwa kuwa kifaa chako kimeunganishwa, unaweza kutuma data za telemetry kwenye IoT Hub badala ya wakala wa MQTT.

### Kazi - kutuma data za telemetry

1. Ongeza kitendakazi kifuatacho juu ya `setup` kitendakazi:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Msimbo huu huunda ujumbe wa IoT Hub kutoka kwa mfuatano uliopitishwa kama kigezo, kuutuma kwenye hub, kisha kusafisha kipengee cha ujumbe.

1. Iite msimbo huu katika `loop` kitendakazi, mara tu baada ya mstari unaotuma data za telemetry kwenye mlango wa mfululizo:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Shughulikia amri

Kifaa chako kinahitaji kushughulikia amri kutoka kwa msimbo wa seva ili kudhibiti relay. Amri hii hutumwa kama ombi la mbinu ya moja kwa moja.

## Kazi - kushughulikia ombi la mbinu ya moja kwa moja

1. Ongeza msimbo ufuatao kabla ya `connectIoTHub` kitendakazi:

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    Msimbo huu hufafanua mbinu ya callback ambayo maktaba ya IoT Hub inaweza kuiita inapopokea ombi la mbinu ya moja kwa moja. Mbinu iliyoombwa hutumwa katika kigezo cha `method_name` . Kitendakazi hiki huchapisha mbinu iliyoitwa kwenye mlango wa mfululizo, kisha huwasha au kuzima relay kulingana na jina la mbinu.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Ongeza msimbo ufuatao mwishoni mwa `directMethodCallback` kitendakazi:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Maombi ya mbinu ya moja kwa moja yanahitaji jibu, na jibu lina sehemu mbili - jibu kama maandishi na msimbo wa kurudisha. Msimbo huu utaunda matokeo kama hati ifuatayo ya JSON:

    ```JSON
    {
        "Result": ""
    }
    ```

    Kisha hii hunakiliwa kwenye kigezo cha `response` , na ukubwa wa jibu hili huwekwa katika kigezo cha `response_size` . Kisha msimbo huu hurejesha `IOTHUB_CLIENT_OK` kuonyesha kuwa mbinu imeshughulikiwa ipasavyo.

1. Unganisha callback kwa kuongeza yafuatayo mwishoni mwa `connectIoTHub` kitendakazi:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Kitendakazi cha `loop` kitaita kitendakazi cha `IoTHubDeviceClient_LL_DoWork` ili kuchakata matukio yaliyotumwa na IoT Hub. Hiki huitwa kila baada ya sekunde 10 pekee kwa sababu ya `delay`, kumaanisha kwamba mbinu za moja kwa moja huchakatwa kila baada ya sekunde 10 pekee. Ili kufanya hili liwe na ufanisi zaidi, ucheleweshaji wa sekunde 10 unaweza kugawanywa katika ucheleweshaji mfupi zaidi, huku ukiita `IoTHubDeviceClient_LL_DoWork` kila mara. Ili kufanya hivi, ongeza msimbo ufuatao juu ya `loop` kitendakazi:

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    Msimbo huu utarudia mzunguko, ukiita `IoTHubDeviceClient_LL_DoWork` na kuchelewesha kwa milisekunde 100 kila mara. Utafanya hivi mara nyingi inavyohitajika ili kuchelewesha kwa muda uliowekwa katika kigezo cha  `delay_time` . Hii ina maana kwamba kifaa kitasubiri kwa muda usiozidi milisekunde 100 ili kuchakata maombi ya mbinu za moja kwa moja.

1. Katika kitendakazi cha `loop` , ondoa mwito wa `IoTHubDeviceClient_LL_DoWork`, na ubadilishe mwito wa `delay(10000)` kwa yafuatayo ili kuita kitendakazi hiki kipya:

    ```cpp
    work_delay(10000);
    ```

> 💁 Unaweza kupata msimbo huu katika folda ya [msimbo ya/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Programu yako ya kitambuzi cha unyevu wa udongo imeunganishwa kwenye IoT Hub yako!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->