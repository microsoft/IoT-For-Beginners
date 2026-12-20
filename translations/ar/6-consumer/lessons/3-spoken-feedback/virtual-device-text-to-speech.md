# تحويل النص إلى كلام - جهاز إنترنت الأشياء الافتراضي

في هذا الجزء من الدرس، ستكتب تعليمات برمجية لتحويل النص إلى كلام باستخدام خدمة الكلام.

## تحويل النص إلى كلام

يمكن استخدام حزمة SDK لخدمات الكلام التي استخدمتها في الدرس السابق لتحويل الكلام إلى نص لتحويل النص مرة أخرى إلى كلام. عند طلب الكلام، عليك تحديد الصوت المطلوب استخدامه، إذ يمكن إنشاء الكلام بأصوات مختلفة.

تدعم كل لغة مجموعة من الأصوات المختلفة، ويمكنك الحصول على قائمة بالأصوات المدعومة لكل لغة من حزمة SDK لخدمات الكلام.

### مهمة - تحويل النص إلى كلام

1. افتح مشروع `smart-timer` في VS Code، وتأكد من تحميل البيئة الافتراضية في الطرفية.

1. استورد `SpeechSynthesizer` من حزمة `azure.cognitiveservices.speech` بإضافته إلى الاستيرادات الحالية:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. فوق الدالة `say` ، أنشئ تهيئة للكلام لاستخدامها مع مُركِّب الكلام:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    يستخدم هذا مفتاح API والموقع واللغة نفسها التي استخدمها أداة التعرّف.

1. أضف أسفل هذا الرمز التعليمات البرمجية التالية للحصول على صوت وتعيينه في تهيئة الكلام:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    يسترد هذا قائمة بجميع الأصوات المتاحة، ثم يعثر على أول صوت يطابق اللغة المستخدمة.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. حدّث محتويات الدالة `say` لإنشاء SSML للاستجابة:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. أوقف التعرّف على الكلام أسفل هذا الرمز، ثم انطق SSML، وبعدها ابدأ التعرّف مرة أخرى:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    يُوقَف التعرّف أثناء نطق النص لتجنب اكتشاف إعلان بدء المؤقت وإرساله إلى LUIS، حيث قد يُفسّر على أنه طلب لتعيين مؤقت جديد.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. شغّل التطبيق، وتأكد من تشغيل تطبيق الدوال أيضًا. عيّن بعض المؤقتات، وستسمع استجابة منطوقة تفيد بتعيين المؤقت، ثم استجابة منطوقة أخرى عند انتهاء المؤقت.

> 💁 يمكنك العثور على هذه التعليمات البرمجية في المجلد [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) .

😀 نجح برنامج المؤقت الخاص بك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->