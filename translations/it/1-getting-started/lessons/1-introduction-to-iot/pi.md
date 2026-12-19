# Raspberry Pi

Il [Raspberry Pi](https://raspberrypi.org) è un computer a scheda singola. È possibile aggiungere sensori e attuatori utilizzando un'ampia gamma di dispositivi ed ecosistemi; per queste lezioni useremo un ecosistema hardware chiamato [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Programmate il vostro Pi e accedete ai sensori Grove usando Python.

![Un Raspberry Pi 4](../../../../../translated_images/it/raspberry-pi-4.fd4590d308c3d456.webp)

## Configurazione

Se usate un Raspberry Pi come hardware IoT, avete due possibilità: seguire tutte queste lezioni e programmare direttamente sul Pi oppure connettervi da remoto a un Pi «headless» e programmare dal vostro computer.

Prima di iniziare, dovete anche collegare il Grove Base Hat al Pi.

### Attività - configurazione

Installate il Grove Base Hat sul Pi e configurate il Pi

1. Collegate il Grove Base Hat al Pi. Il connettore dell'hat si inserisce sopra tutti i pin GPIO del Pi, scorrendo lungo i pin fino a raggiungere la base e aderire saldamente. Si posiziona sopra il Pi, coprendolo.

    ![Montaggio del Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Decidete come volete programmare il Pi e passate alla sezione pertinente qui sotto:

    * [Lavorare direttamente sul Pi](#work-directly-on-your-pi)
    * [Accesso remoto per programmare il Pi](#remote-access-to-code-the-pi)

### Lavorare direttamente sul Pi

Se volete lavorare direttamente sul Pi, potete usare la versione desktop di Raspberry Pi OS e installare tutti gli strumenti necessari.

#### Attività - lavorare direttamente sul Pi

Preparate il Pi per lo sviluppo.

1. Seguite le istruzioni nella [guida alla configurazione di Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) per configurare il Pi, collegarlo a una tastiera, a un/mouse/e a un monitor, connetterlo alla rete Wi-Fi o Ethernet e aggiornare il software.

Per programmare il Pi usando i sensori e gli attuatori Grove, dovrete installare un editor che vi consenta di scrivere il codice del dispositivo e varie librerie e strumenti che interagiscono con l'hardware Grove.

1. Dopo il riavvio del Pi, avviate il Terminale facendo clic sull'icona **Terminale** nella barra dei menu in alto, oppure scegliete *Menu -> Accessori -> Terminale*

1. Eseguite il comando seguente per assicurarvi che il sistema operativo e il software installato siano aggiornati:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Eseguite i comandi seguenti per installare tutte le librerie necessarie per l'hardware Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Inizia installando Git e Pip, necessario per installare i pacchetti Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Riavviate il Pi dal menu oppure eseguendo il comando seguente nel Terminale:

    ```sh
    sudo reboot
    ```

1. Dopo il riavvio del Pi, avviate nuovamente il Terminale ed eseguite il comando seguente per installare [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - l'editor che userete per scrivere in Python il codice del dispositivo.

    ```sh
    sudo apt install code
    ```

    Una volta installato, VS Code sarà disponibile nel menu in alto.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Installate Pylance. È un'estensione per VS Code che fornisce il supporto al linguaggio Python. Consultate la [documentazione dell'estensione Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) per le istruzioni su come installare questa estensione in VS Code.

### Accesso remoto per programmare il Pi

Invece di programmare direttamente sul Pi, potete eseguirlo in modalità «headless», cioè senza collegarlo a tastiera,/mouse/e monitor, e configurarlo e programmarlo dal vostro computer usando Visual Studio Code.

#### Configurare il sistema operativo del Pi

Per programmare da remoto, è necessario installare il sistema operativo del Pi su una scheda SD.

##### Attività - configurare il sistema operativo del Pi

Configurate il sistema operativo headless del Pi.

1. Scaricate **Raspberry Pi Imager** dalla [pagina del software Raspberry Pi OS](https://www.raspberrypi.org/software/) e installatelo

1. Inserite una scheda SD nel computer, usando un adattatore se necessario

1. Avviate Raspberry Pi Imager

1. In Raspberry Pi Imager, selezionate il pulsante **SCEGLI OS** , quindi selezionate *Raspberry Pi OS (Altro)*, seguito da *Raspberry Pi OS Lite (a 32 bit)*

    ![Raspberry Pi Imager con Raspberry Pi OS Lite selezionato](../../../../../translated_images/it/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite è una versione di Raspberry Pi OS che non include l'interfaccia desktop né gli strumenti basati su interfaccia grafica. Questi non sono necessari per un Pi headless; così l'installazione è più leggera e l'avvio più rapido.

1. Selezionate il pulsante **SCEGLI ARCHIVIAZIONE** e poi selezionate la scheda SD

1. Aprite le **Opzioni avanzate** premendo `Ctrl+Shift+X`. Queste opzioni consentono di preconfigurare Raspberry Pi OS prima di scriverlo sulla scheda SD.

    1. Selezionate la casella **Abilita SSH** e impostate una password per l' `pi` utente. Questa è la password che userete in seguito per accedere al Pi.

    1. Se intendete connettervi al Pi tramite Wi-Fi, selezionate la casella **Configura Wi-Fi** e inserite l'SSID e la password della rete Wi-Fi, oltre a selezionare il paese. Non è necessario farlo se userete un cavo Ethernet. Assicuratevi che il Pi e il computer siano connessi alla stessa rete.

    1. Selezionate la casella **Imposta le impostazioni locali** e impostate il paese e il fuso orario

    1. Selezionate il pulsante **SALVA** Selezionate il pulsante

1. Selezionate il pulsante **SCRIVI** per scrivere il sistema operativo sulla scheda SD. Se usate macOS, vi verrà chiesto di inserire la password, poiché lo strumento sottostante che scrive le immagini disco richiede privilegi di accesso.

Il sistema operativo verrà scritto sulla scheda SD; al termine, il sistema operativo espellerà la scheda e vi avviserà. Rimuovete la scheda SD dal computer, inseritela nel Pi, accendetelo e attendete circa 2 minuti affinché si avvii correttamente.

#### Connettersi al Pi

Il passaggio successivo consiste nell'accedere al Pi da remoto. Potete farlo usando `ssh`, disponibile su macOS, Linux e nelle versioni recenti di Windows.

##### Attività - connettersi al Pi

Accedete al Pi da remoto.

1. Avviate un Terminale o un Prompt dei comandi e inserite il comando seguente per connettervi al Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Se usate una versione precedente di Windows che non include `ssh` installato, potete usare OpenSSH. Le istruzioni per l'installazione sono disponibili nella [documentazione di installazione di OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Dovreste connettervi al Pi e vi verrà richiesta la password.

    La possibilità di individuare i computer sulla rete usando `<hostname>.local` è stata aggiunta a Linux e Windows relativamente di recente. Se usate Linux o Windows e ricevete errori che indicano che non è stato possibile trovare il nome host, dovrete installare software aggiuntivo per abilitare la rete ZeroConf (chiamata anche Bonjour da Apple):

    1. Se usate Linux, installate Avahi con il comando seguente:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Se usate Windows, il modo più semplice per abilitare ZeroConf è installare [Bonjour Print Services per Windows](http://support.apple.com/kb/DL999). Potete anche installare [iTunes per Windows](https://www.apple.com/itunes/download/) per ottenere una versione più recente dell'utilità (che non è disponibile autonomamente).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Inserite la password impostata nelle Opzioni avanzate di Raspberry Pi Imager

#### Configurare il software sul Pi

Dopo esservi connessi al Pi, dovete assicurarvi che il sistema operativo sia aggiornato e installare varie librerie e strumenti che interagiscono con l'hardware Grove.

##### Attività - configurare il software sul Pi

Configurate il software installato sul Pi e installate le librerie Grove.

1. Dalla vostra `ssh` sessione, eseguite il comando seguente per aggiornare il Pi e poi riavviarlo:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Il Pi verrà aggiornato e riavviato. La `ssh` sessione terminerà al riavvio del Pi; attendete quindi circa 30 secondi e riconnettetevi.

1. Dalla `ssh` sessione riconnessa, eseguite i comandi seguenti per installare tutte le librerie necessarie per l'hardware Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Inizia installando Git e Pip, necessario per installare i pacchetti Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Riavviate il Pi eseguendo il comando seguente:

    ```sh
    sudo reboot
    ```

    La `ssh` sessione terminerà al riavvio del Pi. Non è necessario riconnettersi.

#### Configurare VS Code per l'accesso remoto

Dopo aver configurato il Pi, potete connettervi a esso usando Visual Studio Code (VS Code) dal vostro computer: è un editor di testo gratuito per sviluppatori che userete per scrivere in Python il codice del dispositivo.

##### Attività - configurare VS Code per l'accesso remoto

Installate il software richiesto e connettetevi da remoto al Pi.

1. Installate VS Code sul computer seguendo la [documentazione di VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Seguite le istruzioni nella [documentazione di VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) per installare i componenti necessari

1. Seguendo le stesse istruzioni, connettete VS Code al Pi

1. Una volta connessi, seguite le istruzioni per [gestire le estensioni](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) e installare l'estensione [Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) da remoto sul Pi

## Ciao mondo

Quando si inizia a usare un nuovo linguaggio di programmazione o una nuova tecnologia, è tradizione creare un'applicazione «Hello World», una piccola applicazione che mostra un testo come `"Hello World"` per verificare che tutti gli strumenti siano configurati correttamente.

L'app Hello World per il Pi verificherà che Python e Visual Studio Code siano installati correttamente.

Questa app si troverà in una cartella chiamata `nightlight`e verrà riutilizzata con codice diverso nelle parti successive di questo incarico per creare l'applicazione luce notturna.

### Attività - Hello World

Create l'app Hello World.

1. Avviate VS Code direttamente sul Pi oppure sul computer, connesso al Pi usando l'estensione Remote SSH

1. Avvia il terminale di VS Code selezionando *Terminale -> Nuovo terminale oppure premendo `` CTRL+` ``. Si aprirà nella `pi` directory home dell'utente.

1. Esegui i seguenti comandi per creare una directory per il codice e un file Python chiamato `app.py` all'interno di quella directory:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Apri questa cartella in VS Code selezionando *File -> Apri...* e selezionando la *nightlight* cartella, quindi seleziona **OK**

    ![La finestra di dialogo di apertura di VS Code che mostra la cartella nightlight](../../../../../translated_images/it/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Apri il file `app.py` dall'esplora risorse di VS Code e aggiungi il seguente codice:

    ```python
    print('Hello World!')
    ```

    La `print` funzione stampa nella console qualsiasi elemento le venga passato.

1. Dal terminale di VS Code, esegui quanto segue per avviare la tua app Python:

    ```sh
    python app.py
    ```

    > 💁 Potrebbe essere necessario chiamare esplicitamente `python3` per eseguire questo codice se hai Python 2 installato oltre a Python 3 (la versione più recente). Se hai installato Python2, chiamare `python` userà Python 2 invece di Python 3. Per impostazione predefinita, le versioni più recenti di Raspberry Pi OS hanno installato solo Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Puoi trovare questo codice nella cartella [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Il tuo programma 'Hello World' è stato eseguito correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->