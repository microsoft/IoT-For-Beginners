# इंटरनेटवरून तुमचा नाइटलाइट नियंत्रित करा - Wio Terminal

या धड्याच्या भागात, तुम्ही MQTT ब्रोकरकडून तुमच्या Wio Terminal वर पाठवलेल्या आदेशांचे सदस्यत्व घ्याल.

## आदेशांचे सदस्यत्व घ्या

पुढील पायरी म्हणजे MQTT ब्रोकरकडून पाठवलेल्या आदेशांचे सदस्यत्व घेणे आणि त्यांना प्रतिसाद देणे.

### कार्य

आदेशांचे सदस्यत्व घ्या.

1. VS Code मध्ये नाइटलाइट प्रकल्प उघडा.

1. आदेशांसाठी विषयाचे नाव परिभाषित करण्यासाठी खालील कोड `config.h` फाइलच्या शेवटी जोडा:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    हा `SERVER_COMMAND_TOPIC` LED आदेश प्राप्त करण्यासाठी डिव्हाइस ज्या विषयाचे सदस्यत्व घेईल तो विषय आहे.

1. MQTT क्लायंट पुन्हा जोडला गेल्यावर आदेशांच्या विषयाचे सदस्यत्व घेण्यासाठी खालील ओळ `reconnectMQTTClient` फंक्शनच्या शेवटी जोडा:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. खालील कोड `reconnectMQTTClient` फंक्शनच्या खाली जोडा.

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

    सर्व्हरकडून संदेश प्राप्त झाल्यावर MQTT क्लायंट ज्या कॉलबॅकला कॉल करेल ते हे फंक्शन असेल.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. खालील कोड `createMQTTClient` फंक्शनमध्ये जोडा:

    ```cpp
    client.setCallback(clientCallback);
    ```

    हा कोड `clientCallback` MQTT ब्रोकरकडून संदेश प्राप्त झाल्यावर कॉल केले जाणारे कॉलबॅक म्हणून सेट करतो.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. तुमच्या Wio Terminal वर कोड अपलोड करा आणि MQTT ब्रोकरकडे पाठवले जाणारे प्रकाशाचे स्तर पाहण्यासाठी Serial Monitor वापरा.

1. तुमच्या भौतिक किंवा आभासी डिव्हाइसने शोधलेले प्रकाशाचे स्तर बदला. टर्मिनलमध्ये संदेश प्राप्त होताना आणि आदेश पाठवले जाताना तुम्हाला दिसतील. प्रकाशाच्या पातळीनुसार LED चालू आणि बंद होताना देखील दिसेल.

> 💁 तुम्हाला हा कोड [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) फोल्डरमध्ये मिळेल.

😀 MQTT ब्रोकरकडून येणाऱ्या आदेशांना प्रतिसाद देण्यासाठी तुम्ही तुमच्या डिव्हाइसचा कोड यशस्वीरीत्या लिहिला आहे.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->