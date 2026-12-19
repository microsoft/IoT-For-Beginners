# একটি সেন্সর যোগ করুন - Wio Terminal

এই পাঠের এই অংশে, আপনি আপনার Wio Terminal-এর আলোক সেন্সর ব্যবহার করবেন।

## হার্ডওয়্যার

এই পাঠের সেন্সরটি হলো একটি **আলোক সেন্সর** যা একটি [ফটডায়োড](https://wikipedia.org/wiki/Photodiode) ব্যবহার করে আলোকে বৈদ্যুতিক সংকেতে রূপান্তরিত করে। এটি একটি অ্যানালগ সেন্সর, যা ০ থেকে ১,০২৩ পর্যন্ত একটি পূর্ণসংখ্যার মান পাঠায়। এই মান আলোর আপেক্ষিক পরিমাণ নির্দেশ করে, তবে এটি [লাক্সের](https://wikipedia.org/wiki/Lux).

মতো কোনো আদর্শ পরিমাপের এককের সঙ্গে মেলে না। আলোক সেন্সরটি Wio Terminal-এর ভেতরে তৈরি করা এবং এর পেছনের স্বচ্ছ প্লাস্টিকের জানালা দিয়ে দেখা যায়।

![Wio Terminal-এর পেছনের আলোক সেন্সর](../../../../../translated_images/bn/wio-light-sensor.b1f529f3c95f5165.webp)

## আলোক সেন্সর প্রোগ্রাম করুন

এখন বিল্ট-ইন আলোক সেন্সর ব্যবহার করার জন্য ডিভাইসটিকে প্রোগ্রাম করা যাবে।

### কাজ

ডিভাইসটি প্রোগ্রাম করুন।

1. এই অ্যাসাইনমেন্টের আগের অংশে তৈরি করা nightlight প্রজেক্টটি VS Code-এ খুলুন

1. নিচের লাইনটি `setup` ফাংশনের শেষে যোগ করুন:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    এই লাইনটি সেন্সর হার্ডওয়্যারের সঙ্গে যোগাযোগের জন্য ব্যবহৃত পিনগুলো কনফিগার করে।

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. এর ভেতরের বিষয়বস্তু মুছে ফেলুন `loop` ফাংশনটি।

1. এখন খালি `loop` ফাংশনে নিচের কোডটি যোগ করুন।

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    এই কোডটি `WIO_LIGHT` পিন থেকে একটি অ্যানালগ মান পড়ে। এটি বোর্ডে থাকা আলোক সেন্সর থেকে ০–১,০২৩-এর মধ্যে একটি মান পড়ে। এরপর এই মানটি সিরিয়াল পোর্টে পাঠানো হয়, যাতে কোডটি চলার সময় Serial Monitor-এ এটি পড়তে পারেন। `Serial.print` লাইনের শেষে নতুন লাইন ছাড়াই লেখাটি লেখে, তাই প্রতিটি লাইন শুরু হবে `Light value:` এবং শেষে থাকবে আলোর প্রকৃত মান।

1. এক সেকেন্ডের একটি ছোট বিরতি যোগ করুন (১,০০০ms) এর শেষে `loop` কারণ আলোর মাত্রা ক্রমাগত পরীক্ষা করার প্রয়োজন নেই। বিরতি দিলে ডিভাইসের বিদ্যুৎ খরচ কমে।

    ```cpp
    delay(1000);
    ```

1. Wio Terminal-টি আবার আপনার কম্পিউটারে সংযুক্ত করুন এবং আগের মতো নতুন কোডটি আপলোড করুন।

1. Serial Monitor সংযুক্ত করুন। টার্মিনালে আলোর মান দেখা যাবে। Wio Terminal-এর পেছনের আলোক সেন্সরটি ঢেকে আবার উন্মুক্ত করুন, দেখবেন মানগুলো বদলে যাচ্ছে।

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> এই কোডটি পাওয়া যাবে [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) ফোল্ডারে।

😀 আপনার নাইটলাইট প্রোগ্রামে সেন্সর যোগ করা সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->