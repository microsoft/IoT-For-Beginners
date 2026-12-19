# حاسوب أحادي اللوحة افتراضي

بدلاً من شراء جهاز إنترنت الأشياء مع المستشعرات والمشغّلات، يمكنك استخدام حاسوبك لمحاكاة أجهزة إنترنت الأشياء. يتيح لك مشروع [CounterFit](https://github.com/CounterFit-IoT/CounterFit) تشغيل تطبيق محلياً يحاكي أجهزة إنترنت الأشياء مثل المستشعرات والمشغّلات، والوصول إلى المستشعرات والمشغّلات من شيفرة Python محلية مكتوبة بالطريقة نفسها التي ستكتب بها الشيفرة على Raspberry Pi باستخدام أجهزة فعلية.

## الإعداد

لاستخدام CounterFit، ستحتاج إلى تثبيت بعض البرامج المجانية على حاسوبك.

### المهمة

ثبّت البرامج المطلوبة.

1. ثبّت Python. راجع [صفحة تنزيلات Python](https://www.python.org/downloads/) للحصول على تعليمات تثبيت أحدث إصدار من Python.

1. ثبّت Visual Studio Code (VS Code). هذا هو المحرر الذي ستستخدمه لكتابة شيفرة جهازك الافتراضي بلغة Python. راجع [وثائق VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) للحصول على تعليمات تثبيت VS Code.

    > 💁 يمكنك استخدام أي بيئة تطوير متكاملة أو محرر Python تفضّله في هذه الدروس، لكن التعليمات ستعتمد على استخدام VS Code.

1. ثبّت إضافة Pylance لـ VS Code. هذه إضافة لـ VS Code توفّر دعماً للغة Python. راجع [وثائق إضافة Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) للحصول على تعليمات تثبيت هذه الإضافة في VS Code.

سترد تعليمات تثبيت تطبيق CounterFit وإعداده في الوقت المناسب ضمن تعليمات المهمة، إذ يُثبّت على أساس كل مشروع على حدة.

## مرحباً بالعالم

من المعتاد عند البدء بلغة برمجة أو تقنية جديدة إنشاء تطبيق «مرحباً بالعالم» - وهو تطبيق صغير يعرض شيئاً مثل النص `"Hello World"` لإظهار أن جميع الأدوات قد أُعدّت بشكل صحيح.

سيتأكد تطبيق «مرحباً بالعالم» لأجهزة إنترنت الأشياء الافتراضية من تثبيت Python وVisual Studio Code بشكل صحيح. وسيتصل أيضاً بـ CounterFit للمستشعرات والمشغّلات الافتراضية لإنترنت الأشياء. لن يستخدم أي أجهزة فعلية، بل سيتصل للتأكد من أن كل شيء يعمل.

سيكون هذا التطبيق في مجلد اسمه `nightlight`، وسيُعاد استخدامه مع شيفرة مختلفة في أجزاء لاحقة من هذه المهمة لبناء تطبيق المصباح الليلي.

### إعداد بيئة Python افتراضية

من الميزات القوية في Python إمكانية تثبيت [حزم Pip](https://pypi.org) - وهي حزم من الشيفرة كتبها أشخاص آخرون ونشروها على الإنترنت. يمكنك تثبيت حزمة Pip على حاسوبك بأمر واحد، ثم استخدام تلك الحزمة في شيفرتك. ستستخدم Pip لتثبيت حزمة تتيح الاتصال بـ CounterFit.

افتراضياً، عند تثبيت حزمة، تصبح متاحة في كل مكان على حاسوبك، وقد يؤدي ذلك إلى مشكلات في إصدارات الحزم، مثل اعتماد تطبيق على إصدار من حزمة يتعطل عند تثبيت إصدار جديد لتطبيق آخر. للتغلب على هذه المشكلة، يمكنك استخدام [بيئة Python افتراضية](https://docs.python.org/3/library/venv.html)، وهي في الأساس نسخة من Python في مجلد مخصص؛ وعند تثبيت حزم Pip، تُثبّت في ذلك المجلد فقط.

> 💁 إذا كنت تستخدم Raspberry Pi، فلن تحتاج إلى إعداد بيئة افتراضية على هذا الجهاز لإدارة حزم Pip؛ بل ستستخدم الحزم العامة، لأن حزم Grove تُثبّت عالمياً بواسطة برنامج التثبيت النصي.

#### المهمة - إعداد بيئة Python افتراضية

أعدّ بيئة Python افتراضية وثبّت حزم Pip الخاصة بـ CounterFit.

1. من الطرفية أو سطر الأوامر، نفّذ الأمر التالي في موقع تختاره لإنشاء دليل جديد والانتقال إليه:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. نفّذ الآن الأمر التالي لإنشاء بيئة افتراضية داخل المجلد `.venv` المجلد

    ```sh
    python3 -m venv .venv
    ```

    > 💁 يجب أن تستدعي صراحةً `python3` لإنشاء البيئة الافتراضية، تحسباً لوجود Python 2 مثبتاً بالإضافة إلى Python 3 (أحدث إصدار). إذا كان Python2 مثبتاً، فسيؤدي استدعاء `python` إلى استخدام Python 2 بدلاً من Python 3

1. فعّل البيئة الافتراضية:

    * في Windows:
        * إذا كنت تستخدم موجه الأوامر، أو موجه الأوامر من خلال Windows Terminal، فنفّذ:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * إذا كنت تستخدم PowerShell، فنفّذ:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > إذا ظهر لك خطأ يفيد بتعطيل تشغيل البرامج النصية على هذا النظام، فستحتاج إلى تمكين تشغيلها بتعيين سياسة تنفيذ مناسبة. يمكنك فعل ذلك بتشغيل PowerShell كمسؤول، ثم تنفيذ الأمر التالي:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            أدخل `Y` عندما يُطلب منك التأكيد. ثم أعد تشغيل PowerShell وحاول مرة أخرى.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 ينبغي تنفيذ هذه الأوامر من الموقع نفسه الذي نفّذت منه الأمر لإنشاء البيئة الافتراضية. لن تحتاج أبداً إلى الانتقال إلى المجلد `.venv` ؛ عليك دائماً تنفيذ أمر التفعيل وأي أوامر لتثبيت الحزم أو تشغيل الشيفرة من المجلد الذي كنت فيه عند إنشاء البيئة الافتراضية.

1. بعد تفعيل البيئة الافتراضية، سيشغّل الأمر الافتراضي `python` إصدار Python الذي استُخدم لإنشاء البيئة الافتراضية. نفّذ الأمر التالي لمعرفة الإصدار:

    ```sh
    python --version
    ```

    ينبغي أن يتضمن الناتج ما يلي:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 قد يختلف إصدار Python لديك، ما دام الإصدار 3.6 أو أحدث فأنت على ما يرام. وإلا فاحذف هذا المجلد وثبّت إصداراً أحدث من Python ثم حاول مرة أخرى.

1. نفّذ الأوامر التالية لتثبيت حزم Pip الخاصة بـ CounterFit. تتضمن هذه الحزم تطبيق CounterFit الرئيسي، بالإضافة إلى طبقات التوافق لأجهزة Grove. تتيح لك هذه الطبقات كتابة الشيفرة كما لو كنت تبرمج باستخدام مستشعرات ومشغّلات فعلية من منظومة Grove، ولكنها متصلة بأجهزة إنترنت الأشياء افتراضية.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    لن تُثبّت حزم pip هذه إلا في البيئة الافتراضية، ولن تكون متاحة خارجها.

### كتابة الشيفرة

بعد أن تصبح بيئة Python الافتراضية جاهزة، يمكنك كتابة شيفرة تطبيق «مرحباً بالعالم».

#### المهمة - كتابة الشيفرة

أنشئ تطبيق Python لطباعة `"Hello World"` في وحدة التحكم.

1. من الطرفية أو سطر الأوامر، نفّذ الأمر التالي داخل البيئة الافتراضية لإنشاء ملف Python اسمه `app.py`:

    * نفّذ ما يلي في Windows:

        ```cmd
        type nul > app.py
        ```

    * في macOS أو Linux، نفّذ:

        ```cmd
        touch app.py
        ```

1. افتح المجلد الحالي في VS Code:

    ```sh
    code .
    ```

    > 💁 إذا أعادت الطرفية `command not found` على macOS، فهذا يعني أن VS Code لم يُضف إلى PATH. يمكنك إضافة VS Code إلى PATH باتباع التعليمات في [قسم التشغيل من سطر الأوامر في وثائق VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) ثم نفّذ الأمر. يُضاف VS Code إلى PATH افتراضياً في Windows وLinux.

1. عند تشغيل VS Code، سيُفعّل بيئة Python الافتراضية. ستظهر البيئة الافتراضية المحددة في شريط الحالة السفلي:

    ![يعرض VS Code البيئة الافتراضية المحددة](../../../../../translated_images/ar/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. إذا كانت طرفية VS Code قيد التشغيل بالفعل عند بدء تشغيل VS Code، فلن تكون البيئة الافتراضية مفعّلة فيها. وأسهل طريقة هي إنهاء الطرفية باستخدام زر **إنهاء مثيل الطرفية النشط** :

    ![زر إنهاء مثيل الطرفية النشط في VS Code](../../../../../translated_images/ar/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    يمكنك معرفة ما إذا كانت البيئة الافتراضية مفعّلة في الطرفية من اسم البيئة الافتراضية الذي يظهر بادئةً لمطالبة الطرفية. على سبيل المثال، قد يكون:

    ```sh
    (.venv) ➜  nightlight
    ```

    إذا لم يظهر `.venv` كبادئة لمطالبة الطرفية، فهذا يعني أن البيئة الافتراضية غير مفعّلة في الطرفية.

1. شغّل طرفية جديدة في VS Code باختيار *طرفية -> طرفية جديدة، أو بالضغط على `` CTRL+` ``. ستُحمّل الطرفية الجديدة البيئة الافتراضية، وسيظهر فيها استدعاء تفعيلها. وستتضمن المطالبة أيضاً اسم البيئة الافتراضية (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. افتح الملف `app.py` من مستكشف VS Code وأضف الشيفرة التالية:

    ```python
    print('Hello World!')
    ```

    الدالة `print` تطبع في وحدة التحكم كل ما يُمرر إليها.

1. من طرفية VS Code، نفّذ الأمر التالي لتشغيل تطبيق Python:

    ```sh
    python app.py
    ```

    سيظهر الناتج التالي:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 نجح برنامج «مرحباً بالعالم»!

### اتصل بـ «الأجهزة»

في الخطوة الثانية من «مرحباً بالعالم»، ستشغّل تطبيق CounterFit وتوصل شيفرتك به. وهذا يعادل افتراضياً توصيل بعض أجهزة إنترنت الأشياء بلوحة تطوير.

#### المهمة - الاتصال بـ «الأجهزة»

1. من طرفية VS Code، شغّل تطبيق CounterFit باستخدام الأمر التالي:

    ```sh
    counterfit
    ```

    سيبدأ التطبيق بالعمل وسيفتح في متصفح الويب:

    ![The Counter Fit app running in a browser](../../../../../translated_images/ar/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. أضف الشيفرة التالية إلى أعلى `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    تستورد هذه الشيفرة `CounterFitConnection` الفئة من الوحدة `counterfit_connection` ، والتي تأتي من حزمة pip `counterfit-connection` التي ثبّتها سابقاً. ثم تهيّئ اتصالاً بتطبيق CounterFit الذي يعمل على `127.0.0.1`، وهو عنوان IP يمكنك استخدامه دائماً للوصول إلى حاسوبك المحلي (ويُشار إليه غالباً باسم *localhost*)، على المنفذ 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. ستحتاج إلى تشغيل طرفية جديدة في VS Code باختيار زر **إنشاء طرفية متكاملة جديدة** . والسبب هو أن تطبيق CounterFit يعمل في الطرفية الحالية.

    ![زر إنشاء طرفية متكاملة جديدة في VS Code](../../../../../translated_images/ar/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. في هذه الطرفية الجديدة، شغّل الملف `app.py` كما فعلت سابقاً. ستتغير حالة CounterFit إلى **متصل** وسيضيء مؤشر LED.

    ![يعرض Counter Fit حالة الاتصال](../../../../../translated_images/ar/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 يمكنك العثور على هذه الشيفرة في مجلد [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 نجح اتصالك بالأجهزة!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->