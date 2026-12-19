# التحكم في مصباحك الليلي عبر الإنترنت - Wio Terminal

في هذا الجزء من الدرس، سترسل بيانات القياس عن بُعد بمستويات الإضاءة من Wio Terminal إلى وسيط MQTT.

## تثبيت مكتبات JSON لـ Arduino

من الطرق الشائعة لإرسال الرسائل عبر MQTT استخدام JSON. توجد مكتبة Arduino لـ JSON تجعل قراءة مستندات JSON وكتابتها أسهل.

### المهمة

ثبّت مكتبة Arduino JSON.

1. افتح مشروع المصباح الليلي في VS Code.

1. أضف السطر التالي كسطر إضافي إلى `lib_deps` القائمة في `platformio.ini` الملف:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    يستورد هذا [ArduinoJson](https://arduinojson.org)، وهي مكتبة JSON لـ Arduino.

## نشر بيانات القياس عن بُعد

الخطوة التالية هي إنشاء مستند JSON يتضمن بيانات القياس عن بُعد وإرساله إلى وسيط MQTT.

### المهمة - نشر بيانات القياس عن بُعد

انشر بيانات القياس عن بُعد إلى وسيط MQTT.

1. أضف التعليمات البرمجية التالية إلى أسفل `config.h` الملف لتعريف اسم موضوع بيانات القياس عن بُعد لوسيط MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    إنّ `CLIENT_TELEMETRY_TOPIC` هو الموضوع الذي سينشر الجهاز فيه مستويات الإضاءة.

1. افتح `main.cpp` الملف

1. أضف التوجيه التالي `#include` إلى أعلى الملف:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. أضف التعليمات البرمجية التالية داخل الدالة `loop` ، قبل التعليمة التالية مباشرةً `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    تقرأ هذه التعليمات البرمجية مستوى الإضاءة، وتنشئ مستند JSON باستخدام ArduinoJson يتضمن هذا المستوى. ثم تُسلسَل البيانات إلى سلسلة نصية، وينشرها عميل MQTT على موضوع بيانات القياس عن بُعد.

1. حمّل التعليمات البرمجية إلى Wio Terminal، واستخدم Serial Monitor لمشاهدة مستويات الإضاءة التي تُرسل إلى وسيط MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 يمكنك العثور على هذه التعليمات البرمجية في المجلد [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 لقد أرسلت بيانات القياس عن بُعد من جهازك بنجاح.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->