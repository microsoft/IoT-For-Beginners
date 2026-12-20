# Raspberry Pi

Naprava [Raspberry Pi](https://raspberrypi.org) je enoploščni računalnik. Dodate mu lahko senzorje in aktuatorje z uporabo najrazličnejših naprav in ekosistemov; v teh lekcijah bomo uporabljali strojni ekosistem, imenovan [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Raspberry Pi boste programirali in do senzorjev Grove dostopali z uporabo Pythona.

![Raspberry Pi 4](../../../../../translated_images/sl/raspberry-pi-4.fd4590d308c3d456.webp)

## Nastavitev

Če kot strojno opremo za IoT uporabljate Raspberry Pi, imate dve možnosti – lahko predelate vse te lekcije in pišete kodo neposredno na Pi ali pa se na Pi brez zaslona povežete na daljavo in pišete kodo v svojem računalniku.

Preden začnete, morate na Pi priključiti tudi Grove Base Hat.

### Naloga – nastavitev

Namestite Grove Base Hat na Pi in ga konfigurirajte

1. Priključite Grove Base Hat na Pi. Priključek na ploščici se prilega vsem priključkom GPIO na Pi; potisnite ga povsem navzdol po priključkih, da se trdno namesti na osnovno ploščo. Namestite ga na Pi, tako da ga prekrije.

    ![Nameščanje ploščice Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Odločite se, kako želite programirati Pi, in nadaljujte z ustreznim spodnjim razdelkom:

    * [Delajte neposredno na Pi](#work-directly-on-your-pi)
    * [Oddaljeni dostop za programiranje Pi](#remote-access-to-code-the-pi)

### Delajte neposredno na Pi

Če želite delati neposredno na Pi, lahko uporabite namizno različico Raspberry Pi OS in namestite vsa potrebna orodja.

#### Naloga – delo neposredno na Pi

Nastavite Pi za razvoj.

1. Sledite navodilom v [vodniku za nastavitev Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) za nastavitev Pi, priklop tipkovnice,/miške/in monitorja, povezavo z omrežjem Wi-Fi ali ethernet ter posodobitev programske opreme.

Če želite Pi programirati z uporabo senzorjev in aktuatorjev Grove, boste morali namestiti urejevalnik za pisanje kode naprave ter različne knjižnice in orodja za interakcijo s strojno opremo Grove.

1. Ko se Pi znova zažene, zaženite Terminal s klikom na ikono **Terminal** v zgornji menijski vrstici ali pa izberite *Meni –> Pripomočki –> Terminal*

1. Zaženite naslednji ukaz, da zagotovite, da sta operacijski sistem in nameščena programska oprema posodobljena:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Zaženite naslednje ukaze, da namestite vse potrebne knjižnice za strojno opremo Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Najprej namestite Git in Pip za nameščanje paketov Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Znova zaženite Pi prek menija ali pa v Terminalu zaženite naslednji ukaz:

    ```sh
    sudo reboot
    ```

1. Ko se Pi znova zažene, znova zaženite Terminal in za namestitev zaženite naslednji ukaz [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) – to je urejevalnik, v katerem boste pisali kodo naprave v Pythonu.

    ```sh
    sudo apt install code
    ```

    Po namestitvi bo VS Code na voljo v zgornjem meniju.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Namestite Pylance. To je razširitev za VS Code, ki omogoča podporo za jezik Python. Navodila za namestitev te razširitve v VS Code najdete v [dokumentaciji razširitve Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

### Oddaljeni dostop za programiranje Pi

Namesto neposrednega programiranja na Pi lahko Pi deluje brez zaslona, torej brez priključene tipkovnice,/miške/in monitorja; konfigurirate in programirate ga lahko v svojem računalniku z uporabo Visual Studio Code.

#### Nastavitev sistema Pi OS

Za oddaljeno programiranje mora biti sistem Pi OS nameščen na kartici SD.

##### Naloga – nastavitev sistema Pi OS

Nastavite sistem Pi OS za delovanje brez zaslona.

1. Prenesite **Raspberry Pi Imager** s strani [programske opreme Raspberry Pi OS](https://www.raspberrypi.org/software/) in ga namestite

1. Vstavite kartico SD v računalnik; po potrebi uporabite adapter

1. Zaženite Raspberry Pi Imager

1. V programu Raspberry Pi Imager izberite gumb **CHOOSE OS** in nato izberite *Raspberry Pi OS (Drugo)*, ter nato *Raspberry Pi OS Lite (32-bitni)*

    ![Raspberry Pi Imager z izbranim sistemom Raspberry Pi OS Lite](../../../../../translated_images/sl/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite je različica sistema Raspberry Pi OS brez namiznega uporabniškega vmesnika in orodij z grafičnim uporabniškim vmesnikom. Ta niso potrebna za Pi brez zaslona, zato je namestitev manjša, zagon pa hitrejši.

1. Izberite gumb **CHOOSE STORAGE** in nato izberite kartico SD

1. Zaženite **Advanced Options** s pritiskom na `Ctrl+Shift+X`. Te možnosti omogočajo, da pred zapisom sistema Raspberry Pi OS na kartico SD vnaprej konfigurirate nekatere nastavitve.

    1. Označite potrditveno polje **Enable SSH** in nastavite geslo za `pi` uporabnika. To geslo boste pozneje uporabili za prijavo v Pi.

    1. Če se nameravate povezati s Pi prek omrežja Wi-Fi, označite potrditveno polje **Configure WiFi** in vnesite SSID in geslo omrežja Wi-Fi ter izberite državo. Tega vam ni treba storiti, če boste uporabili ethernetni kabel. Prepričajte se, da je omrežje, s katerim se povezujete, isto kot omrežje, v katerem je vaš računalnik.

    1. Označite potrditveno polje **Set locale settings** ter nastavite državo in časovni pas

    1. Izberite gumb **SAVE** button

1. Izberite gumb **WRITE** za zapis sistema na kartico SD. Če uporabljate macOS, boste morali vnesti geslo, saj orodje za zapisovanje slik diskov potrebuje privilegiran dostop.

Sistem bo zapisan na kartico SD. Ko bo postopek končan, bo operacijski sistem kartico izvrgel in prikazalo se bo obvestilo. Odstranite kartico SD iz računalnika, jo vstavite v Pi, vklopite Pi in počakajte približno 2 minuti, da se pravilno zažene.

#### Povezava s Pi

Naslednji korak je oddaljeni dostop do Pi. To lahko storite z uporabo `ssh`, ki je na voljo v sistemih macOS, Linux in novejših različicah sistema Windows.

##### Naloga – povezava s Pi

Vzpostavite oddaljeni dostop do Pi.

1. Zaženite Terminal ali ukazno vrstico in vnesite naslednji ukaz za povezavo s Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Če uporabljate starejšo različico sistema Windows, v kateri ni nameščen `ssh` , lahko uporabite OpenSSH. Navodila za namestitev najdete v [dokumentaciji za namestitev OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. S tem bi se morali povezati s Pi, nato pa boste morali vnesti geslo.

    Iskanje računalnikov v omrežju z uporabo `<hostname>.local` je v Linuxu in Windowsu na voljo šele razmeroma kratek čas. Če uporabljate Linux ali Windows in se prikažejo napake, da gostitelja ni mogoče najti, boste morali namestiti dodatno programsko opremo za omogočanje omrežja ZeroConf (ki ga Apple imenuje tudi Bonjour):

    1. Če uporabljate Linux, namestite Avahi z naslednjim ukazom:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Če uporabljate Windows, ZeroConf najlažje omogočite tako, da namestite [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Namestite lahko tudi [iTunes for Windows](https://www.apple.com/itunes/download/) in tako pridobite novejšo različico orodja (ki ni na voljo samostojno).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Vnesite geslo, ki ste ga nastavili v naprednih možnostih Raspberry Pi Imager

#### Konfiguracija programske opreme na Pi

Ko se povežete s Pi, morate zagotoviti, da je operacijski sistem posodobljen, ter namestiti različne knjižnice in orodja za interakcijo s strojno opremo Grove.

##### Naloga – konfiguracija programske opreme na Pi

Konfigurirajte nameščeno programsko opremo Pi in namestite knjižnice Grove.

1. V svoji seji `ssh` zaženite naslednji ukaz, da posodobite in nato znova zaženete Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi bo posodobljen in znova zagnan. Seja `ssh` se bo končala, ko se Pi znova zažene, zato počakajte približno 30 sekund in se nato znova povežite.

1. V znova vzpostavljeni seji `ssh` zaženite naslednje ukaze, da namestite vse potrebne knjižnice za strojno opremo Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Najprej namestite Git in Pip za nameščanje paketov Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Znova zaženite Pi z naslednjim ukazom:

    ```sh
    sudo reboot
    ```

    Seja `ssh` se bo končala, ko se Pi znova zažene. Ni se vam treba znova povezati.

#### Konfiguracija VS Code za oddaljeni dostop

Ko je Pi konfiguriran, se lahko z njim povežete z uporabo programa Visual Studio Code (VS Code) v svojem računalniku – to je brezplačen urejevalnik besedila za razvijalce, v katerem boste pisali kodo naprave v Pythonu.

##### Naloga – konfiguracija VS Code za oddaljeni dostop

Namestite potrebno programsko opremo in vzpostavite oddaljeno povezavo s Pi.

1. Namestite VS Code v računalnik po navodilih v [dokumentaciji za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Sledite navodilom v [dokumentaciji za oddaljeni razvoj z VS Code prek SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) za namestitev potrebnih komponent

1. Po enakih navodilih povežite VS Code s Pi

1. Po vzpostavitvi povezave sledite navodilom za [upravljanje razširitev](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) in namestite razširitev [Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) na Pi na daljavo

## Pozdravljen, svet

Ob začetku učenja novega programskega jezika ali tehnologije je običajno ustvariti aplikacijo »Pozdravljen, svet« – majhno aplikacijo, ki izpiše nekaj takega kot besedilo `"Hello World"` , s čimer pokaže, da so vsa orodja pravilno konfigurirana.

Aplikacija Pozdravljen, svet za Pi bo zagotovila, da sta Python in Visual Studio Code pravilno nameščena.

Ta aplikacija bo v mapi z imenom `nightlight`, ki jo boste v poznejših delih te naloge znova uporabili z drugačno kodo za izdelavo nočne lučke.

### Naloga – pozdravljen, svet

Ustvarite aplikacijo Pozdravljen, svet.

1. Zaženite VS Code neposredno na Pi ali pa v računalniku, povezanem s Pi prek razširitve Remote SSH

1. Zaženite terminal VS Code tako, da izberete *Terminal –> New Terminal ali pritisnete `` CTRL+` ``. Odprl se bo v `pi` domačem imeniku uporabnika.

1. Za ustvarjanje imenika za svojo kodo in datoteke Python z imenom zaženite naslednje ukaze `app.py` v tem imeniku:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Odprite to mapo v VS Code tako, da izberete *Datoteka –> Odpri...* in izberete mapo *nightlight* , nato pa izberite **V redu**

    ![Pogovorno okno za odpiranje datotek v VS Code, ki prikazuje mapo nightlight](../../../../../translated_images/sl/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Odprite datoteko `app.py` v raziskovalcu VS Code in dodajte naslednjo kodo:

    ```python
    print('Hello World!')
    ```

    Funkcija `print` izpiše v konzolo vse, kar ji posredujete.

1. V terminalu VS Code zaženite naslednji ukaz, da zaženete aplikacijo Python:

    ```sh
    python app.py
    ```

    > 💁 Morda boste morali za zagon te kode izrecno poklicati `python3` , če imate poleg Pythona 3 nameščen tudi Python 2 (najnovejšo različico). Če imate nameščen Python2, bo klic `python` uporabil Python 2 namesto Pythona 3. Privzeto je v najnovejših različicah sistema Raspberry Pi OS nameščen samo Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> To kodo najdete v mapi [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Vaš program »Hello World« je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->