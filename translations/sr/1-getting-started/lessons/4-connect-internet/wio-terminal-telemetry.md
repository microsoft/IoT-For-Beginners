# Контролишите ноћно светло преко интернета — Wio Terminal

У овом делу лекције слаћете телеметрију са нивоима осветљености са свог Wio Terminal-а MQTT брокеру.

## Инсталирање Arduino библиотека за JSON

Популаран начин слања порука преко MQTT-а је коришћење JSON-а. Постоји Arduino библиотека за JSON која олакшава читање и писање JSON докумената.

### Задатак

Инсталирајте Arduino библиотеку за JSON.

1. Отворите пројекат за ноћно светло у VS Code-у.

1. Додајте следећи ред у `lib_deps` листу у `platformio.ini` датотеци:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Ово увози [ArduinoJson](https://arduinojson.org), Arduino библиотеку за JSON.

## Објављивање телеметрије

Следећи корак је да направите JSON документ са телеметријом и пошаљете га MQTT брокеру.

### Задатак — објавите телеметрију

Објавите телеметрију MQTT брокеру.

1. Додајте следећи код на крај `config.h` датотеке да бисте дефинисали назив теме телеметрије за MQTT брокер:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Тема `CLIENT_TELEMETRY_TOPIC` је тема на коју ће уређај објављивати нивое осветљености.

1. Отворите `main.cpp` датотеку

1. Додајте следећу `#include` директиву на почетак датотеке:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Додајте следећи код унутар функције `loop` , непосредно пре `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    Овај код очитава ниво осветљености и помоћу библиотеке ArduinoJson прави JSON документ који садржи ту вредност. Затим се документ серијализује у стринг и MQTT клијент га објављује на теми за телеметрију.

1. Отпремите код на Wio Terminal и помоћу серијског монитора погледајте нивое осветљености који се шаљу MQTT брокеру.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Овај код можете пронаћи у фасцикли [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Успешно сте послали телеметрију са свог уређаја.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->