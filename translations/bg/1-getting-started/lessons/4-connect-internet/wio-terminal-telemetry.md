# Управлявайте нощната си лампа през интернет – Wio Terminal

В тази част от урока ще изпратите телеметрични данни за нивото на осветеност от вашия Wio Terminal към MQTT брокера.

## Инсталиране на JSON библиотеките за Arduino

Популярен начин за изпращане на съобщения чрез MQTT е използването на JSON. Има библиотека за Arduino за работа с JSON, която улеснява четенето и записването на JSON документи.

### Задача

Инсталирайте JSON библиотеката за Arduino.

1. Отворете проекта за нощната лампа във VS Code.

1. Добавете следното като допълнителен ред към `lib_deps` списъка във файла `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Това импортира [ArduinoJson](https://arduinojson.org), JSON библиотека за Arduino.

## Публикуване на телеметрични данни

Следващата стъпка е да създадете JSON документ с телеметрични данни и да го изпратите към MQTT брокера.

### Задача – публикуване на телеметрични данни

Публикувайте телеметрични данни към MQTT брокера.

1. Добавете следния код в края на файла `config.h` за да зададете името на темата за телеметричните данни в MQTT брокера:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    е `CLIENT_TELEMETRY_TOPIC` темата, към която устройството ще публикува нивата на осветеност.

1. Отворете файла `main.cpp` файл

1. Добавете следната `#include` директива в началото на файла:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Добавете следния код във функцията `loop` , точно преди `delay`:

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

    Този код отчита нивото на осветеност и създава с ArduinoJson JSON документ, съдържащ това ниво. След това документът се сериализира в низ и MQTT клиентът го публикува в MQTT темата за телеметрични данни.

1. Качете кода на вашия Wio Terminal и използвайте Serial Monitor, за да видите как нивата на осветеност се изпращат към MQTT брокера.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Можете да намерите този код в папката [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Успешно изпратихте телеметрични данни от устройството си.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->