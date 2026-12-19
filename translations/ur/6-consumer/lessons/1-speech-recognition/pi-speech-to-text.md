# متن سے تقریر — Raspberry Pi

سبق کے اس حصے میں، آپ اسپیچ سروس استعمال کرتے ہوئے ریکارڈ شدہ آڈیو میں موجود تقریر کو متن میں تبدیل کرنے کے لیے کوڈ لکھیں گے۔

## آڈیو اسپیچ سروس کو بھیجیں

آڈیو کو REST API کے ذریعے اسپیچ سروس کو بھیجا جا سکتا ہے۔ اسپیچ سروس استعمال کرنے کے لیے، پہلے آپ کو ایک رسائی ٹوکن حاصل کرنا ہوگا، پھر REST API تک رسائی کے لیے اس ٹوکن کو استعمال کرنا ہوگا۔ یہ رسائی ٹوکن 10 منٹ بعد ختم ہو جاتے ہیں، اس لیے آپ کے کوڈ کو انہیں باقاعدگی سے حاصل کرنا چاہیے تاکہ وہ ہمیشہ تازہ ترین رہیں۔

### کام — رسائی ٹوکن حاصل کریں

1. کھولیں `smart-timer` اپنے Pi پر موجود پروجیکٹ۔

1. ہٹا دیں `play_audio` فنکشن۔ اب اس کی ضرورت نہیں، کیونکہ آپ نہیں چاہتے کہ کوئی اسمارٹ ٹائمر آپ کی کہی ہوئی بات دہرا کر سنائے۔

1. درج ذیل امپورٹ کو فائل کے شروع میں شامل کریں `app.py` فائل:

    ```python
    import requests
    ```

1. درج ذیل کوڈ کو اس سے اوپر شامل کریں `while True` لوپ، تاکہ اسپیچ سروس کے لیے کچھ ترتیبات متعین کی جا سکیں:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    تبدیل کریں `<key>` اپنے اسپیچ سروس وسیلے کی API کلید سے۔ تبدیل کریں `<location>` اس مقام سے جو آپ نے اسپیچ سروس وسیلہ بناتے وقت استعمال کیا تھا۔

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. اس کے نیچے، رسائی ٹوکن حاصل کرنے کے لیے درج ذیل فنکشن شامل کریں:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    یہ ٹوکن جاری کرنے والے اینڈ پوائنٹ کو کال کرتا ہے اور API کلید کو ہیڈر کے طور پر بھیجتا ہے۔ اس کال سے ایک رسائی ٹوکن واپس آتا ہے جسے اسپیچ سروسز کو کال کرنے کے لیے استعمال کیا جا سکتا ہے۔

1. اس کے نیچے، REST API استعمال کرتے ہوئے ریکارڈ شدہ آڈیو میں موجود تقریر کو متن میں تبدیل کرنے کے لیے ایک فنکشن متعین کریں:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. اس فنکشن کے اندر، REST API کا URL اور ہیڈرز ترتیب دیں:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    یہ اسپیچ سروسز کے وسیلے کے مقام سے ایک URL بناتا ہے۔ پھر یہ ہیڈرز میں رسائی ٹوکن شامل کرتا ہے جو `get_access_token` فنکشن سے حاصل ہوتا ہے، نیز آڈیو ریکارڈ کرنے کے لیے استعمال ہونے والی سیمپل ریٹ بھی۔ آخر میں، یہ URL کے ساتھ بھیجے جانے والے کچھ پیرامیٹرز متعین کرتا ہے، جن میں آڈیو کی زبان شامل ہوتی ہے۔

1. اس کے نیچے، REST API کو کال کرنے اور متن واپس حاصل کرنے کے لیے درج ذیل کوڈ شامل کریں:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    یہ URL کو کال کرتا ہے اور جواب میں آنے والی JSON قدر کو ڈی کوڈ کرتا ہے۔ جواب میں موجود `RecognitionStatus` قدر بتاتی ہے کہ آیا کال تقریر کو کامیابی سے متن میں تبدیل کر سکی، اور اگر یہ قدر `Success` ہو تو فنکشن سے متن واپس کیا جاتا ہے، ورنہ ایک خالی سٹرنگ واپس کی جاتی ہے۔

1. اس سے اوپر `while True:` لوپ، اسپیچ ٹو ٹیکسٹ سروس سے واپس کیے گئے متن کو پراسیس کرنے کے لیے ایک فنکشن متعین کریں۔ فی الحال یہ فنکشن صرف متن کو کنسول پر پرنٹ کرے گا۔

    ```python
    def process_text(text):
        print(text)
    ```

1. آخر میں، کال کو تبدیل کریں `play_audio` کے اندر `while True` کال سے، جو `convert_speech_to_text` فنکشن کو کی جائے، اور متن کو `process_text` فنکشن میں منتقل کریں:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. کوڈ چلائیں۔ بٹن دبائیں اور مائیکروفون میں بولیں۔ مکمل ہونے پر بٹن چھوڑ دیں، اور آڈیو متن میں تبدیل ہو کر کنسول پر پرنٹ ہو جائے گا۔

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    مختلف قسم کے جملے آزمائیں، نیز ایسے جملے بھی جن میں الفاظ کی آواز ایک جیسی ہو مگر معنی مختلف ہوں۔ مثال کے طور پر، اگر آپ انگریزی میں بات کر رہے ہیں، تو کہیں 'I want to buy two bananas and an apple too' اور غور کریں کہ یہ لفظ کے سیاق و سباق کے مطابق درست to، two اور too استعمال کرے گا، صرف ان کی آواز کی بنیاد پر نہیں۔

> 💁 آپ یہ کوڈ یہاں تلاش کر سکتے ہیں: [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) فولڈر۔

😀 آپ کا اسپیچ ٹو ٹیکسٹ پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->