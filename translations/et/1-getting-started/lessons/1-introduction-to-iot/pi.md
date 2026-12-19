# Raspberry Pi

See [Raspberry Pi](https://raspberrypi.org) on üheplaadiline arvuti. Andureid ja ajameid saab lisada paljude seadmete ja ökosüsteemide abil; nendes õppetundides kasutame riistvara ökosüsteemi nimega [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Programmeerid oma Pi-d ja kasutad Grove’i andureid Pythoni abil.

![Raspberry Pi 4](../../../../../translated_images/et/raspberry-pi-4.fd4590d308c3d456.webp)

## Seadistamine

Kui kasutad IoT-riistvarana Raspberry Pi-d, on sul kaks võimalust: võid läbida kõik need õppetunnid ja kirjutada koodi otse Pi-s või luua ühenduse kaugjuurdepääsu kaudu nn peata Pi-ga ning kirjutada koodi oma arvutis.

Enne alustamist tuleb ühendada Grove Base Hat ka Pi-ga.

### Ülesanne – seadistamine

Paigalda Grove’i alusplaat Pi-le ja seadista Pi

1. Ühenda Grove’i alusplaat Pi-ga. Alusplaadi pesa sobitub kõigi Pi GPIO-viikude peale. Lükka see lõpuni alla, nii et plaat jääb kindlalt paigale. See asub Pi peal ja katab selle.

    ![Grove’i alusplaadi paigaldamine](../../../../../images/pi-grove-hat-fitting.gif)

1. Otsusta, kuidas soovid Pi-d programmeerida, ja liigu allpool vastava jaotise juurde:

    * [Tööta otse Pi-s](#work-directly-on-your-pi)
    * [Pi programmeerimine kaugjuurdepääsu kaudu](#remote-access-to-code-the-pi)

### Tööta otse Pi-s

Kui soovid töötada otse Pi-s, saad kasutada Raspberry Pi OS-i töölauaversiooni ja paigaldada kõik vajalikud tööriistad.

#### Ülesanne – tööta otse Pi-s

Seadista Pi arendustööks.

1. Järgi [Raspberry Pi seadistusjuhendi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) juhiseid Pi seadistamiseks ning ühenda see klaviatuuri/hiire/ja monitoriga, ühenda see Wi-Fi- või Ethernet-võrku ning värskenda tarkvara.

Pi programmeerimiseks Grove’i andurite ja ajamite abil tuleb paigaldada redaktor, millega saad seadme koodi kirjutada, ning mitmesugused teegid ja tööriistad Grove’i riistvaraga suhtlemiseks.

1. Kui Pi on taaskäivitunud, ava terminal, klõpsates ülemisel menüüribal **Terminali** ikooni või valides *Menüü –> Tarvikud –> Terminal*

1. Käivita järgmine käsk, et veenduda, et operatsioonisüsteem ja paigaldatud tarkvara on ajakohased:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Käivita järgmised käsud, et paigaldada kõik Grove’i riistvara jaoks vajalikud teegid:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Esmalt paigaldatakse Git ning Pip Pythoni pakettide paigaldamiseks.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Taaskäivita Pi menüü kaudu või käivitades terminalis järgmise käsu:

    ```sh
    sudo reboot
    ```

1. Kui Pi on taaskäivitunud, ava terminal uuesti ja käivita järgmine käsk, et paigaldada [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) – seda redaktorit kasutad seadme Pythoni koodi kirjutamiseks.

    ```sh
    sudo apt install code
    ```

    Pärast paigaldamist on VS Code saadaval ülemises menüüs.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Paigalda Pylance. See on VS Code’i laiendus, mis lisab Pythoni keeletoe. Vaata [Pylance’i laienduse dokumentatsioonist](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) juhiseid laienduse paigaldamiseks VS Code’i.

### Pi programmeerimine kaugjuurdepääsu kaudu

Selle asemel, et Pi-s otse programmeerida, saab seda kasutada nn peata režiimis, st ilma klaviatuuri/hiire/ja monitorita, ning seadistada ja programmeerida seda oma arvutist Visual Studio Code’i abil.

#### Pi OS-i seadistamine

Kaugjuurdepääsu kaudu programmeerimiseks tuleb Pi OS paigaldada SD-kaardile.

##### Ülesanne – Pi OS-i seadistamine

Seadista peata Pi OS.

1. Laadi alla **Raspberry Pi Imager** lehelt [Raspberry Pi OS-i tarkvara](https://www.raspberrypi.org/software/) ja paigalda see

1. Sisesta SD-kaart arvutisse, kasutades vajaduse korral adapterit

1. Käivita Raspberry Pi Imager

1. Vali Raspberry Pi Imageris **VALI OPERATSIOONISÜSTEEM** nupp ja seejärel vali *Raspberry Pi OS (Muu)*, ning seejärel *Raspberry Pi OS Lite (32-bitine)*

    ![Raspberry Pi Imager, kus on valitud Raspberry Pi OS Lite](../../../../../translated_images/et/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite on Raspberry Pi OS-i versioon, millel puuduvad töölauakeskkond ja graafilised tööriistad. Peata Pi puhul pole neid vaja ning nii on paigaldus väiksem ja käivitusaeg lühem.

1. Vali **VALI SALVESTUSKOHT** nupp ja seejärel vali oma SD-kaart

1. Ava **Täpsemad suvandid** vajutades `Ctrl+Shift+X`. Need suvandid võimaldavad Raspberry Pi OS-i enne SD-kaardile kirjutamist eelnevalt seadistada.

    1. Märgi ruut **Luba SSH** ja määra kasutajale parool `pi` . Seda parooli kasutad hiljem Pi-sse sisselogimiseks.

    1. Kui plaanid Pi-ga Wi-Fi kaudu ühenduda, märgi ruut **Seadista Wi-Fi** ning sisesta Wi-Fi võrgu SSID ja parool ning vali oma Wi-Fi riik. Kui kasutad Etherneti kaablit, pole seda vaja teha. Veendu, et ühendad Pi samasse võrku, kus on sinu arvuti.

    1. Märgi ruut **Määra lokaadi sätted** ning määra oma riik ja ajavöönd

    1. Vali **SALVESTA** nupp

1. Vali **KIRJUTA** nupp, et kirjutada operatsioonisüsteem SD-kaardile. Kui kasutad macOS-i, palutakse sul sisestada parool, sest kettatõmmiseid kirjutav tööriist vajab kõrgendatud õigusi.

Operatsioonisüsteem kirjutatakse SD-kaardile. Kui see on valmis, väljastab operatsioonisüsteem kaardi ja annab sellest teada. Eemalda SD-kaart arvutist, sisesta see Pi-sse, lülita Pi sisse ja oota umbes kaks minutit, kuni see korralikult käivitub.

#### Loo ühendus Pi-ga

Järgmise sammuna tuleb Pi-le kaugjuurdepääsu kaudu ligi pääseda. Selleks saad kasutada `ssh`, mis on saadaval macOS-is, Linuxis ja Windowsi uuemates versioonides.

##### Ülesanne – loo ühendus Pi-ga

Loo Pi-ga kaugühendus.

1. Ava terminal või käsuviip ja sisesta Pi-ga ühenduse loomiseks järgmine käsk:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Kui kasutad Windowsi vanemat versiooni, milles pole `ssh` paigaldatud, saad kasutada OpenSSH-d. Paigaldusjuhised leiad [OpenSSH paigaldamise dokumentatsioonist](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Nii peaks Pi-ga ühendus loodama ja sinult küsitama parooli.

    Võrgus olevate arvutite leidmine, kasutades `<hostname>.local` on Linuxi ja Windowsi suhteliselt uus võimalus. Kui kasutad Linuxit või Windowsi ja kuvatakse viga, et hostinime ei leitud, tuleb ZeroConf-võrguühenduse lubamiseks paigaldada lisatarkvara (mida Apple nimetab ka Bonjouriks):

    1. Kui kasutad Linuxit, paigalda Avahi järgmise käsuga:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Kui kasutad Windowsi, on ZeroConfi lubamiseks kõige lihtsam paigaldada [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Võid paigaldada ka [iTunes for Windowsi](https://www.apple.com/itunes/download/) utiliidi uuema versiooni saamiseks (mis pole eraldi saadaval).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Sisesta parool, mille määrasid Raspberry Pi Imageri täpsemates suvandites

#### Seadista Pi tarkvara

Kui oled Pi-ga ühenduse loonud, veendu, et operatsioonisüsteem on ajakohane, ning paigalda mitmesugused Grove’i riistvaraga suhtlemiseks vajalikud teegid ja tööriistad.

##### Ülesanne – Pi tarkvara seadistamine

Seadista paigaldatud Pi tarkvara ja paigalda Grove’i teegid.

1. Käivita oma `ssh` seansis järgmine käsk Pi värskendamiseks ja taaskäivitamiseks:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi värskendatakse ja taaskäivitatakse. Sinu `ssh` seanss lõpeb Pi taaskäivitamisel, seega oota umbes 30 sekundit ja loo siis uuesti ühendus.

1. Uuesti ühendatud `ssh` seansis käivita järgmised käsud, et paigaldada kõik Grove’i riistvara jaoks vajalikud teegid:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Esmalt paigaldatakse Git ning Pip Pythoni pakettide paigaldamiseks.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Taaskäivita Pi järgmise käsuga:

    ```sh
    sudo reboot
    ```

    Sinu `ssh` seanss lõpeb Pi taaskäivitamisel. Uuesti ühendust luua pole vaja.

#### VS Code’i seadistamine kaugjuurdepääsuks

Kui Pi on seadistatud, saad sellega ühenduse luua oma arvutis oleva Visual Studio Code’i abil (VS Code) – see on tasuta arendajatele mõeldud tekstiredaktor, mida kasutad seadme Pythoni koodi kirjutamiseks.

##### Ülesanne – VS Code’i seadistamine kaugjuurdepääsuks

Paigalda vajalik tarkvara ja loo Pi-ga kaugühendus.

1. Paigalda VS Code oma arvutisse, järgides [VS Code’i dokumentatsiooni](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Järgi [VS Code’i SSH kaudu kasutatava kaug-arenduse dokumentatsioonis](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) toodud juhiseid vajalike komponentide paigaldamiseks

1. Loo samade juhiste järgi VS Code’i ja Pi vaheline ühendus

1. Kui ühendus on loodud, järgi [laienduste haldamise](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) juhiseid, et paigaldada [Pylance’i laiendus](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) kaugühenduse kaudu Pi-sse

## Tere, maailm

Uue programmeerimiskeele või tehnoloogiaga alustades on tavaks luua „Tere, maailm” rakendus – väike rakendus, mis väljastab näiteks teksti `"Hello World"` näitamaks, et kõik tööriistad on õigesti seadistatud.

Pi „Tere, maailm” rakendus aitab kontrollida, kas Python ja Visual Studio Code on õigesti paigaldatud.

See rakendus asub kaustas nimega `nightlight`, mida kasutatakse selle ülesande hilisemates osades uuesti, et luua öölambi rakendus.

### Ülesanne – tere, maailm

Loo rakendus „Tere, maailm”.

1. Käivita VS Code kas otse Pi-s või oma arvutis, olles loonud Pi-ga ühenduse Remote SSH laienduse abil

1. Käivita VS Code'i terminal, valides *Terminal -> Uus terminal või vajutades `` CTRL+` ``. `pi` See avaneb kasutaja kodukataloogis.

1. Käivita järgmised käsud, et luua koodi jaoks kataloog ja selles Pythoni fail nimega `app.py` selles kataloogis:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Ava see kaust VS Code'is, valides *Fail -> Ava...* ja valides *nightlight* kausta ning seejärel vali **OK**

    ![VS Code'i avamisaken, kus on näha nightlighti kaust](../../../../../translated_images/et/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Ava `app.py` fail VS Code'i uurijas ja lisa järgmine kood:

    ```python
    print('Hello World!')
    ```

    Funktsioon `print` väljastab sellele edastatu konsooli.

1. Pythoni rakenduse käivitamiseks käivita VS Code'i terminalis järgmine käsk:

    ```sh
    python app.py
    ```

    > 💁 Võimalik, et pead selle koodi käivitamiseks selgesõnaliselt kasutama käsku `python3` selle koodi käivitamiseks, kui sul on lisaks Python 3-le installitud ka Python 2 (uusimat versiooni). Kui sul on installitud Python 2, siis käsu `python` kasutamine käivitab Python 3 asemel Python 2. Vaikimisi on Raspberry Pi OS-i uusimates versioonides installitud ainult Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Selle koodi leiad kaustast [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Sinu „Hello Worldi” programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->