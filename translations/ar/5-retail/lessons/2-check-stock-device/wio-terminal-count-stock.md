# احسب المخزون من جهاز IoT لديك - Wio Terminal

يمكن استخدام مجموعة من التنبؤات ومربعاتها المحيطة لحساب المخزون في صورة.

## احسب المخزون

![4 علب من معجون الطماطم، مع مربعات محيطة بكل علبة](../../../../../translated_images/ar/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

في الصورة أعلاه، يوجد تداخل بسيط بين المربعات المحيطة. إذا كان هذا التداخل أكبر بكثير، فقد تشير المربعات المحيطة إلى الجسم نفسه. لحساب الأجسام بشكل صحيح، عليك تجاهل المربعات ذات التداخل الكبير.

### المهمة - احسب المخزون مع تجاهل التداخل

1. افتح `stock-counter` المشروع إذا لم يكن مفتوحًا بالفعل.

1. فوق دالة `processPredictions` ، أضف التعليمة البرمجية التالية:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    يحدد هذا النسبة المئوية للتداخل المسموح بها قبل اعتبار المربعات المحيطة أنها تشير إلى الجسم نفسه. تمثل القيمة 0.20 تداخلًا بنسبة 20%.

1. أسفل ذلك، وفوق دالة `processPredictions` ، أضف التعليمة البرمجية التالية لحساب التداخل بين مستطيلين:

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

    تعرّف هذه التعليمة البرمجية بنية `Point` لتخزين النقاط على الصورة، وبنية `Rect` لتعريف مستطيل باستخدام إحداثيي الزاويتين العلوية اليسرى والسفلية اليمنى. ثم تعرّف `area` تحسب مساحة مستطيل انطلاقًا من إحداثيي الزاويتين العلوية اليسرى والسفلية اليمنى.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. أسفل دالة `overlappingArea` ، صرّح عن دالة لتحويل مربع محيط إلى `Rect`:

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

    تأخذ هذه الدالة تنبؤًا من كاشف الأجسام، وتستخرج المربع المحيط، ثم تستخدم قيمه لتعريف مستطيل. يُحسب الجانب الأيمن بجمع اليسار والعرض. ويُحسب الجانب السفلي بجمع الأعلى والارتفاع.

1. تجب مقارنة التنبؤات بعضها ببعض، وحذف أحدها إذا تجاوز التداخل بين تنبؤين حدًّا معينًا. حدّ التداخل نسبة مئوية، لذا يجب ضربه في مساحة أصغر مربع محيط للتحقق من أن التداخل يتجاوز النسبة المحددة من مساحة المربع المحيط، لا النسبة المحددة من مساحة الصورة بأكملها. ابدأ بحذف محتوى دالة `processPredictions` .

1. أضف ما يلي إلى دالة `processPredictions` الفارغة:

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

    تعرّف هذه التعليمة البرمجية متجهًا لتخزين التنبؤات التي لا تتداخل. ثم تكرّر على جميع التنبؤات، وتنشئ `Rect` من المربع المحيط.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. بعد ذلك، أضف التعليمة البرمجية التالية لإرسال تفاصيل التنبؤات التي اجتازت الفحص إلى شاشة المراقبة التسلسلية:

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

    تكرّر هذه التعليمة البرمجية على التنبؤات التي اجتازت الفحص، وتطبع تفاصيلها على شاشة المراقبة التسلسلية.

1. أسفل ذلك، أضف تعليمة برمجية لطباعة عدد العناصر المحسوبة على شاشة المراقبة التسلسلية:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    يمكن بعد ذلك إرسال هذه البيانات إلى خدمة IoT لإطلاق تنبيه عند انخفاض مستويات المخزون.

1. حمّل التعليمة البرمجية وشغّلها. وجّه الكاميرا نحو أجسام على رف واضغط على الزر C. جرّب تعديل قيمة `overlap_threshold` لمعرفة التنبؤات التي سيتم تجاهلها.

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

> 💁 يمكنك العثور على هذه التعليمة البرمجية في المجلد [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 نجح برنامج عدّ المخزون لديك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->