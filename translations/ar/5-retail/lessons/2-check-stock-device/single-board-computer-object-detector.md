# استدعاء كاشف الكائنات من جهاز إنترنت الأشياء لديك - أجهزة إنترنت الأشياء الافتراضية وRaspberry Pi

بعد نشر كاشف الكائنات، يمكنك استخدامه من جهاز إنترنت الأشياء لديك.

## نسخ مشروع مصنّف الصور

يتطابق معظم كود كاشف المخزون مع مصنّف الصور الذي أنشأته في درس سابق.

### مهمة - نسخ مشروع مصنّف الصور

1. أنشئ مجلدًا باسم `stock-counter` إما على حاسوبك إذا كنت تستخدم جهاز إنترنت أشياء افتراضيًا، أو على Raspberry Pi. إذا كنت تستخدم جهاز إنترنت أشياء افتراضيًا، فتأكد من إعداد بيئة افتراضية.

1. أعِد إعداد أجهزة الكاميرا.

    * إذا كنت تستخدم Raspberry Pi، فستحتاج إلى تركيب PiCamera. وقد ترغب أيضًا في تثبيت الكاميرا في موضع واحد، مثل تعليق الكابل فوق صندوق أو علبة، أو تثبيت الكاميرا على صندوق باستخدام شريط لاصق مزدوج الوجهين.
    * إذا كنت تستخدم جهاز إنترنت أشياء افتراضيًا، فستحتاج إلى تثبيت CounterFit ووصلة CounterFit PyCamera. وإذا كنت ستستخدم صورًا ثابتة، فالتقط بعض الصور التي لم يسبق لكاشف الكائنات رؤيتها. أما إذا كنت ستستخدم كاميرا الويب، فتأكد من وضعها بطريقة تتيح لها رؤية المخزون الذي تريد اكتشافه.

1. كرّر الخطوات الواردة في [الدرس 2 من مشروع التصنيع](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) لالتقاط الصور من الكاميرا.

1. كرّر الخطوات الواردة في [الدرس 2 من مشروع التصنيع](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) لاستدعاء مصنّف الصور. سيُعاد استخدام معظم هذا الكود لاكتشاف الكائنات.

## تغيير الكود من مصنّف إلى كاشف للصور

الكود الذي استخدمته لتصنيف الصور يشبه إلى حد كبير الكود المستخدم لاكتشاف الكائنات. ويتمثل الاختلاف الرئيسي في الطريقة التي تُستدعى من حزمة تطوير البرامج (SDK) الخاصة بـ Custom Vision، ونتائج الاستدعاء.

### مهمة - تغيير الكود من مصنّف إلى كاشف للصور

1. احذف أسطر الكود الثلاثة التي تصنّف الصورة وتعالج التنبؤات:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    أزل هذه الأسطر الثلاثة.

1. أضف الكود التالي لاكتشاف الكائنات في الصورة:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    يستدعي هذا الكود `detect_image` الطريقة على أداة التنبؤ لتشغيل كاشف الكائنات. ثم يجمع كل التنبؤات التي يتجاوز احتمالها حدًا معينًا ويطبعها في وحدة التحكم.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. شغّل هذا الكود؛ سيلتقط صورة ويرسلها إلى كاشف الكائنات، ثم يطبع الكائنات التي اكتشفها. إذا كنت تستخدم جهاز إنترنت أشياء افتراضيًا، فتأكد من تعيين صورة مناسبة في CounterFit أو تحديد كاميرا الويب. وإذا كنت تستخدم Raspberry Pi، فتأكد من توجيه الكاميرا نحو كائنات على رف.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 قد تحتاج إلى ضبط `threshold` على قيمة مناسبة لصورك.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ar/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 يمكنك العثور على هذا الكود في مجلد [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) أو [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 لقد نجح برنامج عدّ المخزون الخاص بك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->