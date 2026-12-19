# تقریر کا ترجمہ کریں - ورچوئل IoT ڈیوائس

اس سبق کے اس حصے میں، آپ تقریر سروس کے ذریعے تقریر کو متن میں تبدیل کرتے وقت اس کا ترجمہ کرنے کے لیے کوڈ لکھیں گے، پھر بول کر جواب دینے سے پہلے مترجم سروس کے ذریعے متن کا ترجمہ کریں گے۔

## تقریر کا ترجمہ کرنے کے لیے تقریر سروس استعمال کریں

تقریر سروس تقریر کو نہ صرف اسی زبان میں متن میں تبدیل کر سکتی ہے بلکہ نتیجے کو دوسری زبانوں میں بھی ترجمہ کر سکتی ہے۔

### کام - تقریر کا ترجمہ کرنے کے لیے تقریر سروس استعمال کریں

1. کھولیں `smart-timer` پروجیکٹ کو VS Code میں، اور یقینی بنائیں کہ ٹرمینل میں ورچوئل ماحول لوڈ ہے۔

1. موجودہ درآمدات کے نیچے درج ذیل امپورٹ اسٹیٹمنٹس شامل کریں:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    یہ تقریر کا ترجمہ کرنے کے لیے استعمال ہونے والی کلاسیں درآمد کرتا ہے، اور ایک `requests` لائبریری جو اس سبق میں بعد میں مترجم سروس کو کال کرنے کے لیے استعمال ہوگی۔

1. آپ کے اسمارٹ ٹائمر میں 2 زبانیں سیٹ ہوں گی - سرور کی وہ زبان جس میں LUIS کو تربیت دی گئی تھی (یہی زبان صارف سے بولنے کے لیے پیغامات تیار کرنے میں بھی استعمال ہوتی ہے)، اور وہ زبان جو صارف بولتا ہے۔ صارف کی بولی جانے والی زبان کے مطابق `language` متغیر کو اپ ڈیٹ کریں، اور LUIS کی تربیت کے لیے استعمال ہونے والی زبان کے لیے ایک نیا متغیر بنائیں جس کا نام `server_language` ہو:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    بدلیں `<user language>` اس زبان کے مقام کے نام سے جس میں آپ بات کریں گے، مثلاً `fr-FR` فرانسیسی کے لیے، یا `zn-HK` کینٹونیز کے لیے۔

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ur/bing-translate.348aa796d6efe2a9.webp)

1. بدلیں `recognizer_config` اور `recognizer` اعلانات کو درج ذیل سے:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    یہ صارف کی زبان میں تقریر شناخت کرنے اور صارف اور سرور کی زبان میں تراجم تیار کرنے کے لیے ایک ترجمے کی ترتیب بناتا ہے۔ پھر یہ اس ترتیب کو استعمال کرکے ترجمہ شناخت کنندہ بناتا ہے - ایک تقریر شناخت کنندہ جو تقریر کی شناخت کے نتیجے کو متعدد زبانوں میں ترجمہ کر سکتا ہے۔

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. اپ ڈیٹ کریں `recognized` فنکشن کو، فنکشن کے پورے مواد کی جگہ درج ذیل رکھیں:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    یہ کوڈ جانچتا ہے کہ آیا شناخت شدہ ایونٹ تقریر کے ترجمے کی وجہ سے شروع ہوا تھا (یہ ایونٹ دوسرے اوقات میں بھی شروع ہو سکتا ہے، مثلاً جب تقریر کی شناخت ہو جائے لیکن اس کا ترجمہ نہ کیا گیا ہو)۔ اگر تقریر کا ترجمہ ہوا ہو، تو یہ `args.result.translations` لغت میں سرور کی زبان سے مطابقت رکھنے والا ترجمہ تلاش کرتا ہے۔

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. تراجم آزمانے کے لیے یہ کوڈ چلائیں۔ یقینی بنائیں کہ آپ کی فنکشن ایپ چل رہی ہے، اور صارف کی زبان میں ٹائمر کی درخواست کریں؛ اس زبان میں خود بول کر یا ترجمے کی ایپ استعمال کرکے۔

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## مترجم سروس کے ذریعے متن کا ترجمہ کریں

تقریر سروس متن کو واپس تقریر میں ترجمہ نہیں کر سکتی؛ اس کے بجائے آپ متن کا ترجمہ کرنے کے لیے مترجم سروس استعمال کر سکتے ہیں۔ اس سروس میں REST API ہے جسے آپ متن کا ترجمہ کرنے کے لیے استعمال کر سکتے ہیں۔

### کام - متن کا ترجمہ کرنے کے لیے مترجم وسیلہ استعمال کریں

1. مترجم API کلید کو اس کے نیچے شامل کریں `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    بدلیں `<key>` اپنے مترجم سروس وسیلے کی API کلید سے۔

1. اس کے اوپر `say` فنکشن، ایک `translate_text` فنکشن متعین کریں جو متن کا سرور کی زبان سے صارف کی زبان میں ترجمہ کرے گا:

    ```python
    def translate_text(text):
    ```

1. اس فنکشن کے اندر، REST API کال کے لیے URL اور ہیڈرز متعین کریں:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    اس API کا URL کسی مخصوص مقام کے لیے نہیں ہے؛ اس کے بجائے مقام کو ہیڈر کے طور پر بھیجا جاتا ہے۔ API کلید براہِ راست استعمال ہوتی ہے، اس لیے تقریر سروس کے برعکس، ٹوکن جاری کرنے والی API سے رسائی ٹوکن حاصل کرنے کی ضرورت نہیں۔

1. اس کے نیچے، کال کے لیے پیرامیٹرز اور باڈی متعین کریں:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    یہ `params` API کال کو بھیجے جانے والے پیرامیٹرز متعین کرتا ہے، جس میں ماخذ اور ہدف زبانیں شامل ہیں۔ یہ کال متن کا ترجمہ `from` زبان سے `to` زبان میں کرے گی۔

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API کو کال کریں اور جواب حاصل کریں:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    واپس آنے والا جواب ایک JSON ارے ہے، جس میں ایک آئٹم ہوتا ہے جس میں تراجم شامل ہوتے ہیں۔ اس آئٹم میں باڈی میں بھیجی گئی تمام چیزوں کے تراجم کا ایک ارے ہوتا ہے۔

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. لوٹائیں `test` ارے کے پہلے آئٹم کے پہلے ترجمے کی پراپرٹی:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. اپ ڈیٹ کریں `say` فنکشن تاکہ SSML تیار کرنے سے پہلے کہے جانے والے متن کا ترجمہ ہو جائے:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    یہ کوڈ متن کے اصل اور ترجمہ شدہ دونوں ورژن کنسول پر بھی پرنٹ کرتا ہے۔

1. اپنا کوڈ چلائیں۔ یقینی بنائیں کہ آپ کی فنکشن ایپ چل رہی ہے، اور صارف کی زبان میں ٹائمر کی درخواست کریں؛ اس زبان میں خود بول کر یا ترجمے کی ایپ استعمال کرکے۔

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 مختلف زبانوں میں بات کہنے کے طریقوں کے فرق کی وجہ سے، ممکن ہے آپ کو ایسے تراجم ملیں جو LUIS کو دی گئی مثالوں سے کچھ مختلف ہوں۔ اگر ایسا ہو، تو LUIS میں مزید مثالیں شامل کریں، دوبارہ تربیت دیں، پھر ماڈل دوبارہ شائع کریں۔

> 💁 آپ یہ کوڈ اس [کوڈ/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) فولڈر میں تلاش کر سکتے ہیں۔

😀 آپ کا کثیر لسانی ٹائمر پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->