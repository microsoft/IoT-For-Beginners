# ترجمة الكلام - جهاز إنترنت الأشياء الافتراضي

في هذا الجزء من الدرس، ستكتب تعليمات برمجية لترجمة الكلام عند تحويله إلى نص باستخدام خدمة الكلام، ثم ترجمة النص باستخدام خدمة Translator قبل إنشاء استجابة منطوقة.

## استخدام خدمة الكلام لترجمة الكلام

يمكن لخدمة الكلام استقبال الكلام وتحويله إلى نص باللغة نفسها، وكذلك ترجمة الناتج إلى لغات أخرى.

### المهمة - استخدام خدمة الكلام لترجمة الكلام

1. افتح `smart-timer` المشروع في VS Code، وتأكد من تحميل البيئة الافتراضية في الوحدة الطرفية.

1. أضف عبارات الاستيراد التالية أسفل عبارات الاستيراد الموجودة:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    يستورد هذا فئات تُستخدم لترجمة الكلام، ومكتبة `requests` ستُستخدم لإجراء استدعاء لخدمة Translator لاحقًا في هذا الدرس.

1. سيكون للمؤقّت الذكي لغتان محددتان - لغة الخادم التي استُخدمت لتدريب LUIS (وتُستخدم اللغة نفسها أيضًا لإنشاء الرسائل التي ستُقال للمستخدم)، واللغة التي يتحدث بها المستخدم. حدّث `language` ليكون متغيرًا للغة التي سيتحدث بها المستخدم، وأضف متغيرًا جديدًا باسم `server_language` للغة المستخدمة في تدريب LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    استبدل `<user language>` باسم الإعدادات المحلية للغة التي ستتحدث بها، مثلًا `fr-FR` للفرنسية، أو `zn-HK` للكانتونية.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ar/bing-translate.348aa796d6efe2a9.webp)

1. استبدل `recognizer_config` و `recognizer` التعريفين بما يلي:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    ينشئ هذا إعداد ترجمة للتعرّف على الكلام بلغة المستخدم، وإنشاء ترجمات بلغتي المستخدم والخادم. ثم يستخدم هذا الإعداد لإنشاء أداة تعرّف على الترجمة - وهي أداة تعرّف على الكلام يمكنها ترجمة ناتج التعرّف على الكلام إلى لغات متعددة.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. حدّث `recognized` الدالة، واستبدل محتوياتها بالكامل بما يلي:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    يتحقق هذا الرمز مما إذا كان حدث التعرّف قد أُطلق بسبب ترجمة الكلام (يمكن أن يُطلق هذا الحدث في أوقات أخرى، مثلما يحدث عند التعرّف على الكلام دون ترجمته). إذا تُرجم الكلام، فسيبحث عن الترجمة في قاموس `args.result.translations` الذي يطابق لغة الخادم.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. شغّل هذا الرمز لاختبار الترجمات. تأكد من تشغيل تطبيق الدوال لديك، واطلب ضبط مؤقّت بلغة المستخدم، إما بالتحدث بهذه اللغة بنفسك أو باستخدام تطبيق للترجمة.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## ترجمة النص باستخدام خدمة Translator

لا تدعم خدمة الكلام ترجمة النص إلى كلام، لذا يمكنك بدلًا من ذلك استخدام خدمة Translator لترجمة النص. لهذه الخدمة واجهة REST API يمكنك استخدامها لترجمة النص.

### المهمة - استخدام مورد Translator لترجمة النص

1. أضف مفتاح API الخاص بـ Translator أسفل `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    استبدل `<key>` بمفتاح API لمورد خدمة Translator لديك.

1. فوق `say` الدالة، عرّف دالة `translate_text` لترجمة النص من لغة الخادم إلى لغة المستخدم:

    ```python
    def translate_text(text):
    ```

1. داخل هذه الدالة، عرّف عنوان URL والترويسات لاستدعاء REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    عنوان URL لهذه الواجهة البرمجية لا يختلف باختلاف الموقع، بل يُمرر الموقع ضمن ترويسة. ويُستخدم مفتاح API مباشرةً، لذا لا حاجة، بخلاف خدمة الكلام، إلى الحصول على رمز وصول من واجهة API الخاصة بجهة إصدار الرموز.

1. أسفل ذلك، عرّف المعلمات ونص الطلب:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    يحدّد `params` المعلمات التي تُمرر إلى استدعاء API، مع تمرير لغتي المصدر والوجهة. سيترجم هذا الاستدعاء النص من لغة `from` إلى لغة `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. أجرِ استدعاء REST API واحصل على الاستجابة:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    تكون الاستجابة المُعادة مصفوفة JSON، تحتوي على عنصر واحد يتضمن الترجمات. ويحتوي هذا العنصر على مصفوفة تضم ترجمات جميع العناصر المُمررة في نص الطلب.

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

1. أعِد `test` الخاصية من أول ترجمة في أول عنصر بالمصفوفة:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. حدّث `say` الدالة لترجمة النص الذي سيُقال قبل إنشاء SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    يطبع هذا الرمز أيضًا النسختين الأصلية والمترجمة من النص إلى وحدة التحكم.

1. شغّل التعليمات البرمجية. تأكد من تشغيل تطبيق الدوال لديك، واطلب ضبط مؤقّت بلغة المستخدم، إما بالتحدث بهذه اللغة بنفسك أو باستخدام تطبيق للترجمة.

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

    > 💁 نظرًا لاختلاف طرق التعبير عن الأشياء بين اللغات، قد تحصل على ترجمات تختلف قليلًا عن الأمثلة التي قدمتها إلى LUIS. إذا حدث ذلك، فأضف مزيدًا من الأمثلة إلى LUIS، ثم أعد تدريب النموذج وانشره مجددًا.

> 💁 يمكنك العثور على هذه التعليمات البرمجية في مجلد [الشفرة/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 لقد نجح برنامج المؤقّت متعدد اللغات لديك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->