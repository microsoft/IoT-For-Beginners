# تحكّم في مصباحك الليلي عبر الإنترنت - عتاد إنترنت الأشياء الافتراضي وRaspberry Pi

في هذا الجزء من الدرس، سترسل بيانات القياس عن بُعد لمستويات الضوء من Raspberry Pi أو جهاز إنترنت الأشياء الافتراضي إلى وسيط MQTT.

## نشر بيانات القياس عن بُعد

الخطوة التالية هي إنشاء مستند JSON يتضمن بيانات القياس عن بُعد وإرساله إلى وسيط MQTT.

### المهمة

انشر بيانات القياس عن بُعد إلى وسيط MQTT.

1. افتح مشروع المصباح الليلي في VS Code.

1. إذا كنت تستخدم جهاز إنترنت الأشياء الافتراضي، فتأكد من تشغيل الطرفية في البيئة الافتراضية. أما إذا كنت تستخدم Raspberry Pi، فلن تستخدم بيئة افتراضية.

1. أضف الاستيراد التالي إلى أعلى ملف `app.py` ملف:

    ```python
    import json
    ```

    إنّ `json` مكتبة تُستخدم لترميز بيانات القياس عن بُعد في مستند JSON.

1. أضف ما يلي بعد `client_name` التصريح:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    يمثّل `client_telemetry_topic` موضوع MQTT الذي سينشر الجهاز عليه مستويات الضوء.

1. استبدل محتويات حلقة `while True:` في نهاية الملف بما يلي:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    تجمع هذه التعليمات البرمجية مستوى الضوء في مستند JSON وتنشره إلى وسيط MQTT. ثم تنتظر لتقليل معدل إرسال الرسائل.

1. شغّل التعليمات البرمجية بالطريقة نفسها التي شغّلت بها التعليمات البرمجية في الجزء السابق من المهمة. إذا كنت تستخدم جهاز إنترنت الأشياء الافتراضي، فتأكد من تشغيل تطبيق CounterFit وإنشاء مستشعر الضوء ومصباح LED على المنافذ الصحيحة.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 يمكنك العثور على هذه التعليمات البرمجية في المجلد [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) أو في المجلد [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 لقد أرسلت بنجاح بيانات القياس عن بُعد من جهازك.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->