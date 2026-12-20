# Управление ночником через Интернет — Wio Terminal

В этой части урока вы отправите данные телеметрии об уровне освещённости с Wio Terminal на брокер MQTT.

## Установка библиотек JSON для Arduino

Популярный способ отправлять сообщения через MQTT — использовать JSON. Для Arduino есть библиотека JSON, которая упрощает чтение и запись документов JSON.

### Задание

Установите библиотеку Arduino JSON.

1. Откройте проект ночника в VS Code.

1. Добавьте следующую строку в `lib_deps` список в `platformio.ini` файле:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Это подключает [ArduinoJson](https://arduinojson.org), библиотеку JSON для Arduino.

## Публикация данных телеметрии

Следующий шаг — создать документ JSON с данными телеметрии и отправить его брокеру MQTT.

### Задание — публикация данных телеметрии

Опубликуйте данные телеметрии на брокере MQTT.

1. Добавьте следующий код в конец `config.h` файла, чтобы задать имя темы телеметрии для брокера MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Переменная `CLIENT_TELEMETRY_TOPIC` — это тема, в которую устройство будет публиковать данные об уровне освещённости.

1. Откройте `main.cpp` файл

1. Добавьте следующую `#include` директиву в начало файла:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Добавьте следующий код внутрь `loop` функции, непосредственно перед `delay`:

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

    Этот код считывает уровень освещённости и с помощью ArduinoJson создаёт документ JSON, содержащий это значение. Затем документ сериализуется в строку и публикуется в теме MQTT для телеметрии с помощью MQTT-клиента.

1. Загрузите код на Wio Terminal и используйте монитор последовательного порта, чтобы увидеть, как данные об уровне освещённости отправляются брокеру MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Этот код можно найти в [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) папке.

😀 Вы успешно отправили данные телеметрии со своего устройства.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->