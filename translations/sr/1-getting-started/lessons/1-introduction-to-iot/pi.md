# Raspberry Pi

Уређај [Raspberry Pi](https://raspberrypi.org) је једноплочни рачунар. Можете додати сензоре и актуаторе помоћу широког избора уређаја и екосистема, а за ове лекције користићемо хардверски екосистем који се зове [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Програмираћете свој Pi и приступати Grove сензорима помоћу језика Python.

![Raspberry Pi 4](../../../../../translated_images/sr/raspberry-pi-4.fd4590d308c3d456.webp)

## Подешавање

Ако користите Raspberry Pi као IoT хардвер, имате две могућности — можете проћи кроз све ове лекције и програмирати директно на Pi-ју или се можете даљински повезати са Pi-јем без монитора и периферних уређаја и програмирати са свог рачунара.

Пре него што почнете, потребно је и да повежете Grove Base Hat са својим Pi-јем.

### Задатак — подешавање

Инсталирајте Grove base hat на свој Pi и конфигуришите Pi

1. Повежите Grove base hat са својим Pi-јем. Конектор на hat-у поставља се преко свих GPIO пинова на Pi-ју; гурните га до краја низ пинове тако да чврсто налегне. Налази се изнад Pi-ја и покрива га.

    ![Постављање Grove hat-а](../../../../../images/pi-grove-hat-fitting.gif)

1. Одлучите како желите да програмирате свој Pi и пређите на одговарајући одељак испод:

    * [Радите директно на Pi-ју](#work-directly-on-your-pi)
    * [Даљински приступ за програмирање Pi-ја](#remote-access-to-code-the-pi)

### Радите директно на Pi-ју

Ако желите да радите директно на Pi-ју, можете користити десктоп верзију Raspberry Pi OS-а и инсталирати све потребне алатке.

#### Задатак — радите директно на Pi-ју

Подесите Pi за развој.

1. Пратите упутства у [упутству за подешавање Raspberry Pi-ја](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) да бисте подесили Pi, повезали га са тастатуром/мишем/и монитором, повезали га са WiFi или етернет мрежом и ажурирали софтвер.

Да бисте програмирали Pi помоћу Grove сензора и актуатора, треба да инсталирате уређивач који ће вам омогућити да пишете код за уређај, као и разне библиотеке и алатке које омогућавају рад са Grove хардвером.

1. Када се Pi поново покрене, покрените Terminal кликом на **икону Terminal** на горњој траци менија или изаберите *Menu -> Accessories -> Terminal*

1. Покрените следећу команду да бисте проверили да ли су оперативни систем и инсталирани софтвер ажурирани:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Покрените следеће команде да бисте инсталирали све потребне библиотеке за Grove хардвер:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Овим се најпре инсталира Git, а затим Pip за инсталирање Python пакета.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Поново покрените Pi помоћу менија или покретањем следеће команде у Terminal-у:

    ```sh
    sudo reboot
    ```

1. Када се Pi поново покрене, поново покрените Terminal и покрените следећу команду да бисте инсталирали [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) — у овом уређивачу ћете писати код за уређај на језику Python.

    ```sh
    sudo apt install code
    ```

    Када га инсталирате, VS Code ће бити доступан у горњем менију.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Инсталирајте Pylance. То је проширење за VS Code које пружа подршку за језик Python. Упутства за инсталирање овог проширења у VS Code потражите у [документацији за проширење Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

### Даљински приступ за програмирање Pi-ја

Уместо да програмирате директно на Pi-ју, можете га користити без монитора и периферних уређаја, односно без повезане тастатуре/миша/и монитора, а подешавати га и програмирати са свог рачунара помоћу програма Visual Studio Code.

#### Подешавање Pi OS-а

Да бисте програмирали даљински, Pi OS мора бити инсталиран на SD картици.

##### Задатак — подешавање Pi OS-а

Подесите Pi OS за рад без монитора и периферних уређаја.

1. Преузмите **Raspberry Pi Imager** са странице [софтвера Raspberry Pi OS](https://www.raspberrypi.org/software/) и инсталирајте га

1. Уметните SD картицу у рачунар, користећи адаптер ако је потребно

1. Покрените Raspberry Pi Imager

1. У програму Raspberry Pi Imager изаберите дугме **CHOOSE OS** а затим изаберите *Raspberry Pi OS (Other)*, затим *Raspberry Pi OS Lite (32-bit)*

    ![Програм Raspberry Pi Imager са изабраним Raspberry Pi OS Lite](../../../../../translated_images/sr/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite је верзија система Raspberry Pi OS која нема десктоп кориснички интерфејс ни алатке засноване на корисничком интерфејсу. Оне нису потребне за Pi који се користи без монитора и периферних уређаја, а њихово изостављање смањује величину инсталације и убрзава покретање.

1. Изаберите дугме **CHOOSE STORAGE** а затим изаберите своју SD картицу

1. Отворите **Advanced Options** притиском на дугме `Ctrl+Shift+X`. Ове опције вам омогућавају да унапред конфигуришете Raspberry Pi OS пре него што га упишете на SD картицу.

    1. Означите поље **Enable SSH** и поставите лозинку за `pi` корисника. Ову лозинку ћете касније користити за пријављивање на Pi.

    1. Ако планирате да се повежете са Pi-јем преко WiFi мреже, означите поље **Configure WiFi** и унесите SSID и лозинку своје WiFi мреже, а затим изаберите земљу у којој користите WiFi. Ово није потребно ако ћете користити етернет кабл. Проверите да ли је мрежа на коју се повезујете иста мрежа на коју је повезан рачунар.

    1. Означите поље **Set locale settings** и изаберите земљу и временску зону

    1. Изаберите дугме **SAVE** Изаберите дугме

1. Изаберите дугме **WRITE** да бисте уписали оперативни систем на SD картицу. Ако користите macOS, од вас ће бити затражено да унесете лозинку јер је алатки која уписује слике диска потребан привилеговани приступ.

Оперативни систем ће бити уписан на SD картицу, а када се поступак заврши, систем ће избацити картицу и обавестити вас о томе. Извадите SD картицу из рачунара, уметните је у Pi, укључите Pi и сачекајте око 2 минута да се потпуно покрене.

#### Повезивање са Pi-јем

Следећи корак је даљински приступ Pi-ју. То можете урадити помоћу `ssh`, који је доступан у macOS-у, Linux-у и новијим верзијама Windows-а.

##### Задатак — повезивање са Pi-јем

Повежите се са Pi-јем даљински.

1. Покрените Terminal или Command Prompt и унесите следећу команду да бисте се повезали са Pi-јем:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Ако користите старију верзију Windows-а у којој није инсталиран `ssh` , можете користити OpenSSH. Упутства за инсталацију потражите у [документацији за инсталацију OpenSSH-а](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Тиме би требало да се повежете са Pi-јем и да вам буде затражена лозинка.

    Могућност проналажења рачунара на мрежи помоћу `<hostname>.local` релативно је недавно додата у Linux и Windows. Ако користите Linux или Windows и добијете грешке да име хоста није пронађено, мораћете да инсталирате додатни софтвер да бисте омогућили ZeroConf мрежу (која је позната и под називом Bonjour компаније Apple):

    1. Ако користите Linux, инсталирајте Avahi помоћу следеће команде:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Ако користите Windows, најлакши начин да омогућите ZeroConf јесте да инсталирате [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Можете инсталирати и [iTunes for Windows](https://www.apple.com/itunes/download/) да бисте добили новију верзију алатке (која није доступна засебно).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Унесите лозинку коју сте поставили у одељку Advanced Options програма Raspberry Pi Imager

#### Конфигурисање софтвера на Pi-ју

Када се повежете са Pi-јем, потребно је да проверите да ли је оперативни систем ажуриран и да инсталирате разне библиотеке и алатке које омогућавају рад са Grove хардвером.

##### Задатак — конфигурисање софтвера на Pi-ју

Конфигуришите инсталирани софтвер на Pi-ју и инсталирајте Grove библиотеке.

1. У својој `ssh` сесији покрените следећу команду да бисте ажурирали, а затим поново покренули Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi ће бити ажуриран и поново покренут. Сесија `ssh` ће се завршити када се Pi поново покрене, па сачекајте око 30 секунди, а затим се поново повежите.

1. У поново успостављеној `ssh` сесији покрените следеће команде да бисте инсталирали све потребне библиотеке за Grove хардвер:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Овим се најпре инсталира Git, а затим Pip за инсталирање Python пакета.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Поново покрените Pi покретањем следеће команде:

    ```sh
    sudo reboot
    ```

    Сесија `ssh` ће се завршити када се Pi поново покрене. Нема потребе да се поново повезујете.

#### Конфигурисање VS Code-а за даљински приступ

Када конфигуришете Pi, можете се повезати са њим помоћу програма Visual Studio Code (VS Code) са свог рачунара — то је бесплатан уређивач текста за програмере који ћете користити за писање кода за уређај на језику Python.

##### Задатак — конфигурисање VS Code-а за даљински приступ

Инсталирајте потребан софтвер и повежите се са Pi-јем даљински.

1. Инсталирајте VS Code на рачунар пратећи [документацију за VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Пратите упутства у [документацији за VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) да бисте инсталирали потребне компоненте

1. Пратећи иста упутства, повежите VS Code са Pi-јем

1. Када се повежете, пратите [упутства за управљање проширењима](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) да бисте инсталирали [проширење Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) даљински на Pi

## Здраво, свете

Традиционално је да се приликом упознавања са новим програмским језиком или технологијом направи апликација „Здраво, свете“ — мала апликација која приказује, на пример, текст `"Hello World"` како би показала да су све алатке исправно конфигурисане.

Апликација „Здраво, свете“ за Pi ће вам омогућити да проверите да ли су Python и Visual Studio Code исправно инсталирани.

Ова апликација ће се налазити у фасцикли под називом `nightlight`, а исти директоријум ће се поново користити са другим кодом у каснијим деловима овог задатка за израду апликације за ноћно светло.

### Задатак — здраво, свете

Направите апликацију „Здраво, свете“.

1. Покрените VS Code директно на Pi-ју или на рачунару који је повезан са Pi-јем помоћу проширења Remote SSH

1. Покрените терминал у VS Code-у тако што ћете изабрати *Терминал -> Нови терминал или притиском на `` CTRL+` ``. Отвориће се у `pi` почетном директоријуму корисника.

1. Покрените следеће команде да бисте направили директоријум за свој код и Python датотеку под називом `app.py` унутар тог директоријума:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Отворите ову фасциклу у VS Code-у тако што ћете изабрати *Датотека -> Отвори...* и изаберите фасциклу *nightlight* , а затим изаберите **У реду**

    ![Дијалог за отварање у VS Code-у који приказује фасциклу nightlight](../../../../../translated_images/sr/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Отворите `app.py` датотеку из истраживача у VS Code-у и додајте следећи код:

    ```python
    print('Hello World!')
    ```

    Функција `print` исписује у конзолу све што јој је прослеђено.

1. Из терминала у VS Code-у покрените следећу команду да бисте покренули Python апликацију:

    ```sh
    python app.py
    ```

    > 💁 Можда ћете морати изричито да позовете `python3` да бисте покренули овај код ако имате инсталиран Python 2 поред Python-а 3 (најновија верзија). Ако имате инсталиран Python 2, позивање `python` ће користити Python 2 уместо Python-а 3. Подразумевано, у најновијим верзијама Raspberry Pi OS-а инсталиран је само Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Овај код можете пронаћи у фасцикли [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) фасцикли.

😀 Ваш програм „Hello World“ је успешно извршен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->