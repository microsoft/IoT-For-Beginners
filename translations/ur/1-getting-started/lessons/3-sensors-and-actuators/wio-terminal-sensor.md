# ایک سینسر شامل کریں - Wio Terminal

سبق کے اس حصے میں، آپ اپنے Wio Terminal پر موجود روشنی کے سینسر کو استعمال کریں گے۔

## ہارڈویئر

اس سبق کے لیے سینسر ایک **روشنی کا سینسر** ہے جو ایک [فوٹو ڈایوڈ](https://wikipedia.org/wiki/Photodiode) استعمال کرکے روشنی کو برقی سگنل میں تبدیل کرتا ہے۔ یہ ایک اینالاگ سینسر ہے جو 0 سے 1,023 تک ایک عددی قدر بھیجتا ہے، جو روشنی کی نسبتاً مقدار بتاتی ہے اور پیمائش کی کسی معیاری اکائی، مثلاً [لَکس](https://wikipedia.org/wiki/Lux).

روشنی کا سینسر Wio Terminal میں بنا ہوا ہے اور پچھلی جانب شفاف پلاسٹک کی کھڑکی سے نظر آتا ہے۔

![Wio Terminal کی پشت پر روشنی کا سینسر](../../../../../translated_images/ur/wio-light-sensor.b1f529f3c95f5165.webp)

## روشنی کے سینسر کو پروگرام کریں

اب آلے کو اس کے اندرونی روشنی کے سینسر کو استعمال کرنے کے لیے پروگرام کیا جا سکتا ہے۔

### کام

آلے کو پروگرام کریں۔

1. اس اسائنمنٹ کے پچھلے حصے میں بنایا گیا nightlight پروجیکٹ VS Code میں کھولیں

1. درج ذیل سطر کو `setup` فنکشن کے آخر میں شامل کریں:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    یہ سطر سینسر کے ہارڈویئر سے رابطے کے لیے استعمال ہونے والے پنز کو ترتیب دیتی ہے۔

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. کے مندرجات حذف کریں `loop` فنکشن۔

1. اب خالی `loop` فنکشن میں درج ذیل کوڈ شامل کریں۔

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    یہ کوڈ `WIO_LIGHT` پن سے ایک اینالاگ قدر پڑھتا ہے۔ یہ آن بورڈ روشنی کے سینسر سے 0 سے 1,023 تک کی قدر پڑھتا ہے۔ پھر یہ قدر سیریل پورٹ پر بھیجی جاتی ہے تاکہ یہ کوڈ چلنے کے دوران آپ اسے Serial Monitor میں پڑھ سکیں۔ `Serial.print` آخر میں نئی سطر کے بغیر متن لکھتا ہے، اس لیے ہر سطر `Light value:` سے شروع اور روشنی کی اصل قدر پر ختم ہوگی۔

1. ایک سیکنڈ کی مختصر تاخیر شامل کریں (1,000ms) کے آخر میں `loop` کیونکہ روشنی کی سطح کو مسلسل جانچنے کی ضرورت نہیں ہے۔ تاخیر سے آلے کی بجلی کی کھپت کم ہوتی ہے۔

    ```cpp
    delay(1000);
    ```

1. Wio Terminal کو اپنے کمپیوٹر سے دوبارہ جوڑیں اور نیا کوڈ پہلے کی طرح اپ لوڈ کریں۔

1. Serial Monitor سے جڑیں۔ روشنی کی قدریں ٹرمینل پر ظاہر ہوں گی۔ Wio Terminal کی پشت پر موجود روشنی کے سینسر کو ڈھانپیں اور پھر کھولیں، تو قدریں بدل جائیں گی۔

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 آپ یہ کوڈ اس فولڈر میں تلاش کر سکتے ہیں: [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) فولڈر۔

😀 آپ کے nightlight پروگرام میں سینسر کامیابی سے شامل ہوگیا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->