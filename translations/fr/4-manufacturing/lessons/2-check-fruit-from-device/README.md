# Vérifier la qualité des fruits depuis un appareil IoT

![Vue d’ensemble de la leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-16.215daf18b00631fb.webp)

> Sketchnote par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

## Quiz avant le cours

[Quiz avant le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Introduction

Dans la leçon précédente, vous avez découvert les classificateurs d’images et appris à les entraîner à détecter les fruits de bonne et de mauvaise qualité. Pour utiliser ce classificateur d’images dans une application IoT, vous devez pouvoir capturer une image à l’aide d’un type d’appareil photo, puis l’envoyer dans le cloud pour qu’elle soit classée.

Dans cette leçon, vous découvrirez les capteurs d’appareil photo et apprendrez à les utiliser avec un appareil IoT pour capturer une image. Vous apprendrez également à appeler le classificateur d’images depuis votre appareil IoT.

Dans cette leçon, nous aborderons les sujets suivants :

* [Capteurs d’appareil photo](#camera-sensors)
* [Capturer une image à l’aide d’un appareil IoT](#capture-an-image-using-an-iot-device)
* [Publier votre classificateur d’images](#publish-your-image-classifier)
* [Classer des images depuis votre appareil IoT](#classify-images-from-your-iot-device)
* [Améliorer le modèle](#Improve-the-model)

## Capteurs d’appareil photo

Comme leur nom l’indique, les capteurs d’appareil photo sont des appareils photo que vous pouvez connecter à votre appareil IoT. Ils peuvent prendre des photos ou capturer des vidéos en continu. Certains renvoient des données d’image brutes, tandis que d’autres les compressent dans un fichier image, par exemple au format JPEG ou PNG. Les appareils photo qui fonctionnent avec des appareils IoT sont généralement beaucoup plus petits et ont une résolution bien inférieure à ceux auxquels vous êtes habitué, mais il existe des appareils photo haute résolution qui rivalisent avec les meilleurs téléphones. Vous pouvez trouver toutes sortes d’objectifs interchangeables, de configurations à plusieurs appareils photo, d’appareils photo thermiques infrarouges ou d’appareils photo UV.

![La lumière d’une scène traverse un objectif et est focalisée sur un capteur CMOS](../../../../../translated_images/fr/cmos-sensor.75f9cd74decb1371.webp)

La plupart des capteurs d’appareil photo utilisent des capteurs d’image où chaque pixel est une photodiode. Un objectif focalise l’image sur le capteur d’image, et des milliers ou des millions de photodiodes détectent la lumière qui tombe sur chacune d’elles et l’enregistrent sous forme de données de pixels.

> 💁 Les objectifs inversent les images ; le capteur de l’appareil photo retourne ensuite l’image dans le bon sens. C’est la même chose avec vos yeux : ce que vous voyez est détecté à l’envers au fond de l’œil, puis votre cerveau corrige l’image.

> 🎓 Le capteur d’image est appelé capteur à pixels actifs (APS), et le type d’APS le plus répandu est un capteur à semi-conducteur métal-oxyde complémentaire, ou CMOS. Vous avez peut-être déjà entendu parler de capteurs CMOS pour les appareils photo.

Les capteurs d’appareil photo sont des capteurs numériques qui transmettent les données d’image sous forme numérique, généralement à l’aide d’une bibliothèque qui assure la communication. Les appareils photo se connectent à l’aide de protocoles tels que SPI pour transmettre de grandes quantités de données : les images sont considérablement plus volumineuses que les valeurs uniques provenant d’un capteur, comme un capteur de température.

✅ Quelles sont les limites liées à la taille des images sur les appareils IoT ? Pensez en particulier aux contraintes du matériel des microcontrôleurs.

## Capturer une image à l’aide d’un appareil IoT

Vous pouvez utiliser votre appareil IoT pour capturer une image à classer.

### Tâche : capturer une image à l’aide d’un appareil IoT

Suivez le guide correspondant pour capturer une image à l’aide de votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [Ordinateur monocarte - Raspberry Pi](pi-camera.md)
* [Ordinateur monocarte - appareil virtuel](virtual-device-camera.md)

## Publier votre classificateur d’images

Vous avez entraîné votre classificateur d’images lors de la leçon précédente. Avant de pouvoir l’utiliser depuis votre appareil IoT, vous devez publier le modèle.

### Itérations du modèle

Lorsque vous entraîniez votre modèle lors de la leçon précédente, vous avez peut-être remarqué que l’onglet **Performances** affiche les itérations sur le côté. Lorsque vous avez entraîné le modèle pour la première fois, vous avez vu *Itération 1* pendant l’entraînement. Lorsque vous avez amélioré le modèle à l’aide des images de prédiction, vous avez vu *Itération 2* pendant l’entraînement.

Chaque fois que vous entraînez le modèle, vous obtenez une nouvelle itération. Cela permet de suivre les différentes versions de votre modèle, entraînées sur différents jeux de données. Lorsque vous effectuez un **test rapide**, , vous pouvez sélectionner une itération dans une liste déroulante afin de comparer les résultats de plusieurs itérations.

Lorsque vous êtes satisfait d’une itération, vous pouvez la publier pour qu’elle puisse être utilisée par des applications externes. Ainsi, vous pouvez disposer d’une version publiée utilisée par vos appareils, puis travailler sur une nouvelle version au fil de plusieurs itérations et la publier une fois que vous en êtes satisfait.

### Tâche : publier une itération

Les itérations sont publiées depuis le portail Custom Vision.

1. Accédez au portail Custom Vision à l’adresse [CustomVision.ai](https://customvision.ai) et connectez-vous si ce n’est pas déjà fait. Ouvrez ensuite votre `fruit-quality-detector` projet.

1. Sélectionnez l’onglet **Performances** parmi les options en haut de la page

1. Sélectionnez l’itération la plus récente dans la liste *Itérations* sur le côté

1. Sélectionnez le bouton **Publier** pour l’itération

    ![Le bouton de publication](../../../../../translated_images/fr/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Dans la boîte de dialogue *Publier le modèle* , définissez la *ressource de prédiction* sur la `fruit-quality-detector-prediction` ressource que vous avez créée lors de la leçon précédente. Conservez le nom `Iteration2`, puis sélectionnez le bouton **Publier** .

1. Une fois la publication effectuée, sélectionnez le bouton **URL de prédiction** . Les détails de l’API de prédiction s’affichent ; vous en aurez besoin pour appeler le modèle depuis votre appareil IoT. La section inférieure est intitulée *Si vous avez un fichier image*, et c’est là que se trouvent les informations dont vous avez besoin. Copiez l’URL affichée, qui ressemblera à ceci :

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Où `<location>` correspond à l’emplacement que vous avez utilisé lors de la création de votre ressource Custom Vision, et `<id>` est un long identifiant composé de lettres et de chiffres.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/fr/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Lorsqu’une nouvelle itération est publiée, elle porte un nom différent. À votre avis, comment pourriez-vous modifier l’itération utilisée par un appareil IoT ?

## Classer des images depuis votre appareil IoT

Vous pouvez maintenant utiliser ces informations de connexion pour appeler le classificateur d’images depuis votre appareil IoT.

### Tâche : classer des images depuis votre appareil IoT

Suivez le guide correspondant pour classer des images à l’aide de votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [Ordinateur monocarte - Raspberry Pi/Appareil IoT virtuel](single-board-computer-classify-image.md)

## Améliorer le modèle

Vous constaterez peut-être que les résultats obtenus avec l’appareil photo connecté à votre appareil IoT ne correspondent pas à vos attentes. Les prédictions ne sont pas toujours aussi précises qu’avec des images téléversées depuis votre ordinateur. Cela s’explique par le fait que le modèle a été entraîné sur des données différentes de celles utilisées pour les prédictions.

Pour obtenir les meilleurs résultats avec un classificateur d’images, vous devez entraîner le modèle avec des images aussi proches que possible de celles utilisées pour les prédictions. Par exemple, si vous avez utilisé l’appareil photo de votre téléphone pour capturer les images d’entraînement, la qualité, la netteté et les couleurs de ces images seront différentes de celles d’un appareil photo connecté à un appareil IoT.

![Deux photos de bananes : une à faible résolution et mal éclairée, prise avec un appareil IoT, et une autre à haute résolution et bien éclairée, prise avec un téléphone](../../../../../translated_images/fr/banana-picture-compare.174df164dc326a42.webp)

Sur l’image ci-dessus, la photo de banane à gauche a été prise avec une caméra Raspberry Pi, et celle de droite montre la même banane au même endroit, photographiée avec un iPhone. La différence de qualité est notable : la photo de l’iPhone est plus nette, les couleurs sont plus vives et le contraste est plus marqué.

✅ Qu’est-ce qui pourrait également entraîner des prédictions incorrectes à partir des images capturées par votre appareil IoT ? Pensez à l’environnement dans lequel un appareil IoT pourrait être utilisé et aux facteurs susceptibles d’influer sur l’image capturée.

Pour améliorer le modèle, vous pouvez le réentraîner à l’aide des images capturées par l’appareil IoT.

### Tâche : améliorer le modèle

1. Classez plusieurs images de fruits mûrs et non mûrs à l’aide de votre appareil IoT.

1. Dans le portail Custom Vision, réentraînez le modèle à l’aide des images de l’onglet *Prédictions* .

    > ⚠️ Vous pouvez consulter [les instructions de la leçon 1 pour réentraîner votre classificateur, si nécessaire](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Si vos images sont très différentes des images utilisées à l’origine pour l’entraînement, vous pouvez supprimer toutes les images d’origine en les sélectionnant dans l’onglet *Images d’entraînement* puis en sélectionnant le bouton **Supprimer** . Pour sélectionner une image, passez le curseur dessus : une coche apparaît. Sélectionnez cette coche pour sélectionner ou désélectionner l’image.

1. Entraînez une nouvelle itération du modèle et publiez-la en suivant les étapes ci-dessus.

1. Mettez à jour l’URL du point de terminaison dans votre code, puis relancez l’application.

1. Répétez ces étapes jusqu’à ce que les résultats des prédictions vous conviennent.

---

## 🚀 Défi

Dans quelle mesure la résolution de l’image ou l’éclairage influent-ils sur les prédictions ?

Essayez de modifier la résolution des images dans le code de votre appareil et voyez si cela change leur qualité. Essayez également de modifier l’éclairage.

Si vous deviez créer un appareil destiné à être vendu aux exploitations agricoles ou aux usines, comment vous assureriez-vous qu’il fournisse des résultats constants en toutes circonstances ?

## Quiz après le cours

[Quiz après le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Révision et autoformation

Vous avez entraîné votre modèle Custom Vision à l’aide du portail. Cette méthode nécessite de disposer d’images, or dans le monde réel, vous ne pourrez peut-être pas obtenir de données d’entraînement correspondant à ce que capture l’appareil photo de votre appareil. Vous pouvez contourner ce problème en entraînant le modèle directement depuis votre appareil à l’aide de l’API d’entraînement, avec des images capturées par votre appareil IoT.

* Consultez la documentation sur l’API d’entraînement dans le [guide de démarrage rapide du SDK Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Devoir

[Répondre aux résultats de classification](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->