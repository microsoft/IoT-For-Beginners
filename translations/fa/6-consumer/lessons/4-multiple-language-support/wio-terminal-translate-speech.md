# ترجمهٔ گفتار - Wio Terminal

در این بخش از درس، کدی می‌نویسید تا متن را با استفاده از سرویس مترجم ترجمه کنید.

## تبدیل متن به گفتار با استفاده از سرویس مترجم

REST API سرویس گفتار از ترجمهٔ مستقیم پشتیبانی نمی‌کند؛ در عوض، می‌توانید از سرویس مترجم برای ترجمهٔ متنی که سرویس تبدیل گفتار به متن تولید کرده و همچنین متن پاسخ گفتاری استفاده کنید. این سرویس REST API دارد که می‌توانید با آن متن را ترجمه کنید، اما برای ساده‌تر شدن استفاده، این API در یک راه‌انداز HTTP دیگر در برنامهٔ توابع شما قرار می‌گیرد.

### وظیفه - ایجاد یک تابع بدون سرور برای ترجمهٔ متن

1. پروژهٔ `smart-timer-trigger` خود را در VS Code باز کنید و پایانه را طوری باز کنید که محیط مجازی فعال باشد. اگر فعال نیست، پایانه را ببندید و دوباره ایجاد کنید.

1. فایل `local.settings.json` را باز کنید و تنظیمات کلید API و موقعیت مکانی سرویس مترجم را به آن اضافه کنید:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    جایگزین کنید `<key>` را با کلید API منبع سرویس مترجم خود جایگزین کنید. همچنین جایگزین کنید `<location>` را با موقعیت مکانی‌ای که هنگام ایجاد منبع سرویس مترجم انتخاب کردید.

1. یک راه‌انداز HTTP جدید با نام `translate-text` با استفاده از فرمان زیر در پایانهٔ VS Code و از پوشهٔ ریشهٔ پروژهٔ برنامهٔ توابع، به این برنامه اضافه کنید:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    با این کار یک راه‌انداز HTTP با نام `translate-text`.

1. محتوای فایل `__init__.py` را در پوشهٔ `translate-text` با موارد زیر جایگزین کنید:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    این کد متن و زبان‌ها را از درخواست HTTP استخراج می‌کند. سپس درخواستی به REST API مترجم می‌فرستد و زبان‌ها را به‌عنوان پارامترهای URL و متن موردنظر برای ترجمه را در بدنهٔ درخواست قرار می‌دهد. در نهایت، ترجمه برگردانده می‌شود.

1. برنامهٔ تابع خود را به‌صورت محلی اجرا کنید. سپس می‌توانید با ابزاری مانند curl، درست به همان روشی که راه‌انداز HTTP `text-to-timer` خود را آزمایش کردید، آن را فراخوانی کنید. حتماً متن موردنظر برای ترجمه و زبان‌ها را به‌صورت بدنهٔ JSON ارسال کنید:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    این مثال عبارت *تنظیم تایمر برای ۳۰ ثانیه* را از فرانسوی به انگلیسی آمریکایی ترجمه می‌کند. خروجی آن عبارت *تنظیم تایمر برای ۳۰ ثانیه*.

> 💁 این کد را می‌توانید در پوشهٔ [کد/توابع](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) پیدا کنید.

### وظیفه - استفاده از تابع مترجم برای ترجمهٔ متن

1. پروژهٔ `smart-timer` را در VS Code باز کنید، اگر از قبل باز نیست.

1. تایمر هوشمند شما دو زبان دارد - زبان سروری که برای آموزش LUIS استفاده شده است (همین زبان برای ساخت پیام‌هایی که برای کاربر پخش می‌شوند نیز استفاده می‌شود), و زبانی که کاربر با آن صحبت می‌کند. ثابت `LANGUAGE` را در فایل سرآیند `config.h` به زبانی تنظیم کنید که کاربر با آن صحبت خواهد کرد و ثابت جدیدی به نام `SERVER_LANGUAGE` برای زبانی که برای آموزش LUIS استفاده شده است اضافه کنید:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    جایگزین کنید `<user language>` را با نام محلی زبانِ گفتاری موردنظرتان جایگزین کنید؛ برای مثال `fr-FR` برای فرانسوی، یا `zn-HK` برای کانتونی.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/fa/bing-translate.348aa796d6efe2a9.webp)

1. کلید API و موقعیت مکانی مترجم را زیر `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    جایگزین کنید `<KEY>` را با کلید API منبع سرویس مترجم خود جایگزین کنید. همچنین جایگزین کنید `<LOCATION>` را با موقعیت مکانی‌ای که هنگام ایجاد منبع سرویس مترجم انتخاب کردید.

1. نشانی اینترنتی راه‌انداز مترجم را زیر `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    جایگزین کنید `<URL>` را با نشانی اینترنتی راه‌انداز `translate-text` HTTP در برنامهٔ تابع خود جایگزین کنید. این مقدار همان مقدار `TEXT_TO_TIMER_FUNCTION_URL`است، با این تفاوت که نام تابع `translate-text` به‌جای `text-to-timer`.

1. یک فایل جدید به پوشهٔ `src` با نام `text_translator.h`.

1. این فایل سرآیند جدید `text_translator.h` کلاسی برای ترجمهٔ متن در خود خواهد داشت. برای تعریف این کلاس، موارد زیر را به این فایل اضافه کنید:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    این کد کلاس `TextTranslator` را به‌همراه یک نمونه از آن تعریف می‌کند. کلاس یک فیلد برای کلاینت WiFi دارد.

1. به بخش `public` این کلاس، روشی برای ترجمهٔ متن اضافه کنید:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    این روش زبان مبدأ و زبان مقصد ترجمه را می‌گیرد. هنگام پردازش گفتار، گفتار از زبان کاربر به زبان سرور LUIS ترجمه می‌شود و هنگام ارائهٔ پاسخ‌ها، از زبان سرور LUIS به زبان کاربر ترجمه خواهد شد.

1. در این روش، کدی اضافه کنید تا یک بدنهٔ JSON شامل متن موردنظر برای ترجمه و زبان‌ها بسازد:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. در ادامهٔ این بخش، کد زیر را اضافه کنید تا بدنه به برنامهٔ تابع بدون سرور ارسال شود:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. سپس کدی برای دریافت پاسخ اضافه کنید:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. در نهایت، کدی برای بستن اتصال و برگرداندن متن ترجمه‌شده اضافه کنید:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### وظیفه - ترجمهٔ گفتار تشخیص‌داده‌شده و پاسخ‌ها

1. فایل `main.cpp` را باز کنید.

1. یک دستور include برای فایل سرآیند کلاس `TextTranslator` در ابتدای فایل اضافه کنید:

    ```cpp
    #include "text_translator.h"
    ```

1. متنی که هنگام تنظیم یا پایان یافتن تایمر گفته می‌شود باید ترجمه شود. برای این کار، مورد زیر را به‌عنوان اولین خط تابع `say` اضافه کنید:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    این کار متن را به زبان کاربر ترجمه می‌کند.

1. در تابع `processAudio` ، متن با فراخوانی `String text = speechToText.convertSpeechToText();` از صدای ضبط‌شده دریافت می‌شود. پس از این فراخوانی، متن را ترجمه کنید:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    این کار متن را از زبان کاربر به زبانی که در سرور استفاده می‌شود ترجمه می‌کند.

1. این کد را بسازید، روی Wio Terminal خود بارگذاری کنید و از طریق نمایشگر سریال آزمایش کنید. وقتی در نمایشگر سریال `Ready` را دیدید، دکمهٔ C را فشار دهید (همان دکمهٔ سمت چپ که به کلید روشن/خاموش نزدیک‌تر است)و صحبت کنید. مطمئن شوید برنامهٔ تابع شما در حال اجراست و با زبان کاربر، با گفتن آن زبان یا استفاده از یک برنامهٔ ترجمه، درخواست تنظیم تایمر بدهید.

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 این کد را می‌توانید در پوشهٔ [کد/Wio Terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) پیدا کنید.

😀 برنامهٔ تایمر چندزبانهٔ شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->