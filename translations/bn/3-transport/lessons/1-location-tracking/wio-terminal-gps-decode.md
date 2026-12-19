# GPS ডেটা ডিকোড করুন - Wio Terminal

এই পাঠের এই অংশে, Wio Terminal GPS সেন্সর থেকে পড়া NMEA বার্তাগুলো ডিকোড করবে এবং অক্ষাংশ ও দ্রাঘিমাংশ বের করবে।

## GPS ডেটা ডিকোড করুন

সিরিয়াল পোর্ট থেকে কাঁচা NMEA ডেটা পড়ার পর, একটি ওপেন-সোর্স NMEA লাইব্রেরি ব্যবহার করে তা ডিকোড করা যায়।

### কাজ - GPS ডেটা ডিকোড করুন

GPS ডেটা ডিকোড করার জন্য ডিভাইসটিকে প্রোগ্রাম করুন।

1. খুলুন `gps-sensor` অ্যাপ প্রজেক্টটি, যদি এটি আগে থেকেই খোলা না থাকে

1. এর জন্য একটি লাইব্রেরি নির্ভরতা যোগ করুন [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) লাইব্রেরিটি প্রকল্পের `platformio.ini` ফাইলে। এই লাইব্রেরিতে NMEA ডেটা ডিকোড করার কোড রয়েছে।

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. এ `main.cpp`-এ, TinyGPSPlus লাইব্রেরির জন্য একটি include নির্দেশনা যোগ করুন:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. এর ঘোষণার নিচে `Serial3`, NMEA বাক্যগুলো প্রক্রিয়া করার জন্য একটি TinyGPSPlus অবজেক্ট ঘোষণা করুন:

    ```cpp
    TinyGPSPlus gps;
    ```

1. এর বিষয়বস্তু পরিবর্তন করুন `printGPSData` ফাংশনটির বিষয়বস্তু নিচের মতো করুন:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    এই কোডটি UART সিরিয়াল পোর্ট থেকে পরবর্তী অক্ষরটি পড়ে `gps` NMEA ডিকোডারে রাখে। প্রতিটি অক্ষরের পরে, ডিকোডারটি একটি বৈধ বাক্য পড়েছে কি না তা পরীক্ষা করবে, তারপর এটি একটি বৈধ অবস্থান পড়েছে কি না তা দেখবে। অবস্থানটি বৈধ হলে, এই অবস্থান নির্ণয়ে অবদান রাখা স্যাটেলাইটের সংখ্যাসহ সেটি সিরিয়াল মনিটরে পাঠাবে।

1. কোডটি বিল্ড করে Wio Terminal-এ আপলোড করুন।

1. আপলোড হয়ে গেলে, সিরিয়াল মনিটর ব্যবহার করে GPS অবস্থানের ডেটা পর্যবেক্ষণ করতে পারবেন।

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 এই কোডটি আপনি খুঁজে পাবেন [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) ফোল্ডারে।

😀 ডেটা ডিকোডিংসহ আপনার GPS সেন্সর প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->