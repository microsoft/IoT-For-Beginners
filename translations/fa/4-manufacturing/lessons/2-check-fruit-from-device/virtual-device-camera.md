# ثبت تصویر - سخت‌افزار مجازی اینترنت اشیا

در این بخش از درس، یک حسگر دوربین به دستگاه مجازی اینترنت اشیای خود اضافه می‌کنید و تصویرها را از آن می‌خوانید.

## سخت‌افزار

دستگاه مجازی اینترنت اشیا از یک دوربین شبیه‌سازی‌شده استفاده می‌کند که تصویرها را از فایل‌ها یا وب‌کم شما می‌فرستد.

### افزودن دوربین به CounterFit

برای استفاده از یک دوربین مجازی، باید آن را به برنامه CounterFit اضافه کنید

#### وظیفه - افزودن دوربین به CounterFit

دوربین را به برنامه CounterFit اضافه کنید.

1. یک برنامهٔ Python جدید در رایانه‌تان و در پوشه‌ای به نام `fruit-quality-detector` با یک فایل به نام `app.py` و یک محیط مجازی Python ایجاد کنید و بسته‌های pip مربوط به CounterFit را به آن اضافه کنید.

    > ⚠️ در صورت نیاز می‌توانید به [دستورالعمل‌های ایجاد و راه‌اندازی یک پروژهٔ Python در CounterFit در درس ۱ مراجعه کنید](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. یک بستهٔ Pip دیگر نصب کنید تا یک shim برای CounterFit نصب شود که با شبیه‌سازی برخی از قابلیت‌های [بستهٔ Pip مربوط به Picamera](https://pypi.org/project/picamera/). مطمئن شوید که این بسته را از ترمینالی نصب می‌کنید که محیط مجازی در آن فعال است.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. مطمئن شوید که برنامهٔ وب CounterFit در حال اجراست

1. یک دوربین ایجاد کنید:

    1. در *ایجاد حسگر* در *بخش حسگرها* فهرست کشویی *نوع حسگر* را باز کنید و *دوربین*.

    1. مقدار *نام* را برابر با `Picamera`

    1. دکمهٔ **افزودن** را انتخاب کنید تا دوربین ایجاد شود

    ![تنظیمات دوربین](../../../../../translated_images/fa/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    دوربین ایجاد می‌شود و در فهرست حسگرها نمایش داده می‌شود.

    ![دوربین ایجادشده](../../../../../translated_images/fa/counterfit-camera.001ec52194c8ee5d.webp)

## برنامه‌نویسی دوربین

اکنون می‌توان دستگاه مجازی اینترنت اشیا را برای استفاده از دوربین مجازی برنامه‌نویسی کرد.

### وظیفه - برنامه‌نویسی دوربین

دستگاه را برنامه‌نویسی کنید.

1. مطمئن شوید برنامهٔ `fruit-quality-detector` در VS Code باز است

1. فایل `app.py` را باز کنید

1. کد زیر را در بالای `app.py` اضافه کنید تا برنامه به CounterFit متصل شود:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. کد زیر را به فایل `app.py` اضافه کنید:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    این کد چند کتابخانهٔ موردنیاز را وارد می‌کند، از جمله کلاس `PiCamera` از کتابخانهٔ counterfit_shims_picamera .

1. کد زیر را برای راه‌اندازی دوربین اضافه کنید:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    این کد یک شیء PiCamera ایجاد می‌کند و وضوح را روی ۶۴۰×۴۸۰ تنظیم می‌کند. اگرچه وضوح‌های بالاتر هم پشتیبانی می‌شوند، دسته‌بند تصویر با تصویرهای بسیار کوچک‌تری کار می‌کند (۲۲۷×۲۲۷) پس نیازی به ثبت و ارسال تصویرهای بزرگ‌تر نیست.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. کد زیر را برای ثبت تصویر به‌صورت دادهٔ دودویی اضافه کنید:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    این کد یک شیء `BytesIO` برای نگهداری داده‌های دودویی ایجاد می‌کند. تصویر از دوربین به‌صورت یک فایل JPEG خوانده و در این شیء ذخیره می‌شود. این شیء یک نشانگر موقعیت دارد که مشخص می‌کند در کجای داده قرار دارد تا در صورت نیاز بتوان داده‌های بیشتری را به انتهای آن نوشت؛ بنابراین خط `image.seek(0)` این موقعیت را به ابتدای داده برمی‌گرداند تا بعداً بتوان همهٔ داده‌ها را خواند.

1. در ادامه، کد زیر را برای ذخیرهٔ تصویر در یک فایل اضافه کنید:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    این کد فایلی به نام `image.jpg` را برای نوشتن باز می‌کند، سپس همهٔ داده‌ها را از شیء `BytesIO` می‌خواند و در فایل می‌نویسد.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. تصویری را که دوربین در CounterFit ثبت می‌کند پیکربندی کنید. می‌توانید *منبع* را روی *فایل*, تنظیم کنید و سپس یک فایل تصویری بارگذاری کنید، یا *منبع* را روی *وب‌کم*, تنظیم کنید تا تصویرها از وب‌کم شما ثبت شوند. بعد از انتخاب یک تصویر یا وب‌کم، حتماً دکمهٔ **تنظیم** را انتخاب کنید.

    ![CounterFit با یک فایل به‌عنوان منبع تصویر و یک وب‌کم که در پیش‌نمایش آن فردی در حال نگه‌داشتن موز دیده می‌شود](../../../../../translated_images/fa/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. تصویری ثبت و با نام `image.jpg` در پوشهٔ فعلی ذخیره می‌شود. این فایل را در کاوشگر VS Code خواهید دید. برای مشاهدهٔ تصویر، فایل را انتخاب کنید. اگر تصویر نیاز به چرخاندن دارد، خط `camera.rotation = 0` را در صورت نیاز تغییر دهید و عکس دیگری بگیرید.

> 💁 می‌توانید این کد را در پوشهٔ [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) پیدا کنید.

😀 برنامهٔ دوربین شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->