# تصنيف صورة - عتاد إنترنت الأشياء الافتراضي وRaspberry Pi

في هذا الجزء من الدرس، سترسل الصورة التي التقطتها الكاميرا إلى خدمة Custom Vision لتصنيفها.

## إرسال الصور إلى Custom Vision

توفّر خدمة Custom Vision حزمة SDK لـPython يمكنك استخدامها لتصنيف الصور.

### المهمة - إرسال الصور إلى Custom Vision

1. افتح المجلد `fruit-quality-detector` في VS Code. إذا كنت تستخدم جهازًا افتراضيًا لإنترنت الأشياء، فتأكد من تشغيل البيئة الافتراضية في الطرفية.

1. تتوفّر حزمة SDK لـPython لإرسال الصور إلى Custom Vision كحزمة Pip. ثبّتها باستخدام الأمر التالي:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. أضف عبارات الاستيراد التالية في أعلى `app.py` الملف:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    يستورد هذا بعض الوحدات من مكتبات Custom Vision؛ إحداها للمصادقة باستخدام مفتاح التنبؤ، والأخرى لتوفير فئة عميل تنبؤ يمكنها استدعاء Custom Vision.

1. أضف التعليمات البرمجية التالية إلى نهاية الملف:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    استبدل `<prediction_url>` بعنوان URL الذي نسخته من مربع الحوار *عنوان URL للتنبؤ* في وقت سابق من هذا الدرس. واستبدل `<prediction key>` بمفتاح التنبؤ الذي نسخته من مربع الحوار نفسه.

1. عنوان URL للتنبؤ الذي وفره مربع الحوار *عنوان URL للتنبؤ* مخصّص للاستخدام عند استدعاء نقطة نهاية REST مباشرةً. تستخدم حزمة SDK لـPython أجزاءً من عنوان URL في مواضع مختلفة. أضف التعليمات البرمجية التالية لتقسيم عنوان URL إلى الأجزاء المطلوبة:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    يقسم هذا عنوان URL، مستخرجًا نقطة النهاية الخاصة بـ `https://<location>.api.cognitive.microsoft.com`، ومعرّف المشروع، واسم التكرار المنشور.

1. أنشئ كائنًا للتنبؤ لإجراء التنبؤ باستخدام التعليمات البرمجية التالية:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    إنّ `prediction_credentials` يغلّف مفتاح التنبؤ. ثم تُستخدم هذه العناصر لإنشاء كائن عميل للتنبؤ يشير إلى نقطة النهاية.

1. أرسل الصورة إلى Custom Vision باستخدام التعليمات البرمجية التالية:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    يعيد هذا الصورة إلى بدايتها، ثم يرسلها إلى عميل التنبؤ.

1. وأخيرًا، اعرض النتائج باستخدام التعليمات البرمجية التالية:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    سيكرّر هذا عبر جميع التنبؤات التي أُعيدت ويعرضها في الطرفية. والاحتمالات المُعادة أعداد عشرية من 0 إلى 1؛ حيث تعني 0 احتمالًا بنسبة 0% لمطابقة الوسم، وتعني 1 احتمالًا بنسبة 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. شغّل التعليمات البرمجية مع توجيه الكاميرا نحو بعض الفاكهة، أو مجموعة صور مناسبة، أو فاكهة ظاهرة في كاميرا الويب إذا كنت تستخدم عتاد إنترنت الأشياء الافتراضي. سترى المخرجات في وحدة التحكم:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    ستتمكن من رؤية الصورة التي التُقطت، وهذه القيم في علامة التبويب **التنبؤات** في Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ar/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 يمكنك العثور على هذه التعليمات البرمجية في المجلد [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) أو [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 نجح برنامج تصنيف جودة الفاكهة!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->