# আপনার IoT ডিভাইস থেকে অবজেক্ট ডিটেক্টর ব্যবহার করুন — ভার্চুয়াল IoT হার্ডওয়্যার এবং Raspberry Pi

আপনার অবজেক্ট ডিটেক্টর প্রকাশিত হয়ে গেলে, এটি আপনার IoT ডিভাইস থেকে ব্যবহার করা যাবে।

## ইমেজ ক্লাসিফায়ার প্রকল্পটি কপি করুন

আপনার স্টক ডিটেক্টরের বেশিরভাগ অংশই আগের পাঠে তৈরি করা ইমেজ ক্লাসিফায়ারের মতো।

### কাজ — ইমেজ ক্লাসিফায়ার প্রকল্পটি কপি করুন

1. একটি ফোল্ডার তৈরি করুন `stock-counter` আপনি ভার্চুয়াল IoT ডিভাইস ব্যবহার করলে আপনার কম্পিউটারে, অথবা Raspberry Pi-তে। ভার্চুয়াল IoT ডিভাইস ব্যবহার করলে ভার্চুয়াল এনভায়রনমেন্ট সেট আপ করতে ভুলবেন না।

1. ক্যামেরার হার্ডওয়্যার সেট আপ করুন।

    * আপনি Raspberry Pi ব্যবহার করলে PiCamera লাগাতে হবে। ক্যামেরাটি একটি নির্দিষ্ট অবস্থানে স্থির করে রাখাও কাজে লাগতে পারে; যেমন, কেবলটি কোনো বাক্স বা ক্যানের ওপর দিয়ে ঝুলিয়ে রাখা, অথবা দ্বিমুখী টেপ দিয়ে ক্যামেরাটি বাক্সের সঙ্গে আটকে রাখা।
    * আপনি ভার্চুয়াল IoT ডিভাইস ব্যবহার করলে CounterFit এবং CounterFit PyCamera shim ইনস্টল করতে হবে। স্থির ছবি ব্যবহার করতে চাইলে এমন কিছু ছবি সংগ্রহ করুন, যেগুলো আপনার অবজেক্ট ডিটেক্টর আগে দেখেনি। ওয়েবক্যাম ব্যবহার করতে চাইলে সেটি এমনভাবে স্থাপন করুন, যাতে শনাক্ত করতে চাওয়া স্টক দেখা যায়।

1. ধাপগুলো অনুসরণ করুন [ম্যানুফ্যাকচারিং প্রকল্পের পাঠ ২](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) ক্যামেরা থেকে ছবি ধারণ করতে।

1. ধাপগুলো অনুসরণ করুন [ম্যানুফ্যাকচারিং প্রকল্পের পাঠ ২](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) ইমেজ ক্লাসিফায়ার ব্যবহার করতে। এই কোডের বেশিরভাগই অবজেক্ট শনাক্ত করার কাজে আবার ব্যবহার করা হবে।

## ক্লাসিফায়ারের কোড পরিবর্তন করে ইমেজ ডিটেক্টর তৈরি করুন

ছবি শ্রেণিবদ্ধ করতে ব্যবহৃত কোডটি অবজেক্ট শনাক্ত করার কোডের সঙ্গে অনেকটাই মিলে যায়। মূল পার্থক্য হলো Custom Vision SDK-তে ব্যবহৃত মেথড এবং কলটির ফলাফল।

### কাজ — ক্লাসিফায়ারের কোড পরিবর্তন করে ইমেজ ডিটেক্টর তৈরি করুন

1. ছবিটি শ্রেণিবদ্ধ করে পূর্বাভাসগুলো প্রক্রিয়া করে—এমন তিনটি কোডের লাইন মুছে ফেলুন:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    এই তিনটি লাইন সরান।

1. ছবিতে অবজেক্ট শনাক্ত করতে নিচের কোডটি যোগ করুন:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    এই কোডটি কল করে `detect_image` প্রেডিক্টরে থাকা মেথডটি ব্যবহার করে অবজেক্ট ডিটেক্টর চালায়। এরপর এটি নির্দিষ্ট সীমার চেয়ে বেশি সম্ভাব্যতার সব পূর্বাভাস সংগ্রহ করে এবং কনসোলে সেগুলো দেখায়।

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. এই কোডটি চালালে একটি ছবি ধারণ করে অবজেক্ট ডিটেক্টরে পাঠানো হবে এবং শনাক্ত হওয়া অবজেক্টগুলো দেখানো হবে। ভার্চুয়াল IoT ডিভাইস ব্যবহার করলে CounterFit-এ উপযুক্ত ছবি সেট করা আছে, অথবা আপনার ওয়েবক্যাম নির্বাচন করা হয়েছে, তা নিশ্চিত করুন। Raspberry Pi ব্যবহার করলে ক্যামেরাটি তাকের ওপর থাকা অবজেক্টগুলোর দিকে তাক করা আছে, তা নিশ্চিত করুন।

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 আপনাকে মানটি সমন্বয় করতে হতে পারে `threshold` আপনার ছবিগুলোর জন্য উপযুক্ত একটি মানে।

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/bn/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 এই কোডটি আপনি এখানে পাবেন [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) অথবা [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) ফোল্ডারে।

😀 আপনার স্টক গণনার প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->