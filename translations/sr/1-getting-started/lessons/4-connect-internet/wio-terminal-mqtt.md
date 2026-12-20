# Управљајте ноћним светлом путем интернета — Wio Terminal

IoT уређај треба програмирати тако да комуницира са *test.mosquitto.org* користећи MQTT за слање телеметријских вредности са очитавањем светлосног сензора и примање команди за управљање LED диодом.

У овом делу лекције повезаћете свој Wio Terminal са MQTT брокером.

## Инсталирајте Arduino библиотеке за WiFi и MQTT

Да бисте комуницирали са MQTT брокером, потребно је да инсталирате Arduino библиотеке за коришћење WiFi чипа у уређају Wio Terminal и комуникацију путем MQTT-а. Приликом развоја за Arduino уређаје можете да користите велики број библиотека које садрже отворени код и пружају широк спектар могућности. Seeed објављује библиотеке за Wio Terminal које омогућавају комуникацију путем WiFi-ја. Други програмери су објавили библиотеке за комуникацију са MQTT брокерима, које ћете користити са својим уређајем.

Ове библиотеке су обезбеђене као изворни код који може аутоматски да се увезе у PlatformIO и компајлира за ваш уређај. На тај начин Arduino библиотеке раде на сваком уређају који подржава Arduino оквир, под условом да уређај има потребан специфичан хардвер. Неке библиотеке, као што су Seeed WiFi библиотеке, намењене су одређеном хардверу.

Библиотеке могу да се инсталирају глобално и компајлирају по потреби или да се инсталирају у оквиру одређеног пројекта. За овај задатак, библиотеке ће бити инсталиране у пројекат.

✅ Више о управљању библиотекама и проналажењу и инсталирању библиотека можете да сазнате у [документацији за библиотеке у PlatformIO-у](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Задатак — инсталирајте Arduino библиотеке за WiFi и MQTT

Инсталирајте Arduino библиотеке.

1. Отворите пројекат ноћног светла у VS Code-у.

1. Додајте следеће на крај датотеке `platformio.ini` датотека:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Ово увози Seeed WiFi библиотеке. Синтакса `@ <number>` односи се на одређени број верзије библиотеке.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Додајте следеће у `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Ово увози [PubSubClient](https://github.com/knolleary/pubsubclient), Arduino MQTT клијент

## Повежите се на WiFi

Сада можете да повежете Wio Terminal на WiFi.

### Задатак — повежите се на WiFi

Повежите Wio Terminal на WiFi.

1. Направите нову датотеку у фасцикли `src` под називом `config.h`. То можете да урадите тако што ћете изабрати фасциклу `src` или датотеку `main.cpp` унутар ње, па изабрати дугме **Нова датотека** у истраживачу. Ово дугме се приказује само када је курсор изнад истраживача.

    ![Дугме за нову датотеку](../../../../../translated_images/sr/vscode-new-file-button.182702340fe6723c.webp)

1. Додајте следећи код у ову датотеку да бисте дефинисали константе за WiFi акредитиве:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Замените `<SSID>` SSID-ом своје WiFi мреже. Замените `<PASSWORD>` лозинком за своју WiFi мрежу.

1. Отворите датотеку `main.cpp` датотеку

1. Додајте следеће `#include` директиве на врх датотеке:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Овим се укључују заглавља библиотека које сте раније додали, као и датотека заглавља са конфигурацијом. Ова заглавља су потребна да би PlatformIO укључио код из библиотека. Ако их изричито не укључите, део кода неће бити компајлиран и појавиће се грешке компајлера.

1. Додајте следећи код изнад функције `setup` функција:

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

    Овај код се понавља док уређај није повезан на WiFi и покушава да успостави везу користећи SSID и лозинку из датотеке заглавља са конфигурацијом.

1. Позовите ову функцију при дну функције `setup` након конфигурисања пинова.

    ```cpp
    connectWiFi();
    ```

1. Отпремите овај код на уређај да бисте проверили да ли WiFi веза ради. Ово би требало да видите у серијском монитору.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Повежите се на MQTT

Када се Wio Terminal повеже на WiFi, може да се повеже са MQTT брокером.

### Задатак — повежите се на MQTT

Повежите се са MQTT брокером.

1. Додајте следећи код на крај датотеке `config.h` да бисте дефинисали податке за повезивање са MQTT брокером:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Замените `<ID>` јединственим ID-ом који ће служити као име клијента овог уређаја, а касније и за теме које уређај објављује и на које се претплаћује. Брокер *test.mosquitto.org* је јавни и користе га многи људи, укључујући и друге ученике који раде на овом задатку. Јединствено име MQTT клијента и називи тема спречавају сукобе са кодом других корисника. Овај ID ће вам бити потребан и приликом израде кода сервера касније у овом задатку.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Отворите датотеку `main.cpp` и додајте следећи код испод функције `connectWiFi` и изнад функције `setup` :

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Овај код креира WiFi клијента помоћу WiFi библиотека за Wio Terminal и користи га за креирање MQTT клијента.

1. Испод овог кода додајте следеће:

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

    Ова функција проверава везу са MQTT брокером и поново се повезује ако веза није успостављена. Непрекидно се понавља док веза није успостављена и покушава да се повеже користећи јединствено име клијента дефинисано у датотеци заглавља са конфигурацијом.

    If the connection fails, it retries after 5 seconds.

1. Додајте следећи код испод функције `reconnectMQTTClient` :

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Овај код подешава MQTT брокер за клијента и поставља функцију повратног позива која се позива када се прими порука. Затим покушава да се повеже са брокером.

1. Позовите функцију `createMQTTClient` у функцији `setup` након повезивања на WiFi.

1. Замените целу функцију `loop` следећим кодом:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Овај код најпре поново успоставља везу са MQTT брокером. Ове везе се лако прекидају, па је добро редовно проверавати везу и поново је успоставити ако је потребно. Затим позива `loop` методу MQTT клијента да обради све поруке које стижу на тему на коју је клијент претплаћен. Ова апликација има једну нит, па поруке не могу да се примају у позадинској нити. Зато је потребно одвојити време у главној нити за обраду порука које чекају на мрежној вези.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Отпремите код на Wio Terminal и помоћу серијског монитора проверите како се уређај повезује на WiFi и MQTT.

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

> 💁 Овај код можете да пронађете у фасцикли [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Успешно сте повезали уређај са MQTT брокером.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->