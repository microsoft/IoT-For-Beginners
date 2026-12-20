# فك ترميز بيانات GPS - Wio Terminal

في هذا الجزء من الدرس، ستفك ترميز رسائل NMEA التي يقرأها Wio Terminal من مستشعر GPS، وتستخرج خطي العرض والطول.

## فك ترميز بيانات GPS

بعد قراءة بيانات NMEA الأولية من المنفذ التسلسلي، يمكن فك ترميزها باستخدام مكتبة NMEA مفتوحة المصدر.

### المهمة - فك ترميز بيانات GPS

برمج الجهاز لفك ترميز بيانات GPS.

1. افتح `gps-sensor` مشروع التطبيق إذا لم يكن مفتوحًا بالفعل

1. أضف اعتمادًا لمكتبة [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) إلى ملف المشروع `platformio.ini` تحتوي هذه المكتبة على شيفرة لفك ترميز بيانات NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. في `main.cpp`، أضف توجيه تضمين لمكتبة TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. أسفل التصريح عن `Serial3`، صرّح عن كائن TinyGPSPlus لمعالجة جمل NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. غيّر محتويات الدالة `printGPSData` إلى ما يلي:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    تقرأ هذه الشيفرة الحرف التالي من منفذ UART التسلسلي إلى `gps` مفكك ترميز NMEA. بعد كل حرف، ستتحقق الشيفرة مما إذا كان مفكك الترميز قد قرأ جملة صالحة، ثم تتحقق مما إذا كان قد قرأ موقعًا صالحًا. إذا كان الموقع صالحًا، فسترسله إلى الشاشة التسلسلية، إلى جانب عدد الأقمار الصناعية التي أسهمت في تحديد هذا الموقع.

1. أنشئ الشيفرة وارفعها إلى Wio Terminal.

1. بعد رفعها، يمكنك مراقبة بيانات موقع GPS باستخدام الشاشة التسلسلية.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 يمكنك العثور على هذه الشيفرة في مجلد [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) .

😀 نجح برنامج مستشعر GPS لديك في فك ترميز البيانات!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->