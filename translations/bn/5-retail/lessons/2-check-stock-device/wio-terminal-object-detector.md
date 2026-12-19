# আপনার IoT ডিভাইস থেকে অবজেক্ট ডিটেক্টর চালান — Wio Terminal

আপনার অবজেক্ট ডিটেক্টর প্রকাশ করার পর, এটি আপনার IoT ডিভাইস থেকে ব্যবহার করা যাবে।

## ইমেজ ক্লাসিফায়ার প্রকল্পটি কপি করুন

আপনার স্টক ডিটেক্টরের বেশিরভাগ অংশই আগের একটি পাঠে তৈরি করা ইমেজ ক্লাসিফায়ারের মতো।

### কাজ — ইমেজ ক্লাসিফায়ার প্রকল্পটি কপি করুন

1. এর ধাপগুলো অনুসরণ করে আপনার ArduCam-কে Wio Terminal-এর সঙ্গে সংযুক্ত করুন [ম্যানুফ্যাকচারিং প্রকল্পের পাঠ ২](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    আপনি ক্যামেরাটি একটি নির্দিষ্ট অবস্থানে স্থির করেও রাখতে পারেন; উদাহরণস্বরূপ, তারটি কোনো বাক্স বা ক্যানের ওপর ঝুলিয়ে দিয়ে, অথবা দ্বিমুখী টেপ দিয়ে ক্যামেরাটি কোনো বাক্সে আটকে দিয়ে।

1. PlatformIO ব্যবহার করে একেবারে নতুন একটি Wio Terminal প্রকল্প তৈরি করুন। প্রকল্পটির নাম দিন `stock-counter`.

1. ধাপগুলো অনুসরণ করুন [ম্যানুফ্যাকচারিং প্রকল্পের পাঠ ২](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) ক্যামেরা থেকে ছবি ধারণ করতে।

1. ধাপগুলো অনুসরণ করুন [ম্যানুফ্যাকচারিং প্রকল্পের পাঠ ২](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) ইমেজ ক্লাসিফায়ার চালাতে। এই কোডের বেশিরভাগ অংশ অবজেক্ট শনাক্ত করার জন্য পুনরায় ব্যবহার করা হবে।

## ক্লাসিফায়ার থেকে ইমেজ ডিটেক্টরে কোড পরিবর্তন করুন

ছবি শ্রেণিবদ্ধ করতে আপনি যে কোড ব্যবহার করেছেন, তা অবজেক্ট শনাক্ত করার কোডের সঙ্গে খুবই মিল। প্রধান পার্থক্য হলো Custom Vision থেকে পাওয়া কল করার URL এবং কলটির ফলাফল।

### কাজ — ক্লাসিফায়ার থেকে ইমেজ ডিটেক্টরে কোড পরিবর্তন করুন

1. নিচের include directive-টি ফাইলের শুরুতে যোগ করুন `main.cpp` ফাইলটিতে:

    ```cpp
    #include <vector>
    ```

1. এর নাম পরিবর্তন করুন `classifyImage` ফাংশনটির নাম দিন `detectStock`—ফাংশনের নাম এবং `buttonPressed` ফাংশনের ভেতরের কল, দুটিই।

1. এর উপরে `detectStock` ফাংশনটিতে, কম সম্ভাবনাযুক্ত শনাক্তকরণগুলো বাদ দেওয়ার জন্য একটি threshold ঘোষণা করুন:

    ```cpp
    const float threshold = 0.3f;
    ```

    শুধু একটি ট্যাগের জন্য একটি ফলাফল ফেরত দেয় এমন ইমেজ ক্লাসিফায়ারের বিপরীতে, অবজেক্ট ডিটেক্টর একাধিক ফলাফল ফেরত দেয়। তাই কম সম্ভাবনাযুক্ত ফলাফলগুলো বাদ দিতে হবে।

1. এর উপরে `detectStock` ফাংশনটিতে, পূর্বাভাসগুলো প্রক্রিয়া করার জন্য একটি ফাংশন ঘোষণা করুন:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    এটি পূর্বাভাসের একটি তালিকা নেয় এবং সেগুলো সিরিয়াল মনিটরে প্রিন্ট করে।

1. ফাংশনে, `detectStock` পূর্বাভাসগুলোর মধ্য দিয়ে ঘোরা `for` লুপটির বিষয়বস্তু নিচের কোড দিয়ে প্রতিস্থাপন করুন:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    এটি পূর্বাভাসগুলোর মধ্য দিয়ে যায় এবং সম্ভাবনাকে threshold-এর সঙ্গে তুলনা করে। যেসব পূর্বাভাসের সম্ভাবনা threshold-এর চেয়ে বেশি, সেগুলো একটি `list` -এ যোগ করা হয় এবং `processPredictions` ফাংশনে পাঠানো হয়।

1. আপনার কোড আপলোড করে চালান। ক্যামেরাটি তাকের জিনিসগুলোর দিকে ধরুন এবং C বোতাম চাপুন। সিরিয়াল মনিটরে আউটপুট দেখতে পাবেন:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 আপনাকে `threshold` আপনার ছবিগুলোর জন্য উপযুক্ত মানে সামঞ্জস্য করতে হতে পারে।

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/bn/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 এই কোডটি খুঁজে পাবেন [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) ফোল্ডারে।

😀 আপনার স্টক গণনার প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->