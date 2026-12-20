# Migrer la logique de votre application vers le cloud

![Aperçu de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote réalisée par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.


Cette leçon a été présentée dans le cadre de la série [Projet 2 - Agriculture numérique du programme IoT for Beginners](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Contrôler votre appareil IoT avec du code sans serveur](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Quiz avant la leçon

[Quiz avant la leçon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Introduction

Dans la leçon précédente, vous avez appris à connecter la surveillance de l’humidité du sol de votre plante et le contrôle du relais à un service IoT hébergé dans le cloud. L’étape suivante consiste à déplacer dans le cloud le code serveur qui contrôle la temporisation du relais. Dans cette leçon, vous apprendrez à le faire à l’aide de fonctions sans serveur.

Dans cette leçon, nous aborderons les sujets suivants :

* [Qu’est-ce que le sans serveur ?](#what-is-serverless)
* [Créer une application sans serveur](#create-a-serverless-application)
* [Créer un déclencheur d’événement IoT Hub](#create-an-iot-hub-event-trigger)
* [Envoyer des requêtes de méthodes directes à partir de code sans serveur](#send-direct-method-requests-from-serverless-code)
* [Déployer votre code sans serveur dans le cloud](#deploy-your-serverless-code-to-the-cloud)

## Qu’est-ce que le sans serveur ?

Le sans serveur, ou informatique sans serveur, consiste à créer de petits blocs de code exécutés dans le cloud en réponse à différents types d’événements. Lorsque l’événement se produit, votre code s’exécute et reçoit des données sur cet événement. Ces événements peuvent provenir de nombreuses sources, notamment des requêtes Web, des messages placés dans une file d’attente, des modifications de données dans une base de données ou des messages envoyés à un service IoT par des appareils IoT.

![Des événements envoyés d’un service IoT à un service sans serveur, tous traités en même temps par plusieurs fonctions exécutées](../../../../../translated_images/fr/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Si vous avez déjà utilisé des déclencheurs de base de données, vous pouvez considérer cela comme le même principe : du code déclenché par un événement, comme l’insertion d’une ligne.

![Lorsque de nombreux événements sont envoyés en même temps, le service sans serveur augmente ses capacités pour les traiter tous simultanément](../../../../../translated_images/fr/serverless-scaling.f8c769adf0413fd1.webp)

Votre code ne s’exécute que lorsque l’événement se produit ; le reste du temps, rien ne le maintient actif. L’événement se produit, puis votre code est chargé et exécuté. Le sans serveur est donc très évolutif : si de nombreux événements se produisent en même temps, le fournisseur cloud peut exécuter votre fonction autant de fois que nécessaire et simultanément, sur les serveurs disponibles. L’inconvénient est que, si vous devez partager des informations entre des événements, vous devez les enregistrer quelque part, par exemple dans une base de données, plutôt que de les stocker en mémoire.

Votre code est écrit sous la forme d’une fonction qui reçoit les détails de l’événement en paramètre. Vous pouvez utiliser un large éventail de langages de programmation pour écrire ces fonctions sans serveur.

> 🎓 Le sans serveur est également appelé Functions as a Service (FaaS) car chaque déclencheur d’événement est implémenté sous la forme d’une fonction dans le code.

Malgré son nom, l’informatique sans serveur utilise bel et bien des serveurs. Ce nom s’explique par le fait qu’en tant que développeur, vous n’avez pas à vous soucier des serveurs nécessaires à l’exécution de votre code ; tout ce qui vous importe, c’est que votre code s’exécute en réponse à un événement. Le fournisseur cloud dispose d’un environnement d’exécution sans serveur, le *runtime* qui gère l’allocation des serveurs, la mise en réseau, le stockage, le processeur, la mémoire et tout le reste des ressources nécessaires à l’exécution de votre code. Avec ce modèle, vous ne pouvez pas payer le service par serveur, puisqu’il n’y a pas de serveur. Vous payez plutôt en fonction de la durée d’exécution de votre code et de la quantité de mémoire utilisée.

> 💰 Le sans serveur est l’un des moyens les moins coûteux d’exécuter du code dans le cloud. Par exemple, au moment de la rédaction, un fournisseur cloud permet à l’ensemble de vos fonctions sans serveur de s’exécuter un total d’un million de fois par mois avant de commencer à vous facturer ; au-delà, il vous facture$0,20 $ pour chaque million d’exécutions. Lorsque votre code ne s’exécute pas, vous ne payez rien.

En tant que développeur IoT, le modèle sans serveur est idéal. Vous pouvez écrire une fonction appelée en réponse aux messages envoyés par n’importe quel appareil IoT connecté à votre service IoT hébergé dans le cloud. Votre code traitera tous les messages envoyés, mais ne s’exécutera qu’en cas de besoin.

✅ Repensez au code que vous avez écrit en tant que code serveur à l’écoute des messages via MQTT. Comment pourrait-il s’exécuter dans le cloud avec le modèle sans serveur ? À votre avis, comment faudrait-il modifier le code pour prendre en charge l’informatique sans serveur ?

> 💁 Le modèle sans serveur s’étend à d’autres services cloud, au-delà de l’exécution du code. Par exemple, des bases de données sans serveur sont disponibles dans le cloud selon un modèle tarifaire sans serveur : vous payez chaque requête adressée à la base de données, comme une requête de sélection ou une insertion, généralement en fonction de la quantité de travail nécessaire pour traiter la requête. Par exemple, une simple sélection d’une ligne à l’aide d’une clé primaire coûte moins cher qu’une opération complexe qui joint de nombreuses tables et renvoie des milliers de lignes.

## Créer une application sans serveur

Le service d’informatique sans serveur de Microsoft s’appelle Azure Functions.

![Le logo Azure Functions](../../../../../translated_images/fr/azure-functions-logo.1cfc8e3204c9c44a.webp)

La courte vidéo ci-dessous présente Azure Functions

[![Vidéo de présentation d’Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Cliquez sur l’image ci-dessus pour regarder une vidéo

✅ Prenez un moment pour vous renseigner et lire la présentation d’Azure Functions dans la [documentation Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Pour écrire des fonctions Azure, commencez par créer une application Azure Functions dans le langage de votre choix. Par défaut, Azure Functions prend en charge Python, JavaScript, TypeScript, C#, F#, Java et Powershell. Dans cette leçon, vous apprendrez à écrire une application Azure Functions en Python.

> 💁 Azure Functions prend également en charge les gestionnaires personnalisés, ce qui vous permet d’écrire vos fonctions dans n’importe quel langage prenant en charge les requêtes HTTP, y compris des langages plus anciens comme COBOL.

Les applications Functions sont composées d’un ou plusieurs *déclencheurs* - des fonctions qui réagissent à des événements. Vous pouvez avoir plusieurs déclencheurs dans une même application Functions, tous partageant une configuration commune. Par exemple, le fichier de configuration de votre application Functions peut contenir les informations de connexion à votre IoT Hub ; toutes les fonctions de l’application peuvent alors les utiliser pour se connecter et écouter les événements.

### Tâche - installer les outils Azure Functions

> Au moment de la rédaction, les outils de développement Azure Functions ne fonctionnent pas complètement sur les Mac à puce Apple Silicon avec les projets Python. Vous devrez utiliser un Mac à processeur Intel, un PC Windows ou un PC Linux.

L’un des grands avantages d’Azure Functions est que vous pouvez exécuter les fonctions localement. Le même environnement d’exécution que dans le cloud peut être exécuté sur votre ordinateur. Vous pouvez ainsi écrire du code qui réagit aux messages IoT et l’exécuter localement. Vous pouvez même déboguer votre code pendant le traitement des événements. Une fois satisfait de votre code, vous pouvez le déployer dans le cloud.

Les outils Azure Functions sont disponibles sous forme d’interface en ligne de commande, appelée Azure Functions Core Tools.

1. Installez les outils Azure Functions Core Tools en suivant les instructions de la [documentation Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Installez l’extension Azure Functions pour VS Code. Cette extension permet de créer, déboguer et déployer des fonctions Azure. Consultez la [documentation de l’extension Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) pour savoir comment installer cette extension dans VS Code.

Lorsque vous déployez votre application Azure Functions dans le cloud, elle doit utiliser un peu de stockage cloud pour conserver des éléments tels que les fichiers de l’application et les fichiers journaux. Lorsque vous exécutez votre application Functions localement, vous devez tout de même vous connecter à un stockage cloud ; toutefois, au lieu d’utiliser un véritable stockage cloud, vous pouvez utiliser un émulateur de stockage appelé [Azurite](https://github.com/Azure/Azurite). Il s’exécute localement, mais se comporte comme un stockage cloud.

> 🎓 Dans Azure, le stockage utilisé par Azure Functions est un compte Azure Storage. Ces comptes peuvent stocker des fichiers, des blobs, des données dans des tables ou des données dans des files d’attente. Vous pouvez partager un même compte de stockage entre plusieurs applications, par exemple une application Functions et une application Web.

1. Azurite est une application Node.js ; vous devez donc installer Node.js. Vous trouverez les instructions de téléchargement et d’installation sur le [site Web de Node.js](https://nodejs.org/). Si vous utilisez un Mac, vous pouvez également l’installer avec [Homebrew](https://formulae.brew.sh/formula/node).

1. Installez Azurite à l’aide de la commande suivante (`npm` est un outil installé avec Node.js):

    ```sh
    npm install -g azurite
    ```

1. Créez un dossier nommé `azurite` pour qu’Azurite puisse y stocker des données :

    ```sh
    mkdir azurite
    ```

1. Lancez Azurite en lui indiquant ce nouveau dossier :

    ```sh
    azurite --location azurite
    ```

    L’émulateur de stockage Azurite démarrera et sera prêt à se connecter à l’environnement d’exécution local de Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Tâche - créer un projet Azure Functions

L’interface CLI Azure Functions permet de créer une application Functions.

1. Créez un dossier pour votre application Functions et accédez-y. Nommez-le `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Créez un environnement virtuel Python dans ce dossier :

    ```sh
    python3 -m venv .venv
    ```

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

    > 💁 Exécutez ces commandes depuis le même emplacement que celui où vous avez lancé la commande de création de l’environnement virtuel. Vous n’aurez jamais besoin d’accéder au dossier `.venv` ; vous devez toujours lancer la commande d’activation ainsi que les commandes d’installation des packages ou d’exécution du code depuis le dossier dans lequel vous avez créé l’environnement virtuel.

1. Exécutez la commande suivante pour créer une application Functions dans ce dossier :

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Trois fichiers seront créés dans le dossier actuel :

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Le `local.settings.json` fichier contient un paramètre pour le compte de stockage que l’application Functions utilisera. Ce paramètre est vide par défaut et doit donc être défini. Pour vous connecter à l’émulateur de stockage local Azurite, donnez-lui la valeur suivante :

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Installez les packages Pip nécessaires à l’aide du fichier requirements :

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Les packages Pip nécessaires doivent figurer dans ce fichier afin que, lors du déploiement de l’application Functions dans le cloud, l’environnement d’exécution puisse installer les bons packages.

1. Pour vérifier que tout fonctionne correctement, vous pouvez démarrer l’environnement d’exécution Functions. Exécutez la commande suivante :

    ```sh
    func start
    ```

    Vous verrez l’environnement d’exécution démarrer et indiquer qu’il n’a trouvé aucune fonction de travail (déclencheurs).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Si une notification de pare-feu s’affiche, autorisez l’accès, car l’application `func` doit pouvoir lire et écrire sur votre réseau.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Vous pouvez ignorer ces avertissements, à condition que l’application Functions démarre correctement et répertorie les fonctions en cours d’exécution. Comme indiqué dans [cette question sur Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) vous pouvez l’ignorer.

1. Arrêtez l’application Functions en appuyant sur `ctrl+c`.

1. Ouvrez le dossier actuel dans VS Code, soit en lançant VS Code puis en ouvrant ce dossier, soit en exécutant la commande suivante :

    ```sh
    code .
    ```

    VS Code détectera votre projet Functions et affichera une notification indiquant :

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![La notification](../../../../../translated_images/fr/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Assurez-vous que l’environnement virtuel Python est activé dans le terminal de VS Code. Arrêtez-le et redémarrez-le si nécessaire.

## Créer un déclencheur d’événement IoT Hub

L’application Functions est l’enveloppe de votre code sans serveur. Pour répondre aux événements IoT Hub, vous pouvez ajouter un déclencheur IoT Hub à cette application. Ce déclencheur doit se connecter au flux de messages envoyés à IoT Hub et y répondre. Pour obtenir ce flux de messages, votre déclencheur doit se connecter au point de terminaison d’IoT Hub compatible avec Event Hubs *point de terminaison compatible avec Event Hubs*.

IoT Hub repose sur un autre service Azure appelé Azure Event Hubs. Event Hubs est un service qui vous permet d’envoyer et de recevoir des messages. IoT Hub étend ses fonctionnalités pour les appareils IoT. La méthode de connexion pour lire les messages d’IoT Hub est la même que celle utilisée avec Event Hubs.

✅ Faites quelques recherches : consultez la présentation d’Event Hubs dans la documentation [Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). En quoi les fonctionnalités de base sont-elles comparables à celles d’IoT Hub ?

Pour qu’un appareil IoT se connecte à IoT Hub, il doit utiliser une clé secrète qui garantit que seuls les appareils autorisés peuvent se connecter. Il en va de même pour la lecture des messages : votre code devra utiliser une chaîne de connexion contenant une clé secrète ainsi que les détails d’IoT Hub.

> 💁 La chaîne de connexion par défaut que vous obtenez dispose des autorisations **iothubowner** , qui accordent à tout code qui l’utilise des autorisations complètes sur IoT Hub. Dans l’idéal, vous devez vous connecter avec le niveau d’autorisations le plus faible nécessaire. Ce point sera abordé dans la prochaine leçon.

Une fois votre déclencheur connecté, le code de la fonction sera appelé pour chaque message envoyé à IoT Hub, quel que soit l’appareil qui l’a envoyé. Le message sera transmis au déclencheur sous forme de paramètre.

### Exercice : obtenir la chaîne de connexion du point de terminaison compatible avec Event Hubs

1. Dans le terminal de VS Code, exécutez la commande suivante pour obtenir la chaîne de connexion du point de terminaison d’IoT Hub compatible avec Event Hubs :

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Remplacez `<hub_name>` par le nom que vous avez utilisé pour votre IoT Hub.

1. Dans VS Code, ouvrez le fichier `local.settings.json` . Ajoutez la valeur supplémentaire suivante dans la section `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Remplacez `<connection string>` par la valeur de l’étape précédente. Vous devrez ajouter une virgule après la ligne ci-dessus pour que le JSON soit valide.

### Exercice : créer un déclencheur d’événement

Vous êtes maintenant prêt à créer le déclencheur d’événement.

1. Dans le terminal de VS Code, exécutez la commande suivante depuis le dossier `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Cette commande crée une nouvelle fonction appelée `iot-hub-trigger`. Le déclencheur se connectera au point de terminaison d’IoT Hub compatible avec Event Hubs ; vous pouvez donc utiliser un déclencheur Event Hubs. Il n’existe pas de déclencheur spécifique à IoT Hub.

Cette commande crée un dossier dans le dossier `soil-moisture-trigger` appelé `iot-hub-trigger` , qui contient cette fonction. Ce dossier contiendra les fichiers suivants :

* `__init__.py` - il s’agit du fichier de code Python qui contient le déclencheur. La convention de nommage standard des fichiers Python est utilisée pour transformer ce dossier en module Python.

    Ce fichier contiendra le code suivant :

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Le cœur du déclencheur est la fonction `main` . C’est cette fonction qui est appelée avec les événements provenant d’IoT Hub. Elle possède un paramètre appelé `event` qui contient un `EventHubEvent`. Chaque fois qu’un message est envoyé à IoT Hub, cette fonction est appelée et le message lui est transmis comme `event`, avec des propriétés identiques aux annotations que vous avez vues dans la leçon précédente.

    The core of this function logs the event.

* `function.json` - ce fichier contient la configuration du déclencheur. La configuration principale se trouve dans une section appelée `bindings`. Une liaison est le terme désignant une connexion entre Azure Functions et d’autres services Azure. Cette fonction possède une liaison d’entrée vers un hub d’événements : elle se connecte à un hub d’événements et reçoit des données.

    > 💁 Vous pouvez également avoir des liaisons de sortie, afin que le résultat d’une fonction soit envoyé à un autre service. Par exemple, vous pourriez ajouter une liaison de sortie vers une base de données et renvoyer l’événement IoT Hub depuis la fonction ; il serait alors automatiquement inséré dans la base de données.

    ✅ Faites quelques recherches : consultez la documentation sur les liaisons dans la documentation [Concepts relatifs aux déclencheurs et aux liaisons Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    La section `bindings` contient la configuration de la liaison. Voici les valeurs qui vous intéressent :

  * `"type": "eventHubTrigger"` - indique à la fonction qu’elle doit écouter les événements d’un hub d’événements
  * `"name": "events"` - il s’agit du nom du paramètre à utiliser pour les événements Event Hubs. Il correspond au nom du paramètre dans la fonction `main` du code Python.
  * `"direction": "in"` - il s’agit d’une liaison d’entrée : les données du hub d’événements sont transmises à la fonction
  * `"connection": ""` - définit le nom du paramètre à partir duquel lire la chaîne de connexion. Lors d’une exécution locale, cette valeur sera lue dans le fichier `local.settings.json` .

    > 💁 La chaîne de connexion ne peut pas être stockée dans le fichier `function.json` , elle doit être lue depuis les paramètres. Cela évite d’exposer accidentellement votre chaîne de connexion.

1. En raison d’ [un bogue dans le modèle Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), le champ `function.json` a une valeur incorrecte pour le champ `cardinality` . Remplacez la valeur de ce champ par `many` au lieu de `one`:

    ```json
    "cardinality": "one",
    ```

1. Mettez à jour la valeur de `"connection"` dans le fichier `function.json` pour qu’elle pointe vers la nouvelle valeur que vous avez ajoutée au fichier `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 N’oubliez pas : cette valeur doit pointer vers le paramètre, et non contenir la chaîne de connexion elle-même.

1. La chaîne de connexion contient la valeur `eventHubName` , donc la valeur correspondante dans le fichier `function.json` doit être effacée. Remplacez-la par une chaîne vide :

    ```json
    "eventHubName": "",
    ```

### Exercice : exécuter le déclencheur d’événement

1. Assurez-vous que le moniteur d’événements IoT Hub n’est pas en cours d’exécution. S’il fonctionne en même temps que l’application Functions, celle-ci ne pourra pas se connecter et consommer les événements.

    > 💁 Plusieurs applications peuvent se connecter aux points de terminaison IoT Hub en utilisant différents *groupes de consommateurs*. . Ces groupes seront abordés dans une leçon ultérieure.

1. Pour exécuter l’application Functions, lancez la commande suivante depuis le terminal de VS Code.

    ```sh
    func start
    ```

    L’application Functions démarre et détecte la fonction `iot-hub-trigger` . Elle traite ensuite tous les événements qui ont été envoyés à IoT Hub au cours de la dernière journée.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    Chaque appel de la fonction sera encadré par un bloc `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` dans la sortie, ce qui vous permettra de voir combien de messages ont été traités lors de chaque appel de la fonction.

1. Assurez-vous que votre appareil IoT fonctionne. Vous verrez de nouveaux messages d’humidité du sol apparaître dans l’application Functions.

1. Arrêtez puis redémarrez l’application Functions. Vous constaterez qu’elle ne traite pas à nouveau les anciens messages ; elle traite uniquement les nouveaux.

> 💁 VS Code prend également en charge le débogage de vos Functions. Vous pouvez définir des points d’arrêt en cliquant dans la marge à côté du début de chaque ligne de code, ou en plaçant le curseur sur une ligne de code puis en sélectionnant *Exécuter -> Activer/désactiver le point d’arrêt*, ou en appuyant sur `F9`. Vous pouvez lancer le débogueur en sélectionnant *Exécuter -> Démarrer le débogage*, en appuyant sur `F5`, ou en sélectionnant le volet *Exécuter et déboguer* puis le bouton **Démarrer le débogage** . Vous pourrez ainsi voir les détails des événements en cours de traitement.

#### Dépannage

* Si vous obtenez l’erreur suivante :

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Vérifiez qu’Azurite est en cours d’exécution et que vous avez défini la valeur `AzureWebJobsStorage` dans le fichier `local.settings.json` sur `UseDevelopmentStorage=true`.

* Si vous obtenez l’erreur suivante :

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Vérifiez que vous avez défini la valeur `cardinality` dans le fichier `function.json` sur `one`.

* Si vous obtenez l’erreur suivante :

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Vérifiez que vous avez défini la valeur `eventHubName` dans le fichier `function.json` sur une chaîne vide.

## Envoyer des requêtes de méthode directe depuis du code sans serveur

Jusqu’à présent, votre application Functions écoute les messages provenant d’IoT Hub à l’aide du point de terminaison compatible avec Event Hubs. Vous devez maintenant envoyer des commandes à l’appareil IoT. Pour cela, vous utiliserez une autre connexion à IoT Hub, via le *Gestionnaire du registre*. Le Gestionnaire du registre est un outil qui vous permet de voir quels appareils sont inscrits auprès d’IoT Hub et de communiquer avec eux en envoyant des messages du cloud vers l’appareil, des requêtes de méthode directe ou des mises à jour du jumeau d’appareil. Vous pouvez également l’utiliser pour inscrire, mettre à jour ou supprimer des appareils IoT dans IoT Hub.

Pour vous connecter au Gestionnaire du registre, vous avez besoin d’une chaîne de connexion.

### Exercice : obtenir la chaîne de connexion du Gestionnaire du registre

1. Pour obtenir la chaîne de connexion, exécutez la commande suivante :

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Remplacez `<hub_name>` par le nom que vous avez utilisé pour votre IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Dans VS Code, ouvrez le fichier `local.settings.json` . Ajoutez la valeur supplémentaire suivante dans la section `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Remplacez `<connection string>` par la valeur de l’étape précédente. Vous devrez ajouter une virgule après la ligne ci-dessus pour que le JSON soit valide.

### Exercice : envoyer une requête de méthode directe à un appareil

1. Le SDK du Gestionnaire du registre est disponible sous la forme d’un package Pip. Ajoutez la ligne suivante au fichier `requirements.txt` pour ajouter ce package aux dépendances :

    ```sh
    azure-iot-hub
    ```

1. Vérifiez que l’environnement virtuel est activé dans le terminal de VS Code, puis exécutez la commande suivante pour installer les packages Pip :

    ```sh
    pip install -r requirements.txt
    ```

1. Ajoutez les importations suivantes au fichier `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Ces importations incluent certaines bibliothèques système ainsi que les bibliothèques permettant d’interagir avec le Gestionnaire du registre et d’envoyer des requêtes de méthode directe.

1. Supprimez le code contenu dans la méthode `main` , mais conservez la méthode elle-même.

1. Dans la méthode `main` , ajoutez le code suivant :

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Ce code extrait le corps de l’événement, qui contient le message JSON envoyé par l’appareil IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Ajoutez le code suivant en dessous :

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Ce code récupère l’humidité du sol à partir du message. Il vérifie ensuite cette valeur et, selon le résultat, crée une classe auxiliaire pour la requête de méthode directe destinée à `relay_on` ou à `relay_off` la méthode directe. La requête de méthode ne nécessite aucune charge utile ; un document JSON vide est donc envoyé.

1. Ajoutez le code suivant en dessous :

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Ce code charge le fichier `REGISTRY_MANAGER_CONNECTION_STRING` depuis le fichier `local.settings.json` . Les valeurs de ce fichier sont mises à disposition sous forme de variables d’environnement ; vous pouvez les lire à l’aide de la fonction `os.environ` , qui renvoie un dictionnaire contenant toutes les variables d’environnement.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Ajoutez le code suivant ci-dessous :

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Ce code indique au gestionnaire de registre d’envoyer la requête de méthode directe à l’appareil qui a envoyé la télémétrie.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Exécutez l’application Functions et assurez-vous que votre appareil IoT envoie des données. Vous verrez les messages traités et les requêtes de méthode directe envoyées. Déplacez le capteur d’humidité du sol dans et hors du sol pour voir les valeurs changer et le relais s’activer et se désactiver

> 💁 Vous trouverez ce code dans le [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) dossier.

## Déployez votre code sans serveur dans le cloud

Votre code fonctionne maintenant localement ; l’étape suivante consiste donc à déployer l’application Functions dans le cloud.

### Tâche - créer les ressources cloud

Votre application Functions doit être déployée dans une ressource Functions App sur Azure, située dans le groupe de ressources que vous avez créé pour votre IoT Hub. Vous devrez également créer un compte de stockage dans Azure pour remplacer celui émulé que vous exécutez localement.

1. Exécutez la commande suivante pour créer un compte de stockage :

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Remplacez `<storage_name>` par un nom pour votre compte de stockage. Celui-ci doit être unique à l’échelle mondiale, car il fait partie de l’URL utilisée pour accéder au compte de stockage. Vous ne pouvez utiliser que des lettres minuscules et des chiffres dans ce nom, aucun autre caractère, et sa longueur est limitée à 24 caractères. Utilisez quelque chose comme `sms` et ajoutez à la fin un identifiant unique, comme quelques mots aléatoires ou votre nom.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Exécutez la commande suivante pour créer une Function App :

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Remplacez `<location>` par l’emplacement utilisé lors de la création du groupe de ressources dans la leçon précédente.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Tâche - charger les paramètres de votre application

Lors du développement de votre application Functions, vous avez stocké certains paramètres dans le `local.settings.json` fichier pour les chaînes de connexion de votre IoT Hub. Ceux-ci doivent être enregistrés dans les paramètres d’application de votre Function App sur Azure afin que votre code puisse les utiliser.

> 🎓 Le `local.settings.json` fichier est uniquement destiné aux paramètres de développement local et ne doit pas être ajouté au contrôle de version du code source, par exemple sur GitHub. Lors du déploiement dans le cloud, ce sont les paramètres d’application qui sont utilisés. Les paramètres d’application sont des paires clé/valeur hébergées dans le cloud et lues à partir de variables d’environnement, soit dans votre code, soit par le runtime lors de la connexion de votre code à IoT Hub.

1. Exécutez la commande suivante pour définir le paramètre `IOT_HUB_CONNECTION_STRING` dans les paramètres d’application de la Function App :

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Remplacez `<functions_app_name>` par le nom que vous avez utilisé pour votre Function App.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Répétez l’étape ci-dessus, mais définissez la valeur de `REGISTRY_MANAGER_CONNECTION_STRING` sur la valeur correspondante de votre `local.settings.json` fichier.

Lorsque vous exécutez ces commandes, elles affichent également la liste de tous les paramètres d’application de l’application de fonction. Vous pouvez l’utiliser pour vérifier que vos valeurs sont correctement définies.

> 💁 Vous verrez qu’une valeur est déjà définie pour `AzureWebJobsStorage`. Dans votre `local.settings.json` fichier, cette valeur était définie pour utiliser l’émulateur de stockage local. Lors de la création de la Function App, vous avez passé le compte de stockage en paramètre ; cette valeur est alors définie automatiquement dans ce paramètre.

### Tâche - déployer votre application Functions dans le cloud

Maintenant que l’application Functions est prête, votre code peut être déployé.

1. Exécutez la commande suivante depuis le terminal VS Code pour publier votre application Functions :

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Remplacez `<functions_app_name>` par le nom que vous avez utilisé pour votre Function App.

Le code sera empaqueté et envoyé à la Function App, où il sera déployé et démarré. De nombreux messages s’afficheront dans la console, jusqu’à une confirmation du déploiement et une liste des fonctions déployées. Dans ce cas, la liste ne contiendra que le déclencheur.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Assurez-vous que votre appareil IoT est en cours d’exécution. Modifiez le niveau d’humidité en ajustant l’humidité du sol, ou en déplaçant le capteur dans et hors du sol. Vous verrez le relais s’activer et se désactiver à mesure que l’humidité du sol change.

---

## 🚀 Défi

Dans la leçon précédente, vous avez géré la temporisation du relais en vous désabonnant des messages MQTT lorsque le relais était activé, et pendant un court moment après sa désactivation. Vous ne pouvez pas utiliser cette méthode ici : vous ne pouvez pas désabonner le déclencheur IoT Hub.

Réfléchissez aux différentes façons de gérer cela dans votre application Functions.

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Révision et étude personnelle

* Renseignez-vous sur l’informatique sans serveur sur la [page Wikipédia sur l’informatique sans serveur](https://wikipedia.org/wiki/Serverless_computing)
* Découvrez l’utilisation du sans serveur sur Azure, avec d’autres exemples, dans l’article de blog [Passez au sans serveur pour vos besoins IoT, article de blog Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Découvrez-en davantage sur Azure Functions sur la [chaîne YouTube Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Devoir

[Ajouter une commande manuelle du relais](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->