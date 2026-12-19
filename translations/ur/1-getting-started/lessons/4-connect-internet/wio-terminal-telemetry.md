# انٹرنیٹ پر اپنی نائٹ لائٹ کو کنٹرول کریں - Wio Terminal

سبق کے اس حصے میں، آپ اپنے Wio Terminal سے روشنی کی سطحوں کی ٹیلی میٹری MQTT بروکر کو بھیجیں گے۔

## JSON کی Arduino لائبریریاں انسٹال کریں

MQTT کے ذریعے پیغامات بھیجنے کا ایک مقبول طریقہ JSON استعمال کرنا ہے۔ JSON کے لیے ایک Arduino لائبریری موجود ہے جو JSON دستاویزات کو پڑھنا اور لکھنا آسان بناتی ہے۔

### کام

Arduino JSON لائبریری انسٹال کریں۔

1. VS Code میں نائٹ لائٹ پروجیکٹ کھولیں۔

1. درج ذیل کو ایک اضافی سطر کے طور پر شامل کریں `lib_deps` کی فہرست میں `platformio.ini` فائل میں:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    یہ درآمد کرتا ہے [ArduinoJson](https://arduinojson.org)، جو Arduino کے لیے JSON لائبریری ہے۔

## ٹیلیمیٹری شائع کریں

اگلا مرحلہ یہ ہے کہ ٹیلیمیٹری کے ساتھ JSON دستاویز بنائیں اور اسے MQTT بروکر کو بھیجیں۔

### کام - ٹیلیمیٹری شائع کریں

MQTT بروکر کو ٹیلیمیٹری شائع کریں۔

1. درج ذیل کوڈ کو `config.h` فائل کے آخر میں شامل کریں تاکہ MQTT بروکر کے لیے ٹیلیمیٹری ٹاپک کا نام متعین ہو:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    موضوع `CLIENT_TELEMETRY_TOPIC` ہے جس پر آلہ روشنی کی سطحیں شائع کرے گا۔

1. کھولیں `main.cpp` فائل

1. درج ذیل `#include` ڈائریکٹیو کو فائل کے شروع میں شامل کریں:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. درج ذیل کوڈ کو `loop` فنکشن کے اندر، اس سے ذرا پہلے `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    یہ کوڈ روشنی کی سطح پڑھتا ہے اور ArduinoJson استعمال کرتے ہوئے اس سطح پر مشتمل JSON دستاویز بناتا ہے۔ پھر اسے ایک سٹرنگ میں سیریلائز کیا جاتا ہے اور MQTT کلائنٹ کے ذریعے ٹیلیمیٹری MQTT ٹاپک پر شائع کیا جاتا ہے۔

1. کوڈ اپنے Wio Terminal پر اپ لوڈ کریں، اور یہ دیکھنے کے لیے سیریل مانیٹر استعمال کریں کہ روشنی کی سطحیں MQTT بروکر کو بھیجی جا رہی ہیں۔

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 آپ یہ کوڈ یہاں تلاش کر سکتے ہیں: [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) فولڈر۔

😀 آپ نے کامیابی کے ساتھ اپنے آلے سے ٹیلیمیٹری بھیج دی ہے۔

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->