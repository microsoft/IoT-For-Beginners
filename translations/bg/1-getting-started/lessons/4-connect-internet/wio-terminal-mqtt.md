# Управлявайте нощната си лампа през интернет – Wio Terminal

IoT устройството трябва да бъде програмирано да комуникира с *test.mosquitto.org* чрез MQTT, за да изпраща телеметрични стойности с показанията на светлинния сензор и да получава команди за управление на LED.

В тази част от урока ще свържете своя Wio Terminal към MQTT брокер.

## Инсталирайте библиотеките Arduino за WiFi и MQTT

За да комуникирате с MQTT брокера, трябва да инсталирате няколко библиотеки Arduino, които да използват WiFi чипа в Wio Terminal и да осигуряват комуникация чрез MQTT. При разработване за устройства Arduino можете да използвате множество библиотеки, съдържащи код с отворен код и реализиращи широк набор от възможности. Seeed публикува библиотеки за Wio Terminal, които му позволяват да комуникира през WiFi. Други разработчици са публикували библиотеки за комуникация с MQTT брокери и ще използвате тях с устройството си.

Тези библиотеки се предоставят като програмен код, който може автоматично да бъде импортиран в PlatformIO и компилиран за вашето устройство. Така библиотеките Arduino ще работят на всяко устройство, което поддържа рамката Arduino, при условие че разполага с хардуера, необходим на съответната библиотека. Някои библиотеки, като библиотеките Seeed WiFi, са предназначени за конкретен хардуер.

Библиотеките могат да бъдат инсталирани глобално и компилирани при нужда или инсталирани в конкретен проект. За тази задача библиотеките ще бъдат инсталирани в проекта.

✅ Можете да научите повече за управлението на библиотеки и за това как да ги намерите и инсталирате в [документацията за библиотеките на PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Задача – инсталиране на библиотеките Arduino за WiFi и MQTT

Инсталирайте библиотеките Arduino.

1. Отворете проекта nightlight във VS Code.

1. Добавете следното в края на `platformio.ini` файла:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Това импортира библиотеките Seeed WiFi. Синтаксисът `@ <number>` указва конкретен номер на версията на библиотеката.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Добавете следното към `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Това импортира [PubSubClient](https://github.com/knolleary/pubsubclient), MQTT клиент за Arduino

## Свързване към WiFi

Сега Wio Terminal може да бъде свързан към WiFi.

### Задача – свързване към WiFi

Свържете Wio Terminal към WiFi.

1. Създайте нов файл в папката `src` с име `config.h`. Можете да направите това, като изберете папката `src` или файла `main.cpp` в нея и изберете бутона **Нов файл** във файловия мениджър. Този бутон се появява само когато курсорът е върху файловия мениджър.

    ![Бутонът за създаване на нов файл](../../../../../translated_images/bg/vscode-new-file-button.182702340fe6723c.webp)

1. Добавете следния код в този файл, за да дефинирате константи за данните за достъп до WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Заменете `<SSID>` с SSID на вашата WiFi мрежа. Заменете `<PASSWORD>` с паролата за WiFi.

1. Отворете файла `main.cpp` файл

1. Добавете следните `#include` директиви в началото на файла:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Това включва заглавните файлове за библиотеките, които добавихте по-рано, както и заглавния файл с конфигурацията. Тези заглавни файлове са нужни, за да посочите на PlatformIO да включи кода от библиотеките. Ако не включите изрично тези заглавни файлове, част от кода няма да бъде компилирана и ще получите грешки при компилацията.

1. Добавете следния код над функцията `setup` :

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

    Този код се изпълнява в цикъл, докато устройството не се свърже към WiFi, и прави опити за свързване чрез SSID и паролата от заглавния файл с конфигурацията.

1. Добавете извикване на тази функция в края на функцията `setup` , след като пиновете са конфигурирани.

    ```cpp
    connectWiFi();
    ```

1. Качете този код на устройството си, за да проверите дали WiFi връзката работи. Трябва да видите следното в серийния монитор.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Свързване към MQTT

След като Wio Terminal се свърже към WiFi, може да се свърже към MQTT брокера.

### Задача – свързване към MQTT

Свържете се към MQTT брокера.

1. Добавете следния код в края на файла `config.h` , за да дефинирате данните за свързване към MQTT брокера:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Заменете `<ID>` с уникален ID, който ще се използва като име на клиента на това устройство, а по-късно и за темите, към които устройството публикува и от които получава съобщения. Брокерът *test.mosquitto.org* е публичен и се използва от много хора, включително и от други участници, които изпълняват тази задача. Уникалните имена на MQTT клиента и темите гарантират, че кодът ви няма да се сблъска с чужд код. Този ID ще ви е необходим и когато по-късно в задачата създавате кода на сървъра.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Отворете файла `main.cpp` и добавете следния код под функцията `connectWiFi` и над функцията `setup` :

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Този код създава WiFi клиент чрез библиотеките WiFi за Wio Terminal и го използва за създаване на MQTT клиент.

1. Под този код добавете следното:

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

    Тази функция проверява връзката към MQTT брокера и се свързва отново, ако връзката е прекъсната. Тя се изпълнява непрекъснато, докато няма връзка, и прави опити за свързване чрез уникалното име на клиента, дефинирано в заглавния файл с конфигурацията.

    If the connection fails, it retries after 5 seconds.

1. Добавете следния код под функцията `reconnectMQTTClient` :

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Този код задава MQTT брокера за клиента и настройва обратното извикване, което се изпълнява при получаване на съобщение. След това прави опит за свързване към брокера.

1. Извикайте функцията `createMQTTClient` във функцията `setup` след свързването към WiFi.

1. Заменете цялата функция `loop` със следното:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Този код започва със свързване към MQTT брокера. Тези връзки могат лесно да прекъснат, затова е добре редовно да ги проверявате и при нужда да се свързвате отново. След това извиква метода `loop` на MQTT клиента, за да обработи всички входящи съобщения по темата, към която е абониран. Това приложение е еднонишково, затова съобщенията не могат да се получават във фонов поток. Следователно трябва да се отделя време в основната нишка за обработване на съобщенията, които чакат във връзката с мрежата.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Качете кода на Wio Terminal и използвайте серийния монитор, за да видите как устройството се свързва към WiFi и MQTT.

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

> 💁 Можете да намерите този код в папката [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Успешно свързахте устройството си към MQTT брокер.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->