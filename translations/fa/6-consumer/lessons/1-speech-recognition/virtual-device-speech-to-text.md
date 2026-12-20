# گفتار به متن - دستگاه اینترنت اشیای مجازی

در این بخش از درس، کدی می‌نویسید تا گفتاری را که از میکروفون شما ضبط می‌شود، با استفاده از سرویس گفتار به متن تبدیل کنید.

## تبدیل گفتار به متن

در ویندوز، لینوکس و macOS، می‌توان از SDK پایتون سرویس‌های گفتار برای گوش‌دادن به میکروفون و تبدیل هر گفتار تشخیص‌داده‌شده به متن استفاده کرد. این SDK به‌طور پیوسته گوش می‌دهد، سطح صدا را تشخیص می‌دهد و وقتی سطح صدا افت می‌کند، مثلاً در پایان یک بخش گفتار، گفتار را برای تبدیل به متن ارسال می‌کند.

### وظیفه - تبدیل گفتار به متن

1. یک برنامهٔ جدید پایتون در رایانه‌تان و در پوشه‌ای با نام `smart-timer` با یک فایل به نام `app.py` و یک محیط مجازی پایتون ایجاد کنید.

1. بستهٔ Pip مربوط به سرویس‌های گفتار را نصب کنید. مطمئن شوید که این کار را از ترمینالی انجام می‌دهید که محیط مجازی در آن فعال است.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ اگر خطای زیر را دریافت کردید:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > باید Pip را به‌روزرسانی کنید. این کار را با دستور زیر انجام دهید و سپس دوباره بسته را نصب کنید
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. واردسازی‌های زیر را به فایل `app.py` اضافه کنید:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    این کار برخی کلاس‌های مورد استفاده برای تشخیص گفتار را وارد می‌کند.

1. کد زیر را برای تعریف پیکربندی اضافه کنید:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    جایگزین کنید `<key>` با کلید API سرویس گفتارتان. جایگزین کنید `<location>` با مکانی که هنگام ایجاد منبع سرویس گفتار انتخاب کردید.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. کد زیر را برای ایجاد یک تشخیص‌دهندهٔ گفتار اضافه کنید:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. تشخیص‌دهندهٔ گفتار در یک رشتهٔ پس‌زمینه اجرا می‌شود، به صدا گوش می‌دهد و هر گفتاری را که در آن باشد به متن تبدیل می‌کند. می‌توانید متن را با استفاده از یک تابع فراخوانی دریافت کنید؛ تابعی که خودتان تعریف می‌کنید و به تشخیص‌دهنده می‌دهید. هر بار که گفتاری تشخیص داده شود، تابع فراخوانی اجرا می‌شود. کد زیر را برای تعریف یک تابع فراخوانی و ارسال آن به تشخیص‌دهنده اضافه کنید؛ همچنین تابعی برای پردازش متن تعریف کنید که آن را در کنسول بنویسد:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. تشخیص‌دهنده فقط وقتی شروع به گوش‌دادن می‌کند که صریحاً آن را راه‌اندازی کنید. کد زیر را برای شروع تشخیص اضافه کنید. این کار در پس‌زمینه اجرا می‌شود، بنابراین برنامهٔ شما برای ادامهٔ اجرا به یک حلقهٔ بی‌نهایت همراه با مکث نیز نیاز دارد.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. این برنامه را اجرا کنید. در میکروفون صحبت کنید تا صدای تبدیل‌شده به متن در کنسول نمایش داده شود.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    جمله‌های گوناگون را امتحان کنید، از جمله جمله‌هایی که واژه‌هایشان صدای یکسان اما معنای متفاوتی دارند. برای مثال، اگر به انگلیسی صحبت می‌کنید، بگویید «I want to buy two bananas and an apple too» و توجه کنید که برنامه بر اساس بافت واژه، نه فقط صدای آن، شکل درست to، two و too را به کار می‌برد.

> 💁 می‌توانید این کد را در پوشهٔ [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) پیدا کنید.

😀 برنامهٔ تبدیل گفتار به متن شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->