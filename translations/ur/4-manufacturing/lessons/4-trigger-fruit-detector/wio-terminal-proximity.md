# قربت کا پتا لگائیں - Wio Terminal

سبق کے اس حصے میں، آپ اپنے Wio Terminal میں قربت کا ایک سینسر شامل کریں گے اور اس سے فاصلہ پڑھیں گے۔

## ہارڈویئر

Wio Terminal کو قربت کے ایک سینسر کی ضرورت ہے۔

آپ جو سینسر استعمال کریں گے وہ ہے [Grove Time of Flight فاصلے کا سینسر](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)۔ یہ سینسر فاصلہ معلوم کرنے کے لیے لیزر رینجنگ ماڈیول استعمال کرتا ہے۔ اس سینسر کی حد 10mm سے 2000mm تک ہے (1cm - 2m)، اور اس حد کے اندر یہ قدروں کو کافی درستگی سے رپورٹ کرتا ہے، جبکہ 1000mm سے زیادہ فاصلے 8109mm کے طور پر رپورٹ کیے جاتے ہیں۔

لیزر رینج فائنڈر سینسر کی پشت پر ہے، یعنی Grove ساکٹ کے مخالف جانب۔

یہ ایک I<sup>2</sup>C سینسر ہے۔

### ٹائم آف فلائٹ سینسر جوڑیں

Grove ٹائم آف فلائٹ سینسر کو Wio Terminal سے جوڑا جا سکتا ہے۔

#### کام - ٹائم آف فلائٹ سینسر جوڑیں

ٹائم آف فلائٹ سینسر جوڑیں۔

![ایک Grove ٹائم آف فلائٹ سینسر](../../../../../translated_images/ur/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove کیبل کا ایک سرا ٹائم آف فلائٹ سینسر کے ساکٹ میں لگائیں۔ یہ صرف ایک ہی رخ سے لگے گی۔

1. Wio Terminal کو اپنے کمپیوٹر یا کسی دوسرے پاور سپلائی سے منقطع رکھتے ہوئے، Grove کیبل کے دوسرے سرے کو اسکرین کی طرف دیکھتے ہوئے Wio Terminal کے بائیں جانب والے Grove ساکٹ سے جوڑیں۔ یہ پاور بٹن کے سب سے قریب والا ساکٹ ہے۔ یہ مشترکہ ڈیجیٹل اور I<sup>2</sup>C ساکٹ ہے۔

![بائیں ساکٹ سے جڑا ہوا Grove ٹائم آف فلائٹ سینسر](../../../../../translated_images/ur/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. اب آپ Wio Terminal کو اپنے کمپیوٹر سے جوڑ سکتے ہیں۔

## ٹائم آف فلائٹ سینسر کو پروگرام کریں

اب Wio Terminal کو منسلک ٹائم آف فلائٹ سینسر استعمال کرنے کے لیے پروگرام کیا جا سکتا ہے۔

### کام - ٹائم آف فلائٹ سینسر کو پروگرام کریں

1. PlatformIO استعمال کرتے ہوئے بالکل نیا Wio Terminal پروجیکٹ بنائیں۔ اس پروجیکٹ کا نام رکھیں `distance-sensor`۔ `setup` سیریل پورٹ ترتیب دینے کے لیے function میں کوڈ شامل کریں۔

1. پروجیکٹ کی `platformio.ini` فائل میں Seeed Grove ٹائم آف فلائٹ فاصلے کے سینسر کی لائبریری کا انحصار شامل کریں:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. میں `main.cpp`، موجودہ include ہدایات کے نیچے درج ذیل شامل کریں تاکہ `Seeed_vl53l0x` کلاس کی ایک مثال بنائی جا سکے، جو ٹائم آف فلائٹ سینسر سے تعامل کرے گی:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. درج ذیل کو `setup` function کے آخر میں شامل کریں تاکہ سینسر شروع ہو جائے:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. میں `loop` function میں، سینسر سے ایک قدر پڑھیں:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    یہ کوڈ ڈیٹا پڑھنے کے لیے ایک ڈیٹا اسٹرکچر شروع کرتا ہے، پھر اسے `PerformSingleRangingMeasurement` طریقے میں منتقل کرتا ہے، جہاں فاصلے کی پیمائش درج کی جائے گی۔

1. اس کے نیچے فاصلے کی پیمائش لکھیں، پھر 1 سیکنڈ کی تاخیر کریں:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. اس کوڈ کو بنائیں، اپ لوڈ کریں اور چلائیں۔ آپ سیریل مانیٹر میں فاصلے کی پیمائشیں دیکھ سکیں گے۔ اشیا کو سینسر کے قریب رکھیں اور آپ فاصلے کی پیمائش دیکھیں گے:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    رینج فائنڈر سینسر کی پشت پر ہے، اس لیے فاصلہ ناپتے وقت درست جانب استعمال کرنا یقینی بنائیں۔

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ur/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 آپ یہ کوڈ [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) فولڈر میں تلاش کر سکتے ہیں۔

😀 آپ کا قربت سینسر پروگرام کامیابی سے مکمل ہو گیا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->