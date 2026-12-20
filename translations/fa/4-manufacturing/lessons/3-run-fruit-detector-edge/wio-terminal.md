# طبقه‌بندی تصویر با استفاده از طبقه‌بند تصویر مبتنی بر IoT Edge - Wio Terminal

در این بخش از درس، از طبقه‌بند تصویرِ در حال اجرا روی دستگاه IoT Edge استفاده می‌کنید.

## استفاده از طبقه‌بند IoT Edge

می‌توان دستگاه IoT را طوری هدایت کرد که از طبقه‌بند تصویر IoT Edge استفاده کند. نشانی اینترنتی طبقه‌بند تصویر `http://<IP address or name>/image`است؛ جایگزین کنید `<IP address or name>` با نشانی IP یا نام میزبان رایانه‌ای که IoT Edge را اجرا می‌کند.

### وظیفه - استفاده از طبقه‌بند IoT Edge

1. پروژهٔ `fruit-quality-detector` را باز کنید، اگر از قبل باز نیست.

1. حذف کنید `CERTIFICATE` از فایل `config.h` .

1. نشانی اینترنتی پیش‌بینی در فایل `config.h` باید به نشانی اینترنتی جدید به‌روزرسانی شود. همچنین می‌توانید `PREDICTION_KEY` را حذف کنید، چون نیازی به آن نیست.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    جایگزین کنید `<URL>` با نشانی اینترنتی طبقه‌بند خود.

1. در `main.cpp`، دستور include مربوط به WiFi Client Secure را تغییر دهید تا نسخهٔ استاندارد HTTP وارد شود:

    ```cpp
    #include <WiFiClient.h>
    ```

1. اعلان `WiFiClient` را به نسخهٔ HTTP تغییر دهید:

    ```cpp
    WiFiClient client;
    ```

1. خطی را که گواهی را روی کلاینت WiFi تنظیم می‌کند پیدا کنید. خط `client.setCACert(CERTIFICATE);` را از تابع `connectWiFi` حذف کنید.

1. در تابع `classifyImage` ، خط `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` را که کلید پیش‌بینی را در سربرگ تنظیم می‌کند، حذف کنید.

1. کد خود را بارگذاری و اجرا کنید. دوربین را به سمت چند میوه بگیرید و دکمهٔ C را فشار دهید. خروجی را در نمایشگر سریال خواهید دید:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 می‌توانید این کد را در پوشهٔ [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) پیدا کنید.

😀 برنامهٔ طبقه‌بندی کیفیت میوهٔ شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->