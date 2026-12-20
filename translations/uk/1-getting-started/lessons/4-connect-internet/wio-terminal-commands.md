# Керуйте нічником через Інтернет — Wio Terminal

У цій частині уроку ви підпишетеся на команди, які надсилає брокер MQTT на ваш Wio Terminal.

## Підпишіться на команди

Наступний крок — підписатися на команди, які надсилає брокер MQTT, і реагувати на них.

### Завдання

Підпишіться на команди.

1. Відкрийте проєкт нічника у VS Code.

1. Додайте наведений нижче код у кінець файлу `config.h` щоб визначити назву теми для команд:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Змінна `SERVER_COMMAND_TOPIC` — це тема, на яку пристрій підпишеться, щоб отримувати команди для світлодіода.

1. Додайте такий рядок у кінець функції `reconnectMQTTClient` щоб підписатися на тему команд після повторного підключення клієнта MQTT:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Додайте наведений нижче код після функції `reconnectMQTTClient` .

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    Ця функція буде зворотним викликом, який клієнт MQTT викликатиме, коли отримуватиме повідомлення від сервера.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Додайте наведений нижче код у функцію `createMQTTClient` :

    ```cpp
    client.setCallback(clientCallback);
    ```

    Цей код задає `clientCallback` як зворотний виклик, який викликається під час отримання повідомлення від брокера MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Завантажте код на Wio Terminal і скористайтеся Монітором послідовного порту, щоб побачити рівні освітленості, які надсилаються брокеру MQTT.

1. Змініть рівень освітленості, який визначає ваш фізичний або віртуальний пристрій. У терміналі ви побачите отримані повідомлення та надіслані команди. Також ви побачите, як світлодіод вмикається та вимикається залежно від рівня освітленості.

> 💁 Цей код можна знайти в папці [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) .

😀 Ви успішно запрограмували пристрій реагувати на команди брокера MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->