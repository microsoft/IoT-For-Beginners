# تصویر لیں - ورچوئل IoT ہارڈویئر

اس سبق کے اس حصے میں، آپ اپنے ورچوئل IoT ڈیوائس میں کیمرہ سینسر شامل کریں گے اور اس سے تصاویر پڑھیں گے۔

## ہارڈویئر

ورچوئل IoT ڈیوائس ایک نقلی کیمرہ استعمال کرے گا جو فائلوں یا آپ کے ویب کیم سے تصاویر بھیجتا ہے۔

### CounterFit میں کیمرہ شامل کریں

ورچوئل کیمرہ استعمال کرنے کے لیے، آپ کو CounterFit ایپ میں ایک کیمرہ شامل کرنا ہوگا۔

#### کام - CounterFit میں کیمرہ شامل کریں

CounterFit ایپ میں کیمرہ شامل کریں۔

1. اپنے کمپیوٹر پر ایک فولڈر میں نئی Python ایپ بنائیں، جس کا نام `fruit-quality-detector` ہو، اور اس میں ایک فائل بنائیں جس کا نام `app.py` ہو۔ ساتھ ہی Python ورچوئل ماحول بنائیں اور CounterFit کے pip پیکیجز شامل کریں۔

    > ⚠️ ضرورت پڑنے پر آپ [سبق 1 میں CounterFit Python پروجیکٹ بنانے اور سیٹ اپ کرنے کی ہدایات دیکھ سکتے ہیں](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. ایک اضافی Pip پیکیج انسٹال کریں تاکہ ایسا CounterFit shim نصب ہو سکے جو [Picamera Pip پیکیج](https://pypi.org/project/picamera/)کی نقل کرکے کیمرہ سینسرز سے بات کر سکے۔ اسے ورچوئل ماحول فعال کرکے ٹرمینل سے انسٹال کریں۔

    ```sh
    pip install counterfit-shims-picamera
    ```

1. یقینی بنائیں کہ CounterFit ویب ایپ چل رہی ہے

1. کیمرہ بنائیں:

    1. میں *سینسر بنائیں* خانے میں، *سینسرز* پینل میں، *سینسر کی قسم* والا خانہ کھولیں اور *کیمرہ*.

    1. کو *نام* رکھیں `Picamera`

    1. منتخب کریں **شامل کریں** کیمرہ بنانے کے لیے بٹن

    ![کیمرے کی ترتیبات](../../../../../translated_images/ur/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    کیمرہ بن جائے گا اور سینسرز کی فہرست میں نظر آئے گا۔

    ![بنایا گیا کیمرہ](../../../../../translated_images/ur/counterfit-camera.001ec52194c8ee5d.webp)

## کیمرے کو پروگرام کریں

اب ورچوئل IoT ڈیوائس کو ورچوئل کیمرہ استعمال کرنے کے لیے پروگرام کیا جا سکتا ہے۔

### کام - کیمرے کو پروگرام کریں

ڈیوائس کو پروگرام کریں۔

1. یقینی بنائیں کہ `fruit-quality-detector` ایپ VS Code میں کھلی ہوئی ہے

1. کھولیں `app.py` فائل

1. ایپ کو CounterFit سے منسلک کرنے کے لیے درج ذیل کوڈ `app.py` کے شروع میں شامل کریں:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. درج ذیل کوڈ اپنی `app.py` فائل میں شامل کریں:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    یہ کوڈ کچھ درکار لائبریریاں درآمد کرتا ہے، جن میں `PiCamera` کلاس بھی شامل ہے جو counterfit_shims_picamera لائبریری سے ہے۔

1. کیمرہ شروع کرنے کے لیے اس کے نیچے درج ذیل کوڈ شامل کریں:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    یہ کوڈ ایک PiCamera آبجیکٹ بناتا ہے اور ریزولوشن 640x480 مقرر کرتا ہے۔ اگرچہ زیادہ ریزولوشن بھی معاون ہیں، لیکن امیج کلاسیفائر اس سے بہت چھوٹی تصاویر پر کام کرتا ہے (227x227) لہٰذا بڑی تصاویر لینے اور بھیجنے کی ضرورت نہیں ہے۔

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. تصویر کو بائنری ڈیٹا کے طور پر حاصل کرنے کے لیے اس کے نیچے درج ذیل کوڈ شامل کریں:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    یہ کوڈ ایک `BytesIO` آبجیکٹ بناتا ہے جس میں بائنری ڈیٹا محفوظ ہوتا ہے۔ تصویر کیمرے سے JPEG فائل کے طور پر پڑھی جاتی ہے اور اس آبجیکٹ میں محفوظ کی جاتی ہے۔ اس آبجیکٹ میں ایک پوزیشن انڈیکیٹر ہوتا ہے، جو بتاتا ہے کہ ڈیٹا میں موجودہ مقام کہاں ہے تاکہ ضرورت پڑنے پر آخر میں مزید ڈیٹا لکھا جا سکے۔ اسی لیے `image.seek(0)` لائن اس مقام کو دوبارہ شروع پر لے جاتی ہے تاکہ بعد میں تمام ڈیٹا پڑھا جا سکے۔

1. اس کے نیچے، تصویر کو فائل میں محفوظ کرنے کے لیے درج ذیل شامل کریں:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    یہ کوڈ ایک فائل کھولتا ہے جس کا نام `image.jpg` ہے، اسے لکھنے کے لیے کھولتا ہے، پھر `BytesIO` آبجیکٹ سے تمام ڈیٹا پڑھ کر فائل میں لکھتا ہے۔

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. CounterFit میں کیمرے سے لی جانے والی تصویر ترتیب دیں۔ آپ *ماخذ* کو *فائل*, پر سیٹ کرکے پھر تصویر کی فائل اپ لوڈ کر سکتے ہیں، یا *ماخذ* کو *ویب کیم*, پر سیٹ کر سکتے ہیں، جس سے آپ کے ویب کیم سے تصاویر لی جائیں گی۔ تصویر منتخب کرنے یا اپنا ویب کیم منتخب کرنے کے بعد **سیٹ** بٹن ضرور دبائیں۔

    ![CounterFit میں تصویر کے ماخذ کے طور پر ایک فائل منتخب ہے، اور ویب کیم کی پیش منظر تصویر میں ایک شخص کیلا پکڑے ہوئے دکھائی دے رہا ہے](../../../../../translated_images/ur/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. ایک تصویر لی جائے گی اور موجودہ فولڈر میں `image.jpg` کے نام سے محفوظ ہوگی۔ آپ کو یہ فائل VS Code ایکسپلورر میں نظر آئے گی۔ تصویر دیکھنے کے لیے فائل منتخب کریں۔ اگر اسے گھمانے کی ضرورت ہو تو `camera.rotation = 0` لائن کو حسبِ ضرورت اپ ڈیٹ کریں اور دوبارہ تصویر لیں۔

> 💁 آپ یہ کوڈ [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) فولڈر میں تلاش کر سکتے ہیں۔

😀 آپ کا کیمرہ پروگرام کامیابی سے مکمل ہوگیا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->