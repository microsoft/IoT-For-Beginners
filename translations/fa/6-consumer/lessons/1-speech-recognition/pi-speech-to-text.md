# گفتار به متن - Raspberry Pi

در این بخش از درس، کدی می‌نویسید تا با استفاده از سرویس گفتار، گفتار موجود در صدای ضبط‌شده را به متن تبدیل کنید.

## ارسال صدا به سرویس گفتار

صدا را می‌توان با استفاده از REST API به سرویس گفتار فرستاد. برای استفاده از سرویس گفتار، ابتدا باید یک توکن دسترسی درخواست کنید و سپس با استفاده از آن توکن به REST API دسترسی پیدا کنید. این توکن‌های دسترسی پس از ۱۰ دقیقه منقضی می‌شوند؛ بنابراین کد شما باید آن‌ها را مرتب درخواست کند تا همیشه به‌روز باشند.

### وظیفه - دریافت توکن دسترسی

1. پروژهٔ `smart-timer` را روی Pi خود باز کنید.

1. تابعِ `play_audio` را حذف کنید. این تابع دیگر لازم نیست، چون نمی‌خواهید یک تایمر هوشمند آنچه را گفته‌اید برایتان تکرار کند.

1. واردکردن زیر را به ابتدای فایلِ `app.py` اضافه کنید:

    ```python
    import requests
    ```

1. کد زیر را بالای `while True` حلقه اضافه کنید تا چند تنظیم برای سرویس گفتار تعریف شود:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    مقدار `<key>` را با کلید API منبع سرویس گفتار خود جایگزین کنید. مقدار `<location>` را با مکانی که هنگام ایجاد منبع سرویس گفتار انتخاب کردید جایگزین کنید.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. در ادامه، تابع زیر را برای دریافت توکن دسترسی اضافه کنید:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    این تابع یک نقطهٔ پایانی صدور توکن را فراخوانی می‌کند و کلید API را به‌عنوان سربرگ می‌فرستد. این فراخوانی یک توکن دسترسی برمی‌گرداند که می‌توان از آن برای فراخوانی سرویس‌های گفتار استفاده کرد.

1. در ادامه، تابعی تعریف کنید تا گفتار موجود در صدای ضبط‌شده را با استفاده از REST API به متن تبدیل کند:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. درون این تابع، نشانی اینترنتی و سربرگ‌های REST API را تنظیم کنید:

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

    این کار با استفاده از مکان منبع سرویس گفتار، یک نشانی اینترنتی می‌سازد. سپس سربرگ‌ها را با توکن دسترسیِ تابعِ `get_access_token` پر می‌کند و نرخ نمونه‌برداریِ استفاده‌شده برای ضبط صدا را نیز در آن‌ها قرار می‌دهد. در پایان، چند پارامتر برای فرستادن همراه نشانی اینترنتی تعریف می‌کند که زبان گفتار را مشخص می‌کنند.

1. در ادامه، کد زیر را اضافه کنید تا REST API فراخوانی شود و متن برگردانده شود:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    این کد نشانی اینترنتی را فراخوانی می‌کند و مقدار JSON دریافتی در پاسخ را رمزگشایی می‌کند. مقدارِ `RecognitionStatus` در پاسخ نشان می‌دهد که آیا فراخوانی توانسته است گفتار را با موفقیت به متن تبدیل کند، و اگر `Success` باشد، متن از تابع برگردانده می‌شود؛ در غیر این صورت، یک رشتهٔ خالی برگردانده می‌شود.

1. بالای `while True:` حلقه، تابعی تعریف کنید تا متنی را که سرویس گفتار به متن برمی‌گرداند پردازش کند. فعلاً این تابع فقط متن را در کنسول چاپ می‌کند.

    ```python
    def process_text(text):
        print(text)
    ```

1. در نهایت، فراخوانیِ `play_audio` را در `while True` حلقه با فراخوانیِ `convert_speech_to_text` جایگزین کنید و متن را به تابعِ `process_text` بدهید:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. کد را اجرا کنید. دکمه را فشار دهید و در میکروفون صحبت کنید. پس از پایان، دکمه را رها کنید تا صدا به متن تبدیل و در کنسول چاپ شود.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    انواع مختلف جمله‌ها را امتحان کنید، از جمله جمله‌هایی که در آن‌ها واژه‌ها صدای یکسانی دارند اما معنایشان متفاوت است. برای مثال، اگر به انگلیسی صحبت می‌کنید، بگویید «I want to buy two bananas and an apple too» و ببینید که چگونه بر اساس بافت واژه، نه فقط صدای آن، شکل درست to، two و too را به کار می‌برد.

> می‌توانید این کد را در پوشهٔ [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) پیدا کنید.

😀 برنامهٔ گفتار به متن شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->