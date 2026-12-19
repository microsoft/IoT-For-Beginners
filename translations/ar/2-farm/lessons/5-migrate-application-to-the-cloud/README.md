# انقل منطق تطبيقك إلى السحابة

![نظرة عامة مصوّرة على هذا الدرس](../../../../../translated_images/ar/lesson-9.dfe99c8e891f48e1.webp)

> رسم توضيحي من إعداد [Nitya Narasimhan](https://github.com/nitya). انقر على الصورة لعرض نسخة أكبر.


قُدِّم هذا الدرس ضمن [السلسلة الثانية من مشروع إنترنت الأشياء للمبتدئين - الزراعة الرقمية](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) من [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![تحكّم في جهاز إنترنت الأشياء باستخدام تعليمات برمجية بلا خادم](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## اختبار ما قبل الدرس

[اختبار ما قبل الدرس](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## مقدمة

في الدرس السابق، تعلّمت كيفية ربط مراقبة رطوبة تربة نباتاتك والتحكم بالمرحّل بخدمة إنترنت الأشياء المستندة إلى السحابة. والخطوة التالية هي نقل التعليمات البرمجية على الخادم، التي تتحكم في توقيت المرحّل، إلى السحابة. في هذا الدرس، ستتعلّم كيفية القيام بذلك باستخدام وظائف بلا خادم.

سنتناول في هذا الدرس:

* [ما المقصود بالحوسبة بلا خادم؟](#what-is-serverless)
* [إنشاء تطبيق بلا خادم](#create-a-serverless-application)
* [إنشاء مشغّل أحداث لـ IoT Hub](#create-an-iot-hub-event-trigger)
* [إرسال طلبات الأساليب المباشرة من التعليمات البرمجية بلا خادم](#send-direct-method-requests-from-serverless-code)
* [نشر التعليمات البرمجية بلا خادم إلى السحابة](#deploy-your-serverless-code-to-the-cloud)

## ما المقصود بالحوسبة بلا خادم؟

تتضمن الحوسبة بلا خادم إنشاء كتل صغيرة من التعليمات البرمجية تُشغَّل في السحابة استجابةً لأنواع مختلفة من الأحداث. عند وقوع الحدث، تُشغَّل التعليمات البرمجية وتُمرَّر إليها بيانات حول الحدث. ويمكن أن تأتي هذه الأحداث من مصادر كثيرة ومختلفة، بما في ذلك طلبات الويب، والرسائل الموضوعة في قائمة انتظار، والتغييرات في بيانات قاعدة البيانات، أو الرسائل التي ترسلها أجهزة إنترنت الأشياء إلى خدمة إنترنت الأشياء.

![إرسال الأحداث من خدمة إنترنت الأشياء إلى خدمة بلا خادم، حيث تعالجها وظائف متعددة تُشغَّل في الوقت نفسه](../../../../../translated_images/ar/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 إذا سبق لك استخدام مشغّلات قواعد البيانات، فيمكنك اعتبار ذلك الشيء نفسه: تعليمات برمجية يُشغّلها حدث، مثل إدراج صف.

![عند إرسال أحداث كثيرة في الوقت نفسه، تتوسع خدمة الحوسبة بلا خادم لتشغيلها جميعًا في الوقت نفسه](../../../../../translated_images/ar/serverless-scaling.f8c769adf0413fd1.webp)

لا تُشغَّل التعليمات البرمجية إلا عند وقوع الحدث؛ ولا شيء يُبقيها قيد التشغيل في الأوقات الأخرى. يقع الحدث، ثم تُحمَّل التعليمات البرمجية وتُشغَّل. وهذا ما يجعل الحوسبة بلا خادم قابلة للتوسع بدرجة كبيرة؛ فإذا وقعت أحداث كثيرة في الوقت نفسه، يمكن لموفّر السحابة تشغيل وظيفتك بالعدد الذي تحتاجه من المرات، في الوقت نفسه، عبر أي خوادم متاحة لديه. أما الجانب السلبي فهو أنك إذا احتجت إلى مشاركة المعلومات بين الأحداث، فستحتاج إلى حفظها في مكان ما، مثل قاعدة بيانات، بدلًا من تخزينها في الذاكرة.

تُكتب التعليمات البرمجية على شكل وظيفة تأخذ تفاصيل الحدث بوصفها معلمة. ويمكنك استخدام مجموعة كبيرة من لغات البرمجة لكتابة هذه الوظائف بلا خادم.

> 🎓 يُشار إلى الحوسبة بلا خادم أيضًا باسم الوظائف كخدمة (FaaS) لأن كل مشغّل حدث يُنفّذ بوصفه وظيفة في التعليمات البرمجية.

على الرغم من الاسم، تستخدم الحوسبة بلا خادم خوادم بالفعل. ويعود سبب التسمية إلى أن المطوّر لا يحتاج إلى الاهتمام بالخوادم اللازمة لتشغيل التعليمات البرمجية؛ فكل ما يهمك هو تشغيلها استجابةً لحدث. لدى موفّر السحابة بيئة تشغيل *بلا خادم* تدير تخصيص الخوادم والشبكات والتخزين ووحدة المعالجة المركزية والذاكرة وكل ما يلزم لتشغيل التعليمات البرمجية. ويعني هذا النموذج أنك لا تدفع مقابل كل خادم في الخدمة، إذ لا يوجد خادم مخصص لك. وبدلًا من ذلك، تدفع مقابل مدة تشغيل التعليمات البرمجية ومقدار الذاكرة المستخدمة.

> 💰 تُعد الحوسبة بلا خادم من أقل الطرق تكلفةً لتشغيل التعليمات البرمجية في السحابة. فعلى سبيل المثال، وقت كتابة هذا النص، يسمح أحد موفّري السحابة بتنفيذ جميع وظائفك بلا خادم مليون مرة إجمالًا شهريًا قبل بدء تحصيل الرسوم، وبعد ذلك يفرض عليك$0.20 دولارًا أمريكيًا لكل مليون عملية تنفيذ. وعندما لا تكون التعليمات البرمجية قيد التشغيل، لا تدفع شيئًا.

بصفتك مطوّرًا لإنترنت الأشياء، يُعد نموذج الحوسبة بلا خادم مثاليًا. يمكنك كتابة وظيفة تُستدعى استجابةً للرسائل المرسلة من أي جهاز إنترنت أشياء متصل بخدمة إنترنت الأشياء المستضافة على السحابة. وستتعامل تعليماتك البرمجية مع جميع الرسائل المرسلة، لكنها لن تعمل إلا عند الحاجة.

✅ ألقِ نظرة على التعليمات البرمجية التي كتبتها على الخادم للاستماع إلى الرسائل عبر MQTT. كيف يمكن تشغيلها في السحابة باستخدام الحوسبة بلا خادم؟ وكيف تعتقد أنه ينبغي تعديل التعليمات البرمجية لدعم الحوسبة بلا خادم؟

> 💁 يمتد نموذج الحوسبة بلا خادم إلى خدمات سحابية أخرى، بالإضافة إلى تشغيل التعليمات البرمجية. فعلى سبيل المثال، تتوفر قواعد بيانات بلا خادم في السحابة وفق نموذج تسعير بلا خادم، حيث تدفع مقابل كل طلب يُجرى على قاعدة البيانات، مثل استعلام أو عملية إدراج. وعادةً ما يعتمد التسعير على مقدار العمل اللازم لتنفيذ الطلب. فعلى سبيل المثال، تكون تكلفة تحديد صف واحد باستخدام مفتاح أساسي أقل من تكلفة عملية معقدة تربط جداول كثيرة وتُرجع آلاف الصفوف.

## إنشاء تطبيق بلا خادم

تُسمى خدمة الحوسبة بلا خادم من Microsoft باسم Azure Functions.

![شعار Azure Functions](../../../../../translated_images/ar/azure-functions-logo.1cfc8e3204c9c44a.webp)

يقدم الفيديو القصير أدناه نظرة عامة على Azure Functions

[![فيديو نظرة عامة على Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 انقر على الصورة أعلاه لمشاهدة الفيديو

✅ خذ لحظة للبحث وقراءة النظرة العامة على Azure Functions في [وثائق Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

لكتابة وظائف Azure، ابدأ بتطبيق Azure Functions باستخدام اللغة التي تختارها. تدعم Azure Functions افتراضيًا Python وJavaScript وTypeScript وC## وF## وJava وPowershell. في هذا الدرس، ستتعلّم كيفية كتابة تطبيق Azure Functions بلغة Python.

> 💁 تدعم Azure Functions أيضًا المعالجات المخصصة، لذا يمكنك كتابة وظائفك بأي لغة تدعم طلبات HTTP، بما في ذلك اللغات الأقدم مثل COBOL.

تتكون تطبيقات Functions من مشغّل واحد أو أكثر، أي *مشغّلات* تستجيب للأحداث. يمكنك إضافة عدة مشغّلات داخل تطبيق Functions واحد، بحيث تستخدم جميعها إعدادات مشتركة. فعلى سبيل المثال، يمكنك وضع تفاصيل الاتصال بـ IoT Hub في ملف إعدادات تطبيق Functions، ويمكن لجميع وظائف التطبيق استخدامها للاتصال والاستماع إلى الأحداث.

### مهمة - تثبيت أدوات Azure Functions

> وقت كتابة هذا النص، لا تعمل أدوات Azure Functions البرمجية على نحو كامل على أجهزة Apple Silicon مع مشاريع Python. ستحتاج بدلًا من ذلك إلى استخدام جهاز Mac بمعالج Intel، أو جهاز كمبيوتر يعمل بنظام Windows أو Linux.

من الميزات الرائعة في Azure Functions إمكانية تشغيلها محليًا. إذ يمكن تشغيل بيئة التشغيل نفسها المستخدمة في السحابة على جهازك، ما يتيح لك كتابة تعليمات برمجية تستجيب لرسائل إنترنت الأشياء وتشغيلها محليًا. ويمكنك حتى تصحيح أخطاء تعليماتك البرمجية أثناء معالجة الأحداث. وبعد أن تصبح راضيًا عن تعليماتك البرمجية، يمكنك نشرها إلى السحابة.

تتوفر أدوات Azure Functions كواجهة سطر أوامر تُعرف باسم Azure Functions Core Tools.

1. ثبّت أدوات Azure Functions Core باتباع التعليمات الواردة في [وثائق Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. ثبّت ملحق Azure Functions لـ VS Code. يوفّر هذا الملحق دعمًا لإنشاء وظائف Azure وتصحيح أخطائها ونشرها. راجع [وثائق ملحق Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) للاطلاع على تعليمات تثبيت هذا الملحق في VS Code.

عند نشر تطبيق Azure Functions إلى السحابة، يحتاج إلى استخدام قدر صغير من التخزين السحابي لحفظ أشياء مثل ملفات التطبيق والسجلات. وعند تشغيل تطبيق Functions محليًا، ستظل بحاجة إلى الاتصال بمساحة تخزين سحابية، لكن بدلًا من استخدام مساحة تخزين سحابية فعلية، يمكنك استخدام محاكي تخزين يُسمى [Azurite](https://github.com/Azure/Azurite)يعمل هذا المحاكي محليًا، لكنه يتصرف كمساحة تخزين سحابية.

> 🎓 في Azure، يُسمى التخزين الذي تستخدمه Azure Functions حساب Azure Storage. ويمكن لهذه الحسابات تخزين الملفات والكائنات الثنائية كبيرة الحجم والبيانات في الجداول أو قوائم الانتظار. ويمكن مشاركة حساب تخزين واحد بين تطبيقات عديدة، مثل تطبيق Functions وتطبيق ويب.

1. Azurite تطبيق Node.js، لذا ستحتاج إلى تثبيت Node.js. يمكنك العثور على تعليمات التنزيل والتثبيت على [موقع Node.js](https://nodejs.org/). وإذا كنت تستخدم جهاز Mac، فيمكنك أيضًا تثبيته من [Homebrew](https://formulae.brew.sh/formula/node).

1. ثبّت Azurite باستخدام الأمر التالي (`npm` أداة تُثبَّت عند تثبيت Node.js):

    ```sh
    npm install -g azurite
    ```

1. أنشئ مجلدًا باسم `azurite` ليستخدمه Azurite لتخزين البيانات:

    ```sh
    mkdir azurite
    ```

1. شغّل Azurite ومرّر إليه هذا المجلد الجديد:

    ```sh
    azurite --location azurite
    ```

    سيبدأ تشغيل محاكي التخزين Azurite ويصبح جاهزًا للاتصال ببيئة التشغيل المحلية لـ Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### مهمة - إنشاء مشروع Azure Functions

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
        * إذا كنت تستخدم موجه الأوامر، أو موجه الأوامر عبر Windows Terminal، فنفّذ ما يلي:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * إذا كنت تستخدم PowerShell، فنفّذ ما يلي:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * في macOS أو Linux، نفّذ ما يلي:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 ينبغي تنفيذ هذه الأوامر من الموقع نفسه الذي نفّذت منه الأمر لإنشاء البيئة الافتراضية. لن تحتاج أبدًا إلى الانتقال إلى المجلد `.venv` ؛ بل ينبغي دائمًا تشغيل أمر التفعيل وأي أوامر لتثبيت الحزم أو تشغيل التعليمات البرمجية من المجلد الذي كنت فيه عند إنشاء البيئة الافتراضية.

1. نفّذ الأمر التالي لإنشاء تطبيق Functions في هذا المجلد:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    سينشئ هذا الأمر ثلاثة ملفات داخل المجلد الحالي:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. الملف `local.settings.json` يحتوي على إعداد لحساب التخزين الذي سيستخدمه تطبيق Functions. تكون قيمة هذا الإعداد فارغة افتراضيًا، لذا يجب تعيينها. للاتصال بمحاكي التخزين المحلي Azurite، عيّن هذه القيمة كما يلي:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. ثبّت حزم Pip اللازمة باستخدام ملف المتطلبات:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 يجب أن تكون حزم Pip المطلوبة موجودة في هذا الملف، كي تتمكن بيئة التشغيل من تثبيت الحزم الصحيحة عند نشر تطبيق Functions إلى السحابة.

1. لاختبار أن كل شيء يعمل على النحو الصحيح، يمكنك بدء تشغيل بيئة التشغيل الخاصة بـ Functions. نفّذ الأمر التالي للقيام بذلك:

    ```sh
    func start
    ```

    سترى أن بيئة التشغيل تبدأ العمل وتُبلغ عن عدم العثور على أي وظائف مهام (ومشغّلات).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ إذا ظهر إشعار جدار الحماية، فاسمح بالوصول لأن التطبيق `func` يحتاج إلى إمكانية القراءة من شبكتك والكتابة إليها.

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
    > يمكنك تجاهل هذه التحذيرات ما دام تطبيق Functions يبدأ تشغيله على نحو صحيح ويعرض الوظائف قيد التشغيل. وكما ذُكر في [هذا السؤال على Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) يمكن تجاهل ذلك.

1. أوقف تطبيق Functions بالضغط على `ctrl+c`.

1. افتح المجلد الحالي في VS Code، إما بفتح VS Code ثم فتح هذا المجلد، أو بتشغيل الأمر التالي:

    ```sh
    code .
    ```

    سيتعرّف VS Code على مشروع Functions ويعرض إشعارًا يقول:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![الإشعار](../../../../../translated_images/ar/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. تأكد من تشغيل بيئة Python الافتراضية في طرفية VS Code. أوقفها وأعد تشغيلها إذا لزم الأمر.

## إنشاء مشغّل أحداث لـ IoT Hub

تطبيق Functions هو الهيكل الأساسي للتعليمات البرمجية عديمة الخادم. للاستجابة لأحداث IoT Hub، يمكنك إضافة مشغّل IoT Hub إلى هذا التطبيق. يحتاج هذا المشغّل إلى الاتصال بتدفّق الرسائل المرسلة إلى IoT Hub والاستجابة لها. للحصول على تدفّق الرسائل هذا، يحتاج المشغّل إلى الاتصال بـ *نقطة النهاية المتوافقة مع Event Hubs*.

يعتمد IoT Hub على خدمة Azure أخرى تُسمى Azure Event Hubs. Event Hubs خدمة تتيح لك إرسال الرسائل واستلامها، ويوسّع IoT Hub نطاقها بإضافة ميزات لأجهزة IoT. طريقة الاتصال لقراءة الرسائل من IoT Hub هي نفسها المستخدمة مع Event Hubs.

✅ ابحث عن معلومات: اقرأ نظرة عامة على Event Hubs في [وثائق Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). كيف تُقارن الميزات الأساسية بـ IoT Hub؟

لكي يتصل جهاز IoT بـ IoT Hub، يجب أن يستخدم مفتاحًا سريًا يضمن اتصال الأجهزة المسموح بها فقط. وينطبق الأمر نفسه عند الاتصال لقراءة الرسائل؛ إذ ستحتاج التعليمات البرمجية إلى سلسلة اتصال تتضمن مفتاحًا سريًا، إلى جانب تفاصيل IoT Hub.

> 💁 تتضمن سلسلة الاتصال الافتراضية التي تحصل عليها أذونات **iothubowner** ، ما يمنح أي تعليمات برمجية تستخدمها أذونات كاملة على IoT Hub. من الأفضل الاتصال باستخدام أدنى مستوى من الأذونات اللازمة. سنتناول ذلك في الدرس التالي.

بعد اتصال المشغّل، سيتم استدعاء التعليمات البرمجية داخل الدالة لكل رسالة تُرسل إلى IoT Hub، بصرف النظر عن الجهاز الذي أرسلها. وستُمرر الرسالة إلى المشغّل كمعلمة.

### المهمة - الحصول على سلسلة اتصال نقطة النهاية المتوافقة مع Event Hub

1. شغّل الأمر التالي من طرفية VS Code للحصول على سلسلة الاتصال لنقطة النهاية المتوافقة مع Event Hub الخاصة بـ IoT Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    استبدل `<hub_name>` باسم IoT Hub الذي استخدمته.

1. في VS Code، افتح ملف `local.settings.json` . أضف القيمة الإضافية التالية داخل القسم `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    استبدل `<connection string>` بالقيمة من الخطوة السابقة. ستحتاج إلى إضافة فاصلة بعد السطر أعلاه ليكون JSON صالحًا.

### المهمة - إنشاء مشغّل أحداث

أنت الآن جاهز لإنشاء مشغّل الأحداث.

1. شغّل الأمر التالي من طرفية VS Code، من داخل المجلد `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    يُنشئ هذا دالة جديدة باسم `iot-hub-trigger`. سيتصل المشغّل بنقطة النهاية المتوافقة مع Event Hub في IoT Hub، لذا يمكنك استخدام مشغّل event hub. لا يوجد مشغّل مخصص لـ IoT Hub.

سيؤدي هذا إلى إنشاء مجلد داخل المجلد `soil-moisture-trigger` باسم `iot-hub-trigger` يحتوي على هذه الدالة. سيضم هذا المجلد الملفات التالية:

* `__init__.py` - هذا هو ملف تعليمات Python البرمجية الذي يحتوي على المشغّل، ويستخدم اصطلاح تسمية ملفات Python القياسي لتحويل هذا المجلد إلى وحدة Python.

    سيحتوي هذا الملف على التعليمات البرمجية التالية:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    جوهر المشغّل هو الدالة `main` . هذه هي الدالة التي تُستدعى مع الأحداث الواردة من IoT Hub. لهذه الدالة معلمة باسم `event` تحتوي على `EventHubEvent`. في كل مرة تُرسل فيها رسالة إلى IoT Hub، تُستدعى هذه الدالة مع تمرير تلك الرسالة بصفتها `event`، إلى جانب الخصائص نفسها التي رأيتها في الدرس السابق ضمن التعليقات التوضيحية.

    The core of this function logs the event.

* `function.json` - يحتوي هذا على إعدادات المشغّل. توجد الإعدادات الرئيسية في قسم باسم `bindings`. الربط هو المصطلح المستخدم للاتصال بين Azure Functions وخدمات Azure الأخرى. تحتوي هذه الدالة على ربط إدخال بـ event hub؛ إذ تتصل بـ event hub وتتلقى البيانات.

    > 💁 يمكنك أيضًا استخدام روابط الإخراج لإرسال مخرجات الدالة إلى خدمة أخرى. على سبيل المثال، يمكنك إضافة ربط إخراج بقاعدة بيانات وإرجاع حدث IoT Hub من الدالة، وسيُدرج تلقائيًا في قاعدة البيانات.

    ✅ ابحث عن معلومات: اقرأ عن الروابط في [وثائق مفاهيم مشغّلات Azure Functions وروابطها](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    يتضمن القسم `bindings` إعدادات الربط. والقيم المهمة هي:

  * `"type": "eventHubTrigger"` - يخبر هذا الدالة بأنها تحتاج إلى الاستماع إلى الأحداث الواردة من Event Hub
  * `"name": "events"` - هذا هو اسم المعلمة الذي ينبغي استخدامه لأحداث Event Hub. وهو يطابق اسم المعلمة في الدالة `main` في تعليمات Python البرمجية.
  * `"direction": "in"` - هذا ربط إدخال؛ إذ تصل البيانات من event hub إلى الدالة
  * `"connection": ""` - يحدد هذا اسم الإعداد الذي تُقرأ منه سلسلة الاتصال. عند التشغيل محليًا، ستُقرأ قيمة هذا الإعداد من الملف `local.settings.json` .

    > 💁 لا يمكن تخزين سلسلة الاتصال في الملف `function.json` ؛ بل يجب قراءتها من الإعدادات. والهدف من ذلك هو منع كشف سلسلة الاتصال عن طريق الخطأ.

1. نظرًا إلى [وجود خطأ في قالب Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250)، فإن `function.json` يتضمن قيمة غير صحيحة للحقل `cardinality` . غيّر قيمة هذا الحقل من `many` إلى `one`:

    ```json
    "cardinality": "one",
    ```

1. حدّث قيمة `"connection"` في الملف `function.json` لتشير إلى القيمة الجديدة التي أضفتها إلى الملف `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 تذكّر - يجب أن تشير هذه القيمة إلى الإعداد، لا أن تحتوي على سلسلة الاتصال الفعلية.

1. تتضمن سلسلة الاتصال القيمة `eventHubName` ، لذا يجب مسح قيمة ذلك في الملف `function.json` . حدّث هذه القيمة إلى سلسلة فارغة:

    ```json
    "eventHubName": "",
    ```

### المهمة - تشغيل مشغّل الأحداث

1. تأكد من عدم تشغيل مراقب أحداث IoT Hub. إذا كان يعمل في الوقت نفسه مع تطبيق Functions، فلن يتمكن تطبيق Functions من الاتصال بالأحداث واستهلاكها.

    > 💁 يمكن لتطبيقات متعددة الاتصال بنقاط نهاية IoT Hub باستخدام مجموعات *المستهلكين*. وسنتناول هذه المجموعات في درس لاحق.

1. لتشغيل تطبيق Functions، شغّل الأمر التالي من طرفية VS Code

    ```sh
    func start
    ```

    سيبدأ تطبيق Functions العمل، وسيكتشف الدالة `iot-hub-trigger` . ثم سيعالج أي أحداث أُرسلت إلى IoT Hub خلال اليوم الماضي.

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

    ستُحاط كل عملية استدعاء للدالة بكتلة `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` في المخرجات، لتتمكن من معرفة عدد الرسائل التي عولجت في كل استدعاء للدالة.

1. تأكد من تشغيل جهاز IoT. سترى رسائل جديدة عن رطوبة التربة تظهر في تطبيق Functions.

1. أوقف تطبيق Functions ثم أعد تشغيله. ستلاحظ أنه لن يعالج الرسائل السابقة مرة أخرى، بل سيعالج الرسائل الجديدة فقط.

> 💁 يدعم VS Code أيضًا تصحيح أخطاء Functions. يمكنك تعيين نقاط التوقف بالنقر على الهامش بجانب بداية كل سطر من التعليمات البرمجية، أو بوضع المؤشر على سطر من التعليمات البرمجية واختيار *تشغيل -> تبديل نقطة التوقف*, أو الضغط على `F9`. يمكنك تشغيل مصحح الأخطاء باختيار *تشغيل -> بدء التصحيح*, أو الضغط على `F5`، أو اختيار جزء *التشغيل وتصحيح الأخطاء* ثم اختيار الزر **بدء التصحيح** . بهذه الطريقة، يمكنك الاطلاع على تفاصيل الأحداث التي تتم معالجتها.

#### استكشاف الأخطاء وإصلاحها

* إذا ظهر الخطأ التالي:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    تحقق من تشغيل Azurite ومن تعيين `AzureWebJobsStorage` في الملف `local.settings.json` إلى `UseDevelopmentStorage=true`.

* إذا ظهر الخطأ التالي:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    تحقق من تعيين `cardinality` في الملف `function.json` إلى `one`.

* إذا ظهر الخطأ التالي:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    تحقق من تعيين `eventHubName` في الملف `function.json` إلى سلسلة فارغة.

## إرسال طلبات الأساليب المباشرة من تعليمات برمجية عديمة الخادم

حتى الآن، يستمع تطبيق Functions إلى الرسائل الواردة من IoT Hub باستخدام نقطة النهاية المتوافقة مع Event Hub. عليك الآن إرسال أوامر إلى جهاز IoT. ويتم ذلك باستخدام اتصال مختلف بـ IoT Hub عبر *مدير السجل*. مدير السجل أداة تتيح لك الاطلاع على الأجهزة المسجلة في IoT Hub والتواصل معها عن طريق إرسال رسائل من السحابة إلى الجهاز، أو طلبات أساليب مباشرة، أو تحديث النسخة المطابقة للجهاز. كما يمكنك استخدامه لتسجيل أجهزة IoT أو تحديثها أو حذفها من IoT Hub.

للاتصال بمدير السجل، تحتاج إلى سلسلة اتصال.

### المهمة - الحصول على سلسلة اتصال مدير السجل

1. للحصول على سلسلة الاتصال، شغّل الأمر التالي:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    استبدل `<hub_name>` باسم IoT Hub الذي استخدمته.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. في VS Code، افتح ملف `local.settings.json` . أضف القيمة الإضافية التالية داخل القسم `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    استبدل `<connection string>` بالقيمة من الخطوة السابقة. ستحتاج إلى إضافة فاصلة بعد السطر أعلاه ليكون JSON صالحًا.

### المهمة - إرسال طلب أسلوب مباشر إلى جهاز

1. تتوفر حزمة SDK الخاصة بمدير السجل عبر حزمة Pip. أضف السطر التالي إلى الملف `requirements.txt` لإضافة التبعية على هذه الحزمة:

    ```sh
    azure-iot-hub
    ```

1. تأكد من تفعيل البيئة الافتراضية في طرفية VS Code، ثم شغّل الأمر التالي لتثبيت حزم Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. أضف عبارات الاستيراد التالية إلى الملف `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    يستورد هذا بعض مكتبات النظام، إلى جانب المكتبات اللازمة للتفاعل مع مدير السجل وإرسال طلبات الأساليب المباشرة.

1. أزل التعليمات البرمجية من داخل الدالة `main` ، مع الإبقاء على الدالة نفسها.

1. في الدالة `main` ، أضف التعليمات البرمجية التالية:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    تستخرج هذه التعليمات البرمجية متن الحدث الذي يحتوي على رسالة JSON المرسلة من جهاز IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. أضف التعليمات البرمجية التالية أدناه:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    تحصل هذه التعليمات البرمجية على رطوبة التربة من الرسالة. ثم تتحقق من رطوبة التربة، وتنشئ، بحسب القيمة، فئة مساعدة لطلب الأسلوب المباشر الخاص بـ `relay_on` أو `relay_off` الأسلوب المباشر. لا يحتاج طلب الأسلوب إلى حمولة، لذا يُرسل مستند JSON فارغ.

1. أضف التعليمات البرمجية التالية أدناه:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    تحمّل هذه التعليمات البرمجية `REGISTRY_MANAGER_CONNECTION_STRING` من الملف `local.settings.json` . تُتاح القيم الموجودة في هذا الملف كمتغيرات بيئة، ويمكن قراءتها باستخدام الدالة `os.environ` ، وهي دالة تُرجع قاموسًا يضم جميع متغيرات البيئة.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. أضف التعليمة البرمجية التالية أدناه:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    تُخبر هذه التعليمة البرمجية مدير السجل بإرسال طلب الطريقة المباشرة إلى الجهاز الذي أرسل بيانات القياس عن بُعد.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. شغّل تطبيق Functions، وتأكد من أن جهاز IoT يرسل البيانات. سترى الرسائل قيد المعالجة وطلبات الطريقة المباشرة قيد الإرسال. حرّك مستشعر رطوبة التربة إلى التربة وخارجها لمشاهدة تغيّر القيم وتشغيل المرحّل وإيقافه

> 💁 يمكنك العثور على هذه التعليمة البرمجية في المجلد [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## انشر تعليمتك البرمجية عديمة الخوادم على السحابة

تعمل تعليمتك البرمجية الآن محليًا، لذا تتمثل الخطوة التالية في نشر تطبيق Functions على السحابة.

### المهمة - إنشاء موارد السحابة

يجب نشر تطبيق Functions إلى مورد Functions App في Azure، ضمن مجموعة الموارد التي أنشأتها لـ IoT Hub. ستحتاج أيضًا إلى إنشاء حساب تخزين في Azure ليحل محل الحساب المحاكى الذي تشغّله محليًا.

1. شغّل الأمر التالي لإنشاء حساب تخزين:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    استبدل `<storage_name>` باسم لحساب التخزين. يجب أن يكون هذا الاسم فريدًا على مستوى العالم لأنه يشكّل جزءًا من عنوان URL المستخدم للوصول إلى حساب التخزين. يمكنك استخدام الأحرف الصغيرة والأرقام فقط في هذا الاسم، دون أي أحرف أخرى، ويجب ألا يتجاوز طوله 24 حرفًا. استخدم اسمًا مثل `sms` وأضف إليه معرّفًا فريدًا في النهاية، مثل بعض الكلمات العشوائية أو اسمك.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. شغّل الأمر التالي لإنشاء Function App:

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

عند تطوير تطبيق Functions، خزّنت بعض الإعدادات في الملف `local.settings.json` لتخزين سلاسل الاتصال الخاصة بـ IoT Hub. يجب كتابة هذه الإعدادات في إعدادات التطبيق في Function App على Azure كي تتمكن تعليمتك البرمجية من استخدامها.

> 🎓 الملف `local.settings.json` مخصص لإعدادات التطوير المحلي فقط، ولا ينبغي إدراجه في نظام التحكم بمصدر التعليمات البرمجية، مثل GitHub. عند النشر على السحابة، تُستخدم إعدادات التطبيق. إعدادات التطبيق هي أزواج من المفاتيح/والقيم المستضافة على السحابة، وتُقرأ من متغيرات البيئة إما في تعليمتك البرمجية أو بواسطة بيئة التشغيل عند توصيل تعليمتك البرمجية بـ IoT Hub.

1. شغّل الأمر التالي لتعيين إعداد `IOT_HUB_CONNECTION_STRING` ضمن إعدادات التطبيق في Functions App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    استبدل `<functions_app_name>` باسم Functions App الذي استخدمته.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. كرّر الخطوة أعلاه، لكن عيّن قيمة `REGISTRY_MANAGER_CONNECTION_STRING` إلى القيمة المقابلة من ملف `local.settings.json` .

عند تشغيل هذه الأوامر، ستُخرج أيضًا قائمة بجميع إعدادات التطبيق الخاصة بتطبيق Functions. يمكنك استخدام هذه القائمة للتحقق من ضبط قيمك على النحو الصحيح.

> ستلاحظ وجود قيمة مضبوطة مسبقًا لـ `AzureWebJobsStorage`. في ملف `local.settings.json` ، تم ضبطها على قيمة تستخدم محاكي التخزين المحلي. عند إنشاء Functions App، مرّرت حساب التخزين كمعلمة، وضُبطت هذه القيمة تلقائيًا ضمن هذا الإعداد.

### المهمة - نشر تطبيق Functions على السحابة

بعد أن أصبح تطبيق Functions جاهزًا، يمكن نشر تعليمتك البرمجية.

1. شغّل الأمر التالي من طرفية VS Code لنشر تطبيق Functions:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    استبدل `<functions_app_name>` باسم Functions App الذي استخدمته.

ستُجمع التعليمة البرمجية في حزمة وتُرسل إلى Functions App، حيث سيتم نشرها وتشغيلها. سيظهر قدر كبير من مخرجات وحدة التحكم، وينتهي بتأكيد النشر وقائمة بالدوال المنشورة. في هذه الحالة، لن تحتوي القائمة إلا على المشغّل.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

تأكد من تشغيل جهاز IoT. غيّر مستويات الرطوبة بتعديل رطوبة التربة أو بتحريك المستشعر إلى التربة وخارجها. سترى المرحّل يعمل ويتوقف مع تغيّر رطوبة التربة.

---

## 🚀 التحدي

في الدرس السابق، أدرت توقيت المرحّل بإلغاء الاشتراك في رسائل MQTT أثناء تشغيل المرحّل، ولمدة قصيرة بعد إيقافه. لا يمكنك استخدام هذه الطريقة هنا، إذ لا يمكنك إلغاء الاشتراك في مشغّل IoT Hub.

فكّر في طرق مختلفة يمكنك من خلالها معالجة هذا الأمر في تطبيق Functions.

## اختبار ما بعد المحاضرة

[اختبار ما بعد المحاضرة](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## مراجعة ودراسة ذاتية

* اقرأ عن الحوسبة عديمة الخوادم على صفحة [الحوسبة عديمة الخوادم في ويكيبيديا](https://wikipedia.org/wiki/Serverless_computing)
* اقرأ عن استخدام الحوسبة عديمة الخوادم في Azure، بما في ذلك بعض الأمثلة الإضافية، في منشور المدونة [استخدم الحوسبة عديمة الخوادم لتلبية احتياجات إنترنت الأشياء لديك من مدونة Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* تعرّف على المزيد حول Azure Functions على قناة [Azure Functions على YouTube](https://www.youtube.com/c/AzureFunctions)

## الواجب

[أضف تحكمًا يدويًا بالمرحّل](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->