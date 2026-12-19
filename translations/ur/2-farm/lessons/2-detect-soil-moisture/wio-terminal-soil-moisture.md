# مٹی کی نمی ناپیں - Wio Terminal

سبق کے اس حصے میں، آپ اپنے Wio Terminal میں کپیسٹیو مٹی کی نمی کا سینسر شامل کریں گے اور اس سے قدریں پڑھیں گے۔

## ہارڈویئر

Wio Terminal کے لیے کپیسٹیو مٹی کی نمی کا سینسر درکار ہے۔

آپ جو سینسر استعمال کریں گے وہ ایک [کپیسٹیو مٹی کی نمی کا سینسر](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)ہے، جو مٹی کی کپیسٹینس کا پتا لگا کر اس کی نمی ناپتا ہے۔ کپیسٹینس ایک ایسی خاصیت ہے جو مٹی کی نمی کے ساتھ بدلتی ہے۔ مٹی کی نمی بڑھنے پر وولٹیج کم ہو جاتا ہے۔

یہ ایک اینالاگ سینسر ہے، اس لیے اسے Wio Terminal کے اینالاگ پنوں سے منسلک کیا جاتا ہے۔ اس میں موجود ADC کی مدد سے 0-1,023 کی قدر حاصل کی جاتی ہے۔

### مٹی کی نمی کا سینسر منسلک کریں

Grove مٹی کی نمی کے سینسر کو Wio Terminal کے قابلِ ترتیب اینالاگ/ڈیجیٹل پورٹ سے منسلک کیا جا سکتا ہے۔

#### کام - مٹی کی نمی کا سینسر منسلک کریں

مٹی کی نمی کا سینسر منسلک کریں۔

![Grove مٹی کی نمی کا سینسر](../../../../../translated_images/ur/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Grove کیبل کا ایک سرا مٹی کی نمی کے سینسر کے ساکٹ میں لگائیں۔ یہ صرف ایک ہی سمت میں لگے گا۔

1. Wio Terminal کو کمپیوٹر یا بجلی کی کسی دوسری فراہمی سے منقطع رکھتے ہوئے، Grove کیبل کے دوسرے سرے کو Wio Terminal کے دائیں جانب والے Grove ساکٹ میں لگائیں، جب آپ اسکرین کی طرف دیکھ رہے ہوں۔ یہ پاور بٹن سے سب سے دور والا ساکٹ ہے۔

![Grove مٹی کی نمی کا سینسر دائیں جانب والے ساکٹ سے منسلک ہے](../../../../../translated_images/ur/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. مٹی کی نمی کا سینسر مٹی میں لگائیں۔ اس پر 'زیادہ سے زیادہ پوزیشن کی لکیر' ہے—سینسر کے آرپار ایک سفید لکیر۔ سینسر کو اس لکیر تک، مگر اس سے آگے نہیں، مٹی میں لگائیں۔

![Grove مٹی کی نمی کا سینسر مٹی میں](../../../../../translated_images/ur/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. اب آپ Wio Terminal کو اپنے کمپیوٹر سے منسلک کر سکتے ہیں۔

## مٹی کی نمی کے سینسر کو پروگرام کریں

اب Wio Terminal کو منسلک مٹی کی نمی کے سینسر کے استعمال کے لیے پروگرام کیا جا سکتا ہے۔

### کام - مٹی کی نمی کے سینسر کو پروگرام کریں

ڈیوائس کو پروگرام کریں۔

1. PlatformIO استعمال کرتے ہوئے نیا Wio Terminal پروجیکٹ بنائیں۔ اس پروجیکٹ کا نام رکھیں `soil-moisture-sensor`. `setup` فنکشن میں سیریل پورٹ کو کنفیگر کرنے کے لیے کوڈ شامل کریں۔

    > ⚠️ آپ ضرورت پڑنے پر [پروجیکٹ 1، سبق 1 میں PlatformIO پروجیکٹ بنانے کی ہدایات دیکھ سکتے ہیں](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. اس سینسر کے لیے کوئی لائبریری موجود نہیں ہے؛ اس کے بجائے آپ بلٹ اِن Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) فنکشن کے ذریعے اینالاگ پن سے پڑھ سکتے ہیں۔ پہلے پن کو ان پٹ کے لیے کنفیگر کریں، تاکہ اس سے قدریں پڑھی جا سکیں۔ اس مقصد کے لیے درج ذیل کو `setup` فنکشن میں شامل کریں۔

    ```cpp
    pinMode(A0, INPUT);
    ```

    یہ `A0` پن، یعنی مشترکہ اینالاگ/ڈیجیٹل پن، کو ان پٹ پن کے طور پر سیٹ کرتا ہے جس سے وولٹیج پڑھا جا سکتا ہے۔

1. پن سے وولٹیج پڑھنے کے لیے درج ذیل کو `loop` فنکشن میں شامل کریں:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. اس کوڈ کے نیچے، سیریل پورٹ پر قدر دکھانے کے لیے درج ذیل کوڈ شامل کریں:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. آخر میں، 10 سیکنڈ کا وقفہ شامل کریں:

    ```cpp
    delay(10000);
    ```

1. کوڈ بنائیں اور اسے Wio Terminal پر اپ لوڈ کریں۔

    > ⚠️ آپ ضرورت پڑنے پر [پروجیکٹ 1، سبق 1 میں PlatformIO پروجیکٹ بنانے کی ہدایات دیکھ سکتے ہیں](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. اپ لوڈ ہونے کے بعد، آپ سیریل مانیٹر کے ذریعے مٹی کی نمی دیکھ سکتے ہیں۔ مٹی میں تھوڑا پانی ڈالیں، یا سینسر کو مٹی سے نکالیں، اور قدر میں تبدیلی دیکھیں۔

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    اوپر دیے گئے نمونہ آؤٹ پٹ میں، آپ دیکھ سکتے ہیں کہ پانی ڈالنے پر وولٹیج گرتا ہے۔

> 💁 آپ یہ کوڈ [کوڈ/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) فولڈر میں تلاش کر سکتے ہیں۔

😀 آپ کا مٹی کی نمی کے سینسر کا پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->