# تبدیل متن به گفتار - Wio Terminal

در این بخش از درس، متن را به گفتار تبدیل می‌کنید تا بازخورد صوتی ارائه دهید.

## تبدیل متن به گفتار

از SDK خدمات گفتار که در درس قبل برای تبدیل گفتار به متن استفاده کردید، می‌توان برای تبدیل متن به گفتار نیز استفاده کرد.

## دریافت فهرستی از صداها

هنگام درخواست گفتار، باید صدای موردنظر را مشخص کنید، زیرا گفتار را می‌توان با صداهای گوناگونی تولید کرد. هر زبان از مجموعه‌ای از صداهای مختلف پشتیبانی می‌کند و می‌توانید فهرست صداهای پشتیبانی‌شده برای هر زبان را از SDK خدمات گفتار دریافت کنید. محدودیت‌های میکروکنترلرها در اینجا مشکل‌ساز می‌شوند؛ فراخوانی برای دریافت فهرست صداهای پشتیبانی‌شده توسط سرویس‌های تبدیل متن به گفتار، سند JSONای با حجمی بیش از ۷۷ کیلوبایت برمی‌گرداند که پردازش آن برای Wio Terminal بسیار دشوار است. در زمان نگارش این مطلب، فهرست کامل شامل ۲۱۵ صداست که هرکدام با سند JSONای مانند نمونهٔ زیر تعریف شده‌اند:

```json
{
    "Name": "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
    "DisplayName": "Aria",
    "LocalName": "Aria",
    "ShortName": "en-US-AriaNeural",
    "Gender": "Female",
    "Locale": "en-US",
    "StyleList": [
        "chat",
        "customerservice",
        "narration-professional",
        "newscast-casual",
        "newscast-formal",
        "cheerful",
        "empathetic"
    ],
    "SampleRateHertz": "24000",
    "VoiceType": "Neural",
    "Status": "GA"
}
```

این JSON مربوط به صدای **Aria** است که چندین سبک گفتاری دارد. هنگام تبدیل متن به گفتار، تنها چیزی که نیاز دارید shortname است، `en-US-AriaNeural`.

به‌جای دانلود و رمزگشایی کل این فهرست روی میکروکنترلر، باید کد بدون‌سرور دیگری بنویسید تا فهرست صداهای زبان مورد استفاده‌تان را دریافت کند و این کد را از Wio Terminal فراخوانی کنید. سپس کد شما می‌تواند صدای مناسبی را از فهرست انتخاب کند؛ برای مثال، اولین صدایی را که پیدا می‌کند.

### وظیفه - ایجاد یک تابع بدون‌سرور برای دریافت فهرستی از صداها

1. در `smart-timer-trigger` پروژهٔ خود را در VS Code باز کنید و ترمینال را طوری باز کنید که محیط مجازی فعال باشد. اگر فعال نیست، ترمینال را ببندید و دوباره باز کنید.

1. فایل `local.settings.json` را باز کنید و تنظیمات مربوط به کلید و موقعیت مکانی API گفتار را به آن اضافه کنید:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    جایگزین کنید `<key>` را با کلید API منبع سرویس گفتار خود. جایگزین کنید `<location>` را با موقعیت مکانی‌ای که هنگام ایجاد منبع سرویس گفتار انتخاب کردید.

1. یک HTTP trigger جدید با نام `get-voices` به این برنامه اضافه کنید؛ برای این کار، دستور زیر را در ترمینال VS Code و از پوشهٔ ریشهٔ پروژهٔ برنامهٔ توابع اجرا کنید:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    با این کار، یک HTTP trigger با نام `get-voices`.

1. محتوای فایل `__init__.py` را در پوشهٔ `get-voices` با محتوای زیر جایگزین کنید:

    ```python
    import json
    import os
    import requests
    
    import azure.functions as func
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        location = os.environ['SPEECH_LOCATION']
        speech_key = os.environ['SPEECH_KEY']
    
        req_body = req.get_json()
        language = req_body['language']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        voices = filter(lambda x: x['Locale'].lower() == language.lower(), voices_json)
        voices = map(lambda x: x['ShortName'], voices)
    
        return func.HttpResponse(json.dumps(list(voices)), status_code=200)
    ```

    این کد یک درخواست HTTP به نقطهٔ پایانی می‌فرستد تا صداها را دریافت کند. فهرست صداها بلوک بزرگی از JSON است که صداهای همهٔ زبان‌ها را در بر می‌گیرد؛ بنابراین، صداهای مربوط به زبانی که در بدنهٔ درخواست ارسال شده‌اند جدا می‌شوند و سپس shortname استخراج و به‌صورت فهرستی از JSON برگردانده می‌شود. shortname مقداری است که برای تبدیل متن به گفتار لازم است؛ بنابراین فقط همین مقدار برگردانده می‌شود.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. برنامهٔ توابع خود را به‌صورت محلی اجرا کنید. سپس می‌توانید با ابزاری مانند curl، درست همان‌طور که `text-to-timer` HTTP trigger خود را آزمایش کردید، آن را فراخوانی کنید. حتماً زبان را در قالب بدنهٔ JSON ارسال کنید:

    ```json
    {
        "language":"<language>"
    }
    ```

    جایگزین کنید `<language>` را با زبان خود، مانند `en-GB`، یا `zh-CN`.

> 💁 این کد را می‌توانید در پوشهٔ [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) پیدا کنید.

### وظیفه - دریافت صدا از Wio Terminal

1. پروژهٔ `smart-timer` را در VS Code باز کنید، اگر از قبل باز نیست.

1. فایل سرآیند `config.h` را باز کنید و URL برنامهٔ توابع خود را به آن اضافه کنید:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    جایگزین کنید `<URL>` را با URL مربوط به HTTP trigger `get-voices` در برنامهٔ توابع خود. این مقدار همان مقدار `TEXT_TO_TIMER_FUNCTION_URL`است، با این تفاوت که نام تابع `get-voices` به‌جای `text-to-timer`.

1. یک فایل جدید در پوشهٔ `src` ایجاد کنید و نام `text_to_speech.h`را برای آن انتخاب کنید. از این فایل برای تعریف کلاسی استفاده می‌شود که متن را به گفتار تبدیل می‌کند.

1. دستورهای include زیر را به ابتدای فایل جدید `text_to_speech.h` اضافه کنید:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <Seeed_FS.h>
    #include <SD/Seeed_SD.h>
    #include <WiFiClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "speech_to_text.h"
    ```

1. کد زیر را برای تعریف کلاس `TextToSpeech` و همچنین نمونه‌ای از آن که در بقیهٔ برنامه قابل استفاده باشد، اضافه کنید:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. برای فراخوانی برنامهٔ توابع، باید یک کلاینت WiFi تعریف کنید. موارد زیر را به بخش `private` کلاس اضافه کنید:

    ```cpp
    WiFiClient _client;
    ```

1. در بخش `private` فیلدی برای صدای انتخاب‌شده اضافه کنید:

    ```cpp
    String _voice;
    ```

1. به بخش `public` یک تابع `init` اضافه کنید که اولین صدا را دریافت کند:

    ```cpp
    void init()
    {
    }
    ```

1. برای دریافت صداها، باید سند JSONای شامل زبان به برنامهٔ توابع ارسال شود. کد زیر را به تابع `init` اضافه کنید تا این سند JSON ایجاد شود:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. سپس یک `HTTPClient`ایجاد کنید و از آن برای فراخوانی برنامهٔ توابع و دریافت صداها استفاده کنید و سند JSON را در درخواست POST بفرستید:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. در ادامه، کدی اضافه کنید تا کد پاسخ را بررسی کند و اگر مقدار آن ۲۰۰ بود (موفقیت)، فهرست صداها را استخراج کند و اولین مورد را از فهرست دریافت کند:

    ```cpp
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonArray obj = doc.as<JsonArray>();
        _voice = obj[0].as<String>();

        Serial.print("Using voice ");
        Serial.println(_voice);
    }
    else
    {
        Serial.print("Failed to get voices - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. پس از این کار، اتصال کلاینت HTTP را ببندید:

    ```cpp
    httpClient.end();
    ```

1. فایل `main.cpp` را باز کنید و دستور include زیر را در ابتدای آن اضافه کنید تا این فایل سرآیند جدید وارد شود:

    ```cpp
    #include "text_to_speech.h"
    ```

1. در تابع `setup` و در زیر فراخوانی `speechToText.init();`، موارد زیر را برای مقداردهی اولیهٔ کلاس `TextToSpeech` اضافه کنید:

    ```cpp
    textToSpeech.init();
    ```

1. این کد را بسازید، آن را در Wio Terminal بارگذاری کنید و از طریق پایشگر سریال آزمایش کنید. مطمئن شوید برنامهٔ توابع شما در حال اجراست.

    فهرست صداهای دردسترس را که از برنامهٔ توابع برگشته است، همراه با صدای انتخاب‌شده خواهید دید.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    ["en-US-JennyNeural", "en-US-JennyMultilingualNeural", "en-US-GuyNeural", "en-US-AriaNeural", "en-US-AmberNeural", "en-US-AnaNeural", "en-US-AshleyNeural", "en-US-BrandonNeural", "en-US-ChristopherNeural", "en-US-CoraNeural", "en-US-ElizabethNeural", "en-US-EricNeural", "en-US-JacobNeural", "en-US-MichelleNeural", "en-US-MonicaNeural", "en-US-AriaRUS", "en-US-BenjaminRUS", "en-US-GuyRUS", "en-US-ZiraRUS"]
    Using voice en-US-JennyNeural
    Ready.
    ```

## تبدیل متن به گفتار

وقتی صدایی برای استفاده انتخاب کردید، می‌توانید از آن برای تبدیل متن به گفتار استفاده کنید. محدودیت‌های حافظه‌ای مربوط به صداها هنگام تبدیل گفتار به متن نیز وجود دارند؛ بنابراین، باید گفتار را روی کارت SD بنویسید تا برای پخش از طریق ReSpeaker آماده باشد.

> 💁 در درس‌های قبلی این پروژه، از حافظهٔ فلش برای ذخیرهٔ گفتار ضبط‌شده از میکروفون استفاده کردید. در این درس از کارت SD استفاده می‌شود، چون پخش صدا از آن با کتابخانه‌های صوتی Seeed آسان‌تر است.

محدودیت دیگری نیز باید در نظر گرفته شود: داده‌های صوتی دردسترس از سرویس گفتار و قالب‌هایی که Wio Terminal پشتیبانی می‌کند. برخلاف رایانه‌های کامل، کتابخانه‌های صوتی میکروکنترلرها ممکن است در پشتیبانی از قالب‌های صوتی بسیار محدود باشند. برای مثال، کتابخانهٔ Seeed Arduino Audio که می‌تواند صدا را از طریق ReSpeaker پخش کند، فقط از صدای با نرخ نمونه‌برداری ۴۴٫۱ کیلوهرتز پشتیبانی می‌کند. سرویس‌های گفتار Azure می‌توانند صدا را در قالب‌های گوناگونی ارائه کنند، اما هیچ‌کدام از آن‌ها از این نرخ نمونه‌برداری استفاده نمی‌کنند و فقط نرخ‌های ۸، ۱۶، ۲۴ و ۴۸ کیلوهرتز را ارائه می‌دهند. یعنی باید نرخ نمونه‌برداری صدا به ۴۴٫۱ کیلوهرتز تبدیل شود؛ کاری که به منابعی بیش از توان Wio Terminal، به‌ویژه از نظر حافظه، نیاز دارد.

هنگام نیاز به دست‌کاری داده‌ها به این شکل، معمولاً بهتر است از کد بدون‌سرور استفاده کنید، به‌خصوص اگر داده‌ها از طریق یک فراخوانی وب دریافت شده باشند. Wio Terminal می‌تواند یک تابع بدون‌سرور را فراخوانی و متن موردنظر برای تبدیل را ارسال کند؛ سپس تابع بدون‌سرور هم سرویس گفتار را برای تبدیل متن به گفتار فراخوانی می‌کند و هم نرخ نمونه‌برداری صدا را به مقدار موردنیاز تغییر می‌دهد. در پایان می‌تواند صدا را در قالبی برگرداند که Wio Terminal برای ذخیره روی کارت SD و پخش از طریق ReSpeaker به آن نیاز دارد.

### وظیفه - ایجاد یک تابع بدون‌سرور برای تبدیل متن به گفتار

1. در `smart-timer-trigger` پروژهٔ خود را در VS Code باز کنید و ترمینال را طوری باز کنید که محیط مجازی فعال باشد. اگر فعال نیست، ترمینال را ببندید و دوباره باز کنید.

1. یک HTTP trigger جدید با نام `text-to-speech` به این برنامه اضافه کنید؛ برای این کار، دستور زیر را در ترمینال VS Code و از پوشهٔ ریشهٔ پروژهٔ برنامهٔ توابع اجرا کنید:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    با این کار، یک HTTP trigger با نام `text-to-speech`.

1. بستهٔ [librosa](https://librosa.org) در Pip توابعی برای تغییر نرخ نمونه‌برداری صدا دارد؛ بنابراین، آن را به فایل `requirements.txt` اضافه کنید:

    ```sh
    librosa
    ```

    پس از اضافه‌کردن این مورد، بسته‌های Pip را با دستور زیر و از ترمینال VS Code نصب کنید:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ اگر از Linux، از جمله Raspberry Pi OS، استفاده می‌کنید، شاید لازم باشد `libsndfile` را با دستور زیر نصب کنید:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. برای تبدیل متن به گفتار، نمی‌توانید مستقیماً از کلید API گفتار استفاده کنید؛ در عوض باید یک توکن دسترسی درخواست کنید و برای احراز هویت این درخواست، از کلید API استفاده کنید. فایل `__init__.py` را از پوشهٔ `text-to-speech` باز کنید و تمام کد آن را با کد زیر جایگزین کنید:

    ```python
    import io
    import os
    import requests
    
    import librosa
    import soundfile as sf
    import azure.functions as func
    
    location = os.environ['SPEECH_LOCATION']
    speech_key = os.environ['SPEECH_KEY']
    
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    این کد ثابت‌هایی را برای موقعیت مکانی و کلید گفتار تعریف می‌کند که از تنظیمات خوانده می‌شوند. سپس تابع `get_access_token` را تعریف می‌کند که توکن دسترسی سرویس گفتار را دریافت خواهد کرد.

1. در ادامهٔ این کد، موارد زیر را اضافه کنید:

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'

    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        language = req_body['language']
        voice = req_body['voice']
        text = req_body['text']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    
        ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
        ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
        ssml += text
        ssml += '</voice>'
        ssml += '</speak>'
    
        response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    
        raw_audio, sample_rate = librosa.load(io.BytesIO(response.content), sr=48000)
        resampled = librosa.resample(raw_audio, sample_rate, 44100)
        
        output_buffer = io.BytesIO()
        sf.write(output_buffer, resampled, 44100, 'PCM_16', format='wav')
        output_buffer.seek(0)
    
        return func.HttpResponse(output_buffer.read(), status_code=200)
    ```

    این کد HTTP triggerای را تعریف می‌کند که متن را به گفتار تبدیل می‌کند. متن موردنظر برای تبدیل، زبان و صدا را از بدنهٔ JSON تنظیم‌شده در درخواست استخراج می‌کند، مقداری SSML برای درخواست گفتار می‌سازد و سپس API REST مربوطه را با استفاده از توکن دسترسی برای احراز هویت فراخوانی می‌کند. این فراخوانی API REST صدا را به‌شکل فایل WAV مونو با عمق ۱۶ بیت و نرخ نمونه‌برداری ۴۸ کیلوهرتز برمی‌گرداند که با مقدار `playback_format`تعریف شده و به فراخوانی API REST ارسال می‌شود.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. برنامهٔ توابع خود را به‌صورت محلی اجرا کنید یا آن را در فضای ابری مستقر کنید. سپس می‌توانید با ابزاری مانند curl، درست همان‌طور که `text-to-timer` HTTP trigger خود را آزمایش کردید، آن را فراخوانی کنید. حتماً زبان، صدا و متن را در قالب بدنهٔ JSON ارسال کنید:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    جایگزین کنید `<language>` را با زبان خود، مانند `en-GB`، یا `zh-CN`را با زبان خود. جایگزین کنید `<voice>` را با صدایی که می‌خواهید استفاده کنید. جایگزین کنید `<text>` را با متنی که می‌خواهید به گفتار تبدیل کنید. می‌توانید خروجی را در یک فایل ذخیره و با هر پخش‌کنندهٔ صوتی‌ای که فایل‌های WAV را پخش می‌کند، اجرا کنید.

    For example, to convert "Hello" to speech using US English with the Jenny Neural voice, with the function app running locally, you can use the following curl command:

    ```sh
    curl -X GET 'http://localhost:7071/api/text-to-speech' \
         -H 'Content-Type: application/json' \
         -o hello.wav \
         -d '{
           "language":"en-US",
           "voice": "en-US-JennyNeural",
           "text": "Hello"
         }'
    ```

    با این کار، صدا در فایل `hello.wav` در پوشهٔ فعلی ذخیره می‌شود.

> 💁 این کد را می‌توانید در پوشهٔ [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) پیدا کنید.

### وظیفه - دریافت گفتار از Wio Terminal

1. پروژهٔ `smart-timer` را در VS Code باز کنید، اگر از قبل باز نیست.

1. فایل سرآیند `config.h` را باز کنید و URL برنامهٔ توابع خود را به آن اضافه کنید:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    جایگزین کنید `<URL>` را با URL مربوط به HTTP trigger `text-to-speech` در برنامهٔ توابع خود. این مقدار همان مقدار `TEXT_TO_TIMER_FUNCTION_URL`است، با این تفاوت که نام تابع `text-to-speech` به‌جای `text-to-timer`.

1. فایل سرآیند `text_to_speech.h` را باز کنید و متد زیر را به بخش `public` کلاس `TextToSpeech` اضافه کنید:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. به متد `convertTextToSpeech` کد زیر را اضافه کنید تا JSON ارسالی به برنامهٔ توابع ایجاد شود:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    این کد زبان، صدا و متن را در سند JSON می‌نویسد و سپس آن را به یک رشته تبدیل می‌کند.

1. در ادامه، کد زیر را برای فراخوانی برنامهٔ توابع اضافه کنید:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    این کد یک HTTPClient ایجاد می‌کند و سپس با استفاده از سند JSON، درخواست POSTای به HTTP trigger تبدیل متن به گفتار می‌فرستد.

1. اگر فراخوانی موفق باشد، دادهٔ دودویی خامی را که از فراخوانی برنامهٔ توابع برگشته است می‌توان در جریانی به فایلی روی کارت SD نوشت. برای این کار کد زیر را اضافه کنید:

    ```cpp
    if (httpResponseCode == 200)
    {            
        File wav_file = SD.open("SPEECH.WAV", FILE_WRITE);
        httpClient.writeToStream(&wav_file);
        wav_file.close();
    }
    else
    {
        Serial.print("Failed to get speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    این کد پاسخ را بررسی می‌کند و اگر مقدار آن ۲۰۰ بود (موفقیت)، دادهٔ دودویی به‌صورت جریانی در فایلی در ریشهٔ کارت SD با نام `SPEECH.WAV`.

1. در پایان این متد، اتصال HTTP را ببندید:

    ```cpp
    httpClient.end();
    ```

1. متنی که قرار است گفته شود اکنون می‌تواند به صدا تبدیل شود. در `main.cpp` فایل، خط زیر را به انتهای `say` تابع اضافه کنید تا متنِ موردنظر به صدا تبدیل شود:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### وظیفه - پخش صدا از Wio Terminal شما

**به‌زودی**

## استقرار برنامهٔ توابع شما در فضای ابری

دلیل اجرای برنامهٔ توابع به‌صورت محلی این است که `librosa` بستهٔ Pip در لینوکس به کتابخانه‌ای وابستگی دارد که به‌طور پیش‌فرض نصب نیست و باید پیش از اجرای برنامهٔ توابع نصب شود. برنامه‌های توابع بدون سرور هستند؛ هیچ سروری ندارید که خودتان مدیریت کنید، بنابراین نمی‌توانید این کتابخانه را از قبل نصب کنید.

در عوض، برای انجام این کار باید برنامهٔ توابع خود را با استفاده از یک کانتینر Docker مستقر کنید. این کانتینر هر زمان که فضای ابری نیاز داشته باشد نمونهٔ جدیدی از برنامهٔ توابع شما را راه‌اندازی کند، مستقر می‌شود (برای نمونه، وقتی تقاضا از منابع موجود بیشتر شود، یا اگر مدتی از برنامهٔ توابع استفاده نشده باشد و خاموش شود).

دستورالعمل‌های راه‌اندازی برنامهٔ توابع و استقرار آن از طریق Docker را می‌توانید در [مستندات ایجاد یک تابع در لینوکس با استفاده از یک کانتینر سفارشی در Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

پس از استقرار، می‌توانید کد Wio Terminal خود را برای دسترسی به این تابع تغییر دهید:

1. گواهی Azure Functions را به `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIFWjCCBEKgAwIBAgIQDxSWXyAgaZlP1ceseIlB4jANBgkqhkiG9w0BAQsFADBa\r\n"
        "MQswCQYDVQQGEwJJRTESMBAGA1UEChMJQmFsdGltb3JlMRMwEQYDVQQLEwpDeWJl\r\n"
        "clRydXN0MSIwIAYDVQQDExlCYWx0aW1vcmUgQ3liZXJUcnVzdCBSb290MB4XDTIw\r\n"
        "MDcyMTIzMDAwMFoXDTI0MTAwODA3MDAwMFowTzELMAkGA1UEBhMCVVMxHjAcBgNV\r\n"
        "BAoTFU1pY3Jvc29mdCBDb3Jwb3JhdGlvbjEgMB4GA1UEAxMXTWljcm9zb2Z0IFJT\r\n"
        "QSBUTFMgQ0EgMDEwggIiMA0GCSqGSIb3DQEBAQUAA4ICDwAwggIKAoICAQCqYnfP\r\n"
        "mmOyBoTzkDb0mfMUUavqlQo7Rgb9EUEf/lsGWMk4bgj8T0RIzTqk970eouKVuL5R\r\n"
        "IMW/snBjXXgMQ8ApzWRJCZbar879BV8rKpHoAW4uGJssnNABf2n17j9TiFy6BWy+\r\n"
        "IhVnFILyLNK+W2M3zK9gheiWa2uACKhuvgCca5Vw/OQYErEdG7LBEzFnMzTmJcli\r\n"
        "W1iCdXby/vI/OxbfqkKD4zJtm45DJvC9Dh+hpzqvLMiK5uo/+aXSJY+SqhoIEpz+\r\n"
        "rErHw+uAlKuHFtEjSeeku8eR3+Z5ND9BSqc6JtLqb0bjOHPm5dSRrgt4nnil75bj\r\n"
        "c9j3lWXpBb9PXP9Sp/nPCK+nTQmZwHGjUnqlO9ebAVQD47ZisFonnDAmjrZNVqEX\r\n"
        "F3p7laEHrFMxttYuD81BdOzxAbL9Rb/8MeFGQjE2Qx65qgVfhH+RsYuuD9dUw/3w\r\n"
        "ZAhq05yO6nk07AM9c+AbNtRoEcdZcLCHfMDcbkXKNs5DJncCqXAN6LhXVERCw/us\r\n"
        "G2MmCMLSIx9/kwt8bwhUmitOXc6fpT7SmFvRAtvxg84wUkg4Y/Gx++0j0z6StSeN\r\n"
        "0EJz150jaHG6WV4HUqaWTb98Tm90IgXAU4AW2GBOlzFPiU5IY9jt+eXC2Q6yC/Zp\r\n"
        "TL1LAcnL3Qa/OgLrHN0wiw1KFGD51WRPQ0Sh7QIDAQABo4IBJTCCASEwHQYDVR0O\r\n"
        "BBYEFLV2DDARzseSQk1Mx1wsyKkM6AtkMB8GA1UdIwQYMBaAFOWdWTCCR1jMrPoI\r\n"
        "VDaGezq1BE3wMA4GA1UdDwEB/wQEAwIBhjAdBgNVHSUEFjAUBggrBgEFBQcDAQYI\r\n"
        "KwYBBQUHAwIwEgYDVR0TAQH/BAgwBgEB/wIBADA0BggrBgEFBQcBAQQoMCYwJAYI\r\n"
        "KwYBBQUHMAGGGGh0dHA6Ly9vY3NwLmRpZ2ljZXJ0LmNvbTA6BgNVHR8EMzAxMC+g\r\n"
        "LaArhilodHRwOi8vY3JsMy5kaWdpY2VydC5jb20vT21uaXJvb3QyMDI1LmNybDAq\r\n"
        "BgNVHSAEIzAhMAgGBmeBDAECATAIBgZngQwBAgIwCwYJKwYBBAGCNyoBMA0GCSqG\r\n"
        "SIb3DQEBCwUAA4IBAQCfK76SZ1vae4qt6P+dTQUO7bYNFUHR5hXcA2D59CJWnEj5\r\n"
        "na7aKzyowKvQupW4yMH9fGNxtsh6iJswRqOOfZYC4/giBO/gNsBvwr8uDW7t1nYo\r\n"
        "DYGHPpvnpxCM2mYfQFHq576/TmeYu1RZY29C4w8xYBlkAA8mDJfRhMCmehk7cN5F\r\n"
        "JtyWRj2cZj/hOoI45TYDBChXpOlLZKIYiG1giY16vhCRi6zmPzEwv+tk156N6cGS\r\n"
        "Vm44jTQ/rs1sa0JSYjzUaYngoFdZC4OfxnIkQvUIA4TOFmPzNPEFdjcZsgbeEz4T\r\n"
        "cGHTBPK4R28F44qIMCtHRV55VMX53ev6P3hRddJb\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. همهٔ دستورهای include مربوط به `<WiFiClient.h>` را به `<WiFiClientSecure.h>`.

1. همهٔ `WiFiClient` فیلدها را به `WiFiClientSecure`.

1. در هر کلاسی که دارای یک `WiFiClientSecure` فیلد است، سازنده‌ای اضافه کنید و گواهی را در آن سازنده تنظیم کنید:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->