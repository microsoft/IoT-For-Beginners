# خواندن داده‌های GPS - Wio Terminal

در این بخش از درس، یک حسگر GPS به Wio Terminal خود اضافه می‌کنید و مقادیر را از آن می‌خوانید.

## سخت‌افزار

Wio Terminal به یک حسگر GPS نیاز دارد.

حسگری که استفاده خواهید کرد، یک [حسگر Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)است. این حسگر می‌تواند برای تعیین موقعیت سریع و دقیق به چندین سامانه GPS متصل شود. حسگر از ۲ بخش تشکیل شده است: مدارهای اصلی حسگر و یک آنتن خارجی که با سیمی نازک به آن متصل است تا امواج رادیویی ماهواره‌ها را دریافت کند.

این یک حسگر UART است، بنابراین داده‌های GPS را از طریق UART ارسال می‌کند.

### اتصال حسگر GPS

حسگر Grove GPS را می‌توان به Wio Terminal متصل کرد.

#### تمرین - اتصال حسگر GPS

حسگر GPS را متصل کنید.

![یک حسگر Grove GPS](../../../../../translated_images/fa/grove-gps-sensor.247943bf69b03f0d.webp)

1. یک سر کابل Grove را به درگاه حسگر GPS وصل کنید. کابل فقط از یک جهت وارد می‌شود.

1. درحالی‌که Wio Terminal از رایانه یا منبع تغذیهٔ دیگری جدا است، سر دیگر کابل Grove را به درگاه Grove سمت چپ Wio Terminal وصل کنید؛ وقتی به صفحه نگاه می‌کنید، این همان درگاهی است که به دکمهٔ پاور نزدیک‌تر است.

    ![حسگر Grove GPS متصل به درگاه سمت چپ](../../../../../translated_images/fa/wio-gps-sensor.19fd52b81ce58095.webp)

1. حسگر GPS را طوری قرار دهید که آنتن متصل به آن دیدی رو به آسمان داشته باشد؛ ترجیحاً کنار پنجره‌ای باز یا در فضای بیرون. اگر چیزی جلوی آنتن نباشد، دریافت سیگنالی واضح‌تر آسان‌تر است.

1. اکنون می‌توانید Wio Terminal را به رایانهٔ خود وصل کنید.

1. حسگر GPS دو LED دارد: یک LED آبی که هنگام ارسال داده چشمک می‌زند و یک LED سبز که هنگام دریافت داده از ماهواره‌ها هر ثانیه چشمک می‌زند. هنگام روشن کردن Wio Terminal مطمئن شوید LED آبی چشمک می‌زند. پس از چند دقیقه LED سبز چشمک خواهد زد؛ اگر چنین نشد، شاید لازم باشد آنتن را جابه‌جا کنید.

## برنامه‌نویسی حسگر GPS

اکنون می‌توان Wio Terminal را برای استفاده از حسگر GPS متصل‌شده برنامه‌ریزی کرد.

### تمرین - برنامه‌نویسی حسگر GPS

دستگاه را برنامه‌ریزی کنید.

1. با استفاده از PlatformIO یک پروژهٔ کاملاً جدید برای Wio Terminal ایجاد کنید. نام این پروژه را بگذارید `gps-sensor`. `setup` برای پیکربندی درگاه سریال، در تابع

1. دستور include زیر را به ابتدای فایل `main.cpp` اضافه کنید. این دستور یک فایل سرآیند را وارد می‌کند که توابعی برای پیکربندی درگاه Grove سمت چپ به‌صورت UART دارد.

    ```cpp
    #include <wiring_private.h>
    ```

1. در زیر آن، خط کد زیر را اضافه کنید تا یک اتصال درگاه سریال به درگاه UART تعریف شود:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. باید کدی اضافه کنید تا برخی از کنترل‌کننده‌های سیگنال داخلی به این درگاه سریال هدایت شوند. کد زیر را بعد از اعلان `Serial3` اضافه کنید:

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. در تابع `setup` زیر، جایی که درگاه `Serial` پیکربندی شده است، درگاه سریال UART را با کد زیر پیکربندی کنید:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. در زیر این کد، در تابع `setup` کد زیر را اضافه کنید تا پایهٔ Grove به درگاه سریال متصل شود:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. تابع زیر را پیش از تابع `loop` اضافه کنید تا داده‌های GPS به نمایشگر سریال ارسال شوند:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. در تابع `loop` کد زیر را اضافه کنید تا از درگاه سریال UART خوانده شود و خروجی در نمایشگر سریال چاپ شود:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    این کد از درگاه سریال UART داده می‌خواند. تابع `readStringUntil` تا رسیدن به یک نویسهٔ پایان‌دهنده، که در این مورد نویسهٔ خط جدید است، داده‌ها را می‌خواند. به این ترتیب یک جملهٔ کامل NMEA خوانده می‌شود (جمله‌های NMEA با نویسهٔ خط جدید پایان می‌یابند). تا زمانی که بتوان داده‌ای از درگاه سریال UART خواند، داده خوانده می‌شود و از طریق تابع `printGPSData` به نمایشگر سریال فرستاده می‌شود. وقتی دیگر داده‌ای قابل خواندن نباشد، تابع `loop` برای ۱ ثانیه مکث می‌کند (1,000ms).

1. کد را بسازید و در Wio Terminal بارگذاری کنید.

1. پس از بارگذاری، می‌توانید داده‌های GPS را با استفاده از نمایشگر سریال پایش کنید.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 این کد را می‌توانید در پوشهٔ [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) پیدا کنید.

😀 برنامهٔ حسگر GPS شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->