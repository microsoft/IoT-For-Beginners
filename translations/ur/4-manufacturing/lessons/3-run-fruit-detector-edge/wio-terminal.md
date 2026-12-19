# IoT Edge پر مبنی تصویری درجہ بندی کار کے ذریعے تصویر کی درجہ بندی کریں - Wio Terminal

اس سبق کے اس حصے میں، آپ IoT Edge آلے پر چلنے والا تصویری درجہ بندی کار استعمال کریں گے۔

## IoT Edge درجہ بندی کار استعمال کریں

IoT آلے کو IoT Edge تصویری درجہ بندی کار استعمال کرنے کے لیے ری ڈائریکٹ کیا جا سکتا ہے۔ تصویری درجہ بندی کار کا URL ہے `http://<IP address or name>/image`، اور `<IP address or name>` اسے IoT Edge چلانے والے کمپیوٹر کے IP پتے یا میزبان نام سے بدل دیں۔

### کام — IoT Edge درجہ بندی کار استعمال کریں

1. کھولیں `fruit-quality-detector` ایپ پروجیکٹ، اگر وہ پہلے سے کھلا نہ ہو۔

1. تصویری درجہ بندی کار HTTPS کے بجائے HTTP استعمال کرتے ہوئے REST API کے طور پر چل رہا ہے، اس لیے کال میں ایسا WiFi کلائنٹ استعمال کرنا ہوگا جو صرف HTTP کالز کے ساتھ کام کرتا ہو۔ اس کا مطلب ہے کہ سرٹیفکیٹ کی ضرورت نہیں ہے۔ حذف کریں `CERTIFICATE` میں سے `config.h` فائل۔

1. پیش گوئی کا URL `config.h` فائل میں نئے URL پر اپ ڈیٹ کرنا ہوگا۔ آپ `PREDICTION_KEY` کو بھی حذف کر سکتے ہیں، کیونکہ اس کی ضرورت نہیں ہے۔

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    بدلیں `<URL>` اپنے درجہ بندی کار کے URL سے۔

1. میں `main.cpp`WiFi Client Secure کو شامل کرنے کی ہدایت بدل کر معیاری HTTP ورژن درآمد کریں:

    ```cpp
    #include <WiFiClient.h>
    ```

1. کے اعلان کو `WiFiClient` HTTP ورژن میں تبدیل کریں:

    ```cpp
    WiFiClient client;
    ```

1. وہ سطر منتخب کریں جو WiFi کلائنٹ پر سرٹیفکیٹ سیٹ کرتی ہے۔ سطر `client.setCACert(CERTIFICATE);` کو `connectWiFi` فنکشن سے ہٹا دیں۔

1. فنکشن میں `classifyImage` وہ سطر ہٹا دیں `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` جو ہیڈر میں پیش گوئی کی کلید سیٹ کرتی ہے۔

1. اپنا کوڈ اپ لوڈ کریں اور چلائیں۔ کیمرے کو کسی پھل کی طرف کریں اور C بٹن دبائیں۔ آپ کو سیریل مانیٹر میں یہ آؤٹ پٹ نظر آئے گا:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 آپ کو یہ کوڈ [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) فولڈر میں مل سکتا ہے۔

😀 آپ کا پھلوں کے معیار کی درجہ بندی کرنے والا پروگرام کامیاب رہا۔!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->