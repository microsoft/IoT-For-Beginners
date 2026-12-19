# التقاط صورة - أجهزة إنترنت الأشياء الافتراضية

في هذا الجزء من الدرس، ستضيف مستشعر كاميرا إلى جهاز إنترنت الأشياء الافتراضي، وتقرأ الصور منه.

## الأجهزة

سيستخدم جهاز إنترنت الأشياء الافتراضي كاميرا محاكاة ترسل صورًا من ملفات أو من كاميرا الويب.

### إضافة الكاميرا إلى CounterFit

لاستخدام كاميرا افتراضية، عليك إضافتها إلى تطبيق CounterFit.

#### المهمة - إضافة الكاميرا إلى CounterFit

أضف الكاميرا إلى تطبيق CounterFit.

1. أنشئ تطبيق Python جديدًا على جهاز الكمبيوتر في مجلد باسم `fruit-quality-detector` يحتوي على ملف واحد باسم `app.py` وبيئة Python افتراضية، ثم أضف حزم CounterFit عبر pip.

    > ⚠️ يمكنك الرجوع إلى [تعليمات إنشاء مشروع CounterFit Python وإعداده في الدرس 1 عند الحاجة](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. ثبّت حزمة Pip إضافية لتثبيت shim لـ CounterFit يمكنه التواصل مع مستشعرات الكاميرا عبر محاكاة بعض وظائف [حزمة Pip الخاصة بـ Picamera](https://pypi.org/project/picamera/). تأكد من تثبيتها من طرفية مع تفعيل البيئة الافتراضية.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. تأكد من أن تطبيق CounterFit على الويب قيد التشغيل

1. أنشئ كاميرا:

    1. في مربع *إنشاء مستشعر* ضمن لوحة *المستشعرات* افتح القائمة المنسدلة في *مربع نوع المستشعر* وحدّد *كاميرا*.

    1. اضبط *الاسم* على `Picamera`

    1. حدّد **زر الإضافة** لإنشاء الكاميرا

    ![إعدادات الكاميرا](../../../../../translated_images/ar/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    سيتم إنشاء الكاميرا وستظهر في قائمة المستشعرات.

    ![الكاميرا التي تم إنشاؤها](../../../../../translated_images/ar/counterfit-camera.001ec52194c8ee5d.webp)

## برمجة الكاميرا

يمكن الآن برمجة جهاز إنترنت الأشياء الافتراضي لاستخدام الكاميرا الافتراضية.

### المهمة - برمجة الكاميرا

برمج الجهاز.

1. تأكد من أن تطبيق `fruit-quality-detector` مفتوح في VS Code

1. افتح الملف `app.py` الملف

1. أضف التعليمة البرمجية التالية إلى أعلى `app.py` لربط التطبيق بـ CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. أضف التعليمة البرمجية التالية إلى ملف `app.py` الخاص بك:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    تستورد هذه التعليمة البرمجية بعض المكتبات المطلوبة، بما فيها الصنف `PiCamera` من المكتبة counterfit_shims_picamera .

1. أضف التعليمة البرمجية التالية أسفل ذلك لتهيئة الكاميرا:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    تنشئ هذه التعليمة البرمجية كائن PiCamera، وتضبط الدقة على 640x480. وعلى الرغم من دعم دقات أعلى، فإن مصنّف الصور يعمل على صور أصغر بكثير (227x227) لذلك لا حاجة إلى التقاط صور أكبر وإرسالها.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. أضف التعليمة البرمجية التالية أسفل ذلك لالتقاط الصورة كبيانات ثنائية:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    تنشئ هذه التعليمة البرمجية كائن `BytesIO` لتخزين البيانات الثنائية. تُقرأ الصورة من الكاميرا كملف JPEG وتُخزّن في هذا الكائن. ويحتوي هذا الكائن على مؤشر موضع لتحديد مكانه في البيانات، بحيث يمكن كتابة مزيد من البيانات في نهايتها عند الحاجة، ولذلك يعيد السطر `image.seek(0)` هذا المؤشر إلى البداية كي يمكن قراءة جميع البيانات لاحقًا.

1. أضف أسفل ذلك التعليمة البرمجية التالية لحفظ الصورة في ملف:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    تفتح هذه التعليمة البرمجية ملفًا باسم `image.jpg` للكتابة، ثم تقرأ جميع البيانات من الكائن `BytesIO` وتكتبها في الملف.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. اضبط الصورة التي ستلتقطها الكاميرا في CounterFit. يمكنك إما ضبط *المصدر* على *ملف*, ثم تحميل ملف صورة، أو ضبط *المصدر* على *كاميرا الويب*, لتُلتقط الصور من كاميرا الويب. تأكد من تحديد زر **تعيين** بعد تحديد صورة أو كاميرا الويب.

    ![CounterFit مع تعيين ملف مصدرًا للصورة، وكاميرا ويب تعرض معاينتها شخصًا يحمل موزة](../../../../../translated_images/ar/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. سيتم التقاط صورة وحفظها باسم `image.jpg` في المجلد الحالي. سيظهر هذا الملف في مستكشف VS Code. حدّد الملف لعرض الصورة. وإذا احتاجت إلى تدوير، فحدّث السطر `camera.rotation = 0` حسب الحاجة والتقط صورة أخرى.

> 💁 يمكنك العثور على هذه التعليمة البرمجية في المجلد [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 نجح برنامج الكاميرا الخاص بك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->