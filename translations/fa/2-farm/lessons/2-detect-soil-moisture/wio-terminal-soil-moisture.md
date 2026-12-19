# اندازه‌گیری رطوبت خاک - Wio Terminal

در این بخش از درس، یک حسگر خازنی رطوبت خاک به Wio Terminal خود اضافه می‌کنید و مقادیر آن را می‌خوانید.

## سخت‌افزار

برای Wio Terminal به یک حسگر خازنی رطوبت خاک نیاز دارید.

حسگری که استفاده می‌کنید، یک [حسگر خازنی رطوبت خاک](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)است که با تشخیص ظرفیت خازنی خاک، رطوبت آن را اندازه‌گیری می‌کند؛ این ویژگی با تغییر رطوبت خاک تغییر می‌کند. با افزایش رطوبت خاک، ولتاژ کاهش می‌یابد.

این یک حسگر آنالوگ است، بنابراین به پایه‌های آنالوگ Wio Terminal وصل می‌شود و با استفاده از یک ADC داخلی، مقداری بین ۰ تا ۱٬۰۲۳ ایجاد می‌کند.

### اتصال حسگر رطوبت خاک

حسگر رطوبت خاک Grove را می‌توان به درگاه آنالوگ قابل‌پیکربندی Wio Terminal/یا دیجیتال وصل کرد.

#### تمرین - اتصال حسگر رطوبت خاک

حسگر رطوبت خاک را وصل کنید.

![یک حسگر رطوبت خاک Grove](../../../../../translated_images/fa/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. یک سر کابل Grove را به سوکت روی حسگر رطوبت خاک وصل کنید. این کابل فقط از یک جهت وارد می‌شود.

1. درحالی‌که Wio Terminal از رایانه یا منبع تغذیه دیگری جدا است، سر دیگر کابل Grove را به سوکت Grove سمت راست Wio Terminal وصل کنید؛ وقتی به صفحه‌نمایش نگاه می‌کنید، این سوکت در سمت راست قرار دارد. این سوکت از دکمهٔ روشن/خاموش دورتر است.

![حسگر رطوبت خاک Grove متصل به سوکت سمت راست](../../../../../translated_images/fa/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. حسگر رطوبت خاک را در خاک فرو کنید. روی آن «خط بیشترین عمق» وجود دارد؛ خطی سفید که از عرض حسگر می‌گذرد. حسگر را تا این خط، اما نه فراتر از آن، در خاک فرو کنید.

![حسگر رطوبت خاک Grove در خاک](../../../../../translated_images/fa/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. اکنون می‌توانید Wio Terminal را به رایانهٔ خود وصل کنید.

## برنامه‌نویسی حسگر رطوبت خاک

اکنون می‌توان Wio Terminal را برای استفاده از حسگر رطوبت خاک متصل‌شده برنامه‌نویسی کرد.

### تمرین - برنامه‌نویسی حسگر رطوبت خاک

دستگاه را برنامه‌نویسی کنید.

1. با استفاده از PlatformIO یک پروژهٔ کاملاً جدید برای Wio Terminal ایجاد کنید. نام این پروژه را بگذارید `soil-moisture-sensor`. کد را در `setup` تابع اضافه کنید تا درگاه سریال پیکربندی شود.

    > ⚠️ در صورت نیاز می‌توانید به [دستورالعمل‌های ایجاد پروژهٔ PlatformIO در پروژهٔ ۱، درس ۱ مراجعه کنید](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. برای این حسگر کتابخانه‌ای وجود ندارد؛ در عوض، می‌توانید با استفاده از تابع داخلی Arduino از پایهٔ آنالوگ بخوانید. ابتدا پایهٔ آنالوگ را برای ورودی پیکربندی کنید تا بتوان مقادیر آن را خواند؛ برای این کار، موارد زیر را به [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) تابع اضافه کنید. `setup` این کار را در

    ```cpp
    pinMode(A0, INPUT);
    ```

    پایهٔ `A0` آنالوگِ ترکیبی، که همان پایهٔ آنالوگ/دیجیتال است، به‌عنوان پایهٔ ورودی تنظیم می‌کند تا بتوان ولتاژ را از آن خواند.

1. موارد زیر را به `loop` تابع اضافه کنید تا ولتاژ این پایه خوانده شود:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. زیر این کد، کد زیر را اضافه کنید تا مقدار در درگاه سریال چاپ شود:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. در پایان، یک تأخیر ۱۰ ثانیه‌ای اضافه کنید:

    ```cpp
    delay(10000);
    ```

1. کد را بسازید و در Wio Terminal بارگذاری کنید.

    > ⚠️ در صورت نیاز می‌توانید به [دستورالعمل‌های ایجاد پروژهٔ PlatformIO در پروژهٔ ۱، درس ۱ مراجعه کنید](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. پس از بارگذاری، می‌توانید رطوبت خاک را با استفاده از نمایشگر سریال پایش کنید. کمی آب به خاک اضافه کنید یا حسگر را از خاک بیرون بیاورید و تغییر مقدار را ببینید.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    در خروجی نمونهٔ بالا می‌توانید ببینید که با اضافه‌شدن آب، ولتاژ کاهش می‌یابد.

> 💁 این کد را می‌توانید در پوشهٔ [کد/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) پیدا کنید.

😀 برنامهٔ حسگر رطوبت خاک شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->