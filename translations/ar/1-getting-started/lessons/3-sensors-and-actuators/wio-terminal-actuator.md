# إنشاء ضوء ليلي - Wio Terminal

في هذا الجزء من الدرس، ستضيف مصباح LED إلى Wio Terminal وتستخدمه لإنشاء ضوء ليلي.

## الأجهزة

يحتاج الضوء الليلي الآن إلى مشغّل.

المشغّل هو **مصباح LED**, وهو [صمام ثنائي باعث للضوء](https://wikipedia.org/wiki/Light-emitting_diode) يصدر الضوء عند مرور التيار عبره. هذا مشغّل رقمي له حالتان: التشغيل والإيقاف. يؤدي إرسال القيمة 1 إلى تشغيل مصباح LED، وتؤدي القيمة 0 إلى إيقافه. هذا مشغّل Grove خارجي ويجب توصيله بـ Wio Terminal.

منطق الضوء الليلي بصيغة الشيفرة الكاذبة هو:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### توصيل مصباح LED

يأتي مصباح Grove LED على شكل وحدة تضم مجموعة من مصابيح LED، ما يتيح لك اختيار اللون.

#### مهمة - توصيل مصباح LED

وصّل مصباح LED.

![مصباح Grove LED](../../../../../translated_images/ar/grove-led.6c853be93f473cf2.webp)

1. اختر مصباح LED المفضل لديك وأدخل ساقيه في الفتحتين الموجودتين على وحدة مصباح LED.

    مصابيح LED هي صمامات ثنائية باعثة للضوء، والصمامات الثنائية أجهزة إلكترونية لا تسمح بمرور التيار إلا في اتجاه واحد. وهذا يعني أنه يجب توصيل مصباح LED بالاتجاه الصحيح، وإلا فلن يعمل.

    إحدى ساقي مصباح LED هي الطرف الموجب، والأخرى هي الطرف السالب. مصباح LED ليس دائريًا تمامًا، وهو أكثر تسطحًا قليلًا من أحد جانبيه. الجانب الأكثر تسطحًا قليلًا هو الطرف السالب. عند توصيل مصباح LED بالوحدة، تأكد من توصيل الطرف الموجود بجانب الجانب المستدير بالمقبس المميز **+** بعلامة + على الجزء الخارجي من الوحدة، وتوصيل الجانب الأكثر تسطحًا بالمقبس الأقرب إلى منتصف الوحدة.

1. تحتوي وحدة مصباح LED على قرص دوار يتيح لك التحكم في السطوع. ارفع السطوع إلى أقصى حد للبدء، وذلك بتدوير القرص عكس اتجاه عقارب الساعة إلى أقصى حد باستخدام مفك براغي صغير برأس فيليبس.

1. أدخل أحد طرفي كابل Grove في المقبس الموجود على وحدة مصباح LED. لا يمكن إدخاله إلا باتجاه واحد.

1. بعد فصل Wio Terminal عن الكمبيوتر أو أي مصدر طاقة آخر، وصّل الطرف الآخر من كابل Grove بمقبس Grove الموجود على الجانب الأيمن من Wio Terminal عند النظر إلى الشاشة. هذا هو المقبس الأبعد عن زر الطاقة.

    > 💁 يمكن استخدام مقبس Grove الأيمن مع المستشعرات والمشغلات التناظرية أو الرقمية. أما المقبس الأيسر فهو مخصص لـ I<sup>2</sup>C والمستشعرات والمشغلات الرقمية فقط. وسيتم تناول I<sup>2</sup>C في درس لاحق.

![مصباح Grove LED موصول بالمقبس الأيمن](../../../../../translated_images/ar/wio-led.265a1897e72d7f21.webp)

## برمجة الضوء الليلي

يمكن الآن برمجة الضوء الليلي باستخدام مستشعر الضوء المدمج ومصباح Grove LED.

### مهمة - برمجة الضوء الليلي

برمج الضوء الليلي.

1. افتح في VS Code مشروع الضوء الليلي الذي أنشأته في الجزء السابق من هذه المهمة

1. أضف السطر التالي إلى نهاية دالة `setup` الدالة:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    يضبط هذا السطر المنفذ المستخدم للتواصل مع مصباح LED عبر منفذ Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. أضف الشيفرة التالية مباشرةً قبل `delay` في دالة loop:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    تتحقق هذه الشيفرة من قيمة `light` . إذا كانت أقل من 300، فإنها ترسل قيمة `HIGH` إلى `D0` المنفذ الرقمي. هذه `HIGH` قيمة مقدارها 1، تؤدي إلى تشغيل مصباح LED. وإذا كانت قيمة الضوء أكبر من 300 أو تساويها، تُرسل قيمة `LOW` مقدارها 0 إلى المنفذ، ما يؤدي إلى إيقاف مصباح LED.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. أعِد توصيل Wio Terminal بالكمبيوتر، وحمّل الشيفرة الجديدة كما فعلت من قبل.

1. وصّل Serial Monitor. ستُعرض قيم الضوء في الطرفية.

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

1. غطِّ مستشعر الضوء واكشفه. لاحظ أن مصباح LED سيضيء إذا كان مستوى الضوء 300 أو أقل، وسينطفئ عندما يتجاوز مستوى الضوء 300.

![مصباح LED المتصل بـ Wio يضيء وينطفئ مع تغير مستوى الضوء](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 يمكنك العثور على هذه الشيفرة في مجلد [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 نجح برنامج الضوء الليلي الذي أنشأته!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->