# Контролишите ноћно светло преко интернета - Wio Terminal

У овом делу лекције претплатићете се на команде које се шаљу са MQTT брокера на ваш Wio Terminal.

## Претплата на команде

Следећи корак је да се претплатите на команде које се шаљу са MQTT брокера и реагујете на њих.

### Задатак

Претплатите се на команде.

1. Отворите пројекат ноћног светла у VS Code-у.

1. Додајте следећи код на крај `config.h` датотеке да бисте дефинисали назив теме за команде:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    је `SERVER_COMMAND_TOPIC` тема на коју ће се уређај претплатити да би примао команде за LED.

1. Додајте следећи ред на крај `reconnectMQTTClient` функције да бисте се претплатили на тему команди када се MQTT клијент поново повеже:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Додајте следећи код испод `reconnectMQTTClient` функције.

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

    Ова функција ће бити повратни позив који ће MQTT клијент позвати када прими поруку са сервера.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Додајте следећи код у `createMQTTClient` функцију:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Овај код поставља `clientCallback` као повратни позив који се позива када се прими порука са MQTT брокера.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Отпремите код на свој Wio Terminal и користите Serial Monitor да бисте видели нивое осветљености који се шаљу MQTT брокеру.

1. Подесите нивое осветљености које детектује ваш физички или виртуелни уређај. Видећете поруке које се примају и команде које се шаљу у терминалу. Такође ћете видети како се LED укључује и искључује у зависности од нивоа осветљености.

> 💁 Овај код можете пронаћи у фасцикли [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) .

😀 Успешно сте програмирали уређај да реагује на команде са MQTT брокера.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->