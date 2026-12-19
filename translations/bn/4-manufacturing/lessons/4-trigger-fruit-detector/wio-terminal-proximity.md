# নিকটবর্তী বস্তু শনাক্ত করুন - Wio Terminal

এই পাঠের অংশে, আপনি আপনার Wio Terminal-এ একটি নৈকট্য সেন্সর যোগ করবেন এবং এটি থেকে দূরত্বের মান পড়বেন।

## হার্ডওয়্যার

Wio Terminal-এর জন্য একটি নৈকট্য সেন্সর প্রয়োজন।

আপনি যে সেন্সরটি ব্যবহার করবেন সেটি হলো [Grove Time of Flight দূরত্ব সেন্সর](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)। এই সেন্সরটি দূরত্ব শনাক্ত করতে লেজার রেঞ্জিং মডিউল ব্যবহার করে। এই সেন্সরের পরিসর 10mm থেকে 2000mm (1cm - 2m)এবং এই পরিসরের মধ্যে বেশ নির্ভুলভাবে মান জানায়; 1000mm-এর বেশি দূরত্বের ক্ষেত্রে 8109mm জানায়।

লেজার রেঞ্জফাইন্ডারটি সেন্সরের পেছনে, Grove সকেটের বিপরীত পাশে রয়েছে।

এটি একটি I<sup>2</sup>C সেন্সর।

### টাইম অফ ফ্লাইট সেন্সর সংযুক্ত করুন

Grove টাইম অফ ফ্লাইট সেন্সরটি Wio Terminal-এর সঙ্গে সংযুক্ত করা যায়।

#### কাজ - টাইম অফ ফ্লাইট সেন্সর সংযুক্ত করুন

টাইম অফ ফ্লাইট সেন্সরটি সংযুক্ত করুন।

![একটি Grove টাইম অফ ফ্লাইট সেন্সর](../../../../../translated_images/bn/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove কেবলের এক প্রান্ত টাইম অফ ফ্লাইট সেন্সরের সকেটে ঢোকান। এটি কেবল একভাবেই ঢুকবে।

1. Wio Terminal-কে কম্পিউটার বা অন্য কোনো বিদ্যুৎ-সরবরাহ থেকে বিচ্ছিন্ন রেখে, Grove কেবলের অপর প্রান্তটি স্ক্রিনের দিকে তাকালে Wio Terminal-এর বাঁ পাশের Grove সকেটে সংযুক্ত করুন। এটি পাওয়ার বোতামের সবচেয়ে কাছের সকেট। এটি একটি সমন্বিত ডিজিটাল এবং I<sup>2</sup>C সকেট।

![বাঁ পাশের সকেটে সংযুক্ত Grove টাইম অফ ফ্লাইট সেন্সর](../../../../../translated_images/bn/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. এখন আপনি Wio Terminal-কে আপনার কম্পিউটারে সংযুক্ত করতে পারেন।

## টাইম অফ ফ্লাইট সেন্সর প্রোগ্রাম করুন

এখন সংযুক্ত টাইম অফ ফ্লাইট সেন্সরটি ব্যবহারের জন্য Wio Terminal-কে প্রোগ্রাম করা যায়।

### কাজ - টাইম অফ ফ্লাইট সেন্সর প্রোগ্রাম করুন

1. PlatformIO ব্যবহার করে একটি একেবারে নতুন Wio Terminal প্রকল্প তৈরি করুন। এই প্রকল্পের নাম দিন `distance-sensor`। এতে কোড যোগ করুন `setup` সিরিয়াল পোর্ট কনফিগার করার জন্য ফাংশনে।

1. Seeed Grove টাইম অফ ফ্লাইট দূরত্ব সেন্সর লাইব্রেরির জন্য একটি লাইব্রেরি নির্ভরতা প্রকল্পের `platformio.ini` ফাইলে যোগ করুন:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. এ `main.cpp`টাইম অফ ফ্লাইট সেন্সরের সঙ্গে কাজ করার জন্য একটি ইনস্ট্যান্স ঘোষণা করতে বিদ্যমান include নির্দেশগুলোর নিচে নিম্নলিখিত কোড যোগ করুন `Seeed_vl53l0x` ক্লাসের:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. নিম্নলিখিত কোডটি `setup` ফাংশনের শেষে যোগ করে সেন্সরটি চালু করুন:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. এর `loop` ফাংশনে, সেন্সর থেকে একটি মান পড়ুন:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    এই কোডটি ডেটা পড়ার জন্য একটি ডেটা কাঠামো প্রস্তুত করে, তারপর সেটি `PerformSingleRangingMeasurement` মেথডে পাঠায়, যেখানে দূরত্বের পরিমাপের মান দিয়ে এটি পূরণ করা হবে।

1. এর নিচে, দূরত্বের পরিমাপের মানটি লিখে দিন, তারপর 1 সেকেন্ড অপেক্ষা করুন:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. এই কোডটি বিল্ড করুন, আপলোড করুন এবং চালান। সিরিয়াল মনিটরে দূরত্বের পরিমাপ দেখতে পাবেন। সেন্সরের কাছে বস্তু রাখলে দূরত্বের পরিমাপ দেখতে পাবেন:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    রেঞ্জফাইন্ডারটি সেন্সরের পেছনে রয়েছে, তাই দূরত্ব মাপার সময় সঠিক পাশটি ব্যবহার করছেন কি না নিশ্চিত করুন।

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/bn/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 এই কোডটি পাবেন [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) ফোল্ডারে।

😀 আপনার নৈকট্য সেন্সর প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->