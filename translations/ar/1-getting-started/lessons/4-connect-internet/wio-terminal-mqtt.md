# تحكّم في مصباحك الليلي عبر الإنترنت - Wio Terminal

يجب برمجة جهاز إنترنت الأشياء للتواصل مع *test.mosquitto.org* باستخدام MQTT لإرسال قيم القياس عن بُعد التي تتضمن قراءة مستشعر الضوء، واستقبال الأوامر للتحكم في LED.

في هذا الجزء من الدرس، ستوصل Wio Terminal بوسيط MQTT.

## ثبّت مكتبتَي WiFi وMQTT لـ Arduino

للتواصل مع وسيط MQTT، تحتاج إلى تثبيت بعض مكتبات Arduino لاستخدام شريحة WiFi في Wio Terminal والتواصل عبر MQTT. عند تطوير أجهزة Arduino، يمكنك استخدام مجموعة واسعة من المكتبات التي تتضمن شيفرة مفتوحة المصدر وتوفّر إمكانات كثيرة. تنشر Seeed مكتبات لـ Wio Terminal تتيح له التواصل عبر WiFi. وقد نشر مطورون آخرون مكتبات للتواصل مع وسطاء MQTT، وستستخدم هذه المكتبات مع جهازك.

تُوفَّر هذه المكتبات على شكل شيفرة مصدرية يمكن استيرادها تلقائيًا إلى PlatformIO وتجميعها لجهازك. بهذه الطريقة، ستعمل مكتبات Arduino على أي جهاز يدعم إطار عمل Arduino، شريطة أن يتوفر في الجهاز أي عتاد خاص تحتاج إليه المكتبة. بعض المكتبات، مثل مكتبات Seeed WiFi، مخصصة لأجهزة معينة.

يمكن تثبيت المكتبات على مستوى النظام وتجميعها عند الحاجة، أو تثبيتها ضمن مشروع محدد. في هذا التكليف، ستُثبّت المكتبات ضمن المشروع.

✅ يمكنك معرفة المزيد عن إدارة المكتبات وكيفية العثور عليها وتثبيتها في [وثائق مكتبات PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### المهمة - تثبيت مكتبتَي WiFi وMQTT لـ Arduino

ثبّت مكتبات Arduino.

1. افتح مشروع المصباح الليلي في VS Code.

1. أضف ما يلي إلى نهاية `platformio.ini` الملف:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    يستورد هذا مكتبات Seeed WiFi. أما `@ <number>` فتشير صياغته إلى رقم إصدار محدد للمكتبة.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. أضف ما يلي إلى `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    يستورد هذا [PubSubClient](https://github.com/knolleary/pubsubclient)، وهي مكتبة عميل MQTT لـ Arduino

## الاتصال بشبكة WiFi

يمكن الآن توصيل Wio Terminal بشبكة WiFi.

### المهمة - الاتصال بشبكة WiFi

وصّل Wio Terminal بشبكة WiFi.

1. أنشئ ملفًا جديدًا في مجلد `src` واسمه `config.h`. يمكنك فعل ذلك بتحديد `src` المجلد، أو `main.cpp` الملف الموجود داخله، ثم تحديد زر **ملف جديد** في مستكشف الملفات. لا يظهر هذا الزر إلا عندما يكون المؤشر فوق مستكشف الملفات.

    ![زر إنشاء ملف جديد](../../../../../translated_images/ar/vscode-new-file-button.182702340fe6723c.webp)

1. أضف الشيفرة التالية إلى هذا الملف لتعريف ثوابت بيانات اعتماد WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    استبدل `<SSID>` باسم شبكة WiFi (SSID). واستبدل `<PASSWORD>` بكلمة مرور WiFi.

1. افتح الملف `main.cpp` الملف

1. أضف التوجيهات التالية `#include` إلى أعلى الملف:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    يتضمن هذا ملفات الترويسة للمكتبات التي أضفتها سابقًا، بالإضافة إلى ملف ترويسة الإعدادات. هذه الملفات ضرورية لإخبار PlatformIO بإدراج الشيفرة من المكتبات. من دون تضمين ملفات الترويسة هذه صراحةً، لن تُجمَّع بعض الشيفرات وستظهر أخطاء في المترجم.

1. أضف الشيفرة التالية أعلى الدالة `setup` :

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

    تكرّر هذه الشيفرة ما دام الجهاز غير متصل بشبكة WiFi، وتحاول الاتصال باستخدام اسم الشبكة وكلمة المرور من ملف ترويسة الإعدادات.

1. أضف استدعاءً لهذه الدالة في أسفل الدالة `setup` بعد إعداد المنافذ.

    ```cpp
    connectWiFi();
    ```

1. ارفع هذه الشيفرة إلى جهازك للتحقق من عمل اتصال WiFi. ينبغي أن ترى ما يلي في الشاشة التسلسلية.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## الاتصال بـ MQTT

بعد اتصال Wio Terminal بشبكة WiFi، يمكنه الاتصال بوسيط MQTT.

### المهمة - الاتصال بـ MQTT

اتصل بوسيط MQTT.

1. أضف الشيفرة التالية إلى أسفل الملف `config.h` لتعريف تفاصيل الاتصال بوسيط MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    استبدل `<ID>` بمعرّف فريد سيُستخدم اسمًا لعميل هذا الجهاز، ولاحقًا للموضوعات التي ينشرها هذا الجهاز ويشترك فيها. إن *test.mosquitto.org* وسيط عام يستخدمه كثيرون، بمن فيهم طلاب آخرون يعملون على هذا التكليف. يضمن استخدام اسم فريد لعميل MQTT وأسماء فريدة للموضوعات ألا تتعارض شيفرتك مع شيفرة أي شخص آخر. ستحتاج أيضًا إلى هذا المعرّف عند إنشاء شيفرة الخادم لاحقًا في هذا التكليف.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. افتح الملف `main.cpp` وأضف الشيفرة التالية أسفل الدالة `connectWiFi` وأعلى الدالة `setup` :

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    تنشئ هذه الشيفرة عميل WiFi باستخدام مكتبات WiFI الخاصة بـ Wio Terminal، وتستخدمه لإنشاء عميل MQTT.

1. أضف ما يلي أسفل هذه الشيفرة:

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

    تختبر هذه الدالة الاتصال بوسيط MQTT وتعيد الاتصال إذا لم يكن الجهاز متصلًا. وتستمر في التكرار طوال فترة انقطاع الاتصال، وتحاول الاتصال باستخدام اسم العميل الفريد المعرّف في ملف ترويسة الإعدادات.

    If the connection fails, it retries after 5 seconds.

1. أضف الشيفرة التالية أسفل الدالة `reconnectMQTTClient` :

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    تضبط هذه الشيفرة وسيط MQTT للعميل، كما تُعِدّ دالة الاستدعاء عند استلام رسالة. ثم تحاول الاتصال بالوسيط.

1. استدعِ الدالة `createMQTTClient` في الدالة `setup` بعد الاتصال بشبكة WiFi.

1. استبدل الدالة كاملةً `loop` بما يلي:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    تبدأ هذه الشيفرة بإعادة الاتصال بوسيط MQTT. يمكن أن تنقطع هذه الاتصالات بسهولة، لذا يجدر التحقق منها بانتظام وإعادة الاتصال عند الحاجة. ثم تستدعي `loop` الطريقة في عميل MQTT لمعالجة أي رسائل تصل عبر الموضوع الذي اشترك فيه. يعمل هذا التطبيق ضمن خيط واحد، لذا لا يمكن استلام الرسائل في خيط خلفي؛ ولذلك يجب تخصيص وقت من الخيط الرئيسي لمعالجة أي رسائل تنتظر على اتصال الشبكة.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. ارفع الشيفرة إلى Wio Terminal واستخدم الشاشة التسلسلية لمشاهدة اتصال الجهاز بشبكتَي WiFi وMQTT.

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

> 💁 يمكنك العثور على هذه الشيفرة في مجلد [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 لقد نجحت في توصيل جهازك بوسيط MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->