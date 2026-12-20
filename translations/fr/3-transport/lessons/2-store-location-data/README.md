# Stocker les données de localisation

![Vue d’ensemble de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

## Quiz avant la leçon

[Quiz avant la leçon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Introduction

Dans la dernière leçon, vous avez appris à utiliser un capteur GPS pour capturer des données de localisation. Pour utiliser ces données afin de visualiser la position d’un camion chargé de nourriture et son trajet, elles doivent être envoyées à un service IoT dans le cloud, puis stockées quelque part.

Dans cette leçon, vous découvrirez différentes façons de stocker des données IoT et apprendrez à stocker les données de votre service IoT à l’aide de code sans serveur.

Dans cette leçon, nous aborderons :

* [Données structurées et non structurées](#structured-and-unstructured-data)
* [Envoyer des données GPS à un IoT Hub](#send-gps-data-to-an-iot-hub)
* [Parcours à chaud, tiède et froid](#hot-warm-and-cold-paths)
* [Gérer les événements GPS à l’aide de code sans serveur](#handle-gps-events-using-serverless-code)
* [Comptes de stockage Azure](#azure-storage-accounts)
* [Connecter votre code sans serveur au stockage](#connect-your-serverless-code-to-storage)

## Données structurées et non structurées

Les systèmes informatiques traitent des données, et celles-ci peuvent prendre toutes sortes de formes et de tailles. Elles peuvent aller de nombres isolés à de grandes quantités de texte, en passant par des vidéos, des images et des données IoT. En général, les données se répartissent en deux catégories : les données *structurées* et les données *non structurées* .

* **Les données structurées** ont une structure bien définie et rigide qui ne change pas, et correspondent généralement à des tables de données associées entre elles. Les informations personnelles d’une personne, notamment son nom, sa date de naissance et son adresse, en sont un exemple.

* **Les données non structurées** n’ont pas de structure bien définie et rigide. Cela inclut les données dont la structure peut changer fréquemment. Les documents, tels que les textes ou les feuilles de calcul, en sont un exemple.

✅ Faites quelques recherches : pouvez-vous trouver d’autres exemples de données structurées et non structurées ?

> 💁 Il existe également des données semi-structurées : elles sont structurées, mais ne s’intègrent pas dans des tables de données fixes.

Les données IoT sont généralement considérées comme des données non structurées.

Imaginez que vous ajoutiez des appareils IoT à une flotte de véhicules pour une grande exploitation agricole commerciale. Vous pourriez vouloir utiliser différents appareils selon le type de véhicule. Par exemple :

* Pour les véhicules agricoles comme les tracteurs, vous voulez des données GPS afin de vérifier qu’ils travaillent dans les bons champs.
* Pour les camions de livraison qui transportent des denrées alimentaires vers des entrepôts, vous voulez des données GPS ainsi que des données de vitesse et d’accélération pour vérifier que le conducteur conduit prudemment, et des données sur l’identité du conducteur et le début/et la fin de son service, afin de vérifier le respect des lois locales sur les heures de travail.
* Pour les camions frigorifiques, vous voulez également des données de température afin de vérifier que les denrées alimentaires ne deviennent ni trop chaudes ni trop froides et ne se détériorent pas pendant le transport.

Ces données peuvent changer constamment. Par exemple, si l’appareil IoT se trouve dans la cabine d’un camion, les données qu’il envoie peuvent varier selon la remorque attelée ; il peut, par exemple, n’envoyer des données de température que lorsqu’une remorque frigorifique est utilisée.

✅ Quelles autres données IoT pourraient être capturées ? Pensez aux types de marchandises transportées par les camions, ainsi qu’aux données de maintenance.

Ces données varient d’un véhicule à l’autre, mais elles sont toutes envoyées au même service IoT pour être traitées. Le service IoT doit pouvoir traiter ces données non structurées et les stocker de façon à permettre leur recherche ou leur analyse, tout en prenant en charge leurs différentes structures.

### Stockage SQL et NoSQL

Les bases de données sont des services qui permettent de stocker et d’interroger des données. Il existe deux types de bases de données : SQL et NoSQL.

#### Bases de données SQL

Les premières bases de données étaient des systèmes de gestion de bases de données relationnelles (SGBDR), ou bases de données relationnelles. Elles sont également appelées bases de données SQL, d’après le langage SQL (Structured Query Language) (SQL) utilisé pour interagir avec elles afin d’ajouter, de supprimer, de mettre à jour ou d’interroger des données. Ces bases de données reposent sur un schéma, c’est-à-dire un ensemble bien défini de tables de données, semblable à une feuille de calcul. Chaque table comporte plusieurs colonnes nommées. Lorsque vous insérez des données, vous ajoutez une ligne à la table et renseignez chacune de ses colonnes. Les données restent ainsi dans une structure très rigide : vous pouvez laisser des colonnes vides, mais si vous souhaitez en ajouter une, vous devez le faire dans la base de données et renseigner les valeurs pour les lignes existantes. Ces bases de données sont relationnelles, car une table peut être associée à une autre.

![Une base de données relationnelle où l’ID de la table User est associé à la colonne d’ID utilisateur de la table des achats, et où l’ID de la table des produits est associé à l’ID produit de la table des achats](../../../../../translated_images/fr/sql-database.be160f12bfccefd3.webp)

Par exemple, si vous stockiez les informations personnelles des utilisateurs dans une table, vous attribueriez à chaque utilisateur un identifiant unique interne, utilisé dans une ligne contenant son nom et son adresse. Si vous vouliez ensuite stocker d’autres informations sur cet utilisateur, comme ses achats, dans une autre table, vous ajouteriez une colonne dans la nouvelle table pour l’ID de cet utilisateur. Pour retrouver un utilisateur, vous pourriez utiliser son ID afin d’obtenir ses informations personnelles dans une table et ses achats dans une autre.

Les bases de données SQL sont idéales pour stocker des données structurées et lorsque vous voulez vous assurer que les données respectent votre schéma.

✅ Si vous n’avez jamais utilisé SQL, prenez un instant pour vous renseigner sur le sujet sur la [page SQL de Wikipédia](https://wikipedia.org/wiki/SQL).

Parmi les bases de données SQL bien connues, on trouve Microsoft SQL Server, MySQL et PostgreSQL.

✅ Faites quelques recherches : renseignez-vous sur certaines de ces bases de données SQL et leurs fonctionnalités.

#### Base de données NoSQL

Les bases de données NoSQL sont ainsi nommées parce qu’elles n’ont pas la même structure rigide que les bases de données SQL. Elles sont également appelées bases de données documentaires, car elles peuvent stocker des données non structurées, comme des documents.

> 💁 Malgré leur nom, certaines bases de données NoSQL permettent d’utiliser SQL pour interroger les données.

![Documents dans des dossiers d’une base de données NoSQL](../../../../../translated_images/fr/noqsl-database.62d24ccf5b73f60d.webp)

Les bases de données NoSQL n’ont pas de schéma prédéfini qui limite la façon dont les données sont stockées. Vous pouvez plutôt y insérer n’importe quelles données non structurées, généralement sous forme de documents JSON. Ces documents peuvent être organisés dans des dossiers, comme des fichiers sur votre ordinateur. Chaque document peut contenir des champs différents de ceux des autres documents. Par exemple, si vous stockiez des données IoT provenant de vos véhicules agricoles, certains documents pourraient comporter des champs sur l’accéléromètre et la vitesse, tandis que d’autres contiendraient des champs sur la température dans la remorque. Si vous ajoutiez un nouveau type de camion, par exemple un camion doté de balances intégrées pour suivre le poids des produits transportés, votre appareil IoT pourrait ajouter ce nouveau champ et celui-ci pourrait être stocké sans qu’aucune modification de la base de données soit nécessaire.

Parmi les bases de données NoSQL bien connues, on trouve Azure CosmosDB, MongoDB et CouchDB.

✅ Faites quelques recherches : renseignez-vous sur certaines de ces bases de données NoSQL et leurs fonctionnalités.

Dans cette leçon, vous utiliserez le stockage NoSQL pour stocker des données IoT.

## Envoyer des données GPS à un IoT Hub

Dans la dernière leçon, vous avez capturé des données GPS à partir d’un capteur GPS connecté à votre appareil IoT. Pour stocker ces données IoT dans le cloud, vous devez les envoyer à un service IoT. Une fois encore, vous utiliserez Azure IoT Hub, le même service IoT dans le cloud que celui utilisé dans le projet précédent.

![Envoi de données de télémétrie GPS d’un appareil IoT à IoT Hub](../../../../../translated_images/fr/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Tâche - envoyer des données GPS à un IoT Hub

1. Créez un IoT Hub à l’aide de l’offre gratuite.

    > ⚠️ Vous pouvez consulter les [instructions pour créer un IoT Hub du projet 2, leçon 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) si nécessaire.

    N’oubliez pas de créer un nouveau groupe de ressources. Nommez le nouveau groupe de ressources `gps-sensor`, et donnez à votre nouvel IoT Hub un nom unique basé sur `gps-sensor`, par exemple `gps-sensor-<your name>`.

    > 💁 Si vous avez toujours l’IoT Hub du projet précédent, vous pouvez le réutiliser. N’oubliez pas d’utiliser le nom de cet IoT Hub ainsi que celui du groupe de ressources auquel il appartient lorsque vous créez d’autres services.

1. Ajoutez un nouvel appareil à l’IoT Hub. Nommez cet appareil `gps-sensor`. Récupérez la chaîne de connexion de l’appareil.

1. Mettez à jour le code de votre appareil afin qu’il envoie les données GPS au nouvel IoT Hub à l’aide de la chaîne de connexion de l’appareil obtenue à l’étape précédente.

    > ⚠️ Vous pouvez consulter les [instructions du projet 2, leçon 4, pour connecter votre appareil à un IoT Hub](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) si nécessaire.

1. Lorsque vous envoyez les données GPS, transmettez-les au format JSON suivant :

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Envoyez des données GPS toutes les minutes afin de ne pas épuiser votre quota quotidien de messages.

Si vous utilisez le Wio Terminal, n’oubliez pas d’ajouter toutes les bibliothèques nécessaires et de régler l’heure à l’aide d’un serveur NTP. Votre code devra également s’assurer d’avoir lu toutes les données du port série avant d’envoyer la localisation GPS, en réutilisant le code de la dernière leçon. Utilisez le code suivant pour construire le document JSON :

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Si vous utilisez un appareil IoT virtuel, n’oubliez pas d’installer toutes les bibliothèques nécessaires dans un environnement virtuel.

Pour le Raspberry Pi comme pour l’appareil IoT virtuel, réutilisez le code de la dernière leçon pour obtenir les valeurs de latitude et de longitude, puis envoyez-les au bon format JSON à l’aide du code suivant :

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Vous trouverez ce code dans le dossier [code/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [code/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) ou [code/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Exécutez le code de votre appareil et vérifiez que des messages arrivent dans IoT Hub à l’aide de la commande `az iot hub monitor-events` CLI.

## Parcours à chaud, tiède et froid

Les données qui transitent d’un appareil IoT vers le cloud ne sont pas toujours traitées en temps réel. Certaines doivent être traitées en temps réel, d’autres peuvent l’être peu après, et d’autres encore beaucoup plus tard. Le flux de données vers différents services qui les traitent à des moments différents est appelé parcours à chaud, tiède ou froid.

### Parcours à chaud

Le parcours à chaud concerne les données qui doivent être traitées en temps réel ou presque. Vous utiliseriez ces données pour des alertes, par exemple pour être averti qu’un véhicule approche d’un dépôt ou que la température d’un camion frigorifique est trop élevée.

Pour exploiter les données du parcours à chaud, votre code réagirait aux événements dès leur réception par vos services cloud.

### Parcours tiède

Le parcours tiède concerne les données qui peuvent être traitées peu après leur réception, par exemple pour créer des rapports ou effectuer des analyses à court terme. Vous utiliseriez ces données pour produire des rapports quotidiens sur le kilométrage des véhicules à partir des données recueillies la veille.

Les données du parcours tiède sont stockées dès leur réception par le service cloud, dans un type de stockage auquel on peut accéder rapidement.

### Parcours froid

Le parcours froid concerne les données historiques, stockées à long terme et traitées au besoin. Par exemple, vous pourriez utiliser ce parcours pour établir des rapports annuels sur le kilométrage des véhicules ou analyser les itinéraires afin de trouver le plus optimal et de réduire les coûts de carburant.

Les données du parcours froid sont stockées dans des entrepôts de données, des bases de données conçues pour stocker de grandes quantités de données qui ne changeront jamais et qui peuvent être interrogées rapidement et facilement. En général, votre application cloud exécute régulièrement une tâche, à une heure fixe chaque jour, semaine ou mois, pour transférer les données du stockage du parcours tiède vers l’entrepôt de données.

✅ Réfléchissez aux données que vous avez capturées jusqu’à présent dans ces leçons. S’agit-il de données du parcours à chaud, tiède ou froid ?

## Gérer les événements GPS à l’aide de code sans serveur

Une fois que les données arrivent dans votre IoT Hub, vous pouvez écrire du code sans serveur pour écouter les événements publiés sur le point de terminaison compatible avec Event Hubs. Il s’agit du parcours tiède : ces données seront stockées et utilisées dans la prochaine leçon pour produire un rapport sur le trajet.

![Envoi de données de télémétrie GPS d’un appareil IoT à IoT Hub, puis à Azure Functions via un déclencheur Event Hub](../../../../../translated_images/fr/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Tâche - gérer les événements GPS à l’aide de code sans serveur

1. Créez une application Azure Functions à l’aide de l’interface CLI Azure Functions. Utilisez l’environnement d’exécution Python et créez-la dans un dossier nommé `gps-trigger`, puis donnez le même nom au projet Functions App. Veillez à créer un environnement virtuel pour cette application.

    > ⚠️ Vous pouvez consulter les [instructions du projet 2, leçon 5, pour créer un projet Azure Functions](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) si nécessaire.

1. Ajoutez un déclencheur d’événement IoT Hub qui utilise le point de terminaison compatible avec Event Hub d’IoT Hub.

    > ⚠️ Vous pouvez consulter les [instructions du projet 2, leçon 5, pour créer un déclencheur d’événement IoT Hub](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) si nécessaire.

1. Définissez la chaîne de connexion du point de terminaison compatible avec Event Hub dans le fichier `local.settings.json` et utilisez la clé de cette entrée dans le fichier `function.json` .

1. Utilisez l’application Azurite comme émulateur de stockage local.

1. Exécutez votre application Functions pour vérifier qu’elle reçoit les événements de votre appareil GPS. Vérifiez également que votre appareil IoT est en marche et envoie des données GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Comptes de stockage Azure

![Logo Azure Storage](../../../../../translated_images/fr/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage est un service de stockage à usage général qui permet de stocker des données de différentes manières. Vous pouvez stocker des données sous forme de blobs, dans des files d’attente, des tables ou des fichiers, et ce simultanément.

### Stockage d’objets blob

Le mot *blob* signifie « objets binaires volumineux », mais il est devenu le terme désignant toute donnée non structurée. Vous pouvez stocker n’importe quelle donnée dans le stockage blob, des documents JSON contenant des données IoT aux fichiers image et vidéo. Le stockage blob utilise des *conteneurs*, nommés, dans lesquels vous pouvez stocker des données, comme dans des compartiments, à la manière des tables d’une base de données relationnelle. Ces conteneurs peuvent comporter un ou plusieurs dossiers pour stocker des blobs, et chaque dossier peut contenir d’autres dossiers, comme pour les fichiers stockés sur le disque dur de votre ordinateur.

Vous utiliserez le stockage blob dans cette leçon pour stocker des données IoT.

✅ Faites des recherches : consultez la documentation sur [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Stockage de tables

Le stockage de tables vous permet de stocker des données semi-structurées. Le stockage de tables est en fait une base de données NoSQL, qui ne nécessite donc pas de définir à l’avance un ensemble de tables. Il est toutefois conçu pour stocker des données dans une ou plusieurs tables, avec des clés uniques pour identifier chaque ligne.

✅ Faites des recherches : consultez la documentation sur [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Stockage de files d’attente

Le stockage de files d’attente vous permet de stocker des messages d’une taille maximale de 64 Ko dans une file d’attente. Vous pouvez ajouter des messages à la fin de la file et les lire depuis le début. Les files d’attente conservent les messages indéfiniment tant qu’il reste de l’espace de stockage. Elles permettent ainsi de stocker les messages à long terme, puis de les lire lorsque nécessaire. Par exemple, si vous souhaitez exécuter une tâche mensuelle pour traiter des données GPS, vous pouvez les ajouter chaque jour à une file d’attente pendant un mois, puis traiter tous les messages de la file à la fin du mois.

✅ Faites des recherches : consultez la documentation sur [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Stockage de fichiers

Le stockage de fichiers permet de stocker des fichiers dans le cloud. Toutes les applications ou tous les appareils peuvent s’y connecter à l’aide de protocoles standard du secteur. Vous pouvez écrire des fichiers dans le stockage de fichiers, puis le monter comme un lecteur sur votre PC ou votre Mac.

✅ Faites des recherches : consultez la documentation sur [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Connecter votre code sans serveur au stockage

Votre application de fonction doit maintenant se connecter au stockage blob pour stocker les messages provenant d’IoT Hub. Il existe deux façons de procéder :

* Dans le code de la fonction, se connecter au stockage blob à l’aide du SDK Python de stockage blob et écrire les données sous forme de blobs
* Utiliser une liaison de sortie de fonction pour lier la valeur de retour de la fonction au stockage blob et enregistrer automatiquement le blob

Dans cette leçon, vous utiliserez le SDK Python pour découvrir comment interagir avec le stockage blob.

![Envoi de données télémétriques GPS d’un appareil IoT à IoT Hub, puis vers Azure Functions via un déclencheur de hub d’événements, avant leur enregistrement dans le stockage blob](../../../../../translated_images/fr/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Les données seront enregistrées sous forme de blob JSON au format suivant :

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### Tâche - connecter votre code sans serveur au stockage

1. Créez un compte de stockage Azure. Donnez-lui un nom tel que `gps<your name>`.

    > ⚠️ Vous pouvez consulter les [instructions pour créer un compte de stockage dans le projet 2, leçon 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  si nécessaire.

    Si vous disposez encore d’un compte de stockage du projet précédent, vous pouvez le réutiliser.

    > 💁 Vous pourrez utiliser le même compte de stockage pour déployer votre application Azure Functions plus tard dans cette leçon.

1. Exécutez la commande suivante pour obtenir la chaîne de connexion du compte de stockage :

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Remplacez `<storage_name>` par le nom du compte de stockage que vous avez créé à l’étape précédente.

1. Ajoutez une nouvelle entrée au `local.settings.json` fichier pour la chaîne de connexion de votre compte de stockage, en utilisant la valeur de l’étape précédente. Nommez-la `STORAGE_CONNECTION_STRING`

1. Ajoutez ce qui suit au `requirements.txt` fichier pour installer les packages Pip de stockage Azure :

    ```sh
    azure-storage-blob
    ```

    Installez les packages de ce fichier dans votre environnement virtuel.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Dans le `__init__.py` fichier pour le `iot-hub-trigger`, ajoutez les instructions d’importation suivantes :

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Le `json` module system servira à lire et à écrire du JSON, le `os` module system servira à lire la chaîne de connexion, et le `uuid` module system servira à générer un identifiant unique pour la lecture GPS.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Avant la méthode `main` , ajoutez la fonction d’assistance suivante :

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Le SDK Python pour les blobs ne fournit pas de méthode d’assistance permettant de créer un conteneur s’il n’existe pas. Ce code chargera la chaîne de connexion à partir du `local.settings.json` fichier (ou des paramètres de l’application une fois le déploiement effectué dans le cloud), puis créera une instance de la classe `BlobServiceClient` pour interagir avec le compte de stockage blob. Il parcourt ensuite tous les conteneurs du compte de stockage blob à la recherche de celui dont le nom a été fourni. S’il le trouve, il renvoie une instance de la classe `ContainerClient` qui peut interagir avec le conteneur pour créer des blobs. S’il ne le trouve pas, le conteneur est créé et le client du nouveau conteneur est renvoyé.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Contrairement à ce que nous avons fait pour l’humidité du sol, nous voulons ici stocker chaque événement. Ajoutez donc le code suivant dans la boucle `for event in events:` de la fonction `main` , sous l’instruction `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Ce code récupère l’ID de l’appareil dans les métadonnées de l’événement, puis l’utilise pour créer un nom de blob. Les blobs peuvent être stockés dans des dossiers, et l’ID de l’appareil servira de nom de dossier. Ainsi, chaque appareil aura tous ses événements GPS dans un seul dossier. Le nom du blob correspond à ce dossier, suivi d’un nom de document, séparés par des barres obliques, comme dans les chemins Linux et macOS (et Windows également, bien que Windows utilise des barres obliques inverses). Le nom du document est un identifiant unique généré à l’aide du module Python `uuid` , avec le type de fichier `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Ajoutez le code suivant en dessous :

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Ce code récupère le client du conteneur à l’aide de la classe d’assistance `get_or_create_container` , puis obtient un objet client blob à l’aide du nom du blob. Ces clients blob peuvent faire référence à des blobs existants ou, comme dans ce cas, à un nouveau blob.

1. Ajoutez le code suivant après ceci :

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Ce code construit le corps du blob qui sera écrit dans le stockage blob. Il s’agit d’un document JSON contenant l’ID de l’appareil, l’heure à laquelle les données télémétriques ont été envoyées à IoT Hub et les coordonnées GPS provenant des données télémétriques.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Ajoutez ce qui suit sous ce code :

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Ce code consigne qu’un blob va être écrit avec ses détails, puis téléverse le corps du blob comme contenu du nouveau blob.

1. Exécutez l’application Functions. Vous verrez dans la sortie que des blobs sont écrits pour tous les événements GPS :

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Veillez à ne pas exécuter le moniteur d’événements IoT Hub en même temps.

> 💁 Vous trouverez ce code dans le dossier [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Tâche - vérifier les blobs téléversés

1. Pour afficher les blobs créés, vous pouvez utiliser [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), un outil gratuit qui vous permet d’afficher et de gérer vos comptes de stockage, ou bien l’interface de ligne de commande.

    1. Pour utiliser l’interface de ligne de commande, vous aurez d’abord besoin d’une clé de compte. Exécutez la commande suivante pour obtenir cette clé :

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Remplacez `<storage_name>` par le nom du compte de stockage.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Remplacez `<storage_name>` par le nom du compte de stockage, et `<key1>` par la valeur de `key1` que vous avez copiée à l’étape précédente.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Téléchargez l’un des blobs à l’aide de la commande suivante :

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Remplacez `<storage_name>` par le nom du compte de stockage, et `<key1>` par la valeur de `key1` que vous avez copiée à l’étape précédente.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Tâche - déployer votre application Functions dans le cloud

Maintenant que votre application Function fonctionne, vous pouvez la déployer dans le cloud.

1. Créez une application Azure Functions en utilisant le compte de stockage créé précédemment. Donnez-lui un nom tel que `gps-sensor-` et ajoutez-y un identifiant unique à la fin, par exemple quelques mots aléatoires ou votre nom.

    > ⚠️ Vous pouvez consulter les [instructions pour créer une application Functions dans le projet 2, leçon 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) si nécessaire.

1. Téléversez les valeurs de `IOT_HUB_CONNECTION_STRING` et de `STORAGE_CONNECTION_STRING` dans les paramètres de l’application

    > ⚠️ Vous pouvez consulter les [instructions pour téléverser les paramètres de l’application dans le projet 2, leçon 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) si nécessaire.

1. Déployez votre application Functions locale dans le cloud.

    > ⚠️ Vous pouvez consulter les [instructions pour déployer votre application Functions dans le projet 2, leçon 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) si nécessaire.

---

## 🚀 Défi

Les données GPS ne sont pas parfaitement précises et les emplacements détectés peuvent être décalés de quelques mètres, voire davantage, notamment dans les tunnels et les zones où se trouvent de hauts immeubles.

Réfléchissez à la manière dont un système de navigation par satellite pourrait corriger cela. De quelles données votre GPS dispose-t-il pour mieux estimer votre position ?

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Révision et étude personnelle

* Lisez l’article sur les données structurées sur la [page Wikipédia consacrée au modèle de données](https://wikipedia.org/wiki/Data_model)
* Lisez l’article sur les données semi-structurées sur la [page Wikipédia consacrée aux données semi-structurées](https://wikipedia.org/wiki/Semi-structured_data)
* Lisez l’article sur les données non structurées sur la [page Wikipédia consacrée aux données non structurées](https://wikipedia.org/wiki/Unstructured_data)
* Pour en savoir plus sur Azure Storage et les différents types de stockage, consultez la [documentation Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Devoir

[Étudier les liaisons de fonction](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->