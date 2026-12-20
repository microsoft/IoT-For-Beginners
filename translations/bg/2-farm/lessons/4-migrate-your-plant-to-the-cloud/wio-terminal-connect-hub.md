# Свързване на вашето IoT устройство с облака — Wio Terminal

В тази част от урока ще свържете своя Wio Terminal с IoT Hub, за да изпращате телеметрични данни и да получавате команди.

## Свързване на устройството с IoT Hub

Следващата стъпка е да свържете устройството си с IoT Hub.

### Задача — свързване с IoT Hub

1. Отворете `soil-moisture-sensor` проекта във VS Code

1. Отворете файла `platformio.ini` . Премахнете зависимостта от библиотеката `knolleary/PubSubClient` . Тя се използваше за свързване с публичния MQTT брокер и не е необходима за свързване с IoT Hub.

1. Добавете следните зависимости на библиотеките:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Библиотеката `Seeed Arduino RTC` предоставя код за работа с часовник в реално време в Wio Terminal, който се използва за следене на времето. Останалите библиотеки позволяват на вашето IoT устройство да се свърже с IoT Hub.

1. Добавете следното в края на файла `platformio.ini` :

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Това задава флаг на компилатора, който е необходим при компилирането на кода за Arduino IoT Hub.

1. Отворете `config.h` заглавния файл. Премахнете всички настройки за MQTT и добавете следната константа за низа за връзка на устройството:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Заменете `<connection string>` с низа за връзка на устройството, който копирахте по-рано.

1. Връзката с IoT Hub използва токен, базиран на времето. Това означава, че IoT устройството трябва да знае текущото време. За разлика от операционни системи като Windows, macOS или Linux, микроконтролерите не синхронизират автоматично текущото време през интернет. Затова трябва да добавите код, който да получава текущото време от [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) сървър. След като времето бъде получено, то може да се съхрани в часовника в реално време на Wio Terminal, така че по-късно да може да се получи точното време, ако устройството не загуби захранване. Добавете нов файл с име `ntp.h` със следния код:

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

    Подробностите за този код са извън обхвата на този урок. Той дефинира функция с име `initTime` , която получава текущото време от NTP сървър и го използва, за да настрои часовника на Wio Terminal.

1. Отворете файла `main.cpp` и премахнете целия код за MQTT, включително заглавния файл `PubSubClient.h` , декларацията на променливата `PubSubClient` , методите `reconnectMQTTClient` и `createMQTTClient` , както и всички извиквания на тези променливи и методи. Този файл трябва да съдържа само код за свързване с WiFi, получаване на влажността на почвата и създаване на JSON документ с нея.

1. Добавете следните директиви `#include` в горната част на файла `main.cpp` , за да включите заглавните файлове за библиотеките на IoT Hub и за настройка на времето:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Добавете следното извикване в края на функцията `setup` , за да зададете текущото време:

    ```cpp
    initTime();
    ```

1. Добавете следната декларация на променлива в началото на файла, точно под директивите за включване:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Това декларира `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, манипулатор за връзка с IoT Hub.

1. Под това добавете следния код:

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

    Това декларира функция за обратно извикване, която ще бъде извикана при промяна на състоянието на връзката с IoT Hub, например при свързване или прекъсване на връзката. Състоянието се изпраща към серийния порт.

1. Под това добавете функция за свързване с IoT Hub:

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

    Този код инициализира кода на библиотеката за IoT Hub, след което създава връзка, като използва низа за връзка в заглавния файл `config.h` . Тази връзка се базира на MQTT. Ако връзката не успее, това се изпраща към серийния порт — ако видите такова съобщение в изхода, проверете низа за връзка. Накрая се настройва функцията за обратно извикване на състоянието на връзката.

1. Извикайте тази функция във функцията `setup` под извикването на `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Точно както при MQTT клиента, този код работи в една нишка, така че трябва да му дадете време да обработи съобщенията, изпращани от центъра и към него. Добавете следното в началото на функцията `loop` за тази цел:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Компилирайте и качете този код. В серийния монитор ще видите връзката:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    В изхода можете да видите получаването на времето чрез NTP, последвано от свързването на клиентското устройство. Свързването може да отнеме няколко секунди, затова може да виждате стойностите за влажността на почвата в изхода, докато устройството се свързва.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Изпращане на телеметрични данни

След като устройството ви е свързано, можете да изпращате телеметрични данни към IoT Hub вместо към MQTT брокера.

### Задача — изпращане на телеметрични данни

1. Добавете следната функция над функцията `setup` :

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Този код създава съобщение за IoT Hub от низ, подаден като параметър, изпраща го към центъра и след това освобождава обекта на съобщението.

1. Извикайте този код във функцията `loop` , непосредствено след реда, който изпраща телеметричните данни към серийния порт:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Обработка на команди

Устройството ви трябва да обработва команда от сървърния код за управление на релето. Тя се изпраща като заявка за директен метод.

## Задача — обработка на заявка за директен метод

1. Добавете следния код преди функцията `connectIoTHub` :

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

    Този код дефинира метод за обратно извикване, който библиотеката на IoT Hub може да извика при получаване на заявка за директен метод. Заявеният метод се предава в параметъра `method_name` . Тази функция извежда извикания метод към серийния порт, след което включва или изключва релето в зависимост от името на метода.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Добавете следния код в края на функцията `directMethodCallback` :

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Заявките за директен метод изискват отговорът да се състои от две части — текстов отговор и код за връщане. Този код ще създаде резултат като следния JSON документ:

    ```JSON
    {
        "Result": ""
    }
    ```

    След това той се копира в параметъра `response` , а размерът на този отговор се задава в параметъра `response_size` . След това кодът връща `IOTHUB_CLIENT_OK` , за да покаже, че методът е обработен правилно.

1. Свържете функцията за обратно извикване, като добавите следното в края на функцията `connectIoTHub` :

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Функцията `loop` ще извиква функцията `IoTHubDeviceClient_LL_DoWork` , за да обработва събитията, изпратени от IoT Hub. Тя се извиква само на всеки 10 секунди поради `delay`, което означава, че директните методи се обработват само на всеки 10 секунди. За да направите това по-ефективно, забавянето от 10 секунди може да се раздели на много по-кратки забавяния, като всеки път се извиква `IoTHubDeviceClient_LL_DoWork` . За тази цел добавете следния код над функцията `loop` :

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

    Този код ще изпълнява цикъл, като многократно извиква `IoTHubDeviceClient_LL_DoWork` и всеки път изчаква 100 ms. Това ще се повтаря толкова пъти, колкото е необходимо, за да се изчака времето, зададено в параметъра  `delay_time` . Така устройството ще чака най-много 100 ms, преди да обработи заявките за директен метод.

1. Във функцията `loop` , премахнете извикването на `IoTHubDeviceClient_LL_DoWork`и заменете извикването на `delay(10000)` със следното, за да извикате новата функция:

    ```cpp
    work_delay(10000);
    ```

> 💁 Можете да намерите този код в папката [с код/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Програмата ви за сензора за влажност на почвата е свързана с IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->