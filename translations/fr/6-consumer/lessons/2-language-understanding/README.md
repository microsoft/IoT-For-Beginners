# Comprendre le langage

![Une vue d’ensemble de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-22.6148ea28500d9e00.webp)

> Sketchnote réalisée par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

## Quiz avant le cours

[Quiz avant le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Introduction

Dans la leçon précédente, vous avez converti la parole en texte. Pour que ce texte puisse être utilisé afin de programmer un minuteur intelligent, votre code devra comprendre ce qui a été dit. Vous pourriez supposer que l’utilisateur prononcera une phrase fixe, comme « Régler un minuteur de 3 minutes », et analyser cette expression pour déterminer la durée du minuteur, mais ce n’est pas très convivial. Si un utilisateur disait « Régler un minuteur pour 3 minutes », vous ou moi comprendrions ce qu’il veut dire, mais pas votre code, qui s’attendrait à une phrase fixe.

C’est là qu’intervient la compréhension du langage : des modèles d’IA interprètent le texte et renvoient les informations nécessaires. Ils peuvent, par exemple, comprendre à la fois « Régler un minuteur de 3 minutes » et « Régler un minuteur pour 3 minutes », et déterminer qu’un minuteur de 3 minutes est demandé.

Dans cette leçon, vous découvrirez les modèles de compréhension du langage, comment les créer et les entraîner, et comment les utiliser dans votre code.

Dans cette leçon, nous aborderons :

* [Compréhension du langage](#language-understanding)
* [Créer un modèle de compréhension du langage](#create-a-language-understanding-model)
* [Intentions et entités](#intents-and-entities)
* [Utiliser le modèle de compréhension du langage](#use-the-language-understanding-model)

## Compréhension du langage

Les humains utilisent le langage pour communiquer depuis des centaines de milliers d’années. Nous communiquons avec des mots, des sons ou des actions et nous comprenons ce qui est dit, à la fois le sens des mots, des sons ou des actions, mais aussi leur contexte. Nous comprenons la sincérité et le sarcasme, ce qui permet aux mêmes mots d’avoir des sens différents selon le ton de notre voix.

✅ Pensez à certaines conversations que vous avez eues récemment. Quelle partie de la conversation serait difficile à comprendre pour un ordinateur parce qu’elle nécessite du contexte ?

La compréhension du langage, également appelée compréhension du langage naturel, fait partie d’un domaine de l’intelligence artificielle appelé traitement du langage naturel (ou NLP), qui porte sur la compréhension écrite et cherche à comprendre les détails des mots ou des phrases. Si vous utilisez un assistant vocal tel qu’Alexa ou Siri, vous avez déjà utilisé des services de compréhension du langage. Ces services d’IA qui fonctionnent en arrière-plan transforment « Alexa, lance le dernier album de Taylor Swift » en une séance de danse de ma fille dans le salon sur ses chansons préférées.

> 💁 Malgré tous leurs progrès, les ordinateurs ont encore beaucoup de chemin à parcourir avant de pouvoir véritablement comprendre le texte. Lorsque nous parlons de compréhension du langage par les ordinateurs, nous n’entendons pas quelque chose qui s’approche de la communication humaine ; il s’agit plutôt de prendre quelques mots et d’en extraire les informations clés.

En tant qu’humains, nous comprenons le langage sans vraiment y réfléchir. Si je demandais à quelqu’un de « lancer le dernier album de Taylor Swift », il saurait instinctivement ce que je veux dire. Pour un ordinateur, c’est plus difficile. Il devrait prendre les mots convertis de la parole en texte et déterminer les éléments d’information suivants :

* Il faut écouter de la musique
* La musique est de l’artiste Taylor Swift
* Il s’agit précisément d’un album entier composé de plusieurs pistes dans un ordre donné
* Taylor Swift a beaucoup d’albums ; il faut donc les classer par ordre chronologique et choisir le plus récemment publié

✅ Pensez à d’autres phrases que vous avez prononcées pour formuler des demandes, par exemple pour commander un café ou demander à un membre de votre famille de vous passer quelque chose. Essayez de les décomposer en éléments d’information qu’un ordinateur devrait extraire pour comprendre la phrase.

Les modèles de compréhension du langage sont des modèles d’IA entraînés à extraire certaines informations du langage, puis à effectuer des tâches spécifiques grâce à l’apprentissage par transfert, comme lorsque vous avez entraîné un modèle Custom Vision à l’aide d’un petit ensemble d’images. Vous pouvez prendre un modèle, puis l’entraîner à l’aide du texte que vous voulez qu’il comprenne.

## Créer un modèle de compréhension du langage

![Le logo de LUIS](../../../../../translated_images/fr/luis-logo.5cb4f3e88c020ee6.webp)

Vous pouvez créer des modèles de compréhension du langage à l’aide de LUIS, un service Microsoft de compréhension du langage qui fait partie de Cognitive Services.

### Tâche - créer une ressource de création

Pour utiliser LUIS, vous devez créer une ressource de création.

1. Utilisez la commande suivante pour créer une ressource de création dans votre `smart-timer` groupe de ressources :

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Remplacez `<location>` par l’emplacement utilisé lors de la création du groupe de ressources.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > choisissez une autre région.

    This will create a free-tier LUIS authoring resource.

### Tâche - créer une application de compréhension du langage

1. Ouvrez le portail LUIS à l’adresse [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) dans votre navigateur, puis connectez-vous avec le même compte que celui utilisé pour Azure.

1. Suivez les instructions de la boîte de dialogue pour sélectionner votre abonnement Azure, puis sélectionnez la `smart-timer-luis-authoring` ressource que vous venez de créer.

1. Dans la liste *Applications conversationnelles* , sélectionnez le bouton **Nouvelle application** pour créer une nouvelle application. Donnez un nom à la nouvelle application `smart-timer`, et définissez la *culture* sur votre langue.

    > 💁 Un champ permet de spécifier une ressource de prédiction. Vous pouvez créer une deuxième ressource dédiée à la prédiction, mais la ressource de création gratuite autorise 1 000 prédictions par mois, ce qui devrait suffire pour le développement. Vous pouvez donc laisser ce champ vide.

1. Lisez le guide qui s’affiche après la création de l’application pour comprendre les étapes nécessaires à l’entraînement du modèle de compréhension du langage. Fermez ce guide lorsque vous avez terminé.

## Intentions et entités

La compréhension du langage repose sur les *intentions* et les *entités*. Les intentions correspondent à ce que l’on veut exprimer avec les mots, par exemple écouter de la musique, régler un minuteur ou commander à manger. Les entités sont les éléments auxquels l’intention fait référence, tels que l’album, la durée du minuteur ou le type de nourriture. Chaque phrase interprétée par le modèle doit avoir au moins une intention et, éventuellement, une ou plusieurs entités.

Voici quelques exemples :

| Phrase                                            | Intention           | Entités                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| « Lancer le dernier album de Taylor Swift »             | *écouter de la musique*     | *le dernier album de Taylor Swift*         |
| « Régler un minuteur de 3 minutes »                              | *régler un minuteur*    | *3 minutes*                                |
| « Annuler mon minuteur »                                   | *annuler un minuteur* | Aucune                                       |
| « Commander 3 grandes pizzas à l’ananas et une salade César » | *commander à manger*     | *3 grandes pizzas à l’ananas*, *salade César* |

✅ Pour les phrases auxquelles vous avez pensé précédemment, quelle serait l’intention et quelles seraient les entités éventuelles ?

Pour entraîner LUIS, vous devez d’abord définir les entités. Il peut s’agir d’une liste fixe de termes ou d’éléments appris à partir du texte. Par exemple, vous pourriez fournir une liste fixe des aliments proposés dans votre menu, avec des variantes (ou des synonymes) pour chaque mot, tels que *egg plant* et *aubergine* comme variantes de *aubergine*. LUIS propose également des entités prédéfinies que vous pouvez utiliser, telles que les nombres et les lieux.

Pour régler un minuteur, vous pourriez utiliser une entité qui s’appuie sur les entités numériques prédéfinies pour l’heure, et une autre pour les unités, comme les minutes et les secondes. Chaque unité aurait plusieurs variantes pour couvrir les formes singulières et plurielles, comme minute et minutes.

Une fois les entités définies, vous créez des intentions. Le modèle les apprend à partir des exemples de phrases que vous fournissez, (appelés énoncés). Par exemple, pour une intention *régler un minuteur* , vous pourriez fournir les phrases suivantes :

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Vous indiquez ensuite à LUIS quelles parties de ces phrases correspondent aux entités :

![La phrase « régler un minuteur pour 1 minute et 12 secondes » décomposée en entités](../../../../../translated_images/fr/sentence-as-intent-entities.301401696f992259.webp)

La phrase `set a timer for 1 minute and 12 seconds` a pour intention `set timer`. Elle contient également 2 entités ayant chacune 2 valeurs :

|            | durée | unité   |
| ---------- | ---: | ------ |
| 1 minute   | 1    | minute |
| 12 secondes | 12   | seconde |

Pour entraîner un bon modèle, vous devez fournir divers exemples de phrases afin de couvrir les nombreuses façons dont une personne peut demander la même chose.

> 💁 Comme pour tout modèle d’IA, plus les données utilisées pour l’entraînement sont nombreuses et précises, meilleur est le modèle.

✅ Réfléchissez aux différentes façons de demander la même chose et de vous attendre à ce qu’une personne comprenne.

### Tâche - ajouter des entités aux modèles de compréhension du langage

Pour le minuteur, vous devez ajouter 2 entités : une pour l’unité de temps (minutes ou secondes), et une pour le nombre de minutes ou de secondes.

Vous trouverez les instructions d’utilisation du portail LUIS dans la documentation [Démarrage rapide : créer votre application dans le portail LUIS sur Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Dans le portail LUIS, sélectionnez l’onglet *Entités* et ajoutez l’entité prédéfinie *nombre* en sélectionnant le bouton **Ajouter une entité prédéfinie** , puis en sélectionnant *nombre* dans la liste.

1. Créez une nouvelle entité pour l’unité de temps à l’aide du bouton **Créer** . Nommez l’entité `time unit` et définissez son type sur *Liste*. Ajoutez des valeurs pour `minute` et `second` à la liste des *valeurs normalisées* , en ajoutant les formes singulières et plurielles à la liste des *synonymes* . Appuyez sur `return` après avoir ajouté chaque synonyme pour l’ajouter à la liste.

    | Valeur normalisée | Synonymes        |
    | ---------------- | --------------- |
    | minute           | minute, minutes |
    | seconde           | seconde, secondes |

### Tâche - ajouter des intentions aux modèles de compréhension du langage

1. Dans l’onglet *Intentions* , sélectionnez le bouton **Créer** pour créer une nouvelle intention. Nommez cette intention `set timer`.

1. Dans les exemples, saisissez différentes façons de régler un minuteur en utilisant des minutes, des secondes ou une combinaison des deux. Voici quelques exemples :

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    Variez les nombres écrits en toutes lettres et en chiffres afin que le modèle apprenne à gérer les deux formes.

1. À mesure que vous saisissez chaque exemple, LUIS commence à détecter les entités et souligne et étiquette celles qu’il trouve.

    ![Les exemples avec les nombres et les unités de temps soulignés par LUIS](../../../../../translated_images/fr/luis-intent-examples.25716580b2d2723c.webp)

### Tâche - entraîner et tester le modèle

1. Une fois les entités et les intentions configurées, vous pouvez entraîner le modèle à l’aide du bouton **Entraîner** dans le menu supérieur. Sélectionnez ce bouton : l’entraînement du modèle devrait prendre quelques secondes. Le bouton sera grisé pendant l’entraînement, puis réactivé une fois celui-ci terminé.

1. Sélectionnez le bouton **Tester** dans le menu supérieur pour tester le modèle de compréhension du langage. Saisissez un texte tel que `set a timer for 5 minutes and 4 seconds` et appuyez sur Entrée. La phrase apparaîtra dans une zone située sous la zone de texte dans laquelle vous l’avez saisie ; en dessous se trouvera l’ *intention principale*, ou l’intention détectée avec la probabilité la plus élevée. Cela devrait être `set timer`. Le nom de l’intention sera suivi de la probabilité qu’elle ait été correctement détectée.

1. Sélectionnez l’option **Inspecter** pour voir une analyse détaillée des résultats. Vous verrez l’intention ayant obtenu le meilleur score, avec son pourcentage de probabilité, ainsi que les listes des entités détectées.

1. Fermez le volet *Tester* une fois les tests terminés.

### Tâche - publier le modèle

Pour utiliser ce modèle dans du code, vous devez le publier. Lorsque vous publiez à partir de LUIS, vous pouvez choisir un environnement de préproduction pour les tests ou un environnement de production pour une mise en service complète. Dans cette leçon, un environnement de préproduction convient.

1. Dans le portail LUIS, sélectionnez le bouton **Publier** dans le menu supérieur.

1. Vérifiez que l’option *Emplacement de préproduction* est sélectionnée, puis sélectionnez **Terminé**. Une notification s’affichera lorsque l’application sera publiée.

1. Vous pouvez tester cela avec curl. Pour créer la commande curl, vous avez besoin de trois valeurs : le point de terminaison, l’identifiant de l’application (ID d’application) et une clé API. Vous pouvez les trouver dans l’onglet **GÉRER** accessible depuis le menu supérieur.

    1. Dans la section *Paramètres* , copiez l’ID d’application.

    1. Dans la section *Ressources Azure* , sélectionnez *Ressource de création*, et copiez la *Clé primaire* et l’ *URL du point de terminaison*

1. Exécutez la commande curl suivante dans votre invite de commandes ou votre terminal :

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Remplacez `<endpoint url>` par l’URL du point de terminaison de la section *Ressources Azure* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. La sortie de cet appel sera un document JSON qui détaille la requête, l'intention principale et une liste d'entités réparties par type.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    Le JSON ci-dessus provient d'une requête effectuée avec `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Utiliser le modèle de compréhension du langage

Une fois publié, le modèle LUIS peut être appelé depuis du code. Dans les leçons précédentes, vous avez utilisé un IoT Hub pour gérer la communication avec les services cloud, envoyer des données de télémétrie et écouter les commandes. Cette communication est très asynchrone : une fois les données de télémétrie envoyées, votre code n'attend pas de réponse et, si le service cloud est indisponible, vous ne le saurez pas.

Pour un minuteur intelligent, nous voulons obtenir une réponse immédiatement, afin de pouvoir indiquer à l'utilisateur qu'un minuteur est réglé ou l'avertir que les services cloud sont indisponibles. Pour cela, notre appareil IoT appellera directement un point de terminaison web, au lieu de s'appuyer sur un IoT Hub.

Plutôt que d'appeler LUIS depuis l'appareil IoT, vous pouvez utiliser du code sans serveur avec un autre type de déclencheur : un déclencheur HTTP. Cela permet à votre application de fonctions d'écouter les requêtes REST et d'y répondre. Cette fonction sera un point de terminaison REST que votre appareil pourra appeler.

> 💁 Bien que vous puissiez appeler LUIS directement depuis votre appareil IoT, il est préférable d'utiliser quelque chose comme du code sans serveur. Ainsi, lorsque vous voudrez modifier l'application LUIS appelée, par exemple pour entraîner un meilleur modèle ou entraîner un modèle dans une autre langue, vous n'aurez qu'à mettre à jour votre code cloud, sans redéployer le code sur potentiellement des milliers ou des millions d'appareils IoT.

### Tâche - créer une application de fonctions sans serveur

1. Créez une application Azure Functions appelée `smart-timer-trigger`, puis ouvrez-la dans VS Code

1. Ajoutez à cette application un déclencheur HTTP nommé `speech-trigger` à l'aide de la commande suivante dans le terminal de VS Code :

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Cela créera un déclencheur HTTP nommé `text-to-timer`.

1. Testez le déclencheur HTTP en exécutant l'application de fonctions. Lorsqu'elle s'exécute, le point de terminaison s'affiche dans la sortie :

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Testez cela en chargeant le [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL dans votre navigateur.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Tâche - utiliser le modèle de compréhension du langage

1. Le SDK pour LUIS est disponible sous forme de package Pip. Ajoutez la ligne suivante au `requirements.txt` fichier pour ajouter une dépendance à ce package :

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Assurez-vous que l'environnement virtuel est activé dans le terminal de VS Code, puis exécutez la commande suivante pour installer les packages Pip :

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Si vous obtenez des erreurs, vous devrez peut-être mettre pip à niveau à l'aide de la commande suivante :
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Ajoutez de nouvelles entrées au `local.settings.json` fichier pour votre clé API LUIS, l'URL du point de terminaison et l'ID de l'application depuis l'onglet **MANAGE** du portail LUIS :

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Remplacez `<endpoint url>` par l'URL du point de terminaison de la section *Ressources Azure* de l'onglet **MANAGE** . Il s'agira de `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Ajoutez les importations suivantes au `__init__.py` fichier :

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Cela importe certaines bibliothèques système, ainsi que les bibliothèques permettant d'interagir avec LUIS.

1. Supprimez le contenu de la méthode `main` et ajoutez le code suivant :

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Cela charge les valeurs que vous avez ajoutées au `local.settings.json` fichier pour votre application LUIS, crée un objet d'identifiants avec votre clé API, puis crée un objet client LUIS pour interagir avec votre application LUIS.

1. Ce déclencheur HTTP sera appelé en lui transmettant le texte à comprendre au format JSON, avec le texte dans une propriété nommée `text`. Le code suivant extrait la valeur du corps de la requête HTTP et l'inscrit dans la console. Ajoutez ce code à la fonction `main` :

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Les prédictions sont demandées à LUIS en envoyant une requête de prédiction, c'est-à-dire un document JSON contenant le texte à prédire. Créez cette requête à l'aide du code suivant :

    ```python
    prediction_request = { 'query' : text }
    ```

1. Cette requête peut ensuite être envoyée à LUIS, en utilisant l'emplacement de préproduction sur lequel votre application a été publiée :

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. La réponse de prédiction contient l'intention principale - celle qui a obtenu le score de prédiction le plus élevé - ainsi que les entités. Si l'intention principale est `set timer`, les entités peuvent alors être lues pour obtenir la durée nécessaire au minuteur :

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Les entités `number` seront un tableau de nombres. Par exemple, si vous avez dit *"Règle un minuteur de quatre minutes et 17 secondes."*, alors le tableau `number` contiendra 2 entiers - 4 et 17.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    Ce code définit également un compteur du temps total du minuteur en secondes. Celui-ci sera renseigné à partir des valeurs des entités.

1. Les entités ne sont pas liées entre elles, mais nous pouvons formuler certaines hypothèses à leur sujet. Elles apparaîtront dans l'ordre où elles ont été prononcées ; la position dans le tableau peut donc servir à déterminer quel nombre correspond à quelle unité de temps. Par exemple :

    * *"Règle un minuteur de 30 secondes"* - cela contiendra un nombre, `30`, et une unité de temps, `second` donc le nombre unique correspondra à l'unique unité de temps.
    * *"Règle un minuteur de 2 minutes et 30 secondes"* - cela contiendra deux nombres, `2` et `30`, ainsi que deux unités de temps, `minute` et `second` donc le premier nombre correspondra à la première unité de temps (2 minutes), et le deuxième nombre à la deuxième unité de temps (30 secondes).

    Le code suivant récupère le nombre d'éléments dans les entités de type nombre et s'en sert pour extraire le premier élément de chaque tableau, puis le deuxième, et ainsi de suite. Ajoutez-le dans le bloc `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Pour *"Règle un minuteur de quatre minutes et 17 secondes."*, la boucle s'exécutera deux fois et fournira les valeurs suivantes :

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Dans cette boucle, utilisez le nombre et l'unité de temps pour calculer la durée totale du minuteur, en ajoutant 60 secondes pour chaque minute et le nombre de secondes pour les secondes.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. En dehors de cette boucle parcourant les entités, inscrivez le temps total du minuteur dans la sortie :

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Le nombre de secondes doit être renvoyé par la fonction dans une réponse HTTP. À la fin du bloc `if` , ajoutez ce qui suit :

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Ce code crée une charge utile contenant le nombre total de secondes du minuteur, la convertit en chaîne JSON et la renvoie sous forme de résultat HTTP avec un code d'état 200, ce qui signifie que l'appel a réussi.

1. Enfin, en dehors du bloc `if` , gérez le cas où l'intention n'a pas été reconnue en renvoyant un code d'erreur :

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 est le code d'état correspondant à *introuvable*.

1. Exécutez l'application de fonctions et testez-la avec curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Remplacez `<text>` par le texte de votre requête, par exemple `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    L'appel à curl renverra le résultat suivant :

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Le nombre de secondes du minuteur se trouve dans la valeur `"seconds"` .

> 💁 Vous trouverez ce code dans le dossier [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Tâche - rendre votre fonction accessible à votre appareil IoT

1. Pour que votre appareil IoT puisse appeler votre point de terminaison REST, il doit en connaître l'URL. Lorsque vous y avez accédé plus tôt, vous avez utilisé `localhost`, qui est un raccourci pour accéder aux points de terminaison REST sur votre machine locale. Pour permettre à votre appareil IoT d'y accéder, vous devez soit publier l'application dans le cloud, soit récupérer votre adresse IP pour y accéder localement.

    > ⚠️ Si vous utilisez un Wio Terminal, il est plus facile d'exécuter l'application de fonctions localement, car elle dépend de bibliothèques qui vous empêchent de la déployer comme vous l'avez fait auparavant. Exécutez l'application de fonctions localement et accédez-y à l'aide de l'adresse IP de votre ordinateur. Si vous souhaitez la déployer dans le cloud, les instructions nécessaires vous seront fournies dans une leçon ultérieure.

    * Publiez l'application de fonctions : suivez les instructions des leçons précédentes pour publier votre application de fonctions dans le cloud. Une fois publiée, l'URL sera `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, où `<APP_NAME>` correspondra au nom de votre application de fonctions. Veillez également à publier vos paramètres locaux.

      Par défaut, les déclencheurs HTTP sont sécurisés par une clé d'application de fonctions. Pour obtenir cette clé, exécutez la commande suivante :

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Copiez la valeur de l'entrée `default` de la section `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Cette clé devra être ajoutée à l'URL en tant que paramètre de requête ; l'URL finale sera donc `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, où `<APP_NAME>` correspondra au nom de votre application de fonctions, et  `<FUNCTION_KEY>` à votre clé de fonction par défaut.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Testez le point de terminaison en y accédant à l’aide de curl.

---

## 🚀 Défi

Il existe de nombreuses façons de demander la même chose, par exemple de régler un minuteur. Imaginez différentes façons de le faire et utilisez-les comme exemples dans votre application LUIS. Testez-les pour voir dans quelle mesure votre modèle peut gérer différentes façons de demander un minuteur.

## Quiz après le cours

[Quiz après le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Révision et étude personnelle

* Pour en savoir plus sur LUIS et ses fonctionnalités, consultez la [Compréhension du langage (LUIS) page de documentation de Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Pour en savoir plus sur la compréhension du langage, consultez la [page Wikipédia sur la compréhension du langage naturel](https://wikipedia.org/wiki/Natural-language_understanding)
* Pour en savoir plus sur les déclencheurs HTTP, consultez la [documentation du déclencheur HTTP d’Azure Functions sur Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Devoir

[Annuler le minuteur](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->