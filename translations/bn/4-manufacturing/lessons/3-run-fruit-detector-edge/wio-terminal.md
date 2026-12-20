# IoT Edge-ভিত্তিক ইমেজ ক্লাসিফায়ার ব্যবহার করে একটি ছবি শ্রেণিবদ্ধ করুন - Wio Terminal

এই পাঠের এই অংশে, আপনি IoT Edge ডিভাইসে চলমান ইমেজ ক্লাসিফায়ার ব্যবহার করবেন।

## IoT Edge ক্লাসিফায়ার ব্যবহার করুন

IoT ডিভাইসটিকে IoT Edge ইমেজ ক্লাসিফায়ার ব্যবহার করার জন্য পুনর্নির্দেশ করা যায়। ইমেজ ক্লাসিফায়ারের URL হলো `http://<IP address or name>/image`, এর পরিবর্তে ব্যবহার করুন `<IP address or name>` IoT Edge চালানো কম্পিউটারের IP ঠিকানা বা হোস্টনাম।

### কাজ - IoT Edge ক্লাসিফায়ার ব্যবহার করুন

1. খুলুন `fruit-quality-detector` অ্যাপ প্রকল্পটি, যদি এটি ইতিমধ্যে খোলা না থাকে।

1. ইমেজ ক্লাসিফায়ারটি HTTPS নয়, HTTP ব্যবহার করে REST API হিসেবে চলছে, তাই কল করার জন্য এমন একটি WiFi ক্লায়েন্ট ব্যবহার করতে হবে যা শুধু HTTP কল সমর্থন করে। অর্থাৎ সার্টিফিকেটটির প্রয়োজন নেই। মুছে ফেলুন `CERTIFICATE` থেকে `config.h` ফাইলটি।

1. এর পূর্বাভাস URL `config.h` ফাইলে নতুন URL-এ পরিবর্তন করতে হবে। আপনি এটিও মুছে ফেলতে পারেন `PREDICTION_KEY` কারণ এটির প্রয়োজন নেই।

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    প্রতিস্থাপন করুন `<URL>` আপনার ক্লাসিফায়ারের URL দিয়ে।

1. এ `main.cpp`, WiFi Client Secure-এর include নির্দেশনাটি বদলে স্ট্যান্ডার্ড HTTP সংস্করণটি ইমপোর্ট করুন:

    ```cpp
    #include <WiFiClient.h>
    ```

1. এর ঘোষণাটি পরিবর্তন করে `WiFiClient` HTTP সংস্করণে নিন:

    ```cpp
    WiFiClient client;
    ```

1. WiFi ক্লায়েন্টে সার্টিফিকেট সেট করা লাইনটি নির্বাচন করুন। লাইনটি সরিয়ে দিন `client.setCACert(CERTIFICATE);` থেকে `connectWiFi` ফাংশনটি।

1. ফাংশনে `classifyImage` , মুছে ফেলুন `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` হেডারে পূর্বাভাস কী সেট করা লাইনটি।

1. আপনার কোড আপলোড করে চালান। ক্যামেরাটি কিছু ফলের দিকে তাক করুন এবং C বোতাম চাপুন। সিরিয়াল মনিটরে আউটপুট দেখতে পাবেন:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 এই কোডটি আপনি খুঁজে পাবেন [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) ফোল্ডারে।

😀 আপনার ফলের গুণমান শ্রেণিবিন্যাসকারী প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->