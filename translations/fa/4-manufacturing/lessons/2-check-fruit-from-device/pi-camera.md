# گرفتن تصویر - Raspberry Pi

در این بخش از درس، یک حسگر دوربین به Raspberry Pi خود اضافه می‌کنید و تصاویر را از آن می‌خوانید.

## سخت‌افزار

Raspberry Pi به دوربین نیاز دارد.

دوربینی که استفاده خواهید کرد، یک [ماژول دوربین Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)است. این دوربین برای کار با Raspberry Pi طراحی شده و از طریق یک رابط اختصاصی روی Pi به آن متصل می‌شود.

> 💁 این دوربین از [رابط سریال دوربین، پروتکلی از اتحادیهٔ رابط پردازندهٔ صنعت موبایل](https://wikipedia.org/wiki/Camera_Serial_Interface)است که با نام MIPI-CSI شناخته می‌شود. این پروتکلی اختصاصی برای ارسال تصویر است

## اتصال دوربین

دوربین را می‌توان با استفاده از یک کابل نواری به Raspberry Pi متصل کرد.

### وظیفه - اتصال دوربین

![یک دوربین Raspberry Pi](../../../../../translated_images/fa/pi-camera-module.4278753c31bd6e75.webp)

1. Pi را خاموش کنید.

1. کابل نواری همراه دوربین را به دوربین وصل کنید. برای این کار، گیرهٔ پلاستیکی سیاه‌رنگ روی نگهدارنده را به‌آرامی بکشید تا کمی بیرون بیاید، سپس کابل را طوری داخل سوکت بلغزانید که سمت آبی آن رو به بیرون از لنز و نوارهای پین فلزی آن رو به لنز باشد. وقتی کابل کاملاً داخل رفت، گیرهٔ پلاستیکی سیاه‌رنگ را به جای خود برگردانید.

    در مستندات [آماده‌سازی Raspberry Pi برای شروع کار با ماژول دوربین](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![کابل نواری که در ماژول دوربین قرار داده شده است](../../../../../translated_images/fa/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Grove Base Hat را از Pi جدا کنید.

1. کابل نواری را از شکاف دوربین در Grove Base Hat عبور دهید. مطمئن شوید سمت آبی کابل رو به درگاه‌های آنالوگ با برچسب‌های **A0**, **A1** و غیره باشد.

    ![کابل نواری که از Grove Base Hat عبور داده شده است](../../../../../translated_images/fa/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. کابل نواری را در درگاه دوربین روی Pi قرار دهید. بار دیگر، گیرهٔ پلاستیکی سیاه‌رنگ را بالا بکشید، کابل را وارد کنید و سپس گیره را به جای خود برگردانید. سمت آبی کابل باید رو به درگاه‌های USB و اترنت باشد.

    ![کابل نواری متصل به سوکت دوربین روی Pi](../../../../../translated_images/fa/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Grove Base Hat را دوباره نصب کنید.

## برنامه‌نویسی دوربین

اکنون می‌توان Raspberry Pi را با استفاده از کتابخانهٔ پایتون [PiCamera](https://pypi.org/project/picamera/) برای استفاده از دوربین برنامه‌نویسی کرد.

### وظیفه - فعال‌کردن حالت دوربین قدیمی

متأسفانه با انتشار Raspberry Pi OS Bullseye، نرم‌افزار دوربین همراه سیستم‌عامل تغییر کرد و در نتیجه PiCamera دیگر به‌طور پیش‌فرض کار نمی‌کند. جایگزینی به نام PiCamera2 در دست ساخت است، اما هنوز آمادهٔ استفاده نیست.

فعلاً می‌توانید Pi خود را در حالت دوربین قدیمی قرار دهید تا PiCamera کار کند. سوکت دوربین نیز به‌طور پیش‌فرض غیرفعال است، اما با روشن‌کردن نرم‌افزار دوربین قدیمی، سوکت به‌طور خودکار فعال می‌شود.

1. Pi را روشن کنید و منتظر بمانید تا راه‌اندازی شود.

1. VS Code را مستقیماً روی Pi اجرا کنید یا با افزونهٔ Remote SSH به آن متصل شوید.

1. دستورهای زیر را در ترمینال اجرا کنید:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    با این کار تنظیمی برای فعال‌کردن نرم‌افزار دوربین قدیمی تغییر می‌کند و سپس Pi راه‌اندازی مجدد می‌شود تا تنظیم اعمال شود.

1. منتظر بمانید تا Pi راه‌اندازی مجدد شود، سپس VS Code را دوباره اجرا کنید.

### وظیفه - برنامه‌نویسی دوربین

دستگاه را برنامه‌نویسی کنید.

1. از ترمینال، پوشهٔ جدیدی در `pi` دایرکتوری خانگی با نام `fruit-quality-detector`. ایجاد کنید. در این پوشه فایلی با نام `app.py`.

1. این پوشه را در VS Code باز کنید.

1. برای کار با دوربین می‌توانید از کتابخانهٔ پایتون PiCamera استفاده کنید. بستهٔ Pip مربوط به آن را با دستور زیر نصب کنید:

    ```sh
    pip3 install picamera
    ```

1. کد زیر را به فایل `app.py` اضافه کنید:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    این کد چند کتابخانهٔ موردنیاز، از جمله کتابخانهٔ `PiCamera` را وارد می‌کند.

1. برای راه‌اندازی دوربین، کد زیر را به ادامهٔ آن اضافه کنید:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    این کد یک شیء PiCamera ایجاد می‌کند و وضوح تصویر را روی 640x480 تنظیم می‌کند. هرچند وضوح‌های بالاتر نیز پشتیبانی می‌شوند (تا حداکثر 3280x2464)، دسته‌بند تصویر با تصاویر بسیار کوچک‌تری کار می‌کند (227x227) بنابراین نیازی به گرفتن و ارسال تصاویر بزرگ‌تر نیست.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/fa/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    راه‌اندازی دوربین چند ثانیه طول می‌کشد، بنابراین `time.sleep(2)`

1. برای ثبت تصویر به‌صورت دادهٔ باینری، کد زیر را به ادامهٔ آن اضافه کنید:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    این کد یک شیء `BytesIO` ایجاد می‌کند تا دادهٔ باینری را در آن ذخیره کند. تصویر از دوربین به‌صورت فایل JPEG خوانده و در این شیء ذخیره می‌شود. این شیء یک نشانگر موقعیت دارد که مشخص می‌کند در کجای داده قرار دارد تا در صورت نیاز داده‌های بیشتری به انتهای آن نوشته شوند؛ بنابراین خط `image.seek(0)` این موقعیت را به ابتدای داده برمی‌گرداند تا بعداً بتوان همهٔ داده‌ها را خواند.

1. در ادامه، کد زیر را برای ذخیرهٔ تصویر در یک فایل اضافه کنید:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    این کد فایلی با نام `image.jpg` را برای نوشتن باز می‌کند، سپس همهٔ داده‌ها را از شیء `BytesIO` می‌خواند و در فایل می‌نویسد.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. دوربین را به سمت چیزی بگیرید و این کد را اجرا کنید.

1. تصویری گرفته می‌شود و در پوشهٔ فعلی با نام `image.jpg` ذخیره می‌شود. این فایل را در پنل کاوشگر VS Code خواهید دید. برای مشاهدهٔ تصویر، فایل را انتخاب کنید. اگر به چرخاندن نیاز دارد، خط `camera.rotation = 0` را در صورت لزوم تغییر دهید و عکس دیگری بگیرید.

> 💁 می‌توانید این کد را در پوشهٔ [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) پیدا کنید.

😀 برنامهٔ دوربین شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->