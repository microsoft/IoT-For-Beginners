# أضف مستشعرًا - Wio Terminal

في هذا الجزء من الدرس، ستستخدم مستشعر الضوء في Wio Terminal.

## الأجهزة

المستشعر المستخدم في هذا الدرس هو **مستشعر ضوء** الذي يستخدم [ثنائيًا ضوئيًا](https://wikipedia.org/wiki/Photodiode) لتحويل الضوء إلى إشارة كهربائية. هذا مستشعر تناظري يرسل قيمة صحيحة من 0 إلى 1,023 تشير إلى كمية الضوء النسبية، ولا تقابل أي وحدة قياس معيارية مثل [لوكس](https://wikipedia.org/wiki/Lux).

مستشعر الضوء مدمج في Wio Terminal ويمكن رؤيته عبر النافذة البلاستيكية الشفافة الموجودة في الخلف.

![مستشعر الضوء في الجهة الخلفية من Wio Terminal](../../../../../translated_images/ar/wio-light-sensor.b1f529f3c95f5165.webp)

## برمجة مستشعر الضوء

يمكن الآن برمجة الجهاز لاستخدام مستشعر الضوء المدمج.

### المهمة

برمج الجهاز.

1. افتح مشروع nightlight في VS Code الذي أنشأته في الجزء السابق من هذا التكليف

1. أضف السطر التالي إلى نهاية `setup` الدالة:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    يهيئ هذا السطر الأرجل المستخدمة للتواصل مع عتاد المستشعر.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. احذف محتويات `loop` الدالة.

1. أضف الشيفرة التالية إلى `loop` الدالة الفارغة الآن.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    تقرأ هذه الشيفرة قيمة تناظرية من `WIO_LIGHT` الطرف. تقرأ هذه الشيفرة قيمة من 0 إلى 1,023 من مستشعر الضوء المدمج. ثم تُرسل هذه القيمة إلى المنفذ التسلسلي حتى تتمكن من قراءتها في مراقب المنفذ التسلسلي أثناء تشغيل هذه الشيفرة. `Serial.print` تكتب النص من دون إضافة سطر جديد في نهايته، لذا سيبدأ كل سطر بـ `Light value:` وينتهي بقيمة الضوء الفعلية.

1. أضف تأخيرًا قصيرًا مدته ثانية واحدة (1,000 مللي ثانية) في نهاية `loop` لأن مستويات الضوء لا تحتاج إلى التحقق منها باستمرار. يقلل التأخير من استهلاك الجهاز للطاقة.

    ```cpp
    delay(1000);
    ```

1. أعد توصيل Wio Terminal بالحاسوب، وحمّل الشيفرة الجديدة كما فعلت من قبل.

1. صِل مراقب المنفذ التسلسلي. ستُعرض قيم الضوء في الطرفية. غطِّ مستشعر الضوء الموجود في الجهة الخلفية من Wio Terminal ثم اكشفه، وستتغير القيم.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 يمكنك العثور على هذه الشيفرة في المجلد [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) المجلد.

😀 نجحت إضافة مستشعر إلى برنامج المصباح الليلي!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->