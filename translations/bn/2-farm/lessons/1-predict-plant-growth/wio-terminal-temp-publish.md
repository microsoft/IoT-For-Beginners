# তাপমাত্রা প্রকাশ করুন - Wio Terminal

এই পাঠের এই অংশে, Wio Terminal দ্বারা শনাক্ত করা তাপমাত্রার মানগুলো MQTT-এর মাধ্যমে প্রকাশ করবেন, যাতে পরে সেগুলো ব্যবহার করে GDD গণনা করা যায়।

## তাপমাত্রা প্রকাশ করুন

তাপমাত্রা পড়ার পর, MQTT-এর মাধ্যমে কিছু 'সার্ভার' কোডে তা প্রকাশ করা যায়। কোডটি মানগুলো পড়বে এবং GDD গণনার জন্য ব্যবহারের উপযোগী করে সংরক্ষণ করবে। মাইক্রোকন্ট্রোলারগুলো ডিফল্টভাবে ইন্টারনেট থেকে সময় পড়ে না বা রিয়েল-টাইম ক্লক দিয়ে সময়ের হিসাব রাখে না। প্রয়োজনীয় হার্ডওয়্যার থাকলেও, এটি করার জন্য ডিভাইসটিকে প্রোগ্রাম করতে হবে।

এই পাঠে বিষয়টি সহজ রাখার জন্য, সেন্সরের ডেটার সঙ্গে সময় পাঠানো হবে না। পরিবর্তে, বার্তাগুলো পাওয়ার পর সার্ভার কোডে সময় যোগ করা যাবে।

### কাজ

তাপমাত্রার ডেটা প্রকাশ করার জন্য ডিভাইসটি প্রোগ্রাম করুন।

1. খুলুন `temperature-sensor` Wio Terminal প্রকল্পটি

1. MQTT-তে সংযোগ করা এবং টেলিমেট্রি পাঠানোর জন্য পাঠ ৪-এ যে ধাপগুলো অনুসরণ করেছিলেন, সেগুলো আবার অনুসরণ করুন। আপনি একই সর্বজনীন Mosquitto ব্রোকার ব্যবহার করবেন।

    এ জন্য ধাপগুলো হলো:

    - Seeed WiFi ও MQTT লাইব্রেরিগুলো `.ini` ফাইলে যোগ করুন
    - WiFi-তে সংযোগ করার জন্য কনফিগারেশন ফাইল ও কোড যোগ করুন
    - MQTT ব্রোকারে সংযোগ করার কোড যোগ করুন
    - টেলিমেট্রি প্রকাশ করার কোড যোগ করুন

    > ⚠️ প্রয়োজন হলে পাঠ ৪-এর [MQTT-তে সংযোগ করার নির্দেশনা](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) এবং [টেলিমেট্রি পাঠানোর নির্দেশনা](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) দেখুন।

1. নিশ্চিত করুন যে `CLIENT_NAME` এর `config.h` হেডার ফাইলটি এই প্রকল্পের সঙ্গে সামঞ্জস্যপূর্ণ:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. টেলিমেট্রির জন্য, আলোর মান পাঠানোর পরিবর্তে, DHT সেন্সর থেকে পড়া তাপমাত্রার মানটি JSON ডকুমেন্টের একটি প্রপার্টিতে পাঠান, যার নাম `temperature` ফাংশনটি পরিবর্তন করে `loop` ফাইলে `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. তাপমাত্রার মান খুব ঘন ঘন পড়ার দরকার নেই—অল্প সময়ে এটি খুব একটা বদলাবে না, তাই `delay` এর `loop` ফাংশনে ১০ মিনিট নির্ধারণ করুন:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` ফাংশনটি সময়কে মিলিসেকেন্ডে গ্রহণ করে, তাই মানটি পড়া সহজ করতে একটি হিসাবের ফল হিসেবে পাঠানো হয়েছে। এক সেকেন্ডে 1,000ms, এক মিনিটে 60s, তাই 10 × (এক মিনিটে 60s) × (এক সেকেন্ডে 1000ms) হলে ১০ মিনিটের বিরতি হয়।

1. এটি আপনার Wio Terminal-এ আপলোড করুন এবং MQTT ব্রোকারে পাঠানো তাপমাত্রা দেখতে সিরিয়াল মনিটর ব্যবহার করুন।

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 আপনি এই কোডটি [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) ফোল্ডারে খুঁজে পাবেন।

😀 আপনি সফলভাবে আপনার ডিভাইস থেকে টেলিমেট্রি হিসেবে তাপমাত্রা প্রকাশ করেছেন।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->