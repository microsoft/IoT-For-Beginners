# انقل منطق تطبيقك إلى السحابة

![نظرة عامة على هذا الدرس في رسم توضيحي](../../../../../translated_images/ar/lesson-9.dfe99c8e891f48e1.webp)

> رسم توضيحي من إعداد [نيتيا ناراسيمهان](https://github.com/nitya). انقر على الصورة لعرض نسخة أكبر.


تم تدريس هذا الدرس ضمن [السلسلة الثانية من مشروع إنترنت الأشياء للمبتدئين - الزراعة الرقمية](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) من [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![تحكّم في جهاز إنترنت الأشياء باستخدام تعليمات برمجية بلا خادم](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## اختبار ما قبل الدرس

[اختبار ما قبل الدرس](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## مقدمة

في الدرس السابق، تعلمت كيفية توصيل نظام مراقبة رطوبة تربة النباتات والتحكم بالمرحل بخدمة إنترنت الأشياء المستندة إلى السحابة. والخطوة التالية هي نقل التعليمات البرمجية على الخادم التي تتحكم في توقيت المرحل إلى السحابة. في هذا الدرس، ستتعلم كيفية القيام بذلك باستخدام الدوال بلا خادم.

سنتناول في هذا الدرس:

* [ما المقصود بالحوسبة بلا خادم؟](#what-is-serverless)
* [إنشاء تطبيق بلا خادم](#create-a-serverless-application)
* [إنشاء مشغّل أحداث لـ IoT Hub](#create-an-iot-hub-event-trigger)
* [إرسال طلبات الأسلوب المباشر من تعليمات برمجية بلا خادم](#send-direct-method-requests-from-serverless-code)
* [نشر التعليمات البرمجية بلا خادم إلى السحابة](#deploy-your-serverless-code-to-the-cloud)

## ما المقصود بالحوسبة بلا خادم؟

تتضمن الحوسبة بلا خادم إنشاء كتل صغيرة من التعليمات البرمجية تُشغّل في السحابة استجابةً لأنواع مختلفة من الأحداث. عند وقوع الحدث، تُشغّل تعليماتك البرمجية وتُمرر إليها بيانات عن الحدث. ويمكن أن تنتج هذه الأحداث عن أشياء كثيرة، منها طلبات الويب، والرسائل الموضوعة في قائمة انتظار، والتغييرات على البيانات في قاعدة بيانات، أو الرسائل التي ترسلها أجهزة إنترنت الأشياء إلى خدمة إنترنت الأشياء.

![إرسال الأحداث من خدمة إنترنت الأشياء إلى خدمة بلا خادم، حيث تعالجها وظائف متعددة تعمل في الوقت نفسه](../../../../../translated_images/ar/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 إذا سبق لك استخدام مشغّلات قواعد البيانات، فيمكنك اعتبار هذا الأمر مماثلًا لها: تُشغّل التعليمات البرمجية بحدث مثل إدراج صف.

![عند إرسال العديد من الأحداث في الوقت نفسه، تتوسع خدمة بلا خادم لمعالجتها جميعًا في الوقت نفسه](../../../../../translated_images/ar/serverless-scaling.f8c769adf0413fd1.webp)

لا تُشغّل تعليماتك البرمجية إلا عند وقوع الحدث؛ فلا شيء يُبقيها قيد التشغيل في الأوقات الأخرى. يقع الحدث، ثم تُحمّل تعليماتك البرمجية وتُشغّل. وهذا يجعل التوسع في الحوسبة بلا خادم سهلًا جدًا؛ فإذا وقعت أحداث كثيرة في الوقت نفسه، يمكن لموفر الخدمة السحابية تشغيل وظيفتك بالعدد الذي تحتاج إليه من المرات في الوقت نفسه، عبر أي خوادم متاحة لديه. ومن سلبيات ذلك أنك إذا احتجت إلى مشاركة المعلومات بين الأحداث، فعليك حفظها في مكان ما مثل قاعدة بيانات بدلًا من تخزينها في الذاكرة.

تُكتب تعليماتك البرمجية على هيئة وظيفة تتلقى تفاصيل الحدث كمعامل. ويمكنك استخدام مجموعة كبيرة من لغات البرمجة لكتابة هذه الوظائف بلا خادم.

> 🎓 تُعرف الحوسبة بلا خادم أيضًا باسم الوظائف كخدمة (FaaS) لأن كل مشغّل حدث يُنفّذ على هيئة وظيفة في التعليمات البرمجية.

على الرغم من الاسم، تستخدم الحوسبة بلا خادم الخوادم فعلًا. ويرجع سبب التسمية إلى أنك، بصفتك مطورًا، لا تحتاج إلى الاهتمام بالخوادم اللازمة لتشغيل تعليماتك البرمجية؛ فكل ما يهمك هو تشغيلها استجابةً لحدث. ويوفر موفر الخدمة السحابية بيئة *تشغيل* بلا خادم تدير تخصيص الخوادم والشبكات والتخزين ووحدة المعالجة المركزية والذاكرة وكل ما يلزم لتشغيل تعليماتك البرمجية. ويعني هذا النموذج أنك لا تدفع مقابل كل خادم في الخدمة، إذ لا يوجد خادم محدد. بل تدفع مقابل مدة تشغيل تعليماتك البرمجية ومقدار الذاكرة المستخدمة.

> 💰 تُعد الحوسبة بلا خادم من أقل الطرق تكلفةً لتشغيل التعليمات البرمجية في السحابة. فعلى سبيل المثال، يتيح أحد موفري الخدمات السحابية، وقت كتابة هذا النص، تشغيل جميع وظائفك بلا خادم مليون مرة إجمالًا في الشهر قبل بدء احتساب الرسوم، وبعدها يتقاضى$0.20 دولارًا أمريكيًا عن كل مليون عملية تشغيل. وعندما لا تعمل تعليماتك البرمجية، لا تدفع شيئًا.

بصفتك مطورًا لإنترنت الأشياء، يُعد نموذج الحوسبة بلا خادم مثاليًا. يمكنك كتابة وظيفة تُستدعى استجابةً للرسائل المرسلة من أي جهاز إنترنت أشياء متصل بخدمة إنترنت الأشياء المستضافة على السحابة. وستتعامل تعليماتك البرمجية مع جميع الرسائل المرسلة، لكنها لن تعمل إلا عند الحاجة.

✅ ألقِ نظرة على التعليمات البرمجية التي كتبتها على الخادم للاستماع إلى الرسائل عبر MQTT. كيف يمكن تشغيلها في السحابة باستخدام الحوسبة بلا خادم؟ وكيف تعتقد أن التعليمات البرمجية قد تتغير لدعم الحوسبة بلا خادم؟

> 💁 يمتد نموذج الحوسبة بلا خادم إلى خدمات سحابية أخرى، إضافةً إلى تشغيل التعليمات البرمجية. فمثلًا، تتوفر قواعد بيانات بلا خادم في السحابة بنموذج تسعير بلا خادم، حيث تدفع مقابل كل طلب يُنفّذ على قاعدة البيانات، مثل الاستعلام أو الإدراج، وعادةً ما يعتمد السعر على مقدار العمل اللازم لتنفيذ الطلب. فعلى سبيل المثال، يكون تحديد صف واحد باستخدام مفتاح أساسي أقل تكلفةً من عملية معقدة تربط جداول كثيرة وتُرجع آلاف الصفوف.

## إنشاء تطبيق بلا خادم

تُسمى خدمة الحوسبة بلا خادم من Microsoft باسم Azure Functions.

![شعار Azure Functions](../../../../../translated_images/ar/azure-functions-logo.1cfc8e3204c9c44a.webp)

يقدم الفيديو القصير أدناه لمحة عامة عن Azure Functions

[![فيديو لمحة عامة عن Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 انقر على الصورة أعلاه لمشاهدة فيديو

✅ خصص بعض الوقت للاطلاع على لمحة Azure Functions وقراءتها في [وثائق Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

لكتابة Azure Functions، ابدأ بتطبيق Azure Functions بلغة من اختيارك. تدعم Azure Functions افتراضيًا Python وJavaScript وTypeScript وC#, F#, Java وPowershell. في هذا الدرس، ستتعلم كيفية كتابة تطبيق Azure Functions بلغة Python.

> 💁 تدعم Azure Functions أيضًا معالجات مخصصة، لذا يمكنك كتابة وظائفك بأي لغة تدعم طلبات HTTP، بما في ذلك اللغات القديمة مثل COBOL.

تتألف تطبيقات Functions من مشغّل واحد أو أكثر *لـ* تستجيب للأحداث. يمكنك وضع عدة مشغّلات داخل تطبيق Functions واحد، تتشارك جميعها الإعدادات نفسها. فمثلًا، يمكنك تضمين تفاصيل الاتصال بـ IoT Hub في ملف إعدادات تطبيق Functions، ويمكن لجميع الوظائف في التطبيق استخدام هذه التفاصيل للاتصال والاستماع إلى الأحداث.

### المهمة - تثبيت أدوات Azure Functions

> وقت كتابة هذا النص، لا تعمل أدوات تعليمات Azure Functions البرمجية بالكامل على أجهزة Apple Silicon مع مشاريع Python. ستحتاج إلى استخدام جهاز Mac بمعالج Intel أو كمبيوتر Windows أو كمبيوتر Linux.

من الميزات الرائعة في Azure Functions إمكانية تشغيلها محليًا. إذ يمكن تشغيل بيئة التشغيل نفسها المستخدمة في السحابة على جهاز الكمبيوتر، ما يتيح لك كتابة تعليمات برمجية تستجيب لرسائل إنترنت الأشياء وتشغيلها محليًا. بل يمكنك أيضًا تصحيح أخطاء تعليماتك البرمجية أثناء معالجة الأحداث. وما إن تصبح راضيًا عن تعليماتك البرمجية، يمكنك نشرها إلى السحابة.

تتوفر أدوات Azure Functions كواجهة سطر أوامر (CLI)، وتُعرف باسم Azure Functions Core Tools.

1. ثبّت أدوات Azure Functions Core Tools باتباع التعليمات الواردة في [وثائق Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. ثبّت إضافة Azure Functions لـ VS Code. توفر هذه الإضافة دعمًا لإنشاء وظائف Azure وتصحيح أخطائها ونشرها. راجع [وثائق إضافة Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) للاطلاع على تعليمات تثبيت هذه الإضافة في VS Code.

عند نشر تطبيق Azure Functions إلى السحابة، يحتاج إلى استخدام قدر صغير من التخزين السحابي لحفظ أشياء مثل ملفات التطبيق وملفات السجل. وعند تشغيل تطبيق Functions محليًا، يظل عليك الاتصال بمساحة تخزين سحابية، لكن بدلًا من استخدام التخزين السحابي الفعلي، يمكنك استخدام محاكي تخزين يُسمى [Azurite](https://github.com/Azure/Azurite). يعمل هذا المحاكي محليًا، لكنه يتصرف مثل التخزين السحابي.

> 🎓 في Azure، تستخدم Azure Functions مساحة تخزين تسمى Azure Storage Account. ويمكن لهذه الحسابات تخزين الملفات والكائنات الثنائية كبيرة الحجم والبيانات في الجداول أو البيانات في قوائم الانتظار. ويمكنك مشاركة حساب تخزين واحد بين تطبيقات متعددة، مثل تطبيق Functions وتطبيق ويب.

1. Azurite تطبيق Node.js، لذا ستحتاج إلى تثبيت Node.js. يمكنك العثور على تعليمات التنزيل والتثبيت على [موقع Node.js](https://nodejs.org/). وإذا كنت تستخدم جهاز Mac، فيمكنك أيضًا تثبيته باستخدام [Homebrew](https://formulae.brew.sh/formula/node).

1. ثبّت Azurite باستخدام الأمر التالي (`npm` أداة تُثبّت عند تثبيت Node.js):

    ```sh
    npm install -g azurite
    ```

1. أنشئ مجلدًا باسم `azurite` ليستخدمه Azurite لتخزين البيانات:

    ```sh
    mkdir azurite
    ```

1. شغّل Azurite، مع تمرير هذا المجلد الجديد إليه:

    ```sh
    azurite --location azurite
    ```

    سيبدأ تشغيل محاكي التخزين Azurite ويصبح جاهزًا للاتصال به من بيئة تشغيل Functions المحلية.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### المهمة - إنشاء مشروع Azure Functions

يمكن استخدام واجهة سطر أوامر Azure Functions لإنشاء تطبيق Functions جديد.

1. أنشئ مجلدًا لتطبيق Functions وانتقل إليه. سمّه `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. أنشئ بيئة Python افتراضية داخل هذا المجلد:

    ```sh
    python3 -m venv .venv
    ```

1. فعّل البيئة الافتراضية:

    * في Windows:
        * إذا كنت تستخدم موجه الأوامر، أو موجه الأوامر من خلال Windows Terminal، فشغّل:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * إذا كنت تستخدم PowerShell، فشغّل:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * في macOS أو Linux، شغّل:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 شغّل هذه الأوامر من الموقع نفسه الذي شغّلت منه الأمر لإنشاء البيئة الافتراضية. لن تحتاج مطلقًا إلى الانتقال إلى المجلد `.venv` ؛ بل شغّل دائمًا أمر التفعيل وأي أوامر لتثبيت الحزم أو تشغيل التعليمات البرمجية من المجلد الذي كنت فيه عند إنشاء البيئة الافتراضية.

1. شغّل الأمر التالي لإنشاء تطبيق Functions في هذا المجلد:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    سينشئ هذا الأمر ثلاثة ملفات داخل المجلد الحالي:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. يحتوي ملف `local.settings.json` على إعداد لحساب التخزين الذي سيستخدمه تطبيق Functions. تكون قيمة هذا الإعداد فارغة افتراضيًا، لذا يجب تعيينها. للاتصال بمحاكي التخزين المحلي Azurite، عيّن هذه القيمة كما يلي:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. ثبّت حزم Pip اللازمة باستخدام ملف المتطلبات:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 يجب أن تكون حزم Pip المطلوبة موجودة في هذا الملف، حتى تتمكن بيئة التشغيل من تثبيت الحزم الصحيحة عند نشر تطبيق Functions إلى السحابة.

1. للتحقق من أن كل شيء يعمل بشكل صحيح، يمكنك تشغيل بيئة تشغيل Functions. شغّل الأمر التالي للقيام بذلك:

    ```sh
    func start
    ```

    سترى بدء تشغيل بيئة التشغيل وإفادتها بأنها لم تعثر على أي وظائف مهام (ذات مشغّلات).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ إذا ظهر إشعار جدار الحماية، فامنح الإذن لـ `func` لأن التطبيق يحتاج إلى القدرة على القراءة والكتابة على شبكتك.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > يمكنك تجاهل هذه التحذيرات ما دام تطبيق Functions يبدأ تشغيله بشكل صحيح ويعرض الوظائف قيد التشغيل. وكما ورد في [هذا السؤال في Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) فيمكن تجاهلها.

1. أوقف تطبيق Functions بالضغط على `ctrl+c`.

1. افتح المجلد الحالي في VS Code، إما بفتح VS Code ثم فتح هذا المجلد، أو بتشغيل الأمر التالي:

    ```sh
    code .
    ```

    سيتعرف VS Code على مشروع Functions ويعرض إشعارًا يقول:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![الإشعار](../../../../../translated_images/ar/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. تأكد من تشغيل البيئة الافتراضية لـ Python في طرفية VS Code. أوقفها ثم أعد تشغيلها إذا لزم الأمر.

## إنشاء مشغّل أحداث لـ IoT Hub

تطبيق Functions هو هيكل التعليمات البرمجية عديمة الخوادم. للاستجابة لأحداث IoT Hub، يمكنك إضافة مشغّل IoT Hub إلى هذا التطبيق. يحتاج هذا المشغّل إلى الاتصال بتدفّق الرسائل المرسلة إلى IoT Hub والاستجابة لها. للحصول على تدفّق الرسائل هذا، يحتاج المشغّل إلى الاتصال بـ *نقطة النهاية المتوافقة مع Event Hub*.

يعتمد IoT Hub على خدمة Azure أخرى تُسمى Azure Event Hubs. تتيح لك Event Hubs إرسال الرسائل واستقبالها، ويوسّع IoT Hub هذه الإمكانية لإضافة ميزات لأجهزة IoT. طريقة الاتصال لقراءة الرسائل من IoT Hub هي نفسها المستخدمة عند استعمال Event Hubs.

✅ ابحث عن المزيد: اقرأ نظرة عامة على Event Hubs في [وثائق Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). كيف تقارن الميزات الأساسية بميزات IoT Hub؟

لكي يتصل جهاز IoT بـ IoT Hub، عليه استخدام مفتاح سري يضمن عدم اتصال سوى الأجهزة المسموح بها. وينطبق الأمر نفسه عند الاتصال لقراءة الرسائل؛ إذ يحتاج التعليم البرمجي إلى سلسلة اتصال تتضمن مفتاحًا سريًا، بالإضافة إلى تفاصيل IoT Hub.

> 💁 تتضمن سلسلة الاتصال الافتراضية التي تحصل عليها أذونات **iothubowner** ، ما يمنح أي تعليمات برمجية تستخدمها أذونات كاملة على IoT Hub. من الأفضل الاتصال بأدنى مستوى من الأذونات المطلوبة. وسنتناول هذا في الدرس التالي.

بعد اتصال المشغّل، سيُستدعى التعليم البرمجي داخل الدالة مع كل رسالة تُرسل إلى IoT Hub، بصرف النظر عن الجهاز الذي أرسلها. وستُمرر الرسالة إلى المشغّل كمعلمة.

### المهمة - الحصول على سلسلة اتصال نقطة النهاية المتوافقة مع Event Hub

1. شغّل الأمر التالي من طرفية VS Code للحصول على سلسلة الاتصال الخاصة بنقطة النهاية المتوافقة مع Event Hub في IoT Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    استبدِل `<hub_name>` باسم IoT Hub الذي استخدمته.

1. في VS Code، افتح `local.settings.json` الملف. أضف القيمة الإضافية التالية داخل القسم `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    استبدِل `<connection string>` بالقيمة من الخطوة السابقة. ستحتاج إلى إضافة فاصلة بعد السطر أعلاه ليكون هذا JSON صالحًا.

### المهمة - إنشاء مشغّل أحداث

أنت الآن جاهز لإنشاء مشغّل الأحداث.

1. شغّل الأمر التالي من طرفية VS Code داخل المجلد `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    ينشئ هذا دالة جديدة باسم `iot-hub-trigger`. سيتصل المشغّل بنقطة النهاية المتوافقة مع Event Hub في IoT Hub، لذا يمكنك استخدام مشغّل Event Hub. لا يوجد مشغّل مخصص لـ IoT Hub.

سينشئ هذا مجلدًا داخل المجلد `soil-moisture-trigger` اسمه `iot-hub-trigger` يحتوي على هذه الدالة. وسيضم هذا المجلد الملفات التالية:

* `__init__.py` - هذا هو ملف التعليمات البرمجية بلغة Python الذي يحتوي على المشغّل، ويستخدم اصطلاح التسمية القياسي لملفات Python لتحويل هذا المجلد إلى وحدة Python.

    سيحتوي هذا الملف على التعليمات البرمجية التالية:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    جوهر المشغّل هو الدالة `main` . تُستدعى هذه الدالة مع الأحداث الواردة من IoT Hub. ولها معلمة باسم `event` تحتوي على `EventHubEvent`. في كل مرة تُرسل فيها رسالة إلى IoT Hub، تُستدعى هذه الدالة وتمرَّر إليها تلك الرسالة بصفتها `event`، إلى جانب خصائص تماثل التعليقات التوضيحية التي رأيتها في الدرس السابق.

    The core of this function logs the event.

* `function.json` - يحتوي هذا على إعدادات المشغّل. توجد الإعدادات الرئيسية في قسم باسم `bindings`. والربط هو مصطلح يشير إلى اتصال بين Azure Functions وخدمات Azure الأخرى. تحتوي هذه الدالة على ربط إدخال بـ Event Hub؛ إذ تتصل بـ Event Hub وتتلقى البيانات منه.

    > 💁 يمكنك أيضًا استخدام روابط الإخراج لإرسال ناتج الدالة إلى خدمة أخرى. على سبيل المثال، يمكنك إضافة ربط إخراج بقاعدة بيانات وإرجاع حدث IoT Hub من الدالة، وسيُدرج تلقائيًا في قاعدة البيانات.

    ✅ ابحث عن المزيد: اقرأ عن الروابط في [وثائق مفاهيم المشغّلات والروابط في Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    يتضمن قسم `bindings` إعدادات الربط. والقيم المهمة هي:

  * `"type": "eventHubTrigger"` - يخبر هذا الدالة بأنها تحتاج إلى الاستماع إلى أحداث من Event Hub
  * `"name": "events"` - هذا هو اسم المعلمة الواجب استخدامه لأحداث Event Hub. ويتطابق مع اسم المعلمة في الدالة `main` الموجودة في التعليمات البرمجية بلغة Python.
  * `"direction": "in"` - هذا ربط إدخال، إذ تدخل البيانات من Event Hub إلى الدالة
  * `"connection": ""` - يحدد هذا اسم الإعداد الذي ستُقرأ منه سلسلة الاتصال. عند التشغيل محليًا، ستُقرأ قيمة هذا الإعداد من الملف `local.settings.json` .

    > 💁 لا يمكن تخزين سلسلة الاتصال في الملف `function.json` ، بل يجب قراءتها من الإعدادات. وذلك لمنعك من كشف سلسلة الاتصال عن طريق الخطأ.

1. نظرًا إلى [وجود خطأ في قالب Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250)، فإن `function.json` تحتوي على قيمة غير صحيحة للحقل `cardinality` . غيّر قيمة هذا الحقل من `many` إلى `one`:

    ```json
    "cardinality": "one",
    ```

1. حدّث قيمة `"connection"` في الملف `function.json` لتشير إلى القيمة الجديدة التي أضفتها إلى الملف `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 تذكّر - يجب أن تشير هذه القيمة إلى الإعداد، لا أن تحتوي على سلسلة الاتصال الفعلية.

1. تحتوي سلسلة الاتصال على القيمة `eventHubName` ، لذا يجب مسح هذه القيمة في الملف `function.json` . حدّثها لتصبح سلسلة فارغة:

    ```json
    "eventHubName": "",
    ```

### المهمة - تشغيل مشغّل الأحداث

1. تأكد من عدم تشغيل مراقب أحداث IoT Hub. فإذا كان يعمل بالتزامن مع تطبيق Functions، فلن يتمكن التطبيق من الاتصال بالأحداث واستهلاكها.

    > 💁 يمكن لعدة تطبيقات الاتصال بنقاط نهاية IoT Hub باستخدام *مجموعات مستهلكين*. وسيُتناول هذا في درس لاحق.

1. لتشغيل تطبيق Functions، شغّل الأمر التالي من طرفية VS Code

    ```sh
    func start
    ```

    سيبدأ تطبيق Functions، وسيكتشف الدالة `iot-hub-trigger` . ثم سيعالج أي أحداث أُرسلت بالفعل إلى IoT Hub خلال اليوم الماضي.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    ستُحاط كل مرة تُستدعى فيها الدالة بكتلة `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` في الناتج، لتتمكن من معرفة عدد الرسائل التي عولجت في كل استدعاء للدالة.

1. تأكد من تشغيل جهاز IoT. وسترى رسائل جديدة عن رطوبة التربة تظهر في تطبيق Functions.

1. أوقف تطبيق Functions ثم أعد تشغيله. ستلاحظ أنه لن يعالج الرسائل السابقة مجددًا، بل سيعالج الرسائل الجديدة فقط.

> 💁 يدعم VS Code أيضًا تصحيح أخطاء Functions. يمكنك تعيين نقاط توقف بالنقر على الهامش بجوار بداية كل سطر من التعليمات البرمجية، أو وضع المؤشر على سطر واختيار *تشغيل -> تبديل نقطة التوقف*, أو الضغط على `F9`. يمكنك تشغيل مصحح الأخطاء باختيار *تشغيل -> بدء التصحيح*, أو الضغط على `F5`، أو اختيار جزء *التشغيل وتصحيح الأخطاء* واختيار زر **بدء التصحيح** . وبذلك يمكنك الاطلاع على تفاصيل الأحداث التي يجري التعامل معها.

#### استكشاف الأخطاء وإصلاحها

* إذا ظهر الخطأ التالي:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    تحقق من تشغيل Azurite، ومن تعيين `AzureWebJobsStorage` في الملف `local.settings.json` على `UseDevelopmentStorage=true`.

* إذا ظهر الخطأ التالي:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    تحقق من تعيين `cardinality` في الملف `function.json` على `one`.

* إذا ظهر الخطأ التالي:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    تحقق من تعيين `eventHubName` في الملف `function.json` على سلسلة فارغة.

## إرسال طلبات الأساليب المباشرة من التعليمات البرمجية عديمة الخوادم

حتى الآن، يستمع تطبيق Functions إلى الرسائل الواردة من IoT Hub باستخدام نقطة النهاية المتوافقة مع Event Hub. عليك الآن إرسال أوامر إلى جهاز IoT. ويتم ذلك باستخدام اتصال مختلف بـ IoT Hub عبر *مدير السجل*. مدير السجل أداة تتيح لك الاطلاع على الأجهزة المسجلة في IoT Hub والتواصل معها بإرسال رسائل من السحابة إلى الجهاز، أو طلبات الأساليب المباشرة، أو تحديث النسخة المطابقة للجهاز. ويمكنك أيضًا استخدامه لتسجيل أجهزة IoT أو تحديثها أو حذفها من IoT Hub.

للاتصال بمدير السجل، تحتاج إلى سلسلة اتصال.

### المهمة - الحصول على سلسلة اتصال مدير السجل

1. للحصول على سلسلة الاتصال، شغّل الأمر التالي:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    استبدِل `<hub_name>` باسم IoT Hub الذي استخدمته.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. في VS Code، افتح `local.settings.json` الملف. أضف القيمة الإضافية التالية داخل القسم `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    استبدِل `<connection string>` بالقيمة من الخطوة السابقة. ستحتاج إلى إضافة فاصلة بعد السطر أعلاه ليكون هذا JSON صالحًا.

### المهمة - إرسال طلب أسلوب مباشر إلى جهاز

1. تتوفر حزمة SDK الخاصة بمدير السجل عبر حزمة Pip. أضف السطر التالي إلى الملف `requirements.txt` لإضافة تبعية هذه الحزمة:

    ```sh
    azure-iot-hub
    ```

1. تأكد من تفعيل البيئة الافتراضية في طرفية VS Code، وشغّل الأمر التالي لتثبيت حزم Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. أضف عمليات الاستيراد التالية إلى الملف `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    يستورد هذا بعض مكتبات النظام، بالإضافة إلى المكتبات اللازمة للتفاعل مع مدير السجل وإرسال طلبات الأساليب المباشرة.

1. أزل التعليمات البرمجية الموجودة داخل الأسلوب `main` ، مع الإبقاء على الأسلوب نفسه.

1. في الأسلوب `main` ، أضف التعليمات البرمجية التالية:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    تستخرج هذه التعليمات البرمجية نص الحدث الذي يحتوي على رسالة JSON المرسلة من جهاز IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. أضف التعليمات البرمجية التالية أسفل ذلك:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    تحصل هذه التعليمات البرمجية على رطوبة التربة من الرسالة. ثم تتحقق من مستوى رطوبة التربة، وتنشئ، وفقًا للقيمة، فئة مساعدة لطلب الأسلوب المباشر الخاص بـ `relay_on` أو `relay_off` الأسلوب المباشر. لا يحتاج طلب الأسلوب إلى حمولة، لذا يُرسل مستند JSON فارغ.

1. أضف التعليمات البرمجية التالية أسفل ذلك:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    تُحمّل هذه التعليمات البرمجية `REGISTRY_MANAGER_CONNECTION_STRING` من الملف `local.settings.json` . وتُتاح القيم في هذا الملف بوصفها متغيرات بيئة، ويمكن قراءتها باستخدام الدالة `os.environ` ، وهي دالة تُرجع قاموسًا يضم جميع متغيرات البيئة.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. أضف الشيفرة التالية أسفل هذا:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    تخبر هذه الشيفرة مدير السجل بإرسال طلب الأسلوب المباشر إلى الجهاز الذي أرسل بيانات القياس عن بُعد.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. شغّل تطبيق Functions، وتأكد من أن جهاز إنترنت الأشياء يرسل البيانات. سترى معالجة الرسائل وإرسال طلبات الأسلوب المباشر. حرّك مستشعر رطوبة التربة إلى داخل التربة وخارجها لمشاهدة تغير القيم وتشغيل المرحّل وإيقافه

> 💁 يمكنك العثور على هذه الشيفرة في المجلد [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## انشر شيفرتك عديمة الخوادم في السحابة

تعمل شيفرتك الآن محليًا، لذا فإن الخطوة التالية هي نشر تطبيق Functions في السحابة.

### المهمة - إنشاء موارد السحابة

يجب نشر تطبيق Functions في مورد Functions App على Azure، ضمن مجموعة الموارد التي أنشأتها لمركز IoT Hub. ستحتاج أيضًا إلى إنشاء حساب تخزين على Azure ليحل محل الحساب المُحاكى الذي تستخدمه محليًا.

1. شغّل الأمر التالي لإنشاء حساب تخزين:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    استبدل `<storage_name>` باسم لحساب التخزين. يجب أن يكون الاسم فريدًا على مستوى العالم لأنه يشكّل جزءًا من عنوان URL المستخدم للوصول إلى حساب التخزين. يمكنك استخدام الأحرف الإنجليزية الصغيرة والأرقام فقط في هذا الاسم، دون أي محارف أخرى، ويجب ألا يتجاوز طوله 24 محرفًا. استخدم اسمًا مثل `sms` وأضف إليه معرّفًا فريدًا في النهاية، مثل بعض الكلمات العشوائية أو اسمك.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. شغّل الأمر التالي لإنشاء تطبيق Function:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    استبدل `<location>` بالموقع الذي استخدمته عند إنشاء مجموعة الموارد في الدرس السابق.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### المهمة - تحميل إعدادات تطبيقك

عندما طوّرت تطبيق Functions، خزّنت بعض الإعدادات في ملف `local.settings.json` لسلاسل الاتصال الخاصة بـ IoT Hub. يجب كتابة هذه الإعدادات في إعدادات التطبيق ضمن تطبيق Functions على Azure حتى تتمكن شيفرتك من استخدامها.

> 🎓 يُستخدم ملف `local.settings.json` لإعدادات التطوير المحلية فقط، ويجب عدم إدراجه في نظام التحكم بإصدارات الشيفرة المصدرية، مثل GitHub. عند النشر في السحابة، تُستخدم إعدادات التطبيق. إعدادات التطبيق هي أزواج من المفاتيح و/القيم تُستضاف في السحابة، وتُقرأ من متغيرات البيئة إما في شيفرتك أو بواسطة بيئة التشغيل عند توصيل شيفرتك بـ IoT Hub.

1. شغّل الأمر التالي لتعيين إعداد `IOT_HUB_CONNECTION_STRING` في إعدادات التطبيق ضمن تطبيق Functions:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    استبدل `<functions_app_name>` باسم تطبيق Functions الذي استخدمته.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. كرّر الخطوة أعلاه، ولكن عيّن قيمة `REGISTRY_MANAGER_CONNECTION_STRING` إلى القيمة المقابلة من ملف `local.settings.json` .

عند تشغيل هذه الأوامر، ستعرض أيضًا قائمة بجميع إعدادات التطبيق الخاصة بتطبيق Functions. يمكنك استخدامها للتحقق من ضبط القيم بشكل صحيح.

> 💁 ستلاحظ أن هناك قيمة مضبوطة مسبقًا لـ `AzureWebJobsStorage`. في ملف `local.settings.json` ضُبطت هذه القيمة لاستخدام محاكي التخزين المحلي. عند إنشاء تطبيق Functions، مرّرت حساب التخزين كمعلمة، ويُضبط هذا الخيار تلقائيًا بهذه القيمة.

### المهمة - نشر تطبيق Functions في السحابة

بعد أن أصبح تطبيق Functions جاهزًا، يمكنك نشر شيفرتك.

1. شغّل الأمر التالي من طرفية VS Code لنشر تطبيق Functions:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    استبدل `<functions_app_name>` باسم تطبيق Functions الذي استخدمته.

ستُجمّع الشيفرة وتُرسل إلى تطبيق Functions، حيث سيجري نشرها وتشغيلها. ستظهر كمية كبيرة من مخرجات وحدة التحكم، وتنتهي بتأكيد النشر وقائمة بالدوال التي نُشرت. في هذه الحالة، ستحتوي القائمة على المشغّل فقط.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

تأكد من أن جهاز إنترنت الأشياء يعمل. غيّر مستويات الرطوبة بضبط رطوبة التربة أو بتحريك المستشعر إلى داخل التربة وخارجها. سترى المرحّل يعمل ويتوقف مع تغير رطوبة التربة.

---

## 🚀 التحدي

في الدرس السابق، أدرت توقيت المرحّل بإلغاء الاشتراك في رسائل MQTT أثناء تشغيل المرحّل ولفترة قصيرة بعد إيقافه. لا يمكنك استخدام هذه الطريقة هنا، إذ لا يمكنك إلغاء اشتراك مشغّل IoT Hub.

فكّر في طرق مختلفة يمكنك من خلالها معالجة هذا الأمر في تطبيق Functions.

## اختبار ما بعد المحاضرة

[اختبار ما بعد المحاضرة](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## مراجعة ودراسة ذاتية

* اقرأ عن الحوسبة عديمة الخوادم في صفحة [الحوسبة عديمة الخوادم على ويكيبيديا](https://wikipedia.org/wiki/Serverless_computing)
* اقرأ عن استخدام الحوسبة عديمة الخوادم في Azure، بما في ذلك المزيد من الأمثلة، في منشور المدونة [توجّه إلى الحوسبة عديمة الخوادم لتلبية احتياجات إنترنت الأشياء لديك على مدونة Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* تعرّف على المزيد عن Azure Functions على [قناة Azure Functions على YouTube](https://www.youtube.com/c/AzureFunctions)

## الواجب

[إضافة تحكم يدوي بالمرحّل](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->