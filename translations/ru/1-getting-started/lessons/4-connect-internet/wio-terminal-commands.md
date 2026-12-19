# Управляйте ночником через Интернет — Wio Terminal

В этой части урока вы подпишетесь на команды, отправляемые MQTT-брокером на ваш Wio Terminal.

## Подписка на команды

Следующий шаг — подписаться на команды, отправляемые MQTT-брокером, и реагировать на них.

### Задание

Подпишитесь на команды.

1. Откройте проект ночника в VS Code.

1. Добавьте следующий код в конец файла `config.h` чтобы определить имя топика для команд:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Переменная `SERVER_COMMAND_TOPIC` — это топик, на который устройство подпишется, чтобы получать команды для светодиода.

1. Добавьте следующую строку в конец функции `reconnectMQTTClient` чтобы подписаться на топик команд при повторном подключении клиента MQTT:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Добавьте следующий код после функции `reconnectMQTTClient` .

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

    Эта функция будет функцией обратного вызова, которую клиент MQTT вызовет при получении сообщения от сервера.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Добавьте следующий код в функцию `createMQTTClient` :

    ```cpp
    client.setCallback(clientCallback);
    ```

    Этот код задаёт `clientCallback` в качестве функции обратного вызова, вызываемой при получении сообщения от MQTT-брокера.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Загрузите код на Wio Terminal и откройте Serial Monitor, чтобы увидеть, как данные об уровне освещённости отправляются MQTT-брокеру.

1. Измените уровни освещённости, обнаруживаемые физическим или виртуальным устройством. В терминале вы увидите получаемые сообщения и отправляемые команды. Также вы увидите, как светодиод включается и выключается в зависимости от уровня освещённости.

> 💁 Этот код можно найти в папке [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) .

😀 Вы успешно написали код, позволяющий устройству реагировать на команды MQTT-брокера.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->