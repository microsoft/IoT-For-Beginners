# متن میں تقریر — ورچوئل IoT ڈیوائس

سبق کے اس حصے میں، آپ تقریر کی سروس کا استعمال کرتے ہوئے اپنے مائیکروفون سے ریکارڈ کی گئی تقریر کو متن میں تبدیل کرنے کے لیے کوڈ لکھیں گے۔

## تقریر کو متن میں تبدیل کریں

Windows، Linux اور macOS پر، تقریر کی سروسز کا Python SDK آپ کے مائیکروفون کو سننے اور پائی جانے والی تقریر کو متن میں تبدیل کرنے کے لیے استعمال کیا جا سکتا ہے۔ یہ مسلسل سنتا رہے گا، آڈیو کی سطح کا پتا لگائے گا اور آڈیو کی سطح کم ہونے پر، مثلاً تقریر کے ایک حصے کے اختتام پر، تقریر کو متن میں تبدیل کرنے کے لیے بھیجے گا۔

### کام — تقریر کو متن میں تبدیل کریں

1. اپنے کمپیوٹر پر ایک فولڈر میں Python کی نئی ایپ بنائیں جس کا نام `smart-timer` جس میں ایک ہی فائل ہو جس کا نام `app.py` اور Python کا ورچوئل ماحول ہو۔

1. تقریر کی سروسز کے لیے Pip پیکیج انسٹال کریں۔ اسے ایسے ٹرمینل سے انسٹال کرنا یقینی بنائیں جس میں ورچوئل ماحول فعال ہو۔

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ اگر آپ کو درج ذیل خرابی ملے:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > آپ کو Pip اپ ڈیٹ کرنا ہوگا۔ یہ کام درج ذیل کمانڈ سے کریں، پھر پیکیج دوبارہ انسٹال کرنے کی کوشش کریں
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. درج ذیل imports اس `app.py` فائل میں شامل کریں:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    یہ تقریر کو پہچاننے کے لیے استعمال ہونے والی کچھ کلاسز درآمد کرتا ہے۔

1. کچھ کنفیگریشن کی وضاحت کے لیے درج ذیل کوڈ شامل کریں:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    تبدیل کریں `<key>` کو اپنی تقریر کی سروس کی API کلید سے۔ تبدیل کریں `<location>` کو اس مقام سے جو آپ نے تقریر کی سروس کا وسیلہ بناتے وقت استعمال کیا تھا۔

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. تقریر کو پہچاننے والا بنانے کے لیے درج ذیل کوڈ شامل کریں:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. تقریر کو پہچاننے والا پس منظر کے تھریڈ میں چلتا ہے، آڈیو سنتا ہے اور اس میں موجود تقریر کو متن میں تبدیل کرتا ہے۔ آپ callback فنکشن کے ذریعے متن حاصل کر سکتے ہیں—یہ ایسا فنکشن ہے جسے آپ خود متعین کرکے شناخت کنندہ کو دیتے ہیں۔ ہر بار تقریر کا پتا چلنے پر callback کو بلایا جاتا ہے۔ callback متعین کرنے اور اسے شناخت کنندہ کو دینے کے لیے درج ذیل کوڈ شامل کریں، اور متن پر کارروائی کرنے اور اسے کنسول پر لکھنے کے لیے ایک فنکشن بھی متعین کریں:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. شناخت کنندہ صرف اسی وقت سننا شروع کرتا ہے جب آپ اسے واضح طور پر شروع کرتے ہیں۔ شناخت شروع کرنے کے لیے درج ذیل کوڈ شامل کریں۔ یہ پس منظر میں چلتا ہے، اس لیے ایپلیکیشن کو چلتا رکھنے کے لیے آپ کی ایپلیکیشن میں ایک لامتناہی لوپ بھی ہونا چاہیے جو کچھ دیر رکے۔

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. یہ ایپ چلائیں۔ اپنے مائیکروفون میں بولیں، اور متن میں تبدیل کی گئی آڈیو کنسول پر ظاہر ہوگی۔

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    مختلف قسم کے جملے آزمائیں، بشمول ایسے جملے جن میں الفاظ کی آواز ایک جیسی ہو مگر معنی مختلف ہوں۔ مثال کے طور پر، اگر آپ انگریزی میں بول رہے ہیں تو کہیں: 'I want to buy two bananas and an apple too'، اور دیکھیں کہ یہ الفاظ کے صرف تلفظ کے بجائے سیاق و سباق کی بنیاد پر درست to، two اور too استعمال کرتا ہے۔

> 💁 آپ یہ کوڈ [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) فولڈر میں تلاش کر سکتے ہیں۔

😀 آپ کا تقریر کو متن میں تبدیل کرنے والا پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->