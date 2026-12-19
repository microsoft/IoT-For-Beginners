# ইন্টারনেটের মাধ্যমে আপনার নাইটলাইট নিয়ন্ত্রণ করুন - Wio Terminal

IoT ডিভাইসটিকে যোগাযোগ করার জন্য কোড করতে হবে *test.mosquitto.org* MQTT ব্যবহার করে লাইট সেন্সরের রিডিংসহ টেলিমেট্রি মান পাঠাতে এবং LED নিয়ন্ত্রণের কমান্ড গ্রহণ করতে।

পাঠের এই অংশে আপনি আপনার Wio Terminal-কে একটি MQTT ব্রোকারের সঙ্গে সংযুক্ত করবেন।

## WiFi এবং MQTT Arduino লাইব্রেরি ইনস্টল করুন

MQTT ব্রোকারের সঙ্গে যোগাযোগ করতে, Wio Terminal-এর WiFi চিপ ব্যবহার এবং MQTT-এর সঙ্গে যোগাযোগের জন্য কয়েকটি Arduino লাইব্রেরি ইনস্টল করতে হবে। Arduino ডিভাইসের জন্য ডেভেলপ করার সময় আপনি বিভিন্ন ধরনের লাইব্রেরি ব্যবহার করতে পারেন, যেগুলোতে ওপেন-সোর্স কোড থাকে এবং নানা রকম সুবিধা বাস্তবায়ন করা হয়। Seeed Wio Terminal-এর জন্য এমন লাইব্রেরি প্রকাশ করে, যা এটিকে WiFi-এর মাধ্যমে যোগাযোগ করতে দেয়। অন্যান্য ডেভেলপার MQTT ব্রোকারের সঙ্গে যোগাযোগের জন্য লাইব্রেরি প্রকাশ করেছেন, এবং আপনি আপনার ডিভাইসে সেগুলো ব্যবহার করবেন।

এই লাইব্রেরিগুলো সোর্স কোড হিসেবে দেওয়া হয়, যা স্বয়ংক্রিয়ভাবে PlatformIO-তে ইমপোর্ট করে আপনার ডিভাইসের জন্য কম্পাইল করা যায়। এভাবে Arduino লাইব্রেরিগুলো Arduino framework সমর্থন করে এমন যেকোনো ডিভাইসে কাজ করবে, যদি ধরে নেওয়া হয় যে ডিভাইসটিতে ওই লাইব্রেরির জন্য প্রয়োজনীয় নির্দিষ্ট হার্ডওয়্যার রয়েছে। Seeed WiFi লাইব্রেরির মতো কিছু লাইব্রেরি নির্দিষ্ট হার্ডওয়্যারের জন্য তৈরি।

লাইব্রেরি বিশ্বব্যাপী ইনস্টল করে প্রয়োজন হলে কম্পাইল করা যায়, অথবা নির্দিষ্ট কোনো প্রজেক্টে ইনস্টল করা যায়। এই কাজের জন্য লাইব্রেরিগুলো প্রজেক্টে ইনস্টল করা হবে।

✅ লাইব্রেরি ব্যবস্থাপনা, লাইব্রেরি খুঁজে বের করা এবং ইনস্টল করার বিষয়ে আরও জানতে পারেন [PlatformIO লাইব্রেরির ডকুমেন্টেশনে](https://docs.platformio.org/en/latest/librarymanager/index.html).

### কাজ - WiFi এবং MQTT Arduino লাইব্রেরি ইনস্টল করুন

Arduino লাইব্রেরিগুলো ইনস্টল করুন।

1. VS Code-এ nightlight প্রজেক্টটি খুলুন।

1. এর শেষে নিচেরটি যোগ করুন `platformio.ini` ফাইলটি:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    এতে Seeed WiFi লাইব্রেরিগুলো ইমপোর্ট করা হয়। `@ <number>` সিনট্যাক্সটি লাইব্রেরির একটি নির্দিষ্ট সংস্করণ নম্বর নির্দেশ করে।

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. নিচেরটি যোগ করুন `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    এতে ইমপোর্ট করা হয় [PubSubClient](https://github.com/knolleary/pubsubclient), একটি Arduino MQTT ক্লায়েন্ট

## WiFi-তে সংযোগ করুন

এখন Wio Terminal-কে WiFi-তে সংযুক্ত করা যাবে।

### কাজ - WiFi-তে সংযোগ করুন

Wio Terminal-কে WiFi-তে সংযুক্ত করুন।

1. একটি নতুন ফাইল তৈরি করুন `src` ফোল্ডারে, যার নাম `config.h`। এটি করতে `src` ফোল্ডারটি, অথবা এর ভেতরের `main.cpp` ফাইলটি নির্বাচন করে, তারপর এক্সপ্লোরার থেকে **New file** বোতামটি নির্বাচন করুন। কার্সর এক্সপ্লোরারের ওপর থাকলেই কেবল এই বোতামটি দেখা যায়।

    ![নতুন ফাইলের বোতাম](../../../../../translated_images/bn/vscode-new-file-button.182702340fe6723c.webp)

1. আপনার WiFi লগইন তথ্যের জন্য ধ্রুবক নির্ধারণ করতে এই ফাইলে নিচের কোড যোগ করুন:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    প্রতিস্থাপন করুন `<SSID>` আপনার WiFi-এর SSID দিয়ে। প্রতিস্থাপন করুন `<PASSWORD>` আপনার WiFi পাসওয়ার্ড দিয়ে।

1. খুলুন `main.cpp` ফাইলটি

1. নিচের `#include` নির্দেশনাগুলো ফাইলের শুরুতে যোগ করুন:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    এতে আগে যোগ করা লাইব্রেরিগুলোর হেডার ফাইল এবং কনফিগ হেডার ফাইল অন্তর্ভুক্ত করা হয়েছে। PlatformIO-কে লাইব্রেরিগুলোর কোড যুক্ত করতে বলার জন্য এই হেডার ফাইলগুলো দরকার। স্পষ্টভাবে এই হেডার ফাইলগুলো অন্তর্ভুক্ত না করলে কিছু কোড কম্পাইল হবে না এবং কম্পাইলার ত্রুটি দেখাবে।

1. নিচের কোডটি যোগ করুন `setup` ফাংশনের আগে:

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

    এই কোডটি ডিভাইস WiFi-তে সংযুক্ত না হওয়া পর্যন্ত লুপ চালায় এবং কনফিগ হেডার ফাইলের SSID ও পাসওয়ার্ড ব্যবহার করে সংযোগের চেষ্টা করে।

1. এই ফাংশনটি কল করুন `setup` ফাংশনের শেষে, পিনগুলো কনফিগার করার পর।

    ```cpp
    connectWiFi();
    ```

1. WiFi সংযোগ কাজ করছে কি না যাচাই করতে এই কোডটি আপনার ডিভাইসে আপলোড করুন। সিরিয়াল মনিটরে এটি দেখা উচিত।

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTT-তে সংযোগ করুন

Wio Terminal WiFi-তে সংযুক্ত হলে এটি MQTT ব্রোকারের সঙ্গে সংযুক্ত হতে পারবে।

### কাজ - MQTT-তে সংযোগ করুন

MQTT ব্রোকারের সঙ্গে সংযোগ করুন।

1. নিচের কোডটি যোগ করুন `config.h` MQTT ব্রোকারের সংযোগের তথ্য নির্ধারণ করতে ফাইলের শেষে:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    প্রতিস্থাপন করুন `<ID>` একটি স্বতন্ত্র ID দিয়ে, যা এই ডিভাইস ক্লায়েন্টের নাম হিসেবে এবং পরে ডিভাইসটি যে টপিকে প্রকাশ করবে ও সাবস্ক্রাইব করবে তার জন্য ব্যবহার করা হবে। *test.mosquitto.org* ব্রোকারটি সর্বসাধারণের জন্য উন্মুক্ত এবং এই কাজটি করা অন্যান্য শিক্ষার্থীসহ অনেকেই এটি ব্যবহার করেন। স্বতন্ত্র MQTT ক্লায়েন্টের নাম ও টপিকের নাম থাকলে আপনার কোড অন্য কারও কোডের সঙ্গে সংঘাত করবে না। এই কাজের পরবর্তী অংশে সার্ভার কোড তৈরি করার সময়ও আপনার এই ID প্রয়োজন হবে।

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. খুলুন `main.cpp` ফাইলটি, এবং নিচের কোডটি যোগ করুন `connectWiFi` ফাংশনের পরে এবং `setup` ফাংশনের আগে:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    এই কোডটি Wio Terminal-এর WiFi লাইব্রেরি ব্যবহার করে একটি WiFi ক্লায়েন্ট তৈরি করে এবং সেটি দিয়ে একটি MQTT ক্লায়েন্ট তৈরি করে।

1. এই কোডের নিচে যোগ করুন:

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

    এই ফাংশনটি MQTT ব্রোকারের সঙ্গে সংযোগ পরীক্ষা করে এবং সংযোগ না থাকলে আবার সংযোগ স্থাপন করে। সংযোগ না থাকা পর্যন্ত এটি অবিরাম লুপ চালায় এবং কনফিগ হেডার ফাইলে নির্ধারিত স্বতন্ত্র ক্লায়েন্টের নাম ব্যবহার করে সংযোগের চেষ্টা করে।

    If the connection fails, it retries after 5 seconds.

1. নিচের কোডটি যোগ করুন `reconnectMQTTClient` ফাংশনের নিচে:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    এই কোডটি ক্লায়েন্টের জন্য MQTT ব্রোকার নির্ধারণ করে এবং বার্তা পাওয়ার সময় কলব্যাকও সেট আপ করে। এরপর এটি ব্রোকারের সঙ্গে সংযোগের চেষ্টা করে।

1. কল করুন `createMQTTClient` ফাংশনটিকে `setup` WiFi সংযুক্ত হওয়ার পর ফাংশনে।

1. সম্পূর্ণটি প্রতিস্থাপন করুন `loop` ফাংশনটি নিচের কোড দিয়ে:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    এই কোডটি প্রথমে MQTT ব্রোকারের সঙ্গে পুনরায় সংযোগ স্থাপন করে। এই সংযোগগুলো সহজেই বিচ্ছিন্ন হতে পারে, তাই নিয়মিত সংযোগ পরীক্ষা করে প্রয়োজন হলে পুনরায় সংযোগ করা ভালো। এরপর এটি MQTT ক্লায়েন্টের `loop` মেথডটি কল করে, যাতে সাবস্ক্রাইব করা টপিকে আসা বার্তাগুলো প্রক্রিয়া করা যায়। এই অ্যাপটি একক-থ্রেডে চলে, তাই ব্যাকগ্রাউন্ড থ্রেডে বার্তা গ্রহণ করা যায় না। সুতরাং নেটওয়ার্ক সংযোগে অপেক্ষমাণ বার্তাগুলো প্রক্রিয়া করার জন্য মূল থ্রেডে সময় বরাদ্দ করতে হবে।

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. আপনার Wio Terminal-এ কোডটি আপলোড করুন এবং ডিভাইসটির WiFi ও MQTT-তে সংযুক্ত হওয়া দেখতে Serial Monitor ব্যবহার করুন।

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

> 💁 এই কোডটি পাওয়া যাবে [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) ফোল্ডারে।

😀 আপনি সফলভাবে আপনার ডিভাইসকে একটি MQTT ব্রোকারের সঙ্গে সংযুক্ত করেছেন।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->