# اكتشاف القرب - Wio Terminal

في هذا الجزء من الدرس، ستضيف مستشعر قرب إلى Wio Terminal، وتقرأ منه المسافة.

## الأجهزة

يحتاج Wio Terminal إلى مستشعر قرب.

المستشعر الذي ستستخدمه هو [مستشعر المسافة Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). يستخدم هذا المستشعر وحدة قياس المسافة بالليزر لاكتشاف المسافة. ويتراوح مدى هذا المستشعر من 10 مم إلى 2000 مم (1 سم - 2 م)، ويبلغ عن القيم ضمن هذا النطاق بدقة عالية إلى حد كبير، أما المسافات التي تزيد عن 1000 مم فيبلغ عنها على أنها 8109 مم.

يوجد محدد المدى بالليزر في الجهة الخلفية من المستشعر، أي في الجهة المقابلة لمقبس Grove.

هذا مستشعر I<sup>2</sup>C مستشعر.

### توصيل مستشعر وقت الرحلة

يمكن توصيل مستشعر وقت الرحلة Grove بـ Wio Terminal.

#### مهمة - توصيل مستشعر وقت الرحلة

وصّل مستشعر وقت الرحلة.

![مستشعر وقت الرحلة Grove](../../../../../translated_images/ar/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. أدخل أحد طرفي كابل Grove في المقبس الموجود على مستشعر وقت الرحلة. لا يمكن إدخاله إلا باتجاه واحد.

1. بعد فصل Wio Terminal عن الكمبيوتر أو مصدر الطاقة الآخر، صِل الطرف الآخر من كابل Grove بمقبس Grove الموجود على الجانب الأيسر من Wio Terminal عند النظر إلى الشاشة. هذا هو المقبس الأقرب إلى زر التشغيل. وهو مقبس يجمع بين الإشارات الرقمية وI<sup>2</sup>C، وهو مقبس.

![مستشعر وقت الرحلة Grove موصول بالمقبس الأيسر](../../../../../translated_images/ar/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. يمكنك الآن توصيل Wio Terminal بالكمبيوتر.

## برمجة مستشعر وقت الرحلة

يمكن الآن برمجة Wio Terminal لاستخدام مستشعر وقت الرحلة المتصل به.

### مهمة - برمجة مستشعر وقت الرحلة

1. أنشئ مشروع Wio Terminal جديدًا تمامًا باستخدام PlatformIO. أطلق على هذا المشروع اسم `distance-sensor`. `setup` الدالة لتهيئة المنفذ التسلسلي.

1. أضف تبعية مكتبة مكتبة مستشعر المسافة Seeed Grove إلى ملف `platformio.ini` في المشروع:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. في `main.cpp`، أضف ما يلي أسفل توجيهات التضمين الموجودة لتعريف مثيل من الفئة `Seeed_vl53l0x` للتفاعل مع مستشعر وقت الرحلة:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. أضف ما يلي إلى نهاية الدالة `setup` لتهيئة المستشعر:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. في الدالة `loop` اقرأ قيمة من المستشعر:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    تهيّئ هذه الشيفرة بنية بيانات لقراءة البيانات فيها، ثم تمررها إلى الطريقة `PerformSingleRangingMeasurement` التي ستُملأ بقياس المسافة.

1. أسفل ذلك، اكتب قياس المسافة، ثم أضف تأخيرًا لمدة ثانية واحدة:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. أنشئ هذه الشيفرة وحمّلها وشغّلها. ستتمكن من رؤية قياسات المسافة باستخدام الشاشة التسلسلية. ضع أجسامًا بالقرب من المستشعر وسترى قياس المسافة:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    يوجد محدد المدى في الجهة الخلفية من المستشعر، لذا تأكد من استخدام الجهة الصحيحة عند قياس المسافة.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ar/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 يمكنك العثور على هذه الشيفرة في مجلد [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 لقد نجح برنامج مستشعر القرب لديك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->