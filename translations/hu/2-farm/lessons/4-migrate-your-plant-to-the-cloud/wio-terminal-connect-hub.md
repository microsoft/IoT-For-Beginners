# IoT-eszköz csatlakoztatása a felhőhöz – Wio Terminal

A lecke ezen részében csatlakoztatod a Wio Terminalt az IoT Hubhoz, hogy telemetriai adatokat küldj és parancsokat fogadj.

## Eszköz csatlakoztatása az IoT Hubhoz

A következő lépés az eszköz csatlakoztatása az IoT Hubhoz.

### Feladat – csatlakozás az IoT Hubhoz

1. Nyisd meg a `soil-moisture-sensor` projektet a VS Code-ban

1. Nyisd meg a `platformio.ini` fájlt. Távolítsd el a `knolleary/PubSubClient` könyvtárfüggőséget. Ezt a nyilvános MQTT-brókerhez való csatlakozáshoz használtuk, az IoT Hubhoz való csatlakozáshoz viszont nincs rá szükség.

1. Add hozzá a következő könyvtárfüggőségeket:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    A `Seeed Arduino RTC` könyvtár kódot biztosít a Wio Terminal valós idejű órájával való együttműködéshez, amely az idő nyomon követésére szolgál. A többi könyvtár lehetővé teszi az IoT-eszköz számára az IoT Hubhoz való csatlakozást.

1. Add hozzá a következőt a `platformio.ini` fájl végéhez:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Ez beállítja az Arduino IoT Hub kódjának fordításához szükséges fordítójelzőt.

1. Nyisd meg a `config.h` fejlécfájlt. Távolítsd el az összes MQTT-beállítást, és add hozzá a következő konstansot az eszköz kapcsolati karakterláncához:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Cseréld le a `<connection string>` részt az eszközöd kapcsolati karakterláncára, amelyet korábban másoltál ki.

1. Az IoT Hubhoz való csatlakozás időalapú tokent használ. Ez azt jelenti, hogy az IoT-eszköznek ismernie kell az aktuális időt. A Windows, macOS vagy Linux operációs rendszerektől eltérően a mikrokontrollerek nem szinkronizálják automatikusan az aktuális időt az interneten keresztül. Ezért olyan [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) kiszolgálóról kell lekérned az aktuális időt. Miután lekérted, eltárolhatod a Wio Terminal valós idejű órájában, így később is lekérhető a pontos idő, feltéve, hogy az eszköz nem veszti el a tápellátását. Hozz létre egy új fájlt a következő néven: `ntp.h` a következő kóddal:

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

    A kód részletei kívül esnek ennek a leckének a keretein. Egy `initTime` nevű függvényt definiál, amely lekéri az aktuális időt egy NTP-kiszolgálóról, és beállítja vele a Wio Terminal óráját.

1. Nyisd meg a `main.cpp` fájlt, és távolítsd el az összes MQTT-kódot, beleértve a `PubSubClient.h` fejlécfájlt, a `PubSubClient` változó deklarációját, a `reconnectMQTTClient` és a `createMQTTClient` metódusokat, valamint az ezekre a változókra és metódusokra mutató összes hivatkozást. Ebben a fájlban csak a Wi-Fi-hez való csatlakozáshoz, a talajnedvesség lekéréséhez és az azt tartalmazó JSON-dokumentum létrehozásához szükséges kód maradjon.

1. Add hozzá a következő `#include` direktívákat a `main.cpp` fájl elejéhez, hogy felvedd az IoT Hub könyvtárainak fejlécfájljait, valamint az idő beállításához szükséges fejlécfájlt:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Add hozzá a következő hívást a `setup` függvény végéhez az aktuális idő beállításához:

    ```cpp
    initTime();
    ```

1. Add hozzá a következő változódeklarációt a fájl elejéhez, közvetlenül az include direktívák után:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Ez deklarál egy `IOTHUB_DEVICE_CLIENT_LL_HANDLE`-t, amely az IoT Hubhoz való csatlakozás fogantyúja.

1. Ez alá add hozzá a következő kódot:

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

    Ez egy visszahívási függvényt deklarál, amely akkor hívódik meg, amikor megváltozik az IoT Hubhoz való csatlakozás állapota, például csatlakozáskor vagy lecsatlakozáskor. Az állapotot a soros portra küldi.

1. Ez alá adj hozzá egy függvényt az IoT Hubhoz való csatlakozáshoz:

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

    Ez a kód inicializálja az IoT Hub könyvtárának kódját, majd kapcsolatot hoz létre a `config.h` fejlécfájlban megadott kapcsolati karakterlánc használatával. Ez a kapcsolat MQTT-alapú. Ha a kapcsolat meghiúsul, erről üzenet kerül a soros portra – ha ezt látod a kimenetben, ellenőrizd a kapcsolati karakterláncot. Végül beállítja a kapcsolat állapotát kezelő visszahívást.

1. Hívd meg ezt a függvényt a `setup` függvényben, a `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. hívás alatt `loop` függvény elejéhez, hogy ezt megvalósítsd:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Fordítsd le és töltsd fel ezt a kódot. A soros monitoron láthatod a csatlakozást:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    A kimenetben láthatod az NTP-idő lekérését, majd az eszköz kliensének csatlakozását. A csatlakozás eltarthat néhány másodpercig, ezért előfordulhat, hogy az eszköz csatlakozása közben is megjelenik a talajnedvesség értéke a kimenetben.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Telemetria küldése

Most, hogy az eszköz csatlakozott, az MQTT-bróker helyett az IoT Hubnak küldhetsz telemetriai adatokat.

### Feladat – telemetria küldése

1. Add hozzá a következő függvényt a `setup` függvény fölé:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Ez a kód egy paraméterként átadott karakterláncból IoT Hub-üzenetet hoz létre, elküldi azt a hubnak, majd felszabadítja az üzenetobjektumot.

1. Hívd meg ezt a kódot a `loop` függvényben, közvetlenül azután a sor után, amely a telemetriát a soros portra küldi:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Parancsok kezelése

Az eszközödnek kezelnie kell egy, a szerverkódtól érkező parancsot, amely a relét vezérli. Ez közvetlen metóduskérésként érkezik.

## Feladat – közvetlen metóduskérés kezelése

1. Add hozzá a következő kódot a `connectIoTHub` függvény elé:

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

    Ez a kód egy visszahívási metódust definiál, amelyet az IoT Hub könyvtára hívhat meg, amikor közvetlen metóduskérést kap. A kért metódust a `method_name` paraméter adja meg. Ez a függvény kiírja a meghívott metódust a soros portra, majd a metódus nevétől függően be- vagy kikapcsolja a relét.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Add hozzá a következő kódot a `directMethodCallback` függvény végéhez:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    A közvetlen metóduskérésekre választ kell küldeni, amely két részből áll: egy szöveges válaszból és egy visszatérési kódból. Ez a kód létrehoz egy eredményt a következő JSON-dokumentum formájában:

    ```JSON
    {
        "Result": ""
    }
    ```

    Ezt a rendszer ezután a `response` paraméterbe másolja, és a válasz méretét a `response_size` paraméterben állítja be. Ez a kód ezután a `IOTHUB_CLIENT_OK` értéket adja vissza annak jelzésére, hogy a metódus kezelése sikeres volt.

1. A visszahívás bekötéséhez add hozzá a következőt a `connectIoTHub` függvény végéhez:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. A `loop` függvény meghívja a `IoTHubDeviceClient_LL_DoWork` függvényt az IoT Hubtól érkező események feldolgozásához. A `delay`miatt ez csak 10 másodpercenként történik meg, ami azt jelenti, hogy a közvetlen metódusok feldolgozására is csak 10 másodpercenként kerül sor. A hatékonyabb működés érdekében a 10 másodperces késleltetés sok rövidebb késleltetésre bontható, minden alkalommal meghívva a `IoTHubDeviceClient_LL_DoWork` függvényt a `loop` függvény elé illeszd be:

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

    Ez a kód ismétlődően ciklust futtat, meghívja a `IoTHubDeviceClient_LL_DoWork` függvényt, majd minden alkalommal 100 ms-os késleltetést tart. Ezt annyiszor teszi meg, ahányszor az  `delay_time` paraméterben megadott időtartamú késleltetéshez szükséges. Ez azt jelenti, hogy az eszköz legfeljebb 100 ms-ot vár a közvetlen metóduskérések feldolgozására.

1. A `loop` függvényben távolítsd el a `IoTHubDeviceClient_LL_DoWork`hívást, és cseréld le a `delay(10000)` hívást a következőre, hogy az új függvény hívódjon meg:

    ```cpp
    work_delay(10000);
    ```

> 💁 Ezt a kódot a következő mappában találod: [kód/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) mappájában.

😀 A talajnedvesség-érzékelő programod csatlakozott az IoT Hubhoz!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->