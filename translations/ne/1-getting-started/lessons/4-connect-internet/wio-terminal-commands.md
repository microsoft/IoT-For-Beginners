# इन्टरनेटमार्फत आफ्नो नाइटलाइट नियन्त्रण गर्नुहोस् - Wio Terminal

यस पाठको यस भागमा, तपाईं MQTT ब्रोकरबाट आफ्नो Wio Terminal मा पठाइएका आदेशहरूको सदस्यता लिनुहुनेछ।

## आदेशहरूको सदस्यता लिनुहोस्

अर्को चरण MQTT ब्रोकरबाट पठाइएका आदेशहरूको सदस्यता लिने र तिनलाई प्रतिक्रिया दिने हो।

### कार्य

आदेशहरूको सदस्यता लिनुहोस्।

1. VS Code मा नाइटलाइट परियोजना खोल्नुहोस्।

1. निम्न कोडको अन्त्यमा थप्नुहोस् `config.h` आदेशहरूको विषय नाम परिभाषित गर्न फाइल:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    यो `SERVER_COMMAND_TOPIC` LED आदेशहरू प्राप्त गर्न उपकरणले सदस्यता लिने विषय हो।

1. निम्न पङ्क्ति अन्त्यमा थप्नुहोस् `reconnectMQTTClient` MQTT क्लाइन्ट पुनः जडान हुँदा आदेशको विषयको सदस्यता लिनका लागि प्रकार्य:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. निम्न कोड थप्नुहोस् `reconnectMQTTClient` प्रकार्यको तल।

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

    सर्भरबाट सन्देश प्राप्त हुँदा MQTT क्लाइन्टले बोलाउने कलब्याक यही प्रकार्य हुनेछ।

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. निम्न कोड थप्नुहोस् `createMQTTClient` प्रकार्यमा:

    ```cpp
    client.setCallback(clientCallback);
    ```

    यो कोडले `clientCallback` MQTT ब्रोकरबाट सन्देश प्राप्त हुँदा बोलाइने कलब्याकका रूपमा सेट गर्छ।

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. कोड आफ्नो Wio Terminal मा अपलोड गर्नुहोस् र MQTT ब्रोकरमा पठाइँदै गरेका प्रकाशको स्तरहरू हेर्न Serial Monitor प्रयोग गर्नुहोस्।

1. आफ्नो भौतिक वा भर्चुअल उपकरणले पत्ता लगाउने प्रकाशको स्तर समायोजन गर्नुहोस्। तपाईंले टर्मिनलमा सन्देशहरू प्राप्त भइरहेको र आदेशहरू पठाइरहेको देख्नुहुनेछ। प्रकाशको स्तरअनुसार LED बलिरहेको र निभिरहेको पनि देख्नुहुनेछ।

> 💁 तपाईंले यो कोड [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंले MQTT ब्रोकरका आदेशहरूमा प्रतिक्रिया दिने गरी आफ्नो उपकरणको कोड सफलतापूर्वक लेख्नुभएको छ।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->