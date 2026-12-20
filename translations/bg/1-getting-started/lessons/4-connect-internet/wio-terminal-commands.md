# Управлявайте нощната си лампа през интернет – Wio Terminal

В тази част от урока ще се абонирате за команди, изпращани от MQTT брокер към вашия Wio Terminal.

## Абониране за команди

Следващата стъпка е да се абонирате за командите, изпращани от MQTT брокера, и да им отговаряте.

### Задача

Абонирайте се за командите.

1. Отворете проекта за нощната лампа във VS Code.

1. Добавете следния код в края на `config.h` файла, за да дефинирате името на темата за командите:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Променливата `SERVER_COMMAND_TOPIC` е темата, към която устройството ще се абонира, за да получава команди за LED-а.

1. Добавете следния ред в края на `reconnectMQTTClient` функцията, за да се абонирате за темата с командите, когато MQTT клиентът се свърже отново:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Добавете следния код под `reconnectMQTTClient` функцията.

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

    Тази функция ще бъде обратното извикване, което MQTT клиентът ще извика, когато получи съобщение от сървъра.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Добавете следния код във `createMQTTClient` функцията:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Този код задава `clientCallback` като обратното извикване, което да се изпълнява при получаване на съобщение от MQTT брокера.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Качете кода на Wio Terminal и използвайте серийния монитор, за да видите нивата на осветеност, които се изпращат към MQTT брокера.

1. Променяйте нивата на осветеност, засичани от физическото или виртуалното ви устройство. Ще виждате в терминала получаваните съобщения и изпращаните команди. Ще виждате и как LED индикаторът се включва и изключва в зависимост от нивото на осветеност.

> 💁 Можете да намерите този код в [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) (папка).

😀 Успешно програмирахте устройството си да отговаря на команди от MQTT брокер.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->