# تقریر کا ترجمہ کریں - Raspberry Pi

سبق کے اس حصے میں، آپ Translator سروس استعمال کرکے متن کا ترجمہ کرنے کے لیے کوڈ لکھیں گے۔

## Translator سروس استعمال کرکے متن کو تقریر میں تبدیل کریں

تقریر کی سروس REST API براہِ راست ترجمے کی سہولت فراہم نہیں کرتی۔ اس کے بجائے، آپ تقریر سے متن بنانے والی سروس کے تیار کردہ متن اور بولے گئے جواب کے متن کا ترجمہ کرنے کے لیے Translator سروس استعمال کر سکتے ہیں۔ اس سروس میں ایک REST API ہے جسے آپ متن کا ترجمہ کرنے کے لیے استعمال کر سکتے ہیں۔

### کام - متن کا ترجمہ کرنے کے لیے Translator ریسورس استعمال کریں

1. آپ کے اسمارٹ ٹائمر میں 2 زبانیں مقرر ہوں گی - سرور کی وہ زبان جسے LUIS کی تربیت کے لیے استعمال کیا گیا تھا (صارف سے بولنے کے لیے پیغامات تیار کرتے وقت بھی یہی زبان استعمال ہوتی ہے)، اور وہ زبان جو صارف بولتا ہے۔ اسے اپ ڈیٹ کریں `language` متغیر کو صارف کی بولی جانے والی زبان پر سیٹ کریں، اور ایک نیا متغیر شامل کریں جسے `server_language` کہیں، جو LUIS کی تربیت کے لیے استعمال ہونے والی زبان کی نمائندگی کرے:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    اسے تبدیل کریں `<user language>` اس زبان کے لوکیل نام سے جس میں آپ بات کریں گے، مثلاً `fr-FR` فرانسیسی کے لیے، یا `zn-HK` کینٹونیز کے لیے۔

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ur/bing-translate.348aa796d6efe2a9.webp)

1. Translator API کلید نیچے شامل کریں `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    اسے تبدیل کریں `<key>` اپنے Translator سروس ریسورس کی API کلید سے۔

1. اس کے اوپر `say` فنکشن، ایک `translate_text` فنکشن متعین کریں جو سرور کی زبان سے صارف کی زبان میں متن کا ترجمہ کرے گا:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    ماخذ اور ہدف کی زبانیں اس فنکشن کو دی جاتی ہیں - آپ کی ایپ کو تقریر پہچانتے وقت صارف کی زبان سے سرور کی زبان میں، اور بولے گئے جوابی پیغام کے وقت سرور کی زبان سے صارف کی زبان میں تبدیل کرنا ہوگا۔

1. اس فنکشن کے اندر، REST API کال کے لیے URL اور ہیڈرز متعین کریں:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    اس API کا URL مقام کے لحاظ سے مختلف نہیں ہوتا؛ اس کے بجائے، مقام کو ہیڈر کے طور پر بھیجا جاتا ہے۔ API کلید براہِ راست استعمال ہوتی ہے، اس لیے تقریر کی سروس کے برعکس، ٹوکن جاری کرنے والی API سے رسائی ٹوکن حاصل کرنے کی ضرورت نہیں ہے۔

1. اس کے نیچے کال کے پیرامیٹرز اور باڈی متعین کریں:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    یہ `params` API کال میں بھیجے جانے والے پیرامیٹرز متعین کرتا ہے، جن میں ماخذ اور ہدف کی زبانیں شامل ہیں۔ یہ کال `from` زبان کے متن کا ترجمہ `to` زبان میں کرے گی۔

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API کو کال کریں اور جواب حاصل کریں:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    واپس آنے والا جواب ایک JSON ارے ہے، جس میں ایک آئٹم ترجمے رکھتا ہے۔ اس آئٹم میں باڈی میں بھیجی گئی تمام چیزوں کے ترجموں کا ایک ارے ہوتا ہے۔

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. واپس کریں `test` ارے کے پہلے آئٹم کے پہلے ترجمے سے پراپرٹی:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. اپ ڈیٹ کریں `while True` لوپ تاکہ کال کے متن کا ترجمہ `convert_speech_to_text` صارف کی زبان سے سرور کی زبان میں کرے:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    یہ کوڈ متن کے اصل اور ترجمہ شدہ دونوں ورژن کنسول پر بھی دکھاتا ہے۔

1. اپ ڈیٹ کریں `say` فنکشن تاکہ کہے جانے والے متن کا ترجمہ سرور کی زبان سے صارف کی زبان میں کرے:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    یہ کوڈ متن کے اصل اور ترجمہ شدہ دونوں ورژن کنسول پر بھی دکھاتا ہے۔

1. اپنا کوڈ چلائیں۔ یقینی بنائیں کہ آپ کی فنکشن ایپ چل رہی ہے، اور صارف کی زبان میں ٹائمر کی درخواست کریں؛ یہ زبان خود بول کر یا ترجمے کی ایپ استعمال کرکے کیا جا سکتا ہے۔

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 مختلف زبانوں میں بات کہنے کے طریقے مختلف ہونے کی وجہ سے، ممکن ہے آپ کو ایسے تراجم ملیں جو LUIS کو دی گئی مثالوں سے قدرے مختلف ہوں۔ اگر ایسا ہو تو LUIS میں مزید مثالیں شامل کریں، ماڈل کو دوبارہ تربیت دیں، پھر اسے دوبارہ شائع کریں۔

> 💁 آپ یہ کوڈ یہاں تلاش کر سکتے ہیں: [کوڈ/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) فولڈر۔

😀 آپ کا کثیر لسانی ٹائمر پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->