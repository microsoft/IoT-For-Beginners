# تشخیص مجاورت - Wio Terminal

در این بخش از درس، یک حسگر مجاورت به Wio Terminal خود اضافه می‌کنید و فاصله را از آن می‌خوانید.

## سخت‌افزار

Wio Terminal به یک حسگر مجاورت نیاز دارد.

حسگری که استفاده می‌کنید، یک حسگر [فاصله‌سنج زمان پرواز Grove](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)است. این حسگر برای تشخیص فاصله از یک ماژول فاصله‌سنج لیزری استفاده می‌کند. محدودهٔ این حسگر از ۱۰ میلی‌متر تا ۲۰۰۰ میلی‌متر است (۱ سانتی‌متر تا ۲ متر)، و مقادیر این محدوده را با دقت مناسبی گزارش می‌کند؛ فاصله‌های بیشتر از ۱۰۰۰ میلی‌متر به‌صورت ۸۱۰۹ میلی‌متر گزارش می‌شوند.

فاصله‌سنج لیزری در پشت حسگر قرار دارد؛ یعنی در سمت مخالف سوکت Grove.

این یک حسگر I<sup>2</sup>C است.

### حسگر زمان پرواز را وصل کنید

حسگر زمان پرواز Grove را می‌توان به Wio Terminal وصل کرد.

#### وظیفه - حسگر زمان پرواز را وصل کنید

حسگر زمان پرواز را وصل کنید.

![یک حسگر زمان پرواز Grove](../../../../../translated_images/fa/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. یک سر کابل Grove را به سوکت حسگر زمان پرواز وصل کنید. کابل فقط از یک جهت وارد می‌شود.

1. درحالی‌که Wio Terminal از رایانه یا منبع تغذیهٔ دیگری جدا است، سر دیگر کابل Grove را به سوکت Grove سمت چپ Wio Terminal وصل کنید؛ وقتی به صفحه نگاه می‌کنید، این سوکت در سمت چپ قرار دارد. این سوکت نزدیک‌ترین سوکت به دکمهٔ روشن/خاموش است. این یک سوکت ترکیبی دیجیتال و I<sup>2</sup>C است.

![حسگر زمان پرواز Grove که به سوکت سمت چپ وصل شده است](../../../../../translated_images/fa/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. اکنون می‌توانید Wio Terminal را به رایانه وصل کنید.

## حسگر زمان پرواز را برنامه‌نویسی کنید

اکنون می‌توان Wio Terminal را برای استفاده از حسگر زمان پرواز متصل‌شده برنامه‌نویسی کرد.

### وظیفه - حسگر زمان پرواز را برنامه‌نویسی کنید

1. با استفاده از PlatformIO یک پروژهٔ کاملاً جدید برای Wio Terminal بسازید. نام این پروژه را `distance-sensor`. بگذارید. کد را در `setup` تابع اضافه کنید تا درگاه سریال پیکربندی شود.

1. وابستگی کتابخانهٔ Seeed Grove برای فاصله‌سنج زمان پرواز را به پروژه اضافه کنید `platformio.ini` فایل:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. در `main.cpp`، کد زیر را پس از دستورهای include موجود اضافه کنید تا نمونه‌ای از کلاس `Seeed_vl53l0x` برای تعامل با حسگر زمان پرواز تعریف شود:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. کد زیر را به انتهای تابع `setup` اضافه کنید تا حسگر مقداردهی اولیه شود:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. در تابع `loop` ، مقداری از حسگر بخوانید:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    این کد یک ساختار داده را برای خواندن داده مقداردهی اولیه می‌کند، سپس آن را به متد `PerformSingleRangingMeasurement` می‌دهد تا مقدار اندازه‌گیری‌شدهٔ فاصله در آن قرار بگیرد.

1. در ادامه، مقدار اندازه‌گیری‌شدهٔ فاصله را بنویسید و سپس ۱ ثانیه مکث کنید:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. این کد را بسازید، بارگذاری و اجرا کنید. می‌توانید اندازه‌گیری‌های فاصله را در نمایشگر سریال ببینید. اشیایی را نزدیک حسگر قرار دهید تا مقدار اندازه‌گیری‌شدهٔ فاصله را ببینید:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    فاصله‌سنج در پشت حسگر قرار دارد؛ بنابراین هنگام اندازه‌گیری فاصله، مطمئن شوید از سمت درست استفاده می‌کنید.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/fa/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 می‌توانید این کد را در پوشهٔ [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) پیدا کنید.

😀 برنامهٔ حسگر مجاورت شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->