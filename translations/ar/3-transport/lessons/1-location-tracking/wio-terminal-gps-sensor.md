# قراءة بيانات GPS - Wio Terminal

في هذا الجزء من الدرس، ستضيف مستشعر GPS إلى Wio Terminal، وتقرأ القيم الصادرة عنه.

## الأجهزة

يحتاج Wio Terminal إلى مستشعر GPS.

المستشعر الذي ستستخدمه هو [مستشعر Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). يمكن لهذا المستشعر الاتصال بأنظمة GPS متعددة للحصول على تحديد موقع سريع ودقيق. يتكوّن المستشعر من جزأين: المكوّنات الإلكترونية الأساسية للمستشعر وهوائي خارجي متصل بها بسلك رفيع لالتقاط موجات الراديو الصادرة عن الأقمار الصناعية.

هذا مستشعر UART، لذا يرسل بيانات GPS عبر UART.

### توصيل مستشعر GPS

يمكن توصيل مستشعر Grove GPS بـ Wio Terminal.

#### مهمة - توصيل مستشعر GPS

وصّل مستشعر GPS.

![مستشعر Grove GPS](../../../../../translated_images/ar/grove-gps-sensor.247943bf69b03f0d.webp)

1. أدخل أحد طرفي كابل Grove في المقبس الموجود على مستشعر GPS. لا يمكن إدخاله إلا باتجاه واحد.

1. بعد فصل Wio Terminal عن الكمبيوتر أو أي مصدر طاقة آخر، وصّل الطرف الآخر من كابل Grove بمقبس Grove الموجود على الجانب الأيسر من Wio Terminal عند النظر إلى الشاشة. هذا هو المقبس الأقرب إلى زر الطاقة.

    ![مستشعر Grove GPS موصول بالمقبس الأيسر](../../../../../translated_images/ar/wio-gps-sensor.19fd52b81ce58095.webp)

1. ضع مستشعر GPS بحيث يكون الهوائي المتصل به مكشوفًا للسماء، ويفضّل بجوار نافذة مفتوحة أو في الخارج. يسهل الحصول على إشارة أوضح عندما لا يكون هناك ما يعترض طريق الهوائي.

1. يمكنك الآن توصيل Wio Terminal بالكمبيوتر.

1. يحتوي مستشعر GPS على مصباحي LED: أزرق يومض عند إرسال البيانات، وأخضر يومض كل ثانية عند استقبال البيانات من الأقمار الصناعية. تأكد من أن المصباح الأزرق يومض عند تشغيل Wio Terminal. سيومض المصباح الأخضر بعد بضع دقائق؛ وإن لم يحدث ذلك، فقد تحتاج إلى تغيير موضع الهوائي.

## برمجة مستشعر GPS

يمكن الآن برمجة Wio Terminal لاستخدام مستشعر GPS المتصل به.

### مهمة - برمجة مستشعر GPS

برمج الجهاز.

1. أنشئ مشروعًا جديدًا تمامًا لـ Wio Terminal باستخدام PlatformIO. سمِّ هذا المشروع `gps-sensor`. أضف تعليمات برمجية في الدالة `setup` لتهيئة المنفذ التسلسلي.

1. أضف توجيه التضمين التالي إلى أعلى الملف `main.cpp` . يضمّن هذا ملف ترويسة يحتوي على دوال لتهيئة منفذ Grove الأيسر لاستخدام UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. أضف أسفل ذلك سطر التعليمات البرمجية التالي للإعلان عن اتصال منفذ تسلسلي بمنفذ UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. عليك إضافة بعض التعليمات البرمجية لإعادة توجيه بعض معالجات الإشارات الداخلية إلى هذا المنفذ التسلسلي. أضف التعليمات البرمجية التالية أسفل التصريح `Serial3` :

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. في الدالة `setup` أدناه، حيث تتم تهيئة المنفذ `Serial` ، هيّئ منفذ UART التسلسلي باستخدام التعليمات البرمجية التالية:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. أسفل هذه التعليمات البرمجية في الدالة `setup` ، أضف التعليمات البرمجية التالية لتوصيل دبوس Grove بالمنفذ التسلسلي:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. أضف الدالة التالية قبل الدالة `loop` لإرسال بيانات GPS إلى الشاشة التسلسلية:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. في الدالة `loop` ، أضف التعليمات البرمجية التالية للقراءة من منفذ UART التسلسلي وطباعة المخرجات على الشاشة التسلسلية:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    تقرأ هذه التعليمات البرمجية من منفذ UART التسلسلي. تقرأ الدالة `readStringUntil` حتى الوصول إلى محرف إنهاء، وهو في هذه الحالة محرف السطر الجديد. وهذا يقرأ جملة NMEA كاملة (تنتهي جمل NMEA بمحرف السطر الجديد). وطالما أمكن قراءة البيانات من منفذ UART التسلسلي، تُقرأ البيانات وتُرسل إلى الشاشة التسلسلية عبر الدالة `printGPSData` . وعندما لا يعود بالإمكان قراءة مزيد من البيانات، تؤخر الدالة `loop` التنفيذ لمدة ثانية واحدة ((1,000ms)).

1. أنشئ التعليمات البرمجية وارفعها إلى Wio Terminal.

1. بعد رفعها، يمكنك مراقبة بيانات GPS باستخدام الشاشة التسلسلية.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 يمكنك العثور على هذه التعليمات البرمجية في المجلد [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 نجح برنامج مستشعر GPS الخاص بك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->