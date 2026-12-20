# Raspberry Pi

Kompyuta ya [Raspberry Pi](https://raspberrypi.org) ni kompyuta ya ubao mmoja. Unaweza kuongeza vihisi na viamilishi kwa kutumia vifaa na mifumo mbalimbali, na katika masomo haya tutatumia mfumo wa maunzi unaoitwa [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Utaandika programu ya Pi yako na kufikia vihisi vya Grove kwa kutumia Python.

![Raspberry Pi 4](../../../../../translated_images/sw/raspberry-pi-4.fd4590d308c3d456.webp)

## Usanidi

Ikiwa unatumia Raspberry Pi kama maunzi yako ya IoT, una chaguo mbili — unaweza kupitia masomo haya yote na kuandika programu moja kwa moja kwenye Pi, au unaweza kuunganisha kwa mbali kwenye Pi isiyo na vifaa vya kuingiza na kutoa taarifa (headless) na kuandika programu kutoka kwenye kompyuta yako.

Kabla ya kuanza, unahitaji pia kuunganisha Grove Base Hat kwenye Pi yako.

### Kazi - usanidi

Sakinisha Grove base hat kwenye Pi yako na usanidi Pi

1. Unganisha Grove base hat kwenye Pi yako. Soketi iliyo kwenye hat inatoshea juu ya pini zote za GPIO za Pi, ikisogezwa chini kabisa kwenye pini ili ikae imara kwenye msingi. Huwekwa juu ya Pi na kuifunika.

    ![Kuweka Grove hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Amua jinsi unavyotaka kupanga programu kwenye Pi yako, kisha nenda kwenye sehemu husika hapa chini:

    * [Fanya kazi moja kwa moja kwenye Pi yako](#work-directly-on-your-pi)
    * [Fikia Pi kwa mbali ili kuandika programu](#remote-access-to-code-the-pi)

### Fanya kazi moja kwa moja kwenye Pi yako

Ikiwa unataka kufanya kazi moja kwa moja kwenye Pi yako, unaweza kutumia toleo la kompyuta ya mezani la Raspberry Pi OS na kusakinisha zana zote unazohitaji.

#### Kazi - fanya kazi moja kwa moja kwenye Pi yako

Sanidi Pi yako kwa ajili ya ukuzaji.

1. Fuata maagizo katika [mwongozo wa usanidi wa Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) ili kusanidi Pi yako, iunganishe na kibodi,/kipanya/skrini, iunganishe kwenye mtandao wako wa WiFi au ethernet, na usasishe programu.

Ili kupanga programu ya Pi kwa kutumia vihisi na viamilishi vya Grove, utahitaji kusakinisha kihariri kitakachokuwezesha kuandika msimbo wa kifaa, pamoja na maktaba na zana mbalimbali zinazoingiliana na maunzi ya Grove.

1. Baada ya Pi yako kuwashwa upya, fungua Terminal kwa kubofya **Terminal** kwenye upau wa menyu ya juu, au uchague *Menyu -> Vifaa -> Terminal*

1. Tekeleza amri ifuatayo ili kuhakikisha kuwa OS na programu zilizosakinishwa zimesasishwa:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Tekeleza amri zifuatazo ili kusakinisha maktaba zote zinazohitajika kwa maunzi ya Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Hii huanza kwa kusakinisha Git, pamoja na Pip ya kusakinisha vifurushi vya Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Washa upya Pi kupitia menyu au kwa kutekeleza amri ifuatayo kwenye Terminal:

    ```sh
    sudo reboot
    ```

1. Baada ya Pi kuwashwa upya, fungua tena Terminal na utekeleze amri ifuatayo ili kusakinisha [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - hiki ndicho kihariri utakachotumia kuandika msimbo wa kifaa chako kwa Python.

    ```sh
    sudo apt install code
    ```

    Baada ya kusakinishwa, VS Code itapatikana kwenye menyu ya juu.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Sakinisha Pylance. Hiki ni kiendelezi cha VS Code kinachotoa usaidizi wa lugha ya Python. Tazama [nyaraka za kiendelezi cha Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) kwa maagizo ya kusakinisha kiendelezi hiki katika VS Code.

### Fikia Pi kwa mbali ili kuandika programu

Badala ya kuandika programu moja kwa moja kwenye Pi, inaweza kufanya kazi bila kuunganishwa na kibodi,/kipanya/au skrini, kisha unaweza kuisanidi na kuandika programu ndani yake kutoka kwenye kompyuta yako kwa kutumia Visual Studio Code.

#### Sanidi Pi OS

Ili kuandika programu kwa mbali, Pi OS lazima iwe imesakinishwa kwenye Kadi ya SD.

##### Kazi - sanidi Pi OS

Sanidi Pi OS isiyo na vifaa vya kuingiza na kutoa taarifa.

1. Pakua **Raspberry Pi Imager** kutoka kwenye [ukurasa wa programu ya Raspberry Pi OS](https://www.raspberrypi.org/software/) na uisakinishe

1. Weka kadi ya SD kwenye kompyuta yako, ukitumia adapta ikihitajika

1. Fungua Raspberry Pi Imager

1. Katika Raspberry Pi Imager, chagua kitufe cha **CHOOSE OS** kisha uchague *Raspberry Pi OS (Other)*, ikifuatiwa na *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager ikiwa Raspberry Pi OS Lite imechaguliwa](../../../../../translated_images/sw/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite ni toleo la Raspberry Pi OS lisilo na kiolesura cha kompyuta ya mezani au zana zinazotegemea kiolesura. Hivi havihitajiki kwa Pi isiyo na vifaa vya kuingiza na kutoa taarifa, na hufanya usakinishaji uwe mdogo na muda wa kuwasha uwe mfupi zaidi.

1. Chagua kitufe cha **CHOOSE STORAGE** kisha uchague kadi yako ya SD

1. Fungua **Advanced Options** kwa kubonyeza `Ctrl+Shift+X`. Chaguo hizi hukuwezesha kusanidi baadhi ya mipangilio ya Raspberry Pi OS mapema kabla ya kuiandika kwenye kadi ya SD.

    1. Weka alama kwenye kisanduku cha **Enable SSH** na uweke nenosiri la `pi` mtumiaji. Hili ndilo nenosiri utakolotumia kuingia kwenye Pi baadaye.

    1. Ikiwa unapanga kuunganisha kwenye Pi kupitia WiFi, weka alama kwenye kisanduku cha **Configure WiFi** na uweke SSID na nenosiri la WiFi yako, pamoja na kuchagua nchi yako ya WiFi. Huhitaji kufanya hivi ikiwa utatumia kebo ya ethernet. Hakikisha kuwa mtandao unaounganisha nao ni uleule ambao kompyuta yako imeunganishwa nao.

    1. Weka alama kwenye kisanduku cha **Set locale settings** na uweke nchi na saa za eneo lako

    1. Chagua kitufe cha **SAVE** button

1. Chagua kitufe cha **WRITE** ili kuandika OS kwenye kadi ya SD. Ikiwa unatumia macOS, utaombwa kuingiza nenosiri lako kwa sababu zana ya msingi inayoandika picha za diski inahitaji ruhusa za juu.

OS itaandikwa kwenye kadi ya SD, na ikikamilika kadi itatolewa na OS na utaarifiwa. Ondoa kadi ya SD kwenye kompyuta yako, iweke kwenye Pi, washa Pi na usubiri takriban dakika 2 ili iwake kikamilifu.

#### Unganisha kwenye Pi

Hatua inayofuata ni kufikia Pi kwa mbali. Unaweza kufanya hivi kwa kutumia `ssh`, inayopatikana kwenye macOS, Linux na matoleo ya hivi karibuni ya Windows.

##### Kazi - unganisha kwenye Pi

Fikia Pi kwa mbali.

1. Fungua Terminal au Command Prompt, kisha ingiza amri ifuatayo ili kuunganisha kwenye Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Ikiwa unatumia toleo la zamani la Windows ambalo halina `ssh` imesakinishwa, unaweza kutumia OpenSSH. Maagizo ya usakinishaji yanapatikana katika [nyaraka za usakinishaji wa OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Hii inapaswa kukuunganisha kwenye Pi yako na kukuuliza nenosiri.

    Uwezo wa kutafuta kompyuta kwenye mtandao wako kwa kutumia `<hostname>.local` ni kipengele kilichoongezwa hivi majuzi katika Linux na Windows. Ikiwa unatumia Linux au Windows na unapata hitilafu zozote zinazoonyesha kuwa Hostname haijapatikana, utahitaji kusakinisha programu ya ziada ili kuwezesha mtandao wa ZeroConf (ambao Apple pia huuita Bonjour):

    1. Ikiwa unatumia Linux, sakinisha Avahi kwa kutumia amri ifuatayo:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Ikiwa unatumia Windows, njia rahisi zaidi ya kuwezesha ZeroConf ni kusakinisha [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Unaweza pia kusakinisha [iTunes for Windows](https://www.apple.com/itunes/download/) ili kupata toleo jipya zaidi la zana hii (ambalo halipatikani kivyake).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Ingiza nenosiri uliloweka katika Advanced Options za Raspberry Pi Imager

#### Sanidi programu kwenye Pi

Baada ya kuunganishwa kwenye Pi, unahitaji kuhakikisha kuwa OS imesasishwa na kusakinisha maktaba na zana mbalimbali zinazoingiliana na maunzi ya Grove.

##### Kazi - sanidi programu kwenye Pi

Sanidi programu ya Pi iliyosakinishwa na usakinishe maktaba za Grove.

1. Kutoka kwenye kipindi chako cha `ssh` , tekeleza amri ifuatayo ili kusasisha kisha kuwasha upya Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi itasasishwa na kuwashwa upya. Kipindi cha `ssh` kitakoma Pi inapowashwa upya, kwa hiyo subiri takriban sekunde 30 kisha uunganishe tena.

1. Kutoka kwenye kipindi cha `ssh` kilichounganishwa tena, tekeleza amri zifuatazo ili kusakinisha maktaba zote zinazohitajika kwa maunzi ya Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Hii huanza kwa kusakinisha Git, pamoja na Pip ya kusakinisha vifurushi vya Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Washa upya Pi kwa kutekeleza amri ifuatayo:

    ```sh
    sudo reboot
    ```

    Kipindi cha `ssh` kitakoma Pi inapowashwa upya. Huhitaji kuunganisha tena.

#### Sanidi VS Code kwa ufikiaji wa mbali

Baada ya Pi kusanidiwa, unaweza kuiunganisha kwa kutumia Visual Studio Code (VS Code) kutoka kwenye kompyuta yako — hiki ni kihariri maandishi cha wasanidi programu kisicholipishwa ambacho utatumia kuandika msimbo wa kifaa chako kwa Python.

##### Kazi - sanidi VS Code kwa ufikiaji wa mbali

Sakinisha programu inayohitajika na uunganishe kwa mbali kwenye Pi yako.

1. Sakinisha VS Code kwenye kompyuta yako kwa kufuata [nyaraka za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Fuata maagizo katika [nyaraka za VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) ili kusakinisha vipengele vinavyohitajika

1. Kwa kufuata maagizo yaleyale, unganisha VS Code kwenye Pi

1. Baada ya kuunganishwa, fuata [maagizo ya kudhibiti viendelezi](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) ili kusakinisha kiendelezi cha [Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) kwa mbali kwenye Pi

## Habari, dunia

Ni desturi unapoanza kutumia lugha au teknolojia mpya ya kupanga programu kuunda programu ya 'Hello World' — programu ndogo inayoonyesha kitu kama maandishi `"Hello World"` ili kuthibitisha kuwa zana zote zimesanidiwa ipasavyo.

Programu ya Hello World ya Pi itahakikisha kuwa Python na Visual Studio Code zimesakinishwa ipasavyo.

Programu hii itakuwa kwenye folda inayoitwa `nightlight`, na itatumika tena pamoja na msimbo tofauti katika sehemu zinazofuata za kazi hii ili kuunda programu ya taa ya usiku.

### Kazi - hello world

Unda programu ya Hello World.

1. Fungua VS Code, moja kwa moja kwenye Pi au kwenye kompyuta yako iliyounganishwa kwenye Pi kwa kutumia kiendelezi cha Remote SSH

1. Fungua Kituo cha VS Code kwa kuchagua *Kituo -> Kituo Kipya, au kubonyeza `` CTRL+` ``. Kitafunguka kwenye saraka ya nyumbani ya `pi` mtumiaji.

1. Tekeleza amri zifuatazo ili kuunda saraka ya msimbo wako na faili ya Python inayoitwa `app.py` ndani ya saraka hiyo:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Fungua folda hii katika VS Code kwa kuchagua *Faili -> Fungua...* na kuchagua *nightlight* folda, kisha uchague **Sawa**

    ![Kidirisha cha kufungua cha VS Code kikionyesha folda ya nightlight](../../../../../translated_images/sw/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Fungua faili ya `app.py` kutoka kwenye kichunguzi cha VS Code na uongeze msimbo ufuatao:

    ```python
    print('Hello World!')
    ```

    Kazi ya `print` huchapisha kwenye koni chochote kinachopitishwa kwake.

1. Kutoka kwenye Kituo cha VS Code, tekeleza amri ifuatayo ili kuendesha programu yako ya Python:

    ```sh
    python app.py
    ```

    > 💁 Huenda ukahitaji kuita `python3` waziwazi ili kuendesha msimbo huu ikiwa umesakinisha Python 2 pamoja na Python 3 (toleo la hivi karibuni). Ikiwa umesakinisha Python2, kuita `python` kutatumia Python 2 badala ya Python 3. Kwa chaguo-msingi, matoleo ya hivi karibuni ya Raspberry Pi OS huwa na Python 3 pekee iliyosakinishwa.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Unaweza kupata msimbo huu katika folda ya [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Programu yako ya 'Hello World' imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->