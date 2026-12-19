# أضف التحكم اليدوي بالمرحل

## التعليمات

يمكن تشغيل التعليمات البرمجية عديمة الخوادم بطرق عديدة ومختلفة، بما في ذلك طلبات HTTP. يمكنك استخدام مشغّلات HTTP لإضافة تجاوز يدوي للتحكم بالمرحل، ما يتيح لشخص ما تشغيل المرحل أو إيقافه عبر طلب ويب.

في هذا التكليف، عليك إضافة مشغّلي HTTP إلى تطبيق Functions App لتشغيل المرحل وإيقافه، مع إعادة استخدام ما تعلمته في هذا الدرس لإرسال أوامر إلى الجهاز.

بعض التلميحات:

* يمكنك إضافة مشغّل HTTP إلى تطبيق Functions App الحالي باستخدام الأمر التالي:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    استبدل `<trigger name>` باسم مشغّل HTTP. استخدم اسمًا مثل `relay_on` و `relay_off`

* يمكن أن يتضمن مشغّلو HTTP التحكم في الوصول. افتراضيًا، يتطلب تشغيل الدالة تمرير مفتاح API خاص بها مع عنوان URL. في هذا التكليف، يمكنك إزالة هذا القيد حتى يتمكن أي شخص من تشغيل الدالة. للقيام بذلك، حدّث إعداد `authLevel` في ملف `function.json` لمشغّلات HTTP إلى ما يلي:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 يمكنك قراءة المزيد حول التحكم في الوصول هذا في [وثائق مفاتيح الوصول إلى الدوال](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* تدعم مشغّلات HTTP افتراضيًا طلبات GET وPOST. وهذا يعني أنه يمكنك استدعاءها باستخدام متصفح الويب؛ فمتصفحات الويب ترسل طلبات GET.

    عند تشغيل تطبيق Functions App محليًا، سيظهر لك عنوان URL للمشغّل:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    ألصق عنوان URL في متصفحك واضغط على `return`، أو `Ctrl+click` (`Cmd+click` على macOS) الرابط في نافذة الطرفية في VS Code لفتحه في متصفحك الافتراضي. سيؤدي ذلك إلى تشغيل المشغّل.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* عند نشر تطبيق Functions App، سيكون عنوان URL لمشغّل HTTP كما يلي:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    حيث `<functions app name>` هو اسم تطبيق Functions App، و `<trigger name>` هو اسم المشغّل.

## معايير التقييم

| المعايير | ممتاز | مقبول | يحتاج إلى تحسين |
| -------- | --------- | -------- | ----------------- |
| إنشاء مشغّلات HTTP | أنشأ مشغّلين لتشغيل المرحل وإيقافه، بأسماء مناسبة | أنشأ مشغّلًا واحدًا باسم مناسب | لم يتمكن من إنشاء أي مشغّلات |
| التحكم بالمرحل من مشغّلات HTTP | تمكن من توصيل كلا المشغّلين بـ IoT Hub والتحكم بالمرحل على النحو المناسب | تمكن من توصيل أحد المشغّلين بـ IoT Hub والتحكم بالمرحل على النحو المناسب | لم يتمكن من توصيل المشغّلات بـ IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->