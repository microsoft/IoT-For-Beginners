# انتشار دما - Wio Terminal

در این بخش از درس، مقادیر دمایی را که Wio Terminal تشخیص می‌دهد از طریق MQTT منتشر می‌کنید تا بعداً برای محاسبه GDD از آن‌ها استفاده شود.

## انتشار دما

پس از خواندن دما، می‌توان آن را از طریق MQTT برای بخشی از کد «سرور» منتشر کرد تا مقادیر را دریافت و ذخیره کند و برای محاسبهٔ GDD آماده نگه دارد. میکروکنترلرها به‌صورت پیش‌فرض زمان را از اینترنت نمی‌خوانند و با ساعت بلادرنگ زمان را پیگیری نمی‌کنند؛ برای انجام این کار باید دستگاه را برنامه‌ریزی کنید، البته به شرطی که سخت‌افزار لازم را داشته باشد.

برای ساده‌سازی این درس، زمان همراه با داده‌های حسگر ارسال نمی‌شود؛ در عوض، کد سرور می‌تواند بعداً هنگام دریافت پیام‌ها آن را اضافه کند.

### وظیفه

دستگاه را برنامه‌ریزی کنید تا داده‌های دما را منتشر کند.

1. پروژهٔ `temperature-sensor` Wio Terminal را باز کنید

1. مراحل درس ۴ را برای اتصال به MQTT و ارسال داده‌های دورسنجی تکرار کنید. از همان کارگزار عمومی Mosquitto استفاده خواهید کرد.

    مراحل کار عبارت‌اند از:

    - کتابخانه‌های Seeed WiFi و MQTT را به فایل `.ini` اضافه کنید
    - فایل پیکربندی و کد اتصال به WiFi را اضافه کنید
    - کد اتصال به کارگزار MQTT را اضافه کنید
    - کد انتشار داده‌های دورسنجی را اضافه کنید

    > ⚠️ در صورت نیاز، به [دستورالعمل‌های اتصال به MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) و [دستورالعمل‌های ارسال داده‌های دورسنجی](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) در درس ۴ مراجعه کنید.

1. مطمئن شوید که `CLIENT_NAME` در فایل `config.h` هدر، پروژهٔ جاری را نشان می‌دهد:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. برای داده‌های دورسنجی، به‌جای ارسال مقدار نور، مقدار دمای خوانده‌شده از حسگر DHT را در خاصیتی از سند JSON با نام `temperature` با تغییر تابع `loop` در `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. نیازی نیست مقدار دما خیلی مرتب خوانده شود؛ در بازهٔ زمانی کوتاه تغییر چندانی نمی‌کند، بنابراین مقدار `delay` در تابع `loop` را روی ۱۰ دقیقه تنظیم کنید:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 تابع `delay` زمان را برحسب میلی‌ثانیه می‌گیرد؛ بنابراین برای خواناتر بودن، مقدار به‌صورت حاصل یک محاسبه ارسال می‌شود. در هر ثانیه 1,000ms و در هر دقیقه 60s وجود دارد؛ پس 10 × (۶۰ ثانیه در هر دقیقه) × (۱۰۰۰ میلی‌ثانیه در هر ثانیه) تأخیری ۱۰ دقیقه‌ای ایجاد می‌کند.

1. این کد را روی Wio Terminal خود بارگذاری کنید و از نمایشگر سریال برای دیدن دمای ارسالی به کارگزار MQTT استفاده کنید.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 این کد را می‌توانید در پوشهٔ [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) پیدا کنید.

😀 دما را با موفقیت به‌صورت دادهٔ دورسنجی از دستگاه خود منتشر کردید.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->