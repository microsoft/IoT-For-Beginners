# رمزگشایی داده‌های GPS - Wio Terminal

در این بخش از درس، پیام‌های NMEA خوانده‌شده از حسگر GPS توسط Wio Terminal را رمزگشایی می‌کنید و عرض و طول جغرافیایی را استخراج می‌کنید.

## رمزگشایی داده‌های GPS

پس از خواندن داده‌های خام NMEA از درگاه سریال، می‌توان آن‌ها را با استفاده از یک کتابخانهٔ متن‌باز NMEA رمزگشایی کرد.

### وظیفه - رمزگشایی داده‌های GPS

دستگاه را طوری برنامه‌ریزی کنید که داده‌های GPS را رمزگشایی کند.

1. پروژهٔ `gps-sensor` برنامه را باز کنید، اگر از قبل باز نیست

1. یک وابستگی کتابخانه‌ای برای [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) به پروژه‌ها اضافه کنید `platformio.ini` فایل. این کتابخانه حاوی کدی برای رمزگشایی داده‌های NMEA است.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. در `main.cpp`، یک دستور include برای کتابخانهٔ TinyGPSPlus اضافه کنید:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. در زیر اعلانِ `Serial3`، یک شیء TinyGPSPlus برای پردازش جمله‌های NMEA تعریف کنید:

    ```cpp
    TinyGPSPlus gps;
    ```

1. محتوای تابعِ `printGPSData` را به شکل زیر تغییر دهید:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    این کد نویسهٔ بعدی را از درگاه سریال UART می‌خواند و در رمزگشای `gps` NMEA قرار می‌دهد. پس از هر نویسه، بررسی می‌کند که آیا رمزگشا یک جملهٔ معتبر خوانده است یا نه، و سپس بررسی می‌کند که آیا مکان خوانده‌شده معتبر است یا نه. اگر مکان معتبر باشد، آن را همراه با تعداد ماهواره‌هایی که در تعیین این موقعیت نقش داشته‌اند، به نمایشگر سریال می‌فرستد.

1. کد را برای Wio Terminal بسازید و بارگذاری کنید.

1. پس از بارگذاری، می‌توانید داده‌های موقعیت GPS را با استفاده از نمایشگر سریال پایش کنید.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 می‌توانید این کد را در پوشهٔ [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) پیدا کنید.

😀 برنامهٔ حسگر GPS شما با رمزگشایی داده‌ها با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->