# تصویر لیں - Raspberry Pi

سبق کے اس حصے میں، آپ اپنے Raspberry Pi میں ایک کیمرا سینسر شامل کریں گے اور اس سے تصاویر پڑھیں گے۔

## ہارڈویئر

Raspberry Pi کے لیے ایک کیمرا درکار ہے۔

آپ جو کیمرا استعمال کریں گے وہ ہے [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/)یہ کیمرا Raspberry Pi کے ساتھ کام کرنے کے لیے بنایا گیا ہے اور Pi پر ایک مخصوص کنیکٹر کے ذریعے منسلک ہوتا ہے۔

> 💁 یہ کیمرا استعمال کرتا ہے [Camera Serial Interface، جو Mobile Industry Processor Interface Alliance کا ایک پروٹوکول ہے](https://wikipedia.org/wiki/Camera_Serial_Interface)کہلاتا ہے، یہ تصاویر بھیجنے کے لیے ایک مخصوص پروٹوکول ہے

## کیمرا منسلک کریں

کیمرا ایک ربن کیبل کے ذریعے Raspberry Pi سے منسلک کیا جا سکتا ہے۔

### کام - کیمرا منسلک کریں

![ایک Raspberry Pi کیمرا](../../../../../translated_images/ur/pi-camera-module.4278753c31bd6e75.webp)

1. Pi کو بند کریں۔

1. کیمرا کے ساتھ آنے والی ربن کیبل کو کیمرے سے منسلک کریں۔ ایسا کرنے کے لیے، ہولڈر میں موجود سیاہ پلاسٹک کلپ کو آہستہ سے کھینچیں تاکہ وہ تھوڑا سا باہر آ جائے، پھر کیبل کو ساکٹ میں اس طرح داخل کریں کہ نیلی طرف لینس سے دور اور دھاتی پنوں والی پٹیاں لینس کی طرف ہوں۔ کیبل پوری طرح اندر جانے کے بعد، سیاہ پلاسٹک کلپ کو واپس اپنی جگہ پر دھکیل دیں۔

    آپ کلپ کھولنے اور کیبل داخل کرنے کا اینیمیشن اس دستاویزات میں دیکھ سکتے ہیں: [Raspberry Pi کے کیمرا ماڈیول کے ساتھ شروعات کرنے کی دستاویزات](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![کیمرا ماڈیول میں داخل کی گئی ربن کیبل](../../../../../translated_images/ur/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Grove Base Hat کو Pi سے ہٹا دیں۔

1. ربن کیبل کو Grove Base Hat کے کیمرا سلاٹ سے گزاریں۔ یقینی بنائیں کہ کیبل کی نیلی طرف انالوگ پورٹس کی طرف ہو، جن پر یہ لیبل درج ہیں **A0**, **A1** وغیرہ۔

    ![Grove Base Hat سے گزرتی ہوئی ربن کیبل](../../../../../translated_images/ur/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. ربن کیبل کو Pi کے کیمرا پورٹ میں داخل کریں۔ ایک بار پھر، سیاہ پلاسٹک کلپ کو اوپر کھینچیں، کیبل داخل کریں، پھر کلپ کو واپس نیچے دھکیل دیں۔ کیبل کی نیلی طرف USB اور ایتھرنیٹ پورٹس کی طرف ہونی چاہیے۔

    ![Pi کے کیمرا ساکٹ سے منسلک ربن کیبل](../../../../../translated_images/ur/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Grove Base Hat دوبارہ لگائیں

## کیمرا پروگرام کریں

اب Raspberry Pi کو کیمرا استعمال کرنے کے لیے پروگرام کیا جا سکتا ہے، اس کے لیے [PiCamera](https://pypi.org/project/picamera/) Python لائبریری استعمال کریں۔

### کام - لیگیسی کیمرا موڈ فعال کریں

بدقسمتی سے، Raspberry Pi OS Bullseye کے اجرا کے ساتھ OS میں شامل کیمرا سافٹ ویئر تبدیل ہو گیا، جس کا مطلب ہے کہ اب PiCamera طے شدہ طور پر کام نہیں کرتا۔ اس کے متبادل پر کام جاری ہے، جسے PiCamera2 کہتے ہیں، لیکن یہ ابھی استعمال کے لیے تیار نہیں ہے۔

فی الحال، آپ PiCamera کو کام کرنے دینے کے لیے اپنے Pi کو لیگیسی کیمرا موڈ میں سیٹ کر سکتے ہیں۔ کیمرا ساکٹ بھی طے شدہ طور پر غیر فعال ہوتا ہے، لیکن لیگیسی کیمرا سافٹ ویئر آن کرنے سے ساکٹ خودکار طور پر فعال ہو جاتا ہے۔

1. Pi کو آن کریں اور اس کے بوٹ ہونے کا انتظار کریں

1. VS Code چلائیں، یا تو براہِ راست Pi پر، یا Remote SSH ایکسٹینشن کے ذریعے منسلک ہو کر۔

1. اپنے ٹرمینل میں درج ذیل کمانڈز چلائیں:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    اس سے لیگیسی کیمرا سافٹ ویئر فعال کرنے کی ایک ترتیب بدلے گی، پھر Pi دوبارہ شروع ہو گا تاکہ یہ ترتیب مؤثر ہو جائے۔

1. Pi کے دوبارہ شروع ہونے کا انتظار کریں، پھر VS Code دوبارہ چلائیں۔

### کام - کیمرا پروگرام کریں

ڈیوائس کو پروگرام کریں۔

1. ٹرمینل سے، ایک نیا فولڈر بنائیں `pi` صارف کی ہوم ڈائریکٹری میں، جس کا نام ہو `fruit-quality-detector`۔ اس فولڈر میں ایک فائل بنائیں جس کا نام ہو `app.py`.

1. اس فولڈر کو VS Code میں کھولیں

1. کیمرا استعمال کرنے کے لیے، آپ PiCamera Python لائبریری استعمال کر سکتے ہیں۔ اسے انسٹال کرنے کے لیے درج ذیل کمانڈ سے Pip پیکیج انسٹال کریں:

    ```sh
    pip3 install picamera
    ```

1. اپنی `app.py` فائل میں درج ذیل کوڈ شامل کریں:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    یہ کوڈ کچھ درکار لائبریریاں درآمد کرتا ہے، جن میں `PiCamera` لائبریری بھی شامل ہے۔

1. کیمرا شروع کرنے کے لیے اس کے نیچے درج ذیل کوڈ شامل کریں:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    یہ کوڈ ایک PiCamera آبجیکٹ بناتا ہے اور ریزولوشن 640x480 پر سیٹ کرتا ہے۔ اگرچہ اس سے زیادہ ریزولوشنز بھی معاون ہیں (3280x2464 تک)، لیکن تصویری درجہ بند کرنے والا نظام بہت چھوٹی تصاویر پر کام کرتا ہے (227x227) لہٰذا بڑی تصاویر لینے اور بھیجنے کی ضرورت نہیں ہے۔

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/ur/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    کیمرا شروع ہونے میں چند سیکنڈ لیتا ہے، اس لیے `time.sleep(2)`

1. تصویر کو بائنری ڈیٹا کے طور پر حاصل کرنے کے لیے اس کے نیچے درج ذیل کوڈ شامل کریں:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    یہ کوڈ ایک `BytesIO` آبجیکٹ بناتا ہے جس میں بائنری ڈیٹا محفوظ ہوتا ہے۔ تصویر کیمرے سے JPEG فائل کے طور پر پڑھی جاتی ہے اور اس آبجیکٹ میں محفوظ کی جاتی ہے۔ اس آبجیکٹ میں ایک پوزیشن انڈیکیٹر ہوتا ہے جو بتاتا ہے کہ ڈیٹا میں موجودہ مقام کہاں ہے، تاکہ ضرورت پڑنے پر آخر میں مزید ڈیٹا لکھا جا سکے۔ لہٰذا `image.seek(0)` والی لائن اس مقام کو واپس آغاز پر لے جاتی ہے تاکہ بعد میں تمام ڈیٹا پڑھا جا سکے۔

1. اس کے نیچے، تصویر کو فائل میں محفوظ کرنے کے لیے درج ذیل شامل کریں:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    یہ کوڈ ایک فائل کھولتا ہے جس کا نام ہے `image.jpg` لکھنے کے لیے، پھر `BytesIO` آبجیکٹ سے تمام ڈیٹا پڑھ کر فائل میں لکھتا ہے۔

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. کیمرا کسی چیز کی طرف کریں اور یہ کوڈ چلائیں۔

1. ایک تصویر لی جائے گی اور موجودہ فولڈر میں `image.jpg` کے نام سے محفوظ ہو گی۔ آپ کو یہ فائل VS Code ایکسپلورر میں نظر آئے گی۔ تصویر دیکھنے کے لیے فائل منتخب کریں۔ اگر اسے گھمانے کی ضرورت ہو تو `camera.rotation = 0` لائن کو حسبِ ضرورت اپ ڈیٹ کریں اور ایک اور تصویر لیں۔

> 💁 آپ یہ کوڈ اس [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) فولڈر میں تلاش کر سکتے ہیں۔

😀 آپ کا کیمرا پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->