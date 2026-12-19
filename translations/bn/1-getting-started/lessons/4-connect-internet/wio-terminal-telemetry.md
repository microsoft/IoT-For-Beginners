# ইন্টারনেটে আপনার নাইটলাইট নিয়ন্ত্রণ করুন - Wio Terminal

এই পাঠের এই অংশে, আপনি Wio Terminal থেকে আলোর মাত্রাসহ টেলিমেট্রি MQTT ব্রোকারে পাঠাবেন।

## JSON Arduino লাইব্রেরিগুলো ইনস্টল করুন

MQTT-এর মাধ্যমে বার্তা পাঠানোর একটি জনপ্রিয় উপায় হলো JSON ব্যবহার করা। JSON ডকুমেন্ট পড়া ও লেখা সহজ করার জন্য একটি Arduino লাইব্রেরি রয়েছে।

### কাজ

Arduino JSON লাইব্রেরিটি ইনস্টল করুন।

1. VS Code-এ নাইটলাইট প্রজেক্টটি খুলুন।

1. নিচেরটি একটি অতিরিক্ত লাইন হিসেবে যোগ করুন `lib_deps` তালিকায় `platformio.ini` ফাইলে:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    এটি ইমপোর্ট করে [ArduinoJson](https://arduinojson.org)—একটি Arduino JSON লাইব্রেরি।

## টেলিমেট্রি প্রকাশ করুন

পরবর্তী ধাপে টেলিমেট্রিসহ একটি JSON ডকুমেন্ট তৈরি করে MQTT ব্রোকারে পাঠাতে হবে।

### কাজ - টেলিমেট্রি প্রকাশ করুন

MQTT ব্রোকারে টেলিমেট্রি প্রকাশ করুন।

1. নিচের কোডটি ফাইলের শেষে যোগ করুন `config.h` ফাইলে MQTT ব্রোকারের জন্য টেলিমেট্রি টপিকের নাম নির্ধারণ করতে:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    এটি `CLIENT_TELEMETRY_TOPIC` হলো সেই টপিক, যেখানে ডিভাইসটি আলোর মাত্রা প্রকাশ করবে।

1. এবার খুলুন `main.cpp` ফাইলটি

1. নিচের `#include` নির্দেশনাটি ফাইলের শুরুতে যোগ করুন:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. নিচের কোডটি `loop` ফাংশনের ভেতরে যোগ করুন, ঠিক এর আগে `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    এই কোডটি আলোর মাত্রা পড়ে এবং ArduinoJson ব্যবহার করে এই মাত্রাসহ একটি JSON ডকুমেন্ট তৈরি করে। এরপর এটিকে একটি স্ট্রিংয়ে রূপান্তর করা হয় এবং MQTT ক্লায়েন্টের মাধ্যমে টেলিমেট্রি MQTT টপিকে প্রকাশ করা হয়।

1. কোডটি আপনার Wio Terminal-এ আপলোড করুন এবং MQTT ব্রোকারে পাঠানো আলোর মাত্রাগুলো দেখতে Serial Monitor ব্যবহার করুন।

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 এই কোডটি আপনি খুঁজে পাবেন [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) ফোল্ডারে।

😀 আপনি সফলভাবে আপনার ডিভাইস থেকে টেলিমেট্রি পাঠিয়েছেন।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->