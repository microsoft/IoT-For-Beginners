# شمارش موجودی با دستگاه IoT شما - Wio Terminal

می‌توان از ترکیب پیش‌بینی‌ها و جعبه‌های مرزی آن‌ها برای شمارش موجودی در یک تصویر استفاده کرد.

## شمارش موجودی

![۴ قوطی رب گوجه‌فرنگی که دور هرکدام جعبهٔ مرزی کشیده شده است](../../../../../translated_images/fa/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

در تصویر بالا، جعبه‌های مرزی کمی با هم هم‌پوشانی دارند. اگر این هم‌پوشانی بسیار بیشتر بود، ممکن بود جعبه‌های مرزی به یک شیء واحد اشاره کنند. برای شمارش درست اشیا، باید جعبه‌هایی را که هم‌پوشانی قابل‌توجهی دارند نادیده بگیرید.

### تمرین - شمارش موجودی با نادیده‌گرفتن هم‌پوشانی

1. پروژهٔ `stock-counter` را باز کنید، اگر از قبل باز نیست.

1. بالای تابعِ `processPredictions` کد زیر را اضافه کنید:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    این مقدار درصد هم‌پوشانی مجاز را پیش از آنکه جعبه‌های مرزی متعلق به یک شیء واحد در نظر گرفته شوند، تعیین می‌کند. مقدار 0.20 نشان‌دهندهٔ ۲۰٪ هم‌پوشانی است.

1. در زیر این بخش و بالای تابعِ `processPredictions` کد زیر را برای محاسبهٔ هم‌پوشانی میان دو مستطیل اضافه کنید:

    ```cpp
    struct Point {
        float x, y;
    };

    struct Rect {
        Point topLeft, bottomRight;
    };

    float area(Rect rect)
    {
        return abs(rect.bottomRight.x - rect.topLeft.x) * abs(rect.bottomRight.y - rect.topLeft.y);
    }
     
    float overlappingArea(Rect rect1, Rect rect2)
    {
        float left = max(rect1.topLeft.x, rect2.topLeft.x);
        float right = min(rect1.bottomRight.x, rect2.bottomRight.x);
        float top = max(rect1.topLeft.y, rect2.topLeft.y);
        float bottom = min(rect1.bottomRight.y, rect2.bottomRight.y);
    
    
        if ( right > left && bottom > top )
        {
            return (right-left)*(bottom-top);
        }
        
        return 0.0f;
    }
    ```

    این کد یک `Point` struct برای ذخیرهٔ نقاط روی تصویر تعریف می‌کند و یک `Rect` struct برای تعریف مستطیلی با استفاده از مختصات گوشهٔ بالا-چپ و پایین-راست. سپس یک تابعِ `area` تعریف می‌کند که مساحت مستطیل را با استفاده از مختصات گوشهٔ بالا-چپ و پایین-راست محاسبه می‌کند.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. در زیرِ `overlappingArea` تابع، تابعی برای تبدیل جعبهٔ مرزی به یک `Rect`:

    ```cpp
    Rect rectFromBoundingBox(JsonVariant prediction)
    {
        JsonObject bounding_box = prediction["boundingBox"].as<JsonObject>();
    
        float left = bounding_box["left"].as<float>();
        float top = bounding_box["top"].as<float>();
        float width = bounding_box["width"].as<float>();
        float height = bounding_box["height"].as<float>();
    
        Point topLeft = {left, top};
        Point bottomRight = {left + width, top + height};
    
        return {topLeft, bottomRight};
    }
    ```

    این تابع یک پیش‌بینی را از آشکارساز شیء دریافت می‌کند، جعبهٔ مرزی را استخراج می‌کند و با استفاده از مقادیر آن، یک مستطیل تعریف می‌کند. ضلع راست از جمع ضلع چپ و عرض محاسبه می‌شود. ضلع پایین نیز از جمع ضلع بالا و ارتفاع به دست می‌آید.

1. باید پیش‌بینی‌ها را با یکدیگر مقایسه کرد و اگر هم‌پوشانی میان دو پیش‌بینی از آستانه بیشتر بود، یکی از آن‌ها را حذف کرد. آستانهٔ هم‌پوشانی به‌صورت درصد است؛ بنابراین برای بررسی اینکه هم‌پوشانی از درصد تعیین‌شدهٔ جعبهٔ مرزی بیشتر است، نه درصد تعیین‌شدهٔ کل تصویر، باید آن را در اندازهٔ کوچک‌ترین جعبهٔ مرزی ضرب کرد. ابتدا محتوای تابعِ `processPredictions` را حذف کنید.

1. کد زیر را به تابعِ خالیِ `processPredictions` اضافه کنید:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for (int i = 0; i < predictions.size(); ++i)
    {
        Rect prediction_1_rect = rectFromBoundingBox(predictions[i]);
        float prediction_1_area = area(prediction_1_rect);
        bool passed = true;

        for (int j = i + 1; j < predictions.size(); ++j)
        {
            Rect prediction_2_rect = rectFromBoundingBox(predictions[j]);
            float prediction_2_area = area(prediction_2_rect);

            float overlap = overlappingArea(prediction_1_rect, prediction_2_rect);
            float smallest_area = min(prediction_1_area, prediction_2_area);

            if (overlap > (overlap_threshold * smallest_area))
            {
                passed = false;
                break;
            }
        }

        if (passed)
        {
            passed_predictions.push_back(predictions[i]);
        }
    }
    ```

    این کد یک بردار برای ذخیرهٔ پیش‌بینی‌هایی که هم‌پوشانی ندارند تعریف می‌کند. سپس همهٔ پیش‌بینی‌ها را پیمایش می‌کند و یک `Rect` از جعبهٔ مرزی می‌سازد.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. سپس کد زیر را اضافه کنید تا جزئیات پیش‌بینی‌های پذیرفته‌شده به نمایشگر سریال ارسال شود:

    ```cpp
    for(JsonVariant prediction : passed_predictions)
    {
        String boundingBox = prediction["boundingBox"].as<String>();
        String tag = prediction["tagName"].as<String>();
        float probability = prediction["probability"].as<float>();

        char buff[32];
        sprintf(buff, "%s:\t%.2f%%\t%s", tag.c_str(), probability * 100.0, boundingBox.c_str());
        Serial.println(buff);
    }
    ```

    این کد پیش‌بینی‌های پذیرفته‌شده را پیمایش می‌کند و جزئیات آن‌ها را در نمایشگر سریال چاپ می‌کند.

1. در زیر این بخش، کدی اضافه کنید تا تعداد موارد شمارش‌شده در نمایشگر سریال چاپ شود:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    سپس می‌توان این اطلاعات را به یک سرویس IoT فرستاد تا در صورت کم بودن سطح موجودی هشدار دهد.

1. کدتان را بارگذاری و اجرا کنید. دوربین را به سمت اشیای روی قفسه بگیرید و دکمهٔ C را فشار دهید. مقدارِ `overlap_threshold` را تغییر دهید تا ببینید کدام پیش‌بینی‌ها نادیده گرفته می‌شوند.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%  {"left":0.395631,"top":0.215897,"width":0.180768,"height":0.359364}
    tomato paste:   35.87%  {"left":0.378554,"top":0.583012,"width":0.14824,"height":0.359382}
    tomato paste:   34.11%  {"left":0.699024,"top":0.592617,"width":0.124411,"height":0.350456}
    tomato paste:   35.16%  {"left":0.513006,"top":0.647853,"width":0.187472,"height":0.325817}
    Counted 4 stock items.
    ```

> 💁 می‌توانید این کد را در پوشهٔ [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) پیدا کنید.

😀 برنامهٔ شمارش موجودی شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->