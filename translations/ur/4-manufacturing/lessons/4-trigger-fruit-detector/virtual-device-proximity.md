# قربت کا پتہ لگائیں - ورچوئل IoT ہارڈویئر

سبق کے اس حصے میں، آپ اپنے ورچوئل IoT آلے میں قربت کا سینسر شامل کریں گے اور اس سے فاصلہ معلوم کریں گے۔

## ہارڈویئر

ورچوئل IoT آلہ ایک نقلی فاصلے کے سینسر کا استعمال کرے گا۔

حقیقی IoT آلے میں، فاصلے کا پتہ لگانے کے لیے آپ لیزر رینجنگ ماڈیول والا سینسر استعمال کریں گے۔

### فاصلے کا سینسر CounterFit میں شامل کریں

ورچوئل فاصلے کا سینسر استعمال کرنے کے لیے، آپ کو CounterFit ایپ میں ایک سینسر شامل کرنا ہوگا

#### کام - فاصلے کا سینسر CounterFit میں شامل کریں

فاصلے کا سینسر CounterFit ایپ میں شامل کریں۔

1. کھولیں `fruit-quality-detector` کو VS Code میں، اور یقینی بنائیں کہ ورچوئل ماحول فعال ہے۔

1. ایک اضافی Pip پیکیج انسٹال کریں تاکہ CounterFit shim انسٹال ہو سکے، جو فاصلے کے سینسرز سے بات کر سکتا ہے اور [rpi-vl53l0x Pip package](https://pypi.org/project/rpi-vl53l0x/)کی نقالی کرتا ہے؛ یہ ایک Python پیکیج ہے جو [VL53L0X time-of-flight distance sensor](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/)کے ساتھ تعامل کرتا ہے۔ یقینی بنائیں کہ اسے ایسے ٹرمینل سے انسٹال کر رہے ہیں جہاں ورچوئل ماحول فعال ہو۔

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. یقینی بنائیں کہ CounterFit ویب ایپ چل رہی ہے

1. فاصلے کا سینسر بنائیں:

    1. میں *سینسر بنائیں* کے خانے میں، *سینسرز* پین میں، *سینسر کی قسم* والے خانے کو کھولیں اور *فاصلہ*.

    1. کو *اکائیاں* ہی رہنے دیں `Millimeter`

    1. یہ سینسر ایک I<sup>2</sup>C سینسر ہے، اس لیے پتے کو `0x29`پر سیٹ کریں۔ اگر آپ نے حقیقی VL53L0X سینسر استعمال کیا ہوتا تو اس کا پتہ پہلے سے اسی پر مقرر ہوتا۔

    1. منتخب کریں **شامل کریں** فاصلے کا سینسر بنانے کے لیے بٹن

    ![فاصلے کے سینسر کی ترتیبات](../../../../../translated_images/ur/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    فاصلے کا سینسر بن جائے گا اور سینسرز کی فہرست میں ظاہر ہوگا۔

    ![بنایا گیا فاصلے کا سینسر](../../../../../translated_images/ur/counterfit-distance-sensor.079eefeeea0b68af.webp)

## فاصلے کے سینسر کو پروگرام کریں

اب ورچوئل IoT آلے کو نقلی فاصلے کے سینسر کے استعمال کے لیے پروگرام کیا جا سکتا ہے۔

### کام - ٹائم آف فلائٹ سینسر کو پروگرام کریں

1. میں ایک نئی فائل بنائیں `fruit-quality-detector` پروجیکٹ میں جس کا نام `distance-sensor.py`.

    > 💁 متعدد IoT آلات کی نقالی کرنے کا آسان طریقہ یہ ہے کہ ہر آلے کے لیے الگ Python فائل بنائیں، پھر انہیں بیک وقت چلائیں۔

1. درج ذیل کوڈ کے ذریعے CounterFit سے کنکشن شروع کریں:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. اس کے نیچے درج ذیل کوڈ شامل کریں:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    یہ VL53L0X ٹائم آف فلائٹ سینسر کے لیے سینسر لائبریری shim درآمد کرتا ہے۔

1. اس کے نیچے، سینسر تک رسائی کے لیے درج ذیل کوڈ شامل کریں:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    یہ کوڈ فاصلے کا سینسر متعین کرتا ہے، پھر سینسر شروع کرتا ہے۔

1. آخر میں، فاصلے پڑھنے کے لیے ایک لامتناہی لوپ شامل کریں:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    یہ کوڈ سینسر سے قدر پڑھنے کے لیے تیار ہونے تک انتظار کرتا ہے، پھر اسے کنسول پر دکھاتا ہے۔

1. یہ کوڈ چلائیں۔

    > 💁 یاد رکھیں کہ اس فائل کا نام `distance-sensor.py`! یقینی بنائیں کہ اسے Python کے ذریعے چلائیں، `app.py`.

1. آپ کو کنسول میں فاصلے کی پیمائشیں دکھائی دیں گی۔ اس قدر کو تبدیل ہوتا دیکھنے کے لیے CounterFit میں قدر تبدیل کریں، یا بے ترتیب قدریں استعمال کریں۔

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 آپ یہ کوڈ یہاں تلاش کر سکتے ہیں: [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) فولڈر۔

😀 آپ کا قربت کے سینسر کا پروگرام کامیابی سے چل گیا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->