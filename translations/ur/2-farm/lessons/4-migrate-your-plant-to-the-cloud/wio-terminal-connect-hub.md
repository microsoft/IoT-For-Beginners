# اپنے IoT آلے کو کلاؤڈ سے جوڑیں - Wio Terminal

اس سبق کے اس حصے میں، آپ اپنے Wio Terminal کو اپنے IoT Hub سے جوڑیں گے تاکہ ٹیلی میٹری بھیج سکیں اور کمانڈز وصول کر سکیں۔

## اپنے آلے کو IoT Hub سے جوڑیں

اگلا مرحلہ اپنے آلے کو IoT Hub سے جوڑنا ہے۔

### کام - IoT Hub سے جڑیں

1. کھولیں `soil-moisture-sensor` پروجیکٹ کو VS Code میں

1. کھولیں `platformio.ini` فائل۔ اسے حذف کریں `knolleary/PubSubClient` لائبریری کا انحصار۔ یہ عوامی MQTT بروکر سے جڑنے کے لیے استعمال ہوا تھا، اور IoT Hub سے جڑنے کے لیے اس کی ضرورت نہیں ہے۔

1. لائبریری کے درج ذیل انحصار شامل کریں:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    یہ `Seeed Arduino RTC` لائبریری Wio Terminal کی ریئل ٹائم کلاک کے ساتھ تعامل کرنے کے لیے کوڈ فراہم کرتی ہے، جسے وقت کا پتا رکھنے کے لیے استعمال کیا جاتا ہے۔ باقی لائبریریاں آپ کے IoT آلے کو IoT Hub سے جوڑنے کی اجازت دیتی ہیں۔

1. درج ذیل کو `platformio.ini` فائل کے آخر میں شامل کریں:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    یہ ایک کمپائلر فلیگ سیٹ کرتا ہے جس کی Arduino IoT Hub کوڈ کمپائل کرتے وقت ضرورت ہوتی ہے۔

1. کھولیں `config.h` ہیڈر فائل۔ تمام MQTT ترتیبات ہٹا دیں اور آلے کی کنکشن سٹرنگ کے لیے درج ذیل مستقل شامل کریں:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    تبدیل کریں `<connection string>` اس کنکشن سٹرنگ سے جو آپ نے پہلے اپنے آلے کے لیے نقل کی تھی۔

1. IoT Hub سے کنکشن وقت پر مبنی ٹوکن استعمال کرتا ہے۔ اس کا مطلب ہے کہ IoT آلے کو موجودہ وقت معلوم ہونا چاہیے۔ Windows، macOS یا Linux جیسے آپریٹنگ سسٹمز کے برعکس، مائیکرو کنٹرولرز انٹرنیٹ سے موجودہ وقت خودکار طور پر ہم وقت ساز نہیں کرتے۔ اس لیے آپ کو موجودہ وقت حاصل کرنے کے لیے ایک [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) سرور سے کوڈ شامل کرنا ہوگا۔ وقت حاصل ہونے کے بعد، اسے Wio Terminal کی ریئل ٹائم کلاک میں محفوظ کیا جا سکتا ہے، تاکہ بعد میں درست وقت حاصل کیا جا سکے، بشرطیکہ آلے کی بجلی منقطع نہ ہو۔ درج ذیل کوڈ کے ساتھ `ntp.h` نام کی ایک نئی فائل بنائیں:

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

    اس کوڈ کی تفصیلات اس سبق کے دائرۂ کار سے باہر ہیں۔ یہ ایک فنکشن متعین کرتا ہے جس کا نام `initTime` ہے، جو NTP سرور سے موجودہ وقت حاصل کرتا ہے اور اسے Wio Terminal کی کلاک سیٹ کرنے کے لیے استعمال کرتا ہے۔

1. کھولیں `main.cpp` فائل اور تمام MQTT کوڈ حذف کریں، بشمول `PubSubClient.h` ہیڈر فائل، `PubSubClient` متغیر کی تعریف، `reconnectMQTTClient` اور `createMQTTClient` طریقوں، نیز ان متغیروں اور طریقوں کے تمام استعمال۔ اس فائل میں صرف WiFi سے جڑنے، مٹی کی نمی حاصل کرنے اور اس کے ساتھ ایک JSON دستاویز بنانے کا کوڈ ہونا چاہیے۔

1. درج ذیل `#include` ڈائریکٹیوز کو `main.cpp` فائل کے شروع میں شامل کریں، تاکہ IoT Hub لائبریریوں کے ہیڈر فائلیں اور وقت سیٹ کرنے کے لیے درکار ہیڈر فائلیں شامل ہو جائیں:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. درج ذیل کال کو `setup` فنکشن کے آخر میں شامل کریں تاکہ موجودہ وقت سیٹ ہو جائے:

    ```cpp
    initTime();
    ```

1. فائل کے شروع میں، include ڈائریکٹیوز کے فوراً نیچے، درج ذیل متغیر کی تعریف شامل کریں:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    یہ ایک `IOTHUB_DEVICE_CLIENT_LL_HANDLE`متعین کرتا ہے، جو IoT Hub سے کنکشن کا ہینڈل ہے۔

1. اس کے نیچے، درج ذیل کوڈ شامل کریں:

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

    یہ ایک کال بیک فنکشن متعین کرتا ہے جسے IoT Hub سے کنکشن کی حالت بدلنے پر، مثلاً جڑنے یا منقطع ہونے پر، کال کیا جائے گا۔ حالت سیریل پورٹ پر بھیجی جاتی ہے۔

1. اس کے نیچے، IoT Hub سے جڑنے کے لیے ایک فنکشن شامل کریں:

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

    یہ کوڈ IoT Hub لائبریری کوڈ کو شروع کرتا ہے، پھر کنکشن بنانے کے لیے کنکشن سٹرنگ استعمال کرتا ہے جو `config.h` ہیڈر فائل میں موجود ہے۔ یہ کنکشن MQTT پر مبنی ہے۔ اگر کنکشن ناکام ہو جائے تو اس کی اطلاع سیریل پورٹ پر بھیجی جاتی ہے۔ اگر آپ کو آؤٹ پٹ میں یہ نظر آئے تو کنکشن سٹرنگ چیک کریں۔ آخر میں، کنکشن کی حالت کا کال بیک سیٹ اپ کیا جاتا ہے۔

1. اس فنکشن کو `setup` فنکشن میں، کال کے نیچے کال کریں `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. بالکل MQTT کلائنٹ کی طرح، یہ کوڈ ایک ہی تھریڈ پر چلتا ہے، اس لیے اسے ہب کی طرف سے بھیجے گئے اور ہب کو بھیجے جانے والے پیغامات پر کارروائی کے لیے وقت درکار ہوتا ہے۔ ایسا کرنے کے لیے درج ذیل کو `loop` فنکشن کے شروع میں شامل کریں:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. اس کوڈ کو بلڈ اور اپ لوڈ کریں۔ آپ کو سیریل مانیٹر میں کنکشن نظر آئے گا:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    آؤٹ پٹ میں آپ دیکھ سکتے ہیں کہ پہلے NTP وقت حاصل کیا جا رہا ہے، پھر آلے کا کلائنٹ کنیکٹ ہو رہا ہے۔ کنیکٹ ہونے میں چند سیکنڈ لگ سکتے ہیں، اس لیے آلہ کنیکٹ ہوتے وقت آپ کو آؤٹ پٹ میں مٹی کی نمی نظر آ سکتی ہے۔

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## ٹیلی میٹری بھیجیں

اب جب کہ آپ کا آلہ کنیکٹ ہو چکا ہے، آپ MQTT بروکر کے بجائے IoT Hub کو ٹیلی میٹری بھیج سکتے ہیں۔

### کام - ٹیلی میٹری بھیجیں

1. درج ذیل فنکشن کو `setup` فنکشن سے پہلے شامل کریں:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    یہ کوڈ پیرامیٹر کے طور پر دی گئی سٹرنگ سے IoT Hub پیغام بناتا ہے، اسے ہب کو بھیجتا ہے، پھر پیغام آبجیکٹ کو صاف کرتا ہے۔

1. اس کوڈ کو `loop` فنکشن میں، ٹیلی میٹری کو سیریل پورٹ پر بھیجنے والی سطر کے فوراً بعد کال کریں:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## کمانڈز کو ہینڈل کریں

آپ کے آلے کو ریلے کنٹرول کرنے کے لیے سرور کوڈ سے آنے والی کمانڈ ہینڈل کرنی ہوگی۔ یہ براہِ راست میتھڈ کی درخواست کے طور پر بھیجی جاتی ہے۔

## کام - براہِ راست میتھڈ کی درخواست ہینڈل کریں

1. درج ذیل کوڈ کو `connectIoTHub` فنکشن سے پہلے شامل کریں:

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

    یہ کوڈ ایک کال بیک میتھڈ متعین کرتا ہے جسے IoT Hub لائبریری براہِ راست میتھڈ کی درخواست موصول ہونے پر کال کر سکتی ہے۔ درخواست کیے گئے میتھڈ کا نام `method_name` پیرامیٹر میں بھیجا جاتا ہے۔ یہ فنکشن کال کیے گئے میتھڈ کو سیریل پورٹ پر دکھاتا ہے، پھر میتھڈ کے نام کے مطابق ریلے کو آن یا آف کرتا ہے۔

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. درج ذیل کوڈ `directMethodCallback` فنکشن کے آخر میں شامل کریں:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    براہِ راست میتھڈ کی درخواستوں کے جواب دینا ضروری ہے، اور جواب کے دو حصے ہوتے ہیں: متن کی صورت میں جواب اور واپسی کا کوڈ۔ یہ کوڈ درج ذیل JSON دستاویز کے مطابق نتیجہ بنائے گا:

    ```JSON
    {
        "Result": ""
    }
    ```

    اسے پھر `response` پیرامیٹر میں نقل کیا جاتا ہے، اور اس جواب کا سائز `response_size` پیرامیٹر میں سیٹ کیا جاتا ہے۔ پھر یہ کوڈ `IOTHUB_CLIENT_OK` واپس کرتا ہے، جو ظاہر کرتا ہے کہ میتھڈ کو درست طور پر ہینڈل کیا گیا۔

1. درج ذیل کو `connectIoTHub` فنکشن کے آخر میں شامل کرکے کال بیک کو جوڑیں:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. یہ `loop` فنکشن، IoT Hub کی بھیجی ہوئی سرگرمیوں پر کارروائی کے لیے `IoTHubDeviceClient_LL_DoWork` فنکشن کو کال کرے گا۔ اسے ہر 10 سیکنڈ بعد ہی کال کیا جاتا ہے، کیونکہ `delay`کی وجہ سے براہِ راست میتھڈز پر بھی ہر 10 سیکنڈ بعد ہی کارروائی ہوتی ہے۔ اسے زیادہ مؤثر بنانے کے لیے، 10 سیکنڈ کی تاخیر کو کئی مختصر وقفوں میں تقسیم کیا جا سکتا ہے اور ہر بار `IoTHubDeviceClient_LL_DoWork` کو کال کیا جا سکتا ہے۔ ایسا کرنے کے لیے درج ذیل کوڈ `loop` فنکشن سے پہلے شامل کریں:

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

    یہ کوڈ بار بار لوپ کرے گا، ہر بار `IoTHubDeviceClient_LL_DoWork` کو کال کرے گا اور 100ms کی تاخیر کرے گا۔ یہ اتنی بار ایسا کرے گا کہ  `delay_time` پیرامیٹر میں دی گئی مدت کی تاخیر پوری ہو جائے۔ اس کا مطلب ہے کہ براہِ راست میتھڈ کی درخواستوں پر کارروائی کے لیے آلے کو زیادہ سے زیادہ 100ms انتظار کرنا پڑے گا۔

1. میں `loop` فنکشن، کال کو ہٹا دیں `IoTHubDeviceClient_LL_DoWork`، اور `delay(10000)` کال کو درج ذیل سے بدلیں تاکہ اس نئے فنکشن کو کال کیا جا سکے:

    ```cpp
    work_delay(10000);
    ```

> 💁 آپ یہ کوڈ [کوڈ/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) فولڈر میں تلاش کر سکتے ہیں۔

😀 آپ کا مٹی کی نمی کا سینسر پروگرام آپ کے IoT Hub سے منسلک ہے!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->