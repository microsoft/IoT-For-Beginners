# استدعاء كاشف الكائنات من جهاز إنترنت الأشياء - Wio Terminal

بعد نشر كاشف الكائنات، يمكنك استخدامه من جهاز إنترنت الأشياء.

## نسخ مشروع مصنّف الصور

يتكوّن معظم كاشف المخزون من الأجزاء نفسها الموجودة في مصنّف الصور الذي أنشأته في درس سابق.

### المهمة - نسخ مشروع مصنّف الصور

1. وصّل ArduCam بجهاز Wio Terminal، باتباع الخطوات الواردة في [الدرس 2 من مشروع التصنيع](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    قد ترغب أيضًا في تثبيت الكاميرا في موضع واحد، مثل تعليق الكابل فوق صندوق أو علبة، أو تثبيت الكاميرا على صندوق بشريط لاصق مزدوج الوجهين.

1. أنشئ مشروعًا جديدًا تمامًا لجهاز Wio Terminal باستخدام PlatformIO. أطلق على هذا المشروع `stock-counter`.

1. كرّر الخطوات الواردة في [الدرس 2 من مشروع التصنيع](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) لالتقاط الصور من الكاميرا.

1. كرّر الخطوات الواردة في [الدرس 2 من مشروع التصنيع](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) لاستدعاء مصنّف الصور. سيُعاد استخدام معظم هذا الرمز البرمجي لكشف الكائنات.

## تغيير الرمز البرمجي من مصنّف إلى كاشف صور

يشبه الرمز البرمجي الذي استخدمته لتصنيف الصور إلى حد كبير الرمز البرمجي اللازم لكشف الكائنات. ويتمثل الاختلاف الرئيسي في عنوان URL الذي تستدعيه، والذي حصلت عليه من Custom Vision، ونتائج الاستدعاء.

### المهمة - تغيير الرمز البرمجي من مصنّف إلى كاشف صور

1. أضف توجيه التضمين التالي إلى أعلى ملف `main.cpp` الملف:

    ```cpp
    #include <vector>
    ```

1. أعِد تسمية `classifyImage` الدالة إلى `detectStock`، سواء اسم الدالة أو الاستدعاء في `buttonPressed` الدالة.

1. أعلى `detectStock` الدالة، عرّف حدًا أدنى لتصفية عمليات الكشف ذات الاحتمالية المنخفضة:

    ```cpp
    const float threshold = 0.3f;
    ```

    على عكس مصنّف الصور الذي يعيد نتيجة واحدة فقط لكل وسم، يعيد كاشف الكائنات نتائج متعددة، لذا يجب تصفية النتائج ذات الاحتمالية المنخفضة.

1. أعلى `detectStock` الدالة، عرّف دالة لمعالجة التنبؤات:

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

    تتلقى هذه الدالة قائمة بالتنبؤات وتطبعها على الشاشة التسلسلية.

1. في الدالة `detectStock` ، استبدل محتويات الحلقة في `for` التي تمرّ على التنبؤات بما يلي:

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

    تمرّ هذه الحلقة على التنبؤات، وتقارن الاحتمالية بالحد الأدنى. تُضاف جميع التنبؤات التي تتجاوز احتماليةُها الحد الأدنى إلى `list` ثم تُمرر إلى `processPredictions` الدالة.

1. حمّل الرمز البرمجي وشغّله. وجّه الكاميرا نحو كائنات على رف واضغط على الزر C. ستظهر المخرجات على الشاشة التسلسلية:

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

    > 💁 قد تحتاج إلى ضبط `threshold` على قيمة مناسبة لصورك.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ar/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 يمكنك العثور على هذا الرمز البرمجي في المجلد [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 نجح برنامج عدّ المخزون الخاص بك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->