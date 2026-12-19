# چراغ شب خود را از طریق اینترنت کنترل کنید - سخت‌افزار مجازی اینترنت اشیا و Raspberry Pi

در این بخش از درس، با ارسال تله‌متریِ سطح نور از Raspberry Pi یا دستگاه اینترنت اشیای مجازی خود به یک کارگزار MQTT، تله‌متری ارسال خواهید کرد.

## انتشار تله‌متری

گام بعدی ایجاد یک سند JSON حاوی تله‌متری و ارسال آن به کارگزار MQTT است.

### وظیفه

تله‌متری را به کارگزار MQTT منتشر کنید.

1. پروژهٔ چراغ شب را در VS Code باز کنید.

1. اگر از دستگاه اینترنت اشیای مجازی استفاده می‌کنید، مطمئن شوید ترمینال در حال اجرای محیط مجازی است. اگر از Raspberry Pi استفاده می‌کنید، از محیط مجازی استفاده نخواهید کرد.

1. واردسازی زیر را به ابتدای `app.py` فایل اضافه کنید:

    ```python
    import json
    ```

    کتابخانهٔ `json` برای کدگذاری تله‌متری به‌صورت یک سند JSON استفاده می‌شود.

1. موارد زیر را پس از `client_name` اعلان اضافه کنید:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    مقدار `client_telemetry_topic` موضوع MQTTای است که دستگاه سطح نور را در آن منتشر می‌کند.

1. محتوای `while True:` را در حلقهٔ انتهای فایل با موارد زیر جایگزین کنید:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    این کد سطح نور را در قالب یک سند JSON قرار می‌دهد و آن را به کارگزار MQTT منتشر می‌کند. سپس برای کاهش بسامد ارسال پیام‌ها، اجرای برنامه را موقتاً متوقف می‌کند.

1. کد را همان‌طور که کد بخش قبلی تکلیف را اجرا کردید، اجرا کنید. اگر از دستگاه اینترنت اشیای مجازی استفاده می‌کنید، مطمئن شوید برنامهٔ CounterFit در حال اجرا است و حسگر نور و LED روی پایه‌های درست ایجاد شده‌اند.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 این کد را می‌توانید در پوشهٔ [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) یا در پوشهٔ [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) پیدا کنید.

😀 با موفقیت تله‌متری را از دستگاه خود ارسال کردید.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->