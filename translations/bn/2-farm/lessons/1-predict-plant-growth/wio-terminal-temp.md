# তাপমাত্রা মাপুন - Wio Terminal

পাঠের এই অংশে, আপনি আপনার Wio Terminal-এ একটি তাপমাত্রা সেন্সর যোগ করবেন এবং এটি থেকে তাপমাত্রার মান পড়বেন।

## হার্ডওয়্যার

Wio Terminal-এর জন্য একটি তাপমাত্রা সেন্সর প্রয়োজন।

আপনি যে সেন্সরটি ব্যবহার করবেন সেটি হলো একটি [DHT11 আর্দ্রতা ও তাপমাত্রা সেন্সর](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), যা একটি প্যাকেজে ২টি সেন্সরকে একত্রিত করে। এটি বেশ জনপ্রিয়; বাণিজ্যিকভাবে পাওয়া যায় এমন অনেক সেন্সরে তাপমাত্রা, আর্দ্রতা এবং কখনো কখনো বায়ুমণ্ডলীয় চাপ মাপার ব্যবস্থা থাকে। তাপমাত্রা সেন্সরের উপাদানটি হলো একটি ঋণাত্মক তাপমাত্রা সহগবিশিষ্ট (NTC) থার্মিস্টর—এমন এক ধরনের থার্মিস্টর, যার তাপমাত্রা বাড়লে রোধ কমে যায়।

এটি একটি ডিজিটাল সেন্সর, তাই এতে একটি অন্তর্নির্মিত ADC রয়েছে, যা তাপমাত্রা ও আর্দ্রতার ডেটাসহ একটি ডিজিটাল সংকেত তৈরি করে; মাইক্রোকন্ট্রোলার সেই সংকেত পড়তে পারে।

### তাপমাত্রা সেন্সরটি সংযুক্ত করুন

Grove তাপমাত্রা সেন্সরটি Wio Terminal-এর ডিজিটাল পোর্টে সংযুক্ত করা যায়।

#### কাজ - তাপমাত্রা সেন্সরটি সংযুক্ত করুন

তাপমাত্রা সেন্সরটি সংযুক্ত করুন।

![একটি Grove তাপমাত্রা সেন্সর](../../../../../translated_images/bn/grove-dht11.07f8eafceee17004.webp)

1. Grove কেবলের এক প্রান্ত আর্দ্রতা ও তাপমাত্রা সেন্সরের সকেটে ঢোকান। এটি শুধু একভাবেই ঢুকবে।

1. Wio Terminal-টিকে কম্পিউটার বা অন্য কোনো বিদ্যুৎ সরবরাহ থেকে বিচ্ছিন্ন রেখে, Grove কেবলের অপর প্রান্তটি Wio Terminal-এর ডান পাশের Grove সকেটে সংযুক্ত করুন—স্ক্রিনের দিকে তাকালে। এটি পাওয়ার বোতাম থেকে সবচেয়ে দূরের সকেট।

![ডান পাশের সকেটে সংযুক্ত Grove তাপমাত্রা সেন্সর](../../../../../translated_images/bn/wio-temperature-sensor.2934928f38c7f79a.webp)

## তাপমাত্রা সেন্সরটি প্রোগ্রাম করুন

এখন সংযুক্ত তাপমাত্রা সেন্সরটি ব্যবহার করার জন্য Wio Terminal-কে প্রোগ্রাম করা যাবে।

### কাজ: তাপমাত্রা সেন্সরটি প্রোগ্রাম করুন

ডিভাইসটি প্রোগ্রাম করুন।

1. PlatformIO ব্যবহার করে একেবারে নতুন একটি Wio Terminal প্রকল্প তৈরি করুন। প্রকল্পটির নাম দিন `temperature-sensor`. `setup` ফাংশনে সিরিয়াল পোর্ট কনফিগার করার কোড যোগ করুন।

    > ⚠️ প্রয়োজনে আপনি দেখতে পারেন [প্রকল্প ১, পাঠ ১-এ PlatformIO প্রকল্প তৈরির নির্দেশাবলি](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. প্রকল্পের ফাইলে Seeed Grove আর্দ্রতা ও তাপমাত্রা সেন্সর লাইব্রেরির জন্য একটি লাইব্রেরি নির্ভরতা যোগ করুন `platformio.ini` ফাইল:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ প্রয়োজনে আপনি দেখতে পারেন [প্রকল্প ১, পাঠ ৪-এ PlatformIO প্রকল্পে লাইব্রেরি যোগ করার নির্দেশাবলি](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. নিচের `#include` নির্দেশনাগুলো ফাইলের শুরুতে, বিদ্যমান নির্দেশনার নিচে যোগ করুন `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    এটি সেন্সরের সঙ্গে কাজ করার জন্য প্রয়োজনীয় ফাইলগুলো ইমপোর্ট করে। `DHT.h` হেডার ফাইলে সেন্সরের নিজস্ব কোড রয়েছে, আর `SPI.h` হেডারটি যোগ করলে অ্যাপ কম্পাইল করার সময় সেন্সরের সঙ্গে যোগাযোগের জন্য প্রয়োজনীয় কোডও লিংক হয়।

1. এর আগে`setup` ফাংশনটি, DHT সেন্সরটি ঘোষণা করুন:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    এটি `DHT` ক্লাসের একটি ইনস্ট্যান্স ঘোষণা করে, যা **D**(ডিজিটাল) **H**(আর্দ্রতা) এবং **T**(তাপমাত্রা) সেন্সরটি পরিচালনা করে। এটি Wio Terminal-এর `D0`পোর্টের সঙ্গে সংযুক্ত—ডান পাশের Grove সকেটটি। দ্বিতীয় প্যারামিটারটি কোডকে জানায় যে ব্যবহৃত সেন্সরটি হলো *DHT11* সেন্সর—আপনি যে লাইব্রেরিটি ব্যবহার করছেন, সেটি এই সেন্সরের অন্যান্য সংস্করণও সমর্থন করে।

1. ফাংশনে সিরিয়াল সংযোগ সেট আপ করার কোড যোগ করুন: `setup` ফাংশনে সিরিয়াল সংযোগ সেট আপ করার কোড যোগ করুন:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. ফাংশনের শেষে, শেষ `setup` -এর পরে `delay`DHT সেন্সর চালু করার জন্য একটি কল যোগ করুন:

    ```cpp
    dht.begin();
    ```

1. ফাংশনে `loop` সেন্সরটি কল করে সিরিয়াল পোর্টে তাপমাত্রা প্রিন্ট করার কোড যোগ করুন:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    এই কোডটি ২টি ফ্লোটের একটি খালি অ্যারে ঘোষণা করে এবং এটিকে `readTempAndHumidity` কলের আর্গুমেন্ট হিসেবে `DHT` ইনস্ট্যান্সে পাঠায়। এই কলটি অ্যারেটিতে ২টি মান রাখে—আর্দ্রতার মানটি অ্যারের ০ নম্বর আইটেমে যায় (মনে রাখবেন, C++-এ অ্যারের সূচক ০ থেকে শুরু হয়, তাই ০ নম্বর আইটেমটিই অ্যারের ‘প্রথম’ আইটেম)আর তাপমাত্রার মানটি ১ নম্বর আইটেমে যায়।

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. কোডটি বিল্ড করে Wio Terminal-এ আপলোড করুন।

    > ⚠️ প্রয়োজনে আপনি দেখতে পারেন [প্রকল্প ১, পাঠ ১-এ PlatformIO প্রকল্প তৈরির নির্দেশাবলি](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. আপলোড হয়ে গেলে, সিরিয়াল মনিটর ব্যবহার করে তাপমাত্রা পর্যবেক্ষণ করতে পারবেন:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 এই কোডটি পাওয়া যাবে [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) ফোল্ডারে।

😀 আপনার তাপমাত্রা সেন্সর প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->