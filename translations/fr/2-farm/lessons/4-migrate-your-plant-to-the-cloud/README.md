# Migrez votre plante vers le cloud

![Aperçu de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote réalisée par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette leçon a été présentée dans le cadre de la série [Projet 2 - Agriculture numérique du cours IoT pour débutants](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Connectez votre appareil au cloud avec Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Quiz préalable à la leçon

[Quiz préalable à la leçon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Introduction

Dans la dernière leçon, vous avez appris à connecter votre plante à un courtier MQTT et à commander un relais depuis du code serveur exécuté localement. Cela constitue le cœur du type de système d’arrosage automatisé connecté à Internet que l’on utilise aussi bien pour des plantes individuelles à la maison que dans des exploitations agricoles commerciales.

L’appareil IoT communiquait avec un courtier MQTT public afin de démontrer les principes, mais ce n’est pas la méthode la plus fiable ni la plus sécurisée. Dans cette leçon, vous découvrirez le cloud et les capacités IoT offertes par les services de cloud public. Vous apprendrez également à migrer votre plante du courtier MQTT public vers l’un de ces services cloud.

Dans cette leçon, nous aborderons les sujets suivants :

* [Qu’est-ce que le cloud ?](#what-is-the-cloud)
* [Créer un abonnement cloud](#create-a-cloud-subscription)
* [Services IoT dans le cloud](#cloud-iot-services)
* [Créer un service IoT dans le cloud](#create-an-iot-service-in-the-cloud)
* [Communiquer avec IoT Hub](#communicate-with-iot-hub)
* [Connecter votre appareil au service IoT](#connect-your-device-to-the-iot-service)

## Qu’est-ce que le cloud ?

Avant l’avènement du cloud, lorsqu’une entreprise voulait fournir des services à ses employés (comme des bases de données ou du stockage de fichiers), ou au public (comme des sites web), elle construisait et exploitait un centre de données. Il pouvait s’agir d’une pièce contenant quelques ordinateurs ou d’un bâtiment abritant de nombreux ordinateurs. L’entreprise gérait tout, notamment :

* L’achat des ordinateurs
* La maintenance du matériel
* L’alimentation électrique et le refroidissement
* La mise en réseau
* La sécurité, notamment la sécurisation du bâtiment et des logiciels sur les ordinateurs
* L’installation et les mises à jour des logiciels

Cela pouvait coûter très cher, nécessiter un large éventail de personnes qualifiées et rendre les changements très lents lorsqu’ils étaient nécessaires. Par exemple, si une boutique en ligne devait anticiper une forte activité pendant les fêtes, elle devait s’y prendre des mois à l’avance pour acheter du matériel supplémentaire, le configurer, l’installer et installer les logiciels nécessaires à la gestion des ventes. Une fois les fêtes passées et les ventes retombées, elle se retrouvait avec des ordinateurs déjà payés, mais inutilisés jusqu’à la prochaine période de forte activité.

✅ Pensez-vous que cela permettrait aux entreprises d’évoluer rapidement ? Si un détaillant de vêtements en ligne devenait soudainement populaire parce qu’une célébrité était aperçue portant ses vêtements, pourrait-il augmenter sa puissance de calcul assez rapidement pour gérer l’afflux soudain de commandes ?

### L’ordinateur de quelqu’un d’autre

On dit souvent, pour plaisanter, que le cloud est « l’ordinateur de quelqu’un d’autre ». L’idée de départ était simple : au lieu d’acheter des ordinateurs, vous louez ceux de quelqu’un d’autre. Un prestataire de services cloud gérait de vastes centres de données. Il était chargé d’acheter et d’installer le matériel, de gérer l’alimentation électrique et le refroidissement, la mise en réseau, la sécurité des bâtiments, les mises à jour matérielles et logicielles, bref, tout. En tant que client, vous louiez les ordinateurs dont vous aviez besoin, en en louant davantage lorsque la demande augmentait, puis en réduisant leur nombre lorsque la demande baissait. Ces centres de données cloud sont répartis dans le monde entier.

![Un centre de données cloud de Microsoft](../../../../../translated_images/fr/azure-region-existing.73f704604f2aa6cb.webp)
![Extension prévue d’un centre de données cloud de Microsoft](../../../../../translated_images/fr/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Ces centres de données peuvent s’étendre sur plusieurs kilomètres carrés. Les images ci-dessus ont été prises il y a quelques années dans un centre de données cloud de Microsoft. Elles montrent sa taille initiale ainsi qu’une extension prévue. La zone dégagée pour cette extension couvre plus de 5 kilomètres carrés.

> 💁 Ces centres de données nécessitent tellement d’électricité que certains possèdent leurs propres centrales électriques. En raison de leur taille et des investissements consentis par les fournisseurs de services cloud, ils sont généralement très respectueux de l’environnement. Ils sont plus efficaces qu’un grand nombre de petits centres de données, fonctionnent principalement grâce aux énergies renouvelables et leurs fournisseurs s’efforcent de réduire les déchets, de diminuer la consommation d’eau et de replanter des forêts pour compenser celles qui ont été abattues afin de faire place aux centres de données. Pour en savoir plus sur les efforts d’un fournisseur cloud en matière de développement durable, consultez le [site consacré au développement durable d’Azure](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Faites quelques recherches : renseignez-vous sur les principaux clouds, tels que [Azure de Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) ou [GCP de Google](https://cloud.google.com). Combien de centres de données possèdent-ils et où se trouvent-ils dans le monde ?

Le cloud permet aux entreprises de réduire leurs coûts et de se concentrer sur leurs activités principales, tandis que le fournisseur prend en charge l’expertise en informatique dématérialisée. Les entreprises n’ont plus besoin de louer ou d’acheter des locaux pour leurs centres de données, de payer différents fournisseurs pour la connectivité et l’électricité, ni d’employer des spécialistes. Elles peuvent plutôt payer une facture mensuelle unique au fournisseur cloud, qui s’occupe de tout.

Le fournisseur cloud peut alors réaliser des économies d’échelle afin de réduire les coûts : il achète des ordinateurs en gros à moindre prix, investit dans des outils pour alléger le travail de maintenance et va même jusqu’à concevoir et construire son propre matériel afin d’améliorer son offre cloud.

### Microsoft Azure

Azure est le cloud de développement de Microsoft, et c’est celui que vous utiliserez pour ces leçons. La vidéo ci-dessous présente brièvement Azure :

[![Vidéo de présentation d’Azure](../../../../../translated_images/fr/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Créer un abonnement cloud

Pour utiliser les services cloud, vous devez souscrire un abonnement auprès d’un fournisseur cloud. Pour cette leçon, vous allez souscrire un abonnement Microsoft Azure. Si vous avez déjà un abonnement Azure, vous pouvez ignorer cette tâche. Les détails de l’abonnement présentés ici sont exacts au moment de la rédaction, mais ils peuvent changer.

> 💁 Si vous suivez ces leçons dans le cadre de votre scolarité, vous disposez peut-être déjà d’un abonnement Azure. Vérifiez auprès de votre enseignant.

Vous pouvez souscrire deux types d’abonnement Azure gratuit :

* **Azure pour les étudiants** - Cet abonnement est destiné aux étudiants de 18 ans et plus. Aucune carte bancaire n’est nécessaire pour vous inscrire, et vous utilisez l’adresse e-mail de votre établissement scolaire pour confirmer votre statut d’étudiant. Lors de votre inscription, vous recevez$100 $ à dépenser en ressources cloud, ainsi que des services gratuits, dont une version gratuite d’un service IoT. Cet abonnement est valable 12 mois et vous pouvez le renouveler chaque année tant que vous êtes étudiant.

* **Abonnement Azure gratuit** - Cet abonnement est destiné aux personnes qui ne sont pas étudiantes. Vous aurez besoin d’une carte bancaire pour souscrire l’abonnement, mais elle ne sera pas débitée : elle sert uniquement à vérifier que vous êtes une personne réelle et non un robot. Vous recevez $200 $ de crédit à utiliser sur n’importe quel service au cours des 30 premiers jours, ainsi que des niveaux gratuits des services Azure. Une fois votre crédit épuisé, votre carte ne sera pas débitée, sauf si vous passez à un abonnement avec paiement à l’utilisation.

> 💁 Microsoft propose également un abonnement Azure for Students Starter aux étudiants de moins de 18 ans, mais au moment de la rédaction, celui-ci ne prend pas en charge les services IoT.

### Tâche - souscrire un abonnement cloud gratuit

Si vous êtes étudiant et avez 18 ans ou plus, vous pouvez souscrire un abonnement Azure pour les étudiants. Vous devrez confirmer votre statut à l’aide d’une adresse e-mail scolaire. Vous pouvez procéder de l’une des deux manières suivantes :

* Inscrivez-vous au pack étudiant pour développeurs de GitHub sur [education.github.com/pack](https://education.github.com/pack). Vous aurez ainsi accès à de nombreux outils et offres, notamment GitHub et Microsoft Azure. Une fois inscrit au pack développeur, vous pourrez activer l’offre Azure pour les étudiants.

* Inscrivez-vous directement à un compte Azure pour les étudiants sur [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Si votre adresse e-mail scolaire n’est pas reconnue, signalez le problème dans une [demande dans ce dépôt](https://github.com/Microsoft/IoT-For-Beginners/issues) et nous verrons s’il est possible de l’ajouter à la liste d’autorisation d’Azure pour les étudiants.

Si vous n’êtes pas étudiant ou ne possédez pas d’adresse e-mail scolaire valide, vous pouvez souscrire un abonnement Azure gratuit.

* Souscrivez un abonnement Azure gratuit sur [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Services IoT dans le cloud

Le courtier MQTT public de test que vous avez utilisé est un excellent outil d’apprentissage, mais son utilisation dans un contexte commercial présente plusieurs inconvénients :

* Fiabilité : c’est un service gratuit sans aucune garantie, qui peut être arrêté à tout moment
* Sécurité : il est public, donc n’importe qui peut écouter vos données de télémétrie ou envoyer des commandes pour contrôler votre matériel
* Performances : il est conçu pour ne traiter que quelques messages de test et ne pourrait donc pas gérer un grand nombre de messages
* Découverte : il n’existe aucun moyen de savoir quels appareils sont connectés

Les services IoT dans le cloud résolvent ces problèmes. Ils sont gérés par de grands fournisseurs cloud qui investissent massivement dans leur fiabilité et sont prêts à corriger tout problème éventuel. La sécurité y est intégrée afin d’empêcher les pirates de lire vos données ou d’envoyer des commandes malveillantes. Ils offrent également de hautes performances : ils peuvent traiter des millions de messages chaque jour et s’appuient sur le cloud pour adapter leur capacité selon les besoins.

> 💁 Ces avantages sont payants, mais la plupart des fournisseurs cloud proposent une version gratuite de leur service IoT, avec un nombre limité de messages par jour ou d’appareils pouvant se connecter. Cette version gratuite suffit généralement largement à un développeur pour découvrir le service. Dans cette leçon, vous utiliserez une version gratuite.

Les appareils IoT se connectent à un service cloud à l’aide d’un SDK pour appareil (une bibliothèque qui fournit du code permettant d’utiliser les fonctionnalités du service), ou directement au moyen d’un protocole de communication tel que MQTT ou HTTP. Le SDK pour appareil est généralement la solution la plus simple, car il se charge de tout pour vous : il sait notamment à quels sujets publier des messages ou s’abonner, et comment gérer la sécurité.

![Les appareils se connectent à un service à l’aide d’un SDK pour appareil. Le code serveur se connecte également au service par l’intermédiaire d’un SDK](../../../../../translated_images/fr/iot-service-connectivity.7e873847921a5d6f.webp)

Votre appareil communique ensuite avec les autres composants de votre application par l’intermédiaire de ce service, comme lorsque vous envoyiez des données de télémétrie et receviez des commandes via MQTT. Cela se fait généralement à l’aide d’un SDK de service ou d’une bibliothèque similaire. Les messages envoyés par votre appareil arrivent au service, où les autres composants de votre application peuvent les lire, puis des messages peuvent être renvoyés à votre appareil.

![Les appareils ne disposant pas d’une clé secrète valide ne peuvent pas se connecter au service IoT](../../../../../translated_images/fr/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Ces services assurent la sécurité en répertoriant tous les appareils autorisés à se connecter et à envoyer des données. Pour cela, les appareils peuvent être préenregistrés auprès du service, ou recevoir des clés secrètes ou des certificats leur permettant de s’enregistrer auprès du service lors de leur première connexion. Les appareils inconnus ne peuvent pas se connecter : si un tel appareil essaie, le service rejette la connexion et ignore les messages qu’il envoie.

✅ Faites quelques recherches : quels sont les risques d’un service IoT ouvert auquel n’importe quel appareil ou code peut se connecter ? Pouvez-vous trouver des exemples précis de pirates ayant exploité cette situation ?

Les autres composants de votre application peuvent se connecter au service IoT, découvrir tous les appareils connectés ou enregistrés et communiquer directement avec eux, individuellement ou en masse.

> 💁 Les services IoT proposent également des fonctionnalités supplémentaires, et les fournisseurs cloud offrent d’autres services et applications qui peuvent être connectés au service. Par exemple, si vous souhaitez stocker dans une base de données tous les messages de télémétrie envoyés par l’ensemble des appareils, il suffit généralement de quelques clics dans l’outil de configuration du fournisseur cloud pour connecter le service à une base de données et y transférer les données en continu.

## Créer un service IoT dans le cloud

Maintenant que vous disposez d’un abonnement Azure, vous pouvez souscrire un service IoT. Le service IoT de Microsoft s’appelle Azure IoT Hub.

![Logo d’Azure IoT Hub](../../../../../translated_images/fr/azure-iot-hub-logo.28a19de76d0a1932.webp)

La vidéo ci-dessous présente brièvement Azure IoT Hub :

[![Vidéo de présentation d’Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Cliquez sur l’image ci-dessus pour regarder une vidéo

✅ Prenez un moment pour faire quelques recherches et lire la présentation d’IoT Hub dans la [documentation Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Les services cloud disponibles dans Azure peuvent être configurés via un portail web ou une interface de ligne de commande (CLI). Pour cette tâche, vous utiliserez la CLI.

### Tâche - installer Azure CLI

Pour utiliser Azure CLI, vous devez d’abord l’installer sur votre PC ou votre Mac.

1. Suivez les instructions de la [documentation Azure CLI](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) pour installer la CLI.

1. Azure CLI prend en charge plusieurs extensions qui permettent de gérer une grande variété de services Azure. Installez l’extension IoT en exécutant la commande suivante dans votre ligne de commande ou votre terminal :

    ```sh
    az extension add --name azure-iot
    ```

1. Dans votre ligne de commande ou votre terminal, exécutez la commande suivante pour vous connecter à votre abonnement Azure depuis Azure CLI.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Si vous avez plusieurs abonnements Azure, par exemple un abonnement fourni par votre établissement scolaire et votre propre abonnement Azure for Students, vous devrez sélectionner celui que vous souhaitez utiliser. Exécutez la commande suivante pour répertorier tous les abonnements auxquels vous avez accès :

    ```sh
    az account list --output table
    ```

    Dans le résultat, vous verrez le nom de chaque abonnement ainsi que son `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Pour sélectionner l’abonnement que vous souhaitez utiliser, exécutez la commande suivante :

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Remplacez `<SubscriptionId>` par l’ID de l’abonnement que vous souhaitez utiliser. Après avoir exécuté cette commande, exécutez de nouveau la commande pour répertorier vos comptes. Vous verrez que la `IsDefault` colonne sera marquée comme `True` pour l’abonnement que vous venez de définir.

### Tâche - créer un groupe de ressources

Les services Azure, tels que les instances IoT Hub, les machines virtuelles, les bases de données ou les services d’IA, sont appelés des **ressources**. Chaque ressource doit se trouver dans un **groupe de ressources**, un regroupement logique d’une ou plusieurs ressources.

> 💁 L’utilisation de groupes de ressources vous permet de gérer plusieurs services à la fois. Par exemple, une fois toutes les leçons de ce projet terminées, vous pouvez supprimer le groupe de ressources, et toutes les ressources qu’il contient seront automatiquement supprimées.

1. Il existe plusieurs centres de données Azure dans le monde, répartis dans différentes régions. Lorsque vous créez une ressource ou un groupe de ressources Azure, vous devez indiquer l’emplacement où vous souhaitez le créer. Exécutez la commande suivante pour obtenir la liste des emplacements :

    ```sh
    az account list-locations --output table
    ```

    Une liste d’emplacements s’affichera. Elle sera longue.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Notez la valeur de la `Name` colonne correspondant à la région la plus proche de vous. Vous trouverez les régions sur une carte sur la page [Géographies Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Exécutez la commande suivante pour créer un groupe de ressources appelé `soil-moisture-sensor`. Les noms des groupes de ressources doivent être uniques dans votre abonnement.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Remplacez `<location>` par l’emplacement que vous avez sélectionné à l’étape précédente.

### Tâche - créer un IoT Hub

Vous pouvez maintenant créer une ressource IoT Hub dans votre groupe de ressources.

1. Utilisez la commande suivante pour créer votre ressource IoT Hub :

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Remplacez `<hub_name>` par un nom pour votre hub. Ce nom doit être unique à l’échelle mondiale : aucun autre IoT Hub créé par qui que ce soit ne peut porter le même nom. Ce nom est utilisé dans une URL qui pointe vers le hub, il doit donc être unique. Utilisez un nom comme `soil-moisture-sensor-` et ajoutez à la fin un identifiant unique, par exemple quelques mots choisis au hasard ou votre nom.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

L’IoT Hub va être créé. L’opération peut prendre environ une minute.

## Communiquer avec IoT Hub

Dans la leçon précédente, vous avez utilisé MQTT et envoyé des messages dans les deux sens sur différents sujets, chacun ayant une fonction différente. Au lieu d’envoyer des messages sur différents sujets, IoT Hub propose plusieurs méthodes définies permettant à l’appareil de communiquer avec le hub ou au hub de communiquer avec l’appareil.

> 💁 En coulisses, cette communication entre IoT Hub et votre appareil peut utiliser MQTT, HTTPS ou AMQP.

* Appareil vers le cloud (D2C) messages - il s’agit de messages envoyés par un appareil à IoT Hub, par exemple des données de télémétrie. Votre code d’application peut ensuite les lire depuis IoT Hub.

    > 🎓 En coulisses, IoT Hub utilise un service Azure appelé [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Lorsque vous écrivez du code pour lire les messages envoyés au hub, ceux-ci sont souvent appelés événements.

* Cloud vers appareil (C2D) messages - il s’agit de messages envoyés par le code de l’application à un appareil IoT via un IoT Hub

* Requêtes de méthode directe - il s’agit de messages envoyés par le code de l’application à un appareil IoT via un IoT Hub, afin de demander à l’appareil d’effectuer une action, par exemple de commander un actionneur. Ces messages nécessitent une réponse pour que le code de votre application puisse savoir s’ils ont été traités avec succès.

* Jumeaux d’appareil - il s’agit de documents JSON synchronisés entre l’appareil et IoT Hub, utilisés pour stocker les paramètres ou d’autres propriétés signalés par l’appareil ou devant être définis sur l’appareil (appelées souhaitées) par IoT Hub.

IoT Hub peut stocker les messages et les requêtes de méthode directe pendant une durée configurable (d’un jour par défaut), ainsi, si un appareil ou le code d’une application perd la connexion, il peut tout de même récupérer les messages envoyés pendant sa période hors ligne une fois reconnecté. Les jumeaux d’appareil sont conservés en permanence dans IoT Hub. Un appareil peut donc se reconnecter à tout moment et obtenir le jumeau d’appareil le plus récent.

✅ Faites quelques recherches : découvrez-en plus sur ces types de messages dans les documents [Guide sur les communications de l’appareil vers le cloud](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn), et [Guide sur les communications du cloud vers l’appareil](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) de la documentation IoT Hub.

## Connecter votre appareil au service IoT

Une fois le hub créé, votre appareil IoT peut s’y connecter. Seuls les appareils inscrits peuvent se connecter à un service ; vous devez donc d’abord inscrire votre appareil. Lors de l’inscription, vous pouvez obtenir une chaîne de connexion que l’appareil utilisera pour se connecter. Cette chaîne de connexion est propre à l’appareil et contient des informations sur IoT Hub, l’appareil et une clé secrète qui permettra à cet appareil de se connecter.

> 🎓 Une chaîne de connexion est un terme générique désignant un texte contenant les détails d’une connexion. Ces chaînes sont utilisées pour se connecter à IoT Hub, à des bases de données et à de nombreux autres services. Elles se composent généralement d’un identifiant du service, comme une URL, et d’informations de sécurité, comme une clé secrète. Ces éléments sont transmis aux SDK pour se connecter au service.

> ⚠️ Les chaînes de connexion doivent rester confidentielles! La sécurité sera abordée plus en détail dans une prochaine leçon.

### Tâche - inscrire votre appareil IoT

L’appareil IoT peut être inscrit auprès de votre IoT Hub à l’aide d’Azure CLI.

1. Exécutez la commande suivante pour inscrire un appareil :

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Remplacez `<hub_name>` par le nom que vous avez utilisé pour votre IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Lorsque votre appareil IoT se connecte à votre IoT Hub à l’aide du SDK, il doit utiliser une chaîne de connexion qui indique l’URL du hub ainsi qu’une clé secrète. Exécutez la commande suivante pour obtenir la chaîne de connexion :

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Remplacez `<hub_name>` par le nom que vous avez utilisé pour votre IoT Hub.

1. Enregistrez la chaîne de connexion affichée dans le résultat, car vous en aurez besoin plus tard.

### Tâche - connecter votre appareil IoT au cloud

Suivez le guide correspondant pour connecter votre appareil IoT au cloud :

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [Ordinateur monocarte - Raspberry Pi/Appareil IoT virtuel](single-board-computer-connect-hub.md)

### Tâche - surveiller les événements

Pour l’instant, vous ne modifierez pas le code de votre serveur. Vous pouvez plutôt utiliser Azure CLI pour surveiller les événements provenant de votre appareil IoT.

1. Assurez-vous que votre appareil IoT fonctionne et envoie des valeurs de télémétrie sur l’humidité du sol

1. Exécutez la commande suivante dans votre invite de commandes ou votre terminal pour surveiller les messages envoyés à votre IoT Hub :

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Remplacez `<hub_name>` par le nom que vous avez utilisé pour votre IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Le contenu de `payload` correspondra au message envoyé par votre appareil IoT.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Plusieurs propriétés sont automatiquement associées à ces messages, comme l’horodatage de leur envoi. Elles sont appelées *annotations*. Pour afficher toutes les annotations des messages, utilisez la commande suivante :

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Remplacez `<hub_name>` par le nom que vous avez utilisé pour votre IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Les valeurs temporelles des annotations sont exprimées en [heure UNIX](https://wikipedia.org/wiki/Unix_time), qui représente le nombre de secondes écoulées depuis minuit le 1<sup>er</sup> janvier 1970.

    Exit the event monitor when you are done.

### Tâche - contrôler votre appareil IoT

Vous pouvez également utiliser Azure CLI pour appeler des méthodes directes sur votre appareil IoT.

1. Exécutez la commande suivante dans votre invite de commandes ou votre terminal pour invoquer la méthode `relay_on` sur l’appareil IoT :

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Remplacez `<hub_name>` par le nom que vous avez utilisé pour votre IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Répétez l’étape ci-dessus, mais définissez `--method-name` sur `relay_off`. Vous verrez le relais s’éteindre et le résultat correspondant de l’appareil IoT.

---

## 🚀 Défi

Le niveau gratuit d’IoT Hub autorise 8 000 messages par jour. Le code que vous avez écrit envoie des messages de télémétrie toutes les 10 secondes. Combien de messages par jour cela représente-t-il, à raison d’un message toutes les 10 secondes ?

Réfléchissez à la fréquence à laquelle les mesures d’humidité du sol devraient être envoyées. Comment pouvez-vous modifier votre code pour respecter les limites du niveau gratuit et vérifier aussi souvent que nécessaire, sans le faire trop souvent ? Et si vous vouliez ajouter un deuxième appareil ?

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Révision et autoformation

Le SDK IoT Hub est open source pour Arduino et Python. Les dépôts de code sur GitHub contiennent plusieurs exemples montrant comment utiliser différentes fonctionnalités d’IoT Hub.

* Si vous utilisez un Wio Terminal, consultez les [exemples Arduino sur GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Si vous utilisez un Raspberry Pi ou un appareil virtuel, consultez les [exemples Python sur GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Devoir

[Découvrir les services cloud](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->