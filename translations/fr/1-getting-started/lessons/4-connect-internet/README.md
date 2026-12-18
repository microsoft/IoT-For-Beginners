# Connectez votre appareil à Internet

![Vue d’ensemble de la leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-4.7344e074ea68fa54.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette leçon a été enseignée dans le cadre de la série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). La leçon a été enseignée en deux vidéos : une leçon d’une heure et une séance de questions-réponses d’une heure, consacrée à approfondir certaines parties de la leçon et à répondre aux questions.

[![Leçon 4 : Connecter votre appareil à Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Leçon 4 : Connecter votre appareil à Internet – Séance de questions-réponses](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Cliquez sur les images ci-dessus pour regarder les vidéos

## Quiz préalable à la leçon

[Quiz préalable à la leçon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Introduction

Le **I** dans IoT signifie **Internet** — la connectivité et les services cloud qui rendent possibles de nombreuses fonctionnalités des appareils IoT, depuis la collecte des mesures des capteurs connectés à l’appareil jusqu’à l’envoi de messages pour commander les actionneurs. Les appareils IoT se connectent généralement à un seul service IoT cloud à l’aide d’un protocole de communication standard. Ce service est relié au reste de votre application IoT, qu’il s’agisse de services d’IA permettant de prendre des décisions intelligentes à partir de vos données ou d’applications web de contrôle ou de création de rapports.

> 🎓 Les données recueillies par les capteurs et envoyées vers le cloud sont appelées télémétrie.

Les appareils IoT peuvent recevoir des messages du cloud. Ces messages contiennent souvent des commandes, c’est-à-dire des instructions pour effectuer une action, soit en interne (comme redémarrer ou mettre à jour le micrologiciel), soit à l’aide d’un actionneur (comme allumer une lumière).

Cette leçon présente certains des protocoles de communication que les appareils IoT peuvent utiliser pour se connecter au cloud, ainsi que les types de données qu’ils peuvent envoyer ou recevoir. Vous pourrez aussi les mettre en pratique tous les deux en ajoutant le contrôle par Internet à votre veilleuse et en déplaçant la logique de commande de la LED dans du code « serveur » exécuté localement.

Dans cette leçon, nous aborderons :

* [Les protocoles de communication](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [La télémétrie](#telemetry)
* [Les commandes](#commands)

## Protocoles de communication

Il existe plusieurs protocoles de communication populaires utilisés par les appareils IoT pour communiquer avec Internet. Les plus populaires reposent sur la publication/et l’abonnement aux messages par l’intermédiaire d’un type de courtier. Les appareils IoT se connectent au courtier, publient des données de télémétrie et s’abonnent aux commandes. Les services cloud se connectent également au courtier, s’abonnent à tous les messages de télémétrie et publient des commandes destinées à des appareils ou à des groupes d’appareils précis.

![Les appareils IoT se connectent à un courtier, publient des données de télémétrie et s’abonnent aux commandes. Les services cloud se connectent au courtier, s’abonnent à toutes les données de télémétrie et envoient des commandes à des appareils précis.](../../../../../translated_images/fr/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT est le protocole de communication le plus populaire pour les appareils IoT et est abordé dans cette leçon. Parmi les autres protocoles, on trouve AMQP et HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) est un protocole de messagerie léger et ouvert qui permet d’envoyer des messages entre appareils. Il a été conçu en 1999 pour surveiller des oléoducs, puis publié en tant que norme ouverte par IBM, 15 ans plus tard.

MQTT repose sur un courtier unique et plusieurs clients. Tous les clients se connectent au courtier, qui achemine les messages vers les clients concernés. Les messages sont acheminés à l’aide de rubriques nommées plutôt que d’être envoyés directement à un client donné. Un client peut publier dans une rubrique, et tous les clients abonnés à cette rubrique recevront le message.

![Appareil IoT qui publie des données de télémétrie sur le /rubrique de télémétrie, et service cloud abonné à cette rubrique](../../../../../translated_images/fr/mqtt.cbf7f21d9adc3e17.webp)

✅ Faites quelques recherches. Si vous avez beaucoup d’appareils IoT, comment pouvez-vous vous assurer que votre courtier MQTT peut gérer tous les messages ?

### Connecter votre appareil IoT à MQTT

La première étape pour ajouter le contrôle par Internet à votre veilleuse consiste à la connecter à un courtier MQTT.

#### Tâche

Connectez votre appareil à un courtier MQTT.

Dans cette partie de la leçon, vous allez connecter votre veilleuse IoT à Internet afin de pouvoir la commander à distance. Plus tard dans cette leçon, votre appareil IoT enverra, via MQTT, un message de télémétrie indiquant le niveau de luminosité à un courtier MQTT public. Ce message sera récupéré par du code serveur que vous allez écrire. Ce code vérifiera le niveau de luminosité et renverra à l’appareil un message de commande lui indiquant d’allumer ou d’éteindre la LED.

Dans le monde réel, cette configuration pourrait servir à recueillir des données provenant de plusieurs capteurs de luminosité avant de décider d’allumer les lumières dans un endroit qui en comporte beaucoup, comme un stade. Cela pourrait éviter que les lumières s’allument si un seul capteur est couvert par un nuage ou un oiseau, alors que les autres capteurs détectent suffisamment de lumière.

✅ Dans quelles autres situations faudrait-il évaluer les données de plusieurs capteurs avant d’envoyer des commandes ?

Plutôt que de vous compliquer la tâche en configurant un courtier MQTT dans le cadre de cet exercice, vous pouvez utiliser un serveur de test public qui exécute [Eclipse Mosquitto](https://www.mosquitto.org), un courtier MQTT open source. Ce courtier de test est accessible publiquement à l’adresse [test.mosquitto.org](https://test.mosquitto.org), et ne nécessite pas la création d’un compte, ce qui en fait un excellent outil pour tester des clients et des serveurs MQTT.

> 💁 Ce courtier de test est public et non sécurisé. N’importe qui peut écouter ce que vous publiez ; vous ne devez donc pas l’utiliser avec des données qui doivent rester privées

![Organigramme de l’exercice montrant la lecture et la vérification des niveaux de luminosité, ainsi que la commande de la LED](../../../../../translated_images/fr/assignment-1-internet-flow.3256feab5f052fd2.webp)

Suivez l’étape correspondante ci-dessous pour connecter votre appareil au courtier MQTT :

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Ordinateur monocarte – Raspberry Pi/Appareil IoT virtuel](single-board-computer-mqtt.md)

### Pour approfondir MQTT

Les rubriques peuvent être hiérarchisées, et les clients peuvent s’abonner à différents niveaux de cette hiérarchie à l’aide de caractères génériques. Par exemple, vous pouvez envoyer les messages de télémétrie de température dans la rubrique `/telemetry/temperature` et les messages d’humidité dans la rubrique `/telemetry/humidity` puis, dans votre application cloud, vous abonner à la rubrique `/telemetry/*` pour recevoir les messages de télémétrie de température et d’humidité.

Les messages peuvent être envoyés avec un niveau de qualité de service (QoS), qui détermine la garantie de réception du message.

* Au plus une fois : le message est envoyé une seule fois et le client comme le courtier ne prennent aucune mesure supplémentaire pour confirmer sa réception (envoi sans confirmation).
* Au moins une fois : l’expéditeur renvoie le message plusieurs fois jusqu’à ce qu’il reçoive une confirmation (livraison avec confirmation).
* Exactement une fois : l’expéditeur et le destinataire effectuent une négociation en deux étapes pour s’assurer qu’une seule copie du message est reçue (livraison garantie).

✅ Dans quelles situations faudrait-il garantir la livraison d’un message plutôt que de l’envoyer sans confirmation ?

Bien que le nom soit Message Queueing (les initiales de MQTT), le protocole ne prend pas réellement en charge les files d’attente de messages. Cela signifie que si un client se déconnecte puis se reconnecte, il ne recevra pas les messages envoyés pendant sa déconnexion, à l’exception des messages dont il avait déjà commencé le traitement à l’aide du mécanisme QoS. Les messages peuvent être marqués comme conservés. Dans ce cas, le courtier MQTT stocke le dernier message envoyé dans une rubrique avec ce marqueur et l’envoie à tous les clients qui s’abonnent ensuite à cette rubrique. Ainsi, les clients reçoivent toujours le dernier message.

MQTT prend également en charge une fonction de maintien de connexion qui vérifie si la connexion est toujours active lorsque de longues périodes séparent les messages.

> 🦟 [Mosquitto, de la fondation Eclipse](https://mosquitto.org) propose un courtier MQTT gratuit que vous pouvez exécuter vous-même pour faire des essais avec MQTT, ainsi qu’un courtier MQTT public que vous pouvez utiliser pour tester votre code, hébergé à l’adresse [test.mosquitto.org](https://test.mosquitto.org).

Les connexions MQTT peuvent être publiques et ouvertes, ou chiffrées et sécurisées à l’aide de noms d’utilisateur et de mots de passe, ou de certificats.

> 💁 MQTT communique via TCP/IP, le même protocole réseau sous-jacent que HTTP, mais sur un port différent. Vous pouvez également utiliser MQTT sur des websockets pour communiquer avec des applications web exécutées dans un navigateur, ou lorsque des pare-feu ou d’autres règles réseau bloquent les connexions MQTT standard.

## Télémétrie

Le mot « télémétrie » est issu de racines grecques qui signifient mesurer à distance. La télémétrie consiste à recueillir des données à partir de capteurs et à les envoyer vers le cloud.

> 💁 L’un des premiers appareils de télémétrie a été inventé en France en 1874. Il transmettait en temps réel des données météorologiques et la hauteur de neige du Mont-Blanc à Paris. Il utilisait des fils physiques, car les technologies sans fil n’existaient pas encore.

Revenons à l’exemple du thermostat intelligent de la leçon 1.

![Thermostat connecté à Internet utilisant plusieurs capteurs d’ambiance](../../../../../translated_images/fr/telemetry.21e5d8b97649d2eb.webp)

Le thermostat est équipé de capteurs de température qui recueillent des données de télémétrie. Il possède probablement un capteur de température intégré et peut être connecté à plusieurs capteurs de température externes via un protocole sans fil tel que [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Voici un exemple de données de télémétrie qu’il pourrait envoyer :

| Nom | Valeur | Description |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Température mesurée par le capteur intégré au thermostat |
| `livingroom_temperature` | 19 °C | Température mesurée par un capteur distant nommé `livingroom` pour indiquer la pièce où il se trouve |
| `bedroom_temperature` | 21 °C | Température mesurée par un capteur distant nommé `bedroom` pour indiquer la pièce où il se trouve |

Le service cloud peut ensuite utiliser ces données de télémétrie pour décider des commandes à envoyer afin de contrôler le chauffage.

### Envoyer des données de télémétrie depuis votre appareil IoT

La prochaine étape pour ajouter le contrôle par Internet à votre veilleuse consiste à envoyer les données de télémétrie du niveau de luminosité au courtier MQTT, dans une rubrique de télémétrie.

#### Tâche – envoyer des données de télémétrie depuis votre appareil IoT

Envoyez les données de télémétrie du niveau de luminosité au courtier MQTT.

Les données sont envoyées au format JSON, abréviation de JavaScript Object Notation, une norme qui encode les données textuelles sous forme de paires clé/valeur.

✅ Si vous n’avez jamais rencontré JSON, vous pouvez en apprendre davantage dans la [documentation de JSON.org](https://www.json.org/).

Suivez l’étape correspondante ci-dessous pour envoyer les données de télémétrie de votre appareil au courtier MQTT :

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Ordinateur monocarte – Raspberry Pi/Appareil IoT virtuel](single-board-computer-telemetry.md)

### Recevoir des données de télémétrie du courtier MQTT

Il ne sert à rien d’envoyer des données de télémétrie si personne ne les écoute de l’autre côté. Quelqu’un doit écouter les données de télémétrie du niveau de luminosité pour les traiter. Ce code « serveur » est du type de code que vous déploierez sur un service cloud dans le cadre d’une application IoT plus vaste, mais ici, vous allez l’exécuter localement sur votre ordinateur (ou sur votre Pi si vous y codez directement). Le code serveur consiste en une application Python qui écoute, via MQTT, les messages de télémétrie contenant les niveaux de luminosité. Plus tard dans cette leçon, vous lui ferez envoyer en réponse un message de commande indiquant d’allumer ou d’éteindre la LED.

✅ Faites quelques recherches : que se passe-t-il avec les messages MQTT en l’absence d’écouteur ?

#### Installer Python et VS Code

Si Python et VS Code ne sont pas installés localement, vous devrez installer les deux pour écrire le code serveur. Si vous utilisez un appareil IoT virtuel ou travaillez sur votre Raspberry Pi, vous pouvez ignorer cette étape, car ces outils devraient déjà être installés et configurés.

##### Tâche – installer Python et VS Code

Installez Python et VS Code.

1. Installez Python. Consultez la [page de téléchargement de Python](https://www.python.org/downloads/) pour savoir comment installer la dernière version de Python.

1. Installez Visual Studio Code (VS Code). C’est l’éditeur que vous utiliserez pour écrire en Python le code de votre appareil virtuel. Consultez la [documentation de VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) pour savoir comment installer VS Code.

    > 💁 Pour ces leçons, vous pouvez utiliser n’importe quel IDE ou éditeur Python si vous avez un outil de prédilection. Cependant, les instructions des leçons se baseront sur VS Code.

1. Installez l’extension Pylance pour VS Code. Cette extension fournit la prise en charge du langage Python dans VS Code. Consultez la [documentation de l’extension Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) pour savoir comment installer cette extension dans VS Code.

#### Configurer un environnement virtuel Python

L’une des fonctionnalités puissantes de Python est la possibilité d’installer des [packages pip](https://pypi.org) — des packages de code écrits par d’autres personnes et publiés sur Internet. Vous pouvez installer un package pip sur votre ordinateur à l’aide d’une seule commande, puis l’utiliser dans votre code. Vous utiliserez pip pour installer un package permettant de communiquer via MQTT.

Par défaut, lorsqu'on installe un paquet, il est disponible partout sur l'ordinateur, ce qui peut entraîner des problèmes de versions de paquets : par exemple, une application peut dépendre d'une version d'un paquet qui cesse de fonctionner lorsqu'on installe une nouvelle version pour une autre application. Pour contourner ce problème, vous pouvez utiliser un [environnement virtuel Python](https://docs.python.org/3/library/venv.html), c'est-à-dire une copie de Python dans un dossier dédié ; lorsque vous installez des paquets pip, ils sont installés uniquement dans ce dossier.

##### Tâche - configurer un environnement virtuel Python

Configurez un environnement virtuel Python et installez les paquets pip MQTT.

1. Dans votre terminal ou votre ligne de commande, exécutez la commande suivante à l'emplacement de votre choix pour créer un nouveau répertoire et y accéder :

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Exécutez ensuite la commande suivante pour créer un environnement virtuel dans le dossier `.venv` dossier

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Vous devez appeler explicitement `python3` pour créer l'environnement virtuel, au cas où Python 2 serait installé en plus de Python 3 (la dernière version). Si Python 2 est installé, appeler `python` utilisera Python 2 au lieu de Python 3

1. Activez l'environnement virtuel :

    * Sous Windows :
        * Si vous utilisez l'invite de commandes, ou l'invite de commandes dans Windows Terminal, exécutez :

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

    > 💁 Ces commandes doivent être exécutées depuis le même emplacement que celui où vous avez exécuté la commande de création de l'environnement virtuel. Vous n'aurez jamais besoin d'accéder au dossier `.venv` ; vous devez toujours exécuter la commande d'activation, ainsi que les commandes d'installation des paquets ou d'exécution du code, depuis le dossier dans lequel vous vous trouviez lorsque vous avez créé l'environnement virtuel.

1. Une fois l'environnement virtuel activé, la commande `python` par défaut exécutera la version de Python qui a servi à créer l'environnement virtuel. Exécutez la commande suivante pour obtenir la version :

    ```sh
    python --version
    ```

    Le résultat sera similaire à ce qui suit :

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Utilisez une version de Python actuellement prise en charge. Paho-MQTT 2 nécessite Python 3.7 ou une version ultérieure. Si votre version de Python est trop ancienne, installez une version prise en charge et recréez cet environnement virtuel.

1. Exécutez les commandes suivantes pour installer le paquet pip [Paho-MQTT](https://pypi.org/project/paho-mqtt/), une bibliothèque MQTT très répandue.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Ce paquet pip sera installé uniquement dans l'environnement virtuel et ne sera pas disponible en dehors de celui-ci.

#### Écrire le code du serveur

Le code du serveur peut maintenant être écrit en Python.

##### Tâche - écrire le code du serveur

Écrivez le code du serveur.

1. Dans votre terminal ou votre ligne de commande, exécutez la commande suivante dans l'environnement virtuel pour créer un fichier Python nommé `app.py`:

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

1. Au lancement de VS Code, l'environnement virtuel Python sera activé. Cela sera indiqué dans la barre d'état en bas :

    ![VS Code affichant l'environnement virtuel sélectionné](../../../../../translated_images/fr/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Si le terminal de VS Code est déjà ouvert au démarrage de VS Code, l'environnement virtuel n'y sera pas activé. Le plus simple est de fermer le terminal en utilisant le bouton **Fermer l'instance de terminal active** :

    ![Bouton « Fermer l'instance de terminal active » de VS Code](../../../../../translated_images/fr/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Ouvrez un nouveau terminal VS Code en sélectionnant *Terminal -> Nouveau terminal, ou en appuyant sur `` CTRL+` ``. Le nouvel terminal chargera l'environnement virtuel ; la commande d'activation apparaîtra dans le terminal. Le nom de l'environnement virtuel (`.venv`) apparaîtra également dans l'invite de commande :

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Ouvrez le fichier `app.py` dans l'explorateur de VS Code et ajoutez le code suivant :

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

    Remplacez `<ID>` à la ligne 6 par l'identifiant unique que vous avez utilisé lors de la création du code de votre appareil.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Dans le terminal de VS Code, exécutez la commande suivante pour lancer votre application Python :

    ```sh
    python app.py
    ```

    L'application commencera à écouter les messages provenant de l'appareil IoT.

1. Vérifiez que votre appareil fonctionne et envoie des messages de télémétrie. Faites varier les niveaux de lumière détectés par votre appareil physique ou virtuel. Les messages reçus s'afficheront dans le terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Le fichier app.py de l'environnement virtuel nightlight doit être en cours d'exécution pour que le fichier app.py de l'environnement virtuel nightlight-server reçoive les messages envoyés.

> 💁 Vous trouverez ce code dans le dossier [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### À quelle fréquence faut-il envoyer la télémétrie ?

Pour la télémétrie, un point important à prendre en compte est la fréquence de mesure et d'envoi des données. La réponse est : cela dépend. Des mesures fréquentes permettent de réagir plus vite aux changements, mais elles consomment davantage d'énergie, utilisent plus de bande passante, génèrent plus de données et nécessitent davantage de ressources cloud pour le traitement. Il faut mesurer assez souvent, mais pas trop souvent.

Pour un thermostat, une mesure toutes les quelques minutes est probablement largement suffisante, car la température change rarement très vite. Si vous ne mesurez qu'une fois par jour, vous pourriez chauffer votre maison en pleine journée ensoleillée en vous basant sur les températures nocturnes. À l'inverse, si vous mesurez chaque seconde, vous obtiendrez des milliers de mesures de température répétées et inutiles, qui consommeront la vitesse et la bande passante Internet des utilisateurs (ce qui pose problème aux personnes disposant d'un forfait à bande passante limitée), consommeront davantage d'énergie — ce qui peut poser problème pour les appareils à piles, comme les capteurs distants — et augmenteront le coût des ressources de cloud computing utilisées par le fournisseur pour les traiter et les stocker.

Si vous surveillez les données d'une machine dans une usine dont la panne pourrait causer des dégâts catastrophiques et des millions de dollars de pertes de revenus, il peut être nécessaire de prendre des mesures plusieurs fois par seconde. Mieux vaut gaspiller de la bande passante que manquer une télémétrie indiquant qu'une machine doit être arrêtée et réparée avant de tomber en panne.

> 💁 Dans cette situation, vous pourriez envisager d'utiliser un appareil périphérique pour traiter d'abord la télémétrie et réduire la dépendance à Internet.

### Perte de connectivité

Les connexions Internet peuvent être peu fiables et les pannes sont fréquentes. Que doit faire un appareil IoT dans ces circonstances : perdre les données ou les stocker jusqu'au rétablissement de la connexion ? Là encore, la réponse est : cela dépend.

Pour un thermostat, les données peuvent probablement être perdues dès qu'une nouvelle mesure de température est prise. Le système de chauffage n'a que faire de savoir qu'il faisait 20,5 °C il y a 20 minutes si la température est maintenant de 19 °C : c'est la température actuelle qui détermine si le chauffage doit être allumé ou éteint.

Pour une machine, il peut être préférable de conserver les données, surtout si elles servent à rechercher des tendances. Certains modèles d'apprentissage automatique peuvent détecter des anomalies dans des flux de données en examinant les données d'une période donnée (comme la dernière heure) et en repérant les données anormales. Cette méthode est souvent utilisée pour la maintenance prédictive, afin de repérer les signes qu'une panne pourrait bientôt survenir et ainsi réparer ou remplacer l'équipement avant qu'elle ne se produise. Vous voudrez peut-être envoyer chaque donnée de télémétrie d'une machine afin de détecter les anomalies. Ainsi, dès que l'appareil IoT pourra se reconnecter, il enverra toute la télémétrie générée pendant la panne Internet.

Les concepteurs d'appareils IoT doivent également se demander si l'appareil peut être utilisé lors d'une panne Internet ou d'une perte de signal due à son emplacement. Un thermostat intelligent devrait pouvoir prendre certaines décisions limitées pour contrôler le chauffage s'il ne peut pas envoyer de télémétrie vers le cloud en raison d'une panne.

[![Cette Ferrari a été rendue inutilisable parce que quelqu'un a essayé de la mettre à niveau sous terre, là où il n'y a pas de réseau cellulaire](../../../../../translated_images/fr/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Pour que MQTT puisse gérer une perte de connectivité, le code de l'appareil et celui du serveur doivent garantir la livraison des messages si nécessaire, par exemple en exigeant que chaque message envoyé reçoive une réponse sur un sujet de réponse. À défaut, les messages sont mis en file d'attente manuellement pour être renvoyés ultérieurement.

## Commandes

Les commandes sont des messages envoyés par le cloud à un appareil pour lui demander d'effectuer une action. La plupart du temps, cela implique de produire une sortie à l'aide d'un actionneur, mais il peut aussi s'agir d'une instruction destinée à l'appareil lui-même, par exemple redémarrer ou recueillir des données de télémétrie supplémentaires et les renvoyer en réponse à la commande.

![Un thermostat connecté à Internet reçoit une commande lui demandant d'allumer le chauffage](../../../../../translated_images/fr/commands.d6c06bbbb3a02cce.webp)

Un thermostat pourrait recevoir du cloud une commande lui demandant d'allumer le chauffage. À partir des données de télémétrie de tous les capteurs, si le service cloud décide que le chauffage doit être allumé, il envoie la commande correspondante.

### Envoyer des commandes au broker MQTT

Pour notre veilleuse contrôlée par Internet, l'étape suivante consiste à faire envoyer par le code du serveur une commande à l'appareil IoT afin de contrôler la lumière en fonction des niveaux de luminosité qu'il détecte.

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

    Cela envoie un message JSON au sujet des commandes, avec la valeur de `led_on` définie sur true ou false selon que la luminosité est inférieure à 300 ou non. Si elle est inférieure à 300, la valeur true est envoyée pour demander à l'appareil d'allumer la LED.

1. Exécutez le code comme précédemment

1. Faites varier les niveaux de lumière détectés par votre appareil physique ou virtuel. Les messages reçus et les commandes envoyées s'afficheront dans le terminal :

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 La télémétrie et les commandes sont envoyées chacune sur un seul sujet. Cela signifie que la télémétrie de plusieurs appareils apparaîtra sur le même sujet de télémétrie et que les commandes destinées à plusieurs appareils apparaîtront sur le même sujet de commandes. Si vous souhaitez envoyer une commande à un appareil particulier, vous pouvez utiliser plusieurs sujets, nommés à l'aide d'un identifiant d'appareil unique, par exemple `/commands/device1`, `/commands/device2`. Ainsi, un appareil peut écouter uniquement les messages qui lui sont destinés.

> 💁 Vous trouverez ce code dans le dossier [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Gérer les commandes sur l'appareil IoT

Maintenant que le serveur envoie des commandes, vous pouvez ajouter du code à l'appareil IoT pour les gérer et contrôler la LED.

Suivez l'étape pertinente ci-dessous pour écouter les commandes du broker MQTT :

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Ordinateur monocarte - Raspberry Pi/Appareil IoT virtuel](single-board-computer-commands.md)

Une fois ce code écrit et exécuté, faites varier les niveaux de lumière. Observez la sortie du serveur et de l'appareil, ainsi que la LED lorsque vous modifiez les niveaux de lumière.

### Perte de connectivité

Que doit faire un service cloud s'il doit envoyer une commande à un appareil IoT hors ligne ? Là encore, la réponse est : cela dépend.

Si la commande la plus récente remplace une commande antérieure, il est probablement possible d'ignorer les précédentes. Si un service cloud envoie une commande pour allumer le chauffage, puis une autre pour l'éteindre, la commande d'allumage peut être ignorée et ne pas être renvoyée.

Si les commandes doivent être exécutées dans l'ordre, par exemple déplacer un bras robotisé vers le haut, puis fermer une pince, elles doivent être envoyées dans l'ordre une fois la connectivité rétablie.

✅ Comment le code de l'appareil ou du serveur pourrait-il garantir que les commandes sont toujours envoyées et traitées dans l'ordre via MQTT, si nécessaire ?

---

## 🚀 Défi

Le défi des trois dernières leçons consistait à dresser la liste du plus grand nombre possible d'appareils IoT présents chez vous, à l'école ou sur votre lieu de travail, à déterminer s'ils reposent sur des microcontrôleurs, des ordinateurs monocartes ou un mélange des deux, et à réfléchir aux capteurs et actionneurs qu'ils utilisent.

Pour ces appareils, réfléchissez aux messages qu'ils pourraient envoyer ou recevoir. Quelles données de télémétrie envoient-ils ? Quels messages ou commandes pourraient-ils recevoir ? Pensez-vous qu'ils sont sécurisés ?

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Révision et étude personnelle

En savoir plus sur MQTT sur la [page Wikipédia de MQTT](https://wikipedia.org/wiki/MQTT).

Essayez d’exécuter vous-même un broker MQTT à l’aide de [Mosquitto](https://www.mosquitto.org) et de vous y connecter depuis votre appareil IoT et le code de votre serveur.

> 💁 Conseil : par défaut, Mosquitto n’autorise pas les connexions anonymes (c’est-à-dire les connexions sans nom d’utilisateur ni mot de passe), et n’autorise pas les connexions depuis l’extérieur de l’ordinateur sur lequel il s’exécute.
> Vous pouvez corriger cela à l’aide d’un [`mosquitto.conf` fichier de configuration](https://www.mosquitto.org/man/mosquitto-conf-5.html) contenant ce qui suit :
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Exercice

[Comparez MQTT aux autres protocoles de communication et faites ressortir leurs similitudes et leurs différences](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->