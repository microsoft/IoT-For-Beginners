# ترجمة الكلام - Raspberry Pi

في هذا الجزء من الدرس، ستكتب تعليمات برمجية لترجمة النص باستخدام خدمة الترجمة.

## تحويل النص إلى كلام باستخدام خدمة الترجمة

لا تدعم واجهة REST API لخدمة الكلام الترجمات المباشرة، لكن يمكنك استخدام خدمة Translator لترجمة النص الذي تنشئه خدمة تحويل الكلام إلى نص، وكذلك نص الرد المنطوق. توفر هذه الخدمة واجهة REST API يمكنك استخدامها لترجمة النص.

### مهمة - استخدام مورد Translator لترجمة النص

1. سيستخدم المؤقت الذكي لغتين: لغة الخادم التي استُخدمت لتدريب LUIS (وهي اللغة نفسها المستخدمة لإنشاء الرسائل المنطوقة للمستخدم)، واللغة التي يتحدث بها المستخدم. حدّث `language` المتغير ليكون باللغة التي سيتحدث بها المستخدم، وأضف متغيرًا جديدًا باسم `server_language` للغة المستخدمة في تدريب LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    استبدل `<user language>` بالاسم المحلي للغة التي ستتحدث بها، مثلًا `fr-FR` للفرنسية، أو `zn-HK` للكانتونية.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ar/bing-translate.348aa796d6efe2a9.webp)

1. أضف مفتاح واجهة برمجة تطبيقات Translator أسفل `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    استبدل `<key>` بمفتاح واجهة برمجة التطبيقات لمورد خدمة Translator لديك.

1. أعلى `say` الدالة، عرّف `translate_text` دالة تترجم النص من لغة الخادم إلى لغة المستخدم:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    تُمرَّر لغتا المصدر والوجهة إلى هذه الدالة؛ إذ يجب أن يحوّل تطبيقك الكلام من لغة المستخدم إلى لغة الخادم عند التعرّف على الكلام، ومن لغة الخادم إلى لغة المستخدم عند تقديم التعليقات المنطوقة.

1. داخل هذه الدالة، عرّف عنوان URL والرؤوس الخاصة باستدعاء واجهة REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    عنوان URL لواجهة API هذه غير مرتبط بموقع جغرافي محدد؛ بل يُمرَّر الموقع في أحد الرؤوس. ويُستخدم مفتاح واجهة API مباشرةً، لذا لا حاجة، بخلاف خدمة الكلام، إلى الحصول على رمز وصول من واجهة API لإصدار الرموز.

1. أسفل هذا، عرّف المعلمات ونص الطلب:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    يحدّد `params` المعلمات التي يجب تمريرها إلى استدعاء واجهة API، بما في ذلك لغتا المصدر والوجهة. سيترجم هذا الاستدعاء النص من `from` اللغة `to` إلى اللغة.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. استدعِ واجهة REST API واحصل على الاستجابة:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    الاستجابة التي يتم إرجاعها هي مصفوفة JSON تحتوي على عنصر واحد يضم الترجمات. ويحتوي هذا العنصر على مصفوفة لترجمات جميع العناصر المُمرَّرة في نص الطلب.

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

1. أعِد `test` الخاصية من أول ترجمة في العنصر الأول من المصفوفة:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. حدّث حلقة `while True` لترجمة النص الناتج عن الاستدعاء إلى `convert_speech_to_text` من لغة المستخدم إلى لغة الخادم:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    تطبع هذه التعليمات البرمجية أيضًا النسختين الأصلية والمترجمة من النص في وحدة التحكم.

1. حدّث `say` الدالة لترجمة النص المراد قوله من لغة الخادم إلى لغة المستخدم:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    تطبع هذه التعليمات البرمجية أيضًا النسختين الأصلية والمترجمة من النص في وحدة التحكم.

1. شغّل التعليمات البرمجية. تأكّد من أن تطبيق الدوال قيد التشغيل، واطلب ضبط مؤقت بلغة المستخدم، إما بالتحدث بهذه اللغة بنفسك أو باستخدام تطبيق للترجمة.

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

    > 💁 نظرًا لاختلاف طرق التعبير عن الشيء نفسه من لغة إلى أخرى، قد تحصل على ترجمات تختلف قليلًا عن الأمثلة التي قدمتها إلى LUIS. إذا حدث ذلك، فأضف مزيدًا من الأمثلة إلى LUIS، ثم أعد تدريب النموذج وانشره مجددًا.

> 💁 يمكنك العثور على هذه التعليمات البرمجية في المجلد [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) مجلد.

😀 نجح برنامج المؤقت متعدد اللغات الخاص بك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->