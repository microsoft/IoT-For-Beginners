# اپنے IoT آلے سے اسٹاک کی گنتی کریں - Wio Terminal

پیش گوئیوں اور ان کے باؤنڈنگ باکسز کو ملا کر تصویر میں موجود اسٹاک کی گنتی کی جا سکتی ہے۔

## اسٹاک کی گنتی کریں

![ٹماٹر کے پیسٹ کے 4 ڈبے، ہر ڈبے کے گرد باؤنڈنگ باکسز کے ساتھ](../../../../../translated_images/ur/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

اوپر دکھائی گئی تصویر میں باؤنڈنگ باکسز تھوڑے سے ایک دوسرے پر چڑھ رہے ہیں۔ اگر یہ اوورلیپ کافی زیادہ ہو، تو باؤنڈنگ باکسز ایک ہی آبجیکٹ کی نشاندہی کر سکتے ہیں۔ آبجیکٹس کی درست گنتی کے لیے، آپ کو نمایاں اوورلیپ والے باکسز کو نظرانداز کرنا ہوگا۔

### کام - اوورلیپ کو نظرانداز کرتے ہوئے اسٹاک کی گنتی

1. کھولیں اپنا `stock-counter` پروجیکٹ، اگر یہ پہلے سے کھلا نہیں ہے۔

1. اس کے اوپر `processPredictions` فنکشن، درج ذیل کوڈ شامل کریں:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    یہ قابلِ اجازت اوورلیپ کا فیصد متعین کرتا ہے، جس سے زیادہ ہونے پر باؤنڈنگ باکسز کو ایک ہی آبجیکٹ سمجھا جاتا ہے۔ 0.20 کا مطلب 20% اوورلیپ ہے۔

1. اس کے نیچے، اور `processPredictions` فنکشن کے اوپر، دو مستطیلوں کے درمیان اوورلیپ کا حساب لگانے کے لیے درج ذیل کوڈ شامل کریں:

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

    یہ کوڈ ایک `Point` اسٹرکچر متعین کرتا ہے جو تصویر میں نقاط محفوظ کرتا ہے، اور ایک `Rect` اسٹرکچر متعین کرتا ہے جو اوپری بائیں اور نچلے دائیں نقاط سے مستطیل کی وضاحت کرتا ہے۔ پھر یہ ایک `area` فنکشن متعین کرتا ہے جو اوپری بائیں اور نچلے دائیں نقاط سے مستطیل کا رقبہ شمار کرتا ہے۔

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. اس کے نیچے `overlappingArea` فنکشن، باؤنڈنگ باکس کو ایک میں تبدیل کرنے کے لیے فنکشن کا اعلان کریں `Rect`:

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

    یہ آبجیکٹ ڈیٹیکٹر سے ایک پیش گوئی لیتا ہے، باؤنڈنگ باکس نکالتا ہے اور مستطیل متعین کرنے کے لیے باؤنڈنگ باکس کی قدروں کو استعمال کرتا ہے۔ دائیں جانب کا حساب بائیں جانب میں چوڑائی جمع کرکے لگایا جاتا ہے۔ نیچے کا حساب اوپر میں اونچائی جمع کرکے لگایا جاتا ہے۔

1. پیش گوئیوں کا آپس میں موازنہ کرنا ہوگا، اور اگر 2 پیش گوئیوں کا اوورلیپ مقررہ حد سے زیادہ ہو، تو ان میں سے ایک کو حذف کرنا ہوگا۔ اوورلیپ کی حد ایک فیصد ہے، اس لیے اسے سب سے چھوٹے باؤنڈنگ باکس کے رقبے سے ضرب دینا ہوگا تاکہ یہ جانچا جا سکے کہ اوورلیپ باؤنڈنگ باکس کے مقررہ فیصد سے زیادہ ہے، نہ کہ پوری تصویر کے مقررہ فیصد سے۔ آغاز میں `processPredictions` فنکشن کا مواد حذف کریں۔

1. خالی `processPredictions` فنکشن میں درج ذیل شامل کریں:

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

    یہ کوڈ ان پیش گوئیوں کو محفوظ کرنے کے لیے ایک ویکٹر متعین کرتا ہے جن میں اوورلیپ نہیں ہے۔ پھر یہ تمام پیش گوئیوں پر چکر لگاتا ہے اور باؤنڈنگ باکس سے ایک `Rect` بناتا ہے۔

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. اس کے بعد، کامیاب پیش گوئیوں کی تفصیلات سیریل مانیٹر پر بھیجنے کے لیے درج ذیل کوڈ شامل کریں:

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

    یہ کوڈ کامیاب پیش گوئیوں پر چکر لگاتا ہے اور ان کی تفصیلات سیریل مانیٹر پر پرنٹ کرتا ہے۔

1. اس کے نیچے، گنی گئی اشیا کی تعداد سیریل مانیٹر پر پرنٹ کرنے کے لیے کوڈ شامل کریں:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    اس کے بعد اسٹاک کی سطح کم ہونے پر اطلاع دینے کے لیے اسے کسی IoT سروس کو بھیجا جا سکتا ہے۔

1. اپنا کوڈ اپ لوڈ کریں اور چلائیں۔ کیمرے کا رخ شیلف پر موجود اشیا کی طرف کریں اور C بٹن دبائیں۔ `overlap_threshold` ویلیو کو بدل کر دیکھیں کہ پیش گوئیوں کو نظرانداز ہوتے ہوئے دیکھنے کے لیے کیا ہوتا ہے۔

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

> 💁 آپ کو یہ کوڈ اس فولڈر میں مل سکتا ہے: [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) فولڈر۔

😀 آپ کا اسٹاک کاؤنٹر پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->