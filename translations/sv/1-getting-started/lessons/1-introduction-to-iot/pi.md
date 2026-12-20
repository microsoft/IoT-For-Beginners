# Raspberry Pi

En [Raspberry Pi](https://raspberrypi.org) är en enkortsdator. Du kan lägga till sensorer och ställdon med hjälp av ett brett utbud av enheter och ekosystem. I de här lektionerna använder vi ett hårdvaruekosystem som kallas [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Du programmerar din Pi och använder Grove-sensorerna med Python.

![En Raspberry Pi 4](../../../../../translated_images/sv/raspberry-pi-4.fd4590d308c3d456.webp)

## Konfiguration

Om du använder en Raspberry Pi som din IoT-hårdvara har du två alternativ – du kan gå igenom alla de här lektionerna och programmera direkt på Pi-enheten, eller ansluta till en Pi utan skärm och tangentbord (”headless”) och programmera från din dator.

Innan du börjar måste du också ansluta Grove Base Hat till din Pi.

### Uppgift – konfigurera

Installera Grove Base Hat på din Pi och konfigurera Pi-enheten

1. Anslut Grove Base Hat till din Pi. Hattens kontakt passar över alla GPIO-stiften på Pi-enheten. Skjut ned den hela vägen längs stiften så att den sitter stadigt på basen. Den placeras ovanpå Pi-enheten och täcker den.

    ![Montering av Grove-hatten](../../../../../images/pi-grove-hat-fitting.gif)

1. Bestäm hur du vill programmera din Pi och gå till det relevanta avsnittet nedan:

    * [Arbeta direkt på din Pi](#work-directly-on-your-pi)
    * [Fjärråtkomst för att programmera Pi-enheten](#remote-access-to-code-the-pi)

### Arbeta direkt på din Pi

Om du vill arbeta direkt på din Pi kan du använda skrivbordsversionen av Raspberry Pi OS och installera alla verktyg du behöver.

#### Uppgift – arbeta direkt på din Pi

Konfigurera din Pi för utveckling.

1. Följ instruktionerna i [konfigurationsguiden för Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) för att konfigurera din Pi och ansluta den till ett tangentbord och en/mus/och skärm, ansluta den till ditt Wi-Fi- eller Ethernet-nätverk och uppdatera programvaran.

För att programmera Pi-enheten med Grove-sensorer och -ställdon behöver du installera en redigerare så att du kan skriva enhetskoden, samt olika bibliotek och verktyg som samverkar med Grove-hårdvaran.

1. När Pi-enheten har startat om öppnar du Terminal genom att klicka på **Terminal-** ikonen i den övre menyraden eller genom att välja *Meny –> Tillbehör –> Terminal*

1. Kör följande kommando för att säkerställa att operativsystemet och den installerade programvaran är uppdaterade:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Kör följande kommandon för att installera alla bibliotek som behövs för Grove-hårdvaran:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Det här börjar med att installera Git och Pip för att installera Python-paket.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Starta om Pi-enheten antingen via menyn eller genom att köra följande kommando i Terminal:

    ```sh
    sudo reboot
    ```

1. När Pi-enheten har startat om öppnar du Terminal igen och kör följande kommando för att installera [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) – det här är redigeraren som du använder för att skriva enhetskoden i Python.

    ```sh
    sudo apt install code
    ```

    När detta är installerat finns VS Code i den övre menyn.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Installera Pylance. Det här är ett tillägg för VS Code som ger stöd för Python. Se [dokumentationen för Pylance-tillägget](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) för instruktioner om hur du installerar tillägget i VS Code.

### Fjärråtkomst för att programmera Pi-enheten

I stället för att programmera direkt på Pi-enheten kan den köras utan skärm och tangentbord (”headless”), det vill säga utan att vara ansluten till ett tangentbord, en/mus/eller skärm. Du kan konfigurera och programmera den från din dator med Visual Studio Code.

#### Konfigurera Pi OS

För att programmera på distans måste Pi OS installeras på ett SD-kort.

##### Uppgift – konfigurera Pi OS

Konfigurera Pi OS utan skärm och tangentbord.

1. Hämta **Raspberry Pi Imager** från [programvarusidan för Raspberry Pi OS](https://www.raspberrypi.org/software/) och installera det

1. Sätt in ett SD-kort i datorn. Använd en adapter vid behov

1. Starta Raspberry Pi Imager

1. Välj **VÄLJ OS** i Raspberry Pi Imager och välj sedan *Raspberry Pi OS (Annat)*, följt av *Raspberry Pi OS Lite (32-bitars)*

    ![Raspberry Pi Imager med Raspberry Pi OS Lite valt](../../../../../translated_images/sv/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite är en version av Raspberry Pi OS som saknar skrivbordsmiljö och verktyg som bygger på ett grafiskt användargränssnitt. Dessa behövs inte för en Pi utan skärm och tangentbord, vilket gör installationen mindre och uppstarten snabbare.

1. Välj **VÄLJ LAGRING** och välj sedan ditt SD-kort

1. Öppna **Avancerade alternativ** genom att trycka på `Ctrl+Shift+X`. Med de här alternativen kan du förkonfigurera Raspberry Pi OS innan det skrivs till SD-kortet.

    1. Markera kryssrutan **Aktivera SSH** och ange ett lösenord för `pi` användaren. Det här är lösenordet som du använder för att logga in på Pi-enheten senare.

    1. Om du planerar att ansluta till Pi-enheten via Wi-Fi markerar du kryssrutan **Konfigurera Wi-Fi** och anger ditt Wi-Fi-nätverks SSID och lösenord samt väljer ditt Wi-Fi-land. Du behöver inte göra detta om du använder en Ethernet-kabel. Se till att du ansluter till samma nätverk som datorn är ansluten till.

    1. Markera kryssrutan **Ange lokalinställningar** och ange ditt land och din tidszon

    1. Välj **SPARA** -knappen

1. Välj **SKRIV** för att skriva operativsystemet till SD-kortet. Om du använder macOS blir du ombedd att ange ditt lösenord, eftersom det underliggande verktyget som skriver diskavbilder behöver behörighet.

Operativsystemet skrivs till SD-kortet. När det är klart matas kortet ut av operativsystemet och du får ett meddelande. Ta ut SD-kortet ur datorn, sätt in det i Pi-enheten, starta Pi-enheten och vänta i ungefär två minuter så att den hinner starta ordentligt.

#### Anslut till Pi-enheten

Nästa steg är att fjärransluta till Pi-enheten. Du kan göra det med `ssh`, som finns i macOS, Linux och de senaste versionerna av Windows.

##### Uppgift – anslut till Pi-enheten

Få fjärråtkomst till Pi-enheten.

1. Öppna Terminal eller Kommandotolken och ange följande kommando för att ansluta till Pi-enheten:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Om du använder en äldre version av Windows som inte har `ssh` installerat kan du använda OpenSSH. Installationsinstruktioner finns i [installationsdokumentationen för OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Detta bör ansluta till din Pi och be om lösenordet.

    Möjligheten att hitta datorer i nätverket med hjälp av `<hostname>.local` är en ganska ny funktion i Linux och Windows. Om du använder Linux eller Windows och får felmeddelanden om att värdnamnet inte kunde hittas måste du installera ytterligare programvara för att aktivera ZeroConf-nätverk, (även kallat Bonjour av Apple):

    1. Om du använder Linux installerar du Avahi med följande kommando:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Om du använder Windows är det enklaste sättet att aktivera ZeroConf att installera [Bonjour Print Services för Windows](http://support.apple.com/kb/DL999). Du kan också installera [iTunes för Windows](https://www.apple.com/itunes/download/) för att få en nyare version av verktyget (som inte finns tillgänglig separat).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Ange lösenordet som du ställde in i de avancerade alternativen i Raspberry Pi Imager

#### Konfigurera programvaran på Pi-enheten

När du har anslutit till Pi-enheten måste du se till att operativsystemet är uppdaterat och installera olika bibliotek och verktyg som samverkar med Grove-hårdvaran.

##### Uppgift – konfigurera programvaran på Pi-enheten

Konfigurera den installerade programvaran på Pi-enheten och installera Grove-biblioteken.

1. Kör följande kommando i din `ssh` -session för att uppdatera och sedan starta om Pi-enheten:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi-enheten uppdateras och startas om. Din `ssh` -session avslutas när Pi-enheten startar om. Vänta därför i ungefär 30 sekunder och anslut sedan igen.

1. Kör följande kommandon i den återanslutna `ssh` -sessionen för att installera alla bibliotek som behövs för Grove-hårdvaran:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Det här börjar med att installera Git och Pip för att installera Python-paket.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Starta om Pi-enheten genom att köra följande kommando:

    ```sh
    sudo reboot
    ```

    Din `ssh` -session avslutas när Pi-enheten startar om. Du behöver inte ansluta igen.

#### Konfigurera VS Code för fjärråtkomst

När Pi-enheten har konfigurerats kan du ansluta till den med Visual Studio Code ((VS Code)) från din dator. Det här är en kostnadsfri textredigerare för utvecklare som du använder för att skriva enhetskoden i Python.

##### Uppgift – konfigurera VS Code för fjärråtkomst

Installera den programvara som krävs och anslut till Pi-enheten på distans.

1. Installera VS Code på datorn genom att följa [dokumentationen för VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Följ instruktionerna i [dokumentationen om fjärrutveckling med SSH i VS Code](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) för att installera de komponenter som behövs

1. Anslut VS Code till Pi-enheten genom att följa samma instruktioner

1. När du har anslutit följer du instruktionerna för [hantering av tillägg](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) för att installera [Pylance-tillägget](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) på Pi-enheten på distans

## Hej världen

Det är tradition att börja med ett nytt programmeringsspråk eller en ny teknik genom att skapa ett program av typen ”Hello World” – ett litet program som skriver ut något i stil med texten `"Hello World"` för att visa att alla verktyg är korrekt konfigurerade.

Hello World-appen för Pi-enheten säkerställer att Python och Visual Studio Code är korrekt installerade.

Den här appen finns i en mapp som heter `nightlight`, och den kommer att återanvändas med annan kod i senare delar av den här uppgiften för att bygga nattlampan.

### Uppgift – Hello World

Skapa Hello World-appen.

1. Starta VS Code antingen direkt på Pi-enheten eller på datorn och anslut till Pi-enheten med tillägget Remote SSH

1. Starta VS Code-terminalen genom att välja *Terminal -> Ny terminal eller tryck på `` CTRL+` ``. Den öppnas i `pi` användarens hemkatalog.

1. Kör följande kommandon för att skapa en katalog för koden och skapa en Python-fil med namnet `app.py` i den katalogen:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Öppna den här mappen i VS Code genom att välja *Arkiv -> Öppna...* och välja mappen *nightlight* , välj sedan **OK**

    ![VS Code-dialogrutan Öppna som visar mappen nightlight](../../../../../translated_images/sv/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Öppna filen `app.py` i VS Code-utforskaren och lägg till följande kod:

    ```python
    print('Hello World!')
    ```

    Funktionen `print` skriver ut allt som skickas till den i konsolen.

1. Kör följande kommando i VS Code-terminalen för att köra Python-appen:

    ```sh
    python app.py
    ```

    > 💁 Du kan behöva anropa `python3` uttryckligen för att köra den här koden om du har Python 2 installerat utöver Python 3 (den senaste versionen). Om du har Python 2 installerat kommer anrop av `python` att använda Python 2 i stället för Python 3. Som standard har de senaste versionerna av Raspberry Pi OS endast Python 3 installerat.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Du hittar den här koden i [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) -mappen.

😀 Ditt ”Hello World”-program lyckades!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->