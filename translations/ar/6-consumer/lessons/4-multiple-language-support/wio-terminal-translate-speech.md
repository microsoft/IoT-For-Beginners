# ترجمة الكلام - Wio Terminal

في هذا الجزء من الدرس، ستكتب تعليمات برمجية لترجمة النص باستخدام خدمة الترجمة.

## تحويل النص إلى كلام باستخدام خدمة الترجمة

لا تدعم واجهة REST API لخدمة الكلام الترجمة المباشرة. بدلًا من ذلك، يمكنك استخدام خدمة المترجم لترجمة النص الذي أنشأته خدمة تحويل الكلام إلى نص، ونص الرد المنطوق. لهذه الخدمة واجهة REST API يمكنك استخدامها لترجمة النص، ولكن لتسهيل استخدامها، سنغلّفها بمشغّل HTTP آخر في تطبيق الوظائف لديك.

### مهمة - إنشاء دالة بلا خادم لترجمة النص

1. افتح مشروعك `smart-timer-trigger` في VS Code، وافتح الطرفية مع التأكد من تفعيل البيئة الافتراضية. وإن لم تكن مفعّلة، فأغلق الطرفية وأنشئها من جديد.

1. افتح ملف `local.settings.json` وأضف إعدادات مفتاح API للمترجم وموقعه:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    استبدل `<key>` بمفتاح API لمورد خدمة المترجم. واستبدل `<location>` بالموقع الذي استخدمته عند إنشاء مورد خدمة المترجم.

1. أضف مشغّل HTTP جديدًا إلى هذا التطبيق باسم `translate-text` باستخدام الأمر التالي في طرفية VS Code داخل المجلد الجذر لمشروع تطبيق الوظائف:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    سيؤدي ذلك إلى إنشاء مشغّل HTTP باسم `translate-text`.

1. استبدل محتويات ملف `__init__.py` في المجلد `translate-text` بما يلي:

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

    تستخرج هذه التعليمات البرمجية النص واللغات من طلب HTTP. ثم ترسل طلبًا إلى واجهة REST API للمترجم، مع تمرير اللغات كمعلمات في عنوان URL والنص المراد ترجمته في المتن. وأخيرًا، تُعاد الترجمة.

1. شغّل تطبيق الوظائف محليًا. يمكنك بعد ذلك استدعاءه باستخدام أداة مثل curl بالطريقة نفسها التي اختبرت بها مشغّل HTTP `text-to-timer` . تأكد من تمرير النص المراد ترجمته واللغات في متن JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    يترجم هذا المثال العبارة *Définir une minuterie de 30 secondes* من الفرنسية إلى الإنجليزية الأمريكية. وسيُرجع العبارة *Set a 30-second timer*.

> 💁 يمكنك العثور على هذه التعليمات البرمجية في مجلد [الشفرة/الدوال](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### مهمة - استخدام دالة المترجم لترجمة النص

1. افتح `smart-timer` المشروع في VS Code إن لم يكن مفتوحًا بالفعل.

1. سيكون للمؤقّت الذكي لغتان: لغة الخادم الذي استُخدم لتدريب LUIS، (وتُستخدم اللغة نفسها أيضًا لإنشاء الرسائل التي ستُقال للمستخدم)، واللغة التي يتحدث بها المستخدم. حدّث الثابت `LANGUAGE` في ملف الترويسة `config.h` ليكون باللغة التي سيتحدث بها المستخدم، وأضف ثابتًا جديدًا باسم `SERVER_LANGUAGE` للغة المستخدمة في تدريب LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    استبدل `<user language>` باسم الإعدادات المحلية للغة التي ستتحدث بها، مثلًا `fr-FR` للفرنسية، أو `zn-HK` للكانتونية.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ar/bing-translate.348aa796d6efe2a9.webp)

1. أضف مفتاح API للمترجم وموقعه أسفل `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    استبدل `<KEY>` بمفتاح API لمورد خدمة المترجم. واستبدل `<LOCATION>` بالموقع الذي استخدمته عند إنشاء مورد خدمة المترجم.

1. أضف عنوان URL لمشغّل المترجم أسفل `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    استبدل `<URL>` بعنوان URL الخاص بمشغّل HTTP `translate-text` في تطبيق الوظائف لديك. وستكون هذه القيمة هي نفسها قيمة `TEXT_TO_TIMER_FUNCTION_URL`باستثناء أن اسم الدالة سيكون `translate-text` بدلًا من `text-to-timer`.

1. أضف ملفًا جديدًا إلى المجلد `src` باسم `text_translator.h`.

1. سيحتوي ملف الترويسة الجديد `text_translator.h` هذا على فئة لترجمة النص. أضف ما يلي إلى هذا الملف لتعريف هذه الفئة:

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

    يعرّف هذا فئة `TextTranslator` مع مثيل من هذه الفئة. تحتوي الفئة على حقل واحد لعميل WiFi.

1. في قسم `public` من هذه الفئة، أضف دالة لترجمة النص:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    تأخذ هذه الدالة اللغة المراد الترجمة منها واللغة المراد الترجمة إليها. عند معالجة الكلام، ستُترجم اللغة من لغة المستخدم إلى لغة خادم LUIS، وعند تقديم الردود، ستُترجم من لغة خادم LUIS إلى لغة المستخدم.

1. أضف في هذه الدالة تعليمات برمجية لإنشاء متن JSON يتضمن النص المراد ترجمته واللغات:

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

1. أضف التعليمات البرمجية التالية أدناه لإرسال المتن إلى تطبيق الدالة بلا خادم:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. بعد ذلك، أضف تعليمات برمجية للحصول على الرد:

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

1. وأخيرًا، أضف تعليمات برمجية لإغلاق الاتصال وإرجاع النص المترجم:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### مهمة - ترجمة الكلام الذي تم التعرّف عليه والردود

1. افتح ملف `main.cpp` .

1. أضف توجيه تضمين في أعلى الملف لفئة `TextTranslator` ملف الترويسة:

    ```cpp
    #include "text_translator.h"
    ```

1. يجب ترجمة النص الذي يُقال عند ضبط المؤقّت أو انتهاء مدته. للقيام بذلك، أضف السطر التالي بوصفه السطر الأول من الدالة `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    سيؤدي ذلك إلى ترجمة النص إلى لغة المستخدم.

1. في الدالة `processAudio` يُستخرج النص من الصوت المسجّل باستخدام استدعاء `String text = speechToText.convertSpeechToText();` . بعد هذا الاستدعاء، ترجم النص:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    سيؤدي ذلك إلى ترجمة النص من لغة المستخدم إلى اللغة المستخدمة على الخادم.

1. أنشئ هذا البرنامج، وارفعه إلى Wio Terminal واختبره باستخدام شاشة الاتصال التسلسلي. بمجرد أن ترى `Ready` في شاشة الاتصال التسلسلي، اضغط على الزر C (الموجود على الجانب الأيسر، والأقرب إلى مفتاح التشغيل)، وتحدث. تأكد من تشغيل تطبيق الوظائف، واطلب ضبط مؤقّت بلغة المستخدم، إما بالتحدث بهذه اللغة بنفسك، أو باستخدام تطبيق ترجمة.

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

> 💁 يمكنك العثور على هذه التعليمات البرمجية في مجلد [الشفرة/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 لقد نجح برنامج المؤقّت متعدد اللغات!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->