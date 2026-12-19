# Raspberry Pi

En [Raspberry Pi](https://raspberrypi.org) er en enkeltkortcomputer. Du kan tilføje sensorer og aktuatorer ved hjælp af en lang række enheder og økosystemer, og i disse lektioner bruger vi et hardwareøkosystem kaldet [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Du programmerer din Pi og får adgang til Grove-sensorerne ved hjælp af Python.

![En Raspberry Pi 4](../../../../../translated_images/da/raspberry-pi-4.fd4590d308c3d456.webp)

## Opsætning

Hvis du bruger en Raspberry Pi som din IoT-hardware, har du to muligheder – du kan gennemgå alle disse lektioner og programmere direkte på Pi'en, eller du kan oprette fjernforbindelse til en 'headless' Pi og programmere fra din computer.

Før du begynder, skal du også tilslutte Grove Base Hat til din Pi.

### Opgave – opsætning

Installer Grove Base Hat på din Pi, og konfigurer Pi'en

1. Tilslut Grove Base Hat til din Pi. Stikket på hatten passer over alle GPIO-benene på Pi'en. Skub den helt ned over benene, så den sidder fast på basen. Den sidder oven på Pi'en og dækker den.

    ![Montering af Grove-hatten](../../../../../images/pi-grove-hat-fitting.gif)

1. Beslut, hvordan du vil programmere din Pi, og gå til det relevante afsnit nedenfor:

    * [Arbejd direkte på din Pi](#work-directly-on-your-pi)
    * [Fjernadgang til programmering af Pi'en](#remote-access-to-code-the-pi)

### Arbejd direkte på din Pi

Hvis du vil arbejde direkte på din Pi, kan du bruge skrivebordsversionen af Raspberry Pi OS og installere alle de værktøjer, du har brug for.

#### Opgave – arbejd direkte på din Pi

Konfigurer din Pi til udvikling.

1. Følg vejledningen i [Raspberry Pi-opsætningsvejledningen](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) for at konfigurere din Pi, tilslutte den til et tastatur, en/mus/og en skærm, tilslutte den til dit Wi-Fi- eller Ethernet-netværk og opdatere softwaren.

Hvis du vil programmere Pi'en med Grove-sensorerne og -aktuatorerne, skal du installere et redigeringsprogram, så du kan skrive enhedskoden, samt forskellige biblioteker og værktøjer, der fungerer sammen med Grove-hardwaren.

1. Når Pi'en er genstartet, skal du starte Terminal ved at klikke på **Terminal-** ikonet på den øverste menulinje eller vælge *Menu –> Tilbehør –> Terminal*

1. Kør følgende kommando for at sikre, at operativsystemet og den installerede software er opdateret:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Kør følgende kommandoer for at installere alle de nødvendige biblioteker til Grove-hardwaren:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Dette starter med at installere Git samt Pip til installation af Python-pakker.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Genstart Pi'en enten via menuen eller ved at køre følgende kommando i Terminal:

    ```sh
    sudo reboot
    ```

1. Når Pi'en er genstartet, skal du starte Terminal igen og køre følgende kommando for at installere [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) – dette er det redigeringsprogram, du skal bruge til at skrive din enhedskode i Python.

    ```sh
    sudo apt install code
    ```

    Når dette er installeret, finder du VS Code i den øverste menu.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Installer Pylance. Dette er en udvidelse til VS Code, der giver sprogunderstøttelse til Python. Se [dokumentationen til Pylance-udvidelsen](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) for at få vejledning i, hvordan du installerer denne udvidelse i VS Code.

### Fjernadgang til programmering af Pi'en

I stedet for at programmere direkte på Pi'en kan den køre 'headless', dvs. uden tilsluttet tastatur,/mus/eller skærm. Du kan konfigurere og programmere den fra din computer ved hjælp af Visual Studio Code.

#### Konfigurer Pi OS

Hvis du vil programmere via fjernadgang, skal Pi OS være installeret på et SD-kort.

##### Opgave – konfigurer Pi OS

Konfigurer det headless Pi OS.

1. Download **Raspberry Pi Imager** fra [siden med Raspberry Pi OS-software](https://www.raspberrypi.org/software/) og installer det

1. Sæt et SD-kort i din computer, og brug om nødvendigt en adapter

1. Start Raspberry Pi Imager

1. Vælg **CHOOSE OS** i Raspberry Pi Imager, og vælg derefter *Raspberry Pi OS (Other)*, efterfulgt af *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager med Raspberry Pi OS Lite valgt](../../../../../translated_images/da/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite er en version af Raspberry Pi OS, der ikke har skrivebordets brugergrænseflade eller værktøjer, der bruger denne grænseflade. De er ikke nødvendige til en headless Pi, og det gør installationen mindre og opstartstiden kortere.

1. Vælg **CHOOSE STORAGE** og vælg derefter dit SD-kort

1. Åbn **Advanced Options** ved at trykke på `Ctrl+Shift+X`. Disse indstillinger giver mulighed for at foretage en forhåndskonfiguration af Raspberry Pi OS, før det skrives til SD-kortet.

    1. Markér afkrydsningsfeltet **Enable SSH** og angiv en adgangskode til `pi` brugeren. Det er den adgangskode, du senere skal bruge til at logge på Pi'en.

    1. Hvis du planlægger at oprette forbindelse til Pi'en via Wi-Fi, skal du markere afkrydsningsfeltet **Configure WiFi** og angive dit Wi-Fi-netværks SSID og adgangskode samt vælge dit Wi-Fi-land. Du behøver ikke gøre dette, hvis du bruger et Ethernet-kabel. Sørg for, at det netværk, du opretter forbindelse til, er det samme som det, din computer er tilsluttet.

    1. Markér afkrydsningsfeltet **Set locale settings** og angiv dit land og din tidszone

    1. Vælg **SAVE** -knappen

1. Vælg **WRITE** for at skrive operativsystemet til SD-kortet. Hvis du bruger macOS, bliver du bedt om at indtaste din adgangskode, da det underliggende værktøj, der skriver diskaftryk, kræver forhøjede rettigheder.

Operativsystemet skrives til SD-kortet. Når det er færdigt, skubber operativsystemet kortet ud og giver dig besked. Tag SD-kortet ud af computeren, sæt det i Pi'en, tænd Pi'en, og vent cirka 2 minutter, så den kan starte helt op.

#### Opret forbindelse til Pi'en

Næste trin er at få fjernadgang til Pi'en. Det kan du gøre ved hjælp af `ssh`, som findes på macOS, Linux og nyere versioner af Windows.

##### Opgave – opret forbindelse til Pi'en

Få fjernadgang til Pi'en.

1. Start Terminal eller Kommandoprompt, og indtast følgende kommando for at oprette forbindelse til Pi'en:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Hvis du bruger en ældre version af Windows, der ikke har `ssh` installeret, kan du bruge OpenSSH. Du finder installationsvejledningen i [dokumentationen til installation af OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Dette skulle oprette forbindelse til din Pi og bede om adgangskoden.

    Muligheden for at finde computere på dit netværk ved hjælp af `<hostname>.local` er en forholdsvis ny funktion i Linux og Windows. Hvis du bruger Linux eller Windows og får fejl om, at værtsnavnet ikke blev fundet, skal du installere ekstra software for at aktivere ZeroConf-netværk (som Apple også kalder Bonjour):

    1. Hvis du bruger Linux, skal du installere Avahi med følgende kommando:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Hvis du bruger Windows, er den nemmeste måde at aktivere ZeroConf på at installere [Bonjour Print Services til Windows](http://support.apple.com/kb/DL999). Du kan også installere [iTunes til Windows](https://www.apple.com/itunes/download/) for at få en nyere version af værktøjet (som ikke fås separat).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Indtast den adgangskode, du angav i Raspberry Pi Imagers Advanced Options

#### Konfigurer software på Pi'en

Når du har oprettet forbindelse til Pi'en, skal du sikre dig, at operativsystemet er opdateret, og installere forskellige biblioteker og værktøjer, der fungerer sammen med Grove-hardwaren.

##### Opgave – konfigurer software på Pi'en

Konfigurer den installerede Pi-software, og installer Grove-bibliotekerne.

1. Fra din `ssh` session skal du køre følgende kommando for at opdatere Pi'en og derefter genstarte den:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi'en bliver opdateret og genstartet. `ssh` session afsluttes, når Pi'en genstartes, så vent cirka 30 sekunder, og opret derefter forbindelse igen.

1. Fra den genoprettede `ssh` session skal du køre følgende kommandoer for at installere alle de nødvendige biblioteker til Grove-hardwaren:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Dette starter med at installere Git samt Pip til installation af Python-pakker.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Genstart Pi'en ved at køre følgende kommando:

    ```sh
    sudo reboot
    ```

    Din `ssh` session afsluttes, når Pi'en genstartes. Du behøver ikke oprette forbindelse igen.

#### Konfigurer VS Code til fjernadgang

Når Pi'en er konfigureret, kan du oprette forbindelse til den fra din computer ved hjælp af Visual Studio Code (VS Code) , som er et gratis tekstredigeringsprogram til udviklere, som du skal bruge til at skrive din enhedskode i Python.

##### Opgave – konfigurer VS Code til fjernadgang

Installer den nødvendige software, og opret fjernforbindelse til din Pi.

1. Installer VS Code på din computer ved at følge [dokumentationen til VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Følg vejledningen i [dokumentationen til VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) for at installere de nødvendige komponenter

1. Følg den samme vejledning for at oprette forbindelse mellem VS Code og Pi'en

1. Når forbindelsen er oprettet, skal du følge [vejledningen til håndtering af udvidelser](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) for at installere [Pylance-udvidelsen](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) på Pi'en via fjernadgang

## Hej verden

Det er tradition, når man begynder at lære et nyt programmeringssprog eller en ny teknologi, at lave et 'Hej verden'-program – et lille program, der viser noget i retning af teksten `"Hello World"` for at vise, at alle værktøjerne er konfigureret korrekt.

Hej verden-programmet til Pi'en sikrer, at Python og Visual Studio Code er installeret korrekt.

Dette program placeres i en mappe med navnet `nightlight`, og den genbruges med forskellig kode i senere dele af denne opgave til at bygge natlyset.

### Opgave – hej verden

Opret Hej verden-programmet.

1. Start VS Code enten direkte på Pi'en eller på din computer, og opret forbindelse til Pi'en ved hjælp af udvidelsen Remote SSH.

1. Start VS Code-terminalen ved at vælge *Terminal -> Ny terminal eller ved at trykke på `` CTRL+` ``. Den åbnes i `pi` brugerens hjemmemappe.

1. Kør følgende kommandoer for at oprette en mappe til din kode og oprette en Python-fil med navnet `app.py` i den mappe:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Åbn denne mappe i VS Code ved at vælge *Fil -> Åbn...* og vælge mappen *nightlight* og vælg derefter **OK**

    ![VS Code-dialogboksen Åbn, der viser mappen nightlight](../../../../../translated_images/da/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Åbn filen `app.py` fra VS Code-stifinderen, og tilføj følgende kode:

    ```python
    print('Hello World!')
    ```

    Funktionen `print` udskriver det, der sendes til den, i konsollen.

1. Kør følgende fra VS Code-terminalen for at starte din Python-app:

    ```sh
    python app.py
    ```

    > 💁 Du skal muligvis kalde `python3` for at køre denne kode, hvis du har Python 2 installeret ud over Python 3 ((den nyeste version)). Hvis du har Python 2 installeret, vil et kald til `python` bruge Python 2 i stedet for Python 3. Som standard har de nyeste versioner af Raspberry Pi OS kun Python 3 installeret.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Du kan finde denne kode i mappen [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) -mappen.

😀 Dit 'Hello World'-program kørte uden problemer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->