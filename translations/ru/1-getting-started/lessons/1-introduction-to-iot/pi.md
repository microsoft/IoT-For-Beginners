# Raspberry Pi

Компьютер [Raspberry Pi](https://raspberrypi.org) — это одноплатный компьютер. К нему можно подключать датчики и исполнительные устройства, используя широкий выбор устройств и экосистем, а в этих уроках мы будем использовать аппаратную экосистему под названием [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Вы будете программировать Pi и обращаться к датчикам Grove с помощью Python.

![Raspberry Pi 4](../../../../../translated_images/ru/raspberry-pi-4.fd4590d308c3d456.webp)

## Настройка

Если вы используете Raspberry Pi в качестве оборудования для IoT, у вас есть два варианта: пройти все эти уроки и писать код непосредственно на Pi либо подключаться к Pi удалённо в режиме без монитора и клавиатуры и писать код на своём компьютере.

Прежде чем начать, подключите к Pi плату Grove Base Hat.

### Задание — настройка

Установите плату Grove Base Hat на Pi и настройте Pi

1. Подключите плату Grove Base Hat к Pi. Разъём платы надевается на все контакты GPIO Pi; сдвиньте плату до упора, чтобы она плотно села на основание. Она располагается поверх Pi, закрывая его.

    ![Установка платы Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Решите, как вы хотите программировать Pi, и перейдите к соответствующему разделу ниже:

    * [Работа непосредственно на Pi](#work-directly-on-your-pi)
    * [Удалённое подключение для программирования Pi](#remote-access-to-code-the-pi)

### Работа непосредственно на Pi

Если вы хотите работать непосредственно на Pi, можно использовать настольную версию Raspberry Pi OS и установить все необходимые инструменты.

#### Задание — работа непосредственно на Pi

Настройте Pi для разработки.

1. Следуйте инструкциям в [руководстве по настройке Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) чтобы настроить Pi и подключить к нему клавиатуру,/мышь/и монитор, подключить его к сети Wi-Fi или Ethernet и обновить программное обеспечение.

Чтобы программировать Pi с помощью датчиков и исполнительных устройств Grove, вам понадобится установить редактор для написания кода устройства, а также различные библиотеки и инструменты для работы с оборудованием Grove.

1. После перезагрузки Pi запустите терминал, щёлкнув значок **«Терминал»** в верхней строке меню или выбрав *Меню —> Стандартные —> Терминал*

1. Выполните следующую команду, чтобы убедиться, что ОС и установленное программное обеспечение обновлены:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Выполните следующие команды, чтобы установить все необходимые библиотеки для оборудования Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Сначала устанавливаются Git и Pip для установки пакетов Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Перезагрузите Pi через меню или выполнив в терминале следующую команду:

    ```sh
    sudo reboot
    ```

1. После перезагрузки Pi снова запустите терминал и выполните следующую команду, чтобы установить [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) — редактор, который вы будете использовать для написания кода устройства на Python.

    ```sh
    sudo apt install code
    ```

    После установки VS Code появится в верхнем меню.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Установите Pylance. Это расширение для VS Code, обеспечивающее поддержку языка Python. Инструкции по установке этого расширения в VS Code см. в [документации по расширению Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

### Удалённое подключение для программирования Pi

Вместо программирования непосредственно на Pi можно запускать его без монитора и клавиатуры, то есть без подключённой клавиатуры,/мыши/и монитора, а настраивать и программировать его с компьютера с помощью Visual Studio Code.

#### Настройка Pi OS

Для удалённого программирования Pi OS необходимо установить на SD-карту.

##### Задание — настройка Pi OS

Настройте Pi OS для работы без монитора и клавиатуры.

1. Скачайте **Raspberry Pi Imager** со [страницы программного обеспечения Raspberry Pi OS](https://www.raspberrypi.org/software/) и установите его

1. Вставьте SD-карту в компьютер, при необходимости используя адаптер

1. Запустите Raspberry Pi Imager

1. В Raspberry Pi Imager выберите кнопку **CHOOSE OS** затем выберите *Raspberry Pi OS (Other)*, а затем *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager с выбранной Raspberry Pi OS Lite](../../../../../translated_images/ru/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite — это версия Raspberry Pi OS без графического интерфейса и инструментов с графическим интерфейсом. Они не нужны для работы Pi без монитора и клавиатуры, поэтому установка занимает меньше места, а загрузка происходит быстрее.

1. Выберите кнопку **CHOOSE STORAGE** затем выберите SD-карту

1. Откройте **Advanced Options** нажав `Ctrl+Shift+X`. Эти параметры позволяют заранее настроить Raspberry Pi OS до записи образа на SD-карту.

    1. Установите флажок **Enable SSH** и задайте пароль для `pi` пользователя. Этот пароль понадобится вам позднее для входа на Pi.

    1. Если вы планируете подключаться к Pi через Wi-Fi, установите флажок **Configure WiFi** и укажите SSID и пароль сети Wi-Fi, а также выберите страну. Это не нужно делать, если вы будете использовать кабель Ethernet. Убедитесь, что Pi и компьютер подключены к одной сети.

    1. Установите флажок **Set locale settings** и задайте страну и часовой пояс

    1. Выберите кнопку **SAVE** «Сохранить»

1. Выберите кнопку **WRITE** «Записать», чтобы записать ОС на SD-карту. Если вы используете macOS, система попросит ввести пароль, так как инструмент для записи образов дисков требует повышенных привилегий.

ОС будет записана на SD-карту. По завершении система извлечёт карту и сообщит об этом. Извлеките SD-карту из компьютера, вставьте её в Pi, включите питание и подождите около 2 минут, пока устройство полностью загрузится.

#### Подключение к Pi

Следующий шаг — удалённое подключение к Pi. Для этого можно использовать `ssh`, доступный в macOS, Linux и последних версиях Windows.

##### Задание — подключение к Pi

Подключитесь к Pi удалённо.

1. Запустите терминал или командную строку и введите следующую команду для подключения к Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Если вы используете Windows более ранней версии, в которой нет `ssh` , можно воспользоваться OpenSSH. Инструкции по установке см. в [документации по установке OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Вы подключитесь к Pi, после чего система запросит пароль.

    Возможность находить компьютеры в сети с помощью `<hostname>.local` появилась в Linux и Windows сравнительно недавно. Если вы используете Linux или Windows и видите ошибки о том, что имя узла не найдено, потребуется установить дополнительное программное обеспечение для поддержки сети ZeroConf (также известной Apple как Bonjour):

    1. Если вы используете Linux, установите Avahi с помощью следующей команды:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Если вы используете Windows, проще всего включить ZeroConf, установив [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Также можно установить [iTunes for Windows](https://www.apple.com/itunes/download/) и получить более новую версию утилиты (которая недоступна отдельно).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Введите пароль, заданный в дополнительных параметрах Raspberry Pi Imager

#### Настройка программного обеспечения на Pi

После подключения к Pi убедитесь, что ОС обновлена, и установите различные библиотеки и инструменты для работы с оборудованием Grove.

##### Задание — настройка программного обеспечения на Pi

Настройте установленное программное обеспечение Pi и установите библиотеки Grove.

1. В сеансе `ssh` выполните следующую команду, чтобы обновить Pi, а затем перезагрузить его:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi будет обновлён и перезагружен. Сеанс `ssh` завершится после перезагрузки Pi, поэтому подождите около 30 секунд, а затем подключитесь снова.

1. В повторно подключённом сеансе `ssh` выполните следующие команды, чтобы установить все необходимые библиотеки для оборудования Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Сначала устанавливаются Git и Pip для установки пакетов Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Перезагрузите Pi, выполнив следующую команду:

    ```sh
    sudo reboot
    ```

    Сеанс `ssh` завершится после перезагрузки Pi. Повторно подключаться не нужно.

#### Настройка VS Code для удалённого доступа

После настройки Pi вы можете подключиться к нему с помощью Visual Studio Code (VS Code) на компьютере. Это бесплатный текстовый редактор для разработчиков, который вы будете использовать для написания кода устройства на Python.

##### Задание — настройка VS Code для удалённого доступа

Установите необходимое программное обеспечение и подключитесь к Pi удалённо.

1. Установите VS Code на компьютер, следуя инструкциям в [документации VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Следуйте инструкциям в [документации по удалённой разработке в VS Code с использованием SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) для установки необходимых компонентов

1. Следуя тем же инструкциям, подключите VS Code к Pi

1. После подключения следуйте [инструкциям по управлению расширениями](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) для удалённой установки на Pi [расширения Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) на Pi

## Привет, мир

В начале работы с новым языком программирования или технологией принято создавать приложение «Привет, мир» — небольшое приложение, которое выводит что-нибудь вроде текста `"Hello World"` и показывает, что все инструменты настроены правильно.

Приложение «Привет, мир» для Pi позволит убедиться, что Python и Visual Studio Code установлены правильно.

Это приложение будет находиться в папке под названием `nightlight`, которую вы повторно используете с другим кодом в следующих частях этого задания для создания приложения ночника.

### Задание — «Привет, мир»

Создайте приложение «Привет, мир».

1. Запустите VS Code непосредственно на Pi или на компьютере, подключённом к Pi с помощью расширения Remote SSH

1. Запустите терминал VS Code, выбрав *Терминал —> Создать терминал или нажав `` CTRL+` ``. Он откроется в `pi` домашнем каталоге пользователя.

1. Выполните следующие команды, чтобы создать каталог для кода и файл Python с именем `app.py` в этом каталоге:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Откройте эту папку в VS Code, выбрав *Файл —> Открыть...* и выберите папку *nightlight* затем нажмите **ОК**

    ![Диалоговое окно открытия в VS Code с папкой nightlight](../../../../../translated_images/ru/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Откройте файл `app.py` в обозревателе VS Code и добавьте следующий код:

    ```python
    print('Hello World!')
    ```

    Функция `print` выводит в консоль всё, что ей передано.

1. Выполните в терминале VS Code следующую команду, чтобы запустить приложение Python:

    ```sh
    python app.py
    ```

    > 💁 Возможно, для запуска этого кода вам потребуется явно вызвать `python3` если у вас установлена Python 2 наряду с Python 3 (последней версии). Если у вас установлена Python 2, то вызов `python` запустит Python 2 вместо Python 3. По умолчанию в последних версиях Raspberry Pi OS установлена только Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Этот код можно найти в [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) папке.

😀 Ваша программа «Hello World» успешно выполнилась!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->