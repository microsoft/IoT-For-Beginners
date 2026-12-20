# Raspberry Pi

Počítač [Raspberry Pi](https://raspberrypi.org) je jednodeskový počítač. Pomocou širokej škály zariadení a ekosystémov môžete pridávať senzory a akčné členy. V týchto lekciách budeme používať hardvérový ekosystém s názvom [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Raspberry Pi budete programovať v jazyku Python a pristupovať k senzorom Grove.

![Raspberry Pi 4](../../../../../translated_images/sk/raspberry-pi-4.fd4590d308c3d456.webp)

## Nastavenie

Ak ako hardvér pre IoT používate Raspberry Pi, máte dve možnosti – môžete prejsť všetky tieto lekcie a programovať priamo na Raspberry Pi alebo sa k nemu pripojiť vzdialene a programovať z počítača, pričom Raspberry Pi bude fungovať bez monitora a klávesnice.

Skôr než začnete, musíte k Raspberry Pi pripojiť aj dosku Grove Base Hat.

### Úloha – nastavenie

Nainštalujte dosku Grove Base Hat na Raspberry Pi a nakonfigurujte ho

1. Pripojte dosku Grove Base Hat k Raspberry Pi. Konektor na doske sa nasadí na všetky GPIO piny Raspberry Pi. Zasuňte ho po pinoch úplne nadol, aby pevne dosadol na základňu. Doska sa nasadí na Raspberry Pi a zakryje ho.

    ![Nasadenie dosky Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Rozhodnite sa, ako chcete Raspberry Pi programovať, a prejdite na príslušnú časť nižšie:

    * [Pracovať priamo na Raspberry Pi](#work-directly-on-your-pi)
    * [Vzdialený prístup na programovanie Raspberry Pi](#remote-access-to-code-the-pi)

### Práca priamo na Raspberry Pi

Ak chcete pracovať priamo na Raspberry Pi, môžete použiť desktopovú verziu operačného systému Raspberry Pi a nainštalovať všetky potrebné nástroje.

#### Úloha – práca priamo na Raspberry Pi

Pripravte Raspberry Pi na vývoj.

1. Postupujte podľa pokynov v [sprievodcovi nastavením Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) a nastavte Raspberry Pi, pripojte k nemu klávesnicu/myš/a monitor, pripojte ho k sieti Wi-Fi alebo Ethernet a aktualizujte softvér.

Ak chcete programovať Raspberry Pi pomocou senzorov a akčných členov Grove, budete musieť nainštalovať editor, ktorý vám umožní písať kód pre zariadenie, a rôzne knižnice a nástroje na prácu s hardvérom Grove.

1. Po reštartovaní Raspberry Pi spustite Terminál kliknutím na ikonu **Terminál** na hornej lište ponuky alebo výberom položky *Ponuka –> Príslušenstvo –> Terminál*

1. Spustením nasledujúceho príkazu sa uistite, že operačný systém a nainštalovaný softvér sú aktuálne:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Spustením nasledujúcich príkazov nainštalujte všetky potrebné knižnice pre hardvér Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Najskôr sa nainštaluje Git a tiež Pip na inštaláciu balíkov Pythonu.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Reštartujte Raspberry Pi pomocou ponuky alebo spustením nasledujúceho príkazu v Termináli:

    ```sh
    sudo reboot
    ```

1. Po reštartovaní Raspberry Pi znova spustite Terminál a nainštalujte nasledujúcim príkazom [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) – editor, v ktorom budete písať kód zariadenia v jazyku Python.

    ```sh
    sudo apt install code
    ```

    Po nainštalovaní bude VS Code dostupný v hornej ponuke.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Nainštalujte Pylance. Ide o rozšírenie pre VS Code, ktoré poskytuje podporu jazyka Python. Pokyny na inštaláciu tohto rozšírenia vo VS Code nájdete v [dokumentácii k rozšíreniu Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

### Vzdialený prístup na programovanie Raspberry Pi

Namiesto priameho programovania na Raspberry Pi ho môžete spustiť bez monitora a klávesnice, teda bez pripojenia ku klávesnici/myši/a monitoru, a nakonfigurovať ho a programovať z počítača pomocou Visual Studio Code.

#### Nastavenie operačného systému Raspberry Pi

Ak chcete programovať vzdialene, operačný systém Raspberry Pi musí byť nainštalovaný na karte SD.

##### Úloha – nastavenie operačného systému Raspberry Pi

Nastavte Raspberry Pi bez monitora a klávesnice.

1. Stiahnite si **Raspberry Pi Imager** zo stránky so softvérom [Raspberry Pi OS](https://www.raspberrypi.org/software/) a nainštalujte ho

1. Vložte kartu SD do počítača, v prípade potreby použite adaptér

1. Spustite Raspberry Pi Imager

1. V aplikácii Raspberry Pi Imager vyberte tlačidlo **CHOOSE OS** a potom vyberte *Raspberry Pi OS (Other)*, a následne *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager s vybratým systémom Raspberry Pi OS Lite](../../../../../translated_images/sk/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite je verzia operačného systému Raspberry Pi OS, ktorá neobsahuje desktopové používateľské rozhranie ani nástroje s grafickým rozhraním. Na Raspberry Pi bez monitora nie sú potrebné a vďaka nim je inštalácia menšia a spustenie systému rýchlejšie.

1. Vyberte tlačidlo **CHOOSE STORAGE** a potom vyberte kartu SD

1. Spustite **Advanced Options** stlačením tlačidla `Ctrl+Shift+X`. Tieto možnosti umožňujú prednastaviť niektoré nastavenia operačného systému Raspberry Pi ešte pred jeho zápisom na kartu SD.

    1. Začiarknite políčko **Enable SSH** a nastavte heslo pre `pi` používateľa. Toto heslo použijete neskôr na prihlásenie do Raspberry Pi.

    1. Ak plánujete pripojiť Raspberry Pi cez Wi-Fi, začiarknite políčko **Configure WiFi** a zadajte SSID a heslo siete Wi-Fi a vyberte krajinu. Ak použijete ethernetový kábel, tento krok nemusíte vykonať. Uistite sa, že pripájate Raspberry Pi k rovnakej sieti ako počítač.

    1. Začiarknite políčko **Set locale settings** a nastavte krajinu a časové pásmo

    1. Vyberte tlačidlo **SAVE** button

1. Vyberte tlačidlo **WRITE** a zapíšte operačný systém na kartu SD. Ak používate macOS, zobrazí sa výzva na zadanie hesla, pretože nástroj na zápis obrazov diskov potrebuje zvýšené oprávnenia.

Operačný systém sa zapíše na kartu SD. Po dokončení ju systém vysunie a zobrazí upozornenie. Vyberte kartu SD z počítača, vložte ju do Raspberry Pi, zapnite ho a počkajte približne 2 minúty, kým sa správne spustí.

#### Pripojenie k Raspberry Pi

Ďalším krokom je vzdialený prístup k Raspberry Pi. Môžete na to použiť `ssh`, ktorý je dostupný v systémoch macOS, Linux a novších verziách Windows.

##### Úloha – pripojenie k Raspberry Pi

Pripojte sa vzdialene k Raspberry Pi.

1. Spustite Terminál alebo Príkazový riadok a zadajte nasledujúci príkaz na pripojenie k Raspberry Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Ak používate staršiu verziu Windows, ktorá neobsahuje `ssh` , môžete použiť OpenSSH. Pokyny na inštaláciu nájdete v [dokumentácii k inštalácii OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Týmto sa pripojíte k Raspberry Pi a zobrazí sa výzva na zadanie hesla.

    Možnosť vyhľadávať počítače v sieti pomocou `<hostname>.local` je pomerne novou funkciou systémov Linux a Windows. Ak používate Linux alebo Windows a zobrazujú sa vám chyby o nenájdení názvu hostiteľa, budete musieť nainštalovať dodatočný softvér na podporu siete ZeroConf (ktorú Apple označuje aj ako Bonjour):

    1. Ak používate Linux, nainštalujte Avahi pomocou nasledujúceho príkazu:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Ak používate Windows, najjednoduchšie povolíte ZeroConf nainštalovaním [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Môžete tiež nainštalovať [iTunes for Windows](https://www.apple.com/itunes/download/) a získať tak novšiu verziu nástroja (ktorý nie je dostupný samostatne).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Zadajte heslo, ktoré ste nastavili v rozšírených možnostiach aplikácie Raspberry Pi Imager

#### Konfigurácia softvéru v Raspberry Pi

Po pripojení k Raspberry Pi sa uistite, že je operačný systém aktuálny, a nainštalujte rôzne knižnice a nástroje na prácu s hardvérom Grove.

##### Úloha – konfigurácia softvéru v Raspberry Pi

Nakonfigurujte nainštalovaný softvér Raspberry Pi a nainštalujte knižnice Grove.

1. V rámci svojej relácie `ssh` spustite nasledujúci príkaz na aktualizáciu a následné reštartovanie Raspberry Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Raspberry Pi sa aktualizuje a reštartuje. Relácia `ssh` sa po reštartovaní Raspberry Pi ukončí, preto počkajte približne 30 sekúnd a potom sa znova pripojte.

1. V rámci znova pripojenej relácie `ssh` spustite nasledujúce príkazy na inštaláciu všetkých potrebných knižníc pre hardvér Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Najskôr sa nainštaluje Git a tiež Pip na inštaláciu balíkov Pythonu.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Reštartujte Raspberry Pi spustením nasledujúceho príkazu:

    ```sh
    sudo reboot
    ```

    Relácia `ssh` sa po reštartovaní Raspberry Pi ukončí. Nie je potrebné sa znova pripájať.

#### Konfigurácia VS Code na vzdialený prístup

Po nakonfigurovaní Raspberry Pi sa k nemu môžete pripojiť pomocou Visual Studio Code (VS Code) z počítača. Je to bezplatný textový editor pre vývojárov, v ktorom budete písať kód zariadenia v jazyku Python.

##### Úloha – konfigurácia VS Code na vzdialený prístup

Nainštalujte potrebný softvér a pripojte sa k Raspberry Pi vzdialene.

1. Nainštalujte VS Code do počítača podľa pokynov v [dokumentácii k VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Postupujte podľa pokynov v [dokumentácii k vzdialenému vývoju vo VS Code cez SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) a nainštalujte potrebné komponenty

1. Podľa rovnakých pokynov pripojte VS Code k Raspberry Pi

1. Po pripojení postupujte podľa pokynov na [správu rozšírení](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) a vzdialene nainštalujte do Raspberry Pi rozšírenie [Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) do Raspberry Pi

## Ahoj, svet

Pri začiatkoch s novým programovacím jazykom alebo technológiou sa tradične vytvára aplikácia „Ahoj, svet“ – malá aplikácia, ktorá zobrazí napríklad text `"Hello World"` a potvrdí, že sú všetky nástroje správne nakonfigurované.

Aplikácia Ahoj, svet pre Raspberry Pi overí, či sú Python a Visual Studio Code správne nainštalované.

Táto aplikácia bude v priečinku s názvom `nightlight`, ktorý sa v ďalších častiach tejto úlohy znovu použije s iným kódom na vytvorenie nočného svetla.

### Úloha – Ahoj, svet

Vytvorte aplikáciu Ahoj, svet.

1. Spustite VS Code priamo v Raspberry Pi alebo v počítači pripojenom k Raspberry Pi pomocou rozšírenia Remote SSH

1. Terminál VS Code spustíte výberom *Terminál –> Nový terminál alebo stlačením `` CTRL+` ``. Otvorí sa v `pi` domovskom adresári používateľa.

1. Spustite nasledujúce príkazy na vytvorenie adresára pre svoj kód a súboru Python s názvom `app.py` v tomto adresári:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Otvorte tento priečinok vo VS Code výberom *Súbor –> Otvoriť...* a výberom priečinka *nightlight* a potom vyberte **OK**

    ![Dialógové okno na otváranie súborov vo VS Code zobrazujúce priečinok nightlight](../../../../../translated_images/sk/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Otvorte súbor `app.py` v Prieskumníkovi vo VS Code a vložte nasledujúci kód:

    ```python
    print('Hello World!')
    ```

    Funkcia `print` vypíše do konzoly všetko, čo jej odovzdáte.

1. V termináli VS Code spustite nasledujúci príkaz, aby ste spustili svoju aplikáciu Python:

    ```sh
    python app.py
    ```

    > 💁 Na spustenie tohto kódu možno budete musieť explicitne spustiť `python3` ak máte okrem Pythonu 3 nainštalovaný aj Python 2 (najnovšia verzia). Ak máte nainštalovaný Python 2, príkaz `python` použije Python 2 namiesto Pythonu 3. V predvolenom nastavení majú najnovšie verzie Raspberry Pi OS nainštalovaný iba Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Tento kód nájdete v priečinku [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) priečinku.

😀 Váš program „Hello World“ bol úspešný!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->