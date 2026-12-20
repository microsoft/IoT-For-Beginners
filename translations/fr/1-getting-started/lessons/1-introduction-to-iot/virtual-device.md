# Ordinateur monocarte virtuel

Au lieu d’acheter un appareil IoT ainsi que des capteurs et des actionneurs, vous pouvez utiliser votre ordinateur pour simuler du matériel IoT. Le [projet CounterFit](https://github.com/CounterFit-IoT/CounterFit) vous permet d’exécuter localement une application qui simule du matériel IoT, comme des capteurs et des actionneurs, et d’accéder aux capteurs et aux actionneurs depuis du code Python local, écrit de la même manière que celui que vous écririez sur un Raspberry Pi avec du matériel physique.

## Configuration

Pour utiliser CounterFit, vous devrez installer des logiciels gratuits sur votre ordinateur.

### Tâche

Installez les logiciels requis.

1. Installez Python. Consultez la [page de téléchargement de Python](https://www.python.org/downloads/) pour savoir comment installer la dernière version de Python.

1. Installez Visual Studio Code (VS Code). C’est l’éditeur que vous utiliserez pour écrire en Python le code de votre appareil virtuel. Consultez la [documentation de VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) pour savoir comment installer VS Code.

    > 💁 Vous pouvez utiliser l’IDE ou l’éditeur Python de votre choix pour ces leçons si vous avez un outil de prédilection, mais les instructions des leçons seront basées sur l’utilisation de VS Code.

1. Installez l’extension Pylance de VS Code. Cette extension de VS Code fournit la prise en charge du langage Python. Consultez la [documentation de l’extension Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) pour savoir comment installer cette extension dans VS Code.

Les instructions pour installer et configurer l’application CounterFit vous seront données au moment opportun dans les consignes du devoir, car elle est installée pour chaque projet.

## Hello World

Lorsque l’on découvre un nouveau langage de programmation ou une nouvelle technologie, il est traditionnel de créer une application « Hello World » — une petite application qui affiche un texte tel que `"Hello World"` pour montrer que tous les outils sont correctement configurés.

L’application Hello World pour le matériel IoT virtuel vous permettra de vérifier que Python et Visual Studio Code sont correctement installés. Elle se connectera également à CounterFit pour les capteurs et les actionneurs IoT virtuels. Elle n’utilisera aucun matériel ; elle se connectera simplement pour vérifier que tout fonctionne.

Cette application se trouvera dans un dossier nommé `nightlight`, et sera réutilisée avec du code différent dans les parties suivantes de ce devoir afin de créer l’application veilleuse.

### Configurer un environnement virtuel Python

L’une des fonctionnalités les plus puissantes de Python est la possibilité d’installer des [paquets Pip](https://pypi.org) — il s’agit de paquets de code écrits par d’autres personnes et publiés sur Internet. Vous pouvez installer un paquet Pip sur votre ordinateur à l’aide d’une seule commande, puis l’utiliser dans votre code. Vous utiliserez Pip pour installer un paquet permettant de communiquer avec CounterFit.

Par défaut, lorsqu’un paquet est installé, il est disponible partout sur votre ordinateur. Cela peut entraîner des problèmes de versions de paquets — par exemple, une application peut dépendre d’une version d’un paquet qui cesse de fonctionner après l’installation d’une nouvelle version pour une autre application. Pour contourner ce problème, vous pouvez utiliser un [environnement virtuel Python](https://docs.python.org/3/library/venv.html), c’est-à-dire une copie de Python dans un dossier dédié. Lorsque vous installez des paquets Pip, ils sont installés uniquement dans ce dossier.

> 💁 Si vous utilisez un Raspberry Pi, vous n’avez pas configuré d’environnement virtuel sur cet appareil pour gérer les paquets Pip. Vous utilisez plutôt des paquets globaux, car les paquets Grove sont installés globalement par le script d’installation.

#### Tâche - configurer un environnement virtuel Python

Configurez un environnement virtuel Python et installez les paquets Pip pour CounterFit.

1. Dans votre terminal ou votre ligne de commande, exécutez la commande suivante à l’emplacement de votre choix pour créer un nouveau répertoire et y accéder :

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Exécutez ensuite la commande suivante pour créer un environnement virtuel dans le dossier `.venv` dossier

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Vous devez appeler explicitement `python3` pour créer l’environnement virtuel, au cas où Python 2 serait installé en plus de Python 3 (la dernière version). Si Python 2 est installé, appeler `python` utilisera Python 2 au lieu de Python 3

1. Activez l’environnement virtuel :

    * Sous Windows :
        * Si vous utilisez l’invite de commandes, ou l’invite de commandes dans Windows Terminal, exécutez :

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Si vous utilisez PowerShell, exécutez :

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Si vous obtenez une erreur indiquant que l’exécution de scripts est désactivée sur ce système, vous devrez autoriser l’exécution de scripts en définissant une stratégie d’exécution appropriée. Pour ce faire, lancez PowerShell en tant qu’administrateur, puis exécutez la commande suivante :

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Saisissez `Y` lorsque vous êtes invité à confirmer. Relancez ensuite PowerShell et réessayez.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Ces commandes doivent être exécutées depuis le même emplacement que celui où vous avez exécuté la commande de création de l’environnement virtuel. Vous n’aurez jamais besoin d’accéder au dossier `.venv` , vous devez toujours exécuter la commande d’activation ainsi que les commandes d’installation de paquets ou d’exécution du code depuis le dossier où vous avez créé l’environnement virtuel.

1. Une fois l’environnement virtuel activé, la commande `python` par défaut exécutera la version de Python utilisée pour créer l’environnement virtuel. Exécutez la commande suivante pour afficher la version :

    ```sh
    python --version
    ```

    Le résultat devrait contenir ce qui suit :

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Votre version de Python peut être différente ; tant qu’il s’agit de la version 3.6 ou d’une version ultérieure, tout va bien. Sinon, supprimez ce dossier, installez une version plus récente de Python et réessayez.

1. Exécutez les commandes suivantes pour installer les paquets Pip de CounterFit. Ces paquets comprennent l’application CounterFit principale ainsi que des interfaces de compatibilité pour le matériel Grove. Ces interfaces vous permettent d’écrire du code comme si vous programmiez avec des capteurs et des actionneurs physiques de l’écosystème Grove, mais connectés à des appareils IoT virtuels.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Ces paquets Pip seront installés uniquement dans l’environnement virtuel et ne seront pas disponibles en dehors de celui-ci.

### Écrire le code

Une fois l’environnement virtuel Python prêt, vous pouvez écrire le code de l’application « Hello World ».

#### Tâche - écrire le code

Créez une application Python qui affiche `"Hello World"` dans la console.

1. Dans votre terminal ou votre ligne de commande, exécutez la commande suivante dans l’environnement virtuel pour créer un fichier Python nommé `app.py`:

    * Sous Windows, exécutez :

        ```cmd
        type nul > app.py
        ```

    * Sous macOS ou Linux, exécutez :

        ```cmd
        touch app.py
        ```

1. Ouvrez le dossier actuel dans VS Code :

    ```sh
    code .
    ```

    > 💁 Si votre terminal affiche `command not found` sur macOS, cela signifie que VS Code n’a pas été ajouté à votre PATH. Vous pouvez ajouter VS Code à votre PATH en suivant les instructions de la section [Lancement depuis la ligne de commande de la documentation de VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) puis exécutez la commande. Sous Windows et Linux, VS Code est ajouté à votre PATH par défaut.

1. Lorsque VS Code démarre, il active l’environnement virtuel Python. L’environnement virtuel sélectionné apparaît dans la barre d’état en bas :

    ![VS Code affichant l’environnement virtuel sélectionné](../../../../../translated_images/fr/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Si le terminal de VS Code est déjà ouvert au démarrage de VS Code, l’environnement virtuel n’y sera pas activé. Le plus simple est de fermer le terminal à l’aide du bouton **Fermer l’instance de terminal active** :

    ![Bouton « Fermer l’instance de terminal active » de VS Code](../../../../../translated_images/fr/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Vous pouvez vérifier si l’environnement virtuel est activé dans le terminal : son nom apparaît comme préfixe dans l’invite de commande. Par exemple, vous pourriez voir :

    ```sh
    (.venv) ➜  nightlight
    ```

    Si `.venv` n’apparaît pas comme préfixe dans l’invite de commande, l’environnement virtuel n’est pas actif dans le terminal.

1. Ouvrez un nouveau terminal VS Code en sélectionnant *Terminal -> Nouveau terminal, ou en appuyant sur `` CTRL+` ``. Le nouvel terminal chargera l’environnement virtuel et la commande pour l’activer apparaîtra dans le terminal. Le nom de l’environnement virtuel apparaîtra également dans l’invite de commande (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Ouvrez le fichier `app.py` dans l’explorateur de VS Code et ajoutez le code suivant :

    ```python
    print('Hello World!')
    ```

    La fonction `print` affiche dans la console tout ce qui lui est transmis.

1. Dans le terminal de VS Code, exécutez la commande suivante pour lancer votre application Python :

    ```sh
    python app.py
    ```

    Le résultat suivant s’affichera :

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Votre programme « Hello World » a réussi!

### Connecter le « matériel »

Pour la deuxième étape de « Hello World », vous allez lancer l’application CounterFit et y connecter votre code. C’est l’équivalent virtuel du branchement d’un matériel IoT à un kit de développement.

#### Tâche - connecter le « matériel »

1. Dans le terminal de VS Code, lancez l’application CounterFit à l’aide de la commande suivante :

    ```sh
    counterfit
    ```

    L’application démarrera et s’ouvrira dans votre navigateur Web :

    ![The Counter Fit app running in a browser](../../../../../translated_images/fr/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Ajoutez le code suivant au début de `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Ce code importe la classe `CounterFitConnection` du module `counterfit_connection` , qui provient du paquet Pip `counterfit-connection` que vous avez installé précédemment. Il établit ensuite une connexion à l’application CounterFit exécutée sur `127.0.0.1`, une adresse IP que vous pouvez toujours utiliser pour accéder à votre ordinateur local (souvent appelé *localhost*), sur le port 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Vous devrez ouvrir un nouveau terminal VS Code en sélectionnant le bouton **Créer un nouveau terminal intégré** . Vous devez le faire car l’application CounterFit s’exécute dans le terminal actuel.

    ![Bouton « Créer un nouveau terminal intégré » de VS Code](../../../../../translated_images/fr/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Dans ce nouveau terminal, exécutez le fichier `app.py` comme précédemment. L’état de CounterFit passera à **Connecté** et la LED s’allumera.

    ![CounterFit affiché comme connecté](../../../../../translated_images/fr/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Vous trouverez ce code dans le dossier [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Votre connexion au matériel a réussi!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->