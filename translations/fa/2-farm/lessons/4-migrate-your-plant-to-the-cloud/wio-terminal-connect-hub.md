# اتصال دستگاه IoT خود به ابر - Wio Terminal

در این بخش از درس، Wio Terminal خود را به IoT Hub متصل می‌کنید تا تله‌متری ارسال و فرمان‌ها را دریافت کنید.

## دستگاه خود را به IoT Hub متصل کنید

گام بعدی، اتصال دستگاه شما به IoT Hub است.

### وظیفه - اتصال به IoT Hub

1. پروژهٔ `soil-moisture-sensor` را در VS Code باز کنید

1. فایل `platformio.ini` را باز کنید. وابستگی به کتابخانهٔ `knolleary/PubSubClient` را حذف کنید. این کتابخانه برای اتصال به کارگزار عمومی MQTT استفاده می‌شد و برای اتصال به IoT Hub نیازی به آن نیست.

1. وابستگی‌های کتابخانه‌ای زیر را اضافه کنید:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    کتابخانهٔ `Seeed Arduino RTC` کدی برای کار با ساعت بلادرنگ Wio Terminal فراهم می‌کند که برای پیگیری زمان استفاده می‌شود. کتابخانه‌های دیگر به دستگاه IoT شما امکان اتصال به IoT Hub را می‌دهند.

1. موارد زیر را به انتهای فایل `platformio.ini` اضافه کنید:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    این کار یک پرچم کامپایلر را تنظیم می‌کند که هنگام کامپایل کد Arduino IoT Hub لازم است.

1. فایل سرآیند `config.h` را باز کنید. همهٔ تنظیمات MQTT را حذف کنید و ثابت زیر را برای رشتهٔ اتصال دستگاه اضافه کنید:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    مقدار `<connection string>` را با رشتهٔ اتصال دستگاهتان که پیش‌تر کپی کردید جایگزین کنید.

1. اتصال به IoT Hub از یک توکن مبتنی بر زمان استفاده می‌کند. بنابراین، دستگاه IoT باید از زمان کنونی آگاه باشد. برخلاف سیستم‌عامل‌هایی مانند Windows، macOS یا Linux، میکروکنترلرها زمان کنونی را به‌طور خودکار از طریق اینترنت همگام‌سازی نمی‌کنند. بنابراین باید کدی اضافه کنید تا زمان کنونی را از یک سرور [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) دریافت کند. پس از دریافت زمان، می‌توان آن را در ساعت بلادرنگ Wio Terminal ذخیره کرد تا در زمانی دیگر، به شرط آنکه برق دستگاه قطع نشود، زمان درست در دسترس باشد. فایلی جدید با نام `ntp.h` و کد زیر ایجاد کنید:

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    جزئیات این کد خارج از محدودهٔ این درس است. این کد تابعی به نام `initTime` تعریف می‌کند که زمان کنونی را از سرور NTP دریافت می‌کند و از آن برای تنظیم ساعت Wio Terminal استفاده می‌کند.

1. فایل `main.cpp` را باز کنید و همهٔ کدهای MQTT، از جمله فایل سرآیند `PubSubClient.h` ، تعریف متغیر `PubSubClient` ، و متدهای `reconnectMQTTClient` و `createMQTTClient` و هر فراخوانی این متغیرها و متدها را حذف کنید. این فایل باید فقط شامل کدی برای اتصال به WiFi، دریافت رطوبت خاک و ایجاد یک سند JSON حاوی آن باشد.

1. دستورهای `#include` زیر را در ابتدای فایل `main.cpp` اضافه کنید تا فایل‌های سرآیند کتابخانه‌های IoT Hub و تنظیم زمان وارد شوند:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. فراخوانی زیر را به انتهای تابع `setup` اضافه کنید تا زمان کنونی تنظیم شود:

    ```cpp
    initTime();
    ```

1. تعریف متغیر زیر را در ابتدای فایل، درست پس از دستورهای include، اضافه کنید:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    این یک `IOTHUB_DEVICE_CLIENT_LL_HANDLE`است؛ دسته‌ای برای اتصال به IoT Hub.

1. در پایین آن، کد زیر را اضافه کنید:

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    این کد یک تابع فراخوانیِ بازگشتی تعریف می‌کند که با تغییر وضعیت اتصال به IoT Hub، برای مثال هنگام اتصال یا قطع اتصال، فراخوانی می‌شود. وضعیت به درگاه سریال ارسال می‌شود.

1. در پایین آن، تابعی برای اتصال به IoT Hub اضافه کنید:

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    این کد، کد کتابخانهٔ IoT Hub را راه‌اندازی می‌کند و سپس با استفاده از رشتهٔ اتصال موجود در فایل سرآیند `config.h` یک اتصال ایجاد می‌کند. این اتصال بر پایهٔ MQTT است. اگر اتصال برقرار نشود، این موضوع به درگاه سریال ارسال می‌شود؛ اگر این پیام را در خروجی دیدید، رشتهٔ اتصال را بررسی کنید. در نهایت، تابع فراخوانیِ بازگشتیِ وضعیت اتصال تنظیم می‌شود.

1. این تابع را در تابع `setup` و در پایین فراخوانیِ `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. این کد نیز مانند کد کلاینت MQTT روی یک رشته اجرا می‌شود، بنابراین برای پردازش پیام‌هایی که از هاب ارسال می‌شوند یا به هاب فرستاده می‌شوند، به زمان نیاز دارد. برای این کار، موارد زیر را به ابتدای تابع `loop` اضافه کنید:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. این کد را بسازید و بارگذاری کنید. اتصال را در پایشگر سریال خواهید دید:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    در خروجی، دریافت زمان NTP و سپس اتصال کلاینت دستگاه را می‌بینید. برقراری اتصال ممکن است چند ثانیه طول بکشد، بنابراین ممکن است هنگام اتصال دستگاه، رطوبت خاک را در خروجی ببینید.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## ارسال تله‌متری

اکنون که دستگاه شما متصل است، می‌توانید به‌جای کارگزار MQTT، تله‌متری را به IoT Hub ارسال کنید.

### وظیفه - ارسال تله‌متری

1. تابع زیر را بالای تابع `setup` اضافه کنید:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    این کد با استفاده از رشته‌ای که به‌عنوان پارامتر دریافت می‌کند، یک پیام IoT Hub ایجاد می‌کند، آن را به هاب می‌فرستد و سپس شیء پیام را پاک‌سازی می‌کند.

1. این کد را در تابع `loop` و درست پس از خطی که تله‌متری به درگاه سریال ارسال می‌شود، فراخوانی کنید:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## مدیریت فرمان‌ها

دستگاه شما باید فرمانی را از کد سرور دریافت کند تا رله را کنترل کند. این فرمان به‌صورت یک درخواست متد مستقیم ارسال می‌شود.

## وظیفه - مدیریت درخواست متد مستقیم

1. کد زیر را پیش از تابع `connectIoTHub` اضافه کنید:

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    این کد یک متد فراخوانیِ بازگشتی تعریف می‌کند که کتابخانهٔ IoT Hub می‌تواند هنگام دریافت درخواست متد مستقیم آن را فراخوانی کند. متد درخواستی در پارامتر `method_name` ارسال می‌شود. این تابع نام متد فراخوانی‌شده را در درگاه سریال چاپ می‌کند و سپس بسته به نام متد، رله را روشن یا خاموش می‌کند.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. کد زیر را به انتهای تابع `directMethodCallback` اضافه کنید:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    درخواست‌های متد مستقیم به پاسخ نیاز دارند و پاسخ دو بخش دارد: متنی به‌عنوان پاسخ و یک کد بازگشتی. این کد نتیجه‌ای در قالب سند JSON زیر ایجاد می‌کند:

    ```JSON
    {
        "Result": ""
    }
    ```

    سپس این نتیجه در پارامتر `response` کپی می‌شود و اندازهٔ این پاسخ در پارامتر `response_size` تنظیم می‌شود. سپس این کد مقدار `IOTHUB_CLIENT_OK` را برمی‌گرداند تا نشان دهد متد به‌درستی مدیریت شده است.

1. با افزودن موارد زیر به انتهای تابع `connectIoTHub` ، تابع فراخوانیِ بازگشتی را متصل کنید:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. تابع `loop` برای پردازش رویدادهای ارسالی از IoT Hub، تابع `IoTHubDeviceClient_LL_DoWork` را فراخوانی می‌کند. این تابع به‌دلیل `delay`فقط هر ۱۰ ثانیه یک‌بار فراخوانی می‌شود؛ بنابراین متدهای مستقیم نیز فقط هر ۱۰ ثانیه پردازش می‌شوند. برای کارآمدتر کردن این فرایند، می‌توان تأخیر ۱۰ ثانیه‌ای را به چندین تأخیر کوتاه‌تر تقسیم کرد و هر بار تابع `IoTHubDeviceClient_LL_DoWork` را فراخوانی کرد. برای این کار، کد زیر را بالای تابع `loop` اضافه کنید:

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    این کد به‌طور مکرر حلقه می‌زند، هر بار تابع `IoTHubDeviceClient_LL_DoWork` را فراخوانی می‌کند و ۱۰۰ میلی‌ثانیه تأخیر می‌دهد. این کار را به تعداد دفعات لازم انجام می‌دهد تا به‌اندازهٔ زمان مشخص‌شده در پارامتر  `delay_time` تأخیر ایجاد شود. بنابراین، دستگاه حداکثر ۱۰۰ میلی‌ثانیه برای پردازش درخواست‌های متد مستقیم منتظر می‌ماند.

1. در تابع `loop` ، فراخوانیِ `IoTHubDeviceClient_LL_DoWork`را حذف کنید و فراخوانیِ `delay(10000)` را با موارد زیر جایگزین کنید تا این تابع جدید فراخوانی شود:

    ```cpp
    work_delay(10000);
    ```

> 💁 این کد را می‌توانید در پوشهٔ [کد/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) پیدا کنید.

😀 برنامهٔ حسگر رطوبت خاک شما به IoT Hub متصل است!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->