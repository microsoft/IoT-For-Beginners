# Entraîner un détecteur d’objets

![Aperçu de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-19.cf6973cecadf080c.webp)

> Sketchnote réalisée par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette vidéo présente la détection d’objets avec le service Azure Custom Vision, un service qui sera abordé dans cette leçon.

[![Custom Vision 2 - La détection d’objets en toute simplicité | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Cliquez sur l’image ci-dessus pour regarder la vidéo

## Quiz avant le cours

[Quiz avant le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Introduction

Dans le projet précédent, vous avez utilisé l’IA pour entraîner un classificateur d’images : un modèle capable de déterminer si une image contient quelque chose, comme des fruits mûrs ou des fruits pas mûrs. Un autre type de modèle d’IA pouvant être utilisé avec des images est le détecteur d’objets. Ces modèles ne classent pas une image selon des étiquettes ; ils sont plutôt entraînés à reconnaître des objets et à les repérer dans les images. Ils ne détectent pas seulement la présence d’un objet dans l’image, mais aussi son emplacement. Cela vous permet de compter les objets dans les images.

Dans cette leçon, vous découvrirez la détection d’objets et ses utilisations possibles dans le commerce de détail. Vous apprendrez également à entraîner un détecteur d’objets dans le cloud.

Dans cette leçon, nous aborderons :

* [La détection d’objets](#object-detection)
* [Utiliser la détection d’objets dans le commerce de détail](#use-object-detection-in-retail)
* [Entraîner un détecteur d’objets](#train-an-object-detector)
* [Tester votre détecteur d’objets](#test-your-object-detector)
* [Réentraîner votre détecteur d’objets](#retrain-your-object-detector)

## Détection d’objets

La détection d’objets consiste à repérer des objets dans des images à l’aide de l’IA. Contrairement au classificateur d’images que vous avez entraîné dans le projet précédent, la détection d’objets ne consiste pas à prédire la meilleure étiquette pour une image dans son ensemble, mais à trouver un ou plusieurs objets dans une image.

### Détection d’objets et classification d’images

La classification d’images consiste à classer une image dans son ensemble : quelles sont les probabilités que l’image entière corresponde à chacune des étiquettes ? Vous obtenez les probabilités de toutes les étiquettes utilisées pour entraîner le modèle.

![Classification d’images de noix de cajou et de concentré de tomates](../../../../../translated_images/fr/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Dans l’exemple ci-dessus, deux images sont classées à l’aide d’un modèle entraîné à classer des pots de noix de cajou ou des boîtes de concentré de tomates. La première image représente un pot de noix de cajou et donne deux résultats du classificateur d’images :

| Étiquette            | Probabilité |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

La deuxième image représente une boîte de concentré de tomates, et les résultats sont les suivants :

| Étiquette            | Probabilité |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Vous pourriez utiliser ces valeurs avec un seuil en pourcentage pour prédire ce que contenait l’image. Mais que se passerait-il si une image contenait plusieurs boîtes de concentré de tomates, ou à la fois des noix de cajou et du concentré de tomates ? Les résultats ne vous donneraient probablement pas ce que vous recherchez. C’est là qu’intervient la détection d’objets.

La détection d’objets consiste à entraîner un modèle à reconnaître des objets. Au lieu de lui fournir des images contenant l’objet et de lui indiquer que chaque image correspond à telle ou telle étiquette, vous mettez en évidence la partie de l’image qui contient l’objet en question, puis vous lui attribuez une étiquette. Vous pouvez étiqueter un seul objet ou plusieurs objets dans une image. Ainsi, le modèle apprend à reconnaître l’apparence de l’objet lui-même, et pas seulement celle des images qui le contiennent.

Lorsque vous l’utilisez ensuite pour prédire le contenu d’images, vous obtenez non pas une liste d’étiquettes et de pourcentages, mais une liste d’objets détectés, avec leur cadre de sélection et la probabilité que l’objet corresponde à l’étiquette attribuée.

> 🎓 *Les cadres de sélection* sont les cadres autour d’un objet.

![Détection d’objets : noix de cajou et concentré de tomates](../../../../../translated_images/fr/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

L’image ci-dessus contient à la fois un pot de noix de cajou et trois boîtes de concentré de tomates. Le détecteur d’objets a repéré les noix de cajou et renvoyé le cadre de sélection qui les entoure, ainsi que la probabilité que ce cadre contienne l’objet, soit 97,6 % dans ce cas. Le détecteur d’objets a également repéré trois boîtes de concentré de tomates et fournit trois cadres de sélection distincts, un pour chaque boîte détectée, chacun accompagné de la probabilité que le cadre contienne une boîte de concentré de tomates.

✅ Réfléchissez à différents scénarios dans lesquels vous pourriez utiliser des modèles d’IA basés sur l’image. Lesquels nécessiteraient une classification et lesquels nécessiteraient une détection d’objets ?

### Fonctionnement de la détection d’objets

La détection d’objets utilise des modèles de ML complexes. Ces modèles divisent l’image en plusieurs cellules, puis vérifient si le centre du cadre de sélection correspond au centre d’une image correspondant à l’une des images utilisées pour entraîner le modèle. Vous pouvez voir cela comme l’exécution d’un classificateur d’images sur différentes parties de l’image afin d’y rechercher des correspondances.

> 💁 Il s’agit d’une simplification extrême. Il existe de nombreuses techniques de détection d’objets ; vous pouvez en savoir plus sur la [page Wikipédia consacrée à la détection d’objets](https://wikipedia.org/wiki/Object_detection).

Il existe plusieurs modèles capables d’effectuer la détection d’objets. L’un des modèles les plus connus est [YOLO (You Only Look Once)](https://pjreddie.com/darknet/yolo/), qui est incroyablement rapide et peut détecter 20 classes d’objets différentes, comme des personnes, des chiens, des bouteilles et des voitures.

✅ Renseignez-vous sur le modèle YOLO sur [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Les modèles de détection d’objets peuvent être réentraînés à l’aide de l’apprentissage par transfert pour détecter des objets personnalisés.

## Utiliser la détection d’objets dans le commerce de détail

La détection d’objets a de nombreuses applications dans le commerce de détail. En voici quelques-unes :

* **Vérification et comptage des stocks** : repérer les rayons dont les stocks sont faibles. Si les stocks sont trop bas, des notifications peuvent être envoyées au personnel ou à des robots pour réapprovisionner les rayons.
* **Détection des masques** : dans les magasins où le port du masque est obligatoire lors d’urgences sanitaires, la détection d’objets peut reconnaître les personnes qui portent un masque et celles qui n’en portent pas.
* **Facturation automatisée** : détecter les articles pris dans les rayons des magasins automatisés et facturer les clients en conséquence.
* **Détection des dangers** : repérer les articles cassés sur le sol ou les liquides renversés et alerter les équipes de nettoyage.

✅ Faites quelques recherches : quelles sont les autres applications possibles de la détection d’objets dans le commerce de détail ?

## Entraîner un détecteur d’objets

Vous pouvez entraîner un détecteur d’objets à l’aide de Custom Vision, de la même façon que vous avez entraîné un classificateur d’images.

### Tâche : créer un détecteur d’objets

1. Créez un groupe de ressources pour ce projet et appelez-le `stock-detector`

1. Créez une ressource gratuite d’entraînement Custom Vision et une ressource gratuite de prédiction Custom Vision dans le `stock-detector` groupe de ressources. Nommez-les `stock-detector-training` et `stock-detector-prediction`.

    > 💁 Vous ne pouvez disposer que d’une seule ressource gratuite d’entraînement et de prédiction ; veillez donc à supprimer les ressources de votre projet des leçons précédentes.

    > ⚠️ Vous pouvez consulter [les instructions de création des ressources d’entraînement et de prédiction du projet 4, leçon 1 si nécessaire](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Accédez au portail Custom Vision à l’adresse [CustomVision.ai](https://customvision.ai), puis connectez-vous avec le compte Microsoft utilisé pour votre compte Azure.

1. Suivez la section [Créer un nouveau projet du guide de démarrage rapide Créer un détecteur d’objets dans la documentation Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) pour créer un nouveau projet Custom Vision. L’interface utilisateur peut changer et cette documentation constitue toujours la référence la plus récente.

    Appelez votre projet `stock-detector`.

    Lors de la création de votre projet, veillez à utiliser la ressource `stock-detector-training` que vous avez créée précédemment. Sélectionnez le type de projet *Object Detection* et le domaine *Products on Shelves* .

    ![Paramètres du projet Custom Vision : nom défini sur fruit-quality-detector, aucune description, ressource définie sur fruit-quality-detector-training, type de projet défini sur classification, types de classification définis sur multi class et domaines définis sur food](../../../../../translated_images/fr/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Le domaine Products on Shelves est spécialement conçu pour détecter les stocks sur les rayons des magasins. Pour en savoir plus sur les différents domaines, consultez la documentation [Sélectionner un domaine sur Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Prenez le temps d’explorer l’interface Custom Vision de votre détecteur d’objets.

### Tâche : entraîner votre détecteur d’objets

Pour entraîner votre modèle, vous aurez besoin d’un ensemble d’images contenant les objets que vous souhaitez détecter.

1. Rassemblez des images contenant l’objet à détecter. Vous aurez besoin d’au moins 15 images de chaque objet à détecter, prises sous différents angles et dans différentes conditions d’éclairage ; plus vous en aurez, mieux ce sera. Ce détecteur d’objets utilise le domaine *Products on Shelves* ; essayez donc de disposer les objets comme s’ils se trouvaient sur un rayon de magasin. Vous aurez également besoin de quelques images pour tester le modèle. Si vous détectez plusieurs objets, prévoyez des images de test qui les contiennent tous.

    > 💁 Les images contenant plusieurs objets différents comptent dans le minimum de 15 images pour chacun des objets qu’elles représentent.

    Vos images doivent être au format png ou jpeg et faire moins de 6 Mo. Si vous les créez avec un iPhone, par exemple, il peut s’agir d’images HEIC haute résolution qu’il faudra convertir et éventuellement réduire. Plus vous aurez d’images, mieux ce sera ; vous devriez avoir un nombre similaire d’images de produits mûrs et pas mûrs.

    Le modèle est conçu pour les produits en rayon ; essayez donc de photographier les objets sur des rayons.

    Vous trouverez quelques exemples d’images que vous pouvez utiliser dans le dossier [images](../../../../../5-retail/lessons/1-train-stock-detector/images) contenant des noix de cajou et du concentré de tomates.

1. Suivez la section [Télécharger et étiqueter des images du guide de démarrage rapide Créer un détecteur d’objets dans la documentation Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) pour télécharger vos images d’entraînement. Créez des étiquettes pertinentes selon les types d’objets que vous souhaitez détecter.

    ![Boîtes de dialogue de téléchargement montrant le chargement d’images de bananes mûres et pas mûres](../../../../../translated_images/fr/image-upload-object-detector.77c7892c3093cb59.webp)

    Lorsque vous tracez les cadres de sélection des objets, ajustez-les bien autour de l’objet. Le contour de toutes les images peut prendre un certain temps, mais l’outil détectera les cadres de sélection qu’il estime corrects, ce qui accélérera le processus.

    ![Étiquetage de boîtes de concentré de tomates](../../../../../translated_images/fr/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Si vous avez plus de 15 images pour chaque objet, vous pouvez entraîner le modèle après en avoir utilisé 15, puis utiliser la fonctionnalité **Suggested tags** . Celle-ci utilisera le modèle entraîné pour détecter les objets dans les images non étiquetées. Vous pourrez ensuite confirmer les objets détectés ou les rejeter et retracer les cadres de sélection. Cela peut vous faire gagner *beaucoup* de temps.

1. Suivez la section [Entraîner le détecteur du guide de démarrage rapide Créer un détecteur d’objets dans la documentation Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) pour entraîner le détecteur d’objets à partir de vos images étiquetées.

    Vous aurez le choix entre plusieurs types d’entraînement. Sélectionnez **Quick Training**.

Le détecteur d’objets sera alors entraîné. L’entraînement prendra quelques minutes.

## Tester votre détecteur d’objets

Une fois votre détecteur d’objets entraîné, vous pouvez le tester en lui fournissant de nouvelles images dans lesquelles détecter des objets.

### Tâche : tester votre détecteur d’objets

1. Utilisez le bouton **Quick Test** pour charger des images de test et vérifier que les objets sont détectés. Utilisez les images de test que vous avez créées précédemment, et non celles utilisées pour l’entraînement.

    ![3 boîtes de concentré de tomates détectées avec des probabilités de 38 %, 35,5 % et 34,6 %](../../../../../translated_images/fr/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Essayez toutes les images de test auxquelles vous avez accès et observez les probabilités.

## Réentraîner votre détecteur d’objets

Lorsque vous testez votre détecteur d’objets, les résultats obtenus peuvent différer de vos attentes, comme avec les classificateurs d’images du projet précédent. Vous pouvez améliorer votre détecteur d’objets en le réentraînant avec les images qu’il classe incorrectement.

Chaque fois que vous effectuez une prédiction à l’aide de l’option Quick Test, l’image et les résultats sont enregistrés. Vous pouvez utiliser ces images pour réentraîner votre modèle.

1. Utilisez l’onglet **Predictions** pour retrouver les images que vous avez utilisées pour les tests.

1. Confirmez les détections correctes, supprimez celles qui sont incorrectes et ajoutez les objets manquants.

1. Réentraînez le modèle, puis testez-le à nouveau.

---

## 🚀 Défi

Que se passerait-il si vous utilisiez le détecteur d’objets avec des articles d’apparence similaire, comme des boîtes de concentré de tomates et de tomates concassées de la même marque ?

Si vous avez des articles d’apparence similaire, faites un essai en ajoutant des images de ces articles à votre détecteur d’objets.

## Quiz après le cours

[Quiz après le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Révision et étude autonome

* Lors de l’entraînement de votre détecteur d’objets, vous avez dû voir des valeurs de *précision*, *rappel*, et de *mAP* qui évaluent le modèle créé. Découvrez la signification de ces valeurs dans la section [Évaluer le détecteur du guide de démarrage rapide Créer un détecteur d’objets dans la documentation Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Pour en savoir plus sur la détection d’objets, consultez la [page Wikipédia consacrée à la détection d’objets](https://wikipedia.org/wiki/Object_detection)

## Devoir

[Comparer les domaines](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->