# Wio Terminal

إن [Wio Terminal من Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) هو متحكّم دقيق متوافق مع Arduino، ومزوّد بشبكة WiFi وبعض المستشعرات والمشغّلات المدمجة، بالإضافة إلى منافذ لإضافة مزيد من المستشعرات والمشغّلات باستخدام منظومة عتاد تُسمّى [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![جهاز Wio Terminal من Seeed Studios](../../../../../translated_images/ar/wio-terminal.b8299ee16587db9a.webp)

## الإعداد

لاستخدام Wio Terminal، ستحتاج إلى تثبيت بعض البرامج المجانية على جهاز الكمبيوتر. وستحتاج أيضًا إلى تحديث البرنامج الثابت لجهاز Wio Terminal قبل أن تتمكن من الاتصال بشبكة WiFi.

### مهمة - الإعداد

ثبّت البرامج المطلوبة وحدّث البرنامج الثابت.

1. ثبّت Visual Studio Code (VS Code). هذا هو المحرر الذي ستستخدمه لكتابة التعليمات البرمجية لجهازك بلغة C/C++. راجع [وثائق VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) للحصول على تعليمات تثبيت VS Code.

    > 💁 من بيئات التطوير المتكاملة الشائعة الأخرى لتطوير Arduino [Arduino IDE](https://www.arduino.cc/en/software). إذا كنت معتادًا بالفعل على هذه الأداة، فيمكنك استخدامها بدلًا من VS Code وPlatformIO، لكن الدروس ستقدم التعليمات استنادًا إلى استخدام VS Code.

1. ثبّت إضافة PlatformIO في VS Code. هذه إضافة لـ VS Code تدعم برمجة المتحكّمات الدقيقة بلغة C/C++. راجع [وثائق إضافة PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) للحصول على تعليمات تثبيت هذه الإضافة في VS Code. تعتمد هذه الإضافة على إضافة Microsoft C/C++ للعمل مع التعليمات البرمجية المكتوبة بلغتي C وC++، وتُثبّت إضافة C/C++ تلقائيًا عند تثبيت PlatformIO.

1. صِل جهاز Wio Terminal بجهاز الكمبيوتر. يحتوي Wio Terminal على منفذ USB-C في الأسفل، ويجب توصيله بمنفذ USB في جهاز الكمبيوتر. يأتي Wio Terminal مع كابل USB-C إلى USB-A، لكن إذا كان جهاز الكمبيوتر يحتوي على منافذ USB-C فقط، فستحتاج إلى كابل USB-C أو محوّل USB-A إلى USB-C.

1. اتبع التعليمات الواردة في [وثائق نظرة عامة على WiFi في Wio Terminal Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) لإعداد Wio Terminal وتحديث البرنامج الثابت.

## مرحبًا بالعالم

من المعتاد عند البدء باستخدام لغة برمجة أو تقنية جديدة إنشاء تطبيق «مرحبًا بالعالم» - وهو تطبيق صغير يعرض شيئًا مثل النص `"Hello World"` لإظهار أن جميع الأدوات قد أُعدّت إعدادًا صحيحًا.

سيضمن تطبيق Hello World لجهاز Wio Terminal تثبيت Visual Studio Code على نحو صحيح مع PlatformIO وإعداده لتطوير المتحكّمات الدقيقة.

### إنشاء مشروع PlatformIO

الخطوة الأولى هي إنشاء مشروع جديد باستخدام PlatformIO وإعداده لجهاز Wio Terminal.

#### مهمة - إنشاء مشروع PlatformIO

أنشئ مشروع PlatformIO.

1. صِل جهاز Wio Terminal بجهاز الكمبيوتر

1. شغّل VS Code

1. ستظهر أيقونة PlatformIO في شريط القوائم الجانبي:

    ![خيار قائمة PlatformIO](../../../../../translated_images/ar/vscode-platformio-menu.297be26b9733e5c4.webp)

    حدّد عنصر القائمة هذا، ثم حدّد *PIO Home -> فتح*

    ![خيار فتح PlatformIO](../../../../../translated_images/ar/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. من شاشة الترحيب، حدّد زر **+ مشروع جديد** زر

    ![زر المشروع الجديد](../../../../../translated_images/ar/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. أعد إعداد المشروع في *معالج المشروع*:

    1. سمِّ مشروعك `nightlight`

    1. من القائمة المنسدلة *اللوحة* اكتب `WIO` لتصفية اللوحات، ثم حدّد *Seeeduino Wio Terminal*

    1. اترك *إطار العمل* على *Arduino*

    1. إما أن تترك مربع الاختيار *استخدام الموقع الافتراضي* محددًا، أو أزل التحديد واختر موقعًا لمشروعك

    1. حدّد زر **إنهاء** زر

    ![معالج المشروع بعد اكتماله](../../../../../translated_images/ar/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    سينزّل PlatformIO المكوّنات اللازمة لتجميع التعليمات البرمجية لجهاز Wio Terminal، وينشئ مشروعك. قد يستغرق ذلك بضع دقائق.

### استكشاف مشروع PlatformIO

سيعرض مستكشف VS Code عددًا من الملفات والمجلدات التي أنشأها معالج PlatformIO.

#### المجلدات

* `.pio` - يحتوي هذا المجلد على بيانات مؤقتة يحتاج إليها PlatformIO، مثل المكتبات أو التعليمات البرمجية المجمّعة. يُعاد إنشاؤه تلقائيًا عند حذفه، ولا تحتاج إلى إضافته إلى نظام التحكم بالمصدر عند مشاركة مشروعك على مواقع مثل GitHub.
* `.vscode` - يحتوي هذا المجلد على الإعدادات التي يستخدمها PlatformIO وVS Code. يُعاد إنشاؤه تلقائيًا عند حذفه، ولا تحتاج إلى إضافته إلى نظام التحكم بالمصدر عند مشاركة مشروعك على مواقع مثل GitHub.
* `include` - هذا المجلد مخصص لملفات الترويسة الخارجية اللازمة عند إضافة مكتبات إضافية إلى التعليمات البرمجية. لن تستخدم هذا المجلد في أي من هذه الدروس.
* `lib` - هذا المجلد مخصص للمكتبات الخارجية التي تريد استدعاءها من التعليمات البرمجية. لن تستخدم هذا المجلد في أي من هذه الدروس.
* `src` - يحتوي هذا المجلد على التعليمات البرمجية المصدرية الرئيسية لتطبيقك. سيحتوي في البداية على ملف واحد - `main.cpp`.
* `test` - هذا المجلد هو المكان الذي تضع فيه اختبارات الوحدات البرمجية الخاصة بك

#### الملفات

* `main.cpp` - يحتوي هذا الملف في المجلد `src` على نقطة دخول تطبيقك. افتح هذا الملف، وستجد فيه التعليمات البرمجية التالية:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    عند بدء تشغيل الجهاز، سيُشغّل إطار عمل Arduino الدالة `setup` مرة واحدة، ثم يشغّل الدالة `loop` مرارًا وتكرارًا إلى أن يُطفأ الجهاز.

* `.gitignore` - يسرد هذا الملف الملفات والمجلدات التي ينبغي تجاهلها عند إضافة التعليمات البرمجية إلى نظام التحكم بالمصدر git، مثل رفعها إلى مستودع على GitHub.

* `platformio.ini` - يحتوي هذا الملف على إعدادات جهازك وتطبيقك. افتحه، وستجد فيه التعليمات البرمجية التالية:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    يحتوي القسم `[env:seeed_wio_terminal]` على إعدادات Wio Terminal. يمكنك استخدام عدة أقسام `env` لذا يمكن تجميع تعليماتك البرمجية لعدة لوحات.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` يحدد العتاد الذي يستخدمه Wio Terminal (متحكّم دقيق يعتمد على ATSAMD51)
  * `board = seeed_wio_terminal` يحدد نوع لوحة المتحكّم الدقيق (جهاز Wio Terminal)
  * `framework = arduino` يحدد أن هذا المشروع يستخدم إطار عمل Arduino.

### كتابة تطبيق Hello World

أنت الآن جاهز لكتابة تطبيق Hello World.

#### مهمة - كتابة تطبيق Hello World

اكتب تطبيق Hello World.

1. افتح ملف `main.cpp` في VS Code

1. غيّر التعليمات البرمجية لتطابق ما يلي:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    تهيّئ الدالة `setup` اتصالًا بالمنفذ التسلسلي - في هذه الحالة، منفذ USB المستخدم لتوصيل Wio Terminal بجهاز الكمبيوتر. والوسيط `9600` هو [معدل البود](https://wikipedia.org/wiki/Symbol_rate) (المعروف أيضًا باسم معدل الرموز)أو سرعة إرسال البيانات عبر المنفذ التسلسلي بالبت في الثانية. يعني هذا الإعداد إرسال 9,600 بت (من 0 و1) من البيانات كل ثانية. ثم ينتظر حتى يصبح المنفذ التسلسلي جاهزًا.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. ضع جهاز Wio Terminal في وضع التحميل. ستحتاج إلى القيام بذلك في كل مرة تحمّل فيها تعليمات برمجية جديدة إلى الجهاز:

    1. اسحب مفتاح الطاقة إلى الأسفل مرتين بسرعة - سيعود تلقائيًا إلى وضع التشغيل في كل مرة.

    1. تحقق من مؤشر LED الأزرق للحالة الموجود على يمين منفذ USB. ينبغي أن يومض.
    
    [![فيديو يوضّح كيفية وضع Wio Terminal في وضع التحميل](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    انقر على الصورة أعلاه لمشاهدة فيديو يوضّح كيفية القيام بذلك.

1. أنشئ التعليمات البرمجية وحمّلها إلى Wio Terminal

    1. افتح لوحة أوامر VS Code

    1. اكتب `PlatformIO Upload` للبحث عن خيار التحميل، ثم حدّد *PlatformIO: Upload*

        ![خيار التحميل في PlatformIO ضمن لوحة الأوامر](../../../../../translated_images/ar/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        سينشئ PlatformIO التعليمات البرمجية تلقائيًا، إذا لزم الأمر، قبل تحميلها.

    1. سيُجمّع التطبيق البرمجي ويُحمّل إلى Wio Terminal

        > 💁 إذا كنت تستخدم macOS، فسيظهر إشعار بشأن *إخراج القرص بطريقة غير سليمة* . يحدث ذلك لأن Wio Terminal يُثبّت كمحرك أقراص أثناء عملية تحميل البرنامج الثابت، ثم يُفصل عند كتابة التعليمات البرمجية المجمّعة إلى الجهاز. يمكنك تجاهل هذا الإشعار.

    ⚠️ إذا ظهرت أخطاء تفيد بأن منفذ التحميل غير متاح، فتأكد أولًا من توصيل Wio Terminal بجهاز الكمبيوتر وتشغيله باستخدام المفتاح الموجود على الجانب الأيسر من الشاشة، ومن ضبطه على وضع التحميل. ينبغي أن يكون الضوء الأخضر في الأسفل مضاءً، وأن يومض الضوء الأزرق. إذا استمر ظهور الخطأ، فاسحب مفتاح التشغيل/والإيقاف إلى الأسفل مرتين متتاليتين بسرعة لإجبار Wio Terminal على الدخول في وضع التحميل، ثم حاول التحميل مجددًا.

يحتوي PlatformIO على شاشة مراقبة تسلسلية يمكنها مراقبة البيانات المرسلة عبر كابل USB من Wio Terminal. يتيح لك ذلك مراقبة البيانات التي يرسلها الأمر `Serial.println("Hello World");` .

1. افتح لوحة أوامر VS Code

1. اكتب `PlatformIO Serial` للبحث عن خيار شاشة المراقبة التسلسلية، ثم حدّد *PlatformIO: Serial Monitor*

    ![خيار شاشة المراقبة التسلسلية في PlatformIO ضمن لوحة الأوامر](../../../../../translated_images/ar/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    ستُفتح نافذة طرفية جديدة، وستُعرض فيها البيانات المرسلة عبر المنفذ التسلسلي مباشرةً:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` ستطبع إلى شاشة المراقبة التسلسلية كل 5 ثوانٍ.

> 💁 يمكنك العثور على هذه التعليمات البرمجية في مجلد [التعليمات البرمجية/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 نجح برنامج «مرحبًا بالعالم» الخاص بك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->