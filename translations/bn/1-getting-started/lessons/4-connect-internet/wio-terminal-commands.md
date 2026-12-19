# ইন্টারনেটের মাধ্যমে আপনার নাইটলাইট নিয়ন্ত্রণ করুন - Wio Terminal

এই পাঠের এই অংশে, আপনি MQTT ব্রোকার থেকে আপনার Wio Terminal-এ পাঠানো কমান্ডগুলিতে সাবস্ক্রাইব করবেন।

## কমান্ডে সাবস্ক্রাইব করুন

পরবর্তী ধাপ হলো MQTT ব্রোকার থেকে পাঠানো কমান্ডগুলিতে সাবস্ক্রাইব করা এবং সেগুলোর প্রতিক্রিয়া জানানো।

### কাজ

কমান্ডে সাবস্ক্রাইব করুন।

1. VS Code-এ নাইটলাইট প্রকল্পটি খুলুন।

1. নিচের কোডটি `config.h` ফাইলের শেষে যোগ করুন, কমান্ডগুলোর টপিকের নাম নির্ধারণ করতে:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    এই `SERVER_COMMAND_TOPIC` টপিকটি হলো সেই টপিক, যেটিতে LED কমান্ড গ্রহণের জন্য ডিভাইসটি সাবস্ক্রাইব করবে।

1. নিম্নলিখিত লাইনটি `reconnectMQTTClient` ফাংশনের শেষে যোগ করুন, MQTT ক্লায়েন্ট পুনরায় সংযুক্ত হলে কমান্ড টপিকে সাবস্ক্রাইব করার জন্য:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. নিচের কোডটি `reconnectMQTTClient` ফাংশনের নিচে যোগ করুন।

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    এই ফাংশনটি হবে কলব্যাক, যা সার্ভার থেকে বার্তা পাওয়ার সময় MQTT ক্লায়েন্ট কল করবে।

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. নিম্নলিখিত কোডটি `createMQTTClient` ফাংশনে যোগ করুন:

    ```cpp
    client.setCallback(clientCallback);
    ```

    এই কোডটি `clientCallback` কে MQTT ব্রোকার থেকে বার্তা পাওয়া গেলে কল করার জন্য কলব্যাক হিসেবে সেট করে।

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. কোডটি Wio Terminal-এ আপলোড করুন এবং MQTT ব্রোকারে পাঠানো আলোর মাত্রাগুলো দেখতে Serial Monitor ব্যবহার করুন।

1. আপনার বাস্তব বা ভার্চুয়াল ডিভাইস দ্বারা শনাক্ত আলোর মাত্রা পরিবর্তন করুন। টার্মিনালে বার্তা গ্রহণ এবং কমান্ড পাঠানো হচ্ছে দেখতে পাবেন। আলোর মাত্রার ওপর নির্ভর করে LED জ্বলা ও নেভাও দেখতে পাবেন।

> 💁 এই কোডটি আপনি [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) ফোল্ডারে খুঁজে পাবেন।

😀 MQTT ব্রোকারের কমান্ডে সাড়া দেওয়ার জন্য আপনার ডিভাইসের কোড সফলভাবে লিখেছেন।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->