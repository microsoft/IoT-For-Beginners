# تحويل النص إلى كلام - Raspberry Pi

في هذا الجزء من الدرس، ستكتب تعليمات برمجية لتحويل النص إلى كلام باستخدام خدمة الكلام.

## تحويل النص إلى كلام باستخدام خدمة الكلام

يمكن إرسال النص إلى خدمة الكلام باستخدام واجهة REST API للحصول على الكلام كملف صوتي يمكن تشغيله على جهاز إنترنت الأشياء لديك. عند طلب الكلام، عليك تحديد الصوت المراد استخدامه، إذ يمكن إنشاء الكلام باستخدام مجموعة متنوعة من الأصوات.

تدعم كل لغة مجموعة من الأصوات المختلفة، ويمكنك إرسال طلب REST إلى خدمة الكلام للحصول على قائمة بالأصوات المدعومة لكل لغة.

### المهمة - الحصول على صوت

1. افتح `smart-timer` في VS Code.

1. أضف التعليمة البرمجية التالية فوق `say` الدالة لطلب قائمة الأصوات لإحدى اللغات:

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    تعرّف هذه التعليمة البرمجية دالة باسم `get_voice` تستخدم خدمة الكلام للحصول على قائمة بالأصوات. ثم تعثر على أول صوت يطابق اللغة المستخدمة.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### المهمة - تحويل النص إلى كلام

1. أسفل هذا، عرّف ثابتًا لتنسيق الصوت المطلوب استرداده من خدمات الكلام. عند طلب الصوت، يمكنك الاختيار من بين مجموعة من التنسيقات المختلفة.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    يعتمد التنسيق الذي يمكنك استخدامه على أجهزتك. إذا ظهرت لك أخطاء `Invalid sample rate` عند تشغيل الصوت، فغيّر هذه القيمة إلى قيمة أخرى. يمكنك العثور على قائمة بالقيم المدعومة في [وثائق واجهة REST API لتحويل النص إلى كلام على Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). ستحتاج إلى استخدام `riff` تنسيق الصوت، والقيم التي يمكنك تجربتها هي `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` و `riff-48khz-16bit-mono-pcm`.

1. أسفل هذا، صرّح عن دالة باسم `get_speech` تحوّل النص إلى كلام باستخدام واجهة REST API لخدمة الكلام:

    ```python
    def get_speech(text):
    ```

1. في الدالة `get_speech` ، عرّف عنوان URL المطلوب استدعاؤه والترويسات المطلوب تمريرها:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    تضبط هذه الترويسات لاستخدام رمز وصول مُنشأ، وتضبط المحتوى على SSML، وتحدد تنسيق الصوت المطلوب.

1. أسفل هذا، عرّف SSML المطلوب إرساله إلى واجهة REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    يحدد هذا الـ SSML اللغة والصوت المطلوب استخدامه، إلى جانب النص المراد تحويله.

1. أخيرًا، أضف تعليمات برمجية إلى هذه الدالة لإجراء طلب REST وإرجاع بيانات الصوت الثنائية:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### المهمة - تشغيل الصوت

1. أسفل الدالة `get_speech` ، عرّف دالة جديدة لتشغيل الصوت الذي يعيده استدعاء واجهة REST API:

    ```python
    def play_speech(speech):
    ```

1. إن `speech` الممرر إلى هذه الدالة سيكون بيانات الصوت الثنائية التي أعادتها واجهة REST API. استخدم التعليمة البرمجية التالية لفتحها كملف موجي وتمريرها إلى PyAudio لتشغيل الصوت:

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    تستخدم هذه التعليمة البرمجية تدفق PyAudio، كما هو الحال عند التقاط الصوت. والاختلاف هنا هو أن التدفق يُضبط كتدفق إخراج، وتُقرأ البيانات من بيانات الصوت وتُرسل إلى التدفق.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. استبدل محتويات الدالة `say` بما يلي:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    تحوّل هذه التعليمة البرمجية النص إلى كلام على هيئة بيانات صوتية ثنائية، ثم تشغّل الصوت.

1. شغّل التطبيق، وتأكد من أن تطبيق الدوال قيد التشغيل أيضًا. اضبط بعض المؤقتات، وستسمع استجابة منطوقة تفيد بضبط المؤقت، ثم استجابة منطوقة أخرى عند انتهاء المؤقت.

    إذا ظهرت لك أخطاء `Invalid sample rate` ، فغيّر `playback_format` كما هو موضح أعلاه.

> 💁 يمكنك العثور على هذه التعليمة البرمجية في المجلد [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 لقد نجح برنامج المؤقت لديك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->