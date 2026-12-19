# قياس درجة الحرارة - Wio Terminal

في هذا الجزء من الدرس، ستضيف مستشعرًا لدرجة الحرارة إلى Wio Terminal، وستقرأ قيم درجة الحرارة منه.

## الأجهزة

يحتاج Wio Terminal إلى مستشعر لدرجة الحرارة.

المستشعر الذي ستستخدمه هو [مستشعر الرطوبة ودرجة الحرارة DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)، وهو يجمع مستشعرين في حزمة واحدة. يحظى هذا النوع بشعبية كبيرة، إذ تتوفر تجاريًا مستشعرات عديدة تجمع بين درجة الحرارة والرطوبة وأحيانًا الضغط الجوي. ومكوّن مستشعر درجة الحرارة هو مقاوم حراري ذو معامل درجة حرارة سالب (NTC) ، أي مقاوم حراري تنخفض مقاومته مع ارتفاع درجة الحرارة.

هذا مستشعر رقمي، لذا يحتوي على محول ADC مدمج لإنشاء إشارة رقمية تتضمن بيانات درجة الحرارة والرطوبة التي يستطيع المتحكم الدقيق قراءتها.

### توصيل مستشعر درجة الحرارة

يمكن توصيل مستشعر درجة الحرارة Grove بمنفذ Wio Terminal الرقمي.

#### المهمة - توصيل مستشعر درجة الحرارة

وصّل مستشعر درجة الحرارة.

![مستشعر درجة حرارة Grove](../../../../../translated_images/ar/grove-dht11.07f8eafceee17004.webp)

1. أدخل أحد طرفي كابل Grove في المقبس الموجود على مستشعر الرطوبة ودرجة الحرارة. لا يمكن إدخاله إلا باتجاه واحد.

1. مع فصل Wio Terminal عن الكمبيوتر أو أي مصدر طاقة آخر، وصّل الطرف الآخر من كابل Grove بمقبس Grove الموجود على الجانب الأيمن من Wio Terminal عند النظر إلى الشاشة. هذا هو المقبس الأبعد عن زر التشغيل.

![مستشعر درجة حرارة Grove موصول بالمقبس الأيمن](../../../../../translated_images/ar/wio-temperature-sensor.2934928f38c7f79a.webp)

## برمجة مستشعر درجة الحرارة

يمكن الآن برمجة Wio Terminal لاستخدام مستشعر درجة الحرارة المتصل به.

### المهمة: برمجة مستشعر درجة الحرارة

برمج الجهاز.

1. أنشئ مشروع Wio Terminal جديدًا باستخدام PlatformIO. سمِّ هذا المشروع `temperature-sensor`. أضف التعليمات البرمجية في `setup` الدالة لتهيئة المنفذ التسلسلي.

    > ⚠️ يمكنك الرجوع إلى [تعليمات إنشاء مشروع PlatformIO في المشروع 1، الدرس 1 عند الحاجة](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. أضف اعتمادًا لمكتبة مستشعر الرطوبة ودرجة الحرارة Seeed Grove إلى ملف `platformio.ini` المشروع:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ يمكنك الرجوع إلى [تعليمات إضافة المكتبات إلى مشروع PlatformIO في المشروع 1، الدرس 4 عند الحاجة](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. أضف التوجيهات التالية `#include` إلى أعلى الملف، أسفل التوجيهات الموجودة `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    يستورد هذا الملفات اللازمة للتفاعل مع المستشعر. أما ملف `DHT.h` الرأس فيحتوي على التعليمات البرمجية الخاصة بالمستشعر نفسه، كما أن إضافة ملف الرأس `SPI.h` تضمن ربط التعليمات البرمجية اللازمة للتواصل مع المستشعر عند تجميع التطبيق.

1. قبل الدالة`setup` ، عرّف مستشعر DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    يعرّف هذا مثيلًا من الفئة `DHT` التي تدير مستشعر **D**igital **H**umidity و **T**emperature. وهو متصل بالمنفذ `D0`، أي مقبس Grove الموجود على الجانب الأيمن من Wio Terminal. وتحدد المعلمة الثانية للمقطع البرمجي نوع المستشعر المستخدم، وهو *DHT11* - وتدعم المكتبة التي تستخدمها أنواعًا أخرى من هذا المستشعر.

1. في الدالة `setup` ، أضف التعليمات البرمجية لإعداد الاتصال التسلسلي:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. في نهاية الدالة `setup` ، بعد آخر `delay`، أضف استدعاءً لبدء تشغيل مستشعر DHT:

    ```cpp
    dht.begin();
    ```

1. في الدالة `loop` ، أضف التعليمات البرمجية لاستدعاء المستشعر وطباعة درجة الحرارة إلى المنفذ التسلسلي:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    يعرّف هذا المقطع البرمجي مصفوفة فارغة تتكون من عددين عشريين، ويمررها إلى استدعاء `readTempAndHumidity` على مثيل `DHT` . يملأ هذا الاستدعاء المصفوفة بقيمتين؛ إذ توضع الرطوبة في العنصر رقم 0 من المصفوفة (تذكّر أن المصفوفات في C++ تبدأ فهارسها من 0، لذا فإن العنصر رقم 0 هو العنصر «الأول» في المصفوفة)، وتوضع درجة الحرارة في العنصر رقم 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. أنشئ التعليمات البرمجية وارفعها إلى Wio Terminal.

    > ⚠️ يمكنك الرجوع إلى [تعليمات إنشاء مشروع PlatformIO في المشروع 1، الدرس 1 عند الحاجة](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. بعد رفع التعليمات البرمجية، يمكنك مراقبة درجة الحرارة باستخدام الشاشة التسلسلية:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 يمكنك العثور على هذه التعليمات البرمجية في المجلد [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 نجح برنامج مستشعر درجة الحرارة!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->