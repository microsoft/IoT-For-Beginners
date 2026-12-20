# IoT Edge پر مبنی تصویری درجہ بند کنندہ استعمال کرکے تصویر کی درجہ بندی کریں - ورچوئل IoT ہارڈویئر اور Raspberry Pi

اس سبق کے اس حصے میں، آپ IoT Edge ڈیوائس پر چلنے والا تصویری درجہ بند کنندہ استعمال کریں گے۔

## IoT Edge درجہ بند کنندہ استعمال کریں

IoT ڈیوائس کو IoT Edge تصویری درجہ بند کنندہ استعمال کرنے کے لیے دوبارہ ترتیب دیا جا سکتا ہے۔ تصویری درجہ بند کنندہ کا URL ہے `http://<IP address or name>/image`، جس میں `<IP address or name>` کی جگہ IoT Edge چلانے والے کمپیوٹر کا IP ایڈریس یا میزبان نام درج کریں۔

Custom Vision کی Python لائبریری صرف کلاؤڈ پر میزبانی کیے گئے ماڈلز کے ساتھ کام کرتی ہے، IoT Edge پر میزبانی کیے گئے ماڈلز کے ساتھ نہیں۔ اس کا مطلب ہے کہ درجہ بند کنندہ کو کال کرنے کے لیے آپ کو REST API استعمال کرنا ہوگا۔

### کام - IoT Edge درجہ بند کنندہ استعمال کریں

1. کھولیں `fruit-quality-detector` پروجیکٹ کو VS Code میں، اگر وہ پہلے سے کھلا نہ ہو۔ اگر آپ ورچوئل IoT ڈیوائس استعمال کر رہے ہیں، تو یقینی بنائیں کہ ورچوئل ماحول فعال ہے۔

1. کھولیں `app.py` فائل، اور `azure.cognitiveservices.vision.customvision.prediction` اور `msrest.authentication`.

1. فائل کے شروع میں درج ذیل import شامل کریں:

    ```python
    import requests
    ```

1. تصویر کو فائل میں محفوظ کرنے کے بعد کا تمام کوڈ حذف کریں، `image_file.write(image.read())` سے لے کر فائل کے آخر تک۔

1. فائل کے آخر میں درج ذیل کوڈ شامل کریں:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    تبدیل کریں `<URL>` اپنے درجہ بند کنندہ کے URL سے۔

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. اپنا کوڈ چلائیں، کیمرے کو کچھ پھلوں، پھلوں کی مناسب تصویری ترتیب، یا ویب کیم پر نظر آنے والے پھلوں کی طرف رکھیں، اگر آپ ورچوئل IoT ہارڈویئر استعمال کر رہے ہیں۔ آپ کو کنسول میں یہ نتیجہ نظر آئے گا:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 آپ کو یہ کوڈ یہاں ملے گا: [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) یا [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) فولڈر میں۔

😀 آپ کا پھلوں کے معیار کی درجہ بندی کرنے والا پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->