# Connecter votre appareil à Internet

![Une sketchnote présentant cette leçon](../../../../../translated_images/fr/lesson-4.7344e074ea68fa54.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette leçon a été présentée dans le cadre de la [série Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) du [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). La leçon a été présentée en deux vidéos : une leçon d’une heure, puis une séance de questions-réponses d’une heure consacrée à approfondir certains éléments de la leçon et à répondre aux questions.

[![Leçon 4 : Connecter votre appareil à Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Leçon 4 : Connecter votre appareil à Internet - séance de questions-réponses](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Cliquez sur les images ci-dessus pour regarder les vidéos

## Quiz préalable à la leçon

[Quiz préalable à la leçon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Introduction

Le **I** dans IoT signifie **Internet** — la connectivité au cloud et les services qui rendent possibles de nombreuses fonctionnalités des appareils IoT, qu’il s’agisse de recueillir des mesures provenant des capteurs connectés à l’appareil ou d’envoyer des messages pour contrôler les actionneurs. Les appareils IoT se connectent généralement à un seul service IoT cloud à l’aide d’un protocole de communication standard. Ce service est relié au reste de votre application IoT : des services d’IA pour prendre des décisions pertinentes à partir de vos données aux applications web de contrôle ou de création de rapports.

> 🎓 Les données recueillies par des capteurs et envoyées dans le cloud sont appelées télémétrie.

Les appareils IoT peuvent recevoir des messages du cloud. Ces messages contiennent souvent des commandes, c’est-à-dire des instructions pour effectuer une action, soit en interne (comme redémarrer ou mettre à jour le microprogramme), soit à l’aide d’un actionneur (comme allumer une lumière).

Cette leçon présente quelques protocoles de communication que les appareils IoT peuvent utiliser pour se connecter au cloud, ainsi que les types de données qu’ils peuvent envoyer ou recevoir. Vous pourrez également les mettre tous les deux en pratique en ajoutant le contrôle par Internet à votre veilleuse et en déplaçant la logique de commande de la LED dans du code « serveur » exécuté localement.

Dans cette leçon, nous aborderons :

* [Protocoles de communication](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Télémétrie](#telemetry)
* [Commandes](#commands)

## Protocoles de communication

Il existe plusieurs protocoles de communication populaires que les appareils IoT utilisent pour communiquer avec Internet. Les plus populaires reposent sur la messagerie de type publication/abonnement via une sorte de courtier. Les appareils IoT se connectent au courtier, publient la télémétrie et s’abonnent aux commandes. Les services cloud se connectent également au courtier, s’abonnent à tous les messages de télémétrie et publient des commandes destinées à des appareils spécifiques ou à des groupes d’appareils.

![Les appareils IoT se connectent à un courtier, publient la télémétrie et s’abonnent aux commandes. Les services cloud se connectent au courtier, s’abonnent à toute la télémétrie et envoient des commandes à des appareils spécifiques.](../../../../../translated_images/fr/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT est le protocole de communication le plus populaire pour les appareils IoT et il est abordé dans cette leçon. Les autres protocoles comprennent AMQP et HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) est un protocole de messagerie léger, ouvert et standardisé, qui permet d’envoyer des messages entre appareils. Il a été conçu en 1999 pour surveiller des oléoducs, puis publié comme norme ouverte par IBM 15 ans plus tard.

MQTT repose sur un courtier unique et plusieurs clients. Tous les clients se connectent au courtier, qui achemine les messages aux clients concernés. Les messages sont acheminés à l’aide de sujets nommés plutôt qu’envoyés directement à un client donné. Un client peut publier sur un sujet, et tous les clients abonnés à ce sujet reçoivent le message.

![Un appareil IoT publie la télémétrie sur le /sujet de télémétrie, et le service cloud s’abonne à ce sujet](../../../../../translated_images/fr/mqtt.cbf7f21d9adc3e17.webp)

✅ Faites quelques recherches. Si vous avez beaucoup d’appareils IoT, comment pouvez-vous vous assurer que votre courtier MQTT peut gérer tous les messages ?

### Connecter votre appareil IoT à MQTT

La première étape pour ajouter le contrôle par Internet à votre veilleuse consiste à la connecter à un courtier MQTT.

#### Tâche

Connectez votre appareil à un courtier MQTT.

Dans cette partie de la leçon, vous allez connecter votre veilleuse IoT à Internet afin de pouvoir la contrôler à distance. Plus tard dans cette leçon, votre appareil IoT enverra un message de télémétrie contenant le niveau de luminosité via MQTT à un courtier MQTT public. Ce message sera récupéré par du code serveur que vous écrirez. Ce code vérifiera le niveau de luminosité et renverra un message de commande à l’appareil pour lui indiquer d’allumer ou d’éteindre la LED.

Dans le monde réel, un tel système pourrait servir à recueillir des données provenant de plusieurs capteurs de luminosité avant de décider d’allumer des lumières dans un lieu qui en compte beaucoup, comme un stade. Cela pourrait éviter d’allumer les lumières si un seul capteur était couvert par des nuages ou par un oiseau, tandis que les autres capteurs détecteraient une luminosité suffisante.

✅ Dans quelles autres situations faudrait-il évaluer les données de plusieurs capteurs avant d’envoyer des commandes ?

Plutôt que de vous compliquer la tâche en configurant un courtier MQTT dans le cadre de cet exercice, vous pouvez utiliser un serveur de test public exécutant [Eclipse Mosquitto](https://www.mosquitto.org), un courtier MQTT open source. Ce courtier de test est accessible publiquement à l’adresse [test.mosquitto.org](https://test.mosquitto.org)et ne nécessite pas la création d’un compte, ce qui en fait un excellent outil pour tester les clients et les serveurs MQTT.

> 💁 Ce courtier de test est public et non sécurisé. N’importe qui pourrait écouter ce que vous publiez ; il ne faut donc pas l’utiliser avec des données qui doivent rester privées

![Organigramme de l’exercice montrant la lecture et la vérification des niveaux de luminosité, ainsi que le contrôle de la LED](../../../../../translated_images/fr/assignment-1-internet-flow.3256feab5f052fd2.webp)

Suivez l’étape correspondante ci-dessous pour connecter votre appareil au courtier MQTT :

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Ordinateur monocarte - Raspberry Pi/Appareil IoT virtuel](single-board-computer-mqtt.md)

### Approfondir MQTT

Les sujets peuvent être organisés de façon hiérarchique, et les clients peuvent s’abonner à différents niveaux de cette hiérarchie à l’aide de caractères génériques. Par exemple, vous pouvez envoyer les messages de télémétrie de température au `/telemetry/temperature` sujet et les messages d’humidité au `/telemetry/humidity` sujet, puis vous abonner au sujet `/telemetry/*` dans votre application cloud pour recevoir les messages de télémétrie de température et d’humidité.

Les messages peuvent être envoyés avec un niveau de qualité de service (QoS), qui détermine le degré de garantie de réception du message.

* Au plus une fois : le message est envoyé une seule fois, et le client comme le courtier ne prennent aucune mesure supplémentaire pour confirmer sa réception (envoi sans confirmation).
* Au moins une fois : l’expéditeur réessaie plusieurs fois d’envoyer le message jusqu’à ce qu’il reçoive une confirmation (livraison confirmée).
* Exactement une fois : l’expéditeur et le destinataire effectuent une négociation en deux étapes pour garantir qu’un seul exemplaire du message est reçu (livraison garantie).

✅ Dans quelles situations faudrait-il garantir la livraison d’un message plutôt que de l’envoyer sans confirmation ?

Bien que le nom signifie Message Queueing (les initiales de MQTT), le protocole ne prend pas réellement en charge les files d’attente de messages. Ainsi, si un client se déconnecte puis se reconnecte, il ne recevra pas les messages envoyés pendant sa déconnexion, à l’exception de ceux qu’il avait déjà commencé à traiter à l’aide du mécanisme QoS. Les messages peuvent être marqués comme conservés. Si c’est le cas, le courtier MQTT stocke le dernier message envoyé sur un sujet avec ce marqueur et l’envoie aux clients qui s’abonnent ensuite au sujet. Ainsi, les clients reçoivent toujours le dernier message.

MQTT prend également en charge une fonction de maintien de connexion qui vérifie si la connexion est toujours active pendant les longues périodes sans échange de messages.

> 🦟 [Mosquitto de la Fondation Eclipse](https://mosquitto.org) propose un courtier MQTT gratuit que vous pouvez exécuter vous-même pour expérimenter avec MQTT, ainsi qu’un courtier MQTT public pour tester votre code, hébergé à l’adresse [test.mosquitto.org](https://test.mosquitto.org).

Les connexions MQTT peuvent être publiques et ouvertes, ou chiffrées et sécurisées au moyen de noms d’utilisateur et de mots de passe, ou de certificats.

> 💁 MQTT communique via TCP/IP, le même protocole réseau sous-jacent que HTTP, mais sur un port différent. Vous pouvez également utiliser MQTT sur des WebSockets pour communiquer avec des applications web exécutées dans un navigateur, ou lorsque des pare-feu ou d’autres règles réseau bloquent les connexions MQTT standard.

## Télémétrie

Le mot télémétrie vient de racines grecques qui signifient « mesurer à distance ». La télémétrie consiste à recueillir des données de capteurs et à les envoyer dans le cloud.

> 💁 L’un des premiers appareils de télémétrie a été inventé en France en 1874. Il transmettait en temps réel à Paris des données météorologiques et l’épaisseur de la neige au mont Blanc. Il utilisait des fils physiques, car les technologies sans fil n’existaient pas encore.

Revenons à l’exemple du thermostat intelligent de la leçon 1.

![Un thermostat connecté à Internet utilisant plusieurs capteurs dans différentes pièces](../../../../../translated_images/fr/telemetry.21e5d8b97649d2eb.webp)

Le thermostat est équipé de capteurs de température qui recueillent des données de télémétrie. Il posséderait probablement un capteur de température intégré et pourrait se connecter à plusieurs capteurs de température externes via un protocole sans fil tel que [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Voici un exemple de données de télémétrie qu’il pourrait envoyer :

| Nom | Valeur | Description |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Température mesurée par le capteur de température intégré au thermostat |
| `livingroom_temperature` | 19 °C | Température mesurée par un capteur de température distant nommé `livingroom` pour indiquer la pièce où il se trouve |
| `bedroom_temperature` | 21 °C | Température mesurée par un capteur de température distant nommé `bedroom` pour indiquer la pièce où il se trouve |

Le service cloud peut ensuite utiliser ces données de télémétrie pour décider des commandes à envoyer afin de contrôler le chauffage.

### Envoyer la télémétrie depuis votre appareil IoT

L’étape suivante pour ajouter le contrôle par Internet à votre veilleuse consiste à envoyer les données de télémétrie sur le niveau de luminosité au courtier MQTT, sur un sujet de télémétrie.

#### Tâche - envoyer la télémétrie depuis votre appareil IoT

Envoyez les données de télémétrie sur le niveau de luminosité au courtier MQTT.

Les données sont envoyées au format JSON — abréviation de JavaScript Object Notation —, une norme d’encodage des données textuelles sous forme de paires clé/valeur.

✅ Si vous ne connaissez pas encore JSON, vous pouvez en apprendre davantage dans la documentation de [JSON.org](https://www.json.org/).

Suivez l’étape correspondante ci-dessous pour envoyer la télémétrie de votre appareil au courtier MQTT :

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Ordinateur monocarte - Raspberry Pi/Appareil IoT virtuel](single-board-computer-telemetry.md)

### Recevoir la télémétrie du courtier MQTT

Il ne sert à rien d’envoyer de la télémétrie si personne ne la reçoit. Les données de télémétrie sur le niveau de luminosité doivent être écoutées afin de pouvoir être traitées. Ce code « serveur » est le type de code que vous déploierez sur un service cloud dans le cadre d’une application IoT plus vaste ; ici, vous allez toutefois l’exécuter localement sur votre ordinateur (ou sur votre Pi si vous y programmez directement). Le code serveur est constitué d’une application Python qui écoute les messages MQTT contenant les niveaux de luminosité. Plus tard dans cette leçon, vous lui ferez envoyer en réponse un message de commande indiquant d’allumer ou d’éteindre la LED.

✅ Faites quelques recherches : que deviennent les messages MQTT lorsqu’il n’y a aucun récepteur ?

#### Installer Python et VS Code

Si Python et VS Code ne sont pas installés sur votre ordinateur, vous devrez les installer tous les deux pour programmer le serveur. Si vous utilisez un appareil IoT virtuel ou travaillez sur votre Raspberry Pi, vous pouvez ignorer cette étape, car ils devraient déjà être installés et configurés.

##### Tâche - installer Python et VS Code

Installez Python et VS Code.

1. Installez Python. Consultez la [page de téléchargement de Python](https://www.python.org/downloads/) pour savoir comment installer la dernière version de Python.

1. Installez Visual Studio Code (VS Code). C’est l’éditeur que vous utiliserez pour écrire le code Python de votre appareil virtuel. Consultez la [documentation de VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) pour savoir comment installer VS Code.

    > 💁 Vous pouvez utiliser l’environnement de développement intégré ou l’éditeur Python de votre choix si vous avez une préférence. Toutefois, les instructions des leçons sont basées sur VS Code.

1. Installez l’extension Pylance pour VS Code. Cette extension fournit la prise en charge du langage Python dans VS Code. Consultez la [documentation de l’extension Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) pour savoir comment installer cette extension dans VS Code.

#### Configurer un environnement virtuel Python

L’une des fonctionnalités puissantes de Python est la possibilité d’installer des [paquets pip](https://pypi.org) — des paquets de code écrits par d’autres personnes et publiés sur Internet. Vous pouvez installer un paquet pip sur votre ordinateur à l’aide d’une seule commande, puis l’utiliser dans votre code. Vous utiliserez pip pour installer un paquet permettant de communiquer via MQTT.

Par défaut, lorsqu’un package est installé, il est disponible partout sur votre ordinateur, ce qui peut entraîner des problèmes de versions de packages : par exemple, une application peut dépendre d’une version d’un package qui cesse de fonctionner lorsque vous installez une nouvelle version pour une autre application. Pour contourner ce problème, vous pouvez utiliser un [environnement virtuel Python](https://docs.python.org/3/library/venv.html), c’est-à-dire une copie de Python dans un dossier dédié. Lorsque vous installez des packages pip, ils ne sont installés que dans ce dossier.

##### Tâche - configurer un environnement virtuel Python

Configurez un environnement virtuel Python et installez les packages pip MQTT.

1. Dans votre terminal ou votre ligne de commande, exécutez la commande suivante à l’emplacement de votre choix pour créer et ouvrir un nouveau répertoire :

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Exécutez ensuite la commande suivante pour créer un environnement virtuel dans le dossier `.venv` dossier

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Vous devez appeler explicitement `python3` pour créer l’environnement virtuel, au cas où Python 2 serait également installé sur votre système, en plus de Python 3 (la dernière version). Si Python 2 est installé, appeler `python` utilisera Python 2 au lieu de Python 3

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

    * Sous macOS ou Linux, exécutez :

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Ces commandes doivent être exécutées depuis le même emplacement que celui où vous avez exécuté la commande de création de l’environnement virtuel. Vous n’aurez jamais besoin d’ouvrir le dossier `.venv` , vous devez toujours exécuter la commande d’activation, ainsi que les commandes d’installation des packages ou d’exécution du code, depuis le dossier dans lequel vous vous trouviez lors de la création de l’environnement virtuel.

1. Une fois l’environnement virtuel activé, la `python` commande par défaut exécutera la version de Python qui a servi à créer l’environnement virtuel. Exécutez la commande suivante pour afficher la version :

    ```sh
    python --version
    ```

    Le résultat sera similaire à ce qui suit :

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Utilisez une version de Python actuellement prise en charge. Paho-MQTT 2 nécessite Python 3.7 ou une version ultérieure. Si votre version de Python est trop ancienne, installez une version prise en charge et recréez cet environnement virtuel.

1. Exécutez les commandes suivantes pour installer le package pip [Paho-MQTT](https://pypi.org/project/paho-mqtt/), une bibliothèque MQTT populaire.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Ce package pip sera installé uniquement dans l’environnement virtuel et ne sera pas disponible en dehors de celui-ci.

#### Écrire le code du serveur

Vous pouvez maintenant écrire le code du serveur en Python.

##### Tâche - écrire le code du serveur

Écrivez le code du serveur.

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

1. Au démarrage de VS Code, l’environnement virtuel Python sera activé. Cela sera indiqué dans la barre d’état en bas :

    ![VS Code affichant l’environnement virtuel sélectionné](../../../../../translated_images/fr/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Si le terminal de VS Code est déjà ouvert au démarrage de VS Code, l’environnement virtuel n’y sera pas activé. Le plus simple consiste à fermer le terminal à l’aide du bouton **Fermer l’instance de terminal active** :

    ![Bouton « Fermer l’instance de terminal active » de VS Code](../../../../../translated_images/fr/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Ouvrez un nouveau terminal VS Code en sélectionnant *Terminal -> Nouveau terminal, ou en appuyant sur `` CTRL+` ``. Le nouvel terminal chargera l’environnement virtuel et la commande d’activation apparaîtra dans le terminal. Le nom de l’environnement virtuel (`.venv`) apparaîtra également dans l’invite de commande :

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Ouvrez le fichier `app.py` dans l’explorateur de VS Code et ajoutez le code suivant :

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Remplacez `<ID>` à la ligne 6 par l’ID unique que vous avez utilisé lors de la création du code de votre appareil.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Dans le terminal de VS Code, exécutez la commande suivante pour lancer votre application Python :

    ```sh
    python app.py
    ```

    L’application commencera à écouter les messages provenant de l’appareil IoT.

1. Vérifiez que votre appareil est en marche et qu’il envoie des messages de télémétrie. Modifiez les niveaux de lumière détectés par votre appareil physique ou virtuel. Les messages reçus s’afficheront dans le terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Le fichier app.py de l’environnement virtuel nightlight doit être en cours d’exécution pour que le fichier app.py de l’environnement virtuel nightlight-server reçoive les messages envoyés.

> 💁 Vous trouverez ce code dans le dossier [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### À quelle fréquence faut-il envoyer la télémétrie ?

La fréquence de mesure et d’envoi des données est un élément important à prendre en compte pour la télémétrie. La réponse est : cela dépend. Si vous effectuez souvent des mesures, vous pouvez réagir plus rapidement aux changements, mais vous consommez davantage d’énergie et de bande passante, générez plus de données et avez besoin de davantage de ressources cloud pour les traiter. Vous devez effectuer des mesures suffisamment souvent, mais pas trop souvent.

Pour un thermostat, une mesure toutes les quelques minutes est probablement plus que suffisante, car les températures ne changent pas si souvent. Si vous ne faites une mesure qu’une fois par jour, vous pourriez chauffer votre maison à des températures nocturnes en plein milieu d’une journée ensoleillée. À l’inverse, si vous faites une mesure chaque seconde, vous obtiendrez des milliers de mesures de température inutilement répétées, qui réduiront la vitesse et la bande passante Internet des utilisateurs (ce qui pose problème aux personnes disposant d’un forfait à bande passante limitée), consommeront davantage d’énergie — ce qui peut être problématique pour les appareils à batterie, comme les capteurs à distance — et augmenteront le coût des ressources de calcul cloud du fournisseur nécessaires à leur traitement et à leur stockage.

Si vous surveillez des données liées à une machine dans une usine, dont une panne pourrait causer des dégâts catastrophiques et des millions de dollars de pertes de revenus, il peut être nécessaire d’effectuer plusieurs mesures par seconde. Mieux vaut gaspiller de la bande passante que manquer une donnée de télémétrie indiquant qu’une machine doit être arrêtée et réparée avant de tomber en panne.

> 💁 Dans cette situation, vous pourriez envisager d’utiliser un appareil de périphérie pour traiter d’abord la télémétrie et réduire la dépendance à Internet.

### Perte de connectivité

Les connexions Internet peuvent être peu fiables et les interruptions sont fréquentes. Que doit faire un appareil IoT dans ces circonstances : perdre les données ou les stocker jusqu’au rétablissement de la connectivité ? Là encore, la réponse est : cela dépend.

Pour un thermostat, les données peuvent probablement être perdues dès qu’une nouvelle mesure de température est effectuée. Le système de chauffage n’a que faire du fait qu’il faisait 20,5 °C il y a 20 minutes si la température est maintenant de 19 °C : c’est la température actuelle qui détermine si le chauffage doit être allumé ou éteint.

Pour une machine, vous voudrez peut-être conserver les données, surtout si elles servent à rechercher des tendances. Certains modèles d’apprentissage automatique peuvent détecter des anomalies dans des flux de données en examinant les données sur une période définie (par exemple, la dernière heure) et en repérant les données anormales. Cette méthode est souvent utilisée pour la maintenance prédictive, afin de repérer les signes indiquant qu’un élément pourrait bientôt tomber en panne et de pouvoir le réparer ou le remplacer avant que cela n’arrive. Vous voudrez peut-être que chaque donnée de télémétrie d’une machine soit envoyée pour détecter les anomalies. Ainsi, dès que l’appareil IoT pourra se reconnecter, il enverra toutes les données de télémétrie générées pendant l’interruption d’Internet.

Les concepteurs d’appareils IoT doivent également se demander si l’appareil peut être utilisé pendant une interruption d’Internet ou une perte de signal due à son emplacement. Un thermostat intelligent doit pouvoir prendre certaines décisions limitées pour contrôler le chauffage s’il ne peut pas envoyer de télémétrie au cloud à cause d’une interruption.

[![Cette Ferrari a été rendue inutilisable parce que quelqu’un a tenté de la mettre à niveau sous terre, là où il n’y a pas de réseau cellulaire](../../../../../translated_images/fr/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Pour que MQTT gère une perte de connectivité, le code de l’appareil et du serveur devra assurer la livraison des messages si nécessaire, par exemple en exigeant que chaque message envoyé reçoive une réponse par un autre message sur un sujet de réponse. Sinon, les messages sont mis en file d’attente manuellement afin d’être renvoyés ultérieurement.

## Commandes

Les commandes sont des messages envoyés par le cloud à un appareil pour lui demander d’effectuer une action. Le plus souvent, cela consiste à produire une sortie quelconque au moyen d’un actionneur, mais il peut également s’agir d’une instruction destinée à l’appareil lui-même, par exemple redémarrer ou recueillir des données de télémétrie supplémentaires et les renvoyer en réponse à la commande.

![Un thermostat connecté à Internet reçoit une commande pour allumer le chauffage](../../../../../translated_images/fr/commands.d6c06bbbb3a02cce.webp)

Un thermostat pourrait recevoir du cloud une commande lui demandant d’allumer le chauffage. À partir des données de télémétrie de tous les capteurs, si le service cloud décide que le chauffage doit être allumé, il envoie la commande correspondante.

### Envoyer des commandes au broker MQTT

L’étape suivante pour notre veilleuse contrôlée par Internet consiste à faire en sorte que le code du serveur envoie une commande à l’appareil IoT pour contrôler la lumière en fonction des niveaux lumineux qu’il détecte.

1. Ouvrez le code du serveur dans VS Code

1. Ajoutez la ligne suivante après la déclaration de `client_telemetry_topic` pour définir le sujet auquel envoyer les commandes :

    ```python
    server_command_topic = id + '/commands'
    ```

1. Ajoutez le code suivant à la fin de la fonction `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Ce code envoie un message JSON au sujet des commandes, avec la valeur de `led_on` définie sur true ou false selon que la lumière est inférieure à 300 ou non. Si la lumière est inférieure à 300, la valeur true est envoyée pour indiquer à l’appareil d’allumer la LED.

1. Exécutez le code comme précédemment

1. Modifiez les niveaux de lumière détectés par votre appareil physique ou virtuel. Les messages reçus et les commandes envoyées s’afficheront dans le terminal :

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 La télémétrie et les commandes sont chacune envoyées sur un seul sujet. Cela signifie que la télémétrie de plusieurs appareils apparaîtra sur le même sujet de télémétrie, et que les commandes destinées à plusieurs appareils apparaîtront sur le même sujet de commandes. Pour envoyer une commande à un appareil spécifique, vous pourriez utiliser plusieurs sujets portant un nom comprenant un ID d’appareil unique, par exemple `/commands/device1`, `/commands/device2`. Ainsi, un appareil peut écouter uniquement les messages qui lui sont destinés.

> 💁 Vous trouverez ce code dans le dossier [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Gérer les commandes sur l’appareil IoT

Maintenant que les commandes sont envoyées par le serveur, vous pouvez ajouter du code à l’appareil IoT pour les gérer et contrôler la LED.

Suivez l’étape correspondante ci-dessous pour écouter les commandes du broker MQTT :

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Ordinateur monocarte - Raspberry Pi/Appareil IoT virtuel](single-board-computer-commands.md)

Une fois ce code écrit et en cours d’exécution, essayez de modifier les niveaux de lumière. Observez les résultats affichés par le serveur et l’appareil, ainsi que la LED, pendant que vous modifiez les niveaux de lumière.

### Perte de connectivité

Que doit faire un service cloud s’il doit envoyer une commande à un appareil IoT hors ligne ? Là encore, la réponse est : cela dépend.

Si la commande la plus récente remplace une commande antérieure, les précédentes peuvent probablement être ignorées. Si un service cloud envoie une commande pour allumer le chauffage, puis une autre pour l’éteindre, la commande d’allumage peut être ignorée et ne pas être renvoyée.

Si les commandes doivent être exécutées dans l’ordre — par exemple, déplacer un bras robotisé vers le haut, puis fermer une pince —, elles doivent être envoyées dans l’ordre une fois la connectivité rétablie.

✅ Comment le code de l’appareil ou du serveur pourrait-il garantir que les commandes sont toujours envoyées et traitées dans l’ordre via MQTT, si nécessaire ?

---

## 🚀 Défi

Au cours des trois dernières leçons, le défi consistait à répertorier autant d’appareils IoT que possible dans votre domicile, votre école ou votre lieu de travail, à déterminer s’ils reposent sur des microcontrôleurs ou des ordinateurs monocartes, ou même sur une combinaison des deux, et à réfléchir aux capteurs et aux actionneurs qu’ils utilisent.

Pour ces appareils, réfléchissez aux messages qu’ils pourraient envoyer ou recevoir. Quelles données de télémétrie envoient-ils ? Quels messages ou quelles commandes pourraient-ils recevoir ? Pensez-vous qu’ils sont sécurisés ?

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Révision et étude personnelle

Pour en savoir plus sur MQTT, consultez la [page Wikipédia consacrée à MQTT](https://wikipedia.org/wiki/MQTT).

Essayez d’exécuter vous-même un broker MQTT à l’aide de [Mosquitto](https://www.mosquitto.org) et connectez-y votre appareil IoT et votre code serveur.

> 💁 Conseil : par défaut, Mosquitto n’autorise pas les connexions anonymes (c’est-à-dire les connexions sans nom d’utilisateur ni mot de passe), et n’autorise pas les connexions depuis l’extérieur de l’ordinateur sur lequel il s’exécute.
> Vous pouvez résoudre ce problème à l’aide d’un [`mosquitto.conf` fichier de configuration](https://www.mosquitto.org/man/mosquitto-conf-5.html) contenant ce qui suit :
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Exercice

[Comparez MQTT aux autres protocoles de communication et relevez leurs différences](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->