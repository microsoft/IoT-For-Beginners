# Entraîner un détecteur de qualité des fruits

![Aperçu de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette vidéo présente le service Azure Custom Vision, qui sera abordé dans cette leçon.

[![Custom Vision – L’apprentissage automatique en toute simplicité | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Cliquez sur l’image ci-dessus pour regarder la vidéo

## Quiz préalable au cours

[Quiz préalable au cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Introduction

La récente montée en puissance de l’intelligence artificielle (IA) et de l’apprentissage automatique (AA) offre un large éventail de possibilités aux développeurs d’aujourd’hui. Les modèles d’apprentissage automatique peuvent être entraînés à reconnaître différentes choses dans des images, notamment des fruits pas mûrs. Cette capacité peut être utilisée dans des appareils IoT pour aider à trier les produits, au moment de la récolte ou pendant leur traitement dans des usines ou des entrepôts.

Dans cette leçon, vous découvrirez la classification d’images, qui consiste à utiliser des modèles d’apprentissage automatique pour distinguer des images de différentes choses. Vous apprendrez à entraîner un classificateur d’images à distinguer les bons fruits des mauvais, qu’ils soient trop ou pas assez mûrs, meurtris ou pourris.

Dans cette leçon, nous aborderons :

* [Utiliser l’IA et l’apprentissage automatique pour trier les aliments](#using-ai-and-ml-to-sort-food)
* [Classification d’images par apprentissage automatique](#image-classification-via-machine-learning)
* [Entraîner un classificateur d’images](#train-an-image-classifier)
* [Tester votre classificateur d’images](#test-your-image-classifier)
* [Réentraîner votre classificateur d’images](#retrain-your-image-classifier)

## Utiliser l’IA et l’apprentissage automatique pour trier les aliments

Nourrir la population mondiale est difficile, surtout à un prix qui rende les aliments abordables pour tous. La main-d’œuvre représente l’un des coûts les plus élevés ; les agriculteurs se tournent donc de plus en plus vers l’automatisation et des outils comme l’IoT pour réduire leurs coûts de main-d’œuvre. La récolte manuelle demande beaucoup de travail (et est souvent éreintante), et elle est remplacée par des machines, surtout dans les pays les plus riches. Malgré les économies réalisées en utilisant des machines pour les récoltes, il y a un inconvénient : il devient difficile de trier les aliments au moment de la récolte.

Toutes les cultures ne mûrissent pas uniformément. Les tomates, par exemple, peuvent encore être vertes sur la vigne alors que la majorité est prête à être récoltée. Même si les récolter trop tôt est du gaspillage, il est moins coûteux et plus facile pour l’agriculteur de tout récolter avec des machines, puis de se débarrasser des produits pas mûrs.

✅ Observez différents fruits ou légumes, que ce soit dans des fermes près de chez vous, dans votre jardin ou dans des magasins. Sont-ils tous au même stade de maturité, ou constatez-vous des différences ?

Avec l’essor des récoltes automatisées, le tri des produits est passé du champ à l’usine. Les aliments circulaient sur de longs tapis roulants, tandis que des équipes les inspectaient et retiraient tout ce qui ne répondait pas aux normes de qualité requises. Les machines ont rendu les récoltes moins coûteuses, mais le tri manuel des aliments représentait toujours un coût.

![Si une tomate rouge est détectée, elle poursuit son trajet sans interruption. Si une tomate verte est détectée, un levier la projette dans une poubelle](../../../../../translated_images/fr/optical-tomato-sorting.61aa134bdda4e5b1.webp)

L’évolution suivante a consisté à utiliser des machines pour le tri, intégrées aux récolteuses ou installées dans les usines de transformation. La première génération de ces machines utilisait des capteurs optiques pour détecter les couleurs et commander des actionneurs qui poussaient les tomates vertes dans une poubelle au moyen de leviers ou de jets d’air, tandis que les tomates rouges continuaient leur parcours sur un réseau de tapis roulants.

Dans cette vidéo, alors que les tomates tombent d’un tapis roulant à un autre, les tomates vertes sont détectées et projetées dans une poubelle à l’aide de leviers.

✅ De quelles conditions auriez-vous besoin dans une usine ou dans un champ pour que ces capteurs optiques fonctionnent correctement ?

Les dernières évolutions de ces machines de tri tirent parti de l’IA et de l’apprentissage automatique en utilisant des modèles entraînés à distinguer les bons produits des mauvais, non seulement grâce à des différences de couleur évidentes, comme entre les tomates vertes et rouges, mais aussi grâce à des différences d’apparence plus subtiles qui peuvent indiquer une maladie ou des meurtrissures.

## Classification d’images par apprentissage automatique

La programmation traditionnelle consiste à prendre des données, à leur appliquer un algorithme et à obtenir un résultat. Par exemple, dans le dernier projet, vous avez pris des coordonnées GPS et une géobarrière, appliqué un algorithme fourni par Azure Maps, puis obtenu le résultat indiquant si le point se trouvait à l’intérieur ou à l’extérieur de la géobarrière. Vous saisissez davantage de données et obtenez davantage de résultats.

![Le développement traditionnel prend une entrée et un algorithme, puis produit un résultat. L’apprentissage automatique utilise des données d’entrée et de sortie pour entraîner un modèle, qui peut ensuite prendre de nouvelles données d’entrée pour générer de nouveaux résultats](../../../../../translated_images/fr/traditional-vs-ml.5c20c169621fa539.webp)

L’apprentissage automatique inverse ce processus : vous commencez avec des données et des résultats connus, puis l’algorithme d’apprentissage automatique apprend à partir des données. Vous pouvez ensuite utiliser cet algorithme entraîné, appelé *modèle d’apprentissage automatique* ou *modèle*, et lui fournir de nouvelles données pour obtenir de nouveaux résultats.

> 🎓 Le processus par lequel un algorithme d’apprentissage automatique apprend à partir des données s’appelle l’ *entraînement*. Les entrées et les résultats connus sont appelés les *données d’entraînement*.

Par exemple, vous pourriez fournir à un modèle des millions d’images de bananes pas mûres comme données d’entraînement, avec le résultat d’entraînement défini sur `unripe`, ainsi que des millions d’images de bananes mûres comme données d’entraînement, avec le résultat défini sur `ripe`. L’algorithme d’apprentissage automatique créera alors un modèle à partir de ces données. Vous fournissez ensuite à ce modèle une nouvelle image de banane, et il prédira si la banane de cette image est mûre ou pas mûre.

> 🎓 Les résultats des modèles d’apprentissage automatique sont appelés des *prédictions*

![Deux bananes : l’une mûre, avec une prédiction de 99,7 % de maturité et de 0,3 % d’immaturité, et l’autre pas mûre, avec une prédiction de 1,4 % de maturité et de 98,6 % d’immaturité](../../../../../translated_images/fr/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Les modèles d’apprentissage automatique ne donnent pas une réponse binaire ; ils fournissent plutôt des probabilités. Par exemple, on peut fournir à un modèle une image de banane et il peut prédire `ripe` avec une probabilité de 99,7 % et `unripe` avec une probabilité de 0,3 %. Votre code choisira ensuite la prédiction la plus probable et décidera que la banane est mûre.

Le modèle d’apprentissage automatique utilisé pour détecter des images comme celle-ci s’appelle un *classificateur d’images* : on lui fournit des images étiquetées, puis il classe les nouvelles images en fonction de ces étiquettes.

> 💁 Il s’agit d’une simplification excessive ; il existe de nombreuses autres façons d’entraîner des modèles qui ne nécessitent pas toujours de résultats étiquetés, comme l’apprentissage non supervisé. Pour en savoir plus sur l’apprentissage automatique, consultez [Apprentissage automatique pour débutants, un programme de 24 leçons sur l’apprentissage automatique](https://aka.ms/ML-beginners).

## Entraîner un classificateur d’images

Pour entraîner efficacement un classificateur d’images, il faut des millions d’images. En réalité, une fois qu’un classificateur d’images a été entraîné sur des millions ou des milliards d’images variées, vous pouvez le réutiliser et le réentraîner avec un petit ensemble d’images pour obtenir d’excellents résultats, grâce à un processus appelé *apprentissage par transfert*.

> 🎓 L’apprentissage par transfert consiste à transférer les connaissances d’un modèle d’apprentissage automatique existant vers un nouveau modèle, à partir de nouvelles données.

Une fois qu’un classificateur d’images a été entraîné sur une grande variété d’images, ses mécanismes internes sont très efficaces pour reconnaître les formes, les couleurs et les motifs. L’apprentissage par transfert permet au modèle de réutiliser ce qu’il a déjà appris sur les différentes parties des images pour reconnaître de nouvelles images.

![Une fois que vous savez reconnaître les formes, vous pouvez les agencer différemment pour créer un bateau ou un chat](../../../../../translated_images/fr/shapes-to-images.1a309f0ea88dd66f.webp)

Vous pouvez comparer cela aux livres pour enfants consacrés aux formes : une fois que vous savez reconnaître un demi-cercle, un rectangle et un triangle, vous pouvez reconnaître un voilier ou un chat selon la façon dont ces formes sont agencées. Le classificateur d’images peut reconnaître les formes, et l’apprentissage par transfert lui apprend quelles combinaisons forment un bateau, un chat ou une banane mûre.

Il existe de nombreux outils pour vous aider, notamment des services cloud qui permettent d’entraîner votre modèle, puis de l’utiliser par l’intermédiaire d’API web.

> 💁 L’entraînement de ces modèles nécessite une grande puissance de calcul, généralement fournie par des processeurs graphiques, ou GPU. Le même matériel spécialisé qui rend les jeux sur votre Xbox si impressionnants peut également servir à entraîner des modèles d’apprentissage automatique. Grâce au cloud, vous pouvez louer du temps sur des ordinateurs puissants équipés de GPU pour entraîner ces modèles et accéder à la puissance de calcul dont vous avez besoin, uniquement pendant la durée nécessaire.

## Custom Vision

Custom Vision est un outil cloud permettant d’entraîner des classificateurs d’images. Il vous permet d’entraîner un classificateur avec seulement quelques images. Vous pouvez téléverser des images par l’intermédiaire d’un portail web, d’une API web ou d’un SDK, et attribuer à chaque image une *étiquette* qui indique la classe de cette image. Vous entraînez ensuite le modèle et le testez pour voir ses performances. Une fois satisfait du modèle, vous pouvez en publier des versions accessibles par l’intermédiaire d’une API web ou d’un SDK.

![Le logo Azure Custom Vision](../../../../../translated_images/fr/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Vous pouvez entraîner un modèle Custom Vision avec seulement 5 images par classe, mais plus il y en a, mieux c’est. Vous obtiendrez de meilleurs résultats avec au moins 30 images.

Custom Vision fait partie d’un ensemble d’outils d’IA de Microsoft appelés Cognitive Services. Ces outils d’IA peuvent être utilisés sans entraînement ou après un entraînement limité. Ils comprennent la reconnaissance et la traduction de la parole, la compréhension du langage et l’analyse d’images. Ils sont disponibles sur Azure sous forme de services avec une offre gratuite.

> 💁 L’offre gratuite suffit largement pour créer un modèle, l’entraîner, puis l’utiliser dans le cadre de travaux de développement. Vous pouvez consulter les limites de l’offre gratuite sur la page [Limites et quotas de Custom Vision dans la documentation Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Tâche : créer une ressource Cognitive Services

Pour utiliser Custom Vision, vous devez d’abord créer deux ressources Cognitive Services dans Azure à l’aide de l’interface de ligne de commande Azure : une pour l’entraînement Custom Vision et une pour la prédiction Custom Vision.

1. Créez un groupe de ressources pour ce projet appelé `fruit-quality-detector`

1. Utilisez la commande suivante pour créer une ressource gratuite d’entraînement Custom Vision :

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Remplacez `<location>` par l’emplacement que vous avez utilisé lors de la création du groupe de ressources.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Utilisez `S0` sku si vous avez déjà un compte gratuit pour l’un des Cognitive Services.

1. Utilisez la commande suivante pour créer une ressource gratuite de prédiction Custom Vision :

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Remplacez `<location>` par l’emplacement que vous avez utilisé lors de la création du groupe de ressources.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Tâche : créer un projet de classification d’images

1. Accédez au portail Custom Vision à l’adresse [CustomVision.ai](https://customvision.ai), puis connectez-vous avec le compte Microsoft que vous avez utilisé pour votre compte Azure.

1. Suivez la section [Créer un projet dans le guide de démarrage rapide sur la création d’un classificateur, dans la documentation Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) pour créer un projet Custom Vision. L’interface utilisateur peut changer ; cette documentation constitue toujours la référence la plus à jour.

    Appelez votre projet `fruit-quality-detector`.

    Lors de la création de votre projet, veillez à utiliser la `fruit-quality-detector-training` ressource que vous avez créée précédemment. Choisissez un type de projet *Classification* , un type de classification *Multiclass* et le domaine *Food* .

    ![Paramètres du projet Custom Vision : nom fruit-quality-detector, aucune description, ressource fruit-quality-detector-training, type de projet classification, type de classification multiclass et domaine food](../../../../../translated_images/fr/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Prenez le temps d’explorer l’interface utilisateur de Custom Vision pour votre classificateur d’images.

### Tâche : entraîner votre projet de classification d’images

Pour entraîner un classificateur d’images, vous aurez besoin de plusieurs images de fruits de bonne et de mauvaise qualité, à étiqueter comme bons ou mauvais, par exemple une banane mûre et une banane trop mûre.

> 💁 Ces classificateurs peuvent classer des images de n’importe quoi. Si vous n’avez pas de fruits de qualités différentes sous la main, vous pouvez utiliser deux types de fruits différents, ou des chats et des chiens.!

Dans l’idéal, chaque image ne devrait montrer que le fruit, avec un arrière-plan uniforme ou une grande variété d’arrière-plans. Assurez-vous que rien dans l’arrière-plan ne soit spécifiquement associé aux fruits mûrs ou pas mûrs.

> 💁 Il est important de ne pas utiliser d’arrière-plans ou d’objets spécifiques sans rapport avec ce qui est classé pour chaque étiquette ; sinon, le classificateur risque de se baser uniquement sur l’arrière-plan. Un classificateur de cancers de la peau a été entraîné sur des grains de beauté normaux et cancéreux ; tous les grains de beauté cancéreux étaient accompagnés d’une règle pour mesurer leur taille. Il s’est avéré que le classificateur identifiait les règles sur les images avec une précision presque parfaite, et non les grains de beauté cancéreux.

Les classificateurs d’images fonctionnent à très basse résolution. Par exemple, Custom Vision peut accepter des images d’entraînement et de prédiction allant jusqu’à 10240x10240, mais entraîne et exécute le modèle sur des images de 227x227. Les images plus grandes sont réduites à cette taille. Veillez donc à ce que l’objet que vous classez occupe une grande partie de l’image ; sinon, il risque d’être trop petit dans l’image réduite utilisée par le classificateur.

1. Rassemblez des images pour votre classificateur. Vous aurez besoin d’au moins 5 images pour chaque étiquette afin d’entraîner le classificateur, mais plus il y en a, mieux c’est. Vous aurez également besoin de quelques images supplémentaires pour le tester. Toutes ces images doivent représenter le même objet, mais être différentes. Par exemple :

    * Avec 2 bananes mûres, prenez des photos de chacune sous différents angles, en prenant au moins 7 photos (5 pour l’entraînement, 2 pour le test), mais idéalement davantage.

        ![Photos de 2 bananes différentes](../../../../../translated_images/fr/banana-training-images.530eb203346d73bc.webp)

    * Répétez le même processus avec 2 bananes non mûres

    Vous devriez avoir au moins 10 images d’entraînement, dont au moins 5 de bananes mûres et 5 de bananes non mûres, ainsi que 4 images de test : 2 de bananes mûres et 2 de bananes non mûres. Vos images doivent être au format png ou jpeg et faire moins de 6 Mo. Si vous les créez avec un iPhone, par exemple, il peut s’agir d’images HEIC haute résolution qu’il faudra convertir et éventuellement réduire. Plus vous avez d’images, mieux c’est ; vous devriez en avoir un nombre similaire pour les bananes mûres et non mûres.

    Si vous n’avez pas de fruits mûrs et non mûrs, vous pouvez utiliser différents fruits ou deux objets quelconques dont vous disposez. Vous pouvez également trouver des exemples d’images dans le [dossier d’images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) contenant des bananes mûres et non mûres que vous pouvez utiliser.

1. Suivez la section [Charger et étiqueter des images du guide de démarrage rapide « Créer un classificateur » dans la documentation Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) pour charger vos images d’entraînement. Étiquetez les fruits mûrs comme `ripe`, et les fruits non mûrs comme `unripe`.

    ![Boîtes de dialogue de chargement montrant le chargement de photos de bananes mûres et non mûres](../../../../../translated_images/fr/image-upload-bananas.0751639f3815e0ec.webp)

1. Suivez la section [Entraîner le classificateur du guide de démarrage rapide « Créer un classificateur » dans la documentation Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) pour entraîner le classificateur d’images à l’aide des images que vous avez chargées.

    Vous aurez le choix entre plusieurs types d’entraînement. Sélectionnez **Entraînement rapide**.

Le classificateur sera ensuite entraîné. L’entraînement prendra quelques minutes.

> 🍌 Si vous décidez de manger vos fruits pendant l’entraînement du classificateur, assurez-vous d’avoir d’abord suffisamment d’images pour effectuer les tests!

## Tester votre classificateur d’images

Une fois votre classificateur entraîné, vous pouvez le tester en lui fournissant une nouvelle image à classer.

### Tâche - tester votre classificateur d’images

1. Suivez la section [Tester votre modèle dans la documentation Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) pour tester votre classificateur d’images. Utilisez les images de test que vous avez créées précédemment, et non celles utilisées pour l’entraînement.

    ![Une banane non mûre prédite comme non mûre avec une probabilité de 98,9 %, et comme mûre avec une probabilité de 1,1 %](../../../../../translated_images/fr/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Essayez toutes les images de test auxquelles vous avez accès et observez les probabilités.

## Réentraîner votre classificateur d’images

Lorsque vous testez votre classificateur, les résultats ne sont pas toujours ceux auxquels vous vous attendez. Les classificateurs d’images utilisent l’apprentissage automatique pour faire des prédictions sur le contenu d’une image, en se basant sur la probabilité que certaines caractéristiques de l’image correspondent à une étiquette donnée. Ils ne comprennent pas le contenu de l’image : ils ne savent pas ce qu’est une banane et ne comprennent pas ce qui distingue une banane d’un bateau. Vous pouvez améliorer votre classificateur en le réentraînant avec les images qu’il classe incorrectement.

Chaque fois que vous effectuez une prédiction à l’aide de l’option de test rapide, l’image et les résultats sont enregistrés. Vous pouvez utiliser ces images pour réentraîner votre modèle.

### Tâche - réentraîner votre classificateur d’images

1. Suivez la section [Utiliser l’image prédite pour l’entraînement dans la documentation Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) pour réentraîner votre modèle en utilisant l’étiquette correcte pour chaque image.

1. Une fois votre modèle réentraîné, testez-le avec de nouvelles images.

---

## 🚀 Défi

À votre avis, que se passerait-il si vous utilisiez une photo de fraise avec un modèle entraîné sur des bananes, ou une photo de banane gonflable, d’une personne en costume de banane, voire d’un personnage de dessin animé jaune comme l’un des personnages des Simpson ?

Essayez et observez les prédictions. Vous pouvez trouver des images à tester avec la [recherche d’images Bing](https://www.bing.com/images/trending).

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Révision et étude autonome

* Lors de l’entraînement de votre classificateur, vous avez dû voir des valeurs pour *la précision*, *le rappel*, et *l’AP* qui évaluent le modèle créé. Renseignez-vous sur ces valeurs en consultant [la section Évaluer le classificateur du guide de démarrage rapide « Créer un classificateur » dans la documentation Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Renseignez-vous sur les façons d’améliorer votre classificateur dans la documentation [Comment améliorer votre modèle Custom Vision dans la documentation Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Devoir

[Entraînez votre classificateur à reconnaître plusieurs fruits et légumes](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->