# আপনার IoT ডিভাইসকে ক্লাউডের সঙ্গে সংযুক্ত করুন - Wio Terminal

এই পাঠের এই অংশে, টেলিমেট্রি পাঠাতে এবং কমান্ড গ্রহণ করতে আপনি আপনার Wio Terminal-কে IoT Hub-এর সঙ্গে সংযুক্ত করবেন।

## আপনার ডিভাইসকে IoT Hub-এর সঙ্গে সংযুক্ত করুন

পরবর্তী ধাপ হলো আপনার ডিভাইসকে IoT Hub-এর সঙ্গে সংযুক্ত করা।

### কাজ - IoT Hub-এর সঙ্গে সংযোগ স্থাপন

1. খুলুন `soil-moisture-sensor` VS Code-এ থাকা প্রজেক্টটি

1. খুলুন `platformio.ini` ফাইলটি। মুছে ফেলুন `knolleary/PubSubClient` লাইব্রেরি নির্ভরতা। এটি পাবলিক MQTT ব্রোকারের সঙ্গে সংযোগ স্থাপনে ব্যবহৃত হয়েছিল, তবে IoT Hub-এর সঙ্গে সংযোগ স্থাপনের জন্য এর প্রয়োজন নেই।

1. নিচের লাইব্রেরি নির্ভরতাগুলো যোগ করুন:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    লাইব্রেরিটি `Seeed Arduino RTC` লাইব্রেরিটি Wio Terminal-এর রিয়েল-টাইম ক্লকের সঙ্গে কাজ করার কোড দেয়, যা সময় অনুসরণ করতে ব্যবহৃত হয়। বাকি লাইব্রেরিগুলো আপনার IoT ডিভাইসকে IoT Hub-এর সঙ্গে সংযোগ স্থাপন করতে সাহায্য করে।

1. এর একেবারে নিচে যোগ করুন `platformio.ini` ফাইলটি:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    এটি একটি কম্পাইলার ফ্ল্যাগ নির্ধারণ করে, যা Arduino IoT Hub কোড কম্পাইল করার সময় প্রয়োজন।

1. খুলুন `config.h` হেডার ফাইলটি। MQTT-এর সব সেটিংস মুছে ফেলুন এবং ডিভাইসের সংযোগ স্ট্রিংয়ের জন্য নিচের ধ্রুবকটি যোগ করুন:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    প্রতিস্থাপন করুন `<connection string>` আগে কপি করা আপনার ডিভাইসের সংযোগ স্ট্রিং দিয়ে।

1. IoT Hub-এর সঙ্গে সংযোগে সময়-নির্ভর টোকেন ব্যবহার করা হয়। এর মানে, IoT ডিভাইসটির বর্তমান সময় জানা দরকার। Windows, macOS বা Linux-এর মতো অপারেটিং সিস্টেমের বিপরীতে, মাইক্রোকন্ট্রোলারগুলো স্বয়ংক্রিয়ভাবে ইন্টারনেটের মাধ্যমে বর্তমান সময় সিঙ্ক্রোনাইজ করে না। এর মানে, আপনাকে একটি [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) সার্ভার থেকে বর্তমান সময় পাওয়ার জন্য কোড যোগ করতে হবে। সময় পাওয়ার পর, সেটি Wio Terminal-এর রিয়েল-টাইম ক্লকে সংরক্ষণ করা যাবে, যাতে পরে সঠিক সময় চাওয়া যায়—যদি ধরে নেওয়া হয় যে ডিভাইসটির বিদ্যুৎ সংযোগ বিচ্ছিন্ন হয়নি। নাম দিন `ntp.h` এবং নিচের কোডটি যোগ করুন:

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

    এই কোডের বিস্তারিত এই পাঠের আওতার বাইরে। এটি একটি ফাংশন নির্ধারণ করে, যার নাম `initTime` যা একটি NTP সার্ভার থেকে বর্তমান সময় সংগ্রহ করে এবং তা ব্যবহার করে Wio Terminal-এর ঘড়ি সেট করে।

1. খুলুন `main.cpp` ফাইলটি এবং এর সব MQTT কোড মুছে ফেলুন, যার মধ্যে রয়েছে `PubSubClient.h` হেডার ফাইল, এর ঘোষণা `PubSubClient` ভেরিয়েবল, `reconnectMQTTClient` এবং `createMQTTClient` মেথড, এবং এসব ভেরিয়েবল ও মেথডের যেকোনো ব্যবহার। এই ফাইলে শুধু WiFi-তে সংযোগ স্থাপন, মাটির আর্দ্রতা সংগ্রহ এবং তা দিয়ে একটি JSON ডকুমেন্ট তৈরি করার কোড থাকা উচিত।

1. যোগ করুন নিচের `#include` ডিরেক্টিভগুলো `main.cpp` ফাইলের শুরুতে, IoT Hub লাইব্রেরির হেডার ফাইল এবং সময় সেট করার জন্য প্রয়োজনীয় হেডার ফাইল যুক্ত করতে:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. যোগ করুন নিচের কলটি `setup` ফাংশনের শেষে, বর্তমান সময় সেট করতে:

    ```cpp
    initTime();
    ```

1. ফাইলের শুরুতে, include ডিরেক্টিভগুলোর ঠিক নিচে, নিচের ভেরিয়েবল ঘোষণা যোগ করুন:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    এটি একটি `IOTHUB_DEVICE_CLIENT_LL_HANDLE`ঘোষণা করে, যা IoT Hub-এর সঙ্গে সংযোগের একটি হ্যান্ডেল।

1. এর নিচে, নিচের কোড যোগ করুন:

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

    এটি একটি কলব্যাক ফাংশন ঘোষণা করে, যা IoT Hub-এর সঙ্গে সংযোগের অবস্থা পরিবর্তিত হলে—যেমন সংযোগ স্থাপন বা বিচ্ছিন্ন হলে—কল করা হবে। অবস্থাটি সিরিয়াল পোর্টে পাঠানো হয়।

1. এর নিচে, IoT Hub-এর সঙ্গে সংযোগ স্থাপনের জন্য একটি ফাংশন যোগ করুন:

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

    এই কোডটি IoT Hub লাইব্রেরির কোড চালু করে, তারপর `config.h` হেডার ফাইলে থাকা সংযোগ স্ট্রিং ব্যবহার করে একটি সংযোগ তৈরি করে। এই সংযোগটি MQTT-ভিত্তিক। সংযোগ ব্যর্থ হলে, তা সিরিয়াল পোর্টে জানানো হয়—আউটপুটে এটি দেখলে সংযোগ স্ট্রিং পরীক্ষা করুন। সবশেষে, সংযোগ অবস্থার কলব্যাক সেট করা হয়।

1. এই ফাংশনটি কল করুন `setup` ফাংশনে, কলটির নিচে `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. MQTT ক্লায়েন্টের মতোই, এই কোডটি একটি থ্রেডে চলে, তাই হাব থেকে পাঠানো এবং হাবে পাঠানো বার্তাগুলো প্রক্রিয়া করার জন্য সময় দিতে হবে। নিচের কোডটি `loop` ফাংশনের শুরুতে যোগ করুন:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. এই কোডটি বিল্ড করে আপলোড করুন। সিরিয়াল মনিটরে সংযোগ দেখতে পাবেন:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    আউটপুটে দেখতে পাবেন, প্রথমে NTP সময় সংগ্রহ করা হচ্ছে, তারপর ডিভাইস ক্লায়েন্ট সংযোগ স্থাপন করছে। সংযোগ হতে কয়েক সেকেন্ড লাগতে পারে, তাই ডিভাইসটি সংযোগ স্থাপনের সময় আউটপুটে মাটির আর্দ্রতা দেখতে পারেন।

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## টেলিমেট্রি পাঠান

এখন আপনার ডিভাইস সংযুক্ত হয়েছে, তাই MQTT ব্রোকারের বদলে IoT Hub-এ টেলিমেট্রি পাঠাতে পারবেন।

### কাজ - টেলিমেট্রি পাঠান

1. নিচের ফাংশনটি যোগ করুন `setup` ফাংশনের আগে:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    এই কোডটি প্যারামিটার হিসেবে দেওয়া স্ট্রিং থেকে একটি IoT Hub বার্তা তৈরি করে, সেটি হাবে পাঠায়, তারপর বার্তার অবজেক্টটি পরিষ্কার করে।

1. এই কোডটি কল করুন `loop` ফাংশনে, টেলিমেট্রি সিরিয়াল পোর্টে পাঠানোর লাইনের ঠিক পরে:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## কমান্ড সামলান

রিলে নিয়ন্ত্রণ করার জন্য আপনার ডিভাইসকে সার্ভার কোড থেকে আসা একটি কমান্ড সামলাতে হবে। এটি একটি সরাসরি মেথড অনুরোধ হিসেবে পাঠানো হয়।

## কাজ - সরাসরি মেথড অনুরোধ সামলান

1. নিচের কোডটি যোগ করুন `connectIoTHub` ফাংশনের আগে:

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

    এই কোডটি একটি কলব্যাক মেথড নির্ধারণ করে, যেটি সরাসরি মেথড অনুরোধ পেলে IoT Hub লাইব্রেরি কল করতে পারে। যে মেথডটির অনুরোধ করা হয়েছে, তা `method_name` প্যারামিটারে পাঠানো হয়। এই ফাংশনটি কল করা মেথডটি সিরিয়াল পোর্টে দেখায়, তারপর মেথডের নাম অনুযায়ী রিলেটি চালু বা বন্ধ করে।

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. নিচের কোডটি যোগ করুন `directMethodCallback` ফাংশনের শেষে:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    সরাসরি মেথড অনুরোধের জন্য একটি উত্তর প্রয়োজন, আর উত্তরটি দুই ভাগে থাকে—টেক্সট হিসেবে একটি উত্তর এবং একটি রিটার্ন কোড। এই কোডটি নিচের JSON ডকুমেন্টের মতো একটি ফলাফল তৈরি করবে:

    ```JSON
    {
        "Result": ""
    }
    ```

    এরপর এটি কপি করা হয় `response` প্যারামিটারে, এবং এই উত্তরের আকার নির্ধারণ করা হয় `response_size` প্যারামিটারে। এরপর এই কোডটি ফেরত দেয় `IOTHUB_CLIENT_OK` দেখাতে যে মেথডটি সঠিকভাবে সামলানো হয়েছে।

1. কলব্যাকটি সংযুক্ত করতে, নিচের কোডটি যোগ করুন `connectIoTHub` ফাংশনের শেষে:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. এই `loop` ফাংশনটি কল করবে `IoTHubDeviceClient_LL_DoWork` IoT Hub থেকে পাঠানো ইভেন্ট প্রক্রিয়া করার জন্য ফাংশনটি। তবে এটি প্রতি ১০ সেকেন্ডে একবারই কল করা হয়, কারণ `delay`। এর ফলে সরাসরি মেথডগুলোও প্রতি ১০ সেকেন্ডে একবারই প্রক্রিয়া করা হয়। এটিকে আরও দক্ষ করতে, ১০ সেকেন্ডের বিলম্বকে অনেকগুলো ছোট বিলম্বে ভাগ করা যায় এবং প্রতিবার `IoTHubDeviceClient_LL_DoWork` কল করা যায়। এটি করতে, নিচের কোডটি যোগ করুন `loop` ফাংশনের আগে:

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

    এই কোডটি বারবার লুপ করবে, প্রতিবার `IoTHubDeviceClient_LL_DoWork` কল করে এবং ১০০ মিলিসেকেন্ড বিলম্ব করে।  `delay_time` প্যারামিটারে দেওয়া সময়ের জন্য বিলম্ব করতে যতবার দরকার, ততবার এটি চলবে। এর মানে, সরাসরি মেথডের অনুরোধ প্রক্রিয়া করতে ডিভাইসটিকে সর্বোচ্চ ১০০ মিলিসেকেন্ড অপেক্ষা করতে হয়।

1. ফাংশনে, সরিয়ে ফেলুন `loop` কলটি `IoTHubDeviceClient_LL_DoWork`এবং প্রতিস্থাপন করুন `delay(10000)` কলটির জায়গায় নিচের কোডটি, যাতে নতুন এই ফাংশনটি কল হয়:

    ```cpp
    work_delay(10000);
    ```

> 💁 এই কোডটি পাওয়া যাবে [কোড/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) ফোল্ডারে।

😀 আপনার মাটির আর্দ্রতা সেন্সরের প্রোগ্রামটি IoT Hub-এর সঙ্গে সংযুক্ত হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->