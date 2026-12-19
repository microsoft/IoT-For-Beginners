# رزبری پای

رایانهٔ [رزبری پای](https://raspberrypi.org) یک رایانهٔ تک‌بردی است. می‌توانید با استفاده از طیف گسترده‌ای از دستگاه‌ها و زیست‌بوم‌ها، حسگرها و عملگرها را به آن اضافه کنید؛ در این درس‌ها از زیست‌بوم سخت‌افزاری‌ای به نام [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)استفاده می‌کنیم. با Python برای پای کدنویسی خواهید کرد و به حسگرهای Grove دسترسی خواهید داشت.

![رزبری پای ۴](../../../../../translated_images/fa/raspberry-pi-4.fd4590d308c3d456.webp)

## راه‌اندازی

اگر از رزبری پای به‌عنوان سخت‌افزار اینترنت اشیا استفاده می‌کنید، دو انتخاب دارید: می‌توانید همهٔ این درس‌ها را پیش ببرید و مستقیماً روی پای کدنویسی کنید، یا از راه دور به یک پای «بدون‌سر» متصل شوید و از رایانه‌تان کدنویسی کنید.

پیش از شروع، باید Grove Base Hat را هم به پای خود وصل کنید.

### وظیفه - راه‌اندازی

Grove Base Hat را روی پای نصب و پای را پیکربندی کنید

1. Grove Base Hat را به پای وصل کنید. سوکت روی کلاهک روی همهٔ پایه‌های GPIO پای قرار می‌گیرد؛ آن را تا انتهای پایه‌ها پایین بکشید تا محکم روی پایهٔ برد بنشیند. این کلاهک روی پای قرار می‌گیرد و آن را می‌پوشاند.

    ![نصب Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. تصمیم بگیرید که می‌خواهید چگونه برای پای خود برنامه‌نویسی کنید و به بخش مرتبط در ادامه بروید:

    * [مستقیماً روی پای خود کار کنید](#work-directly-on-your-pi)
    * [برای کدنویسی روی پای از راه دور متصل شوید](#remote-access-to-code-the-pi)

### مستقیماً روی پای خود کار کنید

اگر می‌خواهید مستقیماً روی پای خود کار کنید، می‌توانید از نسخهٔ دسکتاپ Raspberry Pi OS استفاده و همهٔ ابزارهای موردنیازتان را نصب کنید.

#### وظیفه - کار مستقیم روی پای

پای خود را برای توسعه آماده کنید.

1. دستورالعمل‌های [راهنمای راه‌اندازی رزبری پای](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) را برای راه‌اندازی پای دنبال کنید و آن را به صفحه‌کلید،/ماوس و/نمایشگر وصل کنید، به شبکهٔ WiFi یا اترنت متصلش کنید و نرم‌افزار را به‌روزرسانی کنید.

برای برنامه‌نویسی پای با استفاده از حسگرها و عملگرهای Grove، باید یک ویرایشگر نصب کنید تا بتوانید کد دستگاه را بنویسید، و همچنین کتابخانه‌ها و ابزارهای گوناگونی را نصب کنید که با سخت‌افزار Grove ارتباط برقرار می‌کنند.

1. پس از راه‌اندازی مجدد پای، با کلیک روی **پایانه** در نوار منوی بالا، یا با انتخاب *منو -> لوازم جانبی -> پایانه*

1. دستور زیر را اجرا کنید تا مطمئن شوید سیستم‌عامل و نرم‌افزارهای نصب‌شده به‌روز هستند:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. دستورهای زیر را اجرا کنید تا همهٔ کتابخانه‌های موردنیاز سخت‌افزار Grove نصب شوند:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    این کار با نصب Git و نیز Pip برای نصب بسته‌های Python آغاز می‌شود.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. پای را از طریق منو یا با اجرای دستور زیر در پایانه راه‌اندازی مجدد کنید:

    ```sh
    sudo reboot
    ```

1. پس از راه‌اندازی مجدد پای، پایانه را دوباره باز کنید و دستور زیر را برای نصب [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) اجرا کنید؛ این همان ویرایشگری است که برای نوشتن کد دستگاه به زبان Python از آن استفاده خواهید کرد.

    ```sh
    sudo apt install code
    ```

    پس از نصب، VS Code از منوی بالا در دسترس خواهد بود.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylance را نصب کنید. این افزونه‌ای برای VS Code است که پشتیبانی از زبان Python را فراهم می‌کند. برای دستورالعمل نصب این افزونه در VS Code، به [مستندات افزونهٔ Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) مراجعه کنید.

### از راه دور برای پای کدنویسی کنید

به‌جای کدنویسی مستقیم روی پای، می‌توانید آن را به‌صورت «بدون‌سر» اجرا کنید؛ یعنی به صفحه‌کلید،/ماوس و/نمایشگر وصل نباشد، و آن را از رایانهٔ خود با استفاده از Visual Studio Code پیکربندی و برنامه‌نویسی کنید.

#### راه‌اندازی Pi OS

برای کدنویسی از راه دور، باید Pi OS روی یک کارت SD نصب شود.

##### وظیفه - راه‌اندازی Pi OS

Pi OS بدون‌سر را راه‌اندازی کنید.

1. دریافت کنید **Raspberry Pi Imager را** از [صفحهٔ نرم‌افزار Raspberry Pi OS](https://www.raspberrypi.org/software/) و آن را نصب کنید

1. در صورت نیاز با استفاده از مبدل، کارت SD را در رایانه‌تان قرار دهید

1. Raspberry Pi Imager را اجرا کنید

1. در Raspberry Pi Imager، گزینهٔ **CHOOSE OS** را انتخاب کنید و سپس *Raspberry Pi OS (را در بخش Other)*, انتخاب کنید و سپس *Raspberry Pi OS Lite (32-bit را برگزینید)*

    ![Raspberry Pi Imager با انتخاب Raspberry Pi OS Lite](../../../../../translated_images/fa/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite نسخه‌ای از Raspberry Pi OS است که رابط کاربری دسکتاپ یا ابزارهای مبتنی بر رابط کاربری را ندارد. این موارد برای پای بدون‌سر لازم نیستند و باعث کوچک‌تر شدن نصب و سریع‌تر شدن زمان راه‌اندازی می‌شوند.

1. گزینهٔ **CHOOSE STORAGE** را انتخاب کنید و سپس کارت SD خود را برگزینید

1. با فشردن **Advanced Options** را باز کنید `Ctrl+Shift+X`. این گزینه‌ها به شما امکان می‌دهند پیش از نوشتن تصویر سیستم‌عامل Raspberry Pi روی کارت SD، بخشی از آن را از پیش پیکربندی کنید.

    1. گزینهٔ **Enable SSH** را علامت بزنید و برای کاربر `pi` رمز عبور تعیین کنید. بعداً برای ورود به پای از این رمز عبور استفاده خواهید کرد.

    1. اگر قصد دارید از طریق WiFi به پای متصل شوید، گزینهٔ **Configure WiFi** را علامت بزنید و SSID و رمز عبور WiFi خود را وارد کنید و کشور مربوط به WiFi خود را نیز انتخاب کنید. اگر از کابل اترنت استفاده می‌کنید، نیازی به این کار نیست. مطمئن شوید شبکه‌ای که به آن وصل می‌شوید همان شبکه‌ای است که رایانه‌تان به آن متصل است.

    1. گزینهٔ **Set locale settings** را علامت بزنید و کشور و منطقهٔ زمانی خود را تعیین کنید

    1. گزینهٔ **SAVE** را انتخاب کنید

1. گزینهٔ **WRITE** را انتخاب کنید تا سیستم‌عامل روی کارت SD نوشته شود. اگر از macOS استفاده می‌کنید، از شما خواسته می‌شود رمز عبورتان را وارد کنید، زیرا ابزار زیربنایی نوشتن تصویر دیسک به دسترسی ممتاز نیاز دارد.

سیستم‌عامل روی کارت SD نوشته می‌شود و پس از پایان کار، سیستم‌عامل کارت را بیرون می‌آورد و به شما اطلاع می‌دهد. کارت SD را از رایانه خارج کنید، آن را در پای قرار دهید، پای را روشن کنید و حدود ۲ دقیقه صبر کنید تا به‌درستی راه‌اندازی شود.

#### به پای متصل شوید

گام بعدی دسترسی از راه دور به پای است. می‌توانید این کار را با استفاده از `ssh`انجام دهید که در macOS، Linux و نسخه‌های جدید Windows در دسترس است.

##### وظیفه - اتصال به پای

از راه دور به پای دسترسی پیدا کنید.

1. یک پایانه یا Command Prompt باز کنید و دستور زیر را برای اتصال به پای وارد کنید:

    ```sh
    ssh pi@raspberrypi.local
    ```

    اگر از نسخهٔ قدیمی‌تر Windows استفاده می‌کنید که `ssh` را ندارد، می‌توانید از OpenSSH استفاده کنید. دستورالعمل‌های نصب را می‌توانید در [مستندات نصب OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. بیابید. این کار باید شما را به پای متصل کند و از شما رمز عبور بخواهد.

    امکان یافتن رایانه‌های موجود در شبکه با استفاده از `<hostname>.local` قابلیتی است که نسبتاً به‌تازگی به Linux و Windows اضافه شده است. اگر از Linux یا Windows استفاده می‌کنید و با خطاهایی مبنی بر پیدا نشدن نام میزبان روبه‌رو می‌شوید، باید نرم‌افزارهای بیشتری نصب کنید تا شبکه‌سازی ZeroConf فعال شود (که Apple آن را Bonjour هم می‌نامد):

    1. اگر از Linux استفاده می‌کنید، Avahi را با دستور زیر نصب کنید:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. اگر از Windows استفاده می‌کنید، ساده‌ترین راه برای فعال کردن ZeroConf نصب [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999)است. همچنین می‌توانید [iTunes for Windows](https://www.apple.com/itunes/download/) را نصب کنید تا نسخهٔ جدیدتری از این ابزار را دریافت کنید (که به‌صورت مستقل در دسترس نیست).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. رمز عبوری را وارد کنید که در Advanced Options برنامهٔ Raspberry Pi Imager تعیین کردید

#### نرم‌افزارهای پای را پیکربندی کنید

پس از اتصال به پای، باید مطمئن شوید سیستم‌عامل به‌روز است و کتابخانه‌ها و ابزارهای گوناگونی را نصب کنید که با سخت‌افزار Grove ارتباط برقرار می‌کنند.

##### وظیفه - پیکربندی نرم‌افزارهای پای

نرم‌افزارهای نصب‌شده روی پای را پیکربندی کنید و کتابخانه‌های Grove را نصب کنید.

1. در نشست `ssh` خود، دستور زیر را اجرا کنید تا پای به‌روزرسانی و سپس راه‌اندازی مجدد شود:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    پای به‌روزرسانی و راه‌اندازی مجدد خواهد شد. نشست `ssh` با راه‌اندازی مجدد پای پایان می‌یابد؛ حدود ۳۰ ثانیه صبر کنید و سپس دوباره متصل شوید.

1. در نشست `ssh` دوباره متصل‌شده، دستورهای زیر را اجرا کنید تا همهٔ کتابخانه‌های موردنیاز سخت‌افزار Grove نصب شوند:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    این کار با نصب Git و نیز Pip برای نصب بسته‌های Python آغاز می‌شود.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. با اجرای دستور زیر، پای را راه‌اندازی مجدد کنید:

    ```sh
    sudo reboot
    ```

    نشست `ssh` با راه‌اندازی مجدد پای پایان می‌یابد. نیازی به اتصال دوباره نیست.

#### VS Code را برای دسترسی از راه دور پیکربندی کنید

پس از پیکربندی پای، می‌توانید با استفاده از Visual Studio Code ((VS Code)) از رایانه‌تان به آن متصل شوید. این یک ویرایشگر متن رایگان برای توسعه‌دهندگان است که برای نوشتن کد دستگاه به زبان Python از آن استفاده خواهید کرد.

##### وظیفه - پیکربندی VS Code برای دسترسی از راه دور

نرم‌افزارهای موردنیاز را نصب کنید و از راه دور به پای خود متصل شوید.

1. با دنبال کردن [مستندات VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. ، VS Code را روی رایانه‌تان نصب کنید [دستورالعمل‌های مستندات VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) را برای نصب اجزای موردنیاز دنبال کنید

1. با دنبال کردن همان دستورالعمل‌ها، VS Code را به پای متصل کنید

1. پس از اتصال، دستورالعمل‌های [مدیریت افزونه‌ها](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) را دنبال کنید تا [افزونهٔ Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) را از راه دور روی پای نصب کنید

## سلام دنیا

هنگام شروع کار با یک زبان برنامه‌نویسی یا فناوری جدید، ساخت یک برنامهٔ «سلام دنیا» مرسوم است؛ برنامه‌ای کوچک که چیزی مانند متن `"Hello World"` را نمایش می‌دهد تا معلوم شود همهٔ ابزارها به‌درستی پیکربندی شده‌اند.

برنامهٔ سلام دنیا برای پای اطمینان می‌دهد که Python و Visual Studio Code را به‌درستی نصب کرده‌اید.

این برنامه در پوشه‌ای به نام `nightlight`قرار می‌گیرد و در بخش‌های بعدی این تمرین، با کدهای مختلف دوباره از آن برای ساخت برنامهٔ چراغ خواب استفاده خواهد شد.

### وظیفه - سلام دنیا

برنامهٔ سلام دنیا را بسازید.

1. VS Code را مستقیماً روی پای اجرا کنید، یا آن را روی رایانه‌تان اجرا کنید و با استفاده از افزونهٔ Remote SSH به پای متصل شوید

1. پایانهٔ VS Code را با انتخاب گزینهٔ *پایانه -> پایانهٔ جدید، یا با فشردن `` CTRL+` ``. `pi` پوشهٔ خانگی کاربر باز می‌شود.

1. دستورهای زیر را اجرا کنید تا پوشه‌ای برای کدتان بسازید و یک فایل پایتون با نام `app.py` درون آن پوشه ایجاد کنید:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. این پوشه را در VS Code با انتخاب گزینهٔ *پرونده -> باز کردن...* و انتخاب پوشهٔ *nightlight* سپس انتخاب **تأیید**

    ![پنجرهٔ باز کردن فایل در VS Code که پوشهٔ nightlight را نشان می‌دهد](../../../../../translated_images/fa/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. فایل `app.py` را از اکسپلورر VS Code باز کنید و کد زیر را به آن اضافه کنید:

    ```python
    print('Hello World!')
    ```

    تابعِ `print` هر چیزی را که به آن داده شود، در کنسول چاپ می‌کند.

1. از پایانهٔ VS Code، دستور زیر را اجرا کنید تا برنامهٔ پایتونتان اجرا شود:

    ```sh
    python app.py
    ```

    > 💁 شاید لازم باشد برای اجرای این کد صراحتاً `python3` را فراخوانی کنید، اگر علاوه بر Python 3، Python 2 هم نصب کرده‌اید (نسخهٔ جدیدتر). اگر Python 2 را نصب کرده باشید، فراخوانیِ (نسخهٔ جدیدتر). اگر Python 2 را نصب کرده باشید، فراخوانیِ `python` باعث می‌شود به‌جای Python 3 از Python 2 استفاده شود. به‌طور پیش‌فرض، نسخه‌های جدید Raspberry Pi OS فقط Python 3 را نصب دارند.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 می‌توانید این کد را در پوشهٔ [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) پیدا کنید.

😀 برنامهٔ «سلام دنیا»ی شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->