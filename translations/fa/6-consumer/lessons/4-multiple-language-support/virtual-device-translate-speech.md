# ترجمهٔ گفتار - دستگاه مجازی اینترنت اشیا

در این بخش از درس، کدی می‌نویسید تا هنگام تبدیل گفتار به متن با استفاده از سرویس گفتار، گفتار را ترجمه کنید و سپس پیش از تولید پاسخ گفتاری، متن را با استفاده از سرویس Translator ترجمه کنید.

## استفاده از سرویس گفتار برای ترجمهٔ گفتار

سرویس گفتار می‌تواند گفتار را دریافت کند و نه‌تنها آن را به متن در همان زبان تبدیل کند، بلکه خروجی را به زبان‌های دیگر نیز ترجمه کند.

### وظیفه - استفاده از سرویس گفتار برای ترجمهٔ گفتار

1. پروژهٔ `smart-timer` را در VS Code باز کنید و مطمئن شوید محیط مجازی در ترمینال فعال است.

1. عبارت‌های import زیر را بعد از عبارت‌های import موجود اضافه کنید:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    این کار کلاس‌های مورد استفاده برای ترجمهٔ گفتار و یک `requests` کتابخانه را وارد می‌کند که در ادامهٔ این درس برای فراخوانی سرویس Translator استفاده خواهد شد.

1. تایمر هوشمند شما دو زبان خواهد داشت - زبان سروری که برای آموزش LUIS استفاده شده است (از همین زبان برای ساخت پیام‌هایی که برای کاربر پخش می‌شوند نیز استفاده می‌شود)، و زبانی که کاربر به آن صحبت می‌کند. متغیر `language` را روی زبانی تنظیم کنید که کاربر به آن صحبت خواهد کرد و متغیر جدیدی به نام `server_language` برای زبانی که جهت آموزش LUIS استفاده شده است اضافه کنید:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    جایگزین کنید `<user language>` با نام محلیِ زبانی که به آن صحبت خواهید کرد، برای مثال `fr-FR` برای فرانسوی، یا `zn-HK` برای کانتونی.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/fa/bing-translate.348aa796d6efe2a9.webp)

1. عبارت‌های `recognizer_config` و `recognizer` را با موارد زیر جایگزین کنید:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    این کار یک پیکربندی ترجمه ایجاد می‌کند تا گفتار را به زبان کاربر تشخیص دهد و ترجمه‌هایی به زبان کاربر و زبان سرور تولید کند. سپس از این پیکربندی برای ایجاد یک تشخیصگر ترجمه استفاده می‌کند؛ تشخیصگری برای گفتار که می‌تواند خروجی تشخیص گفتار را به چند زبان ترجمه کند.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. تابع `recognized` را به‌روزرسانی کنید و تمام محتوای تابع را با موارد زیر جایگزین کنید:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    این کد بررسی می‌کند که آیا رویداد تشخیص‌شده به‌دلیل ترجمهٔ گفتار فعال شده است (این رویداد ممکن است در زمان‌های دیگری نیز فعال شود؛ برای مثال، وقتی گفتار تشخیص داده شده اما ترجمه نشده است). اگر گفتار ترجمه شده باشد، ترجمهٔ موجود در فرهنگ‌نامهٔ `args.result.translations` را که با زبان سرور مطابقت دارد پیدا می‌کند.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. این کد را اجرا کنید تا ترجمه‌ها را آزمایش کنید. مطمئن شوید برنامهٔ تابع شما در حال اجراست و با صحبت کردن به زبان کاربر یا استفاده از یک برنامهٔ ترجمه، به آن زبان درخواست تنظیم تایمر بدهید.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## ترجمهٔ متن با استفاده از سرویس مترجم

سرویس گفتار از ترجمهٔ متن به گفتار پشتیبانی نمی‌کند؛ در عوض می‌توانید از سرویس Translator برای ترجمهٔ متن استفاده کنید. این سرویس یک REST API دارد که می‌توانید برای ترجمهٔ متن از آن استفاده کنید.

### وظیفه - استفاده از منبع Translator برای ترجمهٔ متن

1. کلید API مربوط به Translator را زیر `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    جایگزین کنید `<key>` را با کلید API منبع سرویس Translator خود جایگزین کنید.

1. بالای تابع `say` ، تابعی به نام `translate_text` تعریف کنید که متن را از زبان سرور به زبان کاربر ترجمه کند:

    ```python
    def translate_text(text):
    ```

1. درون این تابع، URL و سرآیندهای فراخوانی REST API را تعریف کنید:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    این API به مکان خاصی وابسته نیست؛ در عوض، مکان به‌عنوان یک سرآیند ارسال می‌شود. کلید API مستقیماً استفاده می‌شود، بنابراین برخلاف سرویس گفتار، نیازی نیست از API صادرکنندهٔ توکن، توکن دسترسی دریافت کنید.

1. در زیر این بخش، پارامترها و بدنهٔ فراخوانی را تعریف کنید:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    مورد `params` پارامترهایی را که باید به فراخوانی API فرستاده شوند تعریف می‌کند و زبان مبدأ و مقصد را ارسال می‌کند. این فراخوانی متن را در زبان `from` به زبان `to` ترجمه می‌کند.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. فراخوانی REST API را انجام دهید و پاسخ را دریافت کنید:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    پاسخ دریافتی یک آرایهٔ JSON است که یک مورد دارد و شامل ترجمه‌هاست. این مورد آرایه‌ای از ترجمه‌های تمام موارد ارسال‌شده در بدنه را در خود دارد.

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

1. ویژگی `test` را از نخستین ترجمهٔ نخستین مورد در آرایه برگردانید:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. تابع `say` را به‌روزرسانی کنید تا متن پیش از تولید SSML ترجمه شود:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    این کد نسخه‌های اصلی و ترجمه‌شدهٔ متن را نیز در کنسول چاپ می‌کند.

1. کد خود را اجرا کنید. مطمئن شوید برنامهٔ تابع شما در حال اجراست و با صحبت کردن به زبان کاربر یا استفاده از یک برنامهٔ ترجمه، به آن زبان درخواست تنظیم تایمر بدهید.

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

    > 💁 از آنجا که شیوهٔ بیان یک موضوع در زبان‌های مختلف متفاوت است، ممکن است ترجمه‌هایی دریافت کنید که اندکی با نمونه‌هایی که به LUIS داده‌اید تفاوت داشته باشند. در این صورت، نمونه‌های بیشتری به LUIS اضافه کنید، مدل را دوباره آموزش دهید و سپس آن را دوباره منتشر کنید.

> 💁 این کد را می‌توانید در پوشهٔ [کد/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) پیدا کنید.

😀 برنامهٔ تایمر چندزبانهٔ شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->