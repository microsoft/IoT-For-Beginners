# تصنيف صورة باستخدام مُصنِّف صور قائم على IoT Edge - Wio Terminal

في هذا الجزء من الدرس، ستستخدم مُصنِّف الصور الذي يعمل على جهاز IoT Edge.

## استخدام مُصنِّف IoT Edge

يمكن إعادة توجيه جهاز IoT لاستخدام مُصنِّف الصور على IoT Edge. عنوان URL لمُصنِّف الصور هو `http://<IP address or name>/image`، مع استبدال `<IP address or name>` بعنوان IP أو اسم المضيف للكمبيوتر الذي يشغّل IoT Edge.

### المهمة - استخدام مُصنِّف IoT Edge

1. افتح `fruit-quality-detector` مشروع التطبيق إذا لم يكن مفتوحًا بالفعل.

1. يعمل مُصنِّف الصور كواجهة REST API باستخدام HTTP، وليس HTTPS، لذا يجب أن يستخدم الاستدعاء عميل WiFi يعمل مع استدعاءات HTTP فقط. وهذا يعني أن الشهادة غير مطلوبة. احذف `CERTIFICATE` من ملف `config.h` .

1. يجب تحديث عنوان URL للتنبؤ في ملف `config.h` إلى عنوان URL الجديد. يمكنك أيضًا حذف `PREDICTION_KEY` لأنه غير مطلوب.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    استبدل `<URL>` بعنوان URL الخاص بالمُصنِّف.

1. في ملف `main.cpp`غيّر توجيه التضمين الخاص بـ WiFi Client Secure لاستيراد إصدار HTTP القياسي:

    ```cpp
    #include <WiFiClient.h>
    ```

1. غيّر تعريف `WiFiClient` ليكون إصدار HTTP:

    ```cpp
    WiFiClient client;
    ```

1. حدّد السطر الذي يضبط الشهادة على عميل WiFi. أزل السطر `client.setCACert(CERTIFICATE);` من الدالة `connectWiFi` .

1. في الدالة `classifyImage` أزل السطر `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` الذي يضبط مفتاح التنبؤ في الترويسة.

1. حمّل التعليمات البرمجية وشغّلها. وجّه الكاميرا نحو بعض الفاكهة واضغط على الزر C. سترى الناتج في شاشة المراقبة التسلسلية:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 يمكنك العثور على هذا الرمز في المجلد [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) المجلد.

😀 لقد نجح برنامج تصنيف جودة الفاكهة الخاص بك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->