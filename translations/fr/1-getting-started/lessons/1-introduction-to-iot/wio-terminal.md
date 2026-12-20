# Wio Terminal

Le [Wio Terminal de Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) est un microcontrôleur compatible Arduino, doté du Wi-Fi et de capteurs et actionneurs intégrés, ainsi que de ports permettant d’en ajouter d’autres à l’aide d’un écosystème matériel appelé [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Un Wio Terminal de Seeed Studios](../../../../../translated_images/fr/wio-terminal.b8299ee16587db9a.webp)

## Configuration

Pour utiliser votre Wio Terminal, vous devez installer des logiciels gratuits sur votre ordinateur. Vous devrez également mettre à jour le micrologiciel du Wio Terminal avant de pouvoir le connecter au Wi-Fi.

### Tâche - configuration

Installez les logiciels nécessaires et mettez à jour le micrologiciel.

1. Installez Visual Studio Code (VS Code). C’est l’éditeur que vous utiliserez pour écrire le code de votre appareil en C/C++. Consultez la [documentation de VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) pour savoir comment installer VS Code.

    > 💁 Un autre environnement de développement intégré populaire pour Arduino est [Arduino IDE](https://www.arduino.cc/en/software). Si vous connaissez déjà cet outil, vous pouvez l’utiliser à la place de VS Code et PlatformIO, mais les instructions des leçons sont basées sur VS Code.

1. Installez l’extension PlatformIO pour VS Code. Cette extension permet de programmer des microcontrôleurs en C/C++. Consultez la [documentation de l’extension PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) pour savoir comment installer cette extension dans VS Code. Pour fonctionner avec du code C et C++, cette extension dépend de l’extension Microsoft C/C++, et l’extension C/C++ est automatiquement installée lorsque vous installez PlatformIO.

1. Connectez votre Wio Terminal à votre ordinateur. Le Wio Terminal possède un port USB-C sur sa partie inférieure, qui doit être connecté à un port USB de votre ordinateur. Le Wio Terminal est fourni avec un câble USB-C vers USB-A, mais si votre ordinateur ne possède que des ports USB-C, vous aurez besoin d’un câble USB-C ou d’un adaptateur USB-A vers USB-C.

1. Suivez les instructions de la [documentation Wio Terminal Wiki WiFi Overview](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) pour configurer votre Wio Terminal et mettre à jour son micrologiciel.

## Hello World

Lorsqu’on débute avec un nouveau langage de programmation ou une nouvelle technologie, il est traditionnel de créer une application « Hello World » : une petite application qui affiche un texte tel que `"Hello World"` pour montrer que tous les outils sont correctement configurés.

L’application Hello World pour le Wio Terminal permettra de vérifier que Visual Studio Code est correctement installé avec PlatformIO et configuré pour le développement sur microcontrôleur.

### Créer un projet PlatformIO

La première étape consiste à créer un projet avec PlatformIO, configuré pour le Wio Terminal.

#### Tâche - créer un projet PlatformIO

Créez le projet PlatformIO.

1. Connectez le Wio Terminal à votre ordinateur

1. Lancez VS Code

1. L’icône PlatformIO se trouve dans la barre de menus latérale :

    ![L’option de menu PlatformIO](../../../../../translated_images/fr/vscode-platformio-menu.297be26b9733e5c4.webp)

    Sélectionnez cette option de menu, puis sélectionnez *PIO Home -> Open*

    ![L’option d’ouverture de PlatformIO](../../../../../translated_images/fr/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Dans l’écran d’accueil, sélectionnez le bouton **+ New Project** pour créer un projet

    ![Le bouton de création de projet](../../../../../translated_images/fr/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Configurez le projet dans l’assistant *Project Wizard*:

    1. Nommez votre projet `nightlight`

    1. Dans la liste déroulante *Board* saisissez `WIO` pour filtrer les cartes, puis sélectionnez *Seeeduino Wio Terminal*

    1. Laissez le champ *Framework* défini sur *Arduino*

    1. Laissez la case *Use default location* cochée, ou décochez-la et sélectionnez un emplacement pour votre projet

    1. Sélectionnez le bouton **Finish** pour terminer

    ![L’assistant de projet rempli](../../../../../translated_images/fr/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO téléchargera les composants nécessaires pour compiler du code pour le Wio Terminal et créera votre projet. Cela peut prendre quelques minutes.

### Explorer le projet PlatformIO

L’explorateur de VS Code affichera plusieurs fichiers et dossiers créés par l’assistant PlatformIO.

#### Dossiers

* `.pio` - ce dossier contient les données temporaires nécessaires à PlatformIO, telles que les bibliothèques ou le code compilé. Il est automatiquement recréé s’il est supprimé, et vous n’avez pas besoin de l’ajouter au suivi de versions si vous partagez votre projet sur des sites tels que GitHub.
* `.vscode` - ce dossier contient la configuration utilisée par PlatformIO et VS Code. Il est automatiquement recréé s’il est supprimé, et vous n’avez pas besoin de l’ajouter au suivi de versions si vous partagez votre projet sur des sites tels que GitHub.
* `include` - ce dossier est destiné aux fichiers d’en-tête externes nécessaires lors de l’ajout de bibliothèques à votre code. Vous n’utiliserez pas ce dossier dans ces leçons.
* `lib` - ce dossier est destiné aux bibliothèques externes que vous souhaitez appeler depuis votre code. Vous n’utiliserez pas ce dossier dans ces leçons.
* `src` - ce dossier contient le code source principal de votre application. Au départ, il contient un seul fichier : `main.cpp`.
* `test` - ce dossier est destiné aux tests unitaires de votre code

#### Fichiers

* `main.cpp` - ce fichier du dossier `src` contient le point d’entrée de votre application. Ouvrez ce fichier : il contient le code suivant :

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Au démarrage de l’appareil, le framework Arduino exécute une fois la fonction `setup` puis exécute la fonction `loop` à plusieurs reprises jusqu’à l’arrêt de l’appareil.

* `.gitignore` - ce fichier répertorie les fichiers et dossiers à ignorer lors de l’ajout de votre code au suivi de versions git, par exemple lors de son envoi vers un dépôt GitHub.

* `platformio.ini` - ce fichier contient la configuration de votre appareil et de votre application. Ouvrez ce fichier : il contient le code suivant :

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    La section `[env:seeed_wio_terminal]` contient la configuration du Wio Terminal. Vous pouvez avoir plusieurs sections `env` afin que votre code puisse être compilé pour plusieurs cartes.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` définit le matériel utilisé par le Wio Terminal (un microcontrôleur basé sur ATSAMD51)
  * `board = seeed_wio_terminal` définit le type de carte à microcontrôleur (le Wio Terminal)
  * `framework = arduino` indique que ce projet utilise le framework Arduino.

### Écrire l’application Hello World

Vous êtes maintenant prêt à écrire l’application Hello World.

#### Tâche - écrire l’application Hello World

Écrivez l’application Hello World.

1. Ouvrez le fichier `main.cpp` dans VS Code

1. Modifiez le code pour qu’il corresponde à ce qui suit :

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    La fonction `setup` initialise une connexion au port série : dans ce cas, le port USB utilisé pour connecter le Wio Terminal à votre ordinateur. Le paramètre `9600` correspond au [débit en bauds](https://wikipedia.org/wiki/Symbol_rate) (également appelé débit de symboles), ou à la vitesse d’envoi des données sur le port série en bits par seconde. Ce réglage signifie que 9 600 bits (des 0 et des 1) de données sont envoyés chaque seconde. La fonction attend ensuite que le port série soit prêt.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Placez votre Wio Terminal en mode téléversement. Vous devrez le faire chaque fois que vous téléverserez du nouveau code sur l’appareil :

    1. Abaissez rapidement deux fois l’interrupteur d’alimentation : il reviendra à chaque fois en position marche.

    1. Vérifiez la LED d’état bleue située à droite du port USB. Elle doit clignoter progressivement.
    
    [![Une vidéo montrant comment placer le Wio Terminal en mode téléversement](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Cliquez sur l’image ci-dessus pour voir une vidéo montrant comment procéder.

1. Compilez et téléversez le code sur le Wio Terminal

    1. Ouvrez la palette de commandes de VS Code

    1. Saisissez `PlatformIO Upload` pour rechercher l’option de téléversement, puis sélectionnez *PlatformIO: Upload*

        ![L’option de téléversement PlatformIO dans la palette de commandes](../../../../../translated_images/fr/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO compilera automatiquement le code si nécessaire avant de le téléverser.

    1. Le code sera compilé et téléversé sur le Wio Terminal

        > 💁 Si vous utilisez macOS, une notification *DISK NOT EJECTED PROPERLY* apparaîtra. Cela se produit parce que le Wio Terminal est monté comme lecteur pendant le processus de flashage, puis déconnecté lorsque le code compilé est écrit sur l’appareil. Vous pouvez ignorer cette notification.

    ⚠️ Si des erreurs indiquent que le port de téléversement n’est pas disponible, vérifiez d’abord que le Wio Terminal est connecté à votre ordinateur, qu’il est allumé à l’aide de l’interrupteur situé à gauche de l’écran et qu’il est en mode téléversement. Le voyant vert en bas doit être allumé et le voyant bleu doit clignoter progressivement. Si l’erreur persiste, abaissez à nouveau l’interrupteur marche/arrêt deux fois rapidement pour forcer le Wio Terminal à passer en mode téléversement, puis réessayez.

PlatformIO dispose d’un moniteur série qui permet de surveiller les données envoyées par le Wio Terminal via le câble USB. Il permet notamment de surveiller les données envoyées par la commande `Serial.println("Hello World");` .

1. Ouvrez la palette de commandes de VS Code

1. Saisissez `PlatformIO Serial` pour rechercher l’option de moniteur série, puis sélectionnez *PlatformIO: Serial Monitor*

    ![L’option de moniteur série PlatformIO dans la palette de commandes](../../../../../translated_images/fr/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Un nouveau terminal s’ouvrira et les données envoyées sur le port série y seront affichées en continu :

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` s’affichera dans le moniteur série toutes les 5 secondes.

> 💁 Vous trouverez ce code dans le dossier [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) correspondant.

😀 Votre programme « Hello World » fonctionne!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->