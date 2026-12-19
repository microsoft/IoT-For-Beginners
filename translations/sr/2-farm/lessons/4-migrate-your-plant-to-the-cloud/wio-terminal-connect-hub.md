# Повежите свој IoT уређај са облаком – Wio Terminal

У овом делу лекције повезаћете Wio Terminal са својим IoT Hub-ом, да бисте слали телеметрију и примали команде.

## Повежите уређај са IoT Hub-ом

Следећи корак је повезивање уређаја са IoT Hub-ом.

### Задатак – повезивање са IoT Hub-ом

1. Отворите `soil-moisture-sensor` пројекат у VS Code-у

1. Отворите `platformio.ini` датотеку. Уклоните зависност од библиотеке `knolleary/PubSubClient` . Она је коришћена за повезивање са јавним MQTT брокером и није потребна за повезивање са IoT Hub-ом.

1. Додајте следеће зависности од библиотека:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Библиотека `Seeed Arduino RTC` обезбеђује код за рад са часовником реалног времена у уређају Wio Terminal, који се користи за праћење времена. Преостале библиотеке омогућавају IoT уређају да се повеже са IoT Hub-ом.

1. Додајте следеће на крај датотеке `platformio.ini` :

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Овим се поставља заставица компајлера која је неопходна приликом компајлирања Arduino IoT Hub кода.

1. Отворите `config.h` заглавну датотеку. Уклоните сва MQTT подешавања и додајте следећу константу за ниску везе уређаја:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Замените `<connection string>` ниском везе за свој уређај коју сте раније копирали.

1. Веза са IoT Hub-ом користи токен заснован на времену. То значи да IoT уређај мора да зна тренутно време. За разлику од оперативних система као што су Windows, macOS или Linux, микроконтролери не синхронизују аутоматски тренутно време преко интернета. То значи да ћете морати да додате код који преузима тренутно време са [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) сервера. Када се време преузме, може да се сачува у часовнику реалног времена у уређају Wio Terminal, што омогућава да се касније затражи тачно време, под условом да уређај не остане без напајања. Додајте нову датотеку под називом `ntp.h` са следећим кодом:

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

    Детаљи овог кода нису обухваћени овом лекцијом. Он дефинише функцију под називом `initTime` која преузима тренутно време са NTP сервера и користи га за подешавање часовника уређаја Wio Terminal.

1. Отворите `main.cpp` датотеку и уклоните сав MQTT код, укључујући `PubSubClient.h` заглавну датотеку, декларацију променљиве `PubSubClient` , методе `reconnectMQTTClient` и `createMQTTClient` , као и све позиве ових променљивих и метода. Ова датотека треба да садржи само код за повезивање на WiFi, преузимање влажности земљишта и креирање JSON документа са тим податком.

1. Додајте следеће `#include` директиве на почетак датотеке `main.cpp` да бисте укључили заглавне датотеке за IoT Hub библиотеке и за подешавање времена:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Додајте следећи позив на крај функције `setup` да бисте подесили тренутно време:

    ```cpp
    initTime();
    ```

1. Додајте следећу декларацију променљиве на почетак датотеке, одмах испод директива за укључивање:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Овим се декларише `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, ручица за везу са IoT Hub-ом.

1. Испод овога додајте следећи код:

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

    Овим се декларише повратна функција која ће бити позвана када се промени статус везе са IoT Hub-ом, на пример приликом повезивања или прекида везе. Статус се шаље на серијски порт.

1. Испод овога додајте функцију за повезивање са IoT Hub-ом:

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

    Овај код иницијализује код IoT Hub библиотеке, а затим успоставља везу користећи ниску везе из заглавне датотеке `config.h` . Ова веза се заснива на MQTT-у. Ако повезивање не успе, порука се шаље на серијски порт — ако ово видите у излазу, проверите ниску везе. На крају се подешава повратна функција за статус везе.

1. Позовите ову функцију у функцији `setup` испод позива функције `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Као и код MQTT клијента, овај код се извршава у једној нити, па му је потребно време за обраду порука које шаље чвориште и које се шаљу чворишту. Додајте следеће на почетак функције `loop` да бисте то урадили:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Изградите и отпремите овај код. Видећете везу у серијском монитору:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    У излазу можете видети преузимање времена са NTP-а, а затим повезивање клијента уређаја. Повезивање може да потраје неколико секунди, па током повезивања уређаја у излазу можете видети влажност земљишта.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Слање телеметрије

Сада када је уређај повезан, можете да шаљете телеметрију у IoT Hub уместо MQTT брокеру.

### Задатак – слање телеметрије

1. Додајте следећу функцију изнад функције `setup` :

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Овај код креира IoT Hub поруку од ниске прослеђене као параметар, шаље је чворишту, а затим ослобађа објекат поруке.

1. Позовите овај код у функцији `loop` , одмах после реда који шаље телеметрију на серијски порт:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Обрада команди

Уређај треба да обради команду из кода сервера за управљање релејем. Она се шаље као захтев директног метода.

## Задатак – обрада захтева директног метода

1. Додајте следећи код пре функције `connectIoTHub` :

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

    Овај код дефинише повратни метод који IoT Hub библиотека може да позове када прими захтев директног метода. Захтевани метод се прослеђује у параметру `method_name` . Ова функција исписује позив метода на серијски порт, а затим укључује или искључује релеј, у зависности од назива метода.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Додајте следећи код на крај функције `directMethodCallback` :

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Захтеви директног метода захтевају одговор, који има два дела — одговор у облику текста и повратни код. Овај код ће креирати резултат као следећи JSON документ:

    ```JSON
    {
        "Result": ""
    }
    ```

    Он се затим копира у параметар `response` , а величина овог одговора подешава се у параметру `response_size` . Овај код затим враћа вредност `IOTHUB_CLIENT_OK` како би показао да је метод исправно обрађен.

1. Повежите повратну функцију додавањем следећег кода на крај функције `connectIoTHub` :

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Функција `loop` ће позвати функцију `IoTHubDeviceClient_LL_DoWork` за обраду догађаја које шаље IoT Hub. Она се позива само сваких 10 секунди због `delay`, што значи да се директни методи обрађују само сваких 10 секунди. Да би ово било ефикасније, кашњење од 10 секунди може да се изведе као више краћих кашњења, уз позивање функције `IoTHubDeviceClient_LL_DoWork` сваки пут. Да бисте то урадили, додајте следећи код изнад функције `loop` :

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

    Овај код ће више пута понављати петљу, позивајући функцију `IoTHubDeviceClient_LL_DoWork` и сваки пут правећи паузу од 100 ms. То ће радити онолико пута колико је потребно да би се остварило кашњење у трајању наведеном у параметру  `delay_time` . То значи да уређај чека највише 100 ms пре обраде захтева директних метода.

1. У функцији `loop` уклоните позив функције `IoTHubDeviceClient_LL_DoWork`, а позив функције `delay(10000)` замените следећим да бисте позвали ову нову функцију:

    ```cpp
    work_delay(10000);
    ```

> 💁 Овај код можете пронаћи у фасцикли [код/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Програм сензора влажности земљишта је повезан са вашим IoT Hub-ом!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->