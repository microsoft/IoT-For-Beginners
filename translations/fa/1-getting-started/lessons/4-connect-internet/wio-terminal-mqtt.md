# چراغ شب خود را از طریق اینترنت کنترل کنید - Wio Terminal

دستگاه اینترنت اشیا باید طوری برنامه‌نویسی شود که با *test.mosquitto.org* با استفاده از MQTT برای ارسال مقادیر تله‌متریِ خوانده‌شده از حسگر نور و دریافت فرمان‌هایی برای کنترل LED ارتباط برقرار کند.

در این بخش از درس، Wio Terminal خود را به یک کارگزار MQTT وصل می‌کنید.

## کتابخانه‌های Arduino برای WiFi و MQTT را نصب کنید

برای ارتباط با کارگزار MQTT، باید چند کتابخانه Arduino نصب کنید تا از تراشه WiFi در Wio Terminal استفاده کنید و با MQTT ارتباط برقرار کنید. هنگام توسعه برای دستگاه‌های Arduino، می‌توانید از طیف گسترده‌ای از کتابخانه‌ها استفاده کنید که حاوی کدهای متن‌باز هستند و قابلیت‌های بسیار متنوعی را پیاده‌سازی می‌کنند. Seeed کتابخانه‌هایی برای Wio Terminal منتشر می‌کند که امکان ارتباط آن از طریق WiFi را فراهم می‌کنند. توسعه‌دهندگان دیگر نیز کتابخانه‌هایی برای ارتباط با کارگزارهای MQTT منتشر کرده‌اند که از آن‌ها در دستگاه خود استفاده خواهید کرد.

این کتابخانه‌ها به‌صورت کد منبع ارائه می‌شوند که می‌توان آن‌ها را به‌طور خودکار به PlatformIO وارد و برای دستگاهتان کامپایل کرد. به این ترتیب، کتابخانه‌های Arduino روی هر دستگاهی که از چارچوب Arduino پشتیبانی می‌کند کار خواهند کرد، البته به شرط آنکه دستگاه سخت‌افزار ویژه موردنیاز آن کتابخانه را داشته باشد. برخی کتابخانه‌ها، مانند کتابخانه‌های WiFi شرکت Seeed، مخصوص سخت‌افزارهای خاصی هستند.

کتابخانه‌ها را می‌توان به‌صورت سراسری نصب کرد و در صورت نیاز کامپایل کرد، یا آن‌ها را در یک پروژهٔ مشخص نصب کرد. برای این تمرین، کتابخانه‌ها در پروژه نصب خواهند شد.

✅ می‌توانید دربارهٔ مدیریت کتابخانه‌ها و روش یافتن و نصب آن‌ها در اینجا بیشتر بیاموزید: [مستندات کتابخانهٔ PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### تمرین - نصب کتابخانه‌های Arduino برای WiFi و MQTT

کتابخانه‌های Arduino را نصب کنید.

1. پروژهٔ چراغ شب را در VS Code باز کنید.

1. موارد زیر را به انتهای فایل `platformio.ini` اضافه کنید:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    این دستور، کتابخانه‌های WiFi شرکت Seeed را وارد می‌کند. نحوِ `@ <number>` به شمارهٔ نسخهٔ مشخصی از کتابخانه اشاره دارد.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. موارد زیر را به `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    اضافه کنید. این دستور [PubSubClient](https://github.com/knolleary/pubsubclient)را وارد می‌کند؛ یک کلاینت MQTT برای Arduino

## به WiFi وصل شوید

اکنون می‌توان Wio Terminal را به WiFi وصل کرد.

### تمرین - اتصال به WiFi

Wio Terminal را به WiFi وصل کنید.

1. یک فایل جدید در پوشهٔ `src` با نام `config.h`ایجاد کنید. برای این کار می‌توانید پوشهٔ `src` یا فایل `main.cpp` درون آن را انتخاب کنید و سپس دکمهٔ **New file** را در کاوشگر انتخاب کنید. این دکمه فقط وقتی نشان داده می‌شود که نشانگر ماوس روی کاوشگر باشد.

    ![دکمهٔ فایل جدید](../../../../../translated_images/fa/vscode-new-file-button.182702340fe6723c.webp)

1. کد زیر را به این فایل اضافه کنید تا ثابت‌های مربوط به اطلاعات ورود به WiFi شما تعریف شوند:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    عبارت `<SSID>` را با SSID شبکهٔ WiFi خود جایگزین کنید. عبارت `<PASSWORD>` را با گذرواژهٔ WiFi خود جایگزین کنید.

1. فایل `main.cpp` را باز کنید

1. دستورهای `#include` زیر را به ابتدای فایل اضافه کنید:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    این کار فایل‌های سرآیندِ کتابخانه‌هایی را که پیش‌تر اضافه کردید، و همچنین فایل سرآیند پیکربندی را وارد می‌کند. این فایل‌های سرآیند لازم‌اند تا به PlatformIO بگویند کد کتابخانه‌ها را وارد کند. اگر این فایل‌های سرآیند را صریحاً وارد نکنید، بعضی از کدها کامپایل نخواهند شد و با خطاهای کامپایلر روبه‌رو می‌شوید.

1. کد زیر را بالای تابعِ `setup` اضافه کنید:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    این کد تا زمانی که دستگاه به WiFi وصل نشده باشد حلقه می‌زند و با استفاده از SSID و گذرواژهٔ موجود در فایل سرآیند پیکربندی، برای اتصال تلاش می‌کند.

1. در انتهای تابعِ `setup` و پس از پیکربندی پایه‌ها، فراخوانی این تابع را اضافه کنید.

    ```cpp
    connectWiFi();
    ```

1. این کد را روی دستگاه خود بارگذاری کنید تا مطمئن شوید اتصال WiFi کار می‌کند. باید این پیام را در نمایشگر سریال ببینید.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## به MQTT وصل شوید

وقتی Wio Terminal به WiFi وصل شد، می‌تواند به کارگزار MQTT متصل شود.

### تمرین - اتصال به MQTT

به کارگزار MQTT وصل شوید.

1. کد زیر را به انتهای فایلِ `config.h` اضافه کنید تا جزئیات اتصال به کارگزار MQTT تعریف شوند:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    عبارت `<ID>` را با یک شناسهٔ یکتا جایگزین کنید. از این شناسه به‌عنوان نام کلاینت این دستگاه و بعداً برای موضوع‌هایی که دستگاه منتشر می‌کند و در آن‌ها مشترک می‌شود، استفاده خواهد شد. کارگزارِ *test.mosquitto.org* عمومی است و افراد زیادی، از جمله دانشجویان دیگری که این تمرین را انجام می‌دهند، از آن استفاده می‌کنند. استفاده از نام‌های یکتای کلاینت MQTT و موضوع‌ها تضمین می‌کند که کد شما با کد دیگران تداخلی نداشته باشد. هنگام ایجاد کد سرور در ادامهٔ این تمرین نیز به این شناسه نیاز خواهید داشت.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. فایلِ `main.cpp` را باز کنید و کد زیر را پس از تابعِ `connectWiFi` و پیش از تابعِ `setup` اضافه کنید:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    این کد با استفاده از کتابخانه‌های WiFi مربوط به Wio Terminal یک کلاینت WiFi ایجاد می‌کند و از آن برای ساخت یک کلاینت MQTT استفاده می‌کند.

1. کد زیر را پس از این بخش اضافه کنید:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    این تابع اتصال به کارگزار MQTT را بررسی می‌کند و اگر اتصال برقرار نباشد، دوباره وصل می‌شود. تا زمانی که اتصال برقرار نشده باشد، پیوسته حلقه می‌زند و با استفاده از نام کلاینت یکتای تعریف‌شده در فایل سرآیند پیکربندی برای اتصال تلاش می‌کند.

    If the connection fails, it retries after 5 seconds.

1. کد زیر را پس از تابعِ `reconnectMQTTClient` اضافه کنید:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    این کد کارگزار MQTT را برای کلاینت تنظیم می‌کند و همچنین تابع فراخوانی را برای زمانی که پیامی دریافت می‌شود پیکربندی می‌کند. سپس برای اتصال به کارگزار تلاش می‌کند.

1. تابعِ `createMQTTClient` را در تابعِ `setup` و پس از برقراری اتصال WiFi فراخوانی کنید.

1. کل تابعِ `loop` را با کد زیر جایگزین کنید:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    این کد ابتدا دوباره به کارگزار MQTT وصل می‌شود. این اتصال‌ها ممکن است به‌راحتی قطع شوند، بنابراین بهتر است مرتباً وضعیت اتصال را بررسی کنید و در صورت نیاز دوباره وصل شوید. سپس متدِ `loop` را در کلاینت MQTT فراخوانی می‌کند تا پیام‌های دریافتی در موضوعی را که در آن مشترک شده‌اید پردازش کند. این برنامه تک‌رشته‌ای است، بنابراین پیام‌ها را نمی‌توان در یک رشتهٔ پس‌زمینه دریافت کرد؛ در نتیجه باید بخشی از زمان رشتهٔ اصلی به پردازش پیام‌هایی اختصاص داده شود که در انتظار دریافت از طریق اتصال شبکه هستند.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. کد را در Wio Terminal خود بارگذاری کنید و با استفاده از Serial Monitor اتصال دستگاه به WiFi و MQTT را ببینید.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 می‌توانید این کد را در پوشهٔ [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) پیدا کنید.

😀 دستگاه خود را با موفقیت به یک کارگزار MQTT وصل کردید.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->