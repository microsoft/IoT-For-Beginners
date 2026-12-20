# کنترل چراغ شب‌خواب از طریق اینترنت - Wio Terminal

در این بخش از درس، داده‌های تله‌متریِ مربوط به سطح نور را از Wio Terminal خود به کارگزار MQTT ارسال می‌کنید.

## کتابخانه‌های JSON آردوینو را نصب کنید

یکی از روش‌های رایج برای ارسال پیام از طریق MQTT، استفاده از JSON است. کتابخانه‌ای برای JSON در آردوینو وجود دارد که خواندن و نوشتن اسناد JSON را آسان‌تر می‌کند.

### وظیفه

کتابخانه JSON آردوینو را نصب کنید.

1. پروژه چراغ شب‌خواب را در VS Code باز کنید.

1. خط زیر را به‌عنوان یک سطر اضافی به `lib_deps` فهرستِ `platformio.ini` فایل اضافه کنید:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    این عبارت [ArduinoJson](https://arduinojson.org)را وارد می‌کند؛ کتابخانه‌ای برای JSON آردوینو.

## انتشار داده‌های تله‌متری

گام بعدی ایجاد یک سند JSON حاوی داده‌های تله‌متری و ارسال آن به کارگزار MQTT است.

### وظیفه - انتشار داده‌های تله‌متری

داده‌های تله‌متری را به کارگزار MQTT ارسال کنید.

1. کد زیر را به انتهای فایل `config.h` اضافه کنید تا نام موضوع تله‌متری را برای کارگزار MQTT تعریف کنید:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    مقدارِ `CLIENT_TELEMETRY_TOPIC` موضوعی است که دستگاه سطح نور را روی آن منتشر می‌کند.

1. فایل `main.cpp` را باز کنید

1. دستورالعمل زیر را `#include` به ابتدای فایل اضافه کنید:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. کد زیر را داخل تابعِ `loop` درست پیش از `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    این کد سطح نور را می‌خواند و با استفاده از ArduinoJson یک سند JSON شامل این مقدار ایجاد می‌کند. سپس این سند به یک رشته تبدیل می‌شود و کارخواه MQTT آن را در موضوع تله‌متری منتشر می‌کند.

1. کد را در Wio Terminal خود بارگذاری کنید و از Serial Monitor برای مشاهده ارسال سطح نور به کارگزار MQTT استفاده کنید.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 این کد را می‌توانید در پوشه [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) پیدا کنید.

😀 با موفقیت داده‌های تله‌متری را از دستگاه خود ارسال کردید.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->