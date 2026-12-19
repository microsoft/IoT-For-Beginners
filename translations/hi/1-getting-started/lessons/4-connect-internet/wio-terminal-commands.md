# इंटरनेट पर अपनी नाइटलाइट नियंत्रित करें - Wio Terminal

इस पाठ के इस भाग में, आप MQTT ब्रोकर से अपने Wio Terminal पर भेजे गए कमांड की सदस्यता लेंगे।

## कमांड की सदस्यता लें

अगला चरण MQTT ब्रोकर से भेजे गए कमांड की सदस्यता लेना और उनका जवाब देना है।

### कार्य

कमांड की सदस्यता लें।

1. VS Code में नाइटलाइट प्रोजेक्ट खोलें।

1. कमांड के लिए विषय का नाम निर्धारित करने हेतु निम्नलिखित कोड `config.h` फ़ाइल के अंत में जोड़ें:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    यह `SERVER_COMMAND_TOPIC` वह विषय है जिसकी डिवाइस LED कमांड प्राप्त करने के लिए सदस्यता लेगी।

1. कमांड विषय की सदस्यता लेने के लिए, MQTT क्लाइंट के फिर से कनेक्ट होने पर निम्नलिखित पंक्ति `reconnectMQTTClient` फ़ंक्शन के अंत में जोड़ें:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. निम्नलिखित कोड `reconnectMQTTClient` फ़ंक्शन के नीचे जोड़ें।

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

    यह फ़ंक्शन कॉलबैक होगा, जिसे सर्वर से संदेश मिलने पर MQTT क्लाइंट कॉल करेगा।

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. निम्नलिखित कोड `createMQTTClient` फ़ंक्शन में जोड़ें:

    ```cpp
    client.setCallback(clientCallback);
    ```

    यह कोड `clientCallback` को MQTT ब्रोकर से संदेश प्राप्त होने पर कॉल किए जाने वाले कॉलबैक के रूप में सेट करता है।

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. अपने Wio Terminal पर कोड अपलोड करें और MQTT ब्रोकर को भेजे जा रहे प्रकाश स्तर देखने के लिए Serial Monitor का उपयोग करें।

1. अपने भौतिक या वर्चुअल डिवाइस से पहचाने जाने वाले प्रकाश स्तरों को समायोजित करें। आपको टर्मिनल में संदेश प्राप्त होते और कमांड भेजे जाते दिखाई देंगे। प्रकाश स्तर के अनुसार LED चालू और बंद होते हुए भी दिखाई देगी।

> 💁 आपको यह कोड [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) फ़ोल्डर में मिल सकता है।

😀 आपने MQTT ब्रोकर के कमांड का जवाब देने के लिए अपने डिवाइस को सफलतापूर्वक प्रोग्राम किया है।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->