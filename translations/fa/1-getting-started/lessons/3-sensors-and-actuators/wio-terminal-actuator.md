# ساخت چراغ خواب - Wio Terminal

در این بخش از درس، یک LED به Wio Terminal خود اضافه می‌کنید و از آن برای ساخت چراغ خواب استفاده می‌کنید.

## سخت‌افزار

چراغ خواب اکنون به یک عملگر نیاز دارد.

این عملگر یک **LED**, یک [دیود نورگسیل](https://wikipedia.org/wiki/Light-emitting_diode) است که با عبور جریان از آن نور ساطع می‌شود. این یک عملگر دیجیتال با ۲ حالت روشن و خاموش است. ارسال مقدار ۱، LED را روشن می‌کند و ارسال ۰ آن را خاموش می‌کند. این یک عملگر Grove خارجی است و باید به Wio Terminal وصل شود.

منطق چراغ خواب در شبه‌کد به این صورت است:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### اتصال LED

LED Grove به‌صورت یک ماژول با مجموعه‌ای از LEDها عرضه می‌شود و می‌توانید رنگ دلخواهتان را انتخاب کنید.

#### وظیفه - اتصال LED

LED را وصل کنید.

![یک LED Grove](../../../../../translated_images/fa/grove-led.6c853be93f473cf2.webp)

1. LED دلخواهتان را انتخاب کنید و پایه‌های آن را در دو سوراخ ماژول LED قرار دهید.

    LEDها دیودهای نورگسیل هستند و دیودها افزاره‌های الکترونیکی‌ای هستند که جریان را فقط در یک جهت عبور می‌دهند. یعنی LED باید در جهت درست وصل شود، وگرنه کار نمی‌کند.

    یکی از پایه‌های LED، پایهٔ مثبت و دیگری پایهٔ منفی است. LED کاملاً گرد نیست و در یک طرف کمی صاف‌تر است. طرفی که کمی صاف‌تر است، پایهٔ منفی است. وقتی LED را به ماژول وصل می‌کنید، مطمئن شوید پایهٔ سمت گرد به سوکتی وصل شده که با علامت **+** در بیرون ماژول مشخص شده است و سمت صاف‌تر به سوکتی وصل شده که به مرکز ماژول نزدیک‌تر است.

1. ماژول LED یک دکمهٔ چرخشی دارد که به شما امکان می‌دهد روشنایی را کنترل کنید. ابتدا آن را با چرخاندن در خلاف جهت عقربه‌های ساعت تا جایی که می‌رود، با استفاده از یک پیچ‌گوشتی چهارسوی کوچک، تا آخر زیاد کنید.

1. یک سر کابل Grove را به سوکت ماژول LED وصل کنید. کابل فقط از یک جهت وارد سوکت می‌شود.

1. درحالی‌که Wio Terminal به رایانه یا منبع تغذیهٔ دیگری وصل نیست، سر دیگر کابل Grove را به سوکت Grove سمت راست Wio Terminal وصل کنید؛ یعنی همان سمتی که هنگام نگاه‌کردن به صفحه در سمت راست شماست. این سوکت از دکمهٔ پاور دورتر است.

    > 💁 سوکت Grove سمت راست را می‌توان با حسگرها و عملگرهای آنالوگ یا دیجیتال به کار برد. سوکت سمت چپ فقط برای حسگرها و عملگرهای I<sup>2</sup>C و دیجیتال است. I<sup>2</sup>C در درسی بعدی بررسی خواهد شد.

![LED Grove متصل به سوکت سمت راست](../../../../../translated_images/fa/wio-led.265a1897e72d7f21.webp)

## برنامه‌نویسی چراغ خواب

اکنون می‌توان چراغ خواب را با استفاده از حسگر نور داخلی و LED Grove برنامه‌نویسی کرد.

### وظیفه - برنامه‌نویسی چراغ خواب

چراغ خواب را برنامه‌نویسی کنید.

1. پروژهٔ چراغ خواب را در VS Code باز کنید که در بخش قبلی این تکلیف ساخته‌اید

1. خط زیر را به انتهای `setup` تابع اضافه کنید:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    این خط پایه‌ای را پیکربندی می‌کند که برای ارتباط با LED از طریق درگاه Grove استفاده می‌شود.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. کد زیر را بلافاصله پیش از `delay` در تابع loop اضافه کنید:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    این کد مقدار `light` را بررسی می‌کند. اگر این مقدار کمتر از 300 باشد، مقدار `HIGH` را به پایهٔ `D0` دیجیتال می‌فرستد. این `HIGH` مقدار ۱ است و LED را روشن می‌کند. اگر نور بیشتر یا مساوی 300 باشد، مقدار `LOW` ۰ به پایه فرستاده می‌شود و LED خاموش می‌شود.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Wio Terminal را دوباره به رایانه وصل کنید و کد جدید را همان‌طور که قبلاً انجام دادید بارگذاری کنید.

1. Serial Monitor را وصل کنید. مقادیر نور در ترمینال نمایش داده می‌شوند.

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

1. حسگر نور را بپوشانید و سپس آن را آزاد کنید. توجه کنید که وقتی شدت نور 300 یا کمتر باشد LED روشن می‌شود و وقتی شدت نور بیشتر از 300 باشد خاموش می‌شود.

![LED متصل به WIO که با تغییر شدت نور روشن و خاموش می‌شود](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 این کد را می‌توانید در پوشهٔ [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) پیدا کنید.

😀 برنامهٔ چراغ خوابتان با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->