# ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ನಿಮ್ಮ ರಾತ್ರಿ ದೀಪವನ್ನು ನಿಯಂತ್ರಿಸಿ - Wio Terminal

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, MQTT ಬ್ರೋಕರ್‌ನಿಂದ ನಿಮ್ಮ Wio Terminal‌ಗೆ ಕಳುಹಿಸಲಾದ ಆಜ್ಞೆಗಳಿಗೆ ನೀವು ಚಂದಾದಾರರಾಗುತ್ತೀರಿ.

## ಆಜ್ಞೆಗಳಿಗೆ ಚಂದಾದಾರರಾಗಿ

ಮುಂದಿನ ಹಂತವೆಂದರೆ MQTT ಬ್ರೋಕರ್‌ನಿಂದ ಕಳುಹಿಸಲಾದ ಆಜ್ಞೆಗಳಿಗೆ ಚಂದಾದಾರರಾಗಿ, ಅವುಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುವುದು.

### ಕಾರ್ಯ

ಆಜ್ಞೆಗಳಿಗೆ ಚಂದಾದಾರರಾಗಿ.

1. VS Code ನಲ್ಲಿ nightlight ಪ್ರಾಜೆಕ್ಟ್ ತೆರೆಯಿರಿ.

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು `config.h` ಫೈಲ್‌ನ ಕೊನೆಯಲ್ಲಿ ಸೇರಿಸಿ, ಆಜ್ಞೆಗಳ ವಿಷಯದ ಹೆಸರನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಲು:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    ಈ `SERVER_COMMAND_TOPIC` ಸಾಧನವು LED ಆಜ್ಞೆಗಳನ್ನು ಸ್ವೀಕರಿಸಲು ಚಂದಾದಾರವಾಗುವ ವಿಷಯವಾಗಿದೆ.

1. ಕೆಳಗಿನ ಸಾಲನ್ನು `reconnectMQTTClient` ಫಂಕ್ಷನ್‌ನ ಕೊನೆಯಲ್ಲಿ ಸೇರಿಸಿ; MQTT ಕ್ಲೈಂಟ್ ಮರುಸಂಪರ್ಕಗೊಂಡಾಗ ಆಜ್ಞೆಯ ವಿಷಯಕ್ಕೆ ಚಂದಾದಾರವಾಗಲು:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು `reconnectMQTTClient` ಫಂಕ್ಷನ್‌ನ ಕೆಳಗೆ ಸೇರಿಸಿ.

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

    ಸರ್ವರ್‌ನಿಂದ ಸಂದೇಶವನ್ನು ಸ್ವೀಕರಿಸಿದಾಗ MQTT ಕ್ಲೈಂಟ್ ಕರೆಯುವ callback ಆಗಿ ಈ ಫಂಕ್ಷನ್ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು `createMQTTClient` ಫಂಕ್ಷನ್‌ಗೆ ಸೇರಿಸಿ:

    ```cpp
    client.setCallback(clientCallback);
    ```

    ಈ ಕೋಡ್ `clientCallback` ಅನ್ನು MQTT ಬ್ರೋಕರ್‌ನಿಂದ ಸಂದೇಶ ಬಂದಾಗ ಕರೆಯಬೇಕಾದ callback ಆಗಿ ಹೊಂದಿಸುತ್ತದೆ.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. ಕೋಡ್ ಅನ್ನು ನಿಮ್ಮ Wio Terminal‌ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಮತ್ತು MQTT ಬ್ರೋಕರ್‌ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತಿರುವ ಬೆಳಕಿನ ಮಟ್ಟಗಳನ್ನು ನೋಡಲು Serial Monitor ಬಳಸಿ.

1. ನಿಮ್ಮ ಭೌತಿಕ ಅಥವಾ ವರ್ಚುವಲ್ ಸಾಧನದಿಂದ ಪತ್ತೆಯಾಗುವ ಬೆಳಕಿನ ಮಟ್ಟಗಳನ್ನು ಹೊಂದಿಸಿ. ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ಸಂದೇಶಗಳು ಸ್ವೀಕರಿಸಲ್ಪಡುವುದನ್ನೂ ಆಜ್ಞೆಗಳು ಕಳುಹಿಸಲ್ಪಡುವುದನ್ನೂ ನೀವು ನೋಡುತ್ತೀರಿ. ಬೆಳಕಿನ ಮಟ್ಟವನ್ನು ಅವಲಂಬಿಸಿ LED ಆನ್ ಮತ್ತು ಆಫ್ ಆಗುವುದನ್ನೂ ನೋಡುತ್ತೀರಿ.

> 💁 ಈ ಕೋಡ್ ಅನ್ನು [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 MQTT ಬ್ರೋಕರ್‌ನಿಂದ ಬರುವ ಆಜ್ಞೆಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುವಂತೆ ನಿಮ್ಮ ಸಾಧನಕ್ಕೆ ಯಶಸ್ವಿಯಾಗಿ ಕೋಡ್ ಬರೆದಿದ್ದೀರಿ.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->