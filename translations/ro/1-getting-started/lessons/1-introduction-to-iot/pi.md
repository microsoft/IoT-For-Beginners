# Raspberry Pi

Modelul [Raspberry Pi](https://raspberrypi.org) este un computer cu o singură placă. Puteți adăuga senzori și actuatoare folosind o gamă largă de dispozitive și ecosisteme, iar pentru aceste lecții vom folosi un ecosistem hardware numit [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Veți programa Pi-ul și veți accesa senzorii Grove folosind Python.

![Un Raspberry Pi 4](../../../../../translated_images/ro/raspberry-pi-4.fd4590d308c3d456.webp)

## Configurare

Dacă folosiți un Raspberry Pi ca hardware IoT, aveți două opțiuni: puteți parcurge toate aceste lecții și programa direct pe Pi sau vă puteți conecta de la distanță la un Pi „headless” și puteți programa de pe computer.

Înainte de a începe, trebuie să conectați și Grove Base Hat la Pi.

### Sarcină - configurare

Instalați Grove Base Hat pe Pi și configurați Pi-ul

1. Conectați Grove Base Hat la Pi. Soclul de pe placă se potrivește peste toți pinii GPIO de pe Pi; glisați-l complet în jos, peste pini, astfel încât să stea ferm pe bază. Acesta se așază peste Pi, acoperindu-l.

    ![Montarea Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Decideți cum doriți să programați Pi-ul și accesați secțiunea relevantă de mai jos:

    * [Lucrați direct pe Pi](#work-directly-on-your-pi)
    * [Acces de la distanță pentru a programa Pi-ul](#remote-access-to-code-the-pi)

### Lucrați direct pe Pi

Dacă doriți să lucrați direct pe Pi, puteți folosi versiunea desktop a Raspberry Pi OS și puteți instala toate instrumentele de care aveți nevoie.

#### Sarcină - lucrați direct pe Pi

Configurați Pi-ul pentru dezvoltare.

1. Urmați instrucțiunile din [ghidul de configurare Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) pentru a configura Pi-ul, a-l conecta la o tastatură, un/mouse/și un monitor, a-l conecta la rețeaua Wi-Fi sau Ethernet și a actualiza software-ul.

Pentru a programa Pi-ul folosind senzorii și actuatoarele Grove, va trebui să instalați un editor care să vă permită să scrieți codul dispozitivului, precum și diverse biblioteci și instrumente care interacționează cu hardware-ul Grove.

1. După ce Pi-ul a repornit, lansați Terminal făcând clic pe pictograma **Terminal** din bara de meniu de sus sau selectând *Meniu -> Accesorii -> Terminal*

1. Rulați următoarea comandă pentru a vă asigura că sistemul de operare și software-ul instalat sunt actualizate:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Rulați următoarele comenzi pentru a instala toate bibliotecile necesare pentru hardware-ul Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Aceasta începe prin instalarea Git, împreună cu Pip, pentru instalarea pachetelor Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Reporniți Pi-ul folosind meniul sau rulând următoarea comandă în Terminal:

    ```sh
    sudo reboot
    ```

1. După ce Pi-ul a repornit, relansați Terminal și rulați următoarea comandă pentru a instala [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - acesta este editorul pe care îl veți folosi pentru a scrie codul dispozitivului în Python.

    ```sh
    sudo apt install code
    ```

    După instalare, VS Code va fi disponibil în meniul de sus.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Instalați Pylance. Aceasta este o extensie pentru VS Code care oferă suport pentru limbajul Python. Consultați [documentația extensiei Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) pentru instrucțiuni despre instalarea acestei extensii în VS Code.

### Acces de la distanță pentru a programa Pi-ul

În loc să programați direct pe Pi, îl puteți rula în modul „headless”, adică fără a fi conectat la o tastatură, un/mouse/și un monitor, apoi îl puteți configura și programa de pe computer, folosind Visual Studio Code.

#### Configurați Pi OS

Pentru a programa de la distanță, Pi OS trebuie instalat pe un card SD.

##### Sarcină - configurarea Pi OS

Configurați Pi OS în modul headless.

1. Descărcați **Raspberry Pi Imager** de pe pagina de software [Raspberry Pi OS](https://www.raspberrypi.org/software/) și instalați-l

1. Introduceți un card SD în computer, folosind un adaptor dacă este necesar

1. Lansați Raspberry Pi Imager

1. În Raspberry Pi Imager, selectați butonul **CHOOSE OS** apoi selectați *Raspberry Pi OS (Other)*, urmat de *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager cu Raspberry Pi OS Lite selectat](../../../../../translated_images/ro/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite este o versiune de Raspberry Pi OS care nu include interfața desktop sau instrumentele bazate pe interfața grafică. Acestea nu sunt necesare pentru un Pi headless, iar instalarea ocupă mai puțin spațiu și timpul de pornire este mai scurt.

1. Selectați butonul **CHOOSE STORAGE** apoi selectați cardul SD

1. Deschideți **Advanced Options** apăsând `Ctrl+Shift+X`. Aceste opțiuni permit preconfigurarea parțială a Raspberry Pi OS înainte ca acesta să fie scris pe cardul SD.

    1. Bifați caseta **Enable SSH** și setați o parolă pentru `pi` utilizator. Aceasta este parola pe care o veți folosi ulterior pentru a vă conecta la Pi.

    1. Dacă intenționați să vă conectați la Pi prin Wi-Fi, bifați caseta **Configure WiFi** și introduceți SSID-ul și parola rețelei Wi-Fi, precum și selectați țara rețelei Wi-Fi. Nu trebuie să faceți acest lucru dacă veți folosi un cablu Ethernet. Asigurați-vă că rețeaua la care vă conectați este aceeași la care este conectat computerul.

    1. Bifați caseta **Set locale settings** și setați țara și fusul orar

    1. Selectați butonul **SAVE** Selectați butonul

1. Selectați butonul **WRITE** pentru a scrie sistemul de operare pe cardul SD. Dacă folosiți macOS, vi se va cere să introduceți parola, deoarece instrumentul de bază care scrie imaginile de disc necesită acces privilegiat.

Sistemul de operare va fi scris pe cardul SD, iar la finalizare cardul va fi ejectat de sistemul de operare și veți primi o notificare. Scoateți cardul SD din computer, introduceți-l în Pi, porniți Pi-ul și așteptați aproximativ 2 minute să pornească în mod corespunzător.

#### Conectați-vă la Pi

Următorul pas este să accesați Pi-ul de la distanță. Puteți face acest lucru folosind `ssh`, disponibil pe macOS, Linux și versiunile recente de Windows.

##### Sarcină - conectarea la Pi

Accesați Pi-ul de la distanță.

1. Lansați Terminal sau Command Prompt și introduceți următoarea comandă pentru a vă conecta la Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Dacă folosiți o versiune mai veche de Windows care nu are `ssh` instalat, puteți folosi OpenSSH. Instrucțiunile de instalare sunt disponibile în [documentația de instalare OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Astfel ar trebui să vă conectați la Pi și să vi se solicite parola.

    Posibilitatea de a găsi computere în rețea folosind `<hostname>.local` este o funcționalitate relativ recentă în Linux și Windows. Dacă folosiți Linux sau Windows și primiți erori care indică faptul că numele gazdei nu a fost găsit, va trebui să instalați software suplimentar pentru a activa rețelele ZeroConf (numite și Bonjour de către Apple):

    1. Dacă folosiți Linux, instalați Avahi folosind următoarea comandă:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Dacă folosiți Windows, cea mai ușoară modalitate de a activa ZeroConf este să instalați [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). De asemenea, puteți instala [iTunes for Windows](https://www.apple.com/itunes/download/) pentru a obține o versiune mai nouă a utilitarului (care nu este disponibilă separat).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Introduceți parola pe care ați setat-o în opțiunile avansate din Raspberry Pi Imager

#### Configurați software-ul pe Pi

După ce v-ați conectat la Pi, trebuie să vă asigurați că sistemul de operare este actualizat și să instalați diverse biblioteci și instrumente care interacționează cu hardware-ul Grove.

##### Sarcină - configurarea software-ului pe Pi

Configurați software-ul instalat pe Pi și instalați bibliotecile Grove.

1. Din sesiunea `ssh` rulați următoarea comandă pentru a actualiza și apoi a reporni Pi-ul:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi-ul va fi actualizat și repornit. Sesiunea `ssh` se va încheia când Pi-ul repornește, așa că așteptați aproximativ 30 de secunde, apoi reconectați-vă.

1. Din sesiunea `ssh` reconectată, rulați următoarele comenzi pentru a instala toate bibliotecile necesare pentru hardware-ul Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Aceasta începe prin instalarea Git, împreună cu Pip, pentru instalarea pachetelor Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Reporniți Pi-ul rulând următoarea comandă:

    ```sh
    sudo reboot
    ```

    Sesiunea `ssh` se va încheia când Pi-ul repornește. Nu este nevoie să vă reconectați.

#### Configurați VS Code pentru acces de la distanță

După ce Pi-ul este configurat, vă puteți conecta la el folosind Visual Studio Code (VS Code) de pe computer - acesta este un editor de text gratuit pentru dezvoltatori, pe care îl veți folosi pentru a scrie codul dispozitivului în Python.

##### Sarcină - configurarea VS Code pentru acces de la distanță

Instalați software-ul necesar și conectați-vă de la distanță la Pi.

1. Instalați VS Code pe computer urmând [documentația VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Urmați instrucțiunile din [documentația VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) pentru a instala componentele necesare

1. Urmând aceleași instrucțiuni, conectați VS Code la Pi

1. După conectare, urmați [instrucțiunile pentru gestionarea extensiilor](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) pentru a instala [extensia Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) de la distanță pe Pi

## Salut, lume

Este o tradiție, atunci când începeți să învățați un limbaj de programare sau o tehnologie nouă, să creați o aplicație „Salut, lume” - o aplicație mică ce afișează ceva precum textul `"Hello World"` pentru a arăta că toate instrumentele sunt configurate corect.

Aplicația Salut, lume pentru Pi vă va ajuta să vă asigurați că Python și Visual Studio Code sunt instalate corect.

Această aplicație va fi într-un dosar numit `nightlight`, iar în părțile următoare ale acestei teme îl veți reutiliza cu cod diferit pentru a crea aplicația de lumină de veghe.

### Sarcină - salut, lume

Creați aplicația Salut, lume.

1. Lansați VS Code, fie direct pe Pi, fie pe computer, conectându-vă la Pi folosind extensia Remote SSH

1. Lansați terminalul VS Code selectând *Terminal -> Terminal nou sau apăsând `` CTRL+` ``. Se va deschide în `pi` directorul principal al utilizatorului.

1. Rulați următoarele comenzi pentru a crea un director pentru codul dvs. și un fișier Python numit `app.py` în acel director:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Deschideți acest folder în VS Code selectând *Fișier -> Deschidere...* și selectând *nightlight* folder, apoi selectați **OK**

    ![Dialogul de deschidere din VS Code care afișează folderul nightlight](../../../../../translated_images/ro/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Deschideți fișierul `app.py` din exploratorul VS Code și adăugați următorul cod:

    ```python
    print('Hello World!')
    ```

    Funcția `print` afișează în consolă orice valoare îi este transmisă.

1. Din terminalul VS Code, rulați următoarea comandă pentru a porni aplicația Python:

    ```sh
    python app.py
    ```

    > 💁 Este posibil să fie necesar să apelați explicit `python3` pentru a rula acest cod dacă aveți Python 2 instalat pe lângă Python 3 ((cea mai recentă versiune)). Dacă aveți Python 2 instalat, atunci apelarea `python` va folosi Python 2 în loc de Python 3. În mod implicit, cele mai recente versiuni de Raspberry Pi OS au instalat doar Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Puteți găsi acest cod în folderul [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Programul „Hello World” a fost un succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->