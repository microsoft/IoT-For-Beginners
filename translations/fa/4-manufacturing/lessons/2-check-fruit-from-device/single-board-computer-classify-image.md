# طبقه‌بندی یک تصویر - سخت‌افزار مجازی اینترنت اشیا و Raspberry Pi

در این بخش از درس، تصویری را که دوربین ثبت کرده است برای طبقه‌بندی به سرویس Custom Vision می‌فرستید.

## ارسال تصاویر به Custom Vision

سرویس Custom Vision یک SDK پایتون دارد که می‌توانید از آن برای طبقه‌بندی تصاویر استفاده کنید.

### وظیفه - ارسال تصاویر به Custom Vision

1. پوشهٔ `fruit-quality-detector` را در VS Code باز کنید. اگر از یک دستگاه مجازی اینترنت اشیا استفاده می‌کنید، مطمئن شوید محیط مجازی در ترمینال در حال اجراست.

1. SDK پایتون برای ارسال تصاویر به Custom Vision به‌صورت یک بستهٔ pip در دسترس است. آن را با فرمان زیر نصب کنید:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. عبارت‌های import زیر را در بالای فایل `app.py` اضافه کنید:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    این کار چند ماژول از کتابخانه‌های Custom Vision را وارد می‌کند: یکی برای احراز هویت با کلید پیش‌بینی، و دیگری برای فراهم‌کردن کلاسی از نوع prediction client که می‌تواند Custom Vision را فراخوانی کند.

1. کد زیر را به انتهای فایل اضافه کنید:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    جایگزین کنید `<prediction_url>` با نشانی اینترنتی‌ای که از پنجرهٔ *نشانی پیش‌بینی* در اوایل این درس کپی کردید. « `<prediction key>` را با کلید پیش‌بینی‌ای که از همان پنجره کپی کردید جایگزین کنید.

1. نشانی اینترنتی پیش‌بینی که در پنجرهٔ *نشانی پیش‌بینی* ارائه شده بود، برای استفاده هنگام فراخوانی مستقیم نقطهٔ پایانی REST طراحی شده است. SDK پایتون از بخش‌های مختلف نشانی اینترنتی در جاهای متفاوت استفاده می‌کند. کد زیر را اضافه کنید تا این نشانی اینترنتی به بخش‌های موردنیاز تقسیم شود:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    این کد نشانی اینترنتی را تقسیم می‌کند و نقطهٔ پایانی `https://<location>.api.cognitive.microsoft.com`، شناسهٔ پروژه و نام تکرار منتشرشده را استخراج می‌کند.

1. با کد زیر یک شیء پیش‌بینی‌گر برای انجام پیش‌بینی ایجاد کنید:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    این‌ها `prediction_credentials` کلید پیش‌بینی را در بر می‌گیرند. سپس از این مقادیر برای ایجاد یک شیء prediction client استفاده می‌شود که به نقطهٔ پایانی اشاره می‌کند.

1. با کد زیر تصویر را به Custom Vision ارسال کنید:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    این کد تصویر را به ابتدای آن برمی‌گرداند و سپس آن را به prediction client می‌فرستد.

1. در پایان، نتایج را با کد زیر نمایش دهید:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    این کد همهٔ پیش‌بینی‌های بازگشتی را پیمایش می‌کند و آن‌ها را در ترمینال نمایش می‌دهد. احتمال‌های بازگشتی اعداد ممیزشناور بین ۰ و ۱ هستند؛ ۰ یعنی احتمال تطبیق با برچسب ۰٪ و ۱ یعنی احتمال آن ۱۰۰٪ است.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. کد را اجرا کنید و دوربین را به‌سمت چند میوه، مجموعه‌ای از تصاویر مناسب، یا میوه‌ای که هنگام استفاده از سخت‌افزار مجازی اینترنت اشیا در وب‌کم دیده می‌شود بگیرید. خروجی را در کنسول خواهید دید:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    می‌توانید تصویر گرفته‌شده و این مقادیر را در برگهٔ **پیش‌بینی‌ها** در Custom Vision ببینید.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/fa/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 این کد را می‌توانید در پوشهٔ [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) یا [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) پیدا کنید.

😀 برنامهٔ طبقه‌بندی کیفیت میوهٔ شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->