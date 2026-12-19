# একটি টাইমার সেট করুন - Wio Terminal

এই পাঠের এই অংশে, আপনি আপনার সার্ভারলেস কোডে কল করে কথার অর্থ বুঝবেন এবং ফলাফলের ভিত্তিতে আপনার Wio Terminal-এ একটি টাইমার সেট করবেন।

## একটি টাইমার সেট করুন

স্পিচ-টু-টেক্সট কল থেকে ফিরে আসা টেক্সটটি LUIS-এর মাধ্যমে প্রক্রিয়াকরণের জন্য আপনার সার্ভারলেস কোডে পাঠাতে হবে। এতে টাইমারের জন্য সেকেন্ডের সংখ্যা পাওয়া যাবে। এই সেকেন্ডের সংখ্যাটি টাইমার সেট করতে ব্যবহার করা যায়।

Arduino-তে মাইক্রোকন্ট্রোলারগুলোতে একাধিক থ্রেডের জন্য স্বাভাবিকভাবে সমর্থন নেই, তাই Python বা অন্যান্য উচ্চ-স্তরের ভাষায় কোড লেখার সময় যে ধরনের স্ট্যান্ডার্ড টাইমার ক্লাস দেখা যায়, তেমন কিছু নেই। এর বদলে, আপনি এমন টাইমার লাইব্রেরি ব্যবহার করতে পারেন, যেগুলো অতিবাহিত সময় পরিমাপ করে `loop` ফাংশনে এবং সময় শেষ হলে ফাংশন কল করে।

### কাজ - সার্ভারলেস ফাংশনে টেক্সট পাঠান

1. খুলুন `smart-timer` VS Code-এ প্রজেক্টটি, যদি ইতিমধ্যে খোলা না থাকে।

1. খুলুন `config.h` হেডার ফাইলটি এবং আপনার ফাংশন অ্যাপের URL যোগ করুন:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    প্রতিস্থাপন করুন `<URL>` আগের পাঠের শেষ ধাপে পাওয়া আপনার ফাংশন অ্যাপের URL দিয়ে। URL-টি আপনার স্থানীয় মেশিনের IP ঠিকানায় নির্দেশ করবে, যেখানে ফাংশন অ্যাপটি চলছে।

1. এতে একটি নতুন ফাইল তৈরি করুন `src` ফোল্ডারটির নাম দিন `language_understanding.h`. LUIS ব্যবহার করে শনাক্ত করা কথাকে সেকেন্ডে রূপান্তর করার জন্য এই ফাইলটি আপনার ফাংশন অ্যাপে পাঠানোর ক্লাস নির্ধারণে ব্যবহৃত হবে।

1. এই ফাইলের শুরুতে নিচের কোড যোগ করুন:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    এতে প্রয়োজনীয় কিছু হেডার ফাইল অন্তর্ভুক্ত করা হয়েছে।

1. নামের একটি ক্লাস নির্ধারণ করুন `LanguageUnderstanding`, এবং এই ক্লাসের একটি ইনস্ট্যান্স ঘোষণা করুন:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. আপনার ফাংশন অ্যাপে কল করতে, একটি WiFi ক্লায়েন্ট ঘোষণা করতে হবে। ক্লাসের `private` বিভাগে নিচের কোড যোগ করুন:

    ```cpp
    WiFiClient _client;
    ```

1. এর `public` বিভাগে, নামের একটি মেথড ঘোষণা করুন `GetTimerDuration` ফাংশন অ্যাপে কল করার জন্য:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. এর `GetTimerDuration` মেথডে, ফাংশন অ্যাপে পাঠানোর জন্য JSON তৈরি করতে নিচের কোড যোগ করুন:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    এই কোডটি `GetTimerDuration` মেথডে পাঠানো টেক্সটকে নিচের JSON-এ রূপান্তর করে:

    ```json
    {
        "text" : "<text>"
    }
    ```

    যেখানে `<text>` হলো ফাংশনে পাঠানো টেক্সট।

1. এর নিচে, ফাংশন অ্যাপে কল করার জন্য নিচের কোড যোগ করুন:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    এটি JSON বডি পাঠিয়ে ফাংশন অ্যাপে একটি POST অনুরোধ করে এবং প্রতিক্রিয়া কোড পায়।

1. এর নিচে নিচের কোড যোগ করুন:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    এই কোডটি প্রতিক্রিয়া কোড পরীক্ষা করে। যদি সেটি 200 হয় (সফলতা), তাহলে প্রতিক্রিয়া বডি থেকে সময়ের জন্য সেকেন্ডের সংখ্যা নেওয়া হয়। অন্যথায়, সিরিয়াল মনিটরে একটি ত্রুটি পাঠানো হয় এবং সেকেন্ডের সংখ্যা 0 সেট করা হয়।

1. HTTP সংযোগ বন্ধ করতে এবং সেকেন্ডের সংখ্যা ফেরত দিতে এই মেথডের শেষে নিচের কোড যোগ করুন:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. এর `main.cpp` ফাইলে, এই নতুন হেডারটি অন্তর্ভুক্ত করুন:

    ```cpp
    #include "speech_to_text.h"
    ```

1. এর শেষে `processAudio` ফাংশনে, কল করুন `GetTimerDuration` টাইমারের সময়কাল পেতে মেথডটি:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    এটি কল থেকে পাওয়া টেক্সটকে `SpeechToText` ক্লাসের মাধ্যমে টাইমারের জন্য সেকেন্ডের সংখ্যায় রূপান্তর করে।

### কাজ - একটি টাইমার সেট করুন

সেকেন্ডের সংখ্যাটি একটি টাইমার সেট করতে ব্যবহার করা যায়।

1. নিচের লাইব্রেরি ডিপেন্ডেন্সিটি যোগ করুন `platformio.ini` টাইমার সেট করার জন্য একটি লাইব্রেরি যোগ করতে ফাইলটিতে:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. এই লাইব্রেরির জন্য একটি include নির্দেশনা যোগ করুন `main.cpp` ফাইলটিতে:

    ```cpp
    #include <arduino-timer.h>
    ```

1. এর ওপরে `processAudio` ফাংশনে, নিচের কোড যোগ করুন:

    ```cpp
    auto timer = timer_create_default();
    ```

    এই কোডটি নামের একটি টাইমার ঘোষণা করে `timer`.

1. এর নিচে, নিচের কোড যোগ করুন:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    এই `say` ফাংশনটি পরে টেক্সটকে কথায় রূপান্তর করবে, তবে আপাতত এটি পাঠানো টেক্সটটি শুধু সিরিয়াল মনিটরে লিখবে।

1. এর নিচে `say` ফাংশনে, নিচের কোড যোগ করুন:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    এটি একটি কলব্যাক ফাংশন, যা টাইমারের সময় শেষ হলে কল করা হবে। টাইমারের সময় শেষ হলে কী বলা হবে, সেই বার্তাটি এতে পাঠানো হয়। টাইমার বারবার চলতে পারে, এবং এই কলব্যাকের রিটার্ন মান দিয়ে তা নিয়ন্ত্রণ করা যায়—এটি ফেরত দেয় `false`, যাতে টাইমারকে জানানো যায় যে এটি আর চালানো হবে না।

1. এর শেষে নিচের কোড যোগ করুন `processAudio` ফাংশনটি:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    এই কোডটি মোট সেকেন্ডের সংখ্যা পরীক্ষা করে। সেটি 0 হলে, ফাংশন কল থেকে ফিরে আসে, ফলে কোনো টাইমার সেট হয় না। এরপর এটি মোট সেকেন্ডের সংখ্যাকে মিনিট ও সেকেন্ডে রূপান্তর করে।

1. এই কোডের নিচে, টাইমার শুরু হলে বলার জন্য একটি বার্তা তৈরি করতে নিচের কোড যোগ করুন:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. এর নিচে, টাইমারের সময় শেষ হলে বলার জন্য অনুরূপ কোড যোগ করে একটি বার্তা তৈরি করুন:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. এরপর, টাইমার শুরু হওয়ার বার্তাটি বলুন:

    ```cpp
    say(begin_message);
    ```

1. এই ফাংশনের শেষে, টাইমারটি চালু করুন:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    এটি টাইমার চালু করে। টাইমারটি মিলিসেকেন্ডে সেট করা হয়, তাই মিলিসেকেন্ডে রূপান্তর করতে মোট সেকেন্ডের সংখ্যাকে ১,০০০ দিয়ে গুণ করা হয়। `timerExpired` ফাংশনটিকে কলব্যাক হিসেবে পাঠানো হয়, এবং `end_message` কলব্যাকে পাঠানোর আর্গুমেন্ট হিসেবে পাঠানো হয়। এই কলব্যাকটি শুধু `void *` টি আর্গুমেন্ট নেয়, তাই স্ট্রিংটি উপযুক্তভাবে রূপান্তরিত হয়।

1. সবশেষে, টাইমারকে *টিক করতে হবে*, এবং এটি করা হয় `loop` ফাংশনে। এর শেষে নিচের কোড যোগ করুন `loop` ফাংশনটি:

    ```cpp
    timer.tick();
    ```

1. এই কোডটি বিল্ড করে আপনার Wio Terminal-এ আপলোড করুন এবং সিরিয়াল মনিটরের মাধ্যমে পরীক্ষা করুন। সিরিয়াল মনিটরে `Ready` দেখা গেলে, C বোতামটি চাপুন (বাম পাশের বোতামটি, যা পাওয়ার সুইচের সবচেয়ে কাছে)এবং কথা বলুন। ৪ সেকেন্ডের অডিও ধারণ করে টেক্সটে রূপান্তর করা হবে, তারপর আপনার ফাংশন অ্যাপে পাঠানো হবে এবং একটি টাইমার সেট হবে। আপনার ফাংশন অ্যাপটি স্থানীয়ভাবে চলছে কি না, নিশ্চিত করুন।

    টাইমার কখন শুরু হবে এবং কখন শেষ হবে, তা আপনি দেখতে পাবেন।

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 এই কোডটি এখানে পাবেন [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) ফোল্ডারে।

😀 আপনার টাইমার প্রোগ্রাম সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->