# قياس رطوبة التربة - Wio Terminal

في هذا الجزء من الدرس، ستضيف مستشعرًا سعويًا لرطوبة التربة إلى Wio Terminal، وستقرأ القيم منه.

## الأجهزة

يحتاج Wio Terminal إلى مستشعر سعوي لرطوبة التربة.

المستشعر الذي ستستخدمه هو [مستشعر سعوي لرطوبة التربة](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)، الذي يقيس رطوبة التربة من خلال اكتشاف سعة التربة، وهي خاصية تتغير بتغير رطوبة التربة. كلما زادت رطوبة التربة، انخفض الجهد.

هذا مستشعر تناظري، لذا يُوصَل بمنافذ تناظرية في Wio Terminal، مستخدمًا محول ADC مدمجًا لإنشاء قيمة بين 0 و1,023.

### توصيل مستشعر رطوبة التربة

يمكن توصيل مستشعر Grove لرطوبة التربة بمنفذ Wio Terminal التناظري/الرقمي القابل للتهيئة/».

#### المهمة - توصيل مستشعر رطوبة التربة

صِل مستشعر رطوبة التربة.

![مستشعر Grove لرطوبة التربة](../../../../../translated_images/ar/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. أدخل أحد طرفي كابل Grove في المقبس الموجود على مستشعر رطوبة التربة. لا يمكن إدخاله إلا باتجاه واحد.

1. بعد فصل Wio Terminal عن الكمبيوتر أو أي مصدر طاقة آخر، صِل الطرف الآخر من كابل Grove بمقبس Grove الموجود على الجانب الأيمن من Wio Terminal عند النظر إلى الشاشة. هذا هو المقبس الأبعد عن زر الطاقة.

![مستشعر Grove لرطوبة التربة موصول بالمقبس الأيمن](../../../../../translated_images/ar/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. أدخل مستشعر رطوبة التربة في التربة. توجد عليه «علامة أقصى موضع»، وهي خط أبيض يمتد عبر المستشعر. أدخل المستشعر حتى هذه العلامة، ولكن لا تتجاوزها.

![مستشعر Grove لرطوبة التربة في التربة](../../../../../translated_images/ar/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. يمكنك الآن توصيل Wio Terminal بالكمبيوتر.

## برمجة مستشعر رطوبة التربة

يمكن الآن برمجة Wio Terminal لاستخدام مستشعر رطوبة التربة المتصل به.

### المهمة - برمجة مستشعر رطوبة التربة

برمج الجهاز.

1. أنشئ مشروعًا جديدًا تمامًا لـ Wio Terminal باستخدام PlatformIO. أطلق على هذا المشروع اسم `soil-moisture-sensor`. أضف التعليمات البرمجية إلى `setup` الدالة لتهيئة المنفذ التسلسلي.

    > ⚠️ يمكنك الرجوع إلى [تعليمات إنشاء مشروع PlatformIO في المشروع 1، الدرس 1 إذا لزم الأمر](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. لا توجد مكتبة لهذا المستشعر؛ وبدلًا من ذلك، يمكنك القراءة من المنفذ التناظري باستخدام دالة Arduino المدمجة [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) الدالة. ابدأ بتهيئة المنفذ التناظري للإدخال حتى يمكن قراءة القيم منه، وذلك بإضافة ما يلي إلى `setup` الدالة.

    ```cpp
    pinMode(A0, INPUT);
    ```

    يؤدي هذا إلى ضبط المنفذ `A0` ، وهو المنفذ التناظري/الرقمي المشترك، كمنفذ إدخال يمكن قراءة الجهد منه.

1. أضف ما يلي إلى `loop` الدالة لقراءة الجهد من هذا المنفذ:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. أضف التعليمات البرمجية التالية أسفل هذا الرمز لطباعة القيمة إلى المنفذ التسلسلي:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. أخيرًا، أضف تأخيرًا مدته 10 ثوانٍ في النهاية:

    ```cpp
    delay(10000);
    ```

1. أنشئ التعليمات البرمجية وارفعها إلى Wio Terminal.

    > ⚠️ يمكنك الرجوع إلى [تعليمات إنشاء مشروع PlatformIO في المشروع 1، الدرس 1 إذا لزم الأمر](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. بعد رفع التعليمات البرمجية، يمكنك مراقبة رطوبة التربة باستخدام الشاشة التسلسلية. أضف بعض الماء إلى التربة، أو أخرج المستشعر منها، ولاحظ تغير القيمة.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    في ناتج المثال أعلاه، يمكنك رؤية انخفاض الجهد عند إضافة الماء.

> 💁 يمكنك العثور على هذه التعليمات البرمجية في مجلد [الرمز/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 نجح برنامج مستشعر رطوبة التربة!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->