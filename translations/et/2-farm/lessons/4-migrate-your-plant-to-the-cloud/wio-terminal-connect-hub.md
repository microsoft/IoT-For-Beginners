# Ühenda oma asjade interneti seade pilvega – Wio Terminal

Selles õppetunni osas ühendad oma Wio Terminali IoT Hubiga, et saata telemeetriat ja võtta vastu käske.

## Ühenda seade IoT Hubiga

Järgmine samm on seadme ühendamine IoT Hubiga.

### Ülesanne – loo ühendus IoT Hubiga

1. Ava `soil-moisture-sensor` projekt VS Code’is

1. Ava `platformio.ini` fail. Eemalda `knolleary/PubSubClient` teegi sõltuvus. Seda kasutati avaliku MQTT maakleriga ühenduse loomiseks, kuid IoT Hubiga ühenduse loomiseks pole seda vaja.

1. Lisa järgmised teegisõltuvused:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Teek `Seeed Arduino RTC` pakub koodi Wio Terminali reaalajakellaga suhtlemiseks, mida kasutatakse kellaaja jälgimiseks. Ülejäänud teegid võimaldavad sinu asjade interneti seadmel IoT Hubiga ühenduse luua.

1. Lisa järgmine faili `platformio.ini` lõppu:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    See määrab kompilaatorilipukese, mida on vaja Arduino IoT Hubi koodi kompileerimisel.

1. Ava `config.h` päisefail. Eemalda kõik MQTT seaded ja lisa järgmine konstant seadme ühendusstringi jaoks:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Asenda `<connection string>` ühendusstringiga, mille seadme jaoks varem kopeerisid.

1. IoT Hubiga ühenduse loomiseks kasutatakse ajapõhist luba. See tähendab, et asjade interneti seade peab teadma praegust kellaaega. Erinevalt operatsioonisüsteemidest nagu Windows, macOS või Linux ei sünkrooni mikrokontrollerid praegust kellaaega automaatselt Interneti kaudu. Seetõttu tuleb lisada kood praeguse kellaaja hankimiseks [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) serverist. Kui kellaaeg on hangitud, saab selle salvestada Wio Terminali reaalajakella, et hiljem oleks võimalik õiget kellaaega küsida, eeldusel et seadme toide ei katke. Lisa uus fail nimega `ntp.h` ja lisa sinna järgmine kood:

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

    Selle koodi üksikasjad jäävad selle õppetunni käsitlusalast välja. See määratleb funktsiooni nimega `initTime` mis hangib NTP-serverist praeguse kellaaja ja seab selle abil Wio Terminali kella.

1. Ava `main.cpp` fail ja eemalda kogu MQTT-kood, sealhulgas `PubSubClient.h` päisefail, muutuja `PubSubClient` deklareerimine, `reconnectMQTTClient` ja `createMQTTClient` meetodid ning kõik nende muutujate ja meetodite väljakutsed. See fail peaks sisaldama ainult koodi, mis loob WiFi-ühenduse, hangib mulla niiskuse näidu ja loob sellest JSON-dokumendi.

1. Lisa järgmised `#include` direktiivid faili `main.cpp` päisesse, et kaasata IoT Hubi teekide päisefailid ja määrata kellaaeg:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Lisa järgmine kutse faili `setup` funktsiooni lõppu, et määrata praegune kellaaeg:

    ```cpp
    initTime();
    ```

1. Lisa järgmine muutujadeklaratsioon faili algusse, vahetult kaasamisdirektiivide alla:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    See deklareerib `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, IoT Hubiga ühenduse käepideme.

1. Lisa selle alla järgmine kood:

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

    See deklareerib tagasikutsefunktsiooni, mida kutsutakse siis, kui ühenduse olek IoT Hubiga muutub, näiteks ühenduse loomisel või katkestamisel. Olek saadetakse jadaporti.

1. Lisa selle alla funktsioon IoT Hubiga ühenduse loomiseks:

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

    See kood lähtestab IoT Hubi teegi ja loob seejärel ühenduse, kasutades ühendusstringi, mis asub `config.h` päisefailis. Ühendus põhineb MQTT-l. Kui ühenduse loomine ebaõnnestub, saadetakse sellest teade jadaporti. Kui näed seda väljundis, kontrolli ühendusstringi. Lõpuks seadistatakse ühenduse oleku tagasikutse.

1. Kutsu seda funktsiooni `setup` funktsioonis pärast kutset funktsioonile `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Nagu MQTT klientki, töötab see kood ühes lõimes, mistõttu peab sellele jääma aega jaoturi saadetud ja jaoturile saadetavate sõnumite töötlemiseks. Lisa selleks järgmine kood `loop` funktsiooni algusse:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Kompileeri ja laadi see kood üles. Näed ühendust jadamonitoris:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Väljundis näed, kuidas NTP-kellaaeg hangitakse ja seejärel loob seadme klient ühenduse. Ühenduse loomine võib võtta mõne sekundi, seega võid ühenduse loomise ajal väljundis näha mulla niiskuse näitu.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Saada telemeetriat

Nüüd, kui seade on ühendatud, saad MQTT maakleri asemel saata telemeetriat IoT Hubi.

### Ülesanne – saada telemeetriat

1. Lisa järgmine funktsioon funktsiooni `setup` kohale:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    See kood loob parameetrina edastatud stringist IoT Hubi sõnumi, saadab selle jaoturile ning puhastab seejärel sõnumiobjekti.

1. Kutsu seda koodi `loop` funktsioonis kohe pärast rida, kus telemeetria saadetakse jadaporti:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Käsitle käske

Sinu seade peab käsitlema serveripoolsest koodist tulevat käsku, millega juhitakse releed. See saadetakse otsemeetodi päringuna.

## Ülesanne – käsitle otsemeetodi päringut

1. Lisa järgmine kood funktsiooni `connectIoTHub` ette:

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

    See kood määratleb tagasikutsemeetodi, mida IoT Hubi teek saab kutsuda otsemeetodi päringu saamisel. Küsitava meetodi nimi saadetakse parameetris `method_name` . See funktsioon väljastab kutsutud meetodi jadaporti ja lülitab seejärel relee meetodi nimest olenevalt sisse või välja.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Lisa järgmine kood funktsiooni `directMethodCallback` lõppu:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Otsemeetodi päringutele tuleb vastata ja vastusel on kaks osa: tekstina esitatud vastus ja tagastuskood. See kood loob järgmise JSON-dokumendi kujul tulemuse:

    ```JSON
    {
        "Result": ""
    }
    ```

    Seejärel kopeeritakse see parameetrisse `response` ja selle vastuse suurus määratakse parameetris `response_size` . Seejärel tagastab see kood väärtuse `IOTHUB_CLIENT_OK` näitamaks, et meetodit käsitleti õigesti.

1. Ühenda tagasikutse, lisades järgmise koodi funktsiooni `connectIoTHub` lõppu:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Funktsioon `loop` kutsub funktsiooni `IoTHubDeviceClient_LL_DoWork` IoT Hubi saadetud sündmuste töötlemiseks. Seda kutsutakse iga 10 sekundi järel, sest `delay`, mistõttu töödeldakse otsemeetodeid ainult iga 10 sekundi järel. Tõhususe suurendamiseks saab 10-sekundilise viivituse jagada paljudeks lühemateks viivitusteks, kutsudes iga kord `IoTHubDeviceClient_LL_DoWork` Lisa selleks järgmine kood funktsiooni `loop` kohale:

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

    See kood kordab tsüklit, kutsudes iga kord välja funktsiooni `IoTHubDeviceClient_LL_DoWork` ja oodates 100 ms. Seda tehakse nii mitu korda, kui on vaja parameetris  `delay_time` määratud aja jooksul viivitamiseks. Nii ootab seade otsemeetodi päringute töötlemisega kõige rohkem 100 ms.

1. Funktsioonis `loop` eemalda kutse funktsioonile `IoTHubDeviceClient_LL_DoWork`ja asenda kutse funktsioonile `delay(10000)` järgmisega, et kutsuda uut funktsiooni:

    ```cpp
    work_delay(10000);
    ```

> 💁 Selle koodi leiad kaustast [kood/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) kaustast.

😀 Sinu mulla niiskuse anduri programm on ühendatud IoT Hubiga!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->