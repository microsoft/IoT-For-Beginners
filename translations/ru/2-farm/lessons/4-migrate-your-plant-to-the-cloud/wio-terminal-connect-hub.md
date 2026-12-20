# Подключение устройства Интернета вещей к облаку — Wio Terminal

В этой части урока вы подключите Wio Terminal к IoT Hub, чтобы отправлять телеметрию и получать команды.

## Подключение устройства к IoT Hub

Следующий шаг — подключить устройство к IoT Hub.

### Задача — подключение к IoT Hub

1. Откройте `soil-moisture-sensor` проект в VS Code

1. Откройте `platformio.ini` файл. Удалите `knolleary/PubSubClient` зависимость библиотеки. Она использовалась для подключения к общедоступному брокеру MQTT и не нужна для подключения к IoT Hub.

1. Добавьте следующие зависимости библиотек:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Библиотека `Seeed Arduino RTC` предоставляет код для работы с часами реального времени в Wio Terminal, используемыми для отслеживания времени. Остальные библиотеки позволяют устройству Интернета вещей подключаться к IoT Hub.

1. Добавьте следующий код в конец `platformio.ini` файла:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Этот флаг компилятора необходим для компиляции кода Arduino IoT Hub.

1. Откройте `config.h` файл заголовка. Удалите все настройки MQTT и добавьте следующую константу со строкой подключения устройства:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Замените `<connection string>` строкой подключения устройства, которую вы скопировали ранее.

1. Для подключения к IoT Hub используется токен на основе времени. Это означает, что устройство Интернета вещей должно знать текущее время. В отличие от операционных систем, таких как Windows, macOS или Linux, микроконтроллеры не синхронизируют текущее время через Интернет автоматически. Поэтому потребуется добавить код, который получает текущее время с [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) сервера. Полученное время можно сохранить в часах реального времени Wio Terminal, чтобы позже можно было запросить правильное время, если устройство не потеряет питание. Добавьте новый файл с именем `ntp.h` со следующим кодом:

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

    Подробное описание этого кода выходит за рамки данного урока. Он определяет функцию с именем `initTime` которая получает текущее время с NTP-сервера и устанавливает его на часах Wio Terminal.

1. Откройте `main.cpp` файл и удалите весь код MQTT, включая `PubSubClient.h` файл заголовка, объявление `PubSubClient` переменной, методы `reconnectMQTTClient` и `createMQTTClient` и все вызовы этих переменных и методов. В этом файле должен остаться только код для подключения к Wi-Fi, получения данных о влажности почвы и создания JSON-документа с этими данными.

1. Добавьте следующие `#include` директивы в начало `main.cpp` файла, чтобы подключить файлы заголовков библиотек IoT Hub и установить время:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Добавьте следующий вызов в конец `setup` функции, чтобы установить текущее время:

    ```cpp
    initTime();
    ```

1. Добавьте следующее объявление переменной в начало файла, сразу после директив подключения:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Здесь объявляется `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, дескриптор подключения к IoT Hub.

1. Ниже добавьте следующий код:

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

    Здесь объявляется функция обратного вызова, которая вызывается при изменении состояния подключения к IoT Hub, например при подключении или отключении. Состояние отправляется в последовательный порт.

1. Ниже добавьте функцию для подключения к IoT Hub:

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

    Этот код инициализирует библиотеку IoT Hub, а затем создает подключение с помощью строки подключения из файла `config.h` . Это подключение работает через MQTT. Если подключение не удастся, сообщение об этом будет отправлено в последовательный порт. Если вы увидите его в выводе, проверьте строку подключения. Наконец, настраивается функция обратного вызова состояния подключения.

1. Вызовите эту функцию в `setup` функции, после вызова `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Как и в случае с клиентом MQTT, этот код выполняется в одном потоке, поэтому ему нужно время для обработки сообщений, отправляемых концентратором и получаемых от него. Добавьте следующий код в начало `loop` функции:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Соберите и загрузите этот код. В мониторе последовательного порта вы увидите подключение:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    В выводе видно, как сначала запрашивается время по NTP, а затем подключается клиент устройства. Подключение может занять несколько секунд, поэтому во время подключения устройства в выводе могут отображаться данные о влажности почвы.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Отправка телеметрии

Теперь, когда устройство подключено, вы можете отправлять телеметрию в IoT Hub вместо брокера MQTT.

### Задача — отправка телеметрии

1. Добавьте следующую функцию перед `setup` функцией:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Этот код создает сообщение IoT Hub из переданной в качестве параметра строки, отправляет его в концентратор, а затем освобождает объект сообщения.

1. Вызовите этот код в `loop` функции сразу после строки, которая отправляет телеметрию в последовательный порт:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Обработка команд

Устройство должно обрабатывать команду от кода сервера, чтобы управлять реле. Эта команда отправляется в виде запроса прямого метода.

## Задача — обработка запроса прямого метода

1. Добавьте следующий код перед `connectIoTHub` функцией:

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

    Этот код определяет метод обратного вызова, который библиотека IoT Hub может вызвать при получении запроса прямого метода. Запрошенный метод передается в параметре `method_name` . Эта функция выводит имя вызванного метода в последовательный порт, а затем включает или выключает реле в зависимости от имени метода.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Добавьте следующий код в конец `directMethodCallback` функции:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    На запросы прямого метода нужно отправлять ответ, состоящий из двух частей: текстового ответа и кода возврата. Этот код создаст результат в виде следующего JSON-документа:

    ```JSON
    {
        "Result": ""
    }
    ```

    Затем он копируется в параметр `response` , а размер этого ответа указывается в параметре `response_size` . После этого код возвращает `IOTHUB_CLIENT_OK` , чтобы показать, что метод обработан правильно.

1. Подключите функцию обратного вызова, добавив следующий код в конец `connectIoTHub` функции:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Функция `loop` будет вызывать функцию `IoTHubDeviceClient_LL_DoWork` для обработки событий, отправляемых IoT Hub. Она вызывается только каждые 10 секунд из-за `delay`, поэтому прямые методы обрабатываются только каждые 10 секунд. Чтобы повысить эффективность, задержку в 10 секунд можно разбить на множество более коротких задержек, каждый раз вызывая `IoTHubDeviceClient_LL_DoWork` . Для этого добавьте следующий код перед `loop` функцией:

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

    Этот код будет повторно выполнять цикл, вызывая `IoTHubDeviceClient_LL_DoWork` и каждый раз задерживаясь на 100 мс. Цикл будет выполняться столько раз, сколько потребуется для ожидания времени, заданного в параметре  `delay_time` . Это означает, что устройство будет ждать обработки запросов прямых методов не более 100 мс.

1. В `loop` функции удалите вызов `IoTHubDeviceClient_LL_DoWork`и замените вызов `delay(10000)` следующим кодом, чтобы вызывать новую функцию:

    ```cpp
    work_delay(10000);
    ```

> 💁 Этот код можно найти в папке [с кодом/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Программа датчика влажности почвы подключена к IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->