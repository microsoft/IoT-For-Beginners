# أنشئ مصباحًا ليليًا - Raspberry Pi

في هذا الجزء من الدرس، ستضيف مستشعرًا للضوء إلى Raspberry Pi.

## الأجهزة

المستشعر المستخدم في هذا الدرس هو **مستشعر ضوء** يستخدم [خلية ضوئية](https://wikipedia.org/wiki/Photodiode) لتحويل الضوء إلى إشارة كهربائية. وهو مستشعر تناظري يرسل قيمة صحيحة من 0 إلى 1,000 تشير إلى مقدار نسبي من الضوء لا يرتبط بأي وحدة قياس معيارية مثل [لوكس](https://wikipedia.org/wiki/Lux).

مستشعر Grove ضوئي خارجي، ويجب توصيله بقاعدة Grove على Raspberry Pi.

### توصيل مستشعر الضوء

يجب توصيل مستشعر Grove الضوئي المستخدم لاكتشاف مستويات الضوء بـ Raspberry Pi.

#### مهمة - توصيل مستشعر الضوء

وصّل مستشعر الضوء

![مستشعر Grove ضوئي](../../../../../translated_images/ar/grove-light-sensor.b8127b7c434e632d.webp)

1. أدخل أحد طرفي كابل Grove في المقبس الموجود على وحدة مستشعر الضوء. لا يمكن إدخاله إلا باتجاه واحد.

1. أثناء إيقاف تشغيل Raspberry Pi، صِل الطرف الآخر من كابل Grove بالمقبس التناظري المسمى **A0** على قاعدة Grove المثبتة على Pi. هذا المقبس هو الثاني من اليمين في صف المقابس المجاور لدبابيس GPIO.

![مستشعر Grove ضوئي موصول بالمقبس A0](../../../../../translated_images/ar/pi-light-sensor.66cc1e31fa48cd7d.webp)

## برمجة مستشعر الضوء

يمكن الآن برمجة الجهاز باستخدام مستشعر Grove الضوئي.

### مهمة - برمجة مستشعر الضوء

برمج الجهاز.

1. شغّل Pi وانتظر حتى يبدأ التشغيل

1. افتح مشروع المصباح الليلي في VS Code الذي أنشأته في الجزء السابق من هذا التكليف، إما بتشغيله مباشرةً على Pi أو بالاتصال باستخدام إضافة Remote SSH.

1. افتح `app.py` الملف واحذف جميع التعليمات البرمجية منه

1. أضف التعليمات البرمجية التالية إلى `app.py` الملف لاستيراد بعض المكتبات المطلوبة:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    إنّ `import time` عبارة تستورد `time` الوحدة التي ستُستخدم لاحقًا في هذا التكليف.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. أضف التعليمات البرمجية التالية بعد التعليمات البرمجية أعلاه لإنشاء مثيل من الفئة التي تدير مستشعر الضوء:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    ينشئ السطر `light_sensor = GroveLightSensor(0)` مثيلاً من الفئة `GroveLightSensor` المتصلة بالمنفذ **A0** - وهو منفذ Grove التناظري الذي يتصل به مستشعر الضوء.

1. أضف حلقة لا نهائية بعد التعليمات البرمجية أعلاه لقراءة قيمة مستشعر الضوء وطباعتها في وحدة التحكم:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    سيقرأ هذا مستوى الضوء الحالي على مقياس من 0 إلى 1,023 باستخدام `light` خاصية من `GroveLightSensor` الفئة. تقرأ هذه الخاصية القيمة التناظرية من المنفذ. ثم تُطبع هذه القيمة في وحدة التحكم.

1. أضف فترة توقف قصيرة مقدارها ثانية واحدة في نهاية `loop` لأن مستويات الضوء لا تحتاج إلى التحقق منها باستمرار. تقلل فترة التوقف من استهلاك الجهاز للطاقة.

    ```python
    time.sleep(1)
    ```

1. شغّل تطبيق Python من Terminal في VS Code بتنفيذ الأمر التالي:

    ```sh
    python3 app.py
    ```

    ستظهر قيم الضوء في وحدة التحكم. غطِّ مستشعر الضوء واكشفه، وستتغير القيم:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 يمكنك العثور على هذا الرمز في مجلد [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 نجحت إضافة مستشعر إلى برنامج المصباح الليلي!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->