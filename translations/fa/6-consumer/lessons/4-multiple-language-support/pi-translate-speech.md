# ترجمه گفتار - Raspberry Pi

در این بخش از درس، کدی می‌نویسید تا متن را با استفاده از سرویس مترجم ترجمه کنید.

## تبدیل متن به گفتار با استفاده از سرویس مترجم

REST API سرویس گفتار از ترجمهٔ مستقیم پشتیبانی نمی‌کند؛ در عوض، می‌توانید از سرویس مترجم برای ترجمهٔ متنی که سرویس تبدیل گفتار به متن تولید کرده و همچنین متن پاسخ گفتاری استفاده کنید. این سرویس یک REST API دارد که می‌توانید از آن برای ترجمهٔ متن استفاده کنید.

### وظیفه - استفاده از منبع مترجم برای ترجمهٔ متن

1. زمان‌سنج هوشمند شما دو زبان خواهد داشت - زبان سروری که برای آموزش LUIS استفاده شده است (همان زبان برای ساخت پیام‌هایی که قرار است برای کاربر پخش شوند نیز استفاده می‌شود)، و زبانی که کاربر به آن صحبت می‌کند. متغیر `language` را طوری تنظیم کنید که زبان مورد استفادهٔ کاربر را نشان دهد، و متغیر جدیدی به نام `server_language` برای زبان مورد استفاده جهت آموزش LUIS اضافه کنید:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    جایگزین کنید `<user language>` با نام محلی زبانی که قرار است به آن صحبت کنید، برای مثال `fr-FR` برای فرانسوی، یا `zn-HK` برای کانتونی.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/fa/bing-translate.348aa796d6efe2a9.webp)

1. کلید API مترجم را زیر `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    جایگزین کنید `<key>` با کلید API منبع سرویس مترجم خود.

1. بالای `say` تابع، یک `translate_text` تابع تعریف کنید که متن را از زبان سرور به زبان کاربر ترجمه کند:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    زبان‌های مبدأ و مقصد به این تابع ارسال می‌شوند - برنامهٔ شما باید هنگام تشخیص گفتار، از زبان کاربر به زبان سرور تبدیل کند و هنگام ارائهٔ بازخورد گفتاری، از زبان سرور به زبان کاربر تبدیل کند.

1. درون این تابع، URL و سرآیندهای فراخوانی REST API را تعریف کنید:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL این API به مکان وابسته نیست؛ در عوض، مکان به‌عنوان یک سرآیند ارسال می‌شود. کلید API مستقیماً استفاده می‌شود، بنابراین برخلاف سرویس گفتار، نیازی به دریافت نشانهٔ دسترسی از API صادرکنندهٔ نشانه نیست.

1. در زیر این بخش، پارامترها و بدنهٔ درخواست را تعریف کنید:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    پارامتر `params` پارامترهایی را که باید به فراخوانی API ارسال شوند تعریف می‌کند و زبان‌های مبدأ و مقصد را می‌فرستد. این فراخوانی، متن را از زبان `from` به زبان `to` ترجمه می‌کند.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. فراخوانی REST API را انجام دهید و پاسخ را دریافت کنید:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    پاسخ دریافتی یک آرایهٔ JSON است که یک مورد دارد و شامل ترجمه‌هاست. این مورد آرایه‌ای برای ترجمهٔ همهٔ موارد ارسال‌شده در بدنه دارد.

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

1. ویژگی `test` را از اولین ترجمه در اولین مورد آرایه برگردانید:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. حلقهٔ `while True` را به‌روزرسانی کنید تا متن دریافتی از فراخوانی را به `convert_speech_to_text` از زبان کاربر به زبان سرور ترجمه کند:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    این کد همچنین نسخه‌های اصلی و ترجمه‌شدهٔ متن را در کنسول چاپ می‌کند.

1. تابع `say` را به‌روزرسانی کنید تا متنی را که باید گفته شود، از زبان سرور به زبان کاربر ترجمه کند:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    این کد همچنین نسخه‌های اصلی و ترجمه‌شدهٔ متن را در کنسول چاپ می‌کند.

1. کد خود را اجرا کنید. مطمئن شوید برنامهٔ تابع شما در حال اجراست و به زبان کاربر درخواست تنظیم زمان‌سنج بدهید؛ می‌توانید خودتان به آن زبان صحبت کنید یا از یک برنامهٔ ترجمه استفاده کنید.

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

    > 💁 به‌دلیل تفاوت روش بیان مطالب در زبان‌های مختلف، ممکن است ترجمه‌هایی دریافت کنید که کمی با نمونه‌هایی که به LUIS داده‌اید متفاوت باشند. اگر چنین است، نمونه‌های بیشتری به LUIS اضافه کنید، مدل را دوباره آموزش دهید و سپس آن را دوباره منتشر کنید.

> 💁 می‌توانید این کد را در پوشهٔ [کد/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) پیدا کنید.

😀 برنامهٔ زمان‌سنج چندزبانهٔ شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->