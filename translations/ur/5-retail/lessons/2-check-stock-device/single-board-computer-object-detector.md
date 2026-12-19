# اپنے IoT آلے سے آبجیکٹ ڈیٹیکٹر چلائیں - ورچوئل IoT ہارڈویئر اور Raspberry Pi

اپنا آبجیکٹ ڈیٹیکٹر شائع کرنے کے بعد، اسے اپنے IoT آلے سے استعمال کیا جا سکتا ہے۔

## امیج کلاسیفائر پروجیکٹ کاپی کریں

آپ کے اسٹاک ڈیٹیکٹر کا زیادہ تر حصہ اسی امیج کلاسیفائر جیسا ہے جو آپ نے پچھلے سبق میں بنایا تھا۔

### کام - امیج کلاسیفائر پروجیکٹ کاپی کریں

1. ایک فولڈر بنائیں جس کا نام `stock-counter` رکھیں۔ اگر آپ ورچوئل IoT آلہ استعمال کر رہے ہیں تو یہ فولڈر اپنے کمپیوٹر پر بنائیں، ورنہ اپنے Raspberry Pi پر۔ ورچوئل IoT آلہ استعمال کرنے کی صورت میں ورچوئل ماحول ترتیب دینا یقینی بنائیں۔

1. کیمرے کا ہارڈویئر سیٹ اپ کریں۔

    * اگر آپ Raspberry Pi استعمال کر رہے ہیں تو آپ کو PiCamera لگانا ہوگا۔ آپ کیمرے کو ایک ہی جگہ پر بھی جما سکتے ہیں، مثلاً اس کیبل کو کسی ڈبے یا کین پر لٹکا کر، یا دو طرفہ ٹیپ سے کیمرہ کسی ڈبے پر لگا کر۔
    * اگر آپ ورچوئل IoT آلہ استعمال کر رہے ہیں تو آپ کو CounterFit اور CounterFit PyCamera shim انسٹال کرنا ہوگا۔ اگر آپ ساکن تصاویر استعمال کرنے والے ہیں تو کچھ ایسی تصاویر لیں جو آپ کے آبجیکٹ ڈیٹیکٹر نے پہلے نہ دیکھی ہوں۔ اگر آپ ویب کیم استعمال کرنے والے ہیں تو یقینی بنائیں کہ اسے اس طرح رکھا گیا ہے کہ وہ اس اسٹاک کو دیکھ سکے جس کا آپ پتا لگا رہے ہیں۔

1. ان مراحل کو دہرائیں جو [مینوفیکچرنگ پروجیکٹ کے سبق 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) میں کیمرے سے تصاویر لینے کے لیے دیے گئے ہیں۔

1. ان مراحل کو دہرائیں جو [مینوفیکچرنگ پروجیکٹ کے سبق 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) میں امیج کلاسیفائر چلانے کے لیے دیے گئے ہیں۔ اس کوڈ کا زیادہ تر حصہ آبجیکٹس کا پتا لگانے کے لیے دوبارہ استعمال ہوگا۔

## کلاسیفائر کے کوڈ کو امیج ڈیٹیکٹر کے کوڈ میں تبدیل کریں

تصاویر کی درجہ بندی کے لیے آپ نے جو کوڈ استعمال کیا، وہ آبجیکٹس کا پتا لگانے والے کوڈ سے بہت ملتا جلتا ہے۔ بنیادی فرق Custom Vision SDK پر کال کیے جانے والے طریقے اور کال کے نتائج میں ہے۔

### کام - کلاسیفائر کے کوڈ کو امیج ڈیٹیکٹر کے کوڈ میں تبدیل کریں

1. کوڈ کی وہ تین سطریں حذف کریں جو تصویر کی درجہ بندی کرتی ہیں اور پیش گوئیوں کو پراسیس کرتی ہیں:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    یہ تین سطریں ہٹا دیں۔

1. تصویر میں آبجیکٹس کا پتا لگانے کے لیے درج ذیل کوڈ شامل کریں:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    یہ کوڈ آبجیکٹ ڈیٹیکٹر چلانے کے لیے پیش گوئی کرنے والے پر `detect_image` طریقہ استعمال کرتا ہے۔ اس کے بعد یہ ان تمام پیش گوئیوں کو جمع کرتا ہے جن کا امکان مقررہ حد سے زیادہ ہو، اور انہیں کنسول پر دکھاتا ہے۔

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. یہ کوڈ چلائیں؛ یہ ایک تصویر لے کر اسے آبجیکٹ ڈیٹیکٹر کو بھیجے گا اور پتا لگائے گئے آبجیکٹس دکھائے گا۔ اگر آپ ورچوئل IoT آلہ استعمال کر رہے ہیں تو یقینی بنائیں کہ CounterFit میں مناسب تصویر سیٹ کی گئی ہے یا ہمارا ویب کیم منتخب ہے۔ اگر آپ Raspberry Pi استعمال کر رہے ہیں تو یقینی بنائیں کہ آپ کا کیمرہ شیلف پر موجود آبجیکٹس کی طرف ہو۔

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 ممکن ہے آپ کو `threshold` کی قدر اپنی تصاویر کے لیے موزوں مقدار پر سیٹ کرنا پڑے۔

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ur/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 آپ یہ کوڈ اس فولڈر میں تلاش کر سکتے ہیں: [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) یا [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) فولڈر۔

😀 آپ کا اسٹاک کاؤنٹر پروگرام کامیابی سے چل گیا!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->