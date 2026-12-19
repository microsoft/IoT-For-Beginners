# انٹرنیٹ کے ذریعے اپنی نائٹ لائٹ کو کنٹرول کریں - Wio Terminal

اس سبق کے اس حصے میں، آپ MQTT بروکر سے اپنے Wio Terminal کو بھیجے گئے کمانڈز سبسکرائب کریں گے۔

## کمانڈز سبسکرائب کریں

اگلا مرحلہ MQTT بروکر سے بھیجی گئی کمانڈز کو سبسکرائب کرنا اور ان کے مطابق ردِعمل دینا ہے۔

### کام

کمانڈز سبسکرائب کریں۔

1. VS Code میں نائٹ لائٹ پروجیکٹ کھولیں۔

1. کے نچلے حصے میں درج ذیل کوڈ شامل کریں `config.h` فائل میں کمانڈز کے لیے ٹاپک کا نام متعین کرنے کے لیے:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    ٹاپک `SERVER_COMMAND_TOPIC` وہ ہے جسے ڈیوائس LED کمانڈز وصول کرنے کے لیے سبسکرائب کرے گی۔

1. درج ذیل سطر `reconnectMQTTClient` فنکشن کے آخر میں شامل کریں، تاکہ MQTT کلائنٹ کے دوبارہ منسلک ہونے پر کمانڈ ٹاپک کو سبسکرائب کرے:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. درج ذیل کوڈ کو `reconnectMQTTClient` فنکشن کے نیچے شامل کریں۔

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

    یہ فنکشن وہ کال بیک ہوگا جسے MQTT کلائنٹ سرور سے پیغام موصول ہونے پر کال کرے گا۔

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. درج ذیل کوڈ `createMQTTClient` فنکشن میں شامل کریں:

    ```cpp
    client.setCallback(clientCallback);
    ```

    یہ کوڈ `clientCallback` کو MQTT بروکر سے پیغام موصول ہونے پر کال کیے جانے والے کال بیک کے طور پر مقرر کرتا ہے۔

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. کوڈ اپنے Wio Terminal پر اپ لوڈ کریں، اور MQTT بروکر کو بھیجی جانے والی روشنی کی سطحیں دیکھنے کے لیے Serial Monitor استعمال کریں۔

1. اپنے طبعی یا مجازی آلے سے معلوم کی جانے والی روشنی کی سطحیں تبدیل کریں۔ آپ ٹرمینل میں موصول ہونے والے پیغامات اور بھیجی جانے والی کمانڈز دیکھیں گے۔ روشنی کی سطح کے مطابق LED کو روشن اور بند ہوتے ہوئے بھی دیکھیں گے۔

> 💁 آپ یہ کوڈ اس فولڈر میں تلاش کر سکتے ہیں: [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) فولڈر۔

😀 آپ نے اپنے آلے کو MQTT بروکر سے آنے والی کمانڈز کے مطابق ردِعمل دینے کے لیے کامیابی سے کوڈ کر لیا ہے۔

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->