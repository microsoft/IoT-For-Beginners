# کنترل چراغ شب‌خواب خود را از طریق اینترنت انجام دهید - سخت‌افزار مجازی IoT و Raspberry Pi

در این بخش از درس، در پیام‌هایی که از یک کارگزار MQTT به Raspberry Pi یا دستگاه IoT مجازی شما فرستاده می‌شوند مشترک خواهید شد.

## مشترک شدن در فرمان‌ها

گام بعدی، مشترک شدن در فرمان‌هایی است که از کارگزار MQTT فرستاده می‌شوند و پاسخ دادن به آن‌هاست.

### وظیفه

در فرمان‌ها مشترک شوید.

1. پروژهٔ چراغ شب‌خواب را در VS Code باز کنید.

1. اگر از دستگاه IoT مجازی استفاده می‌کنید، مطمئن شوید ترمینال محیط مجازی را اجرا می‌کند. اگر از Raspberry Pi استفاده می‌کنید، از محیط مجازی استفاده نخواهید کرد.

1. کد زیر را پس از تعریفِ `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    این `server_command_topic` موضوع MQTT است که دستگاه برای دریافت فرمان‌های LED در آن مشترک می‌شود.

1. کد زیر را درست بالای حلقهٔ اصلی، پس از خطِ `mqtt_client.loop_start()` اضافه کنید:

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    این کد تابعی را تعریف می‌کند `handle_command`، که پیامی را به‌صورت یک سند JSON می‌خواند و مقدارِ ویژگیِ `led_on` را بررسی می‌کند. اگر مقدار آن `True` باشد، LED روشن می‌شود؛ در غیر این صورت خاموش می‌شود.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. کد را همان‌طور اجرا کنید که کد بخش قبلی تکلیف را اجرا کردید. اگر از دستگاه IoT مجازی استفاده می‌کنید، مطمئن شوید برنامهٔ CounterFit در حال اجراست و حسگر نور و LED روی پایه‌های درست ایجاد شده‌اند.

1. سطوح نوری را که دستگاه فیزیکی یا مجازی شما تشخیص می‌دهد تنظیم کنید. پیام‌های دریافتی و فرمان‌های ارسالی در ترمینال نوشته می‌شوند. LED نیز بسته به میزان نور روشن و خاموش می‌شود.

> می‌توانید این کد را در پوشهٔ [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) یا در پوشهٔ [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) پیدا کنید.

😀 با موفقیت دستگاه خود را برنامه‌نویسی کردید تا به فرمان‌های یک کارگزار MQTT پاسخ دهد.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->