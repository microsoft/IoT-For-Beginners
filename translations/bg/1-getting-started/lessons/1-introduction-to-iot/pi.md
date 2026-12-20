# Raspberry Pi

Устройството [Raspberry Pi](https://raspberrypi.org) е едноплатков компютър. Можете да добавяте сензори и изпълнителни механизми с помощта на широк набор от устройства и екосистеми, а в тези уроци ще използваме хардуерна екосистема, наречена [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Ще програмирате своя Pi и ще използвате сензорите Grove чрез Python.

![Raspberry Pi 4](../../../../../translated_images/bg/raspberry-pi-4.fd4590d308c3d456.webp)

## Настройка

Ако използвате Raspberry Pi като IoT устройство, имате два избора — можете да преминете през всички тези уроци и да програмирате директно на Pi или да се свържете дистанционно с Pi без монитор и периферни устройства и да програмирате от компютъра си.

Преди да започнете, трябва също да свържете Grove Base Hat към своя Pi.

### Задача — настройка

Инсталирайте Grove Base Hat на своя Pi и конфигурирайте Pi

1. Свържете Grove Base Hat към своя Pi. Гнездото на платката се поставя върху всички GPIO изводи на Pi, като се плъзга надолу по тях докрай, за да прилегне плътно към основата. Платката се намира над Pi и го покрива.

    ![Поставяне на Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Решете как искате да програмирате своя Pi и преминете към съответния раздел по-долу:

    * [Работа директно на своя Pi](#work-directly-on-your-pi)
    * [Дистанционен достъп за програмиране на Pi](#remote-access-to-code-the-pi)

### Работа директно на своя Pi

Ако искате да работите директно на своя Pi, можете да използвате настолната версия на Raspberry Pi OS и да инсталирате всички необходими инструменти.

#### Задача — работа директно на своя Pi

Настройте своя Pi за разработка.

1. Следвайте инструкциите в [ръководството за настройка на Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) за да настроите своя Pi и да го свържете към клавиатура/мишка/и монитор, да го свържете към Wi-Fi или Ethernet мрежата си и да актуализирате софтуера.

За да програмирате Pi с помощта на сензорите и изпълнителните механизми Grove, трябва да инсталирате редактор за писане на кода на устройството, както и различни библиотеки и инструменти за работа с хардуера Grove.

1. След като Pi се рестартира, стартирайте Терминала, като щракнете върху **иконата „Терминал“** в лентата с менюта в горната част или изберете *Меню —> Принадлежности —> Терминал*

1. Изпълнете следната команда, за да се уверите, че операционната система и инсталираният софтуер са актуални:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Изпълнете следните команди, за да инсталирате всички необходими библиотеки за хардуера Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Първо се инсталират Git и Pip за инсталиране на пакети на Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Рестартирайте Pi чрез менюто или като изпълните следната команда в Терминала:

    ```sh
    sudo reboot
    ```

1. След като Pi се рестартира, стартирайте отново Терминала и изпълнете следната команда, за да инсталирате [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) — това е редакторът, който ще използвате, за да пишете кода на устройството на Python.

    ```sh
    sudo apt install code
    ```

    След инсталирането VS Code ще бъде достъпен от менюто в горната част.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Инсталирайте Pylance. Това е разширение за VS Code, което осигурява поддръжка на езика Python. Вижте [документацията за разширението Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) за инструкции как да инсталирате това разширение във VS Code.

### Дистанционен достъп за програмиране на Pi

Вместо да програмирате директно на Pi, можете да го използвате без монитор и периферни устройства, тоест без да е свързан към клавиатура/мишка/и монитор, и да го конфигурирате и програмирате от компютъра си чрез Visual Studio Code.

#### Настройка на Pi OS

За да програмирате дистанционно, Pi OS трябва да бъде инсталирана на SD карта.

##### Задача — настройка на Pi OS

Настройте Pi OS за работа без монитор и периферни устройства.

1. Изтеглете **Raspberry Pi Imager** от [страницата със софтуера за Raspberry Pi OS](https://www.raspberrypi.org/software/) и го инсталирайте

1. Поставете SD карта в компютъра си, като при необходимост използвате адаптер

1. Стартирайте Raspberry Pi Imager

1. В Raspberry Pi Imager изберете бутона **CHOOSE OS** и след това изберете *Raspberry Pi OS (Други)*, после *Raspberry Pi OS Lite (32-битова)*

    ![Raspberry Pi Imager с избрана Raspberry Pi OS Lite](../../../../../translated_images/bg/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite е версия на Raspberry Pi OS, която няма настолен интерфейс или инструменти с графичен интерфейс. Те не са необходими за Pi без монитор и периферни устройства, а липсата им намалява размера на инсталацията и ускорява стартирането.

1. Изберете бутона **CHOOSE STORAGE** и след това изберете своята SD карта

1. Отворете **Advanced Options** чрез натискане на `Ctrl+Shift+X`. Тези опции позволяват предварително да конфигурирате някои настройки на Raspberry Pi OS, преди да я запишете на SD картата.

    1. Поставете отметка в полето **Enable SSH** и задайте парола за `pi` потребителя. Това е паролата, която ще използвате по-късно, за да влезете в Pi.

    1. Ако планирате да се свързвате с Pi чрез Wi-Fi, поставете отметка в полето **Configure WiFi** и въведете SSID и паролата на Wi-Fi мрежата си, както и изберете държавата си за Wi-Fi. Не е необходимо да правите това, ако ще използвате Ethernet кабел. Уверете се, че се свързвате към същата мрежа като компютъра си.

    1. Поставете отметка в полето **Set locale settings** и задайте държавата и часовата зона

    1. Изберете бутона **SAVE** Изберете бутона

1. Изберете бутона **WRITE** за да запишете операционната система на SD картата. Ако използвате macOS, ще бъдете помолени да въведете паролата си, тъй като инструментът за записване на дискови образи изисква повишени права.

Операционната система ще бъде записана на SD картата. След приключване системата ще извади картата и ще ви уведоми. Извадете SD картата от компютъра, поставете я в Pi, включете Pi и изчакайте около 2 минути, за да се стартира напълно.

#### Свързване към Pi

Следващата стъпка е да получите отдалечен достъп до Pi. Можете да направите това чрез `ssh`, която е налична в macOS, Linux и последните версии на Windows.

##### Задача — свързване към Pi

Получете отдалечен достъп до Pi.

1. Стартирайте Терминал или командния ред и въведете следната команда, за да се свържете с Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Ако използвате по-стара версия на Windows, която няма `ssh` инсталирана, можете да използвате OpenSSH. Инструкции за инсталиране ще намерите в [документацията за инсталиране на OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Това би трябвало да ви свърже с Pi и да поиска паролата.

    Възможността за откриване на компютри в мрежата чрез `<hostname>.local` е сравнително нова функция в Linux и Windows. Ако използвате Linux или Windows и получите грешки, че името на хоста не е намерено, ще трябва да инсталирате допълнителен софтуер, за да активирате ZeroConf мрежовата комуникация (известна още като Bonjour при Apple):

    1. Ако използвате Linux, инсталирайте Avahi чрез следната команда:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Ако използвате Windows, най-лесният начин да активирате ZeroConf е да инсталирате [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Можете също да инсталирате [iTunes for Windows](https://www.apple.com/itunes/download/) за да получите по-нова версия на помощната програма (която не се предлага самостоятелно).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Въведете паролата, която сте задали в Advanced Options на Raspberry Pi Imager

#### Конфигуриране на софтуера на Pi

След като се свържете с Pi, трябва да се уверите, че операционната система е актуална, и да инсталирате различни библиотеки и инструменти за работа с хардуера Grove.

##### Задача — конфигуриране на софтуера на Pi

Конфигурирайте инсталирания софтуер на Pi и инсталирайте библиотеките Grove.

1. От своята `ssh` сесия изпълнете следната команда, за да актуализирате Pi и след това да го рестартирате:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi ще бъде актуализиран и рестартиран. Сесията `ssh` ще приключи, когато Pi се рестартира, затова изчакайте около 30 секунди и се свържете отново.

1. В повторно свързаната `ssh` сесия изпълнете следните команди, за да инсталирате всички необходими библиотеки за хардуера Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Първо се инсталират Git и Pip за инсталиране на пакети на Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Рестартирайте Pi, като изпълните следната команда:

    ```sh
    sudo reboot
    ```

    Сесията `ssh` ще приключи, когато Pi се рестартира. Не е необходимо да се свързвате отново.

#### Конфигуриране на VS Code за отдалечен достъп

След като Pi е конфигуриран, можете да се свържете с него от компютъра си чрез Visual Studio Code (VS Code) — безплатен текстов редактор за разработчици, който ще използвате, за да пишете кода на устройството на Python.

##### Задача — конфигуриране на VS Code за отдалечен достъп

Инсталирайте необходимия софтуер и се свържете дистанционно със своя Pi.

1. Инсталирайте VS Code на компютъра си, като следвате [документацията за VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Следвайте инструкциите в [документацията за VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) за да инсталирате необходимите компоненти

1. Следвайки същите инструкции, свържете VS Code с Pi

1. След свързването следвайте инструкциите за [управление на разширенията](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) за да инсталирате [разширението Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) отдалечено на Pi

## Здравей, свят

Обичайно е при започване с нов език за програмиране или технология да се създаде приложение „Здравей, свят“ — малко приложение, което извежда нещо като текста `"Hello World"` за да покаже, че всички инструменти са конфигурирани правилно.

Приложението „Здравей, свят“ за Pi ще ви помогне да се уверите, че Python и Visual Studio Code са инсталирани правилно.

Това приложение ще бъде в папка, наречена `nightlight`, и ще бъде използвано отново с различен код в следващите части на тази задача за създаване на приложението за нощна лампа.

### Задача — Здравей, свят

Създайте приложението „Здравей, свят“.

1. Стартирайте VS Code директно на Pi или на компютъра си, свързан с Pi чрез разширението Remote SSH

1. Стартирайте терминала на VS Code, като изберете *Терминал –> Нов терминал или натиснете `` CTRL+` ``. Той ще се отвори в `pi` началната директория на потребителя.

1. Изпълнете следните команди, за да създадете директория за кода си и файл на Python с име `app.py` в тази директория:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Отворете тази папка във VS Code, като изберете *Файл –> Отвори...* и изберете папката *nightlight* , след което изберете **OK**

    ![Диалоговият прозорец за отваряне на VS Code, показващ папката nightlight](../../../../../translated_images/bg/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Отворете файла `app.py` от файловия панел на VS Code и добавете следния код:

    ```python
    print('Hello World!')
    ```

    Функцията `print` извежда в конзолата всичко, което ѝ е подадено.

1. В терминала на VS Code изпълнете следната команда, за да стартирате приложението си на Python:

    ```sh
    python app.py
    ```

    > 💁 Може да се наложи изрично да извикате `python3` за да изпълните този код, ако освен Python 3 имате инсталиран и Python 2 (най-новата версия). Ако имате инсталиран Python2, извикването на `python` ще използва Python 2 вместо Python 3. По подразбиране в най-новите версии на Raspberry Pi OS е инсталиран само Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Можете да намерите този код в папката [с код/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Програмата ви „Hello World“ се изпълни успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->