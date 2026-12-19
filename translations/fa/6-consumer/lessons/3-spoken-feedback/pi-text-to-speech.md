# تبدیل متن به گفتار - Raspberry Pi

در این بخش از درس، کدی می‌نویسید تا با استفاده از سرویس گفتار، متن را به گفتار تبدیل کنید.

## تبدیل متن به گفتار با استفاده از سرویس گفتار

متن را می‌توان با استفاده از REST API به سرویس گفتار فرستاد تا فایل صوتی‌ای دریافت شود که بتوان آن را در دستگاه اینترنت اشیای شما پخش کرد. هنگام درخواست گفتار، باید صدای موردنظر را مشخص کنید، زیرا گفتار را می‌توان با صداهای گوناگونی تولید کرد.

هر زبان از چندین صدای مختلف پشتیبانی می‌کند و می‌توانید با ارسال یک درخواست REST به سرویس گفتار، فهرست صداهای پشتیبانی‌شده برای هر زبان را دریافت کنید.

### وظیفه - دریافت یک صدا

1. پروژهٔ `smart-timer` را در VS Code باز کنید.

1. کد زیر را بالای `say` تابع قرار دهید تا فهرست صداهای یک زبان را درخواست کند:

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

    این کد تابعی به نامِ `get_voice` تعریف می‌کند که با استفاده از سرویس گفتار، فهرستی از صداها را دریافت می‌کند. سپس نخستین صدایی را پیدا می‌کند که با زبان مورد استفاده مطابقت دارد.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### وظیفه - تبدیل متن به گفتار

1. در زیر این بخش، یک ثابت برای قالب صوتی‌ای تعریف کنید که قرار است از سرویس‌های گفتار دریافت شود. هنگام درخواست صدا، می‌توانید از چندین قالب مختلف استفاده کنید.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    قالبی که می‌توانید استفاده کنید به سخت‌افزارتان بستگی دارد. اگر هنگام پخش صدا با خطای `Invalid sample rate` مواجه شدید، آن را به مقدار دیگری تغییر دهید. می‌توانید فهرست مقادیر پشتیبانی‌شده را در [مستندات REST API تبدیل متن به گفتار در Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)بیابید. باید از قالب صوتیِ `riff` استفاده کنید؛ مقادیری که باید امتحان کنید عبارت‌اند از `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` و `riff-48khz-16bit-mono-pcm`.

1. در زیر این بخش، تابعی به نامِ `get_speech` تعریف کنید که با استفاده از REST API سرویس گفتار، متن را به گفتار تبدیل کند:

    ```python
    def get_speech(text):
    ```

1. در تابعِ `get_speech` ، نشانی اینترنتی موردنظر برای فراخوانی و سرآیندهایی را که باید ارسال شوند تعریف کنید:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    این کد سرآیندها را طوری تنظیم می‌کند که از یک توکن دسترسی تولیدشده استفاده کنند، محتوا را SSML تعیین می‌کند و قالب صوتی موردنیاز را مشخص می‌کند.

1. در زیر این بخش، SSML موردنظر برای ارسال به REST API را تعریف کنید:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    این SSML زبان و صدای مورد استفاده را، همراه با متنی که باید تبدیل شود، تعیین می‌کند.

1. در پایان، کدی به این تابع اضافه کنید تا درخواست REST را ارسال و داده‌های صوتی دودویی را برگرداند:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### وظیفه - پخش صدا

1. در زیرِ `get_speech` تابع، تابع جدیدی برای پخش صدای برگشتی از فراخوانی REST API تعریف کنید:

    ```python
    def play_speech(speech):
    ```

1. دادهٔ `speech` که به این تابع داده می‌شود، همان داده‌های صوتی دودوییِ برگشتی از REST API است. از کد زیر برای بازکردن آن به‌صورت یک فایل موج و فرستادنش به PyAudio جهت پخش صدا استفاده کنید:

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

    این کد از یک جریان PyAudio استفاده می‌کند، درست مانند ضبط صدا. تفاوت این است که در اینجا جریان به‌عنوان جریان خروجی تنظیم شده و داده‌ها از داده‌های صوتی خوانده و به جریان فرستاده می‌شوند.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. محتوای تابعِ `say` را با کد زیر جایگزین کنید:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    این کد متن را به داده‌های صوتی دودویی تبدیل و صدا را پخش می‌کند.

1. برنامه را اجرا کنید و مطمئن شوید که برنامهٔ تابع نیز در حال اجراست. چند زمان‌سنج تنظیم کنید؛ خواهید شنید که اعلام می‌شود زمان‌سنج شما تنظیم شده است و سپس، وقتی زمان‌سنج به پایان می‌رسد، پاسخ صوتی دیگری پخش می‌شود.

    اگر با خطای `Invalid sample rate` مواجه شدید، `playback_format` را مطابق توضیحات بالا تغییر دهید.

> 💁 این کد را می‌توانید در پوشهٔ [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) پیدا کنید.

😀 برنامهٔ زمان‌سنج شما با موفقیت کار کرد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->