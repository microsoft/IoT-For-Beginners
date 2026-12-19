# Управляйте ночником через Интернет — Wio Terminal

Устройство IoT необходимо запрограммировать для обмена данными с *test.mosquitto.org* с помощью MQTT: отправлять показания датчика освещённости и получать команды для управления светодиодом.

В этой части урока вы подключите Wio Terminal к брокеру MQTT.

## Установите библиотеки Arduino для WiFi и MQTT

Для обмена данными с брокером MQTT необходимо установить библиотеки Arduino, которые позволяют использовать WiFi-чип Wio Terminal и обмениваться данными по MQTT. При разработке для устройств Arduino можно использовать широкий выбор библиотек с открытым исходным кодом, реализующих самые разные возможности. Seeed публикует библиотеки для Wio Terminal, позволяющие устройству подключаться по WiFi. Другие разработчики опубликовали библиотеки для связи с брокерами MQTT, и вы будете использовать их на своём устройстве.

Эти библиотеки предоставляются в виде исходного кода, который можно автоматически импортировать в PlatformIO и скомпилировать для устройства. Благодаря этому библиотеки Arduino будут работать на любом устройстве, поддерживающем платформу Arduino, при условии, что у устройства есть необходимое для библиотеки специальное оборудование. Некоторые библиотеки, например библиотеки Seeed для WiFi, предназначены для конкретного оборудования.

Библиотеки можно установить глобально и компилировать при необходимости либо добавить в конкретный проект. Для этого задания библиотеки будут установлены в проект.

✅ Подробнее об управлении библиотеками, а также о том, как находить и устанавливать их, можно узнать в [документации по библиотекам PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Задание — установить библиотеки Arduino для WiFi и MQTT

Установите библиотеки Arduino.

1. Откройте проект ночника в VS Code.

1. Добавьте следующий код в конец `platformio.ini` файла:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Этот код подключает библиотеки Seeed для WiFi. Синтаксис `@ <number>` указывает конкретный номер версии библиотеки.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Добавьте следующий код в `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Этот код подключает [PubSubClient](https://github.com/knolleary/pubsubclient), клиент MQTT для Arduino

## Подключение к WiFi

Теперь Wio Terminal можно подключить к WiFi.

### Задание — подключиться к WiFi

Подключите Wio Terminal к WiFi.

1. Создайте новый файл в папке `src` с именем `config.h`. Для этого выберите папку `src` или находящийся в ней файл `main.cpp` и нажмите кнопку **«Новый файл»** в проводнике. Эта кнопка появляется, только когда курсор находится над областью проводника.

    ![Кнопка создания нового файла](../../../../../translated_images/ru/vscode-new-file-button.182702340fe6723c.webp)

1. Добавьте в этот файл следующий код, чтобы задать константы с учётными данными WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Замените `<SSID>` на SSID своей сети WiFi. Замените `<PASSWORD>` на пароль WiFi.

1. Откройте файл `main.cpp` файл

1. Добавьте следующие `#include` директивы в начало файла:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Этот код подключает заголовочные файлы библиотек, добавленных ранее, а также файл заголовка конфигурации. Эти заголовочные файлы нужны, чтобы указать PlatformIO включить код библиотек. Если не подключить их явно, часть кода не будет скомпилирована, и компилятор выдаст ошибки.

1. Добавьте следующий код перед `setup` функцией:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    Этот код выполняется в цикле, пока устройство не подключится к WiFi, и пытается установить соединение, используя SSID и пароль из файла заголовка конфигурации.

1. Добавьте вызов этой функции в конец `setup` функции, после настройки выводов.

    ```cpp
    connectWiFi();
    ```

1. Загрузите этот код на устройство, чтобы проверить, работает ли подключение к WiFi. Результат должен отображаться в мониторе последовательного порта.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Подключение к MQTT

После подключения Wio Terminal к WiFi можно подключиться к брокеру MQTT.

### Задание — подключиться к MQTT

Подключитесь к брокеру MQTT.

1. Добавьте следующий код в конец `config.h` файла, чтобы задать параметры подключения к брокеру MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Замените `<ID>` на уникальный идентификатор, который будет использоваться в качестве имени клиента этого устройства, а затем — в названиях тем, на которые устройство публикует сообщения и подписывается. Брокер *test.mosquitto.org* является общедоступным и используется многими людьми, в том числе другими учащимися, выполняющими это задание. Уникальные имена клиента MQTT и тем гарантируют, что ваш код не будет конфликтовать с чужим. Этот идентификатор также понадобится при создании кода сервера позже в этом задании.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Откройте файл `main.cpp` и добавьте следующий код после `connectWiFi` функции и перед `setup` функцией:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Этот код создаёт WiFi-клиент с помощью библиотек WiFi для Wio Terminal и использует его для создания MQTT-клиента.

1. Добавьте следующий код ниже:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    Эта функция проверяет подключение к брокеру MQTT и восстанавливает его, если соединение отсутствует. Пока подключения нет, она выполняется в цикле и пытается подключиться, используя уникальное имя клиента, заданное в файле заголовка конфигурации.

    If the connection fails, it retries after 5 seconds.

1. Добавьте следующий код после `reconnectMQTTClient` функции:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Этот код задаёт для клиента брокер MQTT и функцию обратного вызова, которая срабатывает при получении сообщения. Затем он пытается подключиться к брокеру.

1. Вызовите `createMQTTClient` функцию в `setup` функции после подключения к WiFi.

1. Замените всю `loop` функцию следующим кодом:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Сначала этот код повторно подключается к брокеру MQTT. Такие подключения могут легко прерываться, поэтому стоит регулярно проверять соединение и при необходимости подключаться заново. Затем вызывается `loop` метод MQTT-клиента для обработки сообщений, поступающих в подписанную тему. Это приложение работает в одном потоке, поэтому сообщения нельзя получать в фоновом потоке. Следовательно, основному потоку нужно выделять время на обработку сообщений, ожидающих в сетевом соединении.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Загрузите код на Wio Terminal и откройте монитор последовательного порта, чтобы увидеть, как устройство подключается к WiFi и MQTT.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 Этот код можно найти в папке [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Вы успешно подключили устройство к брокеру MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->