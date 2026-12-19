# இணையம் வழியாக உங்கள் இரவுவிளக்கைக் கட்டுப்படுத்துங்கள் - Wio Terminal

இந்தப் பாடத்தின் இந்தப் பகுதியில், MQTT தரகரிடமிருந்து உங்கள் Wio Terminal-க்கு அனுப்பப்படும் கட்டளைகளுக்கு நீங்கள் சந்தா சேர்வீர்கள்.

## கட்டளைகளுக்கு சந்தா சேர்தல்

அடுத்ததாக, MQTT தரகரிடமிருந்து அனுப்பப்படும் கட்டளைகளுக்கு சந்தா சேர்ந்து, அவற்றுக்கு பதிலளிக்க வேண்டும்.

### பணி

கட்டளைகளுக்கு சந்தா சேருங்கள்.

1. VS Code-இல் nightlight திட்டத்தைத் திறக்கவும்.

1. பின்வரும் குறியீட்டை `config.h` கோப்பின் இறுதியில் சேர்த்து, கட்டளைகளுக்கான தலைப்பின் பெயரை வரையறுக்கவும்:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    இது `SERVER_COMMAND_TOPIC` என்பது, LED கட்டளைகளைப் பெற சாதனம் சந்தா சேரும் தலைப்பாகும்.

1. பின்வரும் வரியை `reconnectMQTTClient` செயல்பாட்டின் முடிவில் சேர்த்து, MQTT கிளையன்ட் மீண்டும் இணைக்கப்படும்போது கட்டளைத் தலைப்புக்கு சந்தா சேர்க்கவும்:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. பின்வரும் குறியீட்டை `reconnectMQTTClient` செயல்பாட்டுக்குக் கீழே சேர்க்கவும்.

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

    சேவையகத்திலிருந்து ஒரு செய்தியைப் பெறும்போது MQTT கிளையன்ட் அழைக்கும் callback ஆக இந்தச் செயல்பாடு இருக்கும்.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. பின்வரும் குறியீட்டை `createMQTTClient` செயல்பாட்டில் சேர்க்கவும்:

    ```cpp
    client.setCallback(clientCallback);
    ```

    இந்தக் குறியீடு `clientCallback` என்பதை, MQTT தரகரிடமிருந்து செய்தி வரும்போது அழைக்கப்பட வேண்டிய callback செயல்பாடாக அமைக்கிறது.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. குறியீட்டை உங்கள் Wio Terminal-க்கு பதிவேற்றி, MQTT தரகருக்கு அனுப்பப்படும் ஒளி அளவுகளைக் காண Serial Monitor-ஐப் பயன்படுத்தவும்.

1. உங்கள் இயற்பியல் அல்லது மெய்நிகர் சாதனம் கண்டறியும் ஒளி அளவுகளை மாற்றவும். முனையத்தில் செய்திகள் பெறப்படுவதையும் கட்டளைகள் அனுப்பப்படுவதையும் காண்பீர்கள். ஒளி அளவைப் பொறுத்து LED இயக்கப்படுவதையும் அணைக்கப்படுவதையும் காண்பீர்கள்.

> இந்தக் குறியீட்டை நீங்கள் காணலாம் [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) கோப்புறையில்.

😀 MQTT தரகரிடமிருந்து வரும் கட்டளைகளுக்கு பதிலளிக்கும் வகையில் உங்கள் சாதனத்திற்கான குறியீட்டை வெற்றிகரமாக எழுதிவிட்டீர்கள்.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->