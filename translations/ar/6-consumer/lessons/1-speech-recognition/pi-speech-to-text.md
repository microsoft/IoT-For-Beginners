# تحويل الكلام إلى نص - Raspberry Pi

في هذا الجزء من الدرس، ستكتب تعليمات برمجية لتحويل الكلام في الصوت المسجّل إلى نص باستخدام خدمة الكلام.

## إرسال الصوت إلى خدمة الكلام

يمكن إرسال الصوت إلى خدمة الكلام باستخدام REST API. لاستخدام خدمة الكلام، عليك أولًا طلب رمز وصول، ثم استخدام هذا الرمز للوصول إلى REST API. تنتهي صلاحية رموز الوصول هذه بعد 10 دقائق، لذا ينبغي أن تطلبها التعليمات البرمجية بانتظام لضمان تحديثها دائمًا.

### المهمة - الحصول على رمز وصول

1. افتح `smart-timer` المشروع على Raspberry Pi.

1. أزِل `play_audio` الدالة. لم تعد هذه الدالة مطلوبة، لأنك لا تريد أن يكرر المؤقّت الذكي ما قلته.

1. أضف الاستيراد التالي إلى أعلى الملف `app.py` :

    ```python
    import requests
    ```

1. أضف التعليمات البرمجية التالية قبل الحلقة `while True` لإعلان بعض الإعدادات لخدمة الكلام:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    استبدل `<key>` بمفتاح API لمورد خدمة الكلام لديك. واستبدل `<location>` بالموقع الذي استخدمته عند إنشاء مورد خدمة الكلام.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. أضف أسفل ذلك الدالة التالية للحصول على رمز وصول:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    تستدعي هذه الدالة نقطة نهاية لإصدار الرموز، مع تمرير مفتاح API في ترويسة. ويُرجع هذا الاستدعاء رمز وصول يمكن استخدامه لاستدعاء خدمات الكلام.

1. أعلن أسفل ذلك عن دالة لتحويل الكلام في الصوت المسجّل إلى نص باستخدام REST API:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. داخل هذه الدالة، أعدّ عنوان URL الخاص بـ REST API والترويسات:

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

    ينشئ هذا عنوان URL باستخدام موقع مورد خدمات الكلام. ثم يملأ الترويسات برمز الوصول من الدالة `get_access_token` وبمعدل أخذ العينات المستخدم لتسجيل الصوت. وأخيرًا، يعرّف بعض المعلمات التي ستُمرر مع عنوان URL، وتتضمن اللغة المستخدمة في الصوت.

1. أضف أسفل ذلك التعليمات البرمجية التالية لاستدعاء REST API واسترجاع النص:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    يستدعي هذا عنوان URL ويفك ترميز قيمة JSON الواردة في الاستجابة. وتشير القيمة `RecognitionStatus` في الاستجابة إلى ما إذا كان الاستدعاء قد تمكّن من تحويل الكلام إلى نص بنجاح، وإذا كانت `Success` كذلك، فسيُرجع النص من الدالة؛ وإلا فستُرجع سلسلة فارغة.

1. فوق الحلقة `while True:` ، عرّف دالة لمعالجة النص الذي تُرجعه خدمة تحويل الكلام إلى نص. ستطبع هذه الدالة النص في وحدة التحكم حاليًا.

    ```python
    def process_text(text):
        print(text)
    ```

1. وأخيرًا، استبدل استدعاء `play_audio` في الحلقة `while True` باستدعاء الدالة `convert_speech_to_text` ، مع تمرير النص إلى الدالة `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. شغّل التعليمات البرمجية. اضغط على الزر وتحدث في الميكروفون. حرّر الزر عند الانتهاء، وسيُحوّل الصوت إلى نص ويُطبع في وحدة التحكم.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    جرّب أنواعًا مختلفة من الجمل، بما فيها الجمل التي تتشابه فيها أصوات الكلمات رغم اختلاف معانيها. على سبيل المثال، إذا كنت تتحدث بالإنجليزية، فقل: 'I want to buy two bananas and an apple too'، ولاحظ كيف سيختار كلمات to وtwo وtoo الصحيحة بناءً على سياق الكلمة، لا على صوتها فحسب.

> 💁 يمكنك العثور على هذه التعليمات البرمجية في المجلد [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 نجح برنامج تحويل الكلام إلى نص!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->