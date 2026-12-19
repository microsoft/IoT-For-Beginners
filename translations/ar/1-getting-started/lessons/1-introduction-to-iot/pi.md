# Raspberry Pi

إن [Raspberry Pi](https://raspberrypi.org) هو حاسوب ذو لوحة واحدة. يمكنك إضافة المستشعرات والمشغلات باستخدام مجموعة واسعة من الأجهزة والأنظمة، وفي هذه الدروس سنستخدم نظامًا للأجهزة يُسمى [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). ستبرمج Raspberry Pi وتصل إلى مستشعرات Grove باستخدام Python.

![جهاز Raspberry Pi 4](../../../../../translated_images/ar/raspberry-pi-4.fd4590d308c3d456.webp)

## الإعداد

إذا كنت تستخدم Raspberry Pi بوصفه جهاز إنترنت الأشياء لديك، فلديك خياران - يمكنك متابعة جميع هذه الدروس وكتابة التعليمات البرمجية مباشرةً على Raspberry Pi، أو الاتصال عن بُعد بجهاز Raspberry Pi «بلا شاشة» وكتابة التعليمات البرمجية من حاسوبك.

قبل البدء، عليك أيضًا توصيل Grove Base Hat بجهاز Raspberry Pi.

### المهمة - الإعداد

ثبّت Grove Base Hat على Raspberry Pi واضبط إعداداته

1. وصّل Grove Base Hat بجهاز Raspberry Pi. يتناسب المقبس الموجود على اللوحة فوق جميع دبابيس GPIO في Raspberry Pi، وينزلق بالكامل فوقها ليستقر بإحكام في مكانه. توضع اللوحة فوق Raspberry Pi وتغطيه.

    ![تركيب لوحة Grove](../../../../../images/pi-grove-hat-fitting.gif)

1. حدّد الطريقة التي تريد استخدامها للبرمجة على Raspberry Pi، وانتقل إلى القسم المناسب أدناه:

    * [العمل مباشرةً على Raspberry Pi](#work-directly-on-your-pi)
    * [الوصول عن بُعد لبرمجة Raspberry Pi](#remote-access-to-code-the-pi)

### العمل مباشرةً على Raspberry Pi

إذا كنت تريد العمل مباشرةً على Raspberry Pi، فيمكنك استخدام إصدار سطح المكتب من Raspberry Pi OS وتثبيت جميع الأدوات التي تحتاج إليها.

#### المهمة - العمل مباشرةً على Raspberry Pi

إعداد Raspberry Pi للتطوير.

1. اتبع التعليمات الواردة في [دليل إعداد Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) لإعداد Raspberry Pi وتوصيله بلوحة مفاتيح/وفأرة/وشاشة، وتوصيله بشبكة Wi-Fi أو شبكة Ethernet، وتحديث البرنامج.

لبرمجة Raspberry Pi باستخدام مستشعرات Grove ومشغلاتها، ستحتاج إلى تثبيت محرر يتيح لك كتابة التعليمات البرمجية للجهاز، بالإضافة إلى مكتبات وأدوات متنوعة تتفاعل مع أجهزة Grove.

1. بعد إعادة تشغيل Raspberry Pi، شغّل الطرفية بالنقر على **الطرفية** في شريط القائمة العلوي، أو باختيار *القائمة -> الملحقات -> الطرفية*

1. نفّذ الأمر التالي للتأكد من أن نظام التشغيل والبرامج المثبتة محدّثة:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. نفّذ الأوامر التالية لتثبيت جميع المكتبات اللازمة لأجهزة Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    يبدأ هذا بتثبيت Git، إلى جانب Pip لتثبيت حزم Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. أعِد تشغيل Raspberry Pi إما باستخدام القائمة أو بتنفيذ الأمر التالي في الطرفية:

    ```sh
    sudo reboot
    ```

1. بعد إعادة تشغيل Raspberry Pi، شغّل الطرفية مجددًا ونفّذ الأمر التالي لتثبيت [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - وهو المحرر الذي ستستخدمه لكتابة التعليمات البرمجية لجهازك بلغة Python.

    ```sh
    sudo apt install code
    ```

    بعد تثبيته، سيكون VS Code متاحًا من القائمة العلوية.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. ثبّت Pylance. إنه ملحق لـ VS Code يوفّر دعمًا للغة Python. راجع [وثائق ملحق Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) للاطلاع على تعليمات تثبيت هذا الملحق في VS Code.

### الوصول عن بُعد لبرمجة Raspberry Pi

بدلًا من كتابة التعليمات البرمجية مباشرةً على Raspberry Pi، يمكنك تشغيله «بلا شاشة»، أي من دون توصيله بلوحة مفاتيح/وفأرة/وشاشة، ثم إعداده والبرمجة عليه من حاسوبك باستخدام Visual Studio Code.

#### إعداد نظام تشغيل Raspberry Pi

للبرمجة عن بُعد، يجب تثبيت نظام تشغيل Raspberry Pi على بطاقة SD.

##### المهمة - إعداد نظام تشغيل Raspberry Pi

إعداد نظام تشغيل Raspberry Pi للعمل بلا شاشة.

1. نزّل **Raspberry Pi Imager** من [صفحة برامج Raspberry Pi OS](https://www.raspberrypi.org/software/) وثبّته

1. أدخل بطاقة SD في حاسوبك، واستخدم محوّلًا عند الحاجة

1. شغّل Raspberry Pi Imager

1. في Raspberry Pi Imager، حدّد زر **CHOOSE OS** ثم اختر *Raspberry Pi OS (Other)*, ثم *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager مع تحديد Raspberry Pi OS Lite](../../../../../translated_images/ar/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite هو إصدار من Raspberry Pi OS لا يتضمن واجهة سطح المكتب أو الأدوات المعتمدة على واجهة المستخدم. لا تحتاج إليها عند استخدام Raspberry Pi بلا شاشة، كما أنها تجعل التثبيت أصغر ووقت الإقلاع أسرع.

1. حدّد زر **CHOOSE STORAGE** ثم اختر بطاقة SD

1. شغّل **Advanced Options** بالضغط على `Ctrl+Shift+X`. تتيح هذه الخيارات إجراء بعض الإعدادات المسبقة لنظام Raspberry Pi OS قبل كتابته على بطاقة SD.

    1. حدّد مربع الاختيار **Enable SSH** واضبط كلمة مرور للمستخدم `pi` . ستكون هذه هي كلمة المرور التي تستخدمها لتسجيل الدخول إلى Raspberry Pi لاحقًا.

    1. إذا كنت تخطط للاتصال بـ Raspberry Pi عبر Wi-Fi، فحدّد مربع الاختيار **Configure WiFi** وأدخل SSID لشبكة Wi-Fi وكلمة مرورها، وحدّد بلد شبكة Wi-Fi أيضًا. لا تحتاج إلى ذلك إذا كنت ستستخدم كابل Ethernet. تأكد من أن الشبكة التي تتصل بها هي الشبكة نفسها التي يتصل بها حاسوبك.

    1. حدّد مربع الاختيار **Set locale settings** واضبط بلدك ومنطقتك الزمنية

    1. حدّد زر **SAVE** ‏

1. حدّد زر **WRITE** لكتابة نظام التشغيل على بطاقة SD. إذا كنت تستخدم macOS، فسيُطلب منك إدخال كلمة مرورك، لأن الأداة الأساسية التي تكتب صور الأقراص تحتاج إلى صلاحيات خاصة.

ستتم كتابة نظام التشغيل على بطاقة SD، وبعد اكتمال العملية سيُخرج نظام التشغيل البطاقة ويُعلمك بذلك. أخرج بطاقة SD من حاسوبك، وأدخلها في Raspberry Pi، وشغّله وانتظر نحو دقيقتين حتى يقلع على النحو الصحيح.

#### الاتصال بـ Raspberry Pi

الخطوة التالية هي الوصول إلى Raspberry Pi عن بُعد. يمكنك القيام بذلك باستخدام `ssh`، المتوفر على macOS وLinux والإصدارات الحديثة من Windows.

##### المهمة - الاتصال بـ Raspberry Pi

الوصول إلى Raspberry Pi عن بُعد.

1. شغّل الطرفية أو موجه الأوامر، وأدخل الأمر التالي للاتصال بـ Raspberry Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    إذا كنت تستخدم إصدارًا أقدم من Windows لا يتضمن `ssh` مثبّتًا، فيمكنك استخدام OpenSSH. يمكنك العثور على تعليمات التثبيت في [وثائق تثبيت OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. من المفترض أن يتصل هذا بـ Raspberry Pi ويطلب كلمة المرور.

    إن إمكانية العثور على الحواسيب في شبكتك باستخدام `<hostname>.local` إضافة حديثة نسبيًا إلى Linux وWindows. إذا كنت تستخدم Linux أو Windows وظهرت لك أخطاء تفيد بتعذر العثور على اسم المضيف، فستحتاج إلى تثبيت برامج إضافية لتمكين شبكات ZeroConf (وتُعرف أيضًا لدى Apple باسم Bonjour):

    1. إذا كنت تستخدم Linux، فثبّت Avahi باستخدام الأمر التالي:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. إذا كنت تستخدم Windows، فإن أسهل طريقة لتمكين ZeroConf هي تثبيت [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). ويمكنك أيضًا تثبيت [iTunes for Windows](https://www.apple.com/itunes/download/) للحصول على إصدار أحدث من الأداة (غير المتاحة بصورة مستقلة).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. أدخل كلمة المرور التي عيّنتها في الخيارات المتقدمة في Raspberry Pi Imager

#### إعداد البرامج على Raspberry Pi

بعد الاتصال بـ Raspberry Pi، عليك التأكد من أن نظام التشغيل محدّث، وتثبيت مكتبات وأدوات متنوعة تتفاعل مع أجهزة Grove.

##### المهمة - إعداد البرامج على Raspberry Pi

اضبط برامج Raspberry Pi المثبتة وثبّت مكتبات Grove.

1. من جلسة `ssh` ، نفّذ الأمر التالي لتحديث Raspberry Pi ثم إعادة تشغيله:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    سيتم تحديث Raspberry Pi وإعادة تشغيله. وستنتهي جلسة `ssh` عند إعادة تشغيل Raspberry Pi، لذا انتظر نحو 30 ثانية ثم أعد الاتصال.

1. من جلسة `ssh` بعد إعادة الاتصال، نفّذ الأوامر التالية لتثبيت جميع المكتبات اللازمة لأجهزة Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    يبدأ هذا بتثبيت Git، إلى جانب Pip لتثبيت حزم Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. أعِد تشغيل Raspberry Pi بتنفيذ الأمر التالي:

    ```sh
    sudo reboot
    ```

    ستنتهي جلسة `ssh` عند إعادة تشغيل Raspberry Pi. لا حاجة إلى إعادة الاتصال.

#### إعداد VS Code للوصول عن بُعد

بعد إعداد Raspberry Pi، يمكنك الاتصال به باستخدام Visual Studio Code ((VS Code)) من حاسوبك - وهو محرر نصوص مجاني للمطورين ستستخدمه لكتابة التعليمات البرمجية لجهازك بلغة Python.

##### المهمة - إعداد VS Code للوصول عن بُعد

ثبّت البرامج المطلوبة واتصل بـ Raspberry Pi عن بُعد.

1. ثبّت VS Code على حاسوبك باتباع [وثائق VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. اتبع التعليمات الواردة في [وثائق تطوير VS Code عن بُعد باستخدام SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) لتثبيت المكونات المطلوبة

1. اتبع التعليمات نفسها لتوصيل VS Code بـ Raspberry Pi

1. بعد الاتصال، اتبع تعليمات [إدارة الملحقات](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) لتثبيت [ملحق Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) عن بُعد على Raspberry Pi

## مرحبًا بالعالم

من المعتاد عند بدء استخدام لغة برمجة أو تقنية جديدة إنشاء تطبيق «مرحبًا بالعالم» - وهو تطبيق صغير يعرض شيئًا مثل النص `"Hello World"` للتأكد من ضبط جميع الأدوات على نحو صحيح.

سيضمن تطبيق «مرحبًا بالعالم» الخاص بـ Raspberry Pi تثبيت Python وVisual Studio Code على نحو صحيح.

سيكون هذا التطبيق في مجلد يُسمى `nightlight`، وسيُعاد استخدامه مع تعليمات برمجية مختلفة في أجزاء لاحقة من هذه المهمة لإنشاء تطبيق الإضاءة الليلية.

### المهمة - مرحبًا بالعالم

أنشئ تطبيق «مرحبًا بالعالم».

1. شغّل VS Code، إما مباشرةً على Raspberry Pi، أو على حاسوبك بعد الاتصال بـ Raspberry Pi باستخدام ملحق Remote SSH

1. شغّل طرفية VS Code باختيار *الطرفية -> محطة طرفية جديدة، أو بالضغط على `` CTRL+` ``. `pi` ستُفتح في الدليل الرئيسي للمستخدم.

1. نفّذ الأوامر التالية لإنشاء دليل لشفرتك، وإنشاء ملف Python باسم `app.py` داخل ذلك الدليل:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. افتح هذا المجلد في VS Code باختيار *ملف -> فتح...* واختيار مجلد *nightlight* ثم حدّد **موافق**

    ![مربع حوار الفتح في VS Code، ويعرض مجلد nightlight](../../../../../translated_images/ar/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. افتح الملف `app.py` من مستكشف VS Code وأضف الشفرة التالية:

    ```python
    print('Hello World!')
    ```

    الدالة `print` تطبع كل ما يُمرَّر إليها في وحدة التحكم.

1. من طرفية VS Code، نفّذ ما يلي لتشغيل تطبيق Python:

    ```sh
    python app.py
    ```

    > 💁 قد تحتاج إلى استدعاء `python3` صراحةً لتشغيل هذه الشفرة إذا كان Python 2 مثبتًا بالإضافة إلى Python 3 ((أحدث إصدار)). `python` إذا كان Python2 مثبتًا لديك، فسيؤدي استدعاء ذلك إلى استخدام Python 2 بدلًا من Python 3. افتراضيًا، لا تحتوي أحدث إصدارات Raspberry Pi OS إلا على Python 3 مثبتًا.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 يمكنك العثور على هذه الشفرة في [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) ، وهو مجلد.

😀 نجح برنامجك «Hello World»!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->