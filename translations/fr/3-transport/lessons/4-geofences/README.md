# Géorepérimètres

![Aperçu de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-14.63980c5150ae3c15.webp)

> Sketchnote par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette vidéo présente les géorepérimètres et explique comment les utiliser dans Azure Maps. Voici les sujets abordés dans cette leçon :

[![Le géorepérage avec Azure Maps, dans l’émission Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Cliquez sur l’image ci-dessus pour regarder une vidéo

## Quiz avant le cours

[Quiz avant le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Introduction

Au cours des 3 dernières leçons, vous avez utilisé l’IoT pour localiser les camions qui transportent les produits de votre ferme jusqu’à un centre de transformation. Vous avez capturé les données GPS, les avez envoyées dans le cloud pour les stocker, puis les avez visualisées sur une carte. L’étape suivante pour améliorer l’efficacité de votre chaîne d’approvisionnement consiste à recevoir une alerte lorsqu’un camion est sur le point d’arriver au centre de transformation, afin que l’équipe chargée du déchargement puisse se préparer avec des chariots élévateurs et d’autres équipements dès l’arrivée du véhicule. Elle pourra ainsi décharger rapidement, et vous n’aurez pas à payer un camion et un chauffeur pour attendre.

Dans cette leçon, vous découvrirez les géorepérimètres, c’est-à-dire des zones géographiques définies, comme la zone située à moins de 2 minutes de route d’un centre de transformation, et apprendrez à vérifier si des coordonnées GPS se trouvent à l’intérieur ou à l’extérieur d’un géorepérimètre, afin de savoir si votre capteur GPS est entré dans une zone ou en est sorti.

Dans cette leçon, nous aborderons :

* [Que sont les géorepérimètres](#what-are-geofences)
* [Définir un géorepérimètre](#defining-a-geofence)
* [Vérifier des points par rapport à un géorepérimètre](#testing-points-against-a-geofence)
* [Utiliser les géorepérimètres dans du code sans serveur](#use-geofences-from-serverless-code)

> 🗑 Il s’agit de la dernière leçon de ce projet. Une fois cette leçon et le devoir terminés, n’oubliez donc pas de supprimer vos services cloud. Vous aurez besoin de ces services pour terminer le devoir : veillez à le faire d’abord.
>
> Consultez [le guide de nettoyage de votre projet](../../../clean-up.md) si vous avez besoin d’instructions pour le faire.

## Que sont les géorepérimètres

Un géorepérimètre est une limite virtuelle délimitant une zone géographique réelle. Il peut s’agir d’un cercle défini par un point et un rayon (par exemple, un cercle de 100 m de large autour d’un bâtiment), ou d’un polygone couvrant une zone telle qu’une zone scolaire, les limites d’une ville, ou un campus universitaire ou d’entreprise.

![Exemples de géorepérimètres : un géorepérimètre circulaire autour de la boutique de l’entreprise Microsoft et un géorepérimètre polygonal autour du campus ouest de Microsoft](../../../../../translated_images/fr/geofence-examples.172fbc534665769f.webp)

> 💁 Vous avez peut-être déjà utilisé des géorepérimètres sans le savoir. Si vous avez créé un rappel basé sur un lieu dans l’app Rappels d’iOS ou dans Google Keep, vous avez utilisé un géorepérimètre. Ces applications en définissent un à partir du lieu indiqué et vous alertent lorsque votre téléphone y entre.

Il existe de nombreuses raisons de vouloir savoir si un véhicule se trouve à l’intérieur ou à l’extérieur d’un géorepérimètre :

* Préparation au déchargement : une notification signalant l’arrivée d’un véhicule sur le site permet à une équipe de se préparer à le décharger et réduit le temps d’attente du véhicule. Le chauffeur peut ainsi effectuer davantage de livraisons dans la journée en attendant moins longtemps.
* Conformité fiscale : certains pays, comme la Nouvelle-Zélande, imposent des taxes routières aux véhicules diesel en fonction de leur poids, uniquement lorsqu’ils circulent sur la voie publique. Les géorepérimètres permettent de suivre les kilomètres parcourus sur la voie publique, plutôt que sur des routes privées situées dans des lieux tels que des fermes ou des zones d’exploitation forestière.
* Surveillance des vols : si un véhicule doit rester dans une zone donnée, par exemple dans une ferme, et qu’il quitte le géorepérimètre, il a peut-être été volé.
* Respect des règles de localisation : certaines zones d’un chantier, d’une ferme ou d’une usine peuvent être interdites à certains véhicules. Par exemple, les véhicules transportant des engrais artificiels et des pesticides doivent rester à l’écart des champs de produits biologiques. Si un véhicule entre dans une telle zone, il ne respecte plus les règles et son chauffeur peut en être averti.

✅ Pouvez-vous imaginer d’autres utilisations des géorepérimètres ?

Azure Maps, le service utilisé dans la leçon précédente pour visualiser les données GPS, permet de définir des géorepérimètres, puis de vérifier si un point se trouve à l’intérieur ou à l’extérieur de ceux-ci.

## Définir un géorepérimètre

Les géorepérimètres sont définis à l’aide de GeoJSON, comme les points ajoutés à la carte dans la leçon précédente. Dans ce cas, au lieu d’être un `FeatureCollection` de `Point` valeurs, il s’agit d’un `FeatureCollection` contenant un `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

Chaque point du polygone est défini par une paire longitude-latitude dans un tableau, et ces points se trouvent dans un tableau qui est défini comme le `coordinates`Dans un `Point` de la leçon précédente, le `coordinates` était un tableau contenant 2 valeurs, la latitude et la longitude, pour un `Polygon` il s’agit d’un tableau de tableaux contenant 2 valeurs, la longitude et la latitude.

> 💁 N’oubliez pas que GeoJSON utilise `longitude, latitude` pour les points, et non `latitude, longitude`

Le tableau de coordonnées du polygone contient toujours une entrée de plus que le nombre de points du polygone. La dernière entrée est identique à la première et ferme le polygone. Par exemple, un rectangle comporte 5 points.

![Un rectangle avec ses coordonnées](../../../../../translated_images/fr/polygon-points.302193da381cb415.webp)

Sur l’image ci-dessus, on voit un rectangle. Les coordonnées du polygone commencent en haut à gauche à 47,-122, puis vont vers la droite jusqu’à 47,-121, ensuite vers le bas jusqu’à 46,-121, puis vers la droite jusqu’à 46, -122, et enfin remontent jusqu’au point de départ, à 47, -122. Le polygone comporte donc 5 points : en haut à gauche, en haut à droite, en bas à droite, en bas à gauche, puis de nouveau en haut à gauche pour le fermer.

✅ Essayez de créer un polygone GeoJSON autour de votre domicile ou de votre école. Utilisez un outil tel que [GeoJSON.io](https://geojson.io/).

### Tâche : définir un géorepérimètre

Pour utiliser un géorepérimètre dans Azure Maps, vous devez d’abord le téléverser dans votre compte Azure Maps. Une fois le téléversement effectué, vous obtiendrez un ID unique qui vous permettra de vérifier si un point se trouve dans le géorepérimètre. Pour téléverser des géorepérimètres dans Azure Maps, vous devez utiliser l’API web Maps. Vous pouvez appeler l’API web Azure Maps à l’aide d’un outil appelé [curl](https://curl.se).

> 🎓 Curl est un outil en ligne de commande permettant d’envoyer des requêtes à des points de terminaison web

1. Si vous utilisez Linux, macOS ou une version récente de Windows 10, curl est probablement déjà installé. Exécutez la commande suivante dans votre terminal ou votre ligne de commande pour vérifier :

    ```sh
    curl --version
    ```

    Si aucune information de version de curl ne s’affiche, vous devrez l’installer à partir de la [page de téléchargement de curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Créez un fichier GeoJSON contenant un polygone. Vous allez le tester à l’aide de votre capteur GPS : créez donc un polygone autour de votre position actuelle. Vous pouvez soit le créer manuellement en modifiant l’exemple GeoJSON ci-dessus, soit utiliser un outil tel que [GeoJSON.io](https://geojson.io/).

    Le fichier GeoJSON devra contenir un `FeatureCollection`, contenant un `Feature` avec un `geometry` de type `Polygon`.

    Vous **DEVEZ** également ajouter un élément `properties` au même niveau que l’élément `geometry` , qui doit contenir un `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Si vous utilisez [GeoJSON.io](https://geojson.io/), vous devrez ajouter manuellement cet élément à l’élément `properties` vide, soit après avoir téléchargé le fichier JSON, soit dans l’éditeur JSON de l’application.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Enregistrez ce fichier sous le nom `geofence.json`, puis accédez à son emplacement depuis votre terminal ou votre console.

1. Exécutez la commande curl suivante pour créer le géorepérimètre :

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Remplacez `<subscription_key>` dans l’URL par la clé API de votre compte Azure Maps.

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 Lorsque vous appelez un point de terminaison web, vous pouvez transmettre des paramètres à l’appel en ajoutant un `?` suivi de paires clé-valeur, sous la forme `key=value`, en séparant les paires clé-valeur par un `&`.

1. Azure Maps ne traite pas cette requête immédiatement. Vous devrez donc vérifier si le téléversement est terminé en utilisant l’URL indiquée dans l’en-tête `location` . Envoyez une requête GET à cette adresse pour connaître l’état. Vous devrez ajouter votre clé d’abonnement à la fin de l’ `location` URL en ajoutant `&subscription-key=<subscription_key>` à la fin, en remplaçant `<subscription_key>` par la clé API de votre compte Azure Maps. Exécutez la commande suivante :

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Remplacez `<location>` par la valeur de l’en-tête `location` , et `<subscription_key>` par la clé API de votre compte Azure Maps.

1. Vérifiez la valeur de `status` dans la réponse. Si elle n’est pas `Succeeded`, attendez une minute, puis réessayez.

1. Une fois que l’état est `Succeeded`, examinez le `resourceLocation` de la réponse. Il contient des informations sur l’ID unique (appelé UDID) de l’objet GeoJSON. L’UDID est la valeur qui suit `metadata/`, sans inclure le `api-version`. Par exemple, si le `resourceLocation` était :

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    L’UDID serait alors `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Vérifier des points par rapport à un géorepérimètre

Une fois le polygone téléversé dans Azure Maps, vous pouvez vérifier si un point se trouve à l’intérieur ou à l’extérieur du géorepérimètre. Pour cela, envoyez une requête à l’API web en indiquant l’UDID du géorepérimètre ainsi que la latitude et la longitude du point à vérifier.

Lorsque vous effectuez cette requête, vous pouvez également transmettre une valeur appelée `searchBuffer`. Elle indique à l’API Maps le degré de précision à appliquer lors du renvoi des résultats. En effet, le GPS n’est pas parfaitement précis et la position peut parfois présenter une erreur de plusieurs mètres, voire davantage. La valeur par défaut du rayon de recherche est de 50 m, mais vous pouvez la régler entre 0 m et 500 m.

Lorsque l’appel à l’API renvoie des résultats, l’un des éléments de la réponse est une `distance` mesurée jusqu’au point le plus proche du bord du géorepérimètre. Elle est positive si le point se trouve à l’extérieur et négative s’il se trouve à l’intérieur. Si cette distance est inférieure au rayon de recherche, la distance réelle est renvoyée en mètres ; sinon, la valeur est 999 ou -999. La valeur 999 signifie que le point se trouve à l’extérieur du géorepérimètre, à une distance supérieure au rayon de recherche ; la valeur -999 signifie qu’il se trouve à l’intérieur, à une distance supérieure au rayon de recherche.

![Un géorepérimètre entouré d’un rayon de recherche de 50 m](../../../../../translated_images/fr/search-buffer-and-distance.e6a79af3898183c7.webp)

Sur l’image ci-dessus, le géorepérimètre possède un rayon de recherche de 50 m.

* Un point au centre du géorepérimètre, bien à l’intérieur du rayon de recherche, a une distance de **-999**
* Un point bien au-delà du rayon de recherche a une distance de **999**
* Un point à l’intérieur du géorepérimètre et du rayon de recherche, situé à 6 m du géorepérimètre, a une distance de **6 m**
* Un point à l’extérieur du géorepérimètre mais à l’intérieur du rayon de recherche, situé à 39 m du géorepérimètre, a une distance de **39 m**

Il est important de connaître la distance jusqu’au bord du géorepérimètre et de la combiner à d’autres informations, comme d’autres relevés GPS, la vitesse et les données routières, pour prendre des décisions en fonction de la position d’un véhicule.

Par exemple, imaginez des relevés GPS indiquant qu’un véhicule circulait sur une route qui longe un géorepérimètre. Si une seule valeur GPS est inexacte et place le véhicule à l’intérieur du géorepérimètre alors qu’aucun accès routier n’y mène, vous pouvez l’ignorer.

![Trace GPS montrant un véhicule passant devant le campus Microsoft sur la 520, avec des relevés GPS le long de la route, à l’exception d’un relevé sur le campus, à l’intérieur d’un géorepérage](../../../../../translated_images/fr/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Dans l’image ci-dessus, un géorepérage couvre une partie du campus Microsoft. La ligne rouge représente un camion roulant sur la 520, et les cercles indiquent les relevés GPS. La plupart sont exacts et se trouvent sur la 520, mais un relevé erroné se trouve à l’intérieur du géorepérage. Ce relevé ne peut pas être correct : aucune route ne permet au camion de quitter soudainement la 520 pour traverser le campus, puis de rejoindre la 520. Le code qui vérifie ce géorepérage devra tenir compte des relevés précédents avant d’agir en fonction des résultats du test.

✅ Quelles données supplémentaires devriez-vous vérifier pour déterminer si un relevé GPS peut être considéré comme exact ?

### Tâche : tester des points par rapport à un géorepérage

1. Commencez par construire l’URL de la requête à l’API web. Le format est le suivant :

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Remplacez `<subscription_key>` par la clé API de votre compte Azure Maps.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Utilisez curl pour effectuer une requête GET à cette URL :

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Si vous obtenez un code de réponse `BadRequest`, avec l’erreur suivante :
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > alors il manque à votre GeoJSON la section `properties` avec le `geometryId`. Vous devrez corriger votre GeoJSON, puis répéter les étapes ci-dessus pour le téléverser à nouveau et obtenir un nouvel UDID.

1. La réponse contiendra une liste de `geometries`, un pour chaque polygone défini dans le GeoJSON utilisé pour créer le géorepérage. Chaque géométrie comporte 3 champs pertinents : `distance`, `nearestLat` et `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` et `nearestLon` correspondent à la latitude et à la longitude d’un point sur le bord du géorepérage, le plus proche de l’emplacement testé.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Répétez cette opération plusieurs fois avec des emplacements à l’intérieur et à l’extérieur du géorepérage.

## Utiliser des géorepérages dans du code sans serveur

Vous pouvez maintenant ajouter un nouveau déclencheur à votre application Functions pour comparer les données d’événement GPS d’IoT Hub au géorepérage.

### Groupes de consommateurs

Comme vous vous en souvenez des leçons précédentes, IoT Hub vous permet de rejouer les événements reçus par le hub, mais qui n’ont pas été traités. Mais que se passerait-il si plusieurs déclencheurs se connectaient ? Comment saurait-il lesquels ont traité quels événements ?

La réponse, c’est qu’il ne le peut pas! Vous pouvez plutôt définir plusieurs connexions distinctes pour lire les événements, chacune pouvant gérer la relecture des messages non lus. Celles-ci sont appelées *groupes de consommateurs*. Lorsque vous vous connectez au point de terminaison, vous pouvez préciser le groupe de consommateurs auquel vous souhaitez vous connecter. Chaque composant de votre application se connectera à un groupe de consommateurs différent

![Un IoT Hub avec 3 groupes de consommateurs distribuant les mêmes messages à 3 applications Functions différentes](../../../../../translated_images/fr/consumer-groups.a3262e26fc27ba20.webp)

En théorie, jusqu’à 5 applications peuvent se connecter à chaque groupe de consommateurs et recevoir les messages à leur arrivée. Il est recommandé qu’une seule application accède à chaque groupe de consommateurs afin d’éviter le traitement de messages en double et de garantir qu’au redémarrage, tous les messages en attente sont correctement traités. Par exemple, si vous lanciez votre application Functions localement tout en l’exécutant dans le cloud, les deux traiteraient les messages, ce qui entraînerait le stockage de blobs en double dans le compte de stockage.

Si vous examinez le fichier `function.json` du déclencheur IoT Hub créé lors d’une leçon précédente, vous verrez le groupe de consommateurs dans la section de liaison du déclencheur Event Hub :

```json
"consumerGroup": "$Default"
```

Lorsque vous créez un IoT Hub, le groupe de consommateurs `$Default` est créé par défaut. Si vous souhaitez ajouter un autre déclencheur, vous pouvez le faire en utilisant un nouveau groupe de consommateurs.

> 💁 Dans cette leçon, vous utiliserez une fonction différente de celle utilisée pour stocker les données GPS afin de tester le géorepérage. Cela permet de montrer comment utiliser les groupes de consommateurs et séparer le code pour le rendre plus facile à lire et à comprendre. Dans une application de production, il existe de nombreuses façons de concevoir cela : regrouper les deux dans une seule fonction, utiliser un déclencheur sur le compte de stockage pour exécuter une fonction qui vérifie le géorepérage, ou utiliser plusieurs fonctions. Il n’y a pas de « bonne façon » : tout dépend du reste de votre application et de vos besoins.

### Tâche : créer un nouveau groupe de consommateurs

1. Exécutez la commande suivante pour créer un nouveau groupe de consommateurs nommé `geofence` pour votre IoT Hub :

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Remplacez `<hub_name>` par le nom que vous avez donné à votre IoT Hub.

1. Pour afficher tous les groupes de consommateurs d’un IoT Hub, exécutez la commande suivante :

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Remplacez `<hub_name>` par le nom que vous avez donné à votre IoT Hub. Cette commande répertoriera tous les groupes de consommateurs.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Lorsque vous avez exécuté le moniteur d’événements IoT Hub lors d’une leçon précédente, il s’est connecté au groupe de consommateurs `$Default` C’est pourquoi vous ne pouvez pas exécuter le moniteur d’événements et un déclencheur d’événement en même temps. Si vous souhaitez exécuter les deux, vous pouvez utiliser d’autres groupes de consommateurs pour toutes vos applications de fonction et conserver `$Default` pour le moniteur d’événements.

### Tâche : créer un nouveau déclencheur IoT Hub

1. Ajoutez un nouveau déclencheur d’événement IoT Hub à votre application de fonction `gps-trigger` créée lors d’une leçon précédente. Appelez cette fonction `geofence-trigger`.

    > ⚠️ Vous pouvez consulter [les instructions de création d’un déclencheur d’événement IoT Hub du projet 2, leçon 5, si nécessaire](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Configurez la chaîne de connexion IoT Hub dans le fichier `function.json` . Le `local.settings.json` est partagé entre tous les déclencheurs de l’application Function.

1. Mettez à jour la valeur de `consumerGroup` dans le fichier `function.json` pour qu’elle fasse référence au nouveau groupe de consommateurs `geofence` :

    ```json
    "consumerGroup": "geofence"
    ```

1. Vous devrez utiliser la clé d’abonnement de votre compte Azure Maps dans ce déclencheur. Ajoutez donc une nouvelle entrée au fichier `local.settings.json` nommée `MAPS_KEY`.

1. Exécutez l’application Functions pour vérifier qu’elle se connecte et traite les messages. Le `iot-hub-trigger` de la leçon précédente s’exécutera également et téléversera des blobs dans le stockage.

    > Pour éviter les doublons de relevés GPS dans le stockage Blob, vous pouvez arrêter l’application Functions exécutée dans le cloud. Pour cela, utilisez la commande suivante :
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Remplacez `<functions_app_name>` par le nom que vous avez donné à votre application Functions.
    >
    > Vous pourrez la redémarrer plus tard avec la commande suivante :
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Remplacez `<functions_app_name>` par le nom que vous avez donné à votre application Functions.

### Tâche : tester le géorepérage à partir du déclencheur

Plus tôt dans cette leçon, vous avez utilisé curl pour interroger un géorepérage afin de déterminer si un point se trouvait à l’intérieur ou à l’extérieur. Vous pouvez effectuer une requête web similaire à partir de votre déclencheur.

1. Pour interroger le géorepérage, vous avez besoin de son UDID. Ajoutez une nouvelle entrée au fichier `local.settings.json` nommée `GEOFENCE_UDID` avec cette valeur.

1. Ouvrez le fichier `__init__.py` du nouveau déclencheur `geofence-trigger` .

1. Ajoutez l’importation suivante au début du fichier :

    ```python
    import json
    import os
    import requests
    ```

    Le package `requests` vous permet d’effectuer des appels à l’API web. Azure Maps n’a pas de SDK Python ; vous devez utiliser des appels à l’API web pour l’utiliser dans du code Python.

1. Ajoutez les 2 lignes suivantes au début de la méthode `main` pour récupérer la clé d’abonnement Maps :

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Dans la boucle `for event in events` , ajoutez le code suivant pour récupérer la latitude et la longitude de chaque événement :

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Ce code convertit le JSON du corps de l’événement en dictionnaire, puis extrait le `lat` et le `lon` du champ `gps` .

1. Lorsque vous utilisez `requests`, au lieu de construire une longue URL comme vous l’avez fait avec curl, vous pouvez utiliser uniquement la partie URL et transmettre les paramètres sous forme de dictionnaire. Ajoutez le code suivant pour définir l’URL à appeler et configurer les paramètres :

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    Les éléments du dictionnaire `params` correspondront aux paires clé-valeur utilisées lors de l’appel à l’API web avec curl.

1. Ajoutez les lignes de code suivantes pour appeler l’API web :

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Ce code appelle l’URL avec les paramètres et récupère un objet de réponse.

1. Ajoutez le code suivant juste après :

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    Ce code suppose qu’il n’y a qu’une seule géométrie et extrait la distance de cette géométrie. Il consigne ensuite différents messages selon la distance.

1. Exécutez ce code. Dans la sortie du journal, vous verrez si les coordonnées GPS se trouvent à l’intérieur ou à l’extérieur du géorepérage, ainsi que la distance si le point est à moins de 50 m. Essayez ce code avec différents géorepérages en fonction de l’emplacement de votre capteur GPS. Essayez de déplacer le capteur (par exemple en le connectant au Wi-Fi d’un téléphone mobile, ou en utilisant différentes coordonnées sur l’appareil IoT virtuel) pour constater ce changement.

1. Lorsque vous êtes prêt, déployez ce code sur votre application Functions dans le cloud. N’oubliez pas de déployer les nouveaux paramètres de l’application.

    > ⚠️ Vous pouvez consulter [les instructions de téléversement des paramètres de l’application du projet 2, leçon 5, si nécessaire](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Vous pouvez consulter [les instructions de déploiement de votre application Functions du projet 2, leçon 5, si nécessaire](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Vous trouverez ce code dans le dossier [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Défi

Dans cette leçon, vous avez ajouté un géorepérage à l’aide d’un fichier GeoJSON contenant un seul polygone. Vous pouvez téléverser plusieurs polygones en même temps, à condition qu’ils aient des valeurs `geometryId` différentes dans la section `properties` .

Essayez de téléverser un fichier GeoJSON contenant plusieurs polygones et modifiez votre code pour trouver le polygone le plus proche des coordonnées GPS ou celui qui les contient.

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Révision et étude personnelle

* Pour en savoir plus sur les géorepérages et certains de leurs cas d’utilisation, consultez la page [Géorepérage sur Wikipédia](https://en.wikipedia.org/wiki/Geo-fence).
* Pour en savoir plus sur l’API de géorepérage Azure Maps, consultez la documentation [Azure Maps Spatial – Get Geofence de Microsoft](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Pour en savoir plus sur les groupes de consommateurs, consultez la documentation [Fonctionnalités et terminologie d’Azure Event Hubs – Consommateurs d’événements sur Microsoft Docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Devoir

[Envoyer des notifications avec Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->