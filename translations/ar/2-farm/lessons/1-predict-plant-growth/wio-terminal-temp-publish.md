# نشر درجة الحرارة - Wio Terminal

في هذا الجزء من الدرس، ستنشر قيم درجة الحرارة التي يرصدها Wio Terminal عبر MQTT، لكي تُستخدم لاحقًا في حساب GDD.

## نشر درجة الحرارة

بعد قراءة درجة الحرارة، يمكن نشرها عبر MQTT إلى بعض التعليمات البرمجية على «خادم» ستقرأ القيم وتخزنها لتكون جاهزة للاستخدام في حساب GDD. لا تقرأ المتحكمات الدقيقة الوقت من الإنترنت ولا تتبعه بساعة آنية مدمجة تلقائيًا؛ بل يجب برمجة الجهاز للقيام بذلك، على افتراض أن لديه الأجهزة اللازمة.

لتبسيط الأمور في هذا الدرس، لن يُرسل الوقت مع بيانات المستشعر، بل يمكن إضافته لاحقًا بواسطة تعليمات الخادم البرمجية عند استلام الرسائل.

### المهمة

برمج الجهاز لنشر بيانات درجة الحرارة.

1. افتح `temperature-sensor` مشروع Wio Terminal

1. كرّر الخطوات التي نفذتها في الدرس 4 للاتصال بـ MQTT وإرسال بيانات القياس عن بُعد. ستستخدم وسيط Mosquitto العام نفسه.

    الخطوات هي:

    - أضف مكتبات Seeed WiFi وMQTT إلى `.ini` الملف
    - أضف ملف الإعدادات والتعليمات البرمجية للاتصال بشبكة WiFi
    - أضف التعليمات البرمجية للاتصال بوسيط MQTT
    - أضف التعليمات البرمجية لنشر بيانات القياس عن بُعد

    > ⚠️ ارجع إلى [تعليمات الاتصال بـ MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) و [تعليمات إرسال بيانات القياس عن بُعد](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) من الدرس 4 عند الحاجة.

1. تأكد من أن `CLIENT_NAME` في `config.h` يعكس ملف الترويسة هذا المشروع:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. بدلًا من إرسال قيمة الضوء، أرسل قيمة درجة الحرارة المقروءة من مستشعر DHT في خاصية ضمن مستند JSON تُسمى `temperature` وذلك بتغيير الدالة `loop` في `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. ليس من الضروري قراءة قيمة درجة الحرارة كثيرًا؛ فهي لن تتغير كثيرًا خلال فترة قصيرة، لذا اضبط `delay` في `loop` الدالة على 10 دقائق:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 تأخذ الدالة `delay` الوقت بالمللي ثانية، لذا لتسهيل قراءة القيمة، تُمرر نتيجة عملية حسابية. هناك 1,000 مللي ثانية في الثانية و60 ثانية في الدقيقة، لذا 10 × (60 ثانية في الدقيقة) × (1,000 مللي ثانية في الثانية) تعطي تأخيرًا مدته 10 دقائق.

1. حمّل هذا إلى Wio Terminal، واستخدم شاشة العرض التسلسلي لمشاهدة درجة الحرارة أثناء إرسالها إلى وسيط MQTT.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 يمكنك العثور على هذا الرمز في المجلد [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) الموجود بداخله.

😀 لقد نجحت في نشر درجة الحرارة كبيانات قياس عن بُعد من جهازك.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->