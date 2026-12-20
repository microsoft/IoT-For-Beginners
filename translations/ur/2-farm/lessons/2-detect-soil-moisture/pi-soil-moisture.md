# مٹی کی نمی ناپیں - Raspberry Pi

سبق کے اس حصے میں، آپ اپنے Raspberry Pi میں مٹی کی نمی کا ایک کیپیسیٹو سینسر لگائیں گے اور اس سے قدریں پڑھیں گے۔

## ہارڈویئر

Raspberry Pi کو مٹی کی نمی کے ایک کیپیسیٹو سینسر کی ضرورت ہے۔

آپ جو سینسر استعمال کریں گے وہ ایک [کیپیسیٹو مٹی کی نمی کا سینسر](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)ہے، جو مٹی کی نمی کو اس کی برقی گنجائش (کیپیسیٹینس) سے پہچان کر ناپتا ہے۔ مٹی کی نمی بدلنے کے ساتھ یہ خاصیت بھی بدلتی ہے۔ مٹی کی نمی بڑھنے پر وولٹیج کم ہو جاتا ہے۔

یہ ایک اینالاگ سینسر ہے، اس لیے یہ اینالاگ پن استعمال کرتا ہے، اور Pi پر موجود Grove Base Hat کے 10-bit ADC سے وولٹیج کو 1-1,023 کے ڈیجیٹل سگنل میں تبدیل کرتا ہے۔ پھر اسے Pi کے GPIO پنوں کے ذریعے I<sup>2</sup>C پر بھیجا جاتا ہے۔

### مٹی کی نمی کے سینسر کو جوڑیں

Grove مٹی کی نمی کے سینسر کو Raspberry Pi سے جوڑا جا سکتا ہے۔

#### کام — مٹی کی نمی کا سینسر جوڑیں

مٹی کی نمی کا سینسر جوڑیں۔

![Grove مٹی کی نمی کا سینسر](../../../../../translated_images/ur/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Grove کیبل کا ایک سرا مٹی کی نمی کے سینسر کے ساکٹ میں لگائیں۔ یہ صرف ایک ہی رخ سے لگے گی۔

1. Raspberry Pi کی بجلی بند ہونے پر، Grove کیبل کا دوسرا سرا Grove Base Hat کے اس اینالاگ ساکٹ میں لگائیں جس پر **A0** کا نشان ہے اور جو Pi سے منسلک ہے۔ یہ ساکٹ دائیں جانب سے دوسرا ہے، GPIO پنوں کے ساتھ والی ساکٹوں کی قطار میں۔

![Grove مٹی کی نمی کا سینسر A0 ساکٹ سے جڑا ہوا](../../../../../translated_images/ur/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. مٹی کی نمی کا سینسر مٹی میں لگائیں۔ اس پر 'زیادہ سے زیادہ گہرائی کی لکیر' ہے — سینسر کے آرپار ایک سفید لکیر۔ سینسر کو اس لکیر تک، مگر اس سے آگے نہیں، مٹی میں لگائیں۔

![Grove مٹی کی نمی کا سینسر مٹی میں لگا ہوا](../../../../../translated_images/ur/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## مٹی کی نمی کے سینسر کو پروگرام کریں

اب Raspberry Pi کو اس سے منسلک مٹی کی نمی کا سینسر استعمال کرنے کے لیے پروگرام کیا جا سکتا ہے۔

### کام — مٹی کی نمی کا سینسر پروگرام کریں

آلے کو پروگرام کریں۔

1. Pi کو آن کریں اور اس کے شروع ہونے کا انتظار کریں

1. VS Code کو Pi پر براہِ راست کھولیں، یا Remote SSH ایکسٹینشن کے ذریعے منسلک ہوں۔

    > ⚠️ ضرورت پڑنے پر آپ [nightlight — سبق 1 میں VS Code سیٹ اپ کرنے اور شروع کرنے کی ہدایات](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. ٹرمینل سے، `pi` صارف کی ہوم ڈائریکٹری میں ایک نیا فولڈر بنائیں، جس کا نام `soil-moisture-sensor`رکھیں۔ اس فولڈر میں ایک فائل بنائیں جس کا نام `app.py`.

1. اس فولڈر کو VS Code میں کھولیں

1. درج ذیل کوڈ `app.py` فائل میں شامل کریں تاکہ کچھ مطلوبہ لائبریریاں درآمد کی جا سکیں:

    ```python
    import time
    from grove.adc import ADC
    ```

    یہ `import time` بیان Grove Python لائبریریوں سے `time` ماڈیول درآمد کرتا ہے، جسے اس اسائنمنٹ میں آگے استعمال کیا جائے گا۔

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. اس کلاس کا ایک انسٹینس بنانے کے لیے نیچے درج ذیل کوڈ شامل کریں `ADC` کلاس:

    ```python
    adc = ADC()
    ```

1. ایک لامتناہی لوپ شامل کریں جو A0 پن پر اس ADC سے ڈیٹا پڑھے اور نتیجہ کنسول پر لکھے۔ اس کے بعد، ہر بار ڈیٹا پڑھنے کے درمیان یہ لوپ 10 سیکنڈ تک وقفہ کر سکتا ہے۔

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Python ایپ چلائیں۔ آپ مٹی کی نمی کی پیمائشیں کنسول پر دیکھیں گے۔ مٹی میں کچھ پانی ڈالیں یا سینسر کو مٹی سے نکالیں، اور دیکھیں کہ قدر کیسے بدلتی ہے۔

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    اوپر دیے گئے مثال کے آؤٹ پٹ میں، آپ دیکھ سکتے ہیں کہ پانی ڈالنے سے وولٹیج گرتا ہے۔

> 💁 آپ یہ کوڈ یہاں تلاش کر سکتے ہیں: [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) فولڈر۔

😀 آپ کا مٹی کی نمی کے سینسر کا پروگرام کامیاب رہا۔!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->