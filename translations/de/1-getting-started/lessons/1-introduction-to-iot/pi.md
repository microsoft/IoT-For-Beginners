# Raspberry Pi

Der [Raspberry Pi](https://raspberrypi.org) ist ein Einplatinencomputer. Du kannst mithilfe einer Vielzahl von Geräten und Ökosystemen Sensoren und Aktoren hinzufügen. In diesen Lektionen verwenden wir ein Hardware-Ökosystem namens [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Du programmierst deinen Pi und greifst mit Python auf die Grove-Sensoren zu.

![Ein Raspberry Pi 4](../../../../../translated_images/de/raspberry-pi-4.fd4590d308c3d456.webp)

## Einrichtung

Wenn du einen Raspberry Pi als IoT-Hardware verwendest, hast du zwei Möglichkeiten: Du kannst alle diese Lektionen durcharbeiten und direkt auf dem Pi programmieren oder dich remote mit einem „headless“ Pi verbinden und von deinem Computer aus programmieren.

Bevor du beginnst, musst du außerdem das Grove Base Hat mit deinem Pi verbinden.

### Aufgabe – Einrichtung

Installiere das Grove Base Hat auf deinem Pi und konfiguriere den Pi

1. Verbinde das Grove Base Hat mit deinem Pi. Die Buchsenleiste des Huts passt über alle GPIO-Pins des Pi. Schiebe sie ganz über die Pins, bis sie fest auf der Basis sitzt. Sie wird auf den Pi gesetzt und bedeckt ihn.

    ![Das Grove Hat anbringen](../../../../../images/pi-grove-hat-fitting.gif)

1. Entscheide, wie du deinen Pi programmieren möchtest, und gehe zum entsprechenden Abschnitt weiter unten:

    * [Direkt auf deinem Pi arbeiten](#work-directly-on-your-pi)
    * [Remotezugriff zum Programmieren des Pi](#remote-access-to-code-the-pi)

### Direkt auf deinem Pi arbeiten

Wenn du direkt auf deinem Pi arbeiten möchtest, kannst du die Desktopversion von Raspberry Pi OS verwenden und alle benötigten Tools installieren.

#### Aufgabe – direkt auf deinem Pi arbeiten

Richte deinen Pi für die Entwicklung ein.

1. Folge den Anweisungen in der [Raspberry-Pi-Einrichtungsanleitung](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) um deinen Pi einzurichten und ihn mit einer Tastatur,/einer Maus/und einem Monitor zu verbinden, ihn mit deinem WLAN- oder Ethernetnetzwerk zu verbinden und die Software zu aktualisieren.

Um den Pi mit den Grove-Sensoren und -Aktoren zu programmieren, musst du einen Editor installieren, mit dem du den Gerätecode schreiben kannst, sowie verschiedene Bibliotheken und Tools, die mit der Grove-Hardware interagieren.

1. Nachdem dein Pi neu gestartet wurde, öffne das Terminal, indem du auf das **Terminal-** Symbol in der oberen Menüleiste klickst oder *Menü –> Zubehör –> Terminal*

1. Führe den folgenden Befehl aus, um sicherzustellen, dass das Betriebssystem und die installierte Software auf dem neuesten Stand sind:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Führe die folgenden Befehle aus, um alle benötigten Bibliotheken für die Grove-Hardware zu installieren:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Damit werden zunächst Git und außerdem Pip zum Installieren von Python-Paketen installiert.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Starte den Pi entweder über das Menü oder mit dem folgenden Befehl im Terminal neu:

    ```sh
    sudo reboot
    ```

1. Nachdem der Pi neu gestartet wurde, öffne das Terminal erneut und führe den folgenden Befehl aus, um [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) zu installieren. Dies ist der Editor, mit dem du deinen Gerätecode in Python schreiben wirst.

    ```sh
    sudo apt install code
    ```

    Nach der Installation ist VS Code über das obere Menü verfügbar.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Installiere Pylance. Dies ist eine Erweiterung für VS Code, die Sprachunterstützung für Python bereitstellt. Anweisungen zur Installation dieser Erweiterung in VS Code findest du in der [Dokumentation zur Pylance-Erweiterung](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

### Remotezugriff zum Programmieren des Pi

Anstatt direkt auf dem Pi zu programmieren, kann er „headless“ ausgeführt werden, also ohne angeschlossene Tastatur,/Maus/oder Monitor. Du kannst ihn dann von deinem Computer aus mit Visual Studio Code konfigurieren und programmieren.

#### Das Pi-Betriebssystem einrichten

Um remote zu programmieren, muss das Pi-Betriebssystem auf einer SD-Karte installiert sein.

##### Aufgabe – das Pi-Betriebssystem einrichten

Richte das headless Pi-Betriebssystem ein.

1. Lade den **Raspberry Pi Imager** von der [Softwareseite von Raspberry Pi OS](https://www.raspberrypi.org/software/) herunter und installiere ihn

1. Lege eine SD-Karte in deinen Computer ein und verwende bei Bedarf einen Adapter

1. Starte den Raspberry Pi Imager

1. Wähle im Raspberry Pi Imager die Schaltfläche **CHOOSE OS** aus und wähle dann *Raspberry Pi OS (Other)*, und anschließend *Raspberry Pi OS Lite (32-bit)*

    ![Der Raspberry Pi Imager mit ausgewähltem Raspberry Pi OS Lite](../../../../../translated_images/de/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite ist eine Version von Raspberry Pi OS ohne Desktop-Benutzeroberfläche und darauf basierende Tools. Diese werden für einen headless Pi nicht benötigt. Dadurch ist die Installation kleiner und die Startzeit kürzer.

1. Wähle die Schaltfläche **CHOOSE STORAGE** aus und wähle dann deine SD-Karte

1. Öffne die **Advanced Options** durch Drücken von `Ctrl+Shift+X`. Mit diesen Optionen kannst du Raspberry Pi OS vorkonfigurieren, bevor es auf die SD-Karte geschrieben wird.

    1. Aktiviere das Kontrollkästchen **Enable SSH** und lege ein Passwort für den `pi` Benutzer fest. Mit diesem Passwort meldest du dich später beim Pi an.

    1. Wenn du dich über WLAN mit dem Pi verbinden möchtest, aktiviere das Kontrollkästchen **Configure WiFi** und gib deine WLAN-SSID und dein Passwort ein. Wähle außerdem dein WLAN-Land aus. Wenn du ein Ethernetkabel verwendest, ist das nicht nötig. Achte darauf, dass der Pi und dein Computer mit demselben Netzwerk verbunden sind.

    1. Aktiviere das Kontrollkästchen **Set locale settings** und lege dein Land und deine Zeitzone fest

    1. Wähle die Schaltfläche **SAVE** aus

1. Wähle die Schaltfläche **WRITE** aus, um das Betriebssystem auf die SD-Karte zu schreiben. Wenn du macOS verwendest, wirst du aufgefordert, dein Passwort einzugeben, da das zugrunde liegende Tool zum Schreiben von Datenträgerabbildern privilegierten Zugriff benötigt.

Das Betriebssystem wird auf die SD-Karte geschrieben. Nach Abschluss wirft das Betriebssystem die Karte aus und benachrichtigt dich. Entferne die SD-Karte aus deinem Computer, stecke sie in den Pi, schalte den Pi ein und warte etwa 2 Minuten, bis er vollständig gestartet ist.

#### Mit dem Pi verbinden

Der nächste Schritt ist der Remotezugriff auf den Pi. Dazu kannst du `ssh`verwenden. Das ist unter macOS, Linux und aktuellen Windows-Versionen verfügbar.

##### Aufgabe – mit dem Pi verbinden

Greife remote auf den Pi zu.

1. Öffne ein Terminal oder eine Eingabeaufforderung und gib den folgenden Befehl ein, um dich mit dem Pi zu verbinden:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Wenn du unter Windows eine ältere Version verwendest, auf der `ssh` nicht installiert ist, kannst du OpenSSH verwenden. Die Installationsanweisungen findest du in der [OpenSSH-Installationsdokumentation](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Damit solltest du eine Verbindung zu deinem Pi herstellen und zur Eingabe des Passworts aufgefordert werden.

    Computer in deinem Netzwerk mithilfe von `<hostname>.local` zu finden, ist eine relativ neue Funktion in Linux und Windows. Wenn du Linux oder Windows verwendest und Fehlermeldungen erhältst, dass der Hostname nicht gefunden wurde, musst du zusätzliche Software installieren, um ZeroConf-Netzwerke zu ermöglichen (von Apple auch Bonjour genannt):

    1. Wenn du Linux verwendest, installiere Avahi mit dem folgenden Befehl:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Wenn du Windows verwendest, lässt sich ZeroConf am einfachsten aktivieren, indem du [Bonjour Print Services für Windows](http://support.apple.com/kb/DL999)installierst. Du kannst auch [iTunes für Windows](https://www.apple.com/itunes/download/) installieren, um eine neuere Version des Dienstprogramms zu erhalten (die nicht separat verfügbar ist).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Gib das Passwort ein, das du in den erweiterten Optionen des Raspberry Pi Imager festgelegt hast

#### Software auf dem Pi konfigurieren

Sobald du mit dem Pi verbunden bist, musst du sicherstellen, dass das Betriebssystem auf dem neuesten Stand ist, und verschiedene Bibliotheken und Tools installieren, die mit der Grove-Hardware interagieren.

##### Aufgabe – Software auf dem Pi konfigurieren

Konfiguriere die installierte Pi-Software und installiere die Grove-Bibliotheken.

1. Führe in deiner `ssh` Sitzung den folgenden Befehl aus, um den Pi zu aktualisieren und anschließend neu zu starten:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Der Pi wird aktualisiert und neu gestartet. Die `ssh` Sitzung wird beim Neustart des Pi beendet. Warte daher etwa 30 Sekunden und verbinde dich dann erneut.

1. Führe in der wiederhergestellten `ssh` Sitzung die folgenden Befehle aus, um alle benötigten Bibliotheken für die Grove-Hardware zu installieren:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Damit werden zunächst Git und außerdem Pip zum Installieren von Python-Paketen installiert.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Starte den Pi mit dem folgenden Befehl neu:

    ```sh
    sudo reboot
    ```

    Die `ssh` Sitzung wird beim Neustart des Pi beendet. Eine erneute Verbindung ist nicht erforderlich.

#### VS Code für den Remotezugriff konfigurieren

Sobald der Pi konfiguriert ist, kannst du von deinem Computer aus mit Visual Studio Code (VS Code) eine Verbindung zu ihm herstellen. Dies ist ein kostenloser Texteditor für Entwickler, mit dem du deinen Gerätecode in Python schreiben wirst.

##### Aufgabe – VS Code für den Remotezugriff konfigurieren

Installiere die erforderliche Software und verbinde dich remote mit deinem Pi.

1. Installiere VS Code auf deinem Computer. Folge dazu der [VS-Code-Dokumentation](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Folge den Anweisungen in der [Dokumentation zur VS Code Remote Development mit SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) und installiere die benötigten Komponenten

1. Verbinde VS Code nach denselben Anweisungen mit dem Pi

1. Sobald die Verbindung hergestellt ist, folge den Anweisungen zum [Verwalten von Erweiterungen](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) und installiere die [Pylance-Erweiterung](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) remote auf dem Pi

## Hallo Welt

Traditionell erstellt man zu Beginn mit einer neuen Programmiersprache oder Technologie eine „Hello World“-Anwendung – eine kleine Anwendung, die beispielsweise den Text `"Hello World"` ausgibt, um zu zeigen, dass alle Tools korrekt eingerichtet sind.

Die Hello-World-Anwendung für den Pi stellt sicher, dass Python und Visual Studio Code korrekt installiert sind.

Diese Anwendung befindet sich in einem Ordner namens `nightlight`. In späteren Teilen dieser Aufgabe wird dieser Ordner mit anderem Code wiederverwendet, um die Nachtlicht-Anwendung zu erstellen.

### Aufgabe – Hallo Welt

Erstelle die Hello-World-Anwendung.

1. Starte VS Code entweder direkt auf dem Pi oder auf deinem Computer und verbinde dich über die Remote-SSH-Erweiterung mit dem Pi

1. Starten Sie das VS Code-Terminal, indem Sie *Terminal –> Neues Terminal auswählen oder drücken Sie `` CTRL+` ``. `pi` das Home-Verzeichnis des Benutzers.

1. Führen Sie die folgenden Befehle aus, um ein Verzeichnis für Ihren Code und darin eine Python-Datei namens `app.py` zu erstellen:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Öffnen Sie diesen Ordner in VS Code, indem Sie *Datei –> Öffnen...* und den *nightlight* Ordner auswählen und dann auf **OK**

    ![Der VS-Code-Dialog „Öffnen“ mit dem Ordner nightlight](../../../../../translated_images/de/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Öffnen Sie die `app.py` Datei im VS-Code-Explorer und fügen Sie folgenden Code hinzu:

    ```python
    print('Hello World!')
    ```

    Die `print` Funktion gibt alles, was ihr übergeben wird, in der Konsole aus.

1. Führen Sie im VS-Code-Terminal Folgendes aus, um Ihre Python-App zu starten:

    ```sh
    python app.py
    ```

    > 💁 Möglicherweise müssen Sie explizit `python3` aufrufen, um diesen Code auszuführen, wenn Sie zusätzlich zu Python 3 (die neueste Version). Wenn Sie Python 2 installiert haben, wird durch den Aufruf von `python` Python 2 statt Python 3 verwendet. Standardmäßig ist in den neuesten Versionen von Raspberry Pi OS nur Python 3 installiert.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Diesen Code finden Sie im [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) Ordner.

😀 Ihr „Hello World“-Programm war ein Erfolg!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->