# Raspberry Pi

De [Raspberry Pi](https://raspberrypi.org) is een computer op één printplaat. Je kunt sensoren en actuatoren toevoegen met een breed scala aan apparaten en ecosystemen. In deze lessen gebruiken we een hardware-ecosysteem met de naam [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Je programmeert je Pi en gebruikt de Grove-sensoren met Python.

![Een Raspberry Pi 4](../../../../../translated_images/nl/raspberry-pi-4.fd4590d308c3d456.webp)

## Installatie

Als je een Raspberry Pi gebruikt als IoT-hardware, heb je twee mogelijkheden: je kunt al deze lessen doorwerken en rechtstreeks op de Pi programmeren, of je kunt op afstand verbinding maken met een Pi zonder scherm en vanaf je computer programmeren.

Voordat je begint, moet je ook de Grove Base Hat op je Pi aansluiten.

### Opdracht - installatie

Installeer de Grove Base Hat op je Pi en configureer de Pi

1. Sluit de Grove Base Hat aan op je Pi. De aansluiting op de hat past over alle GPIO-pinnen van de Pi. Schuif de hat helemaal omlaag over de pinnen zodat deze stevig op de basis zit. De hat komt boven op de Pi te liggen en bedekt deze.

    ![De Grove Hat bevestigen](../../../../../images/pi-grove-hat-fitting.gif)

1. Bepaal hoe je je Pi wilt programmeren en ga naar het relevante gedeelte hieronder:

    * [Rechtstreeks op je Pi werken](#work-directly-on-your-pi)
    * [Op afstand toegang krijgen om de Pi te programmeren](#remote-access-to-code-the-pi)

### Rechtstreeks op je Pi werken

Als je rechtstreeks op je Pi wilt werken, kun je de desktopversie van Raspberry Pi OS gebruiken en alle benodigde hulpmiddelen installeren.

#### Opdracht - rechtstreeks op je Pi werken

Stel je Pi in voor ontwikkeling.

1. Volg de instructies in de [installatiehandleiding voor Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) om je Pi in te stellen en er een toetsenbord op aan te sluiten/muis/en monitor, verbind de Pi met je wifi- of ethernetnetwerk en werk de software bij.

Om de Pi met de Grove-sensoren en -actuatoren te programmeren, moet je een editor installeren waarmee je de apparaatcode kunt schrijven, evenals diverse bibliotheken en hulpmiddelen die samenwerken met de Grove-hardware.

1. Nadat je Pi opnieuw is opgestart, start je de Terminal door op het **Terminal** pictogram in de bovenste menubalk te klikken, of kies je *Menu -> Accessoires -> Terminal*

1. Voer de volgende opdracht uit om ervoor te zorgen dat het besturingssysteem en de geïnstalleerde software up-to-date zijn:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Voer de volgende opdrachten uit om alle benodigde bibliotheken voor de Grove-hardware te installeren:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Hiermee worden eerst Git en Pip geïnstalleerd, zodat je Python-pakketten kunt installeren.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Start de Pi opnieuw op via het menu of voer de volgende opdracht uit in de Terminal:

    ```sh
    sudo reboot
    ```

1. Nadat de Pi opnieuw is opgestart, start je de Terminal opnieuw en voer je de volgende opdracht uit om [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) te installeren. Dit is de editor die je gebruikt om de apparaatcode in Python te schrijven.

    ```sh
    sudo apt install code
    ```

    Na de installatie kun je VS Code openen via het bovenste menu.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Installeer Pylance. Dit is een extensie voor VS Code die ondersteuning voor de Python-taal biedt. Raadpleeg de [documentatie van de Pylance-extensie](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) voor instructies om deze extensie in VS Code te installeren.

### Op afstand toegang krijgen om de Pi te programmeren

In plaats van rechtstreeks op de Pi te programmeren, kun je deze 'headless' gebruiken, dat wil zeggen zonder toetsenbord/muis/of monitor, en deze vanaf je computer configureren en programmeren met Visual Studio Code.

#### Het Pi-besturingssysteem instellen

Om op afstand te programmeren, moet Pi OS op een SD-kaart zijn geïnstalleerd.

##### Opdracht - Pi OS instellen

Stel Pi OS in voor headless gebruik.

1. Download de **Raspberry Pi Imager** op de [softwarepagina van Raspberry Pi OS](https://www.raspberrypi.org/software/) en installeer deze

1. Plaats een SD-kaart in je computer; gebruik indien nodig een adapter

1. Start de Raspberry Pi Imager

1. Selecteer in de Raspberry Pi Imager de knop **BESTURINGSSYSTEEM KIEZEN** en selecteer vervolgens *Raspberry Pi OS (Overige)*, gevolgd door *Raspberry Pi OS Lite (32-bits)*

    ![De Raspberry Pi Imager met Raspberry Pi OS Lite geselecteerd](../../../../../translated_images/nl/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite is een versie van Raspberry Pi OS zonder desktopinterface en bijbehorende hulpmiddelen. Die zijn niet nodig voor een headless Pi. Daardoor is de installatie kleiner en start de Pi sneller op.

1. Selecteer de knop **OPSLAG KIEZEN** en selecteer vervolgens je SD-kaart

1. Open de **Geavanceerde opties** door op `Ctrl+Shift+X`. Met deze opties kun je Raspberry Pi OS vooraf configureren voordat het naar de SD-kaart wordt geschreven.

    1. Vink het selectievakje **SSH inschakelen** aan en stel een wachtwoord in voor de `pi` gebruiker. Dit is het wachtwoord waarmee je later bij de Pi inlogt.

    1. Als je van plan bent via wifi verbinding te maken met de Pi, vink dan het selectievakje **Wifi configureren** aan, voer je wifi-SSID en wachtwoord in en selecteer je wifi-land. Dit is niet nodig als je een ethernetkabel gebruikt. Zorg ervoor dat je verbinding maakt met hetzelfde netwerk als je computer.

    1. Vink het selectievakje **Landinstellingen instellen** aan en stel je land en tijdzone in

    1. Selecteer de knop **OPSLAAN** Selecteer de knop

1. Selecteer de knop **SCHRIJVEN** om het besturingssysteem naar de SD-kaart te schrijven. Als je macOS gebruikt, wordt je gevraagd je wachtwoord in te voeren, omdat het onderliggende programma dat schijfkopieën schrijft verhoogde toegangsrechten nodig heeft.

Het besturingssysteem wordt naar de SD-kaart geschreven. Zodra dit is voltooid, wordt de kaart door het besturingssysteem uitgeworpen en krijg je een melding. Verwijder de SD-kaart uit je computer, plaats deze in de Pi, schakel de Pi in en wacht ongeveer 2 minuten totdat deze volledig is opgestart.

#### Verbinding maken met de Pi

De volgende stap is op afstand toegang krijgen tot de Pi. Dit kan met `ssh`, dat beschikbaar is op macOS, Linux en recente versies van Windows.

##### Opdracht - verbinding maken met de Pi

Krijg op afstand toegang tot de Pi.

1. Open een Terminal of opdrachtprompt en voer de volgende opdracht in om verbinding te maken met de Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Als je een oudere versie van Windows gebruikt waarop `ssh` niet is geïnstalleerd, kun je OpenSSH gebruiken. De installatie-instructies vind je in de [installatiedocumentatie van OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Hiermee maak je verbinding met je Pi en wordt je om het wachtwoord gevraagd.

    Computers op je netwerk kunnen vinden met behulp van `<hostname>.local` is pas vrij recent mogelijk geworden in Linux en Windows. Als je Linux of Windows gebruikt en foutmeldingen krijgt dat de hostnaam niet is gevonden, moet je extra software installeren om ZeroConf-netwerken mogelijk te maken (ook wel Bonjour genoemd door Apple):

    1. Als je Linux gebruikt, installeer je Avahi met de volgende opdracht:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Als je Windows gebruikt, is de eenvoudigste manier om ZeroConf in te schakelen het installeren van [Bonjour Print Services voor Windows](http://support.apple.com/kb/DL999). Je kunt ook [iTunes voor Windows](https://www.apple.com/itunes/download/) installeren om een nieuwere versie van het hulpprogramma te krijgen (die niet afzonderlijk beschikbaar is).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Voer het wachtwoord in dat je hebt ingesteld bij Geavanceerde opties in de Raspberry Pi Imager

#### Software op de Pi configureren

Zodra je verbinding hebt met de Pi, moet je controleren of het besturingssysteem up-to-date is en diverse bibliotheken en hulpmiddelen installeren die samenwerken met de Grove-hardware.

##### Opdracht - software op de Pi configureren

Configureer de geïnstalleerde Pi-software en installeer de Grove-bibliotheken.

1. Voer vanuit je `ssh` sessie de volgende opdracht uit om de Pi bij te werken en opnieuw op te starten:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    De Pi wordt bijgewerkt en opnieuw opgestart. De `ssh` sessie wordt beëindigd wanneer de Pi opnieuw is opgestart. Wacht daarom ongeveer 30 seconden en maak daarna opnieuw verbinding.

1. Voer vanuit de opnieuw verbonden `ssh` sessie de volgende opdrachten uit om alle benodigde bibliotheken voor de Grove-hardware te installeren:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Hiermee worden eerst Git en Pip geïnstalleerd, zodat je Python-pakketten kunt installeren.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Start de Pi opnieuw op door de volgende opdracht uit te voeren:

    ```sh
    sudo reboot
    ```

    De `ssh` sessie wordt beëindigd wanneer de Pi opnieuw is opgestart. Je hoeft niet opnieuw verbinding te maken.

#### VS Code configureren voor externe toegang

Zodra de Pi is geconfigureerd, kun je er vanaf je computer verbinding mee maken met Visual Studio Code (VS Code) . Dit is een gratis teksteditor voor ontwikkelaars die je gebruikt om de apparaatcode in Python te schrijven.

##### Opdracht - VS Code configureren voor externe toegang

Installeer de benodigde software en maak op afstand verbinding met je Pi.

1. Installeer VS Code op je computer volgens de [VS Code-documentatie](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Volg de instructies in de [documentatie over VS Code Remote Development met SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) om de benodigde onderdelen te installeren

1. Maak volgens dezelfde instructies met VS Code verbinding met de Pi

1. Volg na het verbinden de instructies voor [extensies beheren](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) om de [Pylance-extensie](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) op afstand op de Pi te installeren

## Hallo wereld

Bij het beginnen met een nieuwe programmeertaal of technologie is het gebruikelijk om een 'Hallo wereld'-toepassing te maken: een kleine toepassing die bijvoorbeeld de tekst `"Hello World"` weergeeft om te laten zien dat alle hulpmiddelen correct zijn geconfigureerd.

De Hello World-app voor de Pi controleert of Python en Visual Studio Code correct zijn geïnstalleerd.

Deze app staat in een map met de naam `nightlight`en wordt in latere onderdelen van deze opdracht opnieuw gebruikt met andere code om de nachtverlichtingstoepassing te bouwen.

### Opdracht - hello world

Maak de Hello World-app.

1. Start VS Code rechtstreeks op de Pi, of op je computer terwijl je via de Remote SSH-extensie verbonden bent met de Pi

1. Start de terminal in VS Code door te kiezen voor *Terminal -> Nieuwe terminal, of druk op `` CTRL+` ``. De terminal wordt geopend in de `pi` thuismap van de gebruiker.

1. Voer de volgende opdrachten uit om een map voor je code te maken en een Python-bestand met de naam `app.py` in die map aan te maken:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Open deze map in VS Code door te kiezen voor *Bestand -> Openen...* en de map *nightlight* te selecteren. Selecteer vervolgens **OK**

    ![Het dialoogvenster voor openen in VS Code met de map nightlight](../../../../../translated_images/nl/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Open het `app.py` bestand vanuit de VS Code-verkenner en voeg de volgende code toe:

    ```python
    print('Hello World!')
    ```

    De `print` functie drukt alles wat eraan wordt doorgegeven af in de console.

1. Voer in de VS Code-terminal het volgende uit om je Python-app te starten:

    ```sh
    python app.py
    ```

    > 💁 Mogelijk moet je expliciet `python3` aanroepen om deze code uit te voeren als Python 2 naast Python 3 is geïnstalleerd (de nieuwste versie). Als je Python2 hebt geïnstalleerd, wordt met `python` Python 2 gebruikt in plaats van Python 3. Standaard is in de nieuwste versies van Raspberry Pi OS alleen Python 3 geïnstalleerd.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Je vindt deze code in de map [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Je programma 'Hello World' is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->