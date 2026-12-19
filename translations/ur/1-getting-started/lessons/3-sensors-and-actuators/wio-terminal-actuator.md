# نائٹ لائٹ بنائیں - Wio Terminal

اس سبق کے اس حصے میں، آپ اپنے Wio Terminal میں ایک LED لگائیں گے اور اسے نائٹ لائٹ بنانے کے لیے استعمال کریں گے۔

## ہارڈویئر

اب نائٹ لائٹ کے لیے ایک ایکچیویٹر درکار ہے۔

ایکچیویٹر ایک **LED**, یعنی [روشنی خارج کرنے والا ڈایوڈ](https://wikipedia.org/wiki/Light-emitting_diode) ہے جو اس میں سے کرنٹ گزرنے پر روشنی خارج کرتا ہے۔ یہ ایک ڈیجیٹل ایکچیویٹر ہے جس کی 2 حالتیں ہیں: آن اور آف۔ 1 کی قدر بھیجنے سے LED آن ہو جاتی ہے، جبکہ 0 بھیجنے سے آف ہو جاتی ہے۔ یہ ایک بیرونی Grove ایکچیویٹر ہے اور اسے Wio Terminal سے جوڑنے کی ضرورت ہے۔

نائٹ لائٹ کا منطقِ کار فرضی کوڈ میں یہ ہے:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### LED جوڑیں

Grove LED ایک ماڈیول کی صورت میں آتی ہے جس میں مختلف LED موجود ہوتی ہیں، اس لیے آپ اپنی پسند کا رنگ چن سکتے ہیں۔

#### کام - LED جوڑیں

LED جوڑیں۔

![ایک Grove LED](../../../../../translated_images/ur/grove-led.6c853be93f473cf2.webp)

1. اپنی پسند کی LED چنیں اور اس کی ٹانگیں LED ماڈیول کے دو سوراخوں میں ڈالیں۔

    LED روشنی خارج کرنے والے ڈایوڈ ہوتے ہیں، اور ڈایوڈ ایسے الیکٹرانک آلات ہیں جن میں کرنٹ صرف ایک ہی سمت میں گزر سکتا ہے۔ اس کا مطلب ہے کہ LED کو درست سمت میں جوڑنا ضروری ہے، ورنہ یہ کام نہیں کرے گی۔

    LED کی ایک ٹانگ مثبت پن ہے اور دوسری منفی پن۔ LED بالکل گول نہیں ہوتی اور ایک طرف سے قدرے چپٹی ہوتی ہے۔ قدرے چپٹی طرف منفی پن ہے۔ LED کو ماڈیول سے جوڑتے وقت، یقینی بنائیں کہ گول طرف والا پن اس ساکٹ سے جڑا ہو جس پر **+** ماڈیول کے بیرونی حصے پر نشان ہے، اور چپٹی طرف والا پن ماڈیول کے وسط کے قریب موجود ساکٹ سے جڑا ہو۔

1. LED ماڈیول پر ایک گھمانے والا بٹن ہے جس سے آپ روشنی کی چمک قابو کر سکتے ہیں۔ ابتدا میں اسے پوری چمک پر رکھنے کے لیے، چھوٹے فلپس پیچ کس سے اسے گھڑی کی مخالف سمت میں گھمائیں، یہاں تک کہ مزید نہ گھوم سکے۔

1. Grove کیبل کا ایک سرا LED ماڈیول کے ساکٹ میں لگائیں۔ یہ صرف ایک ہی سمت میں لگ سکتی ہے۔

1. Wio Terminal کو کمپیوٹر یا کسی اور پاور سپلائی سے منقطع رکھ کر، Grove کیبل کا دوسرا سرا Wio Terminal کے دائیں جانب والے Grove ساکٹ میں لگائیں، جب آپ اسکرین کی طرف دیکھ رہے ہوں۔ یہ پاور بٹن سے سب سے دور والا ساکٹ ہے۔

    > 💁 دائیں جانب والا Grove ساکٹ اینالاگ یا ڈیجیٹل سینسرز اور ایکچیویٹرز کے ساتھ استعمال کیا جا سکتا ہے۔ بائیں جانب والا ساکٹ صرف I<sup>2</sup>C اور ڈیجیٹل سینسرز اور ایکچیویٹرز کے لیے ہے۔ I<sup>2</sup>C کا احاطہ بعد کے ایک سبق میں کیا جائے گا۔

![دائیں جانب والے ساکٹ سے منسلک Grove LED](../../../../../translated_images/ur/wio-led.265a1897e72d7f21.webp)

## نائٹ لائٹ پروگرام کریں

اب نائٹ لائٹ کو بلٹ اِن لائٹ سینسر اور Grove LED استعمال کرکے پروگرام کیا جا سکتا ہے۔

### کام - نائٹ لائٹ پروگرام کریں

نائٹ لائٹ پروگرام کریں۔

1. VS Code میں نائٹ لائٹ پروجیکٹ کھولیں، جو آپ نے اس اسائنمنٹ کے پچھلے حصے میں بنایا تھا۔

1. درج ذیل لائن کو آخر میں شامل کریں `setup` فنکشن:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    یہ لائن اس پن کو ترتیب دیتی ہے جو Grove پورٹ کے ذریعے LED سے رابطے کے لیے استعمال ہوتا ہے۔

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. درج ذیل کوڈ اس سے فوراً پہلے شامل کریں `delay` لوپ فنکشن میں:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    یہ کوڈ `light` کی قدر چیک کرتا ہے۔ اگر یہ 300 سے کم ہو تو یہ ایک `HIGH` قدر `D0` ڈیجیٹل پن کو بھیجتا ہے۔ یہ `HIGH` کی قدر 1 ہے، جس سے LED آن ہو جاتی ہے۔ اگر روشنی 300 کے برابر یا اس سے زیادہ ہو تو پن کو `LOW` کی قدر 0 بھیجی جاتی ہے، جس سے LED آف ہو جاتی ہے۔

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Wio Terminal کو دوبارہ اپنے کمپیوٹر سے جوڑیں اور پہلے کی طرح نیا کوڈ اپ لوڈ کریں۔

1. Serial Monitor جوڑیں۔ روشنی کی قدریں ٹرمینل پر دکھائی جائیں گی۔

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

1. لائٹ سینسر کو ڈھانپیں اور پھر کھولیں۔ دیکھیں کہ روشنی کی سطح 300 یا اس سے کم ہونے پر LED روشن ہو جاتی ہے، اور سطح 300 سے زیادہ ہونے پر بند ہو جاتی ہے۔

![روشنی کی سطح تبدیل ہونے پر Wio سے منسلک LED کا آن اور آف ہونا](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 آپ یہ کوڈ اس فولڈر میں تلاش کر سکتے ہیں: [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) فولڈر۔

😀 آپ کا نائٹ لائٹ پروگرام کامیاب رہا!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->