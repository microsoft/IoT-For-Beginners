# Prijunkite savo IoT įrenginį prie debesijos – Wio Terminal

Šioje pamokos dalyje prijungsite Wio Terminal prie IoT Hub, kad galėtumėte siųsti telemetrijos duomenis ir gauti komandas.

## Prijunkite įrenginį prie IoT Hub

Kitas žingsnis – prijungti įrenginį prie IoT Hub.

### Užduotis – prisijungti prie IoT Hub

1. Atidarykite `soil-moisture-sensor` projektą VS Code

1. Atidarykite `platformio.ini` failą. Pašalinkite `knolleary/PubSubClient` bibliotekos priklausomybę. Ji buvo naudojama prisijungti prie viešo MQTT brokerio, bet prisijungiant prie IoT Hub jos nereikia.

1. Pridėkite šias bibliotekų priklausomybes:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Biblioteka `Seeed Arduino RTC` pateikia kodą, skirtą sąveikauti su Wio Terminal realiojo laiko laikrodžiu, kuris naudojamas laikui sekti. Likusios bibliotekos leidžia IoT įrenginiui prisijungti prie IoT Hub.

1. Failo apačioje pridėkite `platformio.ini` :

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Taip nustatoma kompiliatoriaus vėliavėlė, reikalinga kompiliuojant Arduino IoT Hub kodą.

1. Atidarykite `config.h` antraštės failą. Pašalinkite visus MQTT nustatymus ir pridėkite šią įrenginio ryšio eilutės konstantą:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Pakeiskite `<connection string>` anksčiau nukopijuota jūsų įrenginio ryšio eilute.

1. Jungiantis prie IoT Hub naudojamas laiko žyma pagrįstas prieigos raktas. Tai reiškia, kad IoT įrenginys turi žinoti dabartinį laiką. Skirtingai nei tokios operacinės sistemos kaip „Windows“, „macOS“ ar „Linux“, mikrovaldikliai automatiškai nesinchronizuoja dabartinio laiko internetu. Todėl turėsite pridėti kodą, kuris gautų dabartinį laiką iš [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) serverio. Gavus laiką, jį galima išsaugoti Wio Terminal realiojo laiko laikrodyje, kad vėliau būtų galima gauti teisingą laiką, jei tik įrenginys nepraras maitinimo. Sukurkite naują failą pavadinimu `ntp.h` ir įrašykite šį kodą:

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

    Šio kodo detalės nepatenka į šios pamokos temą. Jame apibrėžiama funkcija, pavadinta `initTime` kuri gauna dabartinį laiką iš NTP serverio ir pagal jį nustato Wio Terminal laikrodį.

1. Atidarykite `main.cpp` failą ir pašalinkite visą MQTT kodą, įskaitant `PubSubClient.h` antraštės failą, `PubSubClient` kintamojo deklaraciją, `reconnectMQTTClient` ir `createMQTTClient` metodus bei visus jų ir šių kintamųjų iškvietimus. Šiame faile turi likti tik kodas, skirtas prisijungti prie „Wi-Fi“, gauti dirvožemio drėgmės duomenis ir sukurti JSON dokumentą su šiais duomenimis.

1. Pridėkite šias `#include` direktyvas failo `main.cpp` pradžioje, kad įtrauktumėte IoT Hub bibliotekų antraštės failus ir nustatytumėte laiką:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Pridėkite šį iškvietimą funkcijos `setup` pabaigoje, kad nustatytumėte dabartinį laiką:

    ```cpp
    initTime();
    ```

1. Failo pradžioje, iškart po įtraukimo direktyvų, pridėkite šią kintamojo deklaraciją:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Taip deklaruojamas `IOTHUB_DEVICE_CLIENT_LL_HANDLE`– IoT Hub ryšio deskriptorius.

1. Po šios eilutės pridėkite šį kodą:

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

    Taip deklaruojama atgalinio iškvietimo funkcija, kuri bus iškviesta pasikeitus ryšio su IoT Hub būsenai, pavyzdžiui, prisijungus arba atsijungus. Būsena išsiunčiama į nuoseklųjį prievadą.

1. Po šios eilutės pridėkite prisijungimo prie IoT Hub funkciją:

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

    Šis kodas inicializuoja IoT Hub biblioteką, tada sukuria ryšį naudodamas ryšio eilutę iš `config.h` antraštės failo. Šis ryšys pagrįstas MQTT. Jei prisijungti nepavyksta, apie tai pranešama nuosekliajam prievadui – jei tai matote išvestyje, patikrinkite ryšio eilutę. Galiausiai nustatomas ryšio būsenos atgalinio iškvietimo funkcijos iškvietimas.

1. Iškvieskite šią funkciją funkcijoje `setup` po iškvietimo į `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Kaip ir MQTT klientui, šiam kodui vykdyti naudojama viena gija, todėl jam reikia laiko apdoroti pranešimus, kuriuos siunčia telkinys arba kurie siunčiami į telkinį. Pridėkite šį kodą funkcijos `loop` pradžioje:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Sukompiliuokite ir įkelkite šį kodą. Nuosekliojo prievado monitoriuje matysite ryšio užmezgimą:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Išvestyje matysite, kaip gaunamas NTP laikas, o tada prisijungia įrenginio klientas. Prisijungimas gali užtrukti kelias sekundes, todėl kol įrenginys jungiasi, išvestyje galite matyti dirvožemio drėgmės duomenis.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Siųskite telemetrijos duomenis

Dabar, kai įrenginys prijungtas, galite siųsti telemetrijos duomenis į IoT Hub, o ne į MQTT brokerį.

### Užduotis – siųsti telemetrijos duomenis

1. Virš funkcijos `setup` pridėkite šią funkciją:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Šis kodas iš parametro perduotos eilutės sukuria IoT Hub pranešimą, išsiunčia jį į telkinį ir tada atlaisvina pranešimo objektą.

1. Iškvieskite šį kodą funkcijoje `loop` iškart po eilutės, kuria telemetrijos duomenys siunčiami į nuoseklųjį prievadą:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Apdorokite komandas

Įrenginys turi apdoroti serverio kodo komandą, skirtą relei valdyti. Ji siunčiama kaip tiesioginio metodo užklausa.

## Užduotis – apdoroti tiesioginio metodo užklausą

1. Prieš funkciją `connectIoTHub` pridėkite šį kodą:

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

    Šis kodas apibrėžia atgalinio iškvietimo metodą, kurį IoT Hub biblioteka gali iškviesti gavusi tiesioginio metodo užklausą. Prašomas metodas perduodamas parametre `method_name` . Ši funkcija išveda iškviesto metodo pavadinimą į nuoseklųjį prievadą, tada įjungia arba išjungia relę, atsižvelgdama į metodo pavadinimą.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Funkcijos `directMethodCallback` pabaigoje pridėkite šį kodą:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Į tiesioginio metodo užklausas reikia atsakyti; atsakymą sudaro dvi dalys – tekstinis atsakymas ir grąžinimo kodas. Šis kodas sukurs tokį JSON dokumentą:

    ```JSON
    {
        "Result": ""
    }
    ```

    Tada jis nukopijuojamas į parametrą `response` , o šio atsakymo dydis nustatomas parametre `response_size` . Tada šis kodas grąžina `IOTHUB_CLIENT_OK` , kad būtų parodyta, jog metodas sėkmingai apdorotas.

1. Prijunkite atgalinio iškvietimo funkciją – funkcijos `connectIoTHub` pabaigoje pridėkite šį kodą:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Funkcija `loop` iškvies funkciją `IoTHubDeviceClient_LL_DoWork` ir apdoros IoT Hub siunčiamus įvykius. Dėl `delay`ji iškviečiama tik kas 10 sekundžių, todėl tiesioginiai metodai apdorojami tik kas 10 sekundžių. Kad tai veiktų efektyviau, 10 sekundžių delsą galima suskaidyti į daug trumpesnių delsų, kaskart iškviečiant `IoTHubDeviceClient_LL_DoWork` . Norėdami tai padaryti, virš funkcijos `loop` pridėkite šį kodą:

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

    Šis kodas kartotinai vykdys ciklą, kiekvieną kartą iškviesdamas `IoTHubDeviceClient_LL_DoWork` ir darydamas 100 ms delsą. Tai bus kartojama tiek kartų, kiek reikia nurodytos trukmės delsai pasiekti, atsižvelgiant į parametro  `delay_time` reikšmę. Tai reiškia, kad įrenginys laukia ne ilgiau kaip 100 ms, kol apdoros tiesioginio metodo užklausas.

1. Funkcijoje `loop` pašalinkite iškvietimą į `IoTHubDeviceClient_LL_DoWork`, o iškvietimą į `delay(10000)` pakeiskite šiuo kodu, kad būtų iškviesta nauja funkcija:

    ```cpp
    work_delay(10000);
    ```

> 💁 Šį kodą rasite aplanke [code/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Jūsų dirvožemio drėgmės jutiklio programa prijungta prie IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->