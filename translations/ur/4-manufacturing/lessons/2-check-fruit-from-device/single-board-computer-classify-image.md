# تصویر کی درجہ بندی کریں - ورچوئل IoT ہارڈویئر اور Raspberry Pi

اس سبق کے اس حصے میں، آپ کیمرے سے لی گئی تصویر کو Custom Vision سروس پر بھیجیں گے تاکہ اس کی درجہ بندی کی جا سکے۔

## تصاویر کو Custom Vision پر بھیجیں

Custom Vision سروس میں ایک Python SDK ہے جسے آپ تصاویر کی درجہ بندی کے لیے استعمال کر سکتے ہیں۔

### کام - تصاویر کو Custom Vision پر بھیجیں

1. کھولیں `fruit-quality-detector` فولڈر کو VS Code میں۔ اگر آپ ورچوئل IoT ڈیوائس استعمال کر رہے ہیں، تو یقینی بنائیں کہ ٹرمینل میں ورچوئل ماحول چل رہا ہے۔

1. تصاویر کو Custom Vision پر بھیجنے کے لیے Python SDK ایک Pip پیکیج کے طور پر دستیاب ہے۔ اسے درج ذیل کمانڈ سے انسٹال کریں:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. فائل کے شروع میں درج ذیل import بیانات شامل کریں `app.py` فائل میں:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    اس سے Custom Vision لائبریریوں کے کچھ ماڈیولز شامل ہوتے ہیں: ایک prediction key کے ساتھ تصدیق کے لیے، اور دوسرا prediction client کلاس فراہم کرنے کے لیے جو Custom Vision کو کال کر سکتی ہے۔

1. فائل کے آخر میں درج ذیل کوڈ شامل کریں:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    اسے `<prediction_url>` سے بدلیں، یہ وہ URL ہے جسے آپ نے اس سبق میں پہلے *Prediction URL* ڈائیلاگ سے نقل کیا تھا۔ اسے `<prediction key>` سے بدلیں، یہ وہ prediction key ہے جسے آپ نے اسی ڈائیلاگ سے نقل کیا تھا۔

1. وہ prediction URL جو *Prediction URL* ڈائیلاگ نے فراہم کیا تھا، براہِ راست REST endpoint کو کال کرنے کے لیے بنایا گیا ہے۔ Python SDK میں اس URL کے حصے مختلف جگہوں پر استعمال ہوتے ہیں۔ اس URL کو مطلوبہ حصوں میں تقسیم کرنے کے لیے درج ذیل کوڈ شامل کریں:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    یہ URL کو تقسیم کرتا ہے اور `https://<location>.api.cognitive.microsoft.com`کا endpoint، پروجیکٹ ID، اور شائع شدہ iteration کا نام نکالتا ہے۔

1. درج ذیل کوڈ سے prediction انجام دینے کے لیے ایک predictor آبجیکٹ بنائیں:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    یہ `prediction_credentials` prediction key کو سمیٹتے ہیں۔ پھر انہیں ایک prediction client آبجیکٹ بنانے کے لیے استعمال کیا جاتا ہے جو endpoint کی طرف اشارہ کرتا ہے۔

1. درج ذیل کوڈ استعمال کرکے تصویر Custom Vision کو بھیجیں:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    یہ تصویر کو واپس شروع میں لے جاتا ہے، پھر اسے prediction client کو بھیجتا ہے۔

1. آخر میں، درج ذیل کوڈ سے نتائج دکھائیں:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    یہ لوپ واپس کی گئی تمام پیش گوئیوں سے گزرے گا اور انہیں ٹرمینل پر دکھائے گا۔ واپس کیے گئے امکانات اعشاری اعداد ہیں، 0 سے 1 تک؛ 0 کا مطلب ہے کہ ٹیگ سے مطابقت کا امکان 0% ہے، اور 1 کا مطلب ہے کہ امکان 100% ہے۔

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. اپنا کوڈ چلائیں، اور کیمرے کا رخ کچھ پھلوں یا مناسب تصویری مجموعے کی طرف رکھیں، یا اگر ورچوئل IoT ہارڈویئر استعمال کر رہے ہیں تو ویب کیم پر نظر آنے والے پھلوں کی طرف۔ آپ کو کنسول میں یہ نتیجہ دکھائی دے گا:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    آپ لی گئی تصویر اور یہ قدریں **Predictions** ٹیب میں Custom Vision پر دیکھ سکیں گے۔

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ur/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> آپ کو یہ کوڈ یہاں مل سکتا ہے: [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) یا [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) فولڈر میں۔

😀 آپ کا پھلوں کے معیار کی درجہ بندی کرنے والا پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->