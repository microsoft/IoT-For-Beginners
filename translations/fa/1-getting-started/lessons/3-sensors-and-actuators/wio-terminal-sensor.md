# افزودن حسگر - Wio Terminal

در این بخش از درس، از حسگر نور Wio Terminal خود استفاده می‌کنید.

## سخت‌افزار

حسگر این درس یک **حسگر نور** است که از یک [فتودیود](https://wikipedia.org/wiki/Photodiode) برای تبدیل نور به سیگنال الکتریکی استفاده می‌کند. این حسگر آنالوگ، یک مقدار صحیح از ۰ تا ۱٬۰۲۳ ارسال می‌کند که میزان نسبی نور را نشان می‌دهد و با هیچ واحد اندازه‌گیری استانداردی مانند [لوکس](https://wikipedia.org/wiki/Lux).

حسگر نور در Wio Terminal تعبیه شده و از پشت پنجره پلاستیکی شفاف در پشت دستگاه دیده می‌شود.

![حسگر نور در پشت Wio Terminal](../../../../../translated_images/fa/wio-light-sensor.b1f529f3c95f5165.webp)

## برنامه‌نویسی حسگر نور

اکنون می‌توان دستگاه را برای استفاده از حسگر نور داخلی برنامه‌ریزی کرد.

### وظیفه

دستگاه را برنامه‌ریزی کنید.

1. پروژه چراغ شب را که در بخش قبلی این تکلیف ایجاد کردید، در VS Code باز کنید

1. خط زیر را به انتهای `setup` تابع اضافه کنید:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    این خط، پایه‌هایی را پیکربندی می‌کند که برای ارتباط با سخت‌افزار حسگر استفاده می‌شوند.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. محتویات `loop` تابع را حذف کنید.

1. کد زیر را به `loop` تابع که اکنون خالی است اضافه کنید.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    این کد یک مقدار آنالوگ را از پایه `WIO_LIGHT` می‌خواند. این کار مقداری از ۰ تا ۱٬۰۲۳ را از حسگر نور داخلی می‌خواند. سپس این مقدار به درگاه سریال فرستاده می‌شود تا هنگام اجرای این کد بتوانید آن را در Serial Monitor بخوانید. `Serial.print` متن را بدون رفتن به خط بعدی در انتها می‌نویسد، بنابراین هر خط با `Light value:` شروع می‌شود و با مقدار واقعی نور پایان می‌یابد.

1. در انتها یک تأخیر کوتاه یک‌ثانیه‌ای (۱٬۰۰۰ میلی‌ثانیه) به `loop` اضافه کنید، زیرا لازم نیست سطح نور پیوسته بررسی شود. تأخیر، مصرف انرژی دستگاه را کاهش می‌دهد.

    ```cpp
    delay(1000);
    ```

1. Wio Terminal را دوباره به رایانه وصل کنید و مانند قبل کد جدید را بارگذاری کنید.

1. Serial Monitor را وصل کنید. مقادیر نور در ترمینال نمایش داده می‌شوند. حسگر نور را در پشت Wio Terminal بپوشانید و دوباره نمایان کنید تا مقادیر تغییر کنند.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 این کد را می‌توانید در پوشه [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) پیدا کنید.

😀 افزودن حسگر به برنامه چراغ شب شما با موفقیت انجام شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->