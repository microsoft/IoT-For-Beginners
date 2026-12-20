# Raspberry Pi

Комп’ютер [Raspberry Pi](https://raspberrypi.org) — це одноплатний комп’ютер. До нього можна під’єднати датчики й виконавчі пристрої за допомогою широкого спектра пристроїв та екосистем. У цих уроках ми використовуватимемо апаратну екосистему під назвою [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Ви писатимете код для Pi та працюватимете з датчиками Grove за допомогою Python.

![Raspberry Pi 4](../../../../../translated_images/uk/raspberry-pi-4.fd4590d308c3d456.webp)

## Налаштування

Якщо ви використовуєте Raspberry Pi як обладнання для IoT, у вас є два варіанти: пройти всі ці уроки й писати код безпосередньо на Pi або під’єднатися віддалено до Pi без монітора й периферії та писати код зі свого комп’ютера.

Перш ніж почати, потрібно також під’єднати плату Grove Base Hat до Pi.

### Завдання — налаштування

Установіть плату Grove Base Hat на Pi та налаштуйте Pi

1. Під’єднайте плату Grove Base Hat до Pi. Роз’єм плати встановлюється на всі контакти GPIO на Pi; насуньте його до кінця, щоб плата міцно трималася на основі. Вона розташовується поверх Pi, накриваючи його.

    ![Установлення плати Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Вирішіть, як ви хочете програмувати Pi, і перейдіть до відповідного розділу нижче:

    * [Працювати безпосередньо на Pi](#work-directly-on-your-pi)
    * [Віддалений доступ для програмування Pi](#remote-access-to-code-the-pi)

### Працювати безпосередньо на Pi

Якщо ви хочете працювати безпосередньо на Pi, можна використовувати настільну версію Raspberry Pi OS та встановити всі необхідні інструменти.

#### Завдання — працювати безпосередньо на Pi

Підготуйте Pi для розробки.

1. Дотримуйтеся вказівок у [посібнику з налаштування Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) щоб налаштувати Pi, під’єднати до нього клавіатуру,/мишу/та монітор, під’єднати його до мережі Wi-Fi або Ethernet і оновити програмне забезпечення.

Щоб програмувати Pi за допомогою датчиків і виконавчих пристроїв Grove, потрібно встановити редактор для написання коду пристрою, а також різні бібліотеки й інструменти для роботи з обладнанням Grove.

1. Після перезавантаження Pi запустіть Terminal, натиснувши **Terminal** на верхній панелі меню або вибравши *Меню —> Стандартні програми —> Terminal*

1. Виконайте таку команду, щоб переконатися, що ОС і встановлене програмне забезпечення оновлено:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Виконайте такі команди, щоб установити всі необхідні бібліотеки для обладнання Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Спочатку буде встановлено Git, а також Pip для встановлення пакетів Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Перезавантажте Pi через меню або виконайте в Terminal таку команду:

    ```sh
    sudo reboot
    ```

1. Після перезавантаження Pi знову запустіть Terminal і виконайте таку команду, щоб установити [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) — редактор, у якому ви писатимете код пристрою на Python.

    ```sh
    sudo apt install code
    ```

    Після встановлення VS Code з’явиться у верхньому меню.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Установіть Pylance. Це розширення для VS Code, яке забезпечує підтримку мови Python. Інструкції з установлення цього розширення у VS Code наведено в [документації до розширення Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

### Віддалений доступ для програмування Pi

Замість того щоб писати код безпосередньо на Pi, можна використовувати його в режимі без монітора й периферії, тобто без під’єднаної клавіатури,/миші/та монітора, а налаштовувати й програмувати Pi зі свого комп’ютера за допомогою Visual Studio Code.

#### Налаштування ОС Pi

Щоб писати код віддалено, потрібно встановити ОС Pi на SD-карту.

##### Завдання — налаштувати ОС Pi

Налаштуйте ОС Pi для роботи без монітора й периферії.

1. Завантажте **Raspberry Pi Imager** зі [сторінки програмного забезпечення Raspberry Pi OS](https://www.raspberrypi.org/software/) та встановіть його

1. Вставте SD-карту в комп’ютер, за потреби використовуючи адаптер

1. Запустіть Raspberry Pi Imager

1. У Raspberry Pi Imager виберіть **ВИБРАТИ ОС** і виберіть *Raspberry Pi OS (Інше)*, а потім *Raspberry Pi OS Lite (32-розрядна)*

    ![Вікно Raspberry Pi Imager із вибраною Raspberry Pi OS Lite](../../../../../translated_images/uk/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite — це версія Raspberry Pi OS без графічного інтерфейсу й інструментів для роботи з ним. Для Pi без монітора й периферії вони не потрібні, тож установлення буде меншим, а завантаження — швидшим.

1. Виберіть **ВИБРАТИ НОСІЙ** і виберіть SD-карту

1. Відкрийте **Додаткові параметри** натиснувши `Ctrl+Shift+X`. Ці параметри дають змогу попередньо налаштувати Raspberry Pi OS перед записом образу на SD-карту.

    1. Поставте прапорець **Увімкнути SSH** і задайте пароль для `pi` користувача. Цей пароль знадобиться для входу на Pi.

    1. Якщо ви плануєте під’єднуватися до Pi через Wi-Fi, поставте прапорець **Налаштувати Wi-Fi** і введіть SSID та пароль мережі Wi-Fi, а також виберіть країну. Це не потрібно робити, якщо ви використовуватимете кабель Ethernet. Переконайтеся, що Pi і комп’ютер під’єднані до однієї мережі.

    1. Поставте прапорець **Налаштувати локаль** і вкажіть країну та часовий пояс

    1. Натисніть **ЗБЕРЕГТИ** кнопку

1. Натисніть **ЗАПИСАТИ** щоб записати ОС на SD-карту. Якщо ви користуєтеся macOS, з’явиться запит на введення пароля, оскільки інструмент для запису образів дисків потребує привілейованого доступу.

ОС буде записано на SD-карту. Після завершення ОС витягне карту й сповістить вас про це. Вийміть SD-карту з комп’ютера, вставте її в Pi, увімкніть Pi та зачекайте приблизно 2 хвилини, доки він повністю завантажиться.

#### Під’єднання до Pi

Наступний крок — отримати віддалений доступ до Pi. Для цього можна скористатися `ssh`, яка доступна в macOS, Linux і новіших версіях Windows.

##### Завдання — під’єднатися до Pi

Отримайте віддалений доступ до Pi.

1. Запустіть Terminal або командний рядок і введіть таку команду, щоб під’єднатися до Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Якщо ви користуєтеся старішою версією Windows, у якій немає `ssh` , можна використовувати OpenSSH. Інструкції з установлення дивіться в [документації з установлення OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Має відбутися під’єднання до Pi із запитом пароля.

    Можливість знаходити комп’ютери у вашій мережі за допомогою `<hostname>.local` з’явилася в Linux і Windows відносно недавно. Якщо ви користуєтеся Linux або Windows і отримуєте помилки про те, що ім’я хоста не знайдено, потрібно встановити додаткове програмне забезпечення для підтримки мереж ZeroConf (яку Apple також називає Bonjour):

    1. Якщо ви користуєтеся Linux, установіть Avahi за допомогою такої команди:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Якщо ви користуєтеся Windows, найпростіший спосіб увімкнути ZeroConf — установити [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Також можна встановити [iTunes for Windows](https://www.apple.com/itunes/download/) щоб отримати новішу версію утиліти (яка не доступна окремо).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Введіть пароль, який ви задали в додаткових параметрах Raspberry Pi Imager

#### Налаштування програмного забезпечення на Pi

Після під’єднання до Pi потрібно переконатися, що ОС оновлено, а також установити різні бібліотеки й інструменти для роботи з обладнанням Grove.

##### Завдання — налаштувати програмне забезпечення на Pi

Налаштуйте встановлене програмне забезпечення Pi та встановіть бібліотеки Grove.

1. У сеансі `ssh` виконайте таку команду, щоб оновити, а потім перезавантажити Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi буде оновлено й перезавантажено. Сеанс `ssh` завершиться після перезавантаження Pi, тож зачекайте приблизно 30 секунд, а потім під’єднайтеся знову.

1. У повторно під’єднаному сеансі `ssh` виконайте такі команди, щоб установити всі необхідні бібліотеки для обладнання Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Спочатку буде встановлено Git, а також Pip для встановлення пакетів Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Перезавантажте Pi, виконавши таку команду:

    ```sh
    sudo reboot
    ```

    Сеанс `ssh` завершиться після перезавантаження Pi. Повторно під’єднуватися не потрібно.

#### Налаштування VS Code для віддаленого доступу

Після налаштування Pi можна під’єднатися до нього за допомогою Visual Studio Code (VS Code) на своєму комп’ютері — це безкоштовний текстовий редактор для розробки, у якому ви писатимете код пристрою на Python.

##### Завдання — налаштувати VS Code для віддаленого доступу

Установіть потрібне програмне забезпечення та під’єднайтеся віддалено до Pi.

1. Установіть VS Code на комп’ютер, дотримуючись вказівок у [документації VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Дотримуйтеся вказівок у [документації VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) щоб установити необхідні компоненти

1. Дотримуючись тих самих вказівок, під’єднайте VS Code до Pi

1. Після під’єднання дотримуйтеся [інструкцій з керування розширеннями](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) щоб установити [розширення Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) віддалено на Pi

## Привіт, світе

Під час знайомства з новою мовою програмування або технологією традиційно створюють програму «Привіт, світе» — невелику програму, яка виводить щось на кшталт тексту `"Hello World"` і демонструє, що всі інструменти налаштовано правильно.

Програма «Привіт, світе» для Pi допоможе переконатися, що Python і Visual Studio Code встановлено правильно.

Ця програма зберігатиметься в папці з назвою `nightlight`, і в наступних частинах цього завдання її буде повторно використано з іншим кодом для створення нічника.

### Завдання — «Привіт, світе»

Створіть програму «Привіт, світе».

1. Запустіть VS Code безпосередньо на Pi або на своєму комп’ютері, під’єднавшись до Pi за допомогою розширення Remote SSH

1. Запустіть термінал VS Code, вибравши *Термінал —> Новий термінал або натиснувши `` CTRL+` ``. `pi` домашній каталог користувача.

1. Виконайте наведені нижче команди, щоб створити каталог для коду та файл Python із назвою `app.py` у цьому каталозі:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Відкрийте цю папку у VS Code, вибравши *Файл —> Відкрити...* і вибравши папку *nightlight* , а потім натисніть **OK**

    ![Діалогове вікно відкриття у VS Code з папкою nightlight](../../../../../translated_images/uk/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Відкрийте файл `app.py` у провіднику VS Code та додайте наведений нижче код:

    ```python
    print('Hello World!')
    ```

    Функція `print` виводить у консоль усе, що їй передають.

1. У терміналі VS Code виконайте наведену нижче команду, щоб запустити програму Python:

    ```sh
    python app.py
    ```

    > 💁 Можливо, щоб виконати цей код, потрібно явно викликати `python3` якщо у вас встановлено Python 2 разом із Python 3 (останню версію). Якщо у вас встановлено Python 2, виклик `python` запустить Python 2 замість Python 3. За замовчуванням у найновіших версіях Raspberry Pi OS встановлено лише Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Цей код можна знайти в папці [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Ваша програма «Hello World» успішно запрацювала!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->