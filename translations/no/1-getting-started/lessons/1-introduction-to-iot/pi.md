# Raspberry Pi

En [Raspberry Pi](https://raspberrypi.org) er en datamaskin på ett enkelt kretskort. Du kan legge til sensorer og aktuatorer ved hjelp av et bredt utvalg av enheter og økosystemer. I disse leksjonene skal vi bruke et maskinvareøkosystem som heter [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Du skal programmere Pi-en og få tilgang til Grove-sensorene med Python.

![En Raspberry Pi 4](../../../../../translated_images/no/raspberry-pi-4.fd4590d308c3d456.webp)

## Oppsett

Hvis du bruker en Raspberry Pi som IoT-maskinvare, har du to alternativer: Du kan gå gjennom alle disse leksjonene og programmere direkte på Pi-en, eller du kan koble deg til en «hodeløs» Pi eksternt og programmere fra datamaskinen din.

Før du begynner, må du også koble Grove Base Hat til Pi-en.

### Oppgave – oppsett

Installer Grove Base Hat på Pi-en og konfigurer Pi-en

1. Koble Grove Base Hat til Pi-en. Kontakten på hatten passer over alle GPIO-pinnene på Pi-en. Skyv den helt nedover pinnene slik at den sitter godt fast på sokkelen. Den sitter oppå Pi-en og dekker den.

    ![Montering av Grove-hatten](../../../../../images/pi-grove-hat-fitting.gif)

1. Bestem hvordan du vil programmere Pi-en, og gå til den aktuelle delen nedenfor:

    * [Arbeid direkte på Pi-en](#work-directly-on-your-pi)
    * [Fjerntilgang for å programmere Pi-en](#remote-access-to-code-the-pi)

### Arbeid direkte på Pi-en

Hvis du vil arbeide direkte på Pi-en, kan du bruke skrivebordsversjonen av Raspberry Pi OS og installere alle verktøyene du trenger.

#### Oppgave – arbeid direkte på Pi-en

Klargjør Pi-en for utvikling.

1. Følg instruksjonene i [oppsettveiledningen for Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) for å klargjøre Pi-en, koble den til et tastatur, en/mus/og en skjerm, koble den til Wi-Fi- eller Ethernet-nettverket ditt, og oppdater programvaren.

For å programmere Pi-en med Grove-sensorene og -aktuatorene må du installere et redigeringsprogram som lar deg skrive enhetskoden, samt ulike biblioteker og verktøy som kommuniserer med Grove-maskinvaren.

1. Når Pi-en har startet på nytt, åpner du Terminal ved å klikke på **Terminal-** ikonet på den øverste menylinjen, eller ved å velge *Meny –> Tilbehør –> Terminal*

1. Kjør følgende kommando for å kontrollere at operativsystemet og den installerte programvaren er oppdatert:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Kjør følgende kommandoer for å installere alle bibliotekene du trenger for Grove-maskinvaren:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Dette begynner med å installere Git og Pip for å installere Python-pakker.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Start Pi-en på nytt enten fra menyen eller ved å kjøre følgende kommando i Terminal:

    ```sh
    sudo reboot
    ```

1. Når Pi-en har startet på nytt, åpner du Terminal igjen og kjører følgende kommando for å installere [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) – dette er redigeringsprogrammet du skal bruke til å skrive enhetskoden din i Python.

    ```sh
    sudo apt install code
    ```

    Når dette er installert, finner du VS Code på den øverste menyen.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Installer Pylance. Dette er en utvidelse for VS Code som gir støtte for Python-språket. Se [dokumentasjonen for Pylance-utvidelsen](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) for instruksjoner om hvordan du installerer denne utvidelsen i VS Code.

### Fjerntilgang for å programmere Pi-en

I stedet for å programmere direkte på Pi-en kan du kjøre den «hodeløst», det vil si uten tastatur,/mus/eller skjerm, og konfigurere og programmere den fra datamaskinen din ved hjelp av Visual Studio Code.

#### Konfigurer Pi OS

For å programmere eksternt må Pi OS være installert på et SD-kort.

##### Oppgave – konfigurer Pi OS

Konfigurer det hodeløse Pi OS.

1. Last ned **Raspberry Pi Imager** fra [siden for Raspberry Pi OS-programvare](https://www.raspberrypi.org/software/) og installer det

1. Sett inn et SD-kort i datamaskinen, og bruk en adapter om nødvendig

1. Start Raspberry Pi Imager

1. Velg **CHOOSE OS** i Raspberry Pi Imager, og velg deretter *Raspberry Pi OS (Other)*, etterfulgt av *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager med Raspberry Pi OS Lite valgt](../../../../../translated_images/no/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite er en versjon av Raspberry Pi OS som ikke har skrivebordsgrensesnitt eller verktøy basert på et slikt grensesnitt. Disse er ikke nødvendige for en hodeløs Pi, og dette gjør installasjonen mindre og oppstarten raskere.

1. Velg **CHOOSE STORAGE** og velg deretter SD-kortet ditt

1. Åpne **Advanced Options** ved å trykke på `Ctrl+Shift+X`. Disse alternativene lar deg forhåndskonfigurere Raspberry Pi OS før det skrives til SD-kortet.

    1. Merk av for **Enable SSH** og angi et passord for `pi` brukeren. Dette er passordet du bruker til å logge på Pi-en senere.

    1. Hvis du planlegger å koble til Pi-en via Wi-Fi, merker du av for **Configure WiFi** og skriver inn Wi-Fi-ens SSID og passord. Velg også landet du bruker Wi-Fi i. Du trenger ikke gjøre dette hvis du skal bruke en Ethernet-kabel. Kontroller at nettverket du kobler til, er det samme som datamaskinen din er koblet til.

    1. Merk av for **Set locale settings** og angi land og tidssone

    1. Velg **SAVE** -knappen

1. Velg **WRITE** for å skrive operativsystemet til SD-kortet. Hvis du bruker macOS, blir du bedt om å oppgi passordet ditt, siden verktøyet som skriver diskbilder, trenger utvidede rettigheter.

Operativsystemet skrives til SD-kortet. Når dette er fullført, løser operativsystemet ut kortet og gir deg beskjed. Ta SD-kortet ut av datamaskinen, sett det inn i Pi-en, slå på Pi-en og vent i omtrent 2 minutter mens den starter ordentlig opp.

#### Koble til Pi-en

Neste trinn er å få ekstern tilgang til Pi-en. Dette kan du gjøre med `ssh`, som er tilgjengelig på macOS, Linux og nyere versjoner av Windows.

##### Oppgave – koble til Pi-en

Få ekstern tilgang til Pi-en.

1. Åpne Terminal eller Ledetekst, og skriv inn følgende kommando for å koble til Pi-en:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Hvis du bruker en eldre versjon av Windows som ikke har `ssh` installert, kan du bruke OpenSSH. Du finner installasjonsinstruksjonene i [installasjonsdokumentasjonen for OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Da skal du kobles til Pi-en og bli bedt om å oppgi passordet.

    Muligheten til å finne datamaskiner på nettverket ved hjelp av `<hostname>.local` er en ganske ny funksjon i Linux og Windows. Hvis du bruker Linux eller Windows og får en feilmelding om at vertsnavnet ikke ble funnet, må du installere ekstra programvare for å aktivere ZeroConf-nettverk (også kjent som Bonjour fra Apple):

    1. Hvis du bruker Linux, installerer du Avahi med følgende kommando:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Hvis du bruker Windows, er den enkleste måten å aktivere ZeroConf på å installere [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Du kan også installere [iTunes for Windows](https://www.apple.com/itunes/download/) for å få en nyere versjon av verktøyet (som ikke er tilgjengelig separat).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Skriv inn passordet du angav i Advanced Options i Raspberry Pi Imager

#### Konfigurer programvaren på Pi-en

Når du er koblet til Pi-en, må du kontrollere at operativsystemet er oppdatert, og installere ulike biblioteker og verktøy som kommuniserer med Grove-maskinvaren.

##### Oppgave – konfigurer programvaren på Pi-en

Konfigurer den installerte Pi-programvaren og installer Grove-bibliotekene.

1. Fra `ssh` -økten kjører du følgende kommando for å oppdatere Pi-en og deretter starte den på nytt:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi-en blir oppdatert og startet på nytt. `ssh` -økten avsluttes når Pi-en starter på nytt. Vent derfor i omtrent 30 sekunder før du kobler til igjen.

1. Fra den tilkoblede `ssh` -økten kjører du følgende kommandoer for å installere alle bibliotekene du trenger for Grove-maskinvaren:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Dette begynner med å installere Git og Pip for å installere Python-pakker.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Start Pi-en på nytt ved å kjøre følgende kommando:

    ```sh
    sudo reboot
    ```

    -økten `ssh` avsluttes når Pi-en starter på nytt. Du trenger ikke koble til igjen.

#### Konfigurer VS Code for fjerntilgang

Når Pi-en er konfigurert, kan du koble til den fra datamaskinen din med Visual Studio Code (VS Code) – dette er et gratis tekstredigeringsprogram for utviklere som du skal bruke til å skrive enhetskoden din i Python.

##### Oppgave – konfigurer VS Code for fjerntilgang

Installer den nødvendige programvaren og koble deg til Pi-en eksternt.

1. Installer VS Code på datamaskinen ved å følge [dokumentasjonen for VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Følg instruksjonene i [dokumentasjonen for VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) for å installere komponentene du trenger

1. Følg de samme instruksjonene for å koble VS Code til Pi-en

1. Når du er tilkoblet, følger du instruksjonene for [administrering av utvidelser](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) for å installere [Pylance-utvidelsen](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) eksternt på Pi-en

## Hallo, verden

Det er vanlig å begynne med et nytt programmeringsspråk eller en ny teknologi ved å lage et «Hello World»-program – et lite program som skriver ut noe slikt som teksten `"Hello World"` for å vise at alle verktøyene er riktig konfigurert.

Hello World-appen for Pi-en kontrollerer at Python og Visual Studio Code er riktig installert.

Denne appen ligger i en mappe som heter `nightlight`, og den skal brukes på nytt med forskjellig kode i senere deler av denne oppgaven for å lage nattlysappen.

### Oppgave – Hello World

Lag Hello World-appen.

1. Start VS Code, enten direkte på Pi-en eller på datamaskinen din, og koble den til Pi-en med Remote SSH-utvidelsen.

1. Start VS Code-terminalen ved å velge *Terminal –> Ny terminal, eller ved å trykke på `` CTRL+` ``. Den åpnes i `pi` brukerens hjemmekatalog.

1. Kjør følgende kommandoer for å opprette en katalog for koden din og en Python-fil med navnet `app.py` i denne katalogen:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Åpne denne mappen i VS Code ved å velge *Fil –> Åpne...* og velge mappen *nightlight* og deretter velge **OK**

    ![VS Code-dialogboksen for åpning som viser mappen nightlight](../../../../../translated_images/no/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Åpne filen `app.py` fra VS Code-utforskeren, og legg til følgende kode:

    ```python
    print('Hello World!')
    ```

    Funksjonen `print` skriver ut det som sendes til den, i konsollen.

1. Kjør følgende i VS Code-terminalen for å starte Python-appen:

    ```sh
    python app.py
    ```

    > 💁 Du må kanskje eksplisitt kalle `python3` for å kjøre denne koden hvis du har Python 2 installert i tillegg til Python 3 (den nyeste versjonen). Hvis du har Python 2 installert, vil kall av `python` bruke Python 2 i stedet for Python 3. Som standard har de nyeste versjonene av Raspberry Pi OS bare Python 3 installert.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Du finner denne koden i [kode/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) -mappen.

😀 «Hello World»-programmet ditt fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->