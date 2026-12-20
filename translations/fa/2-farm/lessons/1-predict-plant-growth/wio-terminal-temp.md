# اندازه‌گیری دما - Wio Terminal

در این بخش از درس، یک حسگر دما به Wio Terminal خود اضافه می‌کنید و مقادیر دما را از آن می‌خوانید.

## سخت‌افزار

Wio Terminal به یک حسگر دما نیاز دارد.

حسگری که استفاده می‌کنید، یک [حسگر رطوبت و دمای DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)است که دو حسگر را در یک بسته ترکیب می‌کند. این حسگر نسبتاً پرطرفدار است و حسگرهای تجاری متعددی دما، رطوبت و گاهی فشار جو را با هم اندازه‌گیری می‌کنند. بخش حسگر دما، یک ترمیستور با ضریب دمایی منفی (NTC) است؛ ترمیستوری که مقاومت آن با افزایش دما کاهش می‌یابد.

این یک حسگر دیجیتال است؛ بنابراین یک ADC داخلی دارد که سیگنال دیجیتالی حاوی داده‌های دما و رطوبت را تولید می‌کند تا ریزکنترل‌گر بتواند آن را بخواند.

### حسگر دما را وصل کنید

حسگر دمای Grove را می‌توان به درگاه دیجیتال Wio Terminal وصل کرد.

#### تمرین - حسگر دما را وصل کنید

حسگر دما را وصل کنید.

![یک حسگر دمای Grove](../../../../../translated_images/fa/grove-dht11.07f8eafceee17004.webp)

1. یک سر کابل Grove را به سوکت حسگر رطوبت و دما وصل کنید. کابل فقط از یک جهت وارد می‌شود.

1. درحالی‌که Wio Terminal به رایانه یا منبع تغذیه دیگری وصل نیست، سر دیگر کابل Grove را به سوکت Grove سمت راست Wio Terminal وصل کنید؛ وقتی به صفحه‌نمایش نگاه می‌کنید، این همان سوکتی است که از دکمهٔ روشن‌وخاموش دورتر است.

![حسگر دمای Grove که به سوکت سمت راست وصل شده است](../../../../../translated_images/fa/wio-temperature-sensor.2934928f38c7f79a.webp)

## حسگر دما را برنامه‌نویسی کنید

اکنون می‌توانید Wio Terminal را برای استفاده از حسگر دمای متصل‌شده برنامه‌نویسی کنید.

### تمرین: حسگر دما را برنامه‌نویسی کنید

دستگاه را برنامه‌نویسی کنید.

1. با استفاده از PlatformIO یک پروژهٔ کاملاً جدید برای Wio Terminal ایجاد کنید. نام این پروژه را بگذارید `temperature-sensor`. در `setup` تابع کد اضافه کنید تا درگاه سریال پیکربندی شود.

    > ⚠️ در صورت نیاز می‌توانید به [دستورالعمل‌های ایجاد پروژهٔ PlatformIO در پروژهٔ ۱، درس ۱ مراجعه کنید](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. وابستگی کتابخانهٔ Seeed Grove Humidity and Temperature را به فایل `platformio.ini` پروژه اضافه کنید:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ در صورت نیاز می‌توانید به [دستورالعمل‌های افزودن کتابخانه‌ها به پروژهٔ PlatformIO در پروژهٔ ۱، درس ۴ مراجعه کنید](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. دستورالعمل‌های زیر را `#include` در بالای فایل و زیر دستورهای موجود `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    اضافه کنید. این کار فایل‌های لازم برای تعامل با حسگر را وارد می‌کند. فایل سرآیند `DHT.h` حاوی کد خود حسگر است و افزودن سرآیند `SPI.h` تضمین می‌کند که هنگام کامپایل برنامه، کد لازم برای ارتباط با حسگر به آن پیوند داده شود.

1. پیش از تابع`setup` ، حسگر DHT را تعریف کنید:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    این دستور یک نمونه از کلاس `DHT` را تعریف می‌کند که مدیریت **دی**جیتال **ر**طوبت و **د**ما `D0`را بر عهده دارد. این حسگر به درگاه *DHT11* وصل است؛ کتابخانه‌ای که استفاده می‌کنید از گونه‌های دیگر این حسگر نیز پشتیبانی می‌کند.

1. در تابع `setup` ، کدی برای راه‌اندازی اتصال سریال اضافه کنید:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. در انتهای تابع `setup` ، پس از آخرین `delay`، فراخوانی‌ای برای راه‌اندازی حسگر DHT اضافه کنید:

    ```cpp
    dht.begin();
    ```

1. در تابع `loop` ، کدی اضافه کنید تا حسگر فراخوانی شود و دما در درگاه سریال چاپ شود:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    این کد یک آرایهٔ خالی شامل ۲ مقدار اعشاری تعریف می‌کند و آن را به فراخوانی `readTempAndHumidity` روی نمونهٔ `DHT` می‌دهد. این فراخوانی آرایه را با دو مقدار پر می‌کند: رطوبت در خانهٔ صفر آرایه قرار می‌گیرد (به یاد داشته باشید که در C++ آرایه‌ها از صفر شماره‌گذاری می‌شوند؛ بنابراین خانهٔ صفر، خانهٔ «اول» آرایه است)و دما در خانهٔ اول قرار می‌گیرد.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. کد را بسازید و در Wio Terminal بارگذاری کنید.

    > ⚠️ در صورت نیاز می‌توانید به [دستورالعمل‌های ایجاد پروژهٔ PlatformIO در پروژهٔ ۱، درس ۱ مراجعه کنید](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. پس از بارگذاری، می‌توانید با استفاده از پایشگر سریال دما را مشاهده کنید:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 این کد را می‌توانید در پوشهٔ [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) پیدا کنید.

😀 برنامهٔ حسگر دمای شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->