# Raspberry Pi

Počítač [Raspberry Pi](https://raspberrypi.org) je jednodeskový počítač. Pomocí široké škály zařízení a ekosystémů můžete přidávat senzory a akční členy; v těchto lekcích budeme používat hardwarový ekosystém nazvaný [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Svůj Pi budete programovat a k senzorům Grove přistupovat pomocí Pythonu.

![Raspberry Pi 4](../../../../../translated_images/cs/raspberry-pi-4.fd4590d308c3d456.webp)

## Nastavení

Pokud jako hardware pro IoT používáte Raspberry Pi, máte dvě možnosti – můžete projít všechny tyto lekce a programovat přímo na Pi, nebo se k němu můžete vzdáleně připojit jako k „bezobrazovkovému“ Pi a programovat z počítače.

Než začnete, je také třeba připojit k Pi desku Grove Base Hat.

### Úkol – nastavení

Nainstalujte na Pi desku Grove Base Hat a nakonfigurujte Pi

1. Připojte desku Grove Base Hat k Pi. Konektor na desce přesně pasuje na všechny piny GPIO na Pi. Nasuňte desku až na doraz, aby pevně dosedla. Nasazuje se na Pi a zakrývá ho.

    ![Nasazení desky Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Rozhodněte se, jak chcete Pi programovat, a přejděte k příslušné části níže:

    * [Pracujte přímo na Pi](#work-directly-on-your-pi)
    * [Vzdálený přístup k programování Pi](#remote-access-to-code-the-pi)

### Práce přímo na Pi

Pokud chcete pracovat přímo na Pi, můžete použít desktopovou verzi Raspberry Pi OS a nainstalovat všechny potřebné nástroje.

#### Úkol – práce přímo na Pi

Připravte Pi pro vývoj.

1. Postupujte podle pokynů v [průvodci nastavením Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) a nastavte Pi, připojte k němu klávesnici/myš/monitor, připojte ho k síti Wi-Fi nebo Ethernet a aktualizujte software.

Chcete-li programovat Pi pomocí senzorů a akčních členů Grove, budete muset nainstalovat editor, ve kterém budete moci psát kód pro zařízení, a různé knihovny a nástroje pro práci s hardwarem Grove.

1. Po restartování Pi spusťte Terminál kliknutím na ikonu **Terminál** v horní liště nabídek nebo výběrem položky *Nabídka –> Příslušenství –> Terminál*

1. Spusťte následující příkaz, abyste se ujistili, že jsou operační systém a nainstalovaný software aktuální:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Spusťte následující příkazy a nainstalujte všechny potřebné knihovny pro hardware Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Nejprve se nainstaluje Git a také Pip, pomocí kterého se instalují balíčky Pythonu.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Restartujte Pi buď pomocí nabídky, nebo spuštěním následujícího příkazu v Terminálu:

    ```sh
    sudo reboot
    ```

1. Po restartování Pi znovu spusťte Terminál a následujícím příkazem nainstalujte [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) – tento editor budete používat k psaní kódu pro zařízení v Pythonu.

    ```sh
    sudo apt install code
    ```

    Po instalaci bude VS Code dostupný v horní nabídce.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Nainstalujte Pylance. Jedná se o rozšíření pro VS Code, které poskytuje podporu jazyka Python. Pokyny k instalaci tohoto rozšíření ve VS Code najdete v [dokumentaci k rozšíření Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

### Vzdálený přístup k programování Pi

Místo přímého programování na Pi může Pi běžet „bezobrazovkově“, tedy bez připojené klávesnice/a myši/ani monitoru; nakonfigurovat a programovat ho pak můžete ze svého počítače pomocí Visual Studio Code.

#### Nastavení operačního systému Pi

Chcete-li programovat vzdáleně, je třeba nainstalovat operační systém Pi na SD kartu.

##### Úkol – nastavení operačního systému Pi

Nastavte bezobrazovkový operační systém Pi.

1. Stáhněte si **Raspberry Pi Imager** ze stránky se softwarem pro [Raspberry Pi OS](https://www.raspberrypi.org/software/) a nainstalujte ho

1. Vložte do počítače SD kartu, v případě potřeby použijte adaptér

1. Spusťte Raspberry Pi Imager

1. V aplikaci Raspberry Pi Imager vyberte tlačítko **CHOOSE OS** a poté vyberte *Raspberry Pi OS (Other)*, a následně *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager s vybraným Raspberry Pi OS Lite](../../../../../translated_images/cs/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite je verze systému Raspberry Pi OS bez desktopového uživatelského rozhraní a nástrojů, které jsou na něm založené. Pro bezobrazovkové Pi nejsou potřeba, takže instalace je menší a systém se rychleji spouští.

1. Vyberte tlačítko **CHOOSE STORAGE** a poté vyberte svou SD kartu

1. Otevřete **Advanced Options** stisknutím `Ctrl+Shift+X`. Tyto možnosti umožňují předem nakonfigurovat některá nastavení systému Raspberry Pi OS ještě před jeho nahráním na SD kartu.

    1. Zaškrtněte políčko **Enable SSH** a nastavte heslo pro `pi` uživatele. Toto heslo použijete později k přihlášení k Pi.

    1. Pokud se plánujete připojovat k Pi přes Wi-Fi, zaškrtněte políčko **Configure WiFi** a zadejte SSID a heslo své Wi-Fi sítě a vyberte zemi. Pokud budete používat ethernetový kabel, není třeba to dělat. Ujistěte se, že se připojujete ke stejné síti jako váš počítač.

    1. Zaškrtněte políčko **Set locale settings** a nastavte svou zemi a časové pásmo

    1. Vyberte tlačítko **SAVE** tlačítko

1. Vyberte tlačítko **WRITE** a zapište operační systém na SD kartu. Pokud používáte macOS, budete požádáni o zadání hesla, protože nástroj pro zápis obrazů disků potřebuje oprávnění správce.

Operační systém se zapíše na SD kartu. Po dokončení ji operační systém vysune a zobrazí se upozornění. Vyjměte SD kartu z počítače, vložte ji do Pi, zapněte Pi a počkejte asi 2 minuty, než se řádně spustí.

#### Připojení k Pi

Dalším krokem je vzdálený přístup k Pi. Můžete k tomu použít `ssh`, který je dostupný v macOS, Linuxu a novějších verzích Windows.

##### Úkol – připojení k Pi

Získejte vzdálený přístup k Pi.

1. Spusťte Terminál nebo příkazový řádek a zadejte následující příkaz pro připojení k Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Pokud používáte starší verzi Windows, která neobsahuje `ssh` , můžete použít OpenSSH. Pokyny k instalaci najdete v [dokumentaci k instalaci OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Tím byste se měli připojit k Pi a zobrazí se výzva k zadání hesla.

    Možnost vyhledávat počítače v síti pomocí `<hostname>.local` je v Linuxu a Windows poměrně nová. Pokud používáte Linux nebo Windows a zobrazí se chyba, že název hostitele nebyl nalezen, budete muset nainstalovat další software, který umožní síťování ZeroConf (nazývané společností Apple také Bonjour):

    1. Pokud používáte Linux, nainstalujte Avahi následujícím příkazem:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Pokud používáte Windows, nejjednodušší způsob, jak povolit ZeroConf, je nainstalovat [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Můžete také nainstalovat [iTunes for Windows](https://www.apple.com/itunes/download/) a získat tak novější verzi nástroje (který není k dispozici samostatně).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Zadejte heslo, které jste nastavili v nabídce Advanced Options aplikace Raspberry Pi Imager

#### Konfigurace softwaru na Pi

Po připojení k Pi je třeba zajistit, aby byl operační systém aktuální, a nainstalovat různé knihovny a nástroje pro práci s hardwarem Grove.

##### Úkol – konfigurace softwaru na Pi

Nakonfigurujte nainstalovaný software na Pi a nainstalujte knihovny Grove.

1. Ve své relaci `ssh` spusťte následující příkaz, který aktualizuje Pi a poté ho restartuje:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi se aktualizuje a restartuje. Po restartování Pi se relace `ssh` ukončí, počkejte proto asi 30 sekund a pak se znovu připojte.

1. V znovu připojené relaci `ssh` spusťte následující příkazy a nainstalujte všechny potřebné knihovny pro hardware Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Nejprve se nainstaluje Git a také Pip, pomocí kterého se instalují balíčky Pythonu.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Restartujte Pi spuštěním následujícího příkazu:

    ```sh
    sudo reboot
    ```

    Relace `ssh` se po restartování Pi ukončí. Není třeba se znovu připojovat.

#### Konfigurace VS Code pro vzdálený přístup

Po nakonfigurování Pi se k němu můžete připojit ze svého počítače pomocí Visual Studio Code (VS Code) . Jedná se o bezplatný textový editor pro vývojáře, který budete používat k psaní kódu pro zařízení v Pythonu.

##### Úkol – konfigurace VS Code pro vzdálený přístup

Nainstalujte potřebný software a vzdáleně se připojte k Pi.

1. Nainstalujte VS Code do počítače podle pokynů v [dokumentaci k VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Postupujte podle pokynů v [dokumentaci k vývoji na dálku ve VS Code pomocí SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) a nainstalujte potřebné komponenty

1. Podle stejných pokynů připojte VS Code k Pi

1. Po připojení postupujte podle pokynů pro [správu rozšíření](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) a nainstalujte [rozšíření Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) vzdáleně na Pi

## Hello world

Při seznamování s novým programovacím jazykem nebo technologií je zvykem vytvořit aplikaci „Hello World“ – malou aplikaci, která vypíše například text `"Hello World"` a ověří tak, že jsou všechny nástroje správně nakonfigurovány.

Aplikace Hello World pro Pi ověří, že máte správně nainstalované Python a Visual Studio Code.

Tato aplikace bude ve složce nazvané `nightlight`, která se v dalších částech tohoto zadání znovu použije s jiným kódem k vytvoření nočního světla.

### Úkol – Hello World

Vytvořte aplikaci Hello World.

1. Spusťte VS Code přímo na Pi, nebo na počítači připojeném k Pi pomocí rozšíření Remote SSH

1. Spusťte terminál VS Code výběrem *Terminál –> Nový terminál nebo stisknutím `` CTRL+` ``. `pi` Otevře se v domovském adresáři uživatele.

1. Spuštěním následujících příkazů vytvořte adresář pro svůj kód a soubor Pythonu s názvem `app.py` uvnitř tohoto adresáře:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Otevřete tuto složku ve VS Code výběrem *Soubor –> Otevřít...* a vyberte složku *nightlight* a poté vyberte **OK**

    ![Dialogové okno pro otevření souboru ve VS Code se složkou nightlight](../../../../../translated_images/cs/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Otevřete `app.py` soubor v průzkumníku VS Code a přidejte následující kód:

    ```python
    print('Hello World!')
    ```

    Funkce `print` vypíše do konzole cokoli, co jí předáte.

1. V terminálu VS Code spusťte následující příkaz, kterým spustíte aplikaci Python:

    ```sh
    python app.py
    ```

    > 💁 Možná budete muset explicitně zavolat `python3` pro spuštění tohoto kódu, pokud máte vedle Pythonu 3 nainstalovaný také Python 2 (nejnovější verze). Pokud máte nainstalovaný Python 2 a zavoláte `python` použije se Python 2 namísto Pythonu 3. Ve výchozím nastavení mají nejnovější verze Raspberry Pi OS nainstalovaný pouze Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Tento kód najdete ve složce [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) složce.

😀 Váš program „Hello World“ úspěšně fungoval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->