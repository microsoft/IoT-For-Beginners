# فراخوانی آشکارساز اشیا از دستگاه IoT شما - سخت‌افزار مجازی IoT و Raspberry Pi

پس از انتشار آشکارساز اشیای شما، می‌توانید از آن در دستگاه IoT خود استفاده کنید.

## کپی پروژهٔ طبقه‌بند تصویر

بخش عمدهٔ آشکارساز موجودی شما با طبقه‌بند تصویری که در درس قبلی ساختید یکسان است.

### وظیفه - کپی پروژهٔ طبقه‌بند تصویر

1. پوشه‌ای با نام `stock-counter` ایجاد کنید؛ اگر از دستگاه IoT مجازی استفاده می‌کنید، این کار را در رایانه‌تان انجام دهید، وگرنه آن را در Raspberry Pi خود ایجاد کنید. اگر از دستگاه IoT مجازی استفاده می‌کنید، حتماً یک محیط مجازی راه‌اندازی کنید.

1. سخت‌افزار دوربین را راه‌اندازی کنید.

    * اگر از Raspberry Pi استفاده می‌کنید، باید PiCamera را نصب کنید. شاید بخواهید دوربین را در یک موقعیت ثابت هم محکم کنید؛ برای مثال، کابل را روی جعبه یا قوطی بیندازید یا دوربین را با چسب دوطرفه به جعبه بچسبانید.
    * اگر از دستگاه IoT مجازی استفاده می‌کنید، باید CounterFit و شیم CounterFit PyCamera را نصب کنید. اگر می‌خواهید از تصاویر ثابت استفاده کنید، چند تصویر ثبت کنید که آشکارساز اشیای شما قبلاً ندیده باشد؛ اگر می‌خواهید از وب‌کم خود استفاده کنید، مطمئن شوید طوری قرار گرفته است که بتواند موجودی‌ای را که تشخیص می‌دهید ببیند.

1. مراحل [درس ۲ پروژهٔ تولید](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) را برای ثبت تصاویر از دوربین دنبال کنید.

1. مراحل [درس ۲ پروژهٔ تولید](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) را برای فراخوانی طبقه‌بند تصویر دنبال کنید. بخش عمدهٔ این کد برای تشخیص اشیا دوباره استفاده خواهد شد.

## تبدیل کد از طبقه‌بند به آشکارساز تصویر

کدی که برای طبقه‌بندی تصاویر استفاده کردید، بسیار شبیه کدی است که برای تشخیص اشیا به کار می‌رود. تفاوت اصلی در متدی است که روی SDK مربوط به Custom Vision فراخوانی می‌شود و نیز در نتایج این فراخوانی است.

### وظیفه - تبدیل کد از طبقه‌بند به آشکارساز تصویر

1. سه خط کدی را که تصویر را طبقه‌بندی و پیش‌بینی‌ها را پردازش می‌کند حذف کنید:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    این سه خط را حذف کنید.

1. کد زیر را برای تشخیص اشیا در تصویر اضافه کنید:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    این کد متد `detect_image` را روی پیش‌بینی‌کننده فراخوانی می‌کند تا آشکارساز اشیا اجرا شود. سپس همهٔ پیش‌بینی‌هایی را که احتمالشان از آستانه بیشتر است جمع‌آوری و در کنسول چاپ می‌کند.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. این کد را اجرا کنید تا تصویری ثبت شود، برای آشکارسازی اشیا به آشکارساز ارسال شود و اشیای شناسایی‌شده چاپ شوند. اگر از دستگاه IoT مجازی استفاده می‌کنید، مطمئن شوید تصویر مناسبی در CounterFit تنظیم شده است یا وب‌کم ما انتخاب شده است. اگر از Raspberry Pi استفاده می‌کنید، مطمئن شوید دوربین به سمت اشیای روی قفسه قرار گرفته است.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 شاید لازم باشد مقدار `threshold` را متناسب با تصاویرتان تنظیم کنید.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/fa/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 این کد را می‌توانید در پوشهٔ [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) یا [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) پیدا کنید.

😀 برنامهٔ شمارش موجودی شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->