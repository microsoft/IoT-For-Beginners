# اپنی نائٹ لائٹ کو انٹرنیٹ پر کنٹرول کریں - ورچوئل IoT ہارڈویئر اور Raspberry Pi

سبق کے اس حصے میں، آپ اپنے Raspberry Pi یا ورچوئل IoT ڈیوائس سے روشنی کی سطحوں کی ٹیلی میٹری ایک MQTT بروکر کو بھیجیں گے۔

## ٹیلی میٹری شائع کریں

اگلا مرحلہ ٹیلی میٹری پر مشتمل JSON دستاویز بنانا اور اسے MQTT بروکر کو بھیجنا ہے۔

### کام

MQTT بروکر کو ٹیلی میٹری شائع کریں۔

1. VS Code میں نائٹ لائٹ پروجیکٹ کھولیں۔

1. اگر آپ ورچوئل IoT ڈیوائس استعمال کر رہے ہیں، تو یقینی بنائیں کہ ٹرمینل میں ورچوئل ماحول چل رہا ہے۔ اگر آپ Raspberry Pi استعمال کر رہے ہیں تو آپ ورچوئل ماحول استعمال نہیں کریں گے۔

1. درج ذیل امپورٹ کو `app.py` فائل کے شروع میں شامل کریں:

    ```python
    import json
    ```

    یہ `json` لائبریری ٹیلی میٹری کو JSON دستاویز کے طور پر انکوڈ کرنے کے لیے استعمال ہوتی ہے۔

1. درج ذیل کو `client_name` اعلان کے بعد شامل کریں:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    یہ `client_telemetry_topic` وہ MQTT موضوع ہے جس پر ڈیوائس روشنی کی سطحیں شائع کرے گی۔

1. فائل کے آخر میں موجود `while True:` لوپ کے مواد کو درج ذیل سے بدلیں:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    یہ کوڈ روشنی کی سطح کو JSON دستاویز میں پیک کرتا ہے اور اسے MQTT بروکر پر شائع کرتا ہے۔ پھر یہ پیغامات بھیجنے کی تعداد کم کرنے کے لیے کچھ دیر رکتا ہے۔

1. کوڈ اسی طرح چلائیں جیسے آپ نے اس اسائنمنٹ کے پچھلے حصے کا کوڈ چلایا تھا۔ اگر آپ ورچوئل IoT ڈیوائس استعمال کر رہے ہیں، تو یقینی بنائیں کہ CounterFit ایپ چل رہی ہے اور روشنی کا سینسر اور LED درست پنوں پر بنائے گئے ہیں۔

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 آپ کو یہ کوڈ اس [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) فولڈر میں یا اس [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) فولڈر میں مل سکتا ہے۔

😀 آپ نے کامیابی سے اپنے ڈیوائس سے ٹیلی میٹری بھیج دی ہے۔

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->