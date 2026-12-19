# راسبیری پائی

ایک [راسبیری پائی](https://raspberrypi.org) سنگل بورڈ کمپیوٹر ہے۔ آپ مختلف قسم کے آلات اور ایکو سسٹمز کے ذریعے سینسرز اور ایکچویٹرز شامل کر سکتے ہیں، اور ان اسباق کے لیے ہم ایک ہارڈویئر ایکو سسٹم استعمال کریں گے جسے [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)کہتے ہیں۔ آپ اپنے پائی کے لیے کوڈ لکھیں گے اور Python استعمال کرکے Grove سینسرز تک رسائی حاصل کریں گے۔

![Raspberry Pi 4](../../../../../translated_images/ur/raspberry-pi-4.fd4590d308c3d456.webp)

## سیٹ اپ

اگر آپ اپنے IoT ہارڈویئر کے طور پر Raspberry Pi استعمال کر رہے ہیں، تو آپ کے پاس دو انتخاب ہیں — آپ ان تمام اسباق پر کام کر سکتے ہیں اور کوڈ براہِ راست پائی پر لکھ سکتے ہیں، یا 'ہیڈلیس' پائی سے دور سے منسلک ہو کر اپنے کمپیوٹر سے کوڈ لکھ سکتے ہیں۔

شروع کرنے سے پہلے، آپ کو Grove Base Hat بھی اپنے پائی سے جوڑنا ہوگا۔

### کام — سیٹ اپ

اپنے پائی پر Grove base hat نصب کریں اور پائی کو ترتیب دیں

1. Grove base hat کو اپنے پائی سے جوڑیں۔ ہیٹ کا ساکٹ پائی کے تمام GPIO پنوں پر چڑھتا ہے۔ اسے پنوں کے ساتھ نیچے کی طرف پورا سرکائیں تاکہ یہ بنیاد پر مضبوطی سے بیٹھ جائے۔ یہ پائی کے اوپر بیٹھتا ہے اور اسے ڈھانپ لیتا ہے۔

    ![Grove hat لگانا](../../../../../images/pi-grove-hat-fitting.gif)

1. فیصلہ کریں کہ آپ اپنے پائی کو کس طرح پروگرام کرنا چاہتے ہیں، اور نیچے متعلقہ حصے پر جائیں:

    * [براہِ راست اپنے پائی پر کام کریں](#work-directly-on-your-pi)
    * [پائی کو کوڈ کرنے کے لیے دور سے رسائی](#remote-access-to-code-the-pi)

### براہِ راست اپنے پائی پر کام کریں

اگر آپ براہِ راست اپنے پائی پر کام کرنا چاہتے ہیں، تو آپ Raspberry Pi OS کا ڈیسک ٹاپ ورژن استعمال کر سکتے ہیں اور اپنی ضرورت کے تمام ٹولز نصب کر سکتے ہیں۔

#### کام — براہِ راست اپنے پائی پر کام کریں

اپنے پائی کو ڈیولپمنٹ کے لیے تیار کریں۔

1. میں دی گئی ہدایات پر عمل کریں [Raspberry Pi سیٹ اپ گائیڈ](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) اپنا پائی سیٹ اپ کرنے، اسے کی بورڈ سے جوڑنے/ماؤس/اور مانیٹر سے منسلک کرنے، اسے اپنے WiFi یا ایتھرنیٹ نیٹ ورک سے جوڑنے، اور سافٹ ویئر اپ ڈیٹ کرنے کے لیے۔

Grove سینسرز اور ایکچویٹرز کے ساتھ پائی کو پروگرام کرنے کے لیے، آپ کو ایک ایسا ایڈیٹر نصب کرنا ہوگا جس میں آپ ڈیوائس کا کوڈ لکھ سکیں، نیز Grove ہارڈویئر کے ساتھ کام کرنے والی مختلف لائبریریاں اور ٹولز بھی نصب کرنے ہوں گے۔

1. پائی کے دوبارہ شروع ہونے کے بعد، اوپر موجود مینو بار میں **Terminal** آئیکن پر کلک کرکے، یا یہ منتخب کرکے ٹرمینل کھولیں *Menu -> Accessories -> Terminal*

1. آپریٹنگ سسٹم اور نصب شدہ سافٹ ویئر کو تازہ ترین حالت میں رکھنے کے لیے درج ذیل کمانڈ چلائیں:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Grove ہارڈویئر کے لیے درکار تمام لائبریریاں نصب کرنے کے لیے درج ذیل کمانڈز چلائیں:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    اس سے پہلے Git نصب ہوتا ہے، اور Python پیکیجز نصب کرنے کے لیے Pip بھی۔

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. مینو استعمال کرکے یا ٹرمینل میں درج ذیل کمانڈ چلا کر پائی کو دوبارہ شروع کریں:

    ```sh
    sudo reboot
    ```

1. پائی کے دوبارہ شروع ہونے کے بعد، ٹرمینل دوبارہ کھولیں اور نصب کرنے کے لیے درج ذیل کمانڈ چلائیں [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) — یہ وہ ایڈیٹر ہے جس میں آپ Python میں اپنے ڈیوائس کا کوڈ لکھیں گے۔

    ```sh
    sudo apt install code
    ```

    اس کے نصب ہونے کے بعد، VS Code اوپر موجود مینو میں دستیاب ہوگا۔

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylance نصب کریں۔ یہ VS Code کی ایک توسیع ہے جو Python زبان کی معاونت فراہم کرتی ہے۔ اسے نصب کرنے کی ہدایات کے لیے دیکھیں [Pylance توسیع کی دستاویزات](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) VS Code میں اس توسیع کو نصب کرنے کی ہدایات کے لیے۔

### پائی کو کوڈ کرنے کے لیے دور سے رسائی

پائی پر براہِ راست کوڈ لکھنے کے بجائے، آپ اسے 'ہیڈلیس' چلا سکتے ہیں، یعنی یہ کی بورڈ/ماؤس/اور مانیٹر سے منسلک نہیں ہوگا، اور آپ Visual Studio Code استعمال کرتے ہوئے اپنے کمپیوٹر سے اسے ترتیب دے کر اس پر کوڈ لکھ سکتے ہیں۔

#### Pi OS سیٹ اپ کریں

دور سے کوڈ لکھنے کے لیے، Pi OS کو SD Card پر نصب کرنا ہوگا۔

##### کام — Pi OS سیٹ اپ کریں

ہیڈلیس Pi OS سیٹ اپ کریں۔

1. ڈاؤن لوڈ کریں **Raspberry Pi Imager** اس صفحے سے [Raspberry Pi OS سافٹ ویئر صفحہ](https://www.raspberrypi.org/software/) اور اسے نصب کریں

1. اپنے کمپیوٹر میں SD card ڈالیں، ضرورت ہو تو اڈاپٹر استعمال کریں

1. Raspberry Pi Imager کھولیں

1. Raspberry Pi Imager میں سے **CHOOSE OS** بٹن منتخب کریں، پھر منتخب کریں *Raspberry Pi OS (Other)*, اور پھر *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager، جس میں Raspberry Pi OS Lite منتخب ہے](../../../../../translated_images/ur/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite، Raspberry Pi OS کا ایسا ورژن ہے جس میں ڈیسک ٹاپ UI یا UI پر مبنی ٹولز نہیں ہوتے۔ ہیڈلیس پائی کے لیے ان کی ضرورت نہیں ہوتی، اور ان کے نہ ہونے سے تنصیب کا حجم کم اور بوٹ ہونے کا وقت تیز ہو جاتا ہے۔

1. منتخب کریں **CHOOSE STORAGE** بٹن، پھر اپنا SD card منتخب کریں

1. کھولیں **Advanced Options** دبا کر `Ctrl+Shift+X`۔ یہ اختیارات SD card پر امیج لکھنے سے پہلے Raspberry Pi OS کی کچھ ترتیبات پہلے سے ترتیب دینے کی اجازت دیتے ہیں۔

    1. منتخب کریں **Enable SSH** چیک باکس، اور اس کے لیے پاس ورڈ مقرر کریں `pi` صارف۔ یہ وہ پاس ورڈ ہے جسے آپ بعد میں پائی میں لاگ ان ہونے کے لیے استعمال کریں گے۔

    1. اگر آپ WiFi کے ذریعے پائی سے جڑنے کا ارادہ رکھتے ہیں، تو منتخب کریں **Configure WiFi** چیک باکس، اور اپنا WiFi SSID اور پاس ورڈ درج کریں، نیز اپنے WiFi کا ملک بھی منتخب کریں۔ اگر آپ ایتھرنیٹ کیبل استعمال کریں گے تو یہ کرنے کی ضرورت نہیں۔ یقینی بنائیں کہ آپ اسی نیٹ ورک سے جڑیں جس پر آپ کا کمپیوٹر ہے۔

    1. منتخب کریں **Set locale settings** چیک باکس، اور اپنا ملک اور ٹائم زون مقرر کریں

    1. منتخب کریں **SAVE** بٹن

1. منتخب کریں **WRITE** بٹن، تاکہ SD card پر OS لکھا جا سکے۔ اگر آپ macOS استعمال کر رہے ہیں، تو آپ سے اپنا پاس ورڈ درج کرنے کو کہا جائے گا، کیونکہ ڈسک امیجز لکھنے والے بنیادی ٹول کو اعلیٰ اختیارات درکار ہوتے ہیں۔

OS کو SD card پر لکھا جائے گا، اور مکمل ہونے پر OS اسے باہر نکال دے گا اور آپ کو اطلاع دی جائے گی۔ SD card کو اپنے کمپیوٹر سے نکالیں، اسے پائی میں ڈالیں، پائی کو بجلی دیں اور اسے صحیح طور پر بوٹ ہونے کے لیے تقریباً 2 منٹ انتظار کریں۔

#### پائی سے جڑیں

اگلا مرحلہ پائی تک دور سے رسائی حاصل کرنا ہے۔ آپ یہ استعمال کرکے کر سکتے ہیں `ssh`، جو macOS، Linux اور Windows کے حالیہ ورژنز پر دستیاب ہے۔

##### کام — پائی سے جڑیں

پائی تک دور سے رسائی حاصل کریں۔

1. ٹرمینل یا Command Prompt کھولیں، اور پائی سے جڑنے کے لیے درج ذیل کمانڈ درج کریں:

    ```sh
    ssh pi@raspberrypi.local
    ```

    اگر آپ Windows کا ایسا پرانا ورژن استعمال کر رہے ہیں جس میں `ssh` نصب نہیں ہے، تو آپ OpenSSH استعمال کر سکتے ہیں۔ تنصیب کی ہدایات یہاں ملیں گی [OpenSSH کی تنصیب کی دستاویزات](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. اس سے آپ کا پائی سے رابطہ قائم ہونا چاہیے اور یہ پاس ورڈ پوچھے گا۔

    استعمال کرکے اپنے نیٹ ورک پر کمپیوٹرز تلاش کرنے کی صلاحیت `<hostname>.local` Linux اور Windows میں نسبتاً نئی سہولت ہے۔ اگر آپ Linux یا Windows استعمال کر رہے ہیں اور Hostname نہ ملنے سے متعلق کوئی خرابی آتی ہے، تو ZeroConf نیٹ ورکنگ فعال کرنے کے لیے آپ کو اضافی سافٹ ویئر نصب کرنا ہوگا (جسے Apple، Bonjour کے نام سے بھی پکارتا ہے):

    1. اگر آپ Linux استعمال کر رہے ہیں، تو Avahi نصب کرنے کے لیے درج ذیل کمانڈ چلائیں:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. اگر آپ Windows استعمال کر رہے ہیں، تو ZeroConf فعال کرنے کا سب سے آسان طریقہ یہ ہے کہ نصب کریں [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999)۔ آپ یہ بھی نصب کر سکتے ہیں [iTunes for Windows](https://www.apple.com/itunes/download/) تاکہ اس یوٹیلیٹی کا نیا ورژن حاصل کیا جا سکے (جو الگ سے دستیاب نہیں ہے).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi Imager کے Advanced Options میں مقرر کیا ہوا پاس ورڈ درج کریں

#### پائی پر سافٹ ویئر ترتیب دیں

پائی سے جڑنے کے بعد، آپ کو یہ یقینی بنانا ہوگا کہ OS تازہ ترین حالت میں ہے، اور Grove ہارڈویئر کے ساتھ کام کرنے والی مختلف لائبریریاں اور ٹولز نصب کرنے ہوں گے۔

##### کام — پائی پر سافٹ ویئر ترتیب دیں

نصب شدہ Pi سافٹ ویئر ترتیب دیں اور Grove لائبریریاں نصب کریں۔

1. اپنے `ssh` سیشن میں، پائی کو اپ ڈیٹ کرنے اور پھر دوبارہ شروع کرنے کے لیے درج ذیل کمانڈ چلائیں:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    پائی اپ ڈیٹ ہو کر دوبارہ شروع ہوگا۔ پائی کے دوبارہ شروع ہونے پر `ssh` سیشن ختم ہو جائے گا، اس لیے تقریباً 30 سیکنڈ انتظار کریں اور پھر دوبارہ جڑیں۔

1. دوبارہ جڑنے والے `ssh` سیشن میں، Grove ہارڈویئر کے لیے درکار تمام لائبریریاں نصب کرنے کے لیے درج ذیل کمانڈز چلائیں:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    اس سے پہلے Git نصب ہوتا ہے، اور Python پیکیجز نصب کرنے کے لیے Pip بھی۔

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. درج ذیل کمانڈ چلا کر پائی کو دوبارہ شروع کریں:

    ```sh
    sudo reboot
    ```

    آپ کا `ssh` سیشن پائی کے دوبارہ شروع ہونے پر ختم ہو جائے گا۔ دوبارہ جڑنے کی ضرورت نہیں۔

#### دور سے رسائی کے لیے VS Code ترتیب دیں

پائی کی ترتیب مکمل ہونے کے بعد، آپ اپنے کمپیوٹر سے Visual Studio Code استعمال کرکے اس سے جڑ سکتے ہیں (VS Code) — یہ ایک مفت ڈیولپر ٹیکسٹ ایڈیٹر ہے جس میں آپ Python میں اپنے ڈیوائس کا کوڈ لکھیں گے۔

##### کام — دور سے رسائی کے لیے VS Code ترتیب دیں

ضروری سافٹ ویئر نصب کریں اور اپنے پائی سے دور سے جڑیں۔

1. یہ ہدایات استعمال کرکے اپنے کمپیوٹر پر VS Code نصب کریں [VS Code کی دستاویزات](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. ان ہدایات پر عمل کریں جو دی گئی ہیں [SSH استعمال کرکے VS Code Remote Development کی دستاویزات](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) درکار اجزا نصب کرنے کے لیے

1. انہی ہدایات پر عمل کرتے ہوئے، VS Code کو پائی سے جوڑیں

1. جڑ جانے کے بعد، ان ہدایات پر عمل کریں جو دی گئی ہیں [توسیعات کے انتظام](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) کی ہدایات پر عمل کرکے نصب کریں [Pylance توسیع](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) پائی پر دور سے

## ہیلو ورلڈ

نئی پروگرامنگ زبان یا ٹیکنالوجی سیکھنا شروع کرتے وقت 'Hello World' ایپلیکیشن بنانا ایک روایتی طریقہ ہے — ایک چھوٹی سی ایپلیکیشن جو اس طرح کا متن دکھاتی ہے `"Hello World"` تاکہ یہ ظاہر ہو کہ تمام ٹولز درست طور پر ترتیب دیے گئے ہیں۔

پائی کے لیے Hello World ایپ یقینی بنائے گی کہ Python اور Visual Studio Code درست طور پر نصب ہیں۔

یہ ایپ ایک فولڈر میں ہوگی جس کا نام ہے `nightlight`، اور اس اسائنمنٹ کے بعد کے حصوں میں نائٹ لائٹ ایپلیکیشن بنانے کے لیے اسے مختلف کوڈ کے ساتھ دوبارہ استعمال کیا جائے گا۔

### کام — ہیلو ورلڈ

Hello World ایپ بنائیں۔

1. VS Code کھولیں، یا تو براہِ راست پائی پر، یا اپنے کمپیوٹر پر اور Remote SSH توسیع استعمال کرکے پائی سے منسلک ہو کر

1. VS Code ٹرمینل کھولنے کے لیے منتخب کریں *Terminal -> New Terminal، یا دبائیں `` CTRL+` ``۔ یہ کھلے گا `pi` صارف کی ہوم ڈائریکٹری میں۔

1. اپنے کوڈ کے لیے ڈائریکٹری بنانے اور اس کے اندر `app.py` نام کی Python فائل بنانے کے لیے درج ذیل کمانڈز چلائیں:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. VS Code میں اس فولڈر کو کھولنے کے لیے منتخب کریں *File -> Open...* اور *nightlight* فولڈر منتخب کریں، پھر **OK**

    ![VS Code کا کھولنے والا ڈائیلاگ، جس میں nightlight فولڈر دکھایا گیا ہے](../../../../../translated_images/ur/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. VS Code ایکسپلورر سے `app.py` فائل کھولیں اور درج ذیل کوڈ شامل کریں:

    ```python
    print('Hello World!')
    ```

    یہ `print` فنکشن اسے کنسول پر دکھاتا ہے جو بھی اسے دیا جائے۔

1. اپنی Python ایپ چلانے کے لیے VS Code ٹرمینل میں درج ذیل کمانڈ چلائیں:

    ```sh
    python app.py
    ```

    > 💁 ہو سکتا ہے آپ کو یہ کوڈ چلانے کے لیے واضح طور پر `python3` چلانا پڑے، اگر Python 3 کے ساتھ Python 2 بھی انسٹال ہو (تازہ ترین ورژن)۔ اگر آپ کے پاس Python2 انسٹال ہے تو `python` استعمال کرنے سے Python 3 کے بجائے Python 2 چلے گا۔ بطورِ طے شدہ، Raspberry Pi OS کے تازہ ترین ورژنز میں صرف Python 3 انسٹال ہوتا ہے۔

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 آپ یہ کوڈ [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) فولڈر میں تلاش کر سکتے ہیں۔

😀 آپ کا 'Hello World' پروگرام کامیاب رہا۔!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->