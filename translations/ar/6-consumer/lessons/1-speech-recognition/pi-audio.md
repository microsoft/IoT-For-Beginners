# التقاط الصوت - Raspberry Pi

في هذا الجزء من الدرس، ستكتب تعليمات برمجية لالتقاط الصوت على Raspberry Pi. سيتحكم زر في التقاط الصوت.

## الأجهزة

يحتاج Raspberry Pi إلى زر للتحكم في التقاط الصوت.

الزر الذي ستستخدمه هو زر Grove. وهو مستشعر رقمي يشغّل إشارة أو يوقفها. يمكن إعداد هذه الأزرار لإرسال إشارة مرتفعة عند الضغط عليها ومنخفضة عند عدم الضغط عليها، أو إشارة منخفضة عند الضغط عليها ومرتفعة عند عدم الضغط عليها.

إذا كنت تستخدم ReSpeaker 2-Mics Pi HAT كميكروفون، فلا حاجة إلى توصيل زر، لأن هذا اللوح مزوّد بزر بالفعل. انتقل إلى القسم التالي.

### توصيل الزر

يمكن توصيل الزر بلوحة Grove Base.

#### مهمة - توصيل الزر

![زر Grove](../../../../../translated_images/ar/grove-button.a70cfbb809a85636.webp)

1. أدخل أحد طرفي كابل Grove في المقبس الموجود على وحدة الزر. لا يمكن إدخاله إلا في اتجاه واحد.

1. أثناء إيقاف تشغيل Raspberry Pi، صِل الطرف الآخر من كابل Grove بالمقبس الرقمي المعلّم **D5** على لوحة Grove Base المتصلة بـ Pi. هذا المقبس هو الثاني من اليسار في صف المقابس المجاور لأطراف GPIO.

![زر Grove متصل بالمقبس D5](../../../../../translated_images/ar/pi-button.c7a1a4f55943341c.webp)

## التقاط الصوت

يمكنك التقاط الصوت من الميكروفون باستخدام تعليمات Python البرمجية.

### مهمة - التقاط الصوت

1. شغّل Pi وانتظر حتى يبدأ التشغيل

1. شغّل VS Code مباشرةً على Pi، أو اتصل به عبر إضافة Remote SSH.

1. تتضمن حزمة PyAudio Pip دوالًا لتسجيل الصوت وتشغيله. وتعتمد هذه الحزمة على بعض مكتبات الصوت التي يجب تثبيتها أولًا. شغّل الأوامر التالية في الطرفية لتثبيتها:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. ثبّت حزمة PyAudio Pip.

    ```sh
    pip3 install pyaudio
    ```

1. أنشئ مجلدًا جديدًا باسم `smart-timer` وأضف ملفًا باسم `app.py` إلى هذا المجلد.

1. أضف الاستيرادات التالية إلى أعلى هذا الملف:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    يستورد هذا `pyaudio` الوحدة، وبعض وحدات Python القياسية للتعامل مع ملفات wave، و `grove.factory` الوحدة لاستيراد `Factory` لإنشاء فئة للزر.

1. أضف أسفل ذلك تعليمات برمجية لإنشاء زر Grove.

    إذا كنت تستخدم ReSpeaker 2-Mics Pi HAT، فاستخدم التعليمات البرمجية التالية:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    ينشئ هذا زرًا على المنفذ **D17**, وهو المنفذ المتصل به زر ReSpeaker 2-Mics Pi HAT. وقد أُعد هذا الزر لإرسال إشارة منخفضة عند الضغط عليه.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    ينشئ هذا زرًا على المنفذ **D5** وقد أُعد لإرسال إشارة مرتفعة عند الضغط عليه.

1. أنشئ أسفل ذلك مثيلًا من الفئة PyAudio للتعامل مع الصوت:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. أعلن رقم بطاقة الأجهزة للميكروفون ومكبر الصوت. سيكون هذا هو رقم البطاقة الذي عثرت عليه بتشغيل `arecord -l` و `aplay -l` سابقًا في هذا الدرس.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    استبدل `<microphone card number>` برقم بطاقة الميكروفونات لديك.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. أعلن أسفل ذلك معدل أخذ العينات المستخدم لالتقاط الصوت وتشغيله. قد تحتاج إلى تغييره وفقًا للأجهزة التي تستخدمها.

    ```python
    rate = 48000 #48KHz
    ```

    إذا ظهرت أخطاء في معدل أخذ العينات عند تشغيل هذه التعليمات البرمجية لاحقًا، فغيّر هذه القيمة إلى `44100` أو `16000`. كلما زادت القيمة، تحسنت جودة الصوت.

1. أنشئ أسفل ذلك دالة جديدة باسم `capture_audio`. وسيتم استدعاؤها لالتقاط الصوت من الميكروفون:

    ```python
    def capture_audio():
    ```

1. أضف داخل هذه الدالة التعليمات التالية لالتقاط الصوت:

    ```python
    stream = audio.open(format = pyaudio.paInt16,
                        rate = rate,
                        channels = 1, 
                        input_device_index = microphone_card_number,
                        input = True,
                        frames_per_buffer = 4096)

    frames = []

    while button.is_pressed():
        frames.append(stream.read(4096))

    stream.stop_stream()
    stream.close()
    ```

    تفتح هذه التعليمات البرمجية دفق إدخال صوت باستخدام كائن PyAudio. وسيلتقط هذا الدفق الصوت من الميكروفون بتردد 16KHz، على هيئة مخازن مؤقتة حجم كل منها 4096 بايت.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. أضف ما يلي إلى نهاية هذه الدالة:

    ```python
    wav_buffer = io.BytesIO()
    with wave.open(wav_buffer, 'wb') as wavefile:
        wavefile.setnchannels(1)
        wavefile.setsampwidth(audio.get_sample_size(pyaudio.paInt16))
        wavefile.setframerate(rate)
        wavefile.writeframes(b''.join(frames))
        wav_buffer.seek(0)

    return wav_buffer
    ```

    تنشئ هذه التعليمات البرمجية مخزنًا مؤقتًا ثنائيًا، وتكتب فيه كل الصوت الملتقط بتنسيق [ملف WAV](https://wikipedia.org/wiki/WAV). وهذه طريقة قياسية لكتابة صوت غير مضغوط إلى ملف. ثم يُعاد هذا المخزن المؤقت.

1. أضف ما يلي `play_audio` دالة لتشغيل مخزن الصوت المؤقت:

    ```python
    def play_audio(buffer):
        stream = audio.open(format = pyaudio.paInt16,
                            rate = rate,
                            channels = 1,
                            output_device_index = speaker_card_number,
                            output = True)
    
        with wave.open(buffer, 'rb') as wf:
            data = wf.readframes(4096)
    
            while len(data) > 0:
                stream.write(data)
                data = wf.readframes(4096)
    
            stream.close()
    ```

    تفتح هذه الدالة دفقًا صوتيًا آخر، ولكن هذه المرة للإخراج، لتشغيل الصوت. وتستخدم الإعدادات نفسها لدفق الإدخال. ثم يُفتح المخزن المؤقت بوصفه ملف wave وتُكتب بياناته إلى دفق الإخراج على دفعات حجم كل منها 4096 بايت، فيُشغّل الصوت. بعد ذلك يُغلق الدفق.

1. أضف التعليمات البرمجية التالية أسفل دالة `capture_audio` لتكرار العملية حتى الضغط على الزر. عند الضغط عليه، يُلتقط الصوت ثم يُشغّل.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. شغّل التعليمات البرمجية. اضغط على الزر وتحدث في الميكروفون. ارفع إصبعك عن الزر عند الانتهاء، وستسمع التسجيل.

    قد تظهر بعض أخطاء ALSA عند إنشاء مثيل PyAudio. ويعود ذلك إلى إعدادات أجهزة الصوت على Pi التي لا تملكها. يمكنك تجاهل هذه الأخطاء.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    إذا ظهر الخطأ التالي:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    فغيّر `rate` إلى 44100 أو 16000.

> 💁 يمكنك العثور على هذه التعليمات البرمجية في مجلد [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 نجح برنامج تسجيل الصوت الذي أنشأته!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->