# وصّل جهاز إنترنت الأشياء الخاص بك بالسحابة - Wio Terminal

في هذا الجزء من الدرس، ستوصّل Wio Terminal بـ IoT Hub لإرسال بيانات القياس واستقبال الأوامر.

## وصّل جهازك بـ IoT Hub

الخطوة التالية هي توصيل جهازك بـ IoT Hub.

### المهمة - الاتصال بـ IoT Hub

1. افتح `soil-moisture-sensor` المشروع في VS Code

1. افتح `platformio.ini` الملف. أزل `knolleary/PubSubClient` اعتمادية المكتبة. استُخدمت هذه المكتبة للاتصال بوسيط MQTT عام، ولا حاجة إليها للاتصال بـ IoT Hub.

1. أضف اعتمادات المكتبات التالية:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    توفر مكتبة `Seeed Arduino RTC` تعليمات برمجية للتفاعل مع ساعة الوقت الحقيقي في Wio Terminal، والمستخدمة لتتبّع الوقت. وتتيح المكتبات المتبقية لجهاز إنترنت الأشياء الاتصال بـ IoT Hub.

1. أضف ما يلي إلى أسفل `platformio.ini` الملف:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    يضبط هذا علامة للمترجم مطلوبة عند ترجمة تعليمات Arduino IoT Hub البرمجية.

1. افتح `config.h` ملف الترويسة. أزل جميع إعدادات MQTT وأضف الثابت التالي لسلسلة اتصال الجهاز:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    استبدل `<connection string>` بسلسلة الاتصال الخاصة بجهازك التي نسختها سابقًا.

1. يستخدم الاتصال بـ IoT Hub رمزًا مميزًا يستند إلى الوقت. وهذا يعني أن جهاز إنترنت الأشياء يحتاج إلى معرفة الوقت الحالي. وعلى خلاف أنظمة التشغيل مثل Windows وmacOS وLinux، لا تزامن وحدات التحكم الدقيقة الوقت الحالي تلقائيًا عبر الإنترنت. وهذا يعني أنك ستحتاج إلى إضافة تعليمات برمجية للحصول على الوقت الحالي من خادم [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . بعد جلب الوقت، يمكن تخزينه في ساعة الوقت الحقيقي في Wio Terminal، ما يتيح طلب الوقت الصحيح لاحقًا، ما دام الجهاز لا يفقد الطاقة. أضف ملفًا جديدًا باسم `ntp.h` يتضمن التعليمات البرمجية التالية:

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

    تقع تفاصيل هذه التعليمات البرمجية خارج نطاق هذا الدرس. فهي تعرّف دالة باسم `initTime` تحصل على الوقت الحالي من خادم NTP وتستخدمه لضبط الساعة في Wio Terminal.

1. افتح `main.cpp` الملف وأزل جميع تعليمات MQTT البرمجية، بما في ذلك `PubSubClient.h` ملف الترويسة، وتعريف المتغير `PubSubClient` ، و `reconnectMQTTClient` و `createMQTTClient` والدوال، وأي استدعاءات لهذه المتغيرات والدوال. يجب ألا يحتوي هذا الملف إلا على تعليمات برمجية للاتصال بشبكة WiFi والحصول على رطوبة التربة وإنشاء مستند JSON يتضمنها.

1. أضف توجيهات `#include` في أعلى `main.cpp` الملف لتضمين ملفات الترويسة الخاصة بمكتبات IoT Hub وضبط الوقت:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. أضف الاستدعاء التالي إلى نهاية `setup` الدالة لضبط الوقت الحالي:

    ```cpp
    initTime();
    ```

1. أضف تعريف المتغير التالي في أعلى الملف، أسفل توجيهات التضمين مباشرةً:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    يعرّف هذا `IOTHUB_DEVICE_CLIENT_LL_HANDLE`، وهو مقبض اتصال بـ IoT Hub.

1. أضف التعليمات البرمجية التالية أسفل هذا:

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

    يعرّف هذا دالة رد اتصال ستُستدعى عند تغيّر حالة الاتصال بـ IoT Hub، مثل الاتصال أو قطع الاتصال. وتُرسل الحالة إلى المنفذ التسلسلي.

1. أضف أسفل هذا دالة للاتصال بـ IoT Hub:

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

    تهيّئ هذه التعليمات البرمجية مكتبة IoT Hub، ثم تنشئ اتصالًا باستخدام سلسلة الاتصال في ملف الترويسة `config.h` . يعتمد هذا الاتصال على MQTT. وإذا فشل الاتصال، فستُرسل رسالة بذلك إلى المنفذ التسلسلي؛ إذا رأيت ذلك في الناتج، فتحقق من سلسلة الاتصال. وأخيرًا، يجري إعداد دالة رد الاتصال الخاصة بحالة الاتصال.

1. استدعِ هذه الدالة في `setup` الدالة، أسفل الاستدعاء إلى `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. تمامًا كما هو الحال مع عميل MQTT، تعمل هذه التعليمات البرمجية على مؤشر ترابط واحد، لذا فهي تحتاج إلى وقت لمعالجة الرسائل التي يرسلها المركز وتلك المرسلة إليه. أضف ما يلي إلى أعلى `loop` الدالة لتنفيذ ذلك:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. أنشئ هذه التعليمات البرمجية وارفعها. سترى الاتصال في الشاشة التسلسلية:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    يمكنك في الناتج رؤية جلب وقت NTP، يتبعه اتصال عميل الجهاز. قد يستغرق الاتصال بضع ثوانٍ، لذا قد ترى رطوبة التربة في الناتج أثناء اتصال الجهاز.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## إرسال بيانات القياس

بعد اتصال جهازك، يمكنك إرسال بيانات القياس إلى IoT Hub بدلًا من وسيط MQTT.

### المهمة - إرسال بيانات القياس

1. أضف الدالة التالية أعلى `setup` الدالة:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    تنشئ هذه التعليمات البرمجية رسالة IoT Hub من سلسلة نصية مُمرّرة كمعلمة، وترسلها إلى المركز، ثم تنظّف كائن الرسالة.

1. استدعِ هذه التعليمات البرمجية في `loop` الدالة، مباشرةً بعد السطر الذي تُرسل فيه بيانات القياس إلى المنفذ التسلسلي:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## معالجة الأوامر

يحتاج جهازك إلى معالجة أمر من تعليمات الخادم البرمجية للتحكم في المرحّل. ويُرسل هذا الأمر كطلب طريقة مباشرة.

## المهمة - معالجة طلب طريقة مباشرة

1. أضف التعليمات البرمجية التالية قبل `connectIoTHub` الدالة:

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

    تعرّف هذه التعليمات البرمجية دالة رد اتصال يمكن لمكتبة IoT Hub استدعاؤها عند تلقي طلب طريقة مباشرة. وتُرسل الطريقة المطلوبة في المعلمة `method_name` . تطبع هذه الدالة اسم الطريقة المستدعاة على المنفذ التسلسلي، ثم تشغّل المرحّل أو توقفه بحسب اسم الطريقة.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. أضف التعليمات البرمجية التالية إلى نهاية `directMethodCallback` الدالة:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    تحتاج طلبات الطرق المباشرة إلى استجابة، وتتكون الاستجابة من جزأين: استجابة نصية ورمز إرجاع. ستنشئ هذه التعليمات البرمجية نتيجة على هيئة مستند JSON التالي:

    ```JSON
    {
        "Result": ""
    }
    ```

    ثم يُنسخ هذا إلى المعلمة `response` ، ويُضبط حجم هذه الاستجابة في المعلمة `response_size` . ثم تعيد هذه التعليمات البرمجية القيمة `IOTHUB_CLIENT_OK` للدلالة على معالجة الطريقة بنجاح.

1. اربط دالة رد الاتصال بإضافة ما يلي إلى نهاية `connectIoTHub` الدالة:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. ستستدعي الدالة `loop` الدالة `IoTHubDeviceClient_LL_DoWork` لمعالجة الأحداث التي يرسلها IoT Hub. ولا تُستدعى إلا كل 10 ثوانٍ بسبب `delay`، ما يعني أن معالجة الطرق المباشرة لا تتم إلا كل 10 ثوانٍ. ولتحسين الكفاءة، يمكن تقسيم التأخير البالغ 10 ثوانٍ إلى تأخيرات أقصر متعددة، مع استدعاء `IoTHubDeviceClient_LL_DoWork` في كل مرة. لتنفيذ ذلك، أضف التعليمات البرمجية التالية أعلى `loop` الدالة:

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

    ستكرّر هذه التعليمات البرمجية الحلقة، مع استدعاء `IoTHubDeviceClient_LL_DoWork` والانتظار 100ms في كل مرة. وستكرر ذلك بالعدد اللازم للانتظار طوال المدة المحددة في المعلمة  `delay_time` . وهذا يعني أن الجهاز سينتظر 100ms كحد أقصى لمعالجة طلبات الطرق المباشرة.

1. في `loop` الدالة، أزل الاستدعاء إلى `IoTHubDeviceClient_LL_DoWork`، واستبدل استدعاء `delay(10000)` بما يلي لاستدعاء هذه الدالة الجديدة:

    ```cpp
    work_delay(10000);
    ```

> 💁 يمكنك العثور على هذه التعليمات البرمجية في مجلد [code/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 أصبح برنامج مستشعر رطوبة التربة متصلًا بـ IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->