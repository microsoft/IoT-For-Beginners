# Control your nightlight through the Internet - Wio Terminal

For dis part of di lesson, you go subscribe to commands wey dem send from an MQTT broker go your Wio Terminal.

## Subscribe to commands

Di next step na to subscribe to di commands wey di MQTT broker send, and respond to dem.

### Task

Subscribe to commands.

1. Open di nightlight project for VS Code.

1. Add dis code for di bottom of di `config.h` file to set di topic name for di commands:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Di `SERVER_COMMAND_TOPIC` na di topic wey di device go subscribe to make e receive LED commands.

1. Add dis line for di end of di `reconnectMQTTClient` function to subscribe to di command topic wen di MQTT client reconnect:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Add dis code under di `reconnectMQTTClient` function.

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

    Dis function go be di callback wey di MQTT client go call wen e receive message from di server.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Add dis code to di `createMQTTClient` function:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Dis code set di `clientCallback` as di callback wey dem go call wen message arrive from di MQTT broker.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Upload di code go your Wio Terminal, and use Serial Monitor to see di light levels wey dey sent go di MQTT broker.

1. Change di light levels wey your physical or virtual device detect. You go see messages dey come in and commands dey sent for di terminal. You go also see di LED dey turn on and off depending on di light level.

> 💁 You fit find dis code inside di [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) folder.

😀 You don successfully code your device to respond to commands from an MQTT broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->