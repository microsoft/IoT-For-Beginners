# Керуйте нічником через Інтернет — Wio Terminal

У цій частині уроку ви надсилатимете телеметрію з рівнями освітленості з Wio Terminal до брокера MQTT.

## Установіть бібліотеки Arduino для JSON

Популярний спосіб надсилати повідомлення через MQTT — використовувати JSON. Для JSON є бібліотека Arduino, яка спрощує читання та запис документів JSON.

### Завдання

Установіть бібліотеку Arduino JSON.

1. Відкрийте проєкт нічника у VS Code.

1. Додайте наведений нижче рядок до списку `lib_deps` у файлі `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Цей рядок імпортує [ArduinoJson](https://arduinojson.org), бібліотеку Arduino для JSON.

## Публікація телеметрії

Наступний крок — створити документ JSON із телеметрією та надіслати його брокеру MQTT.

### Завдання — опублікувати телеметрію

Опублікуйте телеметрію в брокері MQTT.

1. Додайте наведений нижче код у кінець файлу `config.h` , щоб визначити назву теми телеметрії для брокера MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Це `CLIENT_TELEMETRY_TOPIC` — тема, у якій пристрій публікуватиме рівні освітленості.

1. Відкрийте файл `main.cpp` файл

1. Додайте наведену нижче `#include` директиву на початку файлу:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Додайте наведений нижче код у функцію `loop` , безпосередньо перед `delay`:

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

    Цей код зчитує рівень освітленості та створює документ JSON за допомогою ArduinoJson, що містить це значення. Потім документ серіалізується в рядок і публікується в темі телеметрії MQTT за допомогою клієнта MQTT.

1. Завантажте код на Wio Terminal і скористайтеся Serial Monitor, щоб побачити, як рівні освітленості надсилаються брокеру MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Цей код можна знайти в папці [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Ви успішно надіслали телеметрію зі свого пристрою.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->