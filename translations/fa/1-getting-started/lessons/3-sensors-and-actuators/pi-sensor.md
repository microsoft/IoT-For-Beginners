# ساخت چراغ خواب — Raspberry Pi

در این بخش از درس، یک حسگر نور به Raspberry Pi اضافه می‌کنید.

## سخت‌افزار

حسگر این درس یک **حسگر نور** است که از یک [فوتودیود](https://wikipedia.org/wiki/Photodiode) برای تبدیل نور به سیگنال الکتریکی استفاده می‌کند. این حسگر آنالوگ، عددی بین ۰ تا ۱٬۰۰۰ می‌فرستد که مقدار نسبی نور را نشان می‌دهد و با هیچ واحد استاندارد اندازه‌گیری، مانند [لوکس](https://wikipedia.org/wiki/Lux).

حسگر نور، یک حسگر جانبی Grove است و باید به Grove Base hat روی Raspberry Pi وصل شود.

### اتصال حسگر نور

حسگر نور Grove که برای تشخیص میزان نور استفاده می‌شود، باید به Raspberry Pi وصل شود.

#### تمرین — اتصال حسگر نور

حسگر نور را وصل کنید

![یک حسگر نور Grove](../../../../../translated_images/fa/grove-light-sensor.b8127b7c434e632d.webp)

1. یک سر کابل Grove را به سوکت ماژول حسگر نور وصل کنید. کابل فقط از یک جهت وارد سوکت می‌شود.

1. درحالی‌که Raspberry Pi خاموش است، سر دیگر کابل Grove را به سوکت آنالوگِ **A0** روی Grove Base hat متصل به Pi وصل کنید. این سوکت، دومین سوکت از سمت راست در ردیف سوکت‌های کنار پایه‌های GPIO است.

![حسگر نور Grove متصل به سوکت A0](../../../../../translated_images/fa/pi-light-sensor.66cc1e31fa48cd7d.webp)

## برنامه‌نویسی حسگر نور

اکنون می‌توانید دستگاه را با استفاده از حسگر نور Grove برنامه‌نویسی کنید.

### تمرین — برنامه‌نویسی حسگر نور

دستگاه را برنامه‌نویسی کنید.

1. Pi را روشن کنید و منتظر بمانید تا راه‌اندازی شود

1. پروژهٔ چراغ خواب را که در بخش قبلی این تکلیف ساخته‌اید، در VS Code باز کنید؛ می‌توانید آن را مستقیماً روی Pi اجرا کنید یا با استفاده از افزونهٔ Remote SSH به آن متصل شوید.

1. باز کنید `app.py` فایل را باز کنید و همهٔ کدهای آن را حذف کنید

1. کد زیر را به فایل `app.py` اضافه کنید تا برخی کتابخانه‌های موردنیاز وارد شوند:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    عبارتِ `import time` کتابخانهٔ `time` را وارد می‌کند که در ادامهٔ این تکلیف از آن استفاده خواهد شد.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. کد زیر را پس از کد بالا اضافه کنید تا نمونه‌ای از کلاسی بسازید که حسگر نور را مدیریت می‌کند:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    خطِ `light_sensor = GroveLightSensor(0)` نمونه‌ای از کلاسِ `GroveLightSensor` را ایجاد می‌کند و به پایهٔ **A0** وصل می‌کند؛ این همان پایهٔ آنالوگ Grove است که حسگر نور به آن متصل شده است.

1. پس از کد بالا، یک حلقهٔ بی‌نهایت اضافه کنید تا مقدار حسگر نور خوانده و در کنسول چاپ شود:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    این کد با استفاده از ویژگیِ `light` کلاسِ `GroveLightSensor` مقدار فعلی نور را در مقیاس ۰ تا ۱٬۰۲۳ می‌خواند. این ویژگی مقدار آنالوگ را از پایه می‌خواند و سپس آن را در کنسول چاپ می‌کند.

1. در پایانِ `loop` یک مکث کوتاه یک‌ثانیه‌ای اضافه کنید، چون نیازی نیست میزان نور پیوسته بررسی شود. مکث باعث کاهش مصرف برق دستگاه می‌شود.

    ```python
    time.sleep(1)
    ```

1. در ترمینال VS Code، دستور زیر را اجرا کنید تا برنامهٔ Python شما اجرا شود:

    ```sh
    python3 app.py
    ```

    مقادیر نور در کنسول نمایش داده می‌شوند. حسگر نور را بپوشانید و سپس آن را آشکار کنید؛ مقادیر تغییر می‌کنند:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 این کد را می‌توانید در پوشهٔ [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) پیدا کنید.

😀 افزودن حسگر به برنامهٔ چراغ خواب شما با موفقیت انجام شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->