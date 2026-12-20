# Raspberry Pi

Le [Raspberry Pi](https://raspberrypi.org) est un ordinateur monocarte. Vous pouvez ajouter des capteurs et des actionneurs à l'aide d'un large éventail d'appareils et d'écosystèmes. Pour ces leçons, nous utiliserons un écosystème matériel appelé [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Vous programmerez votre Pi et accéderez aux capteurs Grove à l'aide de Python.

![Un Raspberry Pi 4](../../../../../translated_images/fr/raspberry-pi-4.fd4590d308c3d456.webp)

## Configuration

Si vous utilisez un Raspberry Pi comme matériel IoT, vous avez deux possibilités : suivre toutes ces leçons et programmer directement sur le Pi, ou vous connecter à distance à un Pi « sans écran » et programmer depuis votre ordinateur.

Avant de commencer, vous devez également connecter le Grove Base Hat à votre Pi.

### Tâche - configuration

Installez le Grove Base Hat sur votre Pi et configurez-le

1. Connectez le Grove Base Hat à votre Pi. Le connecteur du hat s'emboîte sur toutes les broches GPIO du Pi. Faites-le glisser jusqu'au bout des broches pour qu'il soit solidement installé sur la base. Il se place au-dessus du Pi et le recouvre.

    ![Installation du Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Décidez comment vous souhaitez programmer votre Pi, puis accédez à la section correspondante ci-dessous :

    * [Travailler directement sur votre Pi](#work-directly-on-your-pi)
    * [Accès à distance pour programmer le Pi](#remote-access-to-code-the-pi)

### Travailler directement sur votre Pi

Si vous souhaitez travailler directement sur votre Pi, vous pouvez utiliser la version de bureau de Raspberry Pi OS et installer tous les outils nécessaires.

#### Tâche - travailler directement sur votre Pi

Configurez votre Pi pour le développement.

1. Suivez les instructions du [guide de configuration du Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) pour configurer votre Pi, le connecter à un clavier, une/souris/et un écran, le connecter à votre réseau Wi-Fi ou Ethernet, puis mettre à jour le logiciel.

Pour programmer le Pi à l'aide des capteurs et actionneurs Grove, vous devrez installer un éditeur qui vous permettra d'écrire le code de l'appareil, ainsi que diverses bibliothèques et outils qui interagissent avec le matériel Grove.

1. Une fois que votre Pi a redémarré, lancez le Terminal en cliquant sur l'icône **Terminal** dans la barre de menus supérieure, ou choisissez *Menu -> Accessoires -> Terminal*

1. Exécutez la commande suivante pour vérifier que le système d'exploitation et les logiciels installés sont à jour :

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Exécutez les commandes suivantes pour installer toutes les bibliothèques nécessaires au matériel Grove :

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Cette étape commence par l'installation de Git, ainsi que de Pip, qui permet d'installer des packages Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Redémarrez le Pi à l'aide du menu ou en exécutant la commande suivante dans le Terminal :

    ```sh
    sudo reboot
    ```

1. Une fois que le Pi a redémarré, relancez le Terminal et exécutez la commande suivante pour installer [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - l'éditeur que vous utiliserez pour écrire le code de votre appareil en Python.

    ```sh
    sudo apt install code
    ```

    Une fois installé, VS Code sera accessible depuis le menu supérieur.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Installez Pylance. Il s'agit d'une extension de VS Code qui fournit la prise en charge du langage Python. Consultez la [documentation de l'extension Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) pour savoir comment installer cette extension dans VS Code.

### Accès à distance pour programmer le Pi

Au lieu de programmer directement sur le Pi, vous pouvez le faire fonctionner en mode « sans écran », c'est-à-dire sans clavier ni/souris/ni écran, puis le configurer et le programmer depuis votre ordinateur à l'aide de Visual Studio Code.

#### Configurer Pi OS

Pour programmer à distance, Pi OS doit être installé sur une carte SD.

##### Tâche - configurer Pi OS

Configurez Pi OS en mode sans écran.

1. Téléchargez **Raspberry Pi Imager** depuis la [page du logiciel Raspberry Pi OS](https://www.raspberrypi.org/software/) et installez-le

1. Insérez une carte SD dans votre ordinateur, en utilisant un adaptateur si nécessaire

1. Lancez Raspberry Pi Imager

1. Dans Raspberry Pi Imager, sélectionnez le bouton **CHOOSE OS** puis sélectionnez *Raspberry Pi OS (Other)*, puis *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager avec Raspberry Pi OS Lite sélectionné](../../../../../translated_images/fr/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite est une version de Raspberry Pi OS qui ne dispose pas d'interface de bureau ni d'outils basés sur une interface graphique. Ceux-ci ne sont pas nécessaires pour un Pi sans écran ; leur absence réduit la taille de l'installation et accélère le démarrage.

1. Sélectionnez le bouton **CHOOSE STORAGE** puis sélectionnez votre carte SD

1. Ouvrez les **Options avancées** en appuyant sur `Ctrl+Shift+X`. Ces options permettent de préconfigurer Raspberry Pi OS avant son écriture sur la carte SD.

    1. Cochez la case **Enable SSH** et définissez un mot de passe pour l' `pi` utilisateur. Ce mot de passe vous servira à vous connecter au Pi par la suite.

    1. Si vous prévoyez de vous connecter au Pi par Wi-Fi, cochez la case **Configure WiFi** et saisissez le SSID et le mot de passe de votre Wi-Fi, puis sélectionnez votre pays. Vous n'avez pas besoin de le faire si vous utilisez un câble Ethernet. Assurez-vous que le réseau auquel vous vous connectez est le même que celui de votre ordinateur.

    1. Cochez la case **Set locale settings** et définissez votre pays et votre fuseau horaire

    1. Sélectionnez le bouton **SAVE** bouton

1. Sélectionnez le bouton **WRITE** pour écrire le système d'exploitation sur la carte SD. Si vous utilisez macOS, vous serez invité à saisir votre mot de passe, car l'outil sous-jacent qui écrit les images disque nécessite des privilèges élevés.

Le système d'exploitation sera écrit sur la carte SD. Une fois l'opération terminée, le système d'exploitation éjectera la carte et vous en avertira. Retirez la carte SD de votre ordinateur, insérez-la dans le Pi, mettez le Pi sous tension et attendez environ 2 minutes qu'il démarre correctement.

#### Se connecter au Pi

L'étape suivante consiste à accéder au Pi à distance. Vous pouvez le faire à l'aide de `ssh`, qui est disponible sur macOS, Linux et les versions récentes de Windows.

##### Tâche - se connecter au Pi

Accédez au Pi à distance.

1. Ouvrez un Terminal ou une invite de commandes, puis saisissez la commande suivante pour vous connecter au Pi :

    ```sh
    ssh pi@raspberrypi.local
    ```

    Si vous utilisez une ancienne version de Windows sur laquelle `ssh` n'est pas installé, vous pouvez utiliser OpenSSH. Vous trouverez les instructions d'installation dans la [documentation d'installation d'OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. La connexion au Pi devrait s'établir et vous serez invité à saisir le mot de passe.

    La possibilité de détecter des ordinateurs sur votre réseau à l'aide de `<hostname>.local` est relativement récente sous Linux et Windows. Si vous utilisez Linux ou Windows et que des erreurs indiquent que le nom d'hôte est introuvable, vous devrez installer un logiciel supplémentaire pour activer la mise en réseau ZeroConf (également appelée Bonjour par Apple):

    1. Si vous utilisez Linux, installez Avahi à l'aide de la commande suivante :

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Si vous utilisez Windows, le moyen le plus simple d'activer ZeroConf consiste à installer [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Vous pouvez également installer [iTunes for Windows](https://www.apple.com/itunes/download/) pour obtenir une version plus récente de l'utilitaire (qui n'est pas disponible séparément).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Saisissez le mot de passe que vous avez défini dans les options avancées de Raspberry Pi Imager

#### Configurer les logiciels sur le Pi

Une fois connecté au Pi, vous devez vérifier que le système d'exploitation est à jour et installer diverses bibliothèques et divers outils qui interagissent avec le matériel Grove.

##### Tâche - configurer les logiciels sur le Pi

Configurez les logiciels installés sur le Pi et installez les bibliothèques Grove.

1. Depuis votre session `ssh` , exécutez la commande suivante pour mettre à jour le Pi, puis le redémarrer :

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Le Pi sera mis à jour et redémarrera. La session `ssh` se terminera au redémarrage du Pi. Attendez donc environ 30 secondes, puis reconnectez-vous.

1. Depuis la session `ssh` reconnectée, exécutez les commandes suivantes pour installer toutes les bibliothèques nécessaires au matériel Grove :

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Cette étape commence par l'installation de Git, ainsi que de Pip, qui permet d'installer des packages Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Redémarrez le Pi en exécutant la commande suivante :

    ```sh
    sudo reboot
    ```

    La session `ssh` se terminera au redémarrage du Pi. Il n'est pas nécessaire de vous reconnecter.

#### Configurer VS Code pour l'accès à distance

Une fois le Pi configuré, vous pouvez vous y connecter à l'aide de Visual Studio Code (VS Code) depuis votre ordinateur. Cet éditeur de texte gratuit destiné aux développeurs vous servira à écrire le code de votre appareil en Python.

##### Tâche - configurer VS Code pour l'accès à distance

Installez les logiciels nécessaires et connectez-vous à distance à votre Pi.

1. Installez VS Code sur votre ordinateur en suivant la [documentation de VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Suivez les instructions de la [documentation VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) pour installer les composants nécessaires

1. En suivant les mêmes instructions, connectez VS Code au Pi

1. Une fois la connexion établie, suivez les instructions de [gestion des extensions](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) pour installer l' [extension Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) à distance sur le Pi

## Bonjour le monde

Lorsqu'on découvre un nouveau langage de programmation ou une nouvelle technologie, il est de tradition de créer une application « Hello World » : une petite application qui affiche un texte tel que `"Hello World"` pour vérifier que tous les outils sont correctement configurés.

L'application Hello World pour le Pi vous permettra de vérifier que Python et Visual Studio Code sont correctement installés.

Cette application se trouvera dans un dossier appelé `nightlight`, qui sera réutilisé avec différents codes dans les prochaines étapes de ce devoir pour créer l'application de veilleuse.

### Tâche - Hello World

Créez l'application Hello World.

1. Lancez VS Code, directement sur le Pi ou sur votre ordinateur connecté au Pi à l'aide de l'extension Remote SSH

1. Lancez le terminal de VS Code en sélectionnant *Terminal -> Nouveau terminal, ou en appuyant sur `` CTRL+` ``. Il s’ouvrira dans le `pi` répertoire personnel de l’utilisateur.

1. Exécutez les commandes suivantes pour créer un répertoire pour votre code et créer un fichier Python appelé `app.py` dans ce répertoire :

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Ouvrez ce dossier dans VS Code en sélectionnant *Fichier -> Ouvrir...* et en sélectionnant le *nightlight* dossier, puis sélectionnez **OK**

    ![La boîte de dialogue d’ouverture de VS Code affichant le dossier nightlight](../../../../../translated_images/fr/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Ouvrez le `app.py` fichier dans l’explorateur de VS Code et ajoutez le code suivant :

    ```python
    print('Hello World!')
    ```

    La `print` fonction affiche dans la console tout ce qui lui est transmis.

1. Dans le terminal de VS Code, exécutez la commande suivante pour lancer votre application Python :

    ```sh
    python app.py
    ```

    > 💁 Vous devrez peut-être appeler explicitement `python3` pour exécuter ce code si Python 2 est installé en plus de Python 3 (la dernière version). Si Python 2 est installé, appeler `python` utilisera Python 2 au lieu de Python 3. Par défaut, les versions les plus récentes de Raspberry Pi OS ont uniquement Python 3 installé.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Vous trouverez ce code dans le [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) dossier.

😀 Votre programme « Hello World » a été exécuté avec succès!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->