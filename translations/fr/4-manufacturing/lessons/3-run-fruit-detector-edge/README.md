# Exécuter votre détecteur de fruits en périphérie

![Vue d’ensemble de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnote par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette vidéo présente l’exécution de classificateurs d’images sur des appareils IoT, le sujet abordé dans cette leçon.

[![Custom Vision AI sur Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Quiz préliminaire

[Quiz préliminaire](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Introduction

Dans la leçon précédente, vous avez utilisé votre classificateur d’images pour classer des fruits mûrs et non mûrs, en envoyant via Internet à un service cloud une image capturée par la caméra de votre appareil IoT. Ces appels prennent du temps, coûtent de l’argent et, selon le type de données d’image que vous utilisez, peuvent avoir des implications en matière de confidentialité.

Dans cette leçon, vous allez découvrir comment exécuter des modèles d’apprentissage automatique (AA) en périphérie, sur des appareils IoT connectés à votre propre réseau plutôt que dans le cloud. Vous découvrirez les avantages et les inconvénients de l’informatique en périphérie par rapport à l’informatique cloud, comment déployer votre modèle d’IA en périphérie et comment y accéder depuis votre appareil IoT.

Dans cette leçon, nous aborderons :

* [Informatique en périphérie](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Enregistrer un appareil IoT Edge](#register-an-iot-edge-device)
* [Configurer un appareil IoT Edge](#set-up-an-iot-edge-device)
* [Exporter votre modèle](#export-your-model)
* [Préparer votre conteneur pour le déploiement](#prepare-your-container-for-deployment)
* [Déployer votre conteneur](#deploy-your-container)
* [Utiliser votre appareil IoT Edge](#use-your-iot-edge-device)

## Informatique en périphérie

L’informatique en périphérie consiste à traiter les données IoT aussi près que possible de leur lieu de production. Au lieu d’effectuer ce traitement dans le cloud, on le déplace à la périphérie du cloud, c’est-à-dire sur votre réseau interne.

![Schéma d’architecture montrant des services Internet dans le cloud et des appareils IoT sur un réseau local](../../../../../translated_images/fr/cloud-without-edge.b4da641f6022c95e.webp)

Dans les leçons précédentes, vous avez utilisé des appareils qui collectaient des données et les envoyaient dans le cloud pour y être analysées, où s’exécutaient des fonctions sans serveur ou des modèles d’IA.

![Schéma d’architecture montrant des appareils IoT sur un réseau local connectés à des appareils de périphérie, lesquels sont connectés au cloud](../../../../../translated_images/fr/cloud-with-edge.1e26462c62c126fe.webp)

L’informatique en périphérie consiste à déplacer certains services du cloud vers des ordinateurs exécutés sur le même réseau que les appareils IoT, qui ne communiquent avec le cloud qu’en cas de besoin. Par exemple, vous pouvez exécuter des modèles d’IA sur des appareils de périphérie pour déterminer si des fruits sont mûrs, et n’envoyer au cloud que des données analytiques, comme le nombre de fruits mûrs par rapport aux fruits non mûrs.

✅ Réfléchissez aux applications IoT que vous avez développées jusqu’à présent. Quelles parties pourraient être déplacées en périphérie ?

### Avantages

Les avantages de l’informatique en périphérie sont les suivants :

1. **Rapidité** - l’informatique en périphérie est idéale pour les données sensibles au facteur temps, car les actions sont effectuées sur le même réseau que l’appareil, au lieu de passer par Internet. Cela permet d’obtenir des vitesses plus élevées, car les réseaux internes peuvent être considérablement plus rapides que les connexions Internet et les données parcourent une distance beaucoup plus courte.

    > 💁 Même si les câbles optiques utilisés pour les connexions Internet permettent aux données de voyager à la vitesse de la lumière, celles-ci peuvent mettre du temps à parcourir le monde jusqu’aux fournisseurs de services cloud. Par exemple, si vous envoyez des données depuis l’Europe vers des services cloud aux États-Unis, il faut au moins 28 ms pour que les données traversent l’Atlantique dans un câble optique, sans même tenir compte du temps nécessaire pour atteindre le câble transatlantique, convertir les signaux électriques en signaux lumineux puis effectuer la conversion inverse à l’autre extrémité, et enfin passer du câble optique au fournisseur de services cloud.

    L’informatique en périphérie nécessite également moins de trafic réseau, ce qui réduit le risque de ralentissement de vos données dû à l’encombrement de la bande passante limitée disponible pour une connexion Internet.

1. **Accessibilité à distance** - l’informatique en périphérie fonctionne lorsque la connectivité est limitée ou inexistante, ou lorsqu’elle est trop coûteuse pour être utilisée en continu. C’est le cas, par exemple, dans les zones touchées par des catastrophes humanitaires, où les infrastructures sont limitées, ou dans les pays en développement.

1. **Coûts réduits** - la collecte, le stockage et l’analyse des données, ainsi que le déclenchement d’actions sur l’appareil de périphérie, réduisent l’utilisation des services cloud, ce qui peut diminuer le coût global de votre application IoT. On observe récemment une hausse du nombre d’appareils conçus pour l’informatique en périphérie, comme les cartes accélératrices d’IA telles que la [Jetson Nano de NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), qui peut exécuter des charges de travail d’IA grâce à du matériel doté d’un GPU sur des appareils coûtant moins de$100.

1. **Confidentialité et sécurité** - avec l’informatique en périphérie, les données restent sur votre réseau et ne sont pas envoyées dans le cloud. Cette solution est souvent privilégiée pour les informations sensibles et permettant d’identifier personnellement une personne, notamment parce qu’il n’est pas nécessaire de conserver les données après leur analyse, ce qui réduit considérablement le risque de fuite. Les données médicales et les images de caméras de sécurité en sont des exemples.

1. **Gestion des appareils non sécurisés** - si vous possédez des appareils présentant des failles de sécurité connues que vous ne souhaitez pas connecter directement à votre réseau ou à Internet, vous pouvez les connecter à un réseau séparé, relié à un appareil IoT Edge faisant office de passerelle. Cet appareil de périphérie peut également être connecté à votre réseau plus étendu ou à Internet, et gérer les flux de données dans les deux sens.

1. **Prise en charge des appareils incompatibles** - si vous possédez des appareils qui ne peuvent pas se connecter à IoT Hub, par exemple des appareils qui ne peuvent utiliser que des connexions HTTP ou qui ne disposent que du Bluetooth pour se connecter, vous pouvez utiliser un appareil IoT Edge comme passerelle pour transférer les messages vers IoT Hub.

✅ Faites des recherches : quels autres avantages l’informatique en périphérie pourrait-elle présenter ?

### Inconvénients

L’informatique en périphérie présente des inconvénients, et le cloud peut parfois être préférable :

1. **Évolutivité et flexibilité** - l’informatique cloud peut s’adapter en temps réel aux besoins du réseau et des données en ajoutant ou en réduisant des serveurs et d’autres ressources. Pour ajouter des ordinateurs de périphérie, il faut installer manuellement d’autres appareils.

1. **Fiabilité et résilience** - l’informatique cloud fournit plusieurs serveurs, souvent répartis sur plusieurs sites, afin d’assurer la redondance et la reprise après sinistre. Pour obtenir le même niveau de redondance en périphérie, il faut réaliser d’importants investissements et effectuer de nombreux travaux de configuration.

1. **Maintenance** - les fournisseurs de services cloud assurent la maintenance et les mises à jour du système.

✅ Faites des recherches : quels autres inconvénients l’informatique en périphérie pourrait-elle présenter ?

Les inconvénients sont en réalité l’inverse des avantages du cloud : vous devez construire et gérer ces appareils vous-même, au lieu de vous appuyer sur l’expertise et les capacités des fournisseurs de services cloud.

Certains risques sont atténués par la nature même de l’informatique en périphérie. Par exemple, si un appareil de périphérie installé dans une usine recueille des données sur des machines, vous n’avez pas à envisager certains scénarios de reprise après sinistre. Si l’usine subit une coupure de courant, vous n’avez pas besoin d’un appareil de périphérie de secours, car les machines qui génèrent les données traitées par l’appareil de périphérie seront elles aussi privées d’alimentation.

Pour les systèmes IoT, vous aurez souvent besoin de combiner informatique cloud et informatique en périphérie, en tirant parti de chaque service selon les besoins du système, de ses clients et de ses responsables de maintenance.

## Azure IoT Edge

![Logo Azure IoT Edge](../../../../../translated_images/fr/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge est un service qui peut vous aider à déplacer des charges de travail du cloud vers la périphérie. Vous configurez un appareil comme appareil de périphérie, puis vous pouvez y déployer du code depuis le cloud. Vous pouvez ainsi combiner les capacités du cloud et de la périphérie.

> 🎓 *Charges de travail* est un terme qui désigne tout service effectuant un travail quelconque, comme des modèles d’IA, des applications ou des fonctions sans serveur.

Par exemple, vous pouvez entraîner un classificateur d’images dans le cloud, puis le déployer depuis le cloud sur un appareil de périphérie. Votre appareil IoT envoie alors les images à l’appareil de périphérie pour les classifier, au lieu de les envoyer sur Internet. Si vous devez déployer une nouvelle version du modèle, vous pouvez l’entraîner dans le cloud et utiliser IoT Edge pour mettre à jour le modèle sur l’appareil de périphérie.

> 🎓 Les logiciels déployés sur IoT Edge sont appelés *modules*. Par défaut, IoT Edge exécute des modules qui communiquent avec IoT Hub, comme les modules `edgeAgent` et `edgeHub` . Lors du déploiement d’un classificateur d’images, celui-ci est déployé sous la forme d’un module supplémentaire.

IoT Edge est intégré à IoT Hub. Vous pouvez donc gérer les appareils de périphérie à l’aide du même service que celui utilisé pour gérer les appareils IoT, avec le même niveau de sécurité.

IoT Edge exécute du code provenant de *conteneurs* - des applications autonomes exécutées de manière isolée des autres applications de votre ordinateur. Lorsqu’un conteneur est exécuté, il se comporte comme un ordinateur distinct fonctionnant à l’intérieur de votre ordinateur, avec ses propres logiciels, services et applications. La plupart du temps, les conteneurs ne peuvent accéder à aucun élément de votre ordinateur, sauf si vous choisissez de partager certains éléments, comme un dossier. Le conteneur expose ensuite des services par l’intermédiaire d’un port ouvert auquel vous pouvez vous connecter ou que vous pouvez exposer sur votre réseau.

![Une requête Web redirigée vers un conteneur](../../../../../translated_images/fr/container-web-browser.4ee81dd4f0d8838c.webp)

Par exemple, vous pouvez exécuter un site Web dans un conteneur sur le port 80, le port HTTP par défaut, puis l’exposer également depuis votre ordinateur sur le port 80.

✅ Faites des recherches : renseignez-vous sur les conteneurs et les services tels que Docker ou Moby.

Vous pouvez utiliser Custom Vision pour télécharger des classificateurs d’images et les déployer sous forme de conteneurs, soit en les exécutant directement sur un appareil, soit en les déployant via IoT Edge. Une fois exécutés dans un conteneur, ils sont accessibles à l’aide de la même API REST que la version cloud, mais avec un point de terminaison pointant vers l’appareil Edge sur lequel le conteneur s’exécute.

## Enregistrer un appareil IoT Edge

Pour utiliser un appareil IoT Edge, vous devez l’enregistrer dans IoT Hub.

### Tâche : enregistrer un appareil IoT Edge

1. Créez un IoT Hub dans le `fruit-quality-detector` groupe de ressources. Donnez-lui un nom unique basé sur `fruit-quality-detector`.

1. Enregistrez dans votre IoT Hub un appareil IoT Edge nommé `fruit-quality-detector-edge` La commande à utiliser est similaire à celle utilisée pour enregistrer un appareil qui n’est pas un appareil de périphérie, sauf que vous devez ajouter l’indicateur `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Remplacez `<hub_name>` par le nom de votre IoT Hub.

1. Récupérez la chaîne de connexion de votre appareil à l’aide de la commande suivante :

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Remplacez `<hub_name>` par le nom de votre IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Configurer un appareil IoT Edge

Une fois l’enregistrement de l’appareil de périphérie créé dans votre IoT Hub, vous pouvez configurer l’appareil de périphérie.

### Tâche : installer et démarrer le runtime IoT Edge

**Le runtime IoT Edge exécute uniquement des conteneurs Linux.** Il peut s’exécuter sous Linux ou sous Windows à l’aide de machines virtuelles Linux.

* Si vous utilisez un Raspberry Pi comme appareil IoT, il exécute une version prise en charge de Linux et peut héberger le runtime IoT Edge. Suivez le guide [Installer Azure IoT Edge pour Linux sur Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) pour installer IoT Edge et définir la chaîne de connexion.

    > 💁 N’oubliez pas que Raspberry Pi OS est une variante de Debian Linux.

* Si vous n’utilisez pas de Raspberry Pi, mais que vous disposez d’un ordinateur Linux, vous pouvez y exécuter le runtime IoT Edge. Suivez le guide [Installer Azure IoT Edge pour Linux sur Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) pour installer IoT Edge et définir la chaîne de connexion.

* Si vous utilisez Windows, vous pouvez installer le runtime IoT Edge dans une machine virtuelle Linux en suivant la section [Installer et démarrer le runtime IoT Edge du guide de démarrage rapide « Déployer votre premier module IoT Edge sur un appareil Windows » sur Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Vous pouvez vous arrêter lorsque vous arrivez à la section *Déployer un module* .

* Si vous utilisez macOS, vous pouvez créer une machine virtuelle (MV) dans le cloud pour l’utiliser comme appareil IoT Edge. Ce sont des ordinateurs que vous pouvez créer dans le cloud et auxquels vous pouvez accéder via Internet. Vous pouvez créer une machine virtuelle Linux sur laquelle IoT Edge est installé. Suivez le guide [Créer une machine virtuelle exécutant IoT Edge](vm-iotedge.md) pour savoir comment procéder.

## Exporter votre modèle

Pour exécuter le classificateur en périphérie, vous devez l’exporter depuis Custom Vision. Custom Vision peut générer deux types de modèles : des modèles standard et des modèles compacts. Les modèles compacts utilisent différentes techniques pour réduire la taille du modèle afin qu’il soit suffisamment petit pour être téléchargé et déployé sur des appareils IoT.

Lors de la création du classificateur d’images, vous avez utilisé le domaine *Food* , une version du modèle optimisée pour l’entraînement sur des images d’aliments. Dans Custom Vision, vous pouvez modifier le domaine de votre projet et entraîner un nouveau modèle avec vos données d’entraînement et le nouveau domaine. Tous les domaines pris en charge par Custom Vision sont disponibles en versions standard et compacte.

### Tâche : entraîner votre modèle avec le domaine Food (compact) »

1. Ouvrez le portail Custom Vision à l’adresse [CustomVision.ai](https://customvision.ai) et connectez-vous si ce n’est pas déjà fait. Ouvrez ensuite votre `fruit-quality-detector` projet.

1. Sélectionnez le bouton **Paramètres** (icône (⚙))

1. Dans la liste des *domaines* , sélectionnez *Food (compact)*

1. Sous *Capacités d’exportation*, vérifiez que *Plateformes de base (Tensorflow, CoreML, ONNX, ...)* est sélectionné.

1. En bas de la page Paramètres, sélectionnez **Enregistrer les modifications**.

1. Réentraînez le modèle à l’aide du bouton **Entraîner** en sélectionnant *Entraînement rapide*.

### Tâche - exporter votre modèle

Une fois le modèle entraîné, il doit être exporté sous forme de conteneur.

1. Sélectionnez l’onglet **Performances** et trouvez votre dernière itération entraînée à l’aide du domaine compact.

1. Sélectionnez le bouton **Exporter** en haut.

1. Sélectionnez **DockerFile**, puis choisissez une version correspondant à votre appareil périphérique :

    * Si vous exécutez IoT Edge sur un ordinateur Linux, un ordinateur Windows ou une machine virtuelle, sélectionnez la version *Linux* .
    * Si vous exécutez IoT Edge sur un Raspberry Pi, sélectionnez la version *ARM (Raspberry Pi 3)* .

    > 🎓 Docker est l’un des outils les plus populaires pour gérer les conteneurs, et un DockerFile est un ensemble d’instructions expliquant comment configurer le conteneur.

1. Sélectionnez **Exporter** pour que Custom Vision crée les fichiers nécessaires, puis **Télécharger** pour les télécharger dans un fichier zip.

1. Enregistrez les fichiers sur votre ordinateur, puis décompressez le dossier.

## Préparer votre conteneur pour le déploiement

![Les conteneurs sont créés, puis envoyés vers un registre de conteneurs, avant d’être déployés depuis ce registre sur un appareil périphérique à l’aide d’IoT Edge](../../../../../translated_images/fr/container-edge-flow.c246050dd60ceefd.webp)

Une fois votre modèle téléchargé, il doit être intégré à un conteneur, puis envoyé vers un registre de conteneurs, un emplacement en ligne où vous pouvez stocker des conteneurs. IoT Edge peut ensuite télécharger le conteneur depuis le registre et l’envoyer vers votre appareil.

![Le logo d’Azure Container Registry](../../../../../translated_images/fr/azure-container-registry-logo.09494206991d4b29.webp)

Le registre de conteneurs que vous utiliserez pour cette leçon est Azure Container Registry. Ce service n’est pas gratuit ; pour économiser de l’argent, veillez donc à [nettoyer votre projet](../../../clean-up.md) une fois que vous avez terminé.

> 💁 Vous pouvez consulter les coûts d’utilisation d’Azure Container Registry sur la [page des tarifs d’Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Tâche - installer Docker

Pour créer et déployer le classificateur, vous devrez peut-être installer [Docker](https://www.docker.com/).

Vous n’aurez besoin de le faire que si vous prévoyez de créer votre conteneur depuis un appareil différent de celui sur lequel IoT Edge est installé. Docker est installé lors de l’installation d’IoT Edge.

1. Si vous créez le conteneur Docker sur un appareil différent de votre appareil IoT Edge, suivez les instructions d’installation de Docker sur la [page d’installation de Docker](https://www.docker.com/products/docker-desktop) pour installer Docker Desktop ou le moteur Docker. Assurez-vous qu’il est en cours d’exécution après l’installation.

### Tâche - créer une ressource de registre de conteneurs

1. Exécutez la commande suivante dans votre terminal ou à l’invite de commandes pour créer une ressource Azure Container Registry :

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Remplacez `<Container registry name>` par un nom unique pour votre registre de conteneurs, composé uniquement de lettres et de chiffres. Choisissez-le en vous basant sur `fruitqualitydetector`. Ce nom fait partie de l’URL permettant d’accéder au registre de conteneurs ; il doit donc être unique à l’échelle mondiale.

1. Connectez-vous à Azure Container Registry à l’aide de la commande suivante :

    ```sh
    az acr login --name <Container registry name>
    ```

    Remplacez `<Container registry name>` par le nom que vous avez utilisé pour votre registre de conteneurs.

1. Activez le mode administrateur pour le registre de conteneurs afin de pouvoir générer un mot de passe, à l’aide de la commande suivante :

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Remplacez `<Container registry name>` par le nom que vous avez utilisé pour votre registre de conteneurs.

1. Générez des mots de passe pour votre registre de conteneurs à l’aide de la commande suivante :

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Remplacez `<Container registry name>` par le nom que vous avez utilisé pour votre registre de conteneurs.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Tâche - créer votre conteneur

Le fichier que vous avez téléchargé depuis Custom Vision était un DockerFile contenant des instructions expliquant comment créer le conteneur, ainsi que le code de l’application qui s’exécutera à l’intérieur du conteneur pour héberger votre modèle Custom Vision et une API REST permettant de l’appeler. Vous pouvez utiliser Docker pour créer un conteneur balisé à partir du DockerFile, puis l’envoyer vers votre registre de conteneurs.

> 🎓 Les conteneurs reçoivent une balise qui définit leur nom et leur version. Lorsque vous devez mettre à jour un conteneur, vous pouvez le créer avec la même balise, mais avec une version plus récente.

1. Ouvrez votre terminal ou l’invite de commandes et accédez au modèle décompressé que vous avez téléchargé depuis Custom Vision.

1. Exécutez la commande suivante pour créer et baliser l’image :

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Remplacez `<platform>` par la plateforme sur laquelle ce conteneur s’exécutera. Si vous exécutez IoT Edge sur un Raspberry Pi, définissez cette valeur sur `linux/armhf`, sinon définissez-la sur `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### Tâche - envoyer votre conteneur vers votre registre de conteneurs

1. Utilisez la commande suivante pour envoyer votre conteneur vers votre registre de conteneurs :

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Remplacez `<Container registry name>` par le nom que vous avez utilisé pour votre registre de conteneurs.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. Pour vérifier l’envoi, vous pouvez répertorier les conteneurs de votre registre à l’aide de la commande suivante :

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Remplacez `<Container registry name>` par le nom que vous avez utilisé pour votre registre de conteneurs.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Votre classificateur apparaîtra dans le résultat.

## Déployer votre conteneur

Votre conteneur peut maintenant être déployé sur votre appareil IoT Edge. Pour le déployer, vous devez définir un manifeste de déploiement, un document JSON qui répertorie les modules à déployer sur l’appareil périphérique.

### Tâche - créer le manifeste de déploiement

1. Créez un fichier nommé `deployment.json` quelque part sur votre ordinateur.

1. Ajoutez le contenu suivant à ce fichier :

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 Vous trouverez ce fichier dans le dossier [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Depuis le dossier contenant votre manifeste de déploiement, exécutez la commande suivante :

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Remplacez `<hub_name>` par le nom de votre IoT Hub.

    The image classifier module will be deployed to your edge device.

### Tâche - vérifier que le classificateur est en cours d’exécution

1. Connectez-vous à l’appareil IoT Edge :

    * Si vous utilisez un Raspberry Pi pour exécuter IoT Edge, connectez-vous avec ssh depuis votre terminal ou via une session SSH à distance dans VS Code
    * Si vous exécutez IoT Edge dans un conteneur Linux sous Windows, suivez les étapes du guide [Vérifier la bonne configuration](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) pour vous connecter à l’appareil IoT Edge.
    * Si vous exécutez IoT Edge sur une machine virtuelle, vous pouvez vous y connecter en SSH à l’aide du `adminUsername` et du `password` que vous avez définis lors de la création de la machine virtuelle, et en utilisant son adresse IP ou son nom DNS :

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Ou :

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Saisissez votre mot de passe lorsque vous y êtes invité

1. Une fois connecté, exécutez la commande suivante pour obtenir la liste des modules IoT Edge :

    ```sh
    iotedge list
    ```

    > 💁 Vous devrez peut-être exécuter cette commande avec `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Vérifiez les journaux du module Image classifier à l’aide de la commande suivante :

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Vous devrez peut-être exécuter cette commande avec `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### Tâche - tester le classificateur d’images

1. Vous pouvez utiliser CURL pour tester le classificateur d’images à l’aide de l’adresse IP ou du nom d’hôte de l’ordinateur exécutant l’agent IoT Edge. Trouvez l’adresse IP :

    * Si vous utilisez la même machine que celle où IoT Edge est exécuté, vous pouvez utiliser `localhost` comme nom d’hôte.
    * Si vous utilisez une machine virtuelle, vous pouvez utiliser son adresse IP ou son nom DNS
    * Sinon, vous pouvez obtenir l’adresse IP de la machine exécutant IoT Edge :
      * Sous Windows 10, suivez le guide [Trouver votre adresse IP](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * Sous macOS, suivez le guide [Comment trouver votre adresse IP sur un Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Sous Linux, consultez la section consacrée à la recherche de votre adresse IP privée dans le guide [Comment trouver votre adresse IP sous Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Vous pouvez tester le conteneur avec un fichier local en exécutant la commande curl suivante :

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Remplacez `<IP address or name>` par l’adresse IP ou le nom d’hôte de l’ordinateur exécutant IoT Edge. Remplacez `<file_Name>` par le nom du fichier à tester.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 Il n’est pas nécessaire de fournir une clé de prédiction ici, car aucune ressource Azure n’est utilisée. La sécurité serait plutôt configurée sur le réseau interne en fonction de ses exigences de sécurité, au lieu de dépendre d’un point de terminaison public et d’une clé API.

## Utiliser votre appareil IoT Edge

Maintenant que votre classificateur d’images a été déployé sur un appareil IoT Edge, vous pouvez l’utiliser depuis votre appareil IoT.

### Tâche - utiliser votre appareil IoT Edge

Suivez le guide correspondant pour classifier des images à l’aide du classificateur IoT Edge :

* [Arduino - Wio Terminal](wio-terminal.md)
* [Ordinateur monocarte - Raspberry Pi/Appareil IoT virtuel](single-board-computer.md)

### Réentraînement du modèle

L’un des inconvénients de l’exécution de classificateurs d’images sur IoT Edge est qu’ils ne sont pas connectés à votre projet Custom Vision. Si vous consultez l’onglet **Prédictions** dans Custom Vision, vous ne verrez pas les images classifiées à l’aide du classificateur exécuté sur la périphérie.

C’est le comportement attendu : les images ne sont pas envoyées dans le cloud pour être classifiées et ne seront donc pas disponibles dans le cloud. L’un des avantages d’IoT Edge est la confidentialité, qui garantit que les images ne quittent pas votre réseau. Un autre avantage est de pouvoir travailler hors ligne et de ne pas dépendre du téléversement des images lorsque l’appareil n’a pas de connexion Internet. L’inconvénient concerne l’amélioration de votre modèle : vous devrez mettre en œuvre une autre méthode de stockage des images afin de pouvoir les reclassifier manuellement pour améliorer et réentraîner le classificateur d’images.

✅ Réfléchissez aux moyens de téléverser des images pour réentraîner le classificateur.

---

## 🚀 Défi

L’exécution de modèles d’IA sur des appareils périphériques peut être plus rapide que dans le cloud, car le trajet réseau est plus court. Elle peut aussi être plus lente, car le matériel qui exécute le modèle n’est peut-être pas aussi puissant que le cloud.

Effectuez quelques mesures et comparez la rapidité de l’appel à votre appareil périphérique à celle de l’appel au cloud. Réfléchissez aux raisons qui pourraient expliquer une différence, ou l’absence de différence. Faites des recherches sur les moyens d’accélérer l’exécution des modèles d’IA en périphérie à l’aide de matériel spécialisé.

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Révision et étude personnelle

* Pour en savoir plus sur les conteneurs, consultez la [page sur la virtualisation au niveau du système d’exploitation sur Wikipedia](https://wikipedia.org/wiki/OS-level_virtualization)
* Pour en savoir plus sur l’informatique en périphérie, et notamment sur la façon dont la 5G peut contribuer à son développement, consultez l’ [article « Qu’est-ce que l’informatique en périphérie et pourquoi est-elle importante ? » sur NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Découvrez comment exécuter des services d’IA dans IoT Edge en regardant l’ [épisode Learn Live de Microsoft Channel9 sur l’utilisation d’Azure IoT Edge avec un service d’IA préconfiguré en périphérie pour détecter la langue](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Devoir

[Exécuter d’autres services en périphérie](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->