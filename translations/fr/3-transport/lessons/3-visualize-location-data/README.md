# Visualiser les données de localisation

![Vue d’ensemble de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-13.a259db1485021be7.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette vidéo présente Azure Maps avec IoT, un service qui sera abordé dans cette leçon.

[![Azure Maps – la plateforme de localisation d’entreprise de Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Cliquez sur l’image ci-dessus pour regarder la vidéo

## Quiz préalable à la leçon

[Quiz préalable à la leçon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Introduction

Dans la dernière leçon, vous avez appris à récupérer les données GPS de vos capteurs et à les enregistrer dans le cloud, dans un conteneur de stockage, à l’aide de code sans serveur. Vous allez maintenant découvrir comment visualiser ces points sur une carte Azure. Vous apprendrez à créer une carte sur une page web, découvrirez le format de données GeoJSON et verrez comment l’utiliser pour tracer sur votre carte tous les points GPS capturés.

Dans cette leçon, nous aborderons les sujets suivants :

* [Qu’est-ce que la visualisation des données ?](#what-is-data-visualization)
* [Services cartographiques](#map-services)
* [Créer une ressource Azure Maps](#create-an-azure-maps-resource)
* [Afficher une carte sur une page web](#show-a-map-on-a-web-page)
* [Le format GeoJSON](#the-geojson-format)
* [Tracer des données GPS sur une carte à l’aide de GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Cette leçon nécessite un peu de HTML et de JavaScript. Si vous souhaitez en apprendre davantage sur le développement web avec HTML et JavaScript, consultez [Développement web pour les débutants](https://github.com/microsoft/Web-Dev-For-Beginners).

## Qu’est-ce que la visualisation des données ?

Comme son nom l’indique, la visualisation des données consiste à représenter celles-ci de manière à les rendre plus faciles à comprendre pour les humains. Elle est généralement associée aux graphiques et aux diagrammes, mais désigne toute représentation visuelle qui aide les personnes non seulement à mieux comprendre les données, mais aussi à prendre des décisions.

Prenons un exemple simple : dans le projet agricole, vous avez enregistré les relevés d’humidité du sol. Un tableau des données d’humidité du sol recueillies toutes les heures le 1er juin 2021 pourrait ressembler à ceci :

| Date             | Relevé |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

Pour un humain, il peut être difficile de comprendre ces données. C’est un amas de chiffres dépourvu de sens. Pour commencer à les visualiser, vous pouvez les représenter dans un graphique linéaire :

![Graphique linéaire des données ci-dessus](../../../../../translated_images/fr/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

On peut améliorer ce graphique en ajoutant une ligne indiquant le moment où le système d’arrosage automatique s’est déclenché, à un relevé d’humidité du sol de 450 :

![Graphique linéaire de l’humidité du sol avec une ligne à 450](../../../../../translated_images/fr/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Ce graphique montre très rapidement non seulement les niveaux d’humidité du sol, mais aussi les moments où le système d’arrosage s’est déclenché.

Les graphiques ne sont pas le seul outil de visualisation des données. Les appareils IoT qui suivent la météo peuvent être associés à des applications web ou mobiles permettant de visualiser les conditions météorologiques à l’aide de symboles, comme un nuage pour les journées nuageuses, un nuage pluvieux pour les jours de pluie, et ainsi de suite. Il existe un très grand nombre de façons de visualiser les données, certaines sérieuses, d’autres amusantes.

✅ Réfléchissez aux façons dont vous avez déjà vu des données représentées visuellement. Quelles méthodes étaient les plus claires et vous ont permis de prendre des décisions le plus rapidement ?

Les meilleures visualisations permettent aux humains de prendre rapidement des décisions. Par exemple, il est difficile d’interpréter un mur de jauges affichant toutes sortes de relevés de machines industrielles, tandis qu’un voyant rouge clignotant lorsqu’un problème survient permet à une personne de prendre une décision. Parfois, la meilleure visualisation est un voyant clignotant!

Lorsqu’on travaille avec des données GPS, la représentation la plus claire consiste parfois à les tracer sur une carte. Une carte indiquant, par exemple, la position des camions de livraison peut aider le personnel d’une usine de traitement à savoir quand les camions arriveront. Si cette carte ne se contente pas d’afficher les camions à leur emplacement actuel, mais donne aussi une idée de leur chargement, le personnel de l’usine peut s’organiser en conséquence : s’il voit un camion frigorifique à proximité, il sait qu’il doit préparer de la place dans une chambre froide.

## Services cartographiques

Travailler avec des cartes est un exercice intéressant, et le choix ne manque pas : Bing Maps, Leaflet, Open Street Maps et Google Maps, par exemple. Dans cette leçon, vous découvrirez [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) et la façon dont ce service peut afficher vos données GPS.

![Logo d’Azure Maps](../../../../../translated_images/fr/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps est « un ensemble de services géospatiaux et de SDK qui utilisent des données cartographiques à jour pour fournir un contexte géographique aux applications web et mobiles ». Les développeurs disposent d’outils pour créer de superbes cartes interactives capables, entre autres, de proposer des itinéraires recommandés en fonction du trafic, de fournir des informations sur les incidents de circulation, d’assurer la navigation à l’intérieur des bâtiments, d’offrir des fonctions de recherche, des informations sur l’altitude, des services météorologiques et bien plus encore.

✅ Essayez quelques [exemples de code cartographique](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Vous pouvez afficher les cartes sous forme de canevas vierge, de tuiles, d’images satellite, d’images satellite avec des routes superposées, de différents types de cartes en niveaux de gris, de cartes avec relief ombré pour montrer l’altitude, de cartes en vue nocturne ou de cartes à contraste élevé. Vous pouvez obtenir des mises à jour en temps réel sur vos cartes en les intégrant à [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Vous pouvez contrôler le comportement et l’apparence de vos cartes en activant différents contrôles, afin qu’elles réagissent à des événements comme le pincement, le glissement et le clic. Pour contrôler leur apparence, vous pouvez ajouter des couches comprenant des bulles, des lignes, des polygones, des cartes thermiques et bien plus encore. Le style de carte que vous choisissez dépend du SDK utilisé.

Vous pouvez accéder aux API Azure Maps en utilisant son [API REST](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), son [SDK Web](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)ou, si vous développez une application mobile, son [SDK Android](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

Dans cette leçon, vous utiliserez le SDK Web pour dessiner une carte et afficher le trajet de la position GPS de votre capteur.

## Créer une ressource Azure Maps

La première étape consiste à créer un compte Azure Maps.

### Tâche – créer une ressource Azure Maps

1. Exécutez la commande suivante depuis votre terminal ou l’invite de commandes pour créer une ressource Azure Maps dans votre `gps-sensor` groupe de ressources :

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Cette commande créera une ressource Azure Maps appelée `gps-sensor`. Le niveau utilisé est `S1`, un niveau payant qui comprend un éventail de fonctionnalités, mais qui offre généreusement un certain nombre d’appels gratuits.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Vous aurez besoin d’une clé API pour la ressource Maps. Utilisez la commande suivante pour obtenir cette clé :

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Copiez la `PrimaryKey` valeur.

## Afficher une carte sur une page web

Vous pouvez maintenant passer à l’étape suivante : afficher votre carte sur une page web. Nous utiliserons un seul `html` fichier pour votre petite application web ; gardez à l’esprit que, dans un environnement de production ou d’équipe, votre application web comportera probablement davantage de composants!

### Tâche – afficher une carte sur une page web

1. Créez un fichier appelé index.html dans un dossier de votre ordinateur local. Ajoutez-y du code HTML pour contenir une carte :

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    La carte se chargera dans le `myMap` `div`. Quelques styles lui permettent d’occuper toute la largeur et toute la hauteur de la page.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Sous la balise ouvrante `<head>` , ajoutez une feuille de style externe pour contrôler l’affichage de la carte, ainsi qu’un script externe du SDK Web pour gérer son comportement :

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Cette feuille de style contient les paramètres qui définissent l’apparence de la carte, et le fichier de script contient le code nécessaire pour la charger. L’ajout de ce code est comparable à l’inclusion de fichiers d’en-tête C++ ou à l’importation de modules Python.

1. Sous ce script, ajoutez un bloc de script pour lancer la carte.

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    Remplacez `<subscription_key>` par la clé API de votre compte Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/fr/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Pour travailler plus facilement avec des applications web en local, vous pouvez installer [http-server](https://www.npmjs.com/package/http-server). Vous aurez besoin de [node.js](https://nodejs.org/) et de [npm](https://www.npmjs.com/) installés avant d’utiliser cet outil. Une fois ces outils installés, vous pouvez accéder à l’emplacement de votre `index.html` fichier et saisir `http-server`. L’application web s’ouvrira sur un serveur web local [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Le format GeoJSON

Maintenant que votre application web est en place et que la carte s’affiche, vous devez extraire les données GPS de votre compte de stockage et les afficher sous forme de couche de repères sur la carte. Avant de le faire, examinons le format [GeoJSON](https://wikipedia.org/wiki/GeoJSON) requis par Azure Maps.

[GeoJSON](https://geojson.org/) est une spécification JSON standard ouverte, dotée d’une mise en forme particulière conçue pour gérer les données géographiques. Vous pouvez en apprendre davantage en testant des données d’exemple avec [geojson.io](https://geojson.io), un outil également utile pour déboguer les fichiers GeoJSON.

Voici un exemple de données GeoJSON :

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

Ce qui est particulièrement intéressant, c’est la façon dont les données sont imbriquées sous la forme d’un `Feature` dans un `FeatureCollection`. Dans cet objet, on trouve `geometry` avec les `coordinates` qui indiquent la latitude et la longitude.

✅ Lors de la création de votre GeoJSON, faites attention à l’ordre de `latitude` et de `longitude` dans l’objet, sinon vos points n’apparaîtront pas à l’endroit voulu! GeoJSON attend les données dans l’ordre `lon,lat` pour les points, et non `lat,lon`.

`Geometry` peut avoir différents types, comme un point unique ou un polygone. Dans cet exemple, il s’agit d’un point défini par deux coordonnées : la longitude et la latitude.

✅ Azure Maps prend en charge le GeoJSON standard ainsi que certaines [fonctionnalités améliorées](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) , notamment la possibilité de dessiner des cercles et d’autres formes géométriques.

## Tracer des données GPS sur une carte à l’aide de GeoJSON

Vous êtes maintenant prêt à utiliser les données du stockage que vous avez configuré dans la leçon précédente. Pour rappel, elles sont stockées dans plusieurs fichiers dans le stockage Blob ; vous devrez donc récupérer ces fichiers et les analyser afin qu’Azure Maps puisse utiliser les données.

### Tâche – configurer le stockage pour qu’il soit accessible depuis une page web

Si vous effectuez un appel à votre stockage pour récupérer les données, vous pourriez être surpris de voir des erreurs apparaître dans la console de votre navigateur. C'est parce que vous devez définir des autorisations pour [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) sur ce stockage afin d'autoriser les applications web externes à lire ses données.

> 🎓 CORS signifie « partage des ressources entre origines » et doit généralement être configuré explicitement dans Azure pour des raisons de sécurité. Cela empêche les sites auxquels vous ne vous attendez pas d'accéder à vos données.

1. Exécutez la commande suivante pour activer CORS :

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Remplacez `<storage_name>` par le nom de votre compte de stockage. Remplacez `<key1>` par la clé de compte de votre compte de stockage.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Tâche - charger les données GPS depuis le stockage

1. Remplacez l'intégralité du contenu de la `init` fonction par le code suivant :

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    Remplacez `<storage_name>` par le nom de votre compte de stockage. Remplacez `<subscription_key>` par la clé API de votre compte Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Ajoutez la `loadJSON` fonction à votre bloc de script, sous la `init` fonction :

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    Cette fonction est appelée par la routine de récupération pour parcourir les données JSON et les convertir afin qu'elles soient lues sous forme de coordonnées de longitude et de latitude en GeoJSON.
    Une fois analysées, les données sont intégrées à un GeoJSON `Feature`. La carte sera initialisée et de petites bulles apparaîtront le long du trajet tracé par vos données :

1. Chargez la page HTML dans votre navigateur. Elle chargera la carte, puis toutes les données GPS depuis le stockage, et les affichera sur la carte.

    ![Carte du parc d'État de Saint Edward, près de Seattle, avec des cercles montrant un trajet autour du périmètre du parc](../../../../../translated_images/fr/map-path.896832e72dc696ff.webp)

> 💁 Vous trouverez ce code dans le dossier [de code](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Défi

Il est pratique de pouvoir afficher des données statiques sur une carte sous forme de marqueurs. Pouvez-vous améliorer cette application web en ajoutant une animation et en affichant le trajet des marqueurs au fil du temps, à l'aide des fichiers JSON horodatés ? Voici [quelques exemples](https://azuremapscodesamples.azurewebsites.net/) d'animation dans les cartes.

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Révision et étude personnelle

Azure Maps est particulièrement utile pour travailler avec des appareils IoT.

* Recherchez quelques-unes des utilisations dans la [documentation Azure Maps sur Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Approfondissez vos connaissances en cartographie et sur les points de cheminement grâce au module [Créer votre première application de recherche d'itinéraires avec Azure Maps — module d'apprentissage autonome sur Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Devoir

[Déployez votre application](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->