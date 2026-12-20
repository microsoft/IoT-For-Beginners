# تنظیم تایمر - Wio Terminal

در این بخش از درس، کد بدون‌سرور خود را فراخوانی می‌کنید تا گفتار را تشخیص دهد و بر اساس نتایج، تایمری را در Wio Terminal خود تنظیم کنید.

## تنظیم تایمر

متنی که از فراخوانی تبدیل گفتار به متن دریافت می‌شود، باید برای پردازش به‌وسیلهٔ LUIS به کد بدون‌سرور شما فرستاده شود تا تعداد ثانیه‌های تایمر بازگردانده شود. از این تعداد ثانیه می‌توان برای تنظیم تایمر استفاده کرد.

میکروکنترلرها به‌صورت پیش‌فرض از چندریسمانی در Arduino پشتیبانی نمی‌کنند، بنابراین کلاس‌های تایمر استانداردی مانند آنچه هنگام کدنویسی با Python یا زبان‌های سطح‌بالای دیگر می‌بینید وجود ندارند. در عوض، می‌توانید از کتابخانه‌های تایمر استفاده کنید که با اندازه‌گیری زمان سپری‌شده در `loop` تابع کار می‌کنند و پس از تمام‌شدن زمان، توابع را فراخوانی می‌کنند.

### وظیفه - فرستادن متن به تابع بدون‌سرور

1. پروژهٔ `smart-timer` را در VS Code باز کنید، اگر از قبل باز نیست.

1. فایلِ `config.h` را باز کنید و نشانی اینترنتی برنامهٔ تابع خود را به آن اضافه کنید:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    جایگزین کنید `<URL>` را با نشانی اینترنتی برنامهٔ تابع خود که در مرحلهٔ آخر درس قبل به دست آوردید؛ این نشانی باید به آدرس IP دستگاه محلی‌ای اشاره کند که برنامهٔ تابع روی آن اجرا می‌شود.

1. فایل جدیدی در پوشهٔ `src` با نام `language_understanding.h`ایجاد کنید. از این فایل برای تعریف کلاسی استفاده می‌شود که گفتار تشخیص‌داده‌شده را به برنامهٔ تابع شما می‌فرستد تا با استفاده از LUIS به ثانیه تبدیل شود.

1. موارد زیر را به ابتدای این فایل اضافه کنید:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    این کار برخی فایل‌های سرآیند موردنیاز را وارد می‌کند.

1. کلاسی با نام `LanguageUnderstanding`تعریف کنید و یک نمونه از این کلاس را اعلان کنید:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. برای فراخوانی برنامهٔ تابع خود، باید یک کلاینت WiFi اعلان کنید. موارد زیر را به بخش `private` کلاس اضافه کنید:

    ```cpp
    WiFiClient _client;
    ```

1. در بخش `public` روشی با نام `GetTimerDuration` برای فراخوانی برنامهٔ تابع اعلان کنید:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. در روش `GetTimerDuration` کد زیر را برای ساخت JSON ارسالی به برنامهٔ تابع اضافه کنید:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    این کار متنِ ارسال‌شده به روش `GetTimerDuration` را به JSON زیر تبدیل می‌کند:

    ```json
    {
        "text" : "<text>"
    }
    ```

    که در آن `<text>` متنی است که به تابع فرستاده می‌شود.

1. در ادامه، کد زیر را برای فراخوانی برنامهٔ تابع اضافه کنید:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    این کار یک درخواست POST به برنامهٔ تابع می‌فرستد، بدنهٔ JSON را ارسال می‌کند و کد پاسخ را دریافت می‌کند.

1. کد زیر را در ادامه اضافه کنید:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    این کد کد پاسخ را بررسی می‌کند. اگر مقدار آن ۲۰۰ باشد (موفقیت)، تعداد ثانیه‌های تایمر از بدنهٔ پاسخ دریافت می‌شود. در غیر این صورت، خطایی به نمایشگر سریال فرستاده می‌شود و تعداد ثانیه‌ها روی ۰ تنظیم می‌شود.

1. کد زیر را در انتهای این روش اضافه کنید تا اتصال HTTP بسته شود و تعداد ثانیه‌ها برگردانده شود:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. در فایل `main.cpp` این سرآیند جدید را وارد کنید:

    ```cpp
    #include "speech_to_text.h"
    ```

1. در انتهای تابع `processAudio` روش `GetTimerDuration` را فراخوانی کنید تا مدت‌زمان تایمر به دست آید:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    این کار متن دریافتی از فراخوانی کلاس `SpeechToText` را به تعداد ثانیه‌های تایمر تبدیل می‌کند.

### وظیفه - تنظیم تایمر

می‌توان از تعداد ثانیه‌ها برای تنظیم تایمر استفاده کرد.

1. وابستگی کتابخانه‌ای زیر را به فایل `platformio.ini` اضافه کنید تا کتابخانه‌ای برای تنظیم تایمر اضافه شود:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. دستور include این کتابخانه را به فایل `main.cpp` اضافه کنید:

    ```cpp
    #include <arduino-timer.h>
    ```

1. در بالای تابع `processAudio` کد زیر را اضافه کنید:

    ```cpp
    auto timer = timer_create_default();
    ```

    این کد تایمری با نام `timer`.

1. اعلان می‌کند.

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    در ادامه، کد زیر را اضافه کنید: `say` این تابع در نهایت متن را به گفتار تبدیل می‌کند، اما فعلاً فقط متنِ دریافتی را در نمایشگر سریال می‌نویسد.

1. در پایین تابع `say` کد زیر را اضافه کنید:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    این یک تابع فراخوانی برگشتی است که هنگام پایان‌یافتن تایمر فراخوانی می‌شود. پیامی به آن داده می‌شود تا هنگام پایان تایمر گفته شود. تایمرها می‌توانند تکرار شوند و مقدار بازگشتی این تابع فراخوانی برگشتی این رفتار را کنترل می‌کند؛ این تابع مقدار `false`را برمی‌گرداند تا به تایمر بگوید دوباره اجرا نشود.

1. کد زیر را به انتهای تابع `processAudio` اضافه کنید:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    این کد تعداد کل ثانیه‌ها را بررسی می‌کند و اگر مقدار آن ۰ باشد، از فراخوانی تابع خارج می‌شود تا هیچ تایمری تنظیم نشود. سپس تعداد کل ثانیه‌ها را به دقیقه و ثانیه تبدیل می‌کند.

1. در ادامهٔ این کد، موارد زیر را برای ساخت پیامی که شروع تایمر را اعلام کند اضافه کنید:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. در ادامه، کدی مشابه اضافه کنید تا پیامی برای اعلام پایان تایمر ساخته شود:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. پس از آن، پیام شروع تایمر را بگویید:

    ```cpp
    say(begin_message);
    ```

1. در انتهای این تابع، تایمر را راه‌اندازی کنید:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    این کار تایمر را فعال می‌کند. تایمر برحسب میلی‌ثانیه تنظیم می‌شود، بنابراین تعداد کل ثانیه‌ها در ۱٬۰۰۰ ضرب می‌شود تا به میلی‌ثانیه تبدیل شود. تابع `timerExpired` به‌عنوان تابع فراخوانی برگشتی ارسال می‌شود و `end_message` به‌عنوان آرگومانی برای فرستادن به تابع فراخوانی برگشتی ارسال می‌شود. این تابع فراخوانی برگشتی فقط `void *` آرگومان می‌پذیرد، بنابراین رشته به شکل مناسب تبدیل می‌شود.

1. در نهایت، تایمر باید *تیک بزند*, و این کار در تابع `loop` انجام می‌شود. کد زیر را در انتهای تابع `loop` اضافه کنید:

    ```cpp
    timer.tick();
    ```

1. این کد را بسازید، در Wio Terminal خود بارگذاری کنید و با نمایشگر سریال آن را آزمایش کنید. وقتی در نمایشگر سریال `Ready` را دیدید، دکمهٔ C را فشار دهید (همان دکمه‌ای که در سمت چپ است و به کلید روشن/خاموش نزدیک‌تر است)و صحبت کنید. ۴ ثانیه صدا ضبط می‌شود، به متن تبدیل می‌شود و سپس به برنامهٔ تابع شما فرستاده می‌شود و تایمری تنظیم خواهد شد. مطمئن شوید برنامهٔ تابع شما به‌صورت محلی در حال اجراست.

    زمان شروع و پایان تایمر را خواهید دید.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 می‌توانید این کد را در پوشهٔ [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) پیدا کنید.

😀 برنامهٔ تایمر شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->