# Wio Terminal

دستگاه [Wio Terminal از Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) یک میکروکنترلر سازگار با Arduino است که WiFi و چند حسگر و عملگر داخلی دارد و همچنین درگاه‌هایی برای افزودن حسگرها و عملگرهای بیشتر با استفاده از یک اکوسیستم سخت‌افزاری به نام [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![یک Wio Terminal از Seeed Studios](../../../../../translated_images/fa/wio-terminal.b8299ee16587db9a.webp)

## راه‌اندازی

برای استفاده از Wio Terminal، باید چند نرم‌افزار رایگان روی رایانه‌تان نصب کنید. همچنین پیش از اتصال آن به WiFi، باید میان‌افزار Wio Terminal را به‌روزرسانی کنید.

### تمرین - راه‌اندازی

نرم‌افزارهای موردنیاز را نصب و میان‌افزار را به‌روزرسانی کنید.

1. Visual Studio Code را نصب کنید (VS Code). این ویرایشگری است که برای نوشتن کد دستگاهتان به زبان C/C++ استفاده خواهید کرد. برای دستورالعمل‌های نصب VS Code به [مستندات VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) مراجعه کنید.

    > 💁 یک IDE پرطرفدار دیگر برای توسعهٔ Arduino، [Arduino IDE](https://www.arduino.cc/en/software)است. اگر از قبل با این ابزار آشنا هستید، می‌توانید به‌جای VS Code و PlatformIO از آن استفاده کنید؛ اما دستورالعمل‌های درس‌ها بر اساس استفاده از VS Code ارائه می‌شوند.

1. افزونهٔ PlatformIO برای VS Code را نصب کنید. این افزونه‌ای برای VS Code است که از برنامه‌نویسی میکروکنترلرها به زبان C/C++ پشتیبانی می‌کند. برای دستورالعمل‌های نصب این افزونه در VS Code به [مستندات افزونهٔ PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) مراجعه کنید. این افزونه برای کار با کدهای C و C++ به افزونهٔ Microsoft C/C++ وابسته است و افزونهٔ C/C++ هنگام نصب PlatformIO به‌طور خودکار نصب می‌شود.

1. Wio Terminal را به رایانه‌تان وصل کنید. در قسمت زیرین Wio Terminal یک درگاه USB-C قرار دارد که باید به درگاه USB رایانه‌تان وصل شود. Wio Terminal همراه با یک کابل USB-C به USB-A عرضه می‌شود؛ اما اگر رایانه‌تان فقط درگاه‌های USB-C دارد، باید از کابل USB-C یا مبدل USB-A به USB-C استفاده کنید.

1. برای راه‌اندازی Wio Terminal و به‌روزرسانی میان‌افزار، دستورالعمل‌های [مستندات نمای کلی WiFi در ویکی Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) را دنبال کنید.

## سلام دنیا

در آغاز کار با یک زبان برنامه‌نویسی یا فناوری جدید، رسم است که یک برنامهٔ «سلام دنیا» بسازید؛ برنامه‌ای کوچک که چیزی مانند متن `"Hello World"` را نمایش می‌دهد تا نشان دهد همهٔ ابزارها به‌درستی پیکربندی شده‌اند.

برنامهٔ سلام دنیا برای Wio Terminal اطمینان می‌دهد که Visual Studio Code را به‌درستی نصب کرده‌اید و آن را با PlatformIO برای توسعهٔ میکروکنترلرها راه‌اندازی کرده‌اید.

### ایجاد یک پروژهٔ PlatformIO

اولین گام، ایجاد پروژه‌ای جدید با استفاده از PlatformIO و پیکربندی آن برای Wio Terminal است.

#### تمرین - ایجاد یک پروژهٔ PlatformIO

پروژهٔ PlatformIO را ایجاد کنید.

1. Wio Terminal را به رایانه وصل کنید

1. VS Code را اجرا کنید

1. نماد PlatformIO در نوار منوی کناری قرار دارد:

    ![گزینهٔ منوی PlatformIO](../../../../../translated_images/fa/vscode-platformio-menu.297be26b9733e5c4.webp)

    این گزینهٔ منو را انتخاب کنید و سپس *صفحهٔ اصلی PIO -> باز کردن*

    ![گزینهٔ باز کردن PlatformIO](../../../../../translated_images/fa/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. در صفحهٔ خوشامدگویی، دکمهٔ **+ پروژهٔ جدید** را انتخاب کنید

    ![دکمهٔ پروژهٔ جدید](../../../../../translated_images/fa/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. پروژه را در *راهنمای پروژه*:

    1. پروژه‌تان را نام‌گذاری کنید `nightlight`

    1. از فهرست کشویی *برد* عبارت `WIO` را وارد کنید تا بردها فیلتر شوند، سپس *Seeeduino Wio Terminal*

    1. مقدار *چارچوب* را روی *Arduino*

    1. قرار دهید. گزینهٔ *استفاده از مکان پیش‌فرض* را علامت‌دار نگه دارید، یا علامت آن را بردارید و مکانی برای پروژه‌تان انتخاب کنید

    1. دکمهٔ **پایان** را انتخاب کنید

    ![راهنمای پروژهٔ تکمیل‌شده](../../../../../translated_images/fa/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO مؤلفه‌های لازم برای کامپایل کد Wio Terminal را دانلود و پروژه‌تان را ایجاد می‌کند. این کار ممکن است چند دقیقه طول بکشد.

### بررسی پروژهٔ PlatformIO

کاوشگر VS Code تعدادی از فایل‌ها و پوشه‌هایی را نشان می‌دهد که راهنمای PlatformIO ایجاد کرده است.

#### پوشه‌ها

* `.pio` - این پوشه حاوی داده‌های موقتی موردنیاز PlatformIO، مانند کتابخانه‌ها یا کد کامپایل‌شده است. اگر حذف شود، به‌طور خودکار دوباره ایجاد می‌شود و اگر پروژه‌تان را در سایت‌هایی مانند GitHub به اشتراک می‌گذارید، نیازی نیست آن را به کنترل نسخهٔ کد منبع اضافه کنید.
* `.vscode` - این پوشه حاوی پیکربندی مورد استفادهٔ PlatformIO و VS Code است. اگر حذف شود، به‌طور خودکار دوباره ایجاد می‌شود و اگر پروژه‌تان را در سایت‌هایی مانند GitHub به اشتراک می‌گذارید، نیازی نیست آن را به کنترل نسخهٔ کد منبع اضافه کنید.
* `include` - این پوشه برای فایل‌های سرآیند خارجی موردنیاز هنگام افزودن کتابخانه‌های بیشتر به کدتان است. در هیچ‌یک از این درس‌ها از این پوشه استفاده نخواهید کرد.
* `lib` - این پوشه برای کتابخانه‌های خارجی‌ای است که می‌خواهید از کدتان فراخوانی کنید. در هیچ‌یک از این درس‌ها از این پوشه استفاده نخواهید کرد.
* `src` - این پوشه حاوی کد منبع اصلی برنامهٔ شماست. در ابتدا، فقط یک فایل در آن قرار دارد - `main.cpp`.
* `test` - این پوشه برای قرار دادن آزمون‌های واحد کدتان است

#### فایل‌ها

* `main.cpp` - این فایل در پوشهٔ `src` حاوی نقطهٔ ورود برنامهٔ شماست. این فایل را باز کنید؛ کد زیر را در آن خواهید دید:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    هنگام راه‌اندازی دستگاه، چارچوب Arduino تابع `setup` را یک بار اجرا می‌کند و سپس تابع `loop` را بارها اجرا می‌کند تا زمانی که دستگاه خاموش شود.

* `.gitignore` - این فایل، فایل‌ها و پوشه‌هایی را فهرست می‌کند که هنگام افزودن کدتان به کنترل نسخهٔ کد منبع git، مانند بارگذاری در یک مخزن در GitHub، باید نادیده گرفته شوند.

* `platformio.ini` - این فایل حاوی پیکربندی دستگاه و برنامهٔ شماست. این فایل را باز کنید؛ کد زیر را در آن خواهید دید:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    بخش `[env:seeed_wio_terminal]` حاوی پیکربندی Wio Terminal است. می‌توانید چندین بخش `env` داشته باشید تا کدتان برای چند برد قابل کامپایل باشد.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` سخت‌افزار مورد استفادهٔ Wio Terminal را مشخص می‌کند (یک میکروکنترلر مبتنی بر ATSAMD51)
  * `board = seeed_wio_terminal` نوع برد میکروکنترلر را مشخص می‌کند (Wio Terminal)
  * `framework = arduino` مشخص می‌کند که این پروژه از چارچوب Arduino استفاده می‌کند.

### نوشتن برنامهٔ سلام دنیا

حالا آماده‌اید برنامهٔ سلام دنیا را بنویسید.

#### تمرین - نوشتن برنامهٔ سلام دنیا

برنامهٔ سلام دنیا را بنویسید.

1. فایل `main.cpp` را در VS Code باز کنید

1. کد را مطابق نمونهٔ زیر تغییر دهید:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    تابع `setup` اتصالی به درگاه سریال برقرار می‌کند؛ در این مورد، درگاه USB که برای اتصال Wio Terminal به رایانه‌تان استفاده می‌شود. پارامتر `9600` نرخ [باود](https://wikipedia.org/wiki/Symbol_rate) (که با نام نرخ نماد نیز شناخته می‌شود)، یا سرعتی است که داده‌ها با آن بر حسب بیت‌برثانیه از درگاه سریال فرستاده می‌شوند. این تنظیم یعنی ۹٬۶۰۰ بیت (صفر و یک) داده در هر ثانیه ارسال می‌شود. سپس منتظر می‌ماند تا درگاه سریال آماده شود.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Wio Terminal را در حالت بارگذاری قرار دهید. هر بار که کد جدیدی روی دستگاه بارگذاری می‌کنید، باید این کار را انجام دهید:

    1. کلید روشن/خاموش را دو بار سریع به پایین بکشید؛ هر بار به حالت روشن برمی‌گردد.

    1. چراغ LED وضعیت آبی‌رنگ را در سمت راست درگاه USB بررسی کنید. باید به‌صورت ضربانی روشن و خاموش شود.
    
    [![ویدیویی که نحوهٔ قرار دادن Wio Terminal در حالت بارگذاری را نشان می‌دهد](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    برای تماشای ویدیویی که نحوهٔ انجام این کار را نشان می‌دهد، روی تصویر بالا کلیک کنید.

1. کد را بسازید و روی Wio Terminal بارگذاری کنید

    1. صفحه‌کلید فرمان VS Code را باز کنید

    1. عبارت `PlatformIO Upload` را تایپ کنید تا گزینهٔ بارگذاری را جست‌وجو کنید، سپس *PlatformIO: Upload*

        ![گزینهٔ بارگذاری PlatformIO در صفحه‌کلید فرمان](../../../../../translated_images/fa/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        در صورت نیاز، PlatformIO پیش از بارگذاری کد را به‌طور خودکار می‌سازد.

    1. کد کامپایل و روی Wio Terminal بارگذاری می‌شود

        > 💁 اگر از macOS استفاده می‌کنید، اعلانی با عنوان *DISK NOT EJECTED PROPERLY* نمایش داده می‌شود. دلیلش این است که Wio Terminal در جریان فرایند فلش‌کردن به‌صورت یک درایو متصل می‌شود و هنگام نوشتن کد کامپایل‌شده روی دستگاه، اتصال آن قطع می‌شود. می‌توانید این اعلان را نادیده بگیرید.

    ⚠️ اگر با خطای در دسترس نبودن درگاه بارگذاری روبه‌رو شدید، ابتدا مطمئن شوید Wio Terminal به رایانه وصل است، با استفاده از کلید سمت چپ صفحه روشن شده و در حالت بارگذاری قرار دارد. چراغ سبز زیر دستگاه باید روشن و چراغ آبی باید ضربانی باشد. اگر همچنان خطا دریافت می‌کنید، کلید روشن/خاموش را دوباره دو بار پیاپی سریع به پایین بکشید تا Wio Terminal به حالت بارگذاری برود و بارگذاری را دوباره امتحان کنید./خاموش را دوباره دو بار پیاپی سریع به پایین بکشید تا Wio Terminal به حالت بارگذاری برود و بارگذاری را دوباره امتحان کنید.

PlatformIO یک Serial Monitor دارد که می‌تواند داده‌های ارسالی از Wio Terminal از طریق کابل USB را پایش کند. این کار امکان پایش داده‌های فرستاده‌شده توسط فرمان `Serial.println("Hello World");` را برایتان فراهم می‌کند.

1. صفحه‌کلید فرمان VS Code را باز کنید

1. عبارت `PlatformIO Serial` را تایپ کنید تا گزینهٔ Serial Monitor را جست‌وجو کنید، سپس *PlatformIO: Serial Monitor*

    ![گزینهٔ Serial Monitor در PlatformIO، در صفحه‌کلید فرمان](../../../../../translated_images/fa/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    یک ترمینال جدید باز می‌شود و داده‌های ارسالی از درگاه سریال در این ترمینال نمایش داده می‌شوند:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` هر ۵ ثانیه در Serial Monitor چاپ می‌شود.

> 💁 این کد را می‌توانید در پوشهٔ [کد/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) پیدا کنید.

😀 برنامهٔ «سلام دنیا»ی شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->