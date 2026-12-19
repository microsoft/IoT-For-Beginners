# تحويل الكلام إلى نص - جهاز إنترنت الأشياء الافتراضي

في هذا الجزء من الدرس، ستكتب تعليمات برمجية لتحويل الكلام المسجّل من الميكروفون إلى نص باستخدام خدمة الكلام.

## تحويل الكلام إلى نص

على أنظمة Windows وLinux وmacOS، يمكن استخدام حزمة Python SDK لخدمات الكلام للاستماع إلى الميكروفون وتحويل أي كلام يتم اكتشافه إلى نص. ستستمع باستمرار، وترصد مستويات الصوت، وترسل الكلام لتحويله إلى نص عندما ينخفض مستوى الصوت، مثلما يحدث في نهاية مقطع كلامي.

### المهمة - تحويل الكلام إلى نص

1. أنشئ تطبيق Python جديدًا على جهاز الكمبيوتر في مجلد باسم `smart-timer` يحتوي على ملف واحد باسم `app.py` وبيئة افتراضية لـ Python.

1. ثبّت حزمة Pip الخاصة بخدمات الكلام. تأكد من تثبيتها من خلال طرفية بعد تفعيل البيئة الافتراضية.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ إذا ظهر لك الخطأ التالي:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > فستحتاج إلى تحديث Pip. نفّذ الأمر التالي، ثم حاول تثبيت الحزمة مرة أخرى
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. أضف عمليات الاستيراد التالية إلى ملف `app.py` :

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    يستورد هذا بعض الفئات المستخدمة للتعرّف على الكلام.

1. أضف التعليمات البرمجية التالية لتعريف بعض الإعدادات:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    استبدل `<key>` بمفتاح API الخاص بخدمة الكلام. واستبدل `<location>` بالموقع الذي استخدمته عند إنشاء مورد خدمة الكلام.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. أضف التعليمات البرمجية التالية لإنشاء أداة التعرّف على الكلام:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. تعمل أداة التعرّف على الكلام في سلسلة محادثات خلفية، حيث تستمع إلى الصوت وتحول أي كلام فيه إلى نص. يمكنك الحصول على النص باستخدام دالة ردّ اتصال، وهي دالة تعرّفها وتمررها إلى أداة التعرّف. في كل مرة يُكتشف فيها كلام، تُستدعى دالة ردّ الاتصال. أضف التعليمات البرمجية التالية لتعريف دالة ردّ الاتصال وتمريرها إلى أداة التعرّف، بالإضافة إلى تعريف دالة لمعالجة النص وكتابته في وحدة التحكم:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. لا تبدأ أداة التعرّف بالاستماع إلا عندما تبدأها صراحةً. أضف التعليمات البرمجية التالية لبدء التعرّف. تعمل هذه العملية في الخلفية، لذا سيحتاج تطبيقك أيضًا إلى حلقة لا نهائية تتضمن انتظارًا لإبقائه قيد التشغيل.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. شغّل هذا التطبيق. تحدث في الميكروفون، وسيظهر الصوت المحوّل إلى نص في وحدة التحكم.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    جرّب أنواعًا مختلفة من الجمل، وكذلك الجمل التي تبدو فيها الكلمات متشابهة في الصوت لكن تختلف معانيها. على سبيل المثال، إذا كنت تتحدث الإنجليزية، فقل 'I want to buy two bananas and an apple too'، ولاحظ كيف سيختار الاستخدام الصحيح لكلمات to وtwo وtoo بناءً على سياق الكلمة، لا على صوتها فقط.

> 💁 يمكنك العثور على هذا الرمز في المجلد [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 نجح برنامج تحويل الكلام إلى نص!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->