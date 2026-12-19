# درجۂ حرارت شائع کریں - Wio Terminal

اس سبق کے اس حصے میں، آپ Wio Terminal کے ذریعے معلوم کی گئی درجۂ حرارت کی قدروں کو MQTT پر شائع کریں گے تاکہ بعد میں انہیں GDD کا حساب لگانے کے لیے استعمال کیا جا سکے۔

## درجۂ حرارت شائع کریں

درجۂ حرارت پڑھ لینے کے بعد، اسے MQTT کے ذریعے کچھ ’سرور‘ کوڈ پر شائع کیا جا سکتا ہے جو ان قدروں کو پڑھے گا اور GDD کے حساب کے لیے استعمال ہونے کی خاطر محفوظ کرے گا۔ مائیکروکنٹرولرز بطورِ ڈیفالٹ انٹرنیٹ سے وقت نہیں پڑھتے اور نہ ہی ریئل ٹائم کلاک کے ذریعے وقت کا حساب رکھتے ہیں؛ اس کام کے لیے ڈیوائس کو پروگرام کرنا ضروری ہے، بشرطیکہ اس میں مطلوبہ ہارڈویئر موجود ہو۔

اس سبق کو آسان بنانے کے لیے، سینسر ڈیٹا کے ساتھ وقت نہیں بھیجا جائے گا؛ اس کے بجائے، پیغامات موصول ہونے پر سرور کوڈ بعد میں وقت شامل کر سکتا ہے۔

### کام

ڈیوائس کو درجۂ حرارت کا ڈیٹا شائع کرنے کے لیے پروگرام کریں۔

1. کھولیں `temperature-sensor` Wio Terminal پروجیکٹ

1. MQTT سے جڑنے اور ٹیلی میٹری بھیجنے کے لیے سبق 4 میں کیے گئے مراحل دہرائیں۔ آپ وہی عوامی Mosquitto بروکر استعمال کریں گے۔

    اس کے مراحل یہ ہیں:

    - Seeed WiFi اور MQTT لائبریریاں شامل کریں `.ini` فائل میں
    - WiFi سے جڑنے کے لیے کنفیگ فائل اور کوڈ شامل کریں
    - MQTT بروکر سے جڑنے کے لیے کوڈ شامل کریں
    - ٹیلی میٹری شائع کرنے کے لیے کوڈ شامل کریں

    > ⚠️ ضرورت پڑنے پر سبق 4 کی [MQTT سے جڑنے کی ہدایات](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) اور [ٹیلی میٹری بھیجنے کی ہدایات](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) دیکھیں۔

1. یقینی بنائیں کہ `CLIENT_NAME` میں موجود `config.h` ہیڈر فائل اس پروجیکٹ کی عکاسی کرتی ہے:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. ٹیلی میٹری کے لیے، روشنی کی قدر بھیجنے کے بجائے، DHT سینسر سے پڑھی گئی درجۂ حرارت کی قدر JSON دستاویز کی ایک پراپرٹی میں بھیجیں جس کا نام `temperature` کو تبدیل کرکے `loop` فنکشن کو `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. درجۂ حرارت کی قدر کو بہت زیادہ بار پڑھنے کی ضرورت نہیں ہے—مختصر وقت میں اس میں زیادہ تبدیلی نہیں آئے گی، اس لیے `delay` میں موجود `loop` فنکشن کو 10 منٹ پر سیٹ کریں:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` فنکشن وقت کو ملی سیکنڈز میں لیتا ہے، اس لیے قدر کو پڑھنے میں آسان بنانے کے لیے اسے ایک حساب کے نتیجے کے طور پر دیا گیا ہے۔ ایک سیکنڈ میں 1,000ms، ایک منٹ میں 60s، اس لیے 10 x (ایک منٹ میں 60s) x (ایک سیکنڈ میں 1000ms) سے 10 منٹ کی تاخیر بنتی ہے۔

1. اسے اپنے Wio Terminal پر اپ لوڈ کریں، اور MQTT بروکر کو بھیجے جانے والے درجۂ حرارت کو دیکھنے کے لیے سیریل مانیٹر استعمال کریں۔

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 آپ یہ کوڈ [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) فولڈر میں تلاش کر سکتے ہیں۔

😀 آپ نے کامیابی سے اپنی ڈیوائس سے درجۂ حرارت کو ٹیلی میٹری کے طور پر شائع کر دیا ہے۔

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->