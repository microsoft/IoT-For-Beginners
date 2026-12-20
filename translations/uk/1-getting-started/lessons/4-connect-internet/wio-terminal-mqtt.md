# Керуйте нічником через Інтернет — Wio Terminal

Пристрій Інтернету речей потрібно запрограмувати для обміну даними з *test.mosquitto.org* за допомогою MQTT: надсилати телеметрію зі значенням показника датчика освітленості та отримувати команди для керування світлодіодом.

У цій частині уроку ви під’єднаєте Wio Terminal до брокера MQTT.

## Установіть бібліотеки Arduino для Wi-Fi та MQTT

Щоб обмінюватися даними з брокером MQTT, потрібно встановити бібліотеки Arduino для роботи з Wi-Fi-чипом Wio Terminal і протоколом MQTT. Під час розробки для пристроїв Arduino можна використовувати широкий спектр бібліотек із відкритим кодом, що реалізують безліч можливостей. Seeed публікує бібліотеки для Wio Terminal, які дають змогу обмінюватися даними через Wi-Fi. Інші розробники опублікували бібліотеки для роботи з брокерами MQTT; їх ви й використовуватимете на своєму пристрої.

Ці бібліотеки надаються у вигляді вихідного коду, який можна автоматично імпортувати в PlatformIO та скомпілювати для пристрою. Завдяки цьому бібліотеки Arduino працюватимуть на будь-якому пристрої, що підтримує платформу Arduino, за умови наявності потрібного для бібліотеки обладнання. Деякі бібліотеки, наприклад бібліотеки Seeed для Wi-Fi, призначені лише для певного обладнання.

Бібліотеки можна встановити глобально й компілювати за потреби або встановити для окремого проєкту. У цьому завданні бібліотеки буде встановлено для проєкту.

✅ Докладніше про керування бібліотеками, а також про пошук і встановлення бібліотек читайте в [документації з бібліотек PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Завдання — установіть бібліотеки Arduino для Wi-Fi та MQTT

Установіть бібліотеки Arduino.

1. Відкрийте проєкт нічника у VS Code.

1. Додайте наведений нижче код у кінець `platformio.ini` файлу:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Цей код імпортує бібліотеки Seeed для Wi-Fi. Синтаксис `@ <number>` вказує на конкретний номер версії бібліотеки.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Додайте наведене нижче до `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Цей код імпортує [PubSubClient](https://github.com/knolleary/pubsubclient), клієнт MQTT для Arduino

## Під’єднайтеся до Wi-Fi

Тепер Wio Terminal можна під’єднати до Wi-Fi.

### Завдання — під’єднайтеся до Wi-Fi

Під’єднайте Wio Terminal до Wi-Fi.

1. Створіть новий файл у `src` папці з назвою `config.h`. Це можна зробити, вибравши `src` папку або `main.cpp` файл у ній, а потім натиснувши кнопку **Новий файл** в провіднику. Ця кнопка з’являється, лише коли курсор наведено на провідник.

    ![Кнопка створення нового файлу](../../../../../translated_images/uk/vscode-new-file-button.182702340fe6723c.webp)

1. Додайте в цей файл наведений нижче код, щоб визначити константи для облікових даних Wi-Fi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Замініть `<SSID>` на SSID вашої мережі Wi-Fi. Замініть `<PASSWORD>` на пароль від вашої мережі Wi-Fi.

1. Відкрийте `main.cpp` файл

1. Додайте наведені нижче `#include` директиви на початку файлу:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Цей код підключає заголовкові файли бібліотек, доданих раніше, а також файл заголовка конфігурації. Ці заголовкові файли потрібні, щоб повідомити PlatformIO про необхідність додати код із бібліотек. Якщо явно не підключити ці заголовкові файли, частина коду не скомпілюється, і виникнуть помилки компілятора.

1. Додайте наведений нижче код перед `setup` функцією:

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

    Цей код виконує цикл, доки пристрій не під’єднається до Wi-Fi, і намагається встановити з’єднання, використовуючи SSID і пароль із файлу заголовка конфігурації.

1. Додайте виклик цієї функції в кінець `setup` функції, після налаштування контактів.

    ```cpp
    connectWiFi();
    ```

1. Завантажте цей код на пристрій, щоб перевірити роботу підключення до Wi-Fi. Ви маєте побачити це у моніторі послідовного порту.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Під’єднайтеся до MQTT

Після підключення Wio Terminal до Wi-Fi його можна під’єднати до брокера MQTT.

### Завдання — під’єднайтеся до MQTT

Під’єднайтеся до брокера MQTT.

1. Додайте наведений нижче код у кінець `config.h` файлу, щоб визначити параметри підключення до брокера MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Замініть `<ID>` на унікальний ідентифікатор, який використовуватиметься як ім’я цього клієнта пристрою, а згодом — для тем, у яких пристрій публікуватиме повідомлення та на які підписуватиметься. Значення *test.mosquitto.org* брокера є загальнодоступним і ним користуються багато людей, зокрема інші учні, які виконують це завдання. Унікальні імена клієнта MQTT і тем гарантують, що ваш код не конфліктуватиме з чужим. Цей ідентифікатор також знадобиться під час створення коду сервера пізніше в цьому завданні.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Відкрийте `main.cpp` файл і додайте наведений нижче код після `connectWiFi` функції та перед `setup` функцією:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Цей код створює клієнт Wi-Fi за допомогою бібліотек Wi-Fi для Wio Terminal і використовує його для створення клієнта MQTT.

1. Нижче цього коду додайте наведене нижче:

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

    Ця функція перевіряє з’єднання з брокером MQTT і повторно підключається, якщо з’єднання відсутнє. Вона безперервно виконує цикл, доки пристрій не під’єднано, і намагається підключитися, використовуючи унікальне ім’я клієнта, визначене у файлі заголовка конфігурації.

    If the connection fails, it retries after 5 seconds.

1. Додайте наведений нижче код після `reconnectMQTTClient` функції:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Цей код задає брокера MQTT для клієнта, а також налаштовує функцію зворотного виклику, яка спрацьовує під час отримання повідомлення. Потім він намагається під’єднатися до брокера.

1. Викличте `createMQTTClient` функцію у `setup` функції після підключення до Wi-Fi.

1. Замініть усю `loop` функцію наведеним нижче кодом:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Спочатку цей код повторно під’єднується до брокера MQTT. З’єднання можуть легко обриватися, тому варто регулярно перевіряти їх і за потреби під’єднуватися знову. Потім код викликає `loop` метод клієнта MQTT для обробки повідомлень, що надходять у підписану тему. Цей застосунок однопотоковий, тож повідомлення не можуть надходити у фоновому потоці. Тому в основному потоці потрібно виділяти час на обробку повідомлень, що очікують у мережевому з’єднанні.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Завантажте код на Wio Terminal і скористайтеся монітором послідовного порту, щоб побачити, як пристрій під’єднується до Wi-Fi та MQTT.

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

> 💁 Цей код можна знайти в папці [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) папці.

😀 Ви успішно під’єднали пристрій до брокера MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->