# تحكّم في ضوءك الليلي عبر الإنترنت - Wio Terminal

في هذا الجزء من الدرس، ستشترك في الأوامر المرسلة من وسيط MQTT إلى Wio Terminal.

## الاشتراك في الأوامر

الخطوة التالية هي الاشتراك في الأوامر المرسلة من وسيط MQTT والاستجابة لها.

### المهمة

اشترك في الأوامر.

1. افتح مشروع الضوء الليلي في VS Code.

1. أضف التعليمة البرمجية التالية إلى أسفل `config.h` الملف لتعريف اسم الموضوع الخاص بالأوامر:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    إنّ `SERVER_COMMAND_TOPIC` هو الموضوع الذي سيشترك فيه الجهاز لتلقّي أوامر LED.

1. أضف السطر التالي إلى نهاية `reconnectMQTTClient` الدالة للاشتراك في موضوع الأوامر عند إعادة اتصال عميل MQTT:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. أضف التعليمة البرمجية التالية أسفل `reconnectMQTTClient` الدالة.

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

    ستكون هذه الدالة هي دالة رد الاتصال التي سيستدعيها عميل MQTT عند تلقّيه رسالة من الخادم.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. أضف التعليمة البرمجية التالية إلى `createMQTTClient` الدالة:

    ```cpp
    client.setCallback(clientCallback);
    ```

    يضبط هذا الرمز `clientCallback` بوصفها دالة رد الاتصال التي تُستدعى عند تلقّي رسالة من وسيط MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. حمّل التعليمة البرمجية إلى Wio Terminal، واستخدم Serial Monitor لمشاهدة مستويات الضوء المرسلة إلى وسيط MQTT.

1. غيّر مستويات الضوء التي يرصدها جهازك الفعلي أو الافتراضي. سترى الرسائل وهي تُستقبل والأوامر وهي تُرسل في الطرفية. وسترى أيضًا ضوء LED يضيء وينطفئ تبعًا لمستوى الضوء.

> 💁 يمكنك العثور على هذه التعليمة البرمجية في المجلد [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) المجلد.

😀 لقد برمجت جهازك بنجاح للاستجابة للأوامر الواردة من وسيط MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->