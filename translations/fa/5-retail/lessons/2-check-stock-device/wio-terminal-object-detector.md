# فراخوانی آشکارساز اشیا از دستگاه IoT خود - Wio Terminal

پس از انتشار آشکارساز اشیا، می‌توان از آن در دستگاه IoT خود استفاده کرد.

## کپی پروژهٔ دسته‌بندی‌کنندهٔ تصویر

بخش عمدهٔ آشکارساز موجودی شما همان دسته‌بندی‌کنندهٔ تصویری است که در درس قبلی ساختید.

### وظیفه - کپی پروژهٔ دسته‌بندی‌کنندهٔ تصویر

1. ArduCam خود را با دنبال کردن مراحلِ [درس ۲ پروژهٔ تولید](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    به Wio Terminal خود وصل کنید. همچنین ممکن است بخواهید دوربین را در یک موقعیت ثابت قرار دهید؛ برای مثال، کابل را روی یک جعبه یا قوطی آویزان کنید یا دوربین را با چسب دوطرفه به جعبه بچسبانید.

1. با استفاده از PlatformIO یک پروژهٔ کاملاً جدید برای Wio Terminal ایجاد کنید. نام این پروژه را بگذارید `stock-counter`.

1. مراحلِ [درس ۲ پروژهٔ تولید](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) را برای ثبت تصاویر از دوربین تکرار کنید.

1. مراحلِ [درس ۲ پروژهٔ تولید](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) را برای فراخوانی دسته‌بندی‌کنندهٔ تصویر تکرار کنید. بخش عمدهٔ این کد برای آشکارسازی اشیا دوباره استفاده خواهد شد.

## تغییر کد از دسته‌بندی‌کننده به آشکارساز تصویر

کدی که برای دسته‌بندی تصاویر استفاده کردید، بسیار شبیه کدی است که برای آشکارسازی اشیا به کار می‌رود. تفاوت اصلی در نشانی اینترنتی فراخوانی‌شده است که از Custom Vision دریافت کردید و نیز در نتایج فراخوانی.

### وظیفه - تغییر کد از دسته‌بندی‌کننده به آشکارساز تصویر

1. دستور include زیر را به ابتدای `main.cpp` فایل اضافه کنید:

    ```cpp
    #include <vector>
    ```

1. نام `classifyImage` تابع را به `detectStock`تغییر دهید؛ هم نام تابع و هم فراخوانی آن در تابع `buttonPressed` را تغییر دهید.

1. بالای تابع `detectStock` یک آستانه تعریف کنید تا آشکارسازی‌هایی را که احتمال کمی دارند فیلتر کند:

    ```cpp
    const float threshold = 0.3f;
    ```

    برخلاف دسته‌بندی‌کنندهٔ تصویر که برای هر برچسب فقط یک نتیجه برمی‌گرداند، آشکارساز اشیا چندین نتیجه برمی‌گرداند؛ بنابراین باید مواردی را که احتمال کمی دارند فیلتر کرد.

1. بالای تابع `detectStock` تابعی برای پردازش پیش‌بینی‌ها تعریف کنید:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    این تابع فهرستی از پیش‌بینی‌ها را می‌گیرد و آن‌ها را در نمایشگر سریال چاپ می‌کند.

1. در تابع `detectStock` محتوای حلقهٔ `for` را که روی پیش‌بینی‌ها پیمایش می‌کند، با موارد زیر جایگزین کنید:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    این کد پیش‌بینی‌ها را پیمایش می‌کند و احتمال را با آستانه مقایسه می‌کند. همهٔ پیش‌بینی‌هایی که احتمالشان از آستانه بیشتر است به یک `list` افزوده می‌شوند و به تابع `processPredictions` فرستاده می‌شوند.

1. کد خود را بارگذاری و اجرا کنید. دوربین را به سمت اشیای روی قفسه بگیرید و دکمهٔ C را فشار دهید. خروجی را در نمایشگر سریال خواهید دید:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 شاید لازم باشد مقدار `threshold` را برای تصاویرتان به مقداری مناسب تنظیم کنید.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/fa/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 می‌توانید این کد را در پوشهٔ [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) پیدا کنید.

😀 برنامهٔ شمارش موجودی شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->