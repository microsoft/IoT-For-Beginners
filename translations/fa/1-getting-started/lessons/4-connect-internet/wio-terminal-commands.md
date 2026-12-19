# کنترل چراغ شب خود را از طریق اینترنت — Wio Terminal

در این بخش از درس، در Wio Terminal خود مشترک فرمان‌هایی می‌شوید که از یک کارگزار MQTT فرستاده می‌شوند.

## مشترک شدن در فرمان‌ها

گام بعدی این است که در فرمان‌های فرستاده‌شده از کارگزار MQTT مشترک شوید و به آن‌ها پاسخ دهید.

### وظیفه

در فرمان‌ها مشترک شوید.

1. پروژهٔ چراغ شب را در VS Code باز کنید.

1. کد زیر را به انتهای فایل `config.h` اضافه کنید تا نام موضوعِ فرمان‌ها را تعریف کنید:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    این `SERVER_COMMAND_TOPIC` موضوعی است که دستگاه برای دریافت فرمان‌های LED در آن مشترک می‌شود.

1. خط زیر را به انتهای تابع `reconnectMQTTClient` اضافه کنید تا هنگام اتصال دوبارهٔ کارخواه MQTT، در موضوع فرمان مشترک شود:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. کد زیر را در ادامهٔ تابع `reconnectMQTTClient` اضافه کنید.

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    این تابع، تابع بازخوانی‌ای خواهد بود که کارخواه MQTT هنگام دریافت پیامی از سرور فراخوانی می‌کند.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. کد زیر را به تابع `createMQTTClient` اضافه کنید:

    ```cpp
    client.setCallback(clientCallback);
    ```

    این کد، `clientCallback` را به‌عنوان تابع بازخوانی‌ای تنظیم می‌کند که هنگام دریافت پیامی از کارگزار MQTT فراخوانی می‌شود.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. کد را روی Wio Terminal خود بارگذاری کنید و با استفاده از Serial Monitor، سطح‌های نوریِ ارسال‌شده به کارگزار MQTT را ببینید.

1. سطح‌های نوری‌ای را که دستگاه فیزیکی یا مجازی شما تشخیص می‌دهد تنظیم کنید. پیام‌های دریافتی و فرمان‌های ارسالی را در ترمینال خواهید دید. همچنین خواهید دید که LED بسته به سطح نور روشن و خاموش می‌شود.

> 💁 می‌توانید این کد را در پوشهٔ [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) پیدا کنید.

😀 با موفقیت دستگاه خود را طوری کدنویسی کردید که به فرمان‌های یک کارگزار MQTT پاسخ دهد.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->