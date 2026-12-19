# আপনার IoT ডিভাইস থেকে স্টকের হিসাব রাখুন - Wio Terminal

প্রেডিকশন ও সেগুলোর বাউন্ডিং বক্স একসঙ্গে ব্যবহার করে একটি ছবিতে স্টকের হিসাব রাখা যায়।

## স্টকের হিসাব রাখুন

![প্রতিটি ক্যানের চারপাশে বাউন্ডিং বক্সসহ টমেটো পেস্টের ৪টি ক্যান](../../../../../translated_images/bn/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

উপরের ছবিতে বাউন্ডিং বক্সগুলো সামান্য একটির ওপর আরেকটি পড়েছে। এই ওভারল্যাপ আরও অনেক বেশি হলে, বাউন্ডিং বক্সগুলো একই অবজেক্ট নির্দেশ করতে পারে। অবজেক্টগুলোর সঠিক হিসাব রাখতে, উল্লেখযোগ্য ওভারল্যাপ থাকা বক্সগুলো উপেক্ষা করতে হবে।

### কাজ - ওভারল্যাপ উপেক্ষা করে স্টকের হিসাব রাখুন

1. আপনার `stock-counter` প্রজেক্টটি খুলুন, যদি এটি ইতিমধ্যে খোলা না থাকে।

1. এর ওপরে `processPredictions` ফাংশনটি, নিচের কোড যোগ করুন:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    এটি বাউন্ডিং বক্সগুলোকে একই অবজেক্ট হিসেবে গণ্য করার আগে অনুমোদিত ওভারল্যাপের শতাংশ নির্ধারণ করে। 0.20 দ্বারা 20% ওভারল্যাপ বোঝায়।

1. এর নিচে এবং `processPredictions` ফাংশনের ওপরে, দুটি আয়তক্ষেত্রের মধ্যে ওভারল্যাপ গণনা করতে নিচের কোড যোগ করুন:

    ```cpp
    struct Point {
        float x, y;
    };

    struct Rect {
        Point topLeft, bottomRight;
    };

    float area(Rect rect)
    {
        return abs(rect.bottomRight.x - rect.topLeft.x) * abs(rect.bottomRight.y - rect.topLeft.y);
    }
     
    float overlappingArea(Rect rect1, Rect rect2)
    {
        float left = max(rect1.topLeft.x, rect2.topLeft.x);
        float right = min(rect1.bottomRight.x, rect2.bottomRight.x);
        float top = max(rect1.topLeft.y, rect2.topLeft.y);
        float bottom = min(rect1.bottomRight.y, rect2.bottomRight.y);
    
    
        if ( right > left && bottom > top )
        {
            return (right-left)*(bottom-top);
        }
        
        return 0.0f;
    }
    ```

    এই কোডে একটি `Point` ইমেজের বিন্দু সংরক্ষণের জন্য struct এবং `Rect` উপরের-বাঁ ও নিচের-ডান স্থানাঙ্ক ব্যবহার করে একটি আয়তক্ষেত্র নির্ধারণের জন্য struct সংজ্ঞায়িত করা হয়েছে। এরপর একটি `area` ফাংশন সংজ্ঞায়িত করা হয়েছে, যা উপরের-বাঁ ও নিচের-ডান স্থানাঙ্ক থেকে একটি আয়তক্ষেত্রের ক্ষেত্রফল গণনা করে।

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. এর নিচে `overlappingArea` ফাংশনটি, একটি বাউন্ডিং বক্সকে `Rect`:

    ```cpp
    Rect rectFromBoundingBox(JsonVariant prediction)
    {
        JsonObject bounding_box = prediction["boundingBox"].as<JsonObject>();
    
        float left = bounding_box["left"].as<float>();
        float top = bounding_box["top"].as<float>();
        float width = bounding_box["width"].as<float>();
        float height = bounding_box["height"].as<float>();
    
        Point topLeft = {left, top};
        Point bottomRight = {left + width, top + height};
    
        return {topLeft, bottomRight};
    }
    ```

    এ রূপান্তর করার ফাংশন ঘোষণা করুন: এটি অবজেক্ট ডিটেক্টর থেকে একটি প্রেডিকশন নেয়, বাউন্ডিং বক্সটি বের করে এবং বাউন্ডিং বক্সের মান ব্যবহার করে একটি আয়তক্ষেত্র নির্ধারণ করে। ডান পাশের স্থানাঙ্ক বাম পাশের স্থানাঙ্কের সঙ্গে প্রস্থ যোগ করে গণনা করা হয়। নিচের স্থানাঙ্ক ওপরের স্থানাঙ্কের সঙ্গে উচ্চতা যোগ করে গণনা করা হয়।

1. প্রেডিকশনগুলোকে পরস্পরের সঙ্গে তুলনা করতে হবে। যদি ২টি প্রেডিকশনের ওভারল্যাপ থ্রেশহোল্ডের চেয়ে বেশি হয়, তাহলে একটিকে মুছে ফেলতে হবে। ওভারল্যাপ থ্রেশহোল্ড একটি শতাংশ, তাই ওভারল্যাপটি পুরো ছবির নির্দিষ্ট শতাংশের চেয়ে নয়, বরং সবচেয়ে ছোট বাউন্ডিং বক্সের নির্দিষ্ট শতাংশের চেয়ে বেশি কি না তা যাচাই করতে এটিকে সবচেয়ে ছোট বাউন্ডিং বক্সের আকার দিয়ে গুণ করতে হবে। শুরুতে `processPredictions` ফাংশনের ভেতরের বিষয়বস্তু মুছে ফেলুন।

1. খালি `processPredictions` ফাংশনে নিচের কোড যোগ করুন:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for (int i = 0; i < predictions.size(); ++i)
    {
        Rect prediction_1_rect = rectFromBoundingBox(predictions[i]);
        float prediction_1_area = area(prediction_1_rect);
        bool passed = true;

        for (int j = i + 1; j < predictions.size(); ++j)
        {
            Rect prediction_2_rect = rectFromBoundingBox(predictions[j]);
            float prediction_2_area = area(prediction_2_rect);

            float overlap = overlappingArea(prediction_1_rect, prediction_2_rect);
            float smallest_area = min(prediction_1_area, prediction_2_area);

            if (overlap > (overlap_threshold * smallest_area))
            {
                passed = false;
                break;
            }
        }

        if (passed)
        {
            passed_predictions.push_back(predictions[i]);
        }
    }
    ```

    এই কোডে ওভারল্যাপ নেই এমন প্রেডিকশনগুলো সংরক্ষণের জন্য একটি ভেক্টর ঘোষণা করা হয়েছে। এরপর এটি সব প্রেডিকশনের মধ্য দিয়ে লুপ চালায় এবং বাউন্ডিং বক্স থেকে একটি `Rect` তৈরি করে।

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. এরপর, পাস করা প্রেডিকশনগুলোর বিবরণ সিরিয়াল মনিটরে পাঠাতে নিচের কোড যোগ করুন:

    ```cpp
    for(JsonVariant prediction : passed_predictions)
    {
        String boundingBox = prediction["boundingBox"].as<String>();
        String tag = prediction["tagName"].as<String>();
        float probability = prediction["probability"].as<float>();

        char buff[32];
        sprintf(buff, "%s:\t%.2f%%\t%s", tag.c_str(), probability * 100.0, boundingBox.c_str());
        Serial.println(buff);
    }
    ```

    এই কোডটি পাস করা প্রেডিকশনগুলোর মধ্য দিয়ে লুপ চালায় এবং সেগুলোর বিবরণ সিরিয়াল মনিটরে প্রিন্ট করে।

1. এর নিচে, গণনা করা আইটেমের সংখ্যা সিরিয়াল মনিটরে প্রিন্ট করার জন্য কোড যোগ করুন:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    স্টকের পরিমাণ কম থাকলে সতর্ক করার জন্য এটি পরে কোনো IoT পরিষেবায় পাঠানো যেতে পারে।

1. আপনার কোড আপলোড করে চালান। ক্যামেরাটি কোনো তাকের ওপর থাকা বস্তুর দিকে তাক করুন এবং C বোতাম চাপুন। `overlap_threshold` মানটি বদলে দেখুন কোন প্রেডিকশনগুলো উপেক্ষা করা হয়।

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%  {"left":0.395631,"top":0.215897,"width":0.180768,"height":0.359364}
    tomato paste:   35.87%  {"left":0.378554,"top":0.583012,"width":0.14824,"height":0.359382}
    tomato paste:   34.11%  {"left":0.699024,"top":0.592617,"width":0.124411,"height":0.350456}
    tomato paste:   35.16%  {"left":0.513006,"top":0.647853,"width":0.187472,"height":0.325817}
    Counted 4 stock items.
    ```

> 💁 এই কোডটি পাওয়া যাবে [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) ফোল্ডারে।

😀 আপনার স্টক গণনার প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->