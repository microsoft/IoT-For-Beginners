# تبدیل متن به گفتار - دستگاه مجازی اینترنت اشیا

در این بخش از درس، کدی می‌نویسید تا با استفاده از سرویس گفتار، متن را به گفتار تبدیل کنید.

## تبدیل متن به گفتار

از SDK سرویس گفتار که در درس قبل برای تبدیل گفتار به متن استفاده کردید، می‌توان برای تبدیل متن به گفتار نیز استفاده کرد. هنگام درخواست گفتار، باید صدای موردنظر را مشخص کنید، چون گفتار را می‌توان با صداهای گوناگونی تولید کرد.

هر زبان از چندین صدای مختلف پشتیبانی می‌کند و می‌توانید فهرست صداهای پشتیبانی‌شده برای هر زبان را از SDK سرویس گفتار دریافت کنید.

### وظیفه - تبدیل متن به گفتار

1. پروژهٔ `smart-timer` را در VS Code باز کنید و مطمئن شوید محیط مجازی در ترمینال بارگذاری شده است.

1. ماژولِ `SpeechSynthesizer` را از بستهٔ `azure.cognitiveservices.speech` با افزودن آن به importهای موجود وارد کنید:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. در بالای `say` تابع، یک پیکربندی گفتار برای استفاده با تولیدکنندهٔ گفتار ایجاد کنید:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    این کار از همان کلید API، مکان و زبانی استفاده می‌کند که برای تشخیص‌دهنده به کار رفته بود.

1. در پایین این بخش، کد زیر را اضافه کنید تا یک صدا دریافت کرده و آن را در پیکربندی گفتار تنظیم کنید:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    این کار فهرستی از همهٔ صداهای موجود را دریافت می‌کند و سپس نخستین صدایی را پیدا می‌کند که با زبان مورد استفاده مطابقت دارد.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. محتوای تابع `say` را به‌روزرسانی کنید تا برای پاسخ، SSML تولید کند:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. در پایین این بخش، تشخیص گفتار را متوقف کنید، SSML را پخش کنید و سپس تشخیص را دوباره شروع کنید:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    تشخیص هنگام پخش متن متوقف می‌شود تا اعلام شروع تایمر شناسایی و به LUIS ارسال نشود و احتمالاً به‌عنوان درخواستی برای تنظیم تایمر جدید تفسیر نشود.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. برنامه را اجرا کنید و مطمئن شوید برنامهٔ تابع نیز در حال اجراست. چند تایمر تنظیم کنید؛ خواهید شنید که اعلامی صوتی می‌گوید تایمر شما تنظیم شده است و سپس، با پایان تایمر، اعلامی صوتی دیگر پخش می‌شود.

> 💁 این کد را می‌توانید در پوشهٔ [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) پیدا کنید.

😀 برنامهٔ تایمر شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->