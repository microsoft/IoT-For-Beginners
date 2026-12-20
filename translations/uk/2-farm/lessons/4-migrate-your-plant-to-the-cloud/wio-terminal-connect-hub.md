# Підключення пристрою IoT до хмари — Wio Terminal

У цій частині уроку ви підключите Wio Terminal до IoT Hub, щоб надсилати телеметрію та отримувати команди.

## Підключення пристрою до IoT Hub

Наступний крок — підключити пристрій до IoT Hub.

### Завдання — підключення до IoT Hub

1. Відкрийте `soil-moisture-sensor` проєкт у VS Code

1. Відкрийте `platformio.ini` файл. Видаліть `knolleary/PubSubClient` залежність від бібліотеки. Її використовували для підключення до загальнодоступного брокера MQTT, але вона не потрібна для підключення до IoT Hub.

1. Додайте такі залежності бібліотек:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Бібліотека `Seeed Arduino RTC` містить код для роботи з годинником реального часу у Wio Terminal, який використовується для відстеження часу. Решта бібліотек дає змогу пристрою IoT підключатися до IoT Hub.

1. Додайте наведене нижче в кінець `platformio.ini` файлу:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Це встановлює прапорець компілятора, необхідний для компіляції коду Arduino IoT Hub.

1. Відкрийте `config.h` файл заголовка. Видаліть усі налаштування MQTT і додайте таку константу для рядка підключення пристрою:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Замініть `<connection string>` рядком підключення вашого пристрою, який ви скопіювали раніше.

1. Для підключення до IoT Hub використовується токен, термін дії якого залежить від часу. Це означає, що пристрій IoT має знати поточний час. На відміну від операційних систем, як-от Windows, macOS або Linux, мікроконтролери не синхронізують поточний час через Інтернет автоматично. Тому вам потрібно буде додати код, щоб отримати поточний час із [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) сервера. Після отримання часу його можна зберегти в годиннику реального часу у Wio Terminal, щоб пізніше можна було запросити правильний час, якщо пристрій не втратить живлення. Додайте новий файл із назвою `ntp.h` із таким кодом:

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

    Деталі цього коду виходять за межі цього уроку. Він визначає функцію з назвою `initTime` яка отримує поточний час із сервера NTP і використовує його для встановлення часу на Wio Terminal.

1. Відкрийте `main.cpp` файл і видаліть увесь код MQTT, зокрема `PubSubClient.h` файл заголовка, оголошення змінної `PubSubClient` , змінну `reconnectMQTTClient` і методи `createMQTTClient` , а також усі виклики цих змінних і методів. У цьому файлі має залишитися лише код для підключення до Wi-Fi, отримання даних про вологість ґрунту та створення JSON-документа з цими даними.

1. Додайте такі `#include` директиви на початок `main.cpp` файлу, щоб включити файли заголовків бібліотек IoT Hub і бібліотеки для встановлення часу:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Додайте такий виклик у кінець функції `setup` щоб встановити поточний час:

    ```cpp
    initTime();
    ```

1. Додайте таке оголошення змінної на початку файлу, одразу після директив include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Це оголошує `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, дескриптор підключення до IoT Hub.

1. Нижче додайте такий код:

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

    Це оголошує функцію зворотного виклику, яка викликається, коли змінюється стан підключення до IoT Hub, наприклад під час підключення або відключення. Інформація про стан надсилається до послідовного порту.

1. Нижче додайте функцію для підключення до IoT Hub:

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

    Цей код ініціалізує бібліотеку IoT Hub, а потім створює підключення, використовуючи рядок підключення з файлу заголовка `config.h` . Це підключення працює через MQTT. Якщо підключитися не вдається, про це надсилається повідомлення до послідовного порту — якщо ви бачите його у виводі, перевірте рядок підключення. Нарешті налаштовується функція зворотного виклику для стану підключення.

1. Викличте цю функцію у `setup` функції нижче виклику `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Як і у випадку з клієнтом MQTT, цей код виконується в одному потоці, тому йому потрібен час на обробку повідомлень, які надсилаються від хаба та до нього. Додайте наведений нижче код на початку `loop` функції:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Зберіть і завантажте цей код. У моніторі послідовного порту ви побачите підключення:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    У виводі видно, як спочатку отримується час NTP, а потім підключається клієнт пристрою. Підключення може тривати кілька секунд, тому під час підключення пристрою у виводі може відображатися вологість ґрунту.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Надсилання телеметрії

Тепер, коли пристрій підключено, ви можете надсилати телеметрію до IoT Hub замість брокера MQTT.

### Завдання — надсилання телеметрії

1. Додайте таку функцію перед функцією `setup` :

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Цей код створює повідомлення IoT Hub із рядка, переданого як параметр, надсилає його до хаба, а потім очищає об’єкт повідомлення.

1. Викличте цей код у `loop` функції одразу після рядка, який надсилає телеметрію до послідовного порту:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Обробка команд

Пристрій має обробляти команду від коду сервера для керування реле. Вона надсилається як запит прямого виклику методу.

## Завдання — обробка запиту прямого виклику методу

1. Додайте такий код перед функцією `connectIoTHub` :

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

    Цей код визначає метод зворотного виклику, який бібліотека IoT Hub може викликати після отримання запиту прямого виклику методу. Назва запитаного методу передається в параметрі `method_name` . Ця функція виводить назву викликаного методу до послідовного порту, а потім вмикає або вимикає реле залежно від назви методу.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Додайте такий код у кінець функції `directMethodCallback` :

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    На запити прямого виклику методу потрібно відповідати; відповідь складається з двох частин — тексту відповіді та коду повернення. Цей код створює результат у вигляді такого JSON-документа:

    ```JSON
    {
        "Result": ""
    }
    ```

    Потім його копіюють у параметр `response` , а розмір цієї відповіді задають у параметрі `response_size` . Потім цей код повертає `IOTHUB_CLIENT_OK` , щоб показати, що метод оброблено правильно.

1. Підключіть функцію зворотного виклику, додавши наведене нижче в кінець функції `connectIoTHub` :

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Функція `loop` викликатиме функцію `IoTHubDeviceClient_LL_DoWork` для обробки подій, надісланих IoT Hub. Через затримку `delay`її викликають лише раз на 10 секунд, а отже, прямі виклики методів обробляються лише раз на 10 секунд. Щоб підвищити ефективність, затримку в 10 секунд можна реалізувати як багато коротших затримок, щоразу викликаючи `IoTHubDeviceClient_LL_DoWork` . Для цього додайте наведений нижче код перед функцією `loop` :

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

    Цей код виконуватиметься в циклі, щоразу викликаючи `IoTHubDeviceClient_LL_DoWork` і роблячи затримку на 100 мс. Він повторюватиме це стільки разів, скільки потрібно, щоб затримка тривала вказаний у параметрі  `delay_time` час. Це означає, що пристрій чекатиме не більше ніж 100 мс, перш ніж обробити запити прямого виклику методів.

1. У функції `loop` видаліть виклик `IoTHubDeviceClient_LL_DoWork`, а виклик `delay(10000)` замініть наведеним нижче, щоб викликати цю нову функцію:

    ```cpp
    work_delay(10000);
    ```

> 💁 Цей код можна знайти в папці [з кодом/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Програму датчика вологості ґрунту підключено до IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->