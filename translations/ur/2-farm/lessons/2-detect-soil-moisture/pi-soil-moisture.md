# مٹی کی نمی ناپیں - Raspberry Pi

سبق کے اس حصے میں، آپ اپنے Raspberry Pi کے ساتھ مٹی کی نمی کا ایک کیپیسیٹو سینسر لگائیں گے اور اس سے قدریں پڑھیں گے۔

## ہارڈویئر

Raspberry Pi کے لیے مٹی کی نمی کا ایک کیپیسیٹو سینسر درکار ہے۔

آپ جو سینسر استعمال کریں گے وہ ایک [مٹی کی نمی کا کیپیسیٹو سینسر](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)ہے، جو مٹی کی گنجائش (کیپیسیٹینس) کا پتا لگا کر مٹی کی نمی ناپتا ہے؛ یہ خاصیت مٹی کی نمی کے ساتھ بدلتی ہے۔ مٹی کی نمی بڑھنے پر وولٹیج کم ہو جاتا ہے۔

یہ ایک اینالاگ سینسر ہے، اس لیے یہ اینالاگ پن استعمال کرتا ہے۔ Pi کے Grove Base Hat میں موجود 10-bit ADC وولٹیج کو 1-1,023 کے ڈیجیٹل سگنل میں تبدیل کرتا ہے۔ پھر یہ سگنل Pi کے GPIO پنوں کے ذریعے I<sup>2</sup>C کے ذریعے بھیجا جاتا ہے۔

### مٹی کی نمی کا سینسر جوڑیں

Grove مٹی کی نمی کے سینسر کو Raspberry Pi سے جوڑا جا سکتا ہے۔

#### کام — مٹی کی نمی کا سینسر جوڑیں

مٹی کی نمی کا سینسر جوڑیں۔

![Grove مٹی کی نمی کا سینسر](../../../../../translated_images/ur/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Grove کیبل کا ایک سرا مٹی کی نمی کے سینسر کے ساکٹ میں لگائیں۔ یہ صرف ایک ہی رخ سے لگے گا۔

1. Raspberry Pi بند ہونے کی حالت میں، Grove کیبل کا دوسرا سرا Pi سے منسلک Grove Base Hat کے اس اینالاگ ساکٹ میں لگائیں جس پر **A0** کا نشان ہے۔ یہ ساکٹ GPIO پنوں کے ساتھ والی ساکٹوں کی قطار میں دائیں طرف سے دوسرا ہے۔

![Grove مٹی کی نمی کا سینسر A0 ساکٹ سے منسلک](../../../../../translated_images/ur/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. مٹی کی نمی کا سینسر مٹی میں لگائیں۔ اس پر ’زیادہ سے زیادہ لگانے کی حد‘ کی ایک سفید لکیر بنی ہے۔ سینسر کو اس لکیر تک، مگر اس سے آگے نہیں، مٹی میں داخل کریں۔

![مٹی میں لگا ہوا Grove مٹی کی نمی کا سینسر](../../../../../translated_images/ur/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## مٹی کی نمی کے سینسر کو پروگرام کریں

اب Raspberry Pi کو منسلک مٹی کی نمی کے سینسر کے استعمال کے لیے پروگرام کیا جا سکتا ہے۔

### کام — مٹی کی نمی کے سینسر کو پروگرام کریں

ڈیوائس کو پروگرام کریں۔

1. Pi کو آن کریں اور اس کے بوٹ ہونے کا انتظار کریں

1. VS Code کو براہِ راست Pi پر کھولیں، یا Remote SSH ایکسٹینشن کے ذریعے منسلک ہوں۔

    > ⚠️ اگر ضرورت ہو تو آپ [nightlight کے سبق 1 میں VS Code ترتیب دینے اور شروع کرنے کی ہدایات دیکھ سکتے ہیں](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. ٹرمینل سے، `pi` صارف کے ہوم ڈائریکٹری میں `soil-moisture-sensor`. اس فولڈر میں `app.py`.

1. VS Code میں یہ فولڈر کھولیں

1. درج ذیل کوڈ `app.py` فائل میں شامل کریں تاکہ مطلوبہ لائبریریاں درآمد کی جا سکیں:

    ```python
    import time
    from grove.adc import ADC
    ```

    یہ `import time` اسٹیٹمنٹ `time` ماڈیول درآمد کرتا ہے، جسے اس اسائنمنٹ میں بعد میں استعمال کیا جائے گا۔

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. اس کے نیچے درج ذیل کوڈ شامل کریں تاکہ `ADC` کلاس کی ایک مثال بنائی جا سکے:

    ```python
    adc = ADC()
    ```

1. ایک لامتناہی لوپ شامل کریں جو A0 پن پر اس ADC سے ڈیٹا پڑھے اور نتیجہ کنسول پر لکھے۔ اس لوپ میں ہر بار ڈیٹا پڑھنے کے بعد 10 سیکنڈ کا وقفہ بھی رکھا جا سکتا ہے۔

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Python ایپ چلائیں۔ آپ دیکھیں گے کہ مٹی کی نمی کی پیمائشیں کنسول پر لکھی جا رہی ہیں۔ مٹی میں تھوڑا پانی ڈالیں، یا سینسر کو مٹی سے نکالیں، اور قدر میں تبدیلی دیکھیں۔

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    اوپر دیے گئے نمونہ آؤٹ پٹ میں، آپ دیکھ سکتے ہیں کہ پانی ڈالنے سے وولٹیج کم ہو جاتا ہے۔

> 💁 آپ یہ کوڈ [کوڈ/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) فولڈر میں تلاش کر سکتے ہیں۔

😀 آپ کا مٹی کی نمی کے سینسر کا پروگرام کامیابی سے مکمل ہو گیا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->