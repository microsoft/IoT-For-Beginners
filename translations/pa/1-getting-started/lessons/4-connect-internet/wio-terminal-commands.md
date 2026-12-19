# ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਆਪਣੀ ਨਾਈਟਲਾਈਟ ਨੂੰ ਕੰਟਰੋਲ ਕਰੋ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ MQTT ਬ੍ਰੋਕਰ ਤੋਂ ਆਪਣੇ Wio Terminal ਨੂੰ ਭੇਜੀਆਂ ਕਮਾਂਡਾਂ ਦੀ ਗਾਹਕੀ ਲਵੋਗੇ।

## ਕਮਾਂਡਾਂ ਦੀ ਗਾਹਕੀ ਲਵੋ

ਅਗਲਾ ਕਦਮ MQTT ਬ੍ਰੋਕਰ ਤੋਂ ਭੇਜੀਆਂ ਕਮਾਂਡਾਂ ਦੀ ਗਾਹਕੀ ਲੈਣਾ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ਜਵਾਬ ਦੇਣਾ ਹੈ।

### ਕੰਮ

ਕਮਾਂਡਾਂ ਦੀ ਗਾਹਕੀ ਲਵੋ।

1. VS Code ਵਿੱਚ ਨਾਈਟਲਾਈਟ ਪ੍ਰੋਜੈਕਟ ਖੋਲ੍ਹੋ।

1. ਕਮਾਂਡਾਂ ਲਈ ਵਿਸ਼ਾ ਨਾਮ ਪਰਿਭਾਸ਼ਿਤ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `config.h` ਫ਼ਾਈਲ ਦੇ ਅੰਤ ਵਿੱਚ ਜੋੜੋ:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    ਇਹ `SERVER_COMMAND_TOPIC` ਉਹ ਵਿਸ਼ਾ ਹੈ ਜਿਸ ਦੀ ਡਿਵਾਈਸ LED ਕਮਾਂਡਾਂ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਗਾਹਕੀ ਲਵੇਗੀ।

1. MQTT ਕਲਾਇੰਟ ਦੇ ਮੁੜ ਜੁੜਨ 'ਤੇ ਕਮਾਂਡ ਵਿਸ਼ੇ ਦੀ ਗਾਹਕੀ ਲੈਣ ਲਈ, ਹੇਠਲੀ ਲਾਈਨ `reconnectMQTTClient` ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ ਵਿੱਚ ਜੋੜੋ:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `reconnectMQTTClient` ਫੰਕਸ਼ਨ ਦੇ ਹੇਠਾਂ ਜੋੜੋ।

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

    ਇਹ ਫੰਕਸ਼ਨ ਉਹ ਕਾਲਬੈਕ ਹੋਵੇਗਾ ਜਿਸ ਨੂੰ ਸਰਵਰ ਤੋਂ ਸੁਨੇਹਾ ਪ੍ਰਾਪਤ ਹੋਣ 'ਤੇ MQTT ਕਲਾਇੰਟ ਕਾਲ ਕਰੇਗਾ।

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `createMQTTClient` ਫੰਕਸ਼ਨ ਵਿੱਚ ਜੋੜੋ:

    ```cpp
    client.setCallback(clientCallback);
    ```

    ਇਹ ਕੋਡ `clientCallback` ਨੂੰ MQTT ਬ੍ਰੋਕਰ ਤੋਂ ਸੁਨੇਹਾ ਪ੍ਰਾਪਤ ਹੋਣ 'ਤੇ ਕਾਲ ਕੀਤੇ ਜਾਣ ਵਾਲੇ ਕਾਲਬੈਕ ਵਜੋਂ ਸੈੱਟ ਕਰਦਾ ਹੈ।

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. ਕੋਡ ਆਪਣੇ Wio Terminal 'ਤੇ ਅੱਪਲੋਡ ਕਰੋ, ਅਤੇ MQTT ਬ੍ਰੋਕਰ ਨੂੰ ਭੇਜੇ ਜਾ ਰਹੇ ਰੌਸ਼ਨੀ ਦੇ ਪੱਧਰ ਦੇਖਣ ਲਈ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਵਰਤੋ।

1. ਆਪਣੀ ਭੌਤਿਕ ਜਾਂ ਵਰਚੁਅਲ ਡਿਵਾਈਸ ਵੱਲੋਂ ਪਛਾਣੇ ਗਏ ਰੌਸ਼ਨੀ ਦੇ ਪੱਧਰ ਬਦਲੋ। ਤੁਸੀਂ ਟਰਮੀਨਲ ਵਿੱਚ ਸੁਨੇਹੇ ਪ੍ਰਾਪਤ ਹੁੰਦੇ ਅਤੇ ਕਮਾਂਡਾਂ ਭੇਜੀਆਂ ਜਾਂਦੀਆਂ ਦੇਖੋਗੇ। ਰੌਸ਼ਨੀ ਦੇ ਪੱਧਰ ਦੇ ਆਧਾਰ 'ਤੇ LED ਚਾਲੂ ਅਤੇ ਬੰਦ ਹੁੰਦੀ ਵੀ ਦਿਖਾਈ ਦੇਵੇਗੀ।

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਸੀਂ ਆਪਣੇ ਡਿਵਾਈਸ ਨੂੰ MQTT ਬ੍ਰੋਕਰ ਦੀਆਂ ਕਮਾਂਡਾਂ ਦਾ ਜਵਾਬ ਦੇਣ ਲਈ ਸਫਲਤਾਪੂਰਵਕ ਕੋਡ ਕਰ ਲਿਆ ਹੈ।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->