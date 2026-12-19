# اكتشاف القرب - Raspberry Pi

في هذا الجزء من الدرس، ستضيف مستشعر قرب إلى Raspberry Pi، وتقرأ المسافة منه.

## الأجهزة

يحتاج Raspberry Pi إلى مستشعر قرب.

المستشعر الذي ستستخدمه هو [مستشعر المسافة Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). يستخدم هذا المستشعر وحدة قياس المدى بالليزر لاكتشاف المسافة. ويتراوح مداه بين 10 مم و2000 مم (من 1 سم إلى 2 م)، وسيبلّغ عن القيم ضمن هذا النطاق بدقة عالية، مع الإبلاغ عن المسافات التي تزيد على 1000 مم على أنها 8109 مم.

يوجد محدد المدى بالليزر في الجهة الخلفية من المستشعر، على الجانب المقابل لمقبس Grove.

هذا مستشعر I<sup>2</sup>C.

### توصيل مستشعر زمن الرحلة

يمكن توصيل مستشعر Grove لزمن الرحلة بـ Raspberry Pi.

#### مهمة - توصيل مستشعر زمن الرحلة

وصّل مستشعر زمن الرحلة.

![مستشعر Grove لزمن الرحلة](../../../../../translated_images/ar/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. أدخل أحد طرفي كابل Grove في المقبس الموجود على مستشعر زمن الرحلة. ولا يمكن إدخاله إلا باتجاه واحد.

1. أثناء إيقاف تشغيل Raspberry Pi، صِل الطرف الآخر من كابل Grove بأحد مقابس I<sup>2</sup>C المعلّمة **I<sup>2</sup>C** على لوحة Grove Base المتصلة بـ Pi. توجد هذه المقابس في الصف السفلي، في الطرف المقابل لدبابيس GPIO وبجوار فتحة كابل الكاميرا.

![مستشعر Grove لزمن الرحلة موصول بمقبس I²C](../../../../../translated_images/ar/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## برمجة مستشعر زمن الرحلة

يمكن الآن برمجة Raspberry Pi لاستخدام مستشعر زمن الرحلة المتصل به.

### مهمة - برمجة مستشعر زمن الرحلة

برمج الجهاز.

1. شغّل Pi وانتظر حتى يبدأ التشغيل.

1. افتح `fruit-quality-detector` الرمز في VS Code، إما مباشرةً على Pi، أو بالاتصال عبر إضافة Remote SSH.

1. ثبّت حزمة Pip المسماة rpi-vl53l0x، وهي حزمة Python تتفاعل مع مستشعر مسافة VL53L0X لزمن الرحلة. ثبّتها باستخدام أمر pip هذا

    ```sh
    pip install rpi-vl53l0x
    ```

1. أنشئ ملفًا جديدًا في هذا المشروع باسم `distance-sensor.py`.

    > 💁 من الطرق السهلة لمحاكاة عدة أجهزة IoT تخصيص ملف Python مختلف لكل جهاز، ثم تشغيلها في الوقت نفسه.

1. أضف الرمز التالي إلى هذا الملف:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    يستورد هذا I<sup>2</sup>مكتبة ناقل C، ومكتبة مستشعر للأجهزة الأساسية المضمّنة في مستشعر Grove لزمن الرحلة.

1. أضف أسفل ذلك الرمز التالي للوصول إلى المستشعر:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    يعرّف هذا الرمز مستشعر مسافة باستخدام ناقل I<sup>2</sup>C من Grove، ثم يبدأ تشغيل المستشعر.

1. أخيرًا، أضف حلقة لا نهائية لقراءة المسافات:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    ينتظر هذا الرمز حتى تصبح قيمة المستشعر جاهزة للقراءة، ثم يطبعها في وحدة التحكم.

1. شغّل هذا الرمز.

    > 💁 لا تنسَ أن اسم هذا الملف هو `distance-sensor.py`! تأكد من تشغيله باستخدام Python، وليس `app.py`.

1. سترى قياسات المسافة تظهر في وحدة التحكم. ضع أجسامًا بالقرب من المستشعر وسترى قياس المسافة:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    يوجد محدد المدى في الجهة الخلفية من المستشعر، لذا تأكد من استخدام الجانب الصحيح عند قياس المسافة.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ar/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 يمكنك العثور على هذا الرمز في [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) ، وهو مجلد.

😀 نجح برنامج مستشعر القرب لديك!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->