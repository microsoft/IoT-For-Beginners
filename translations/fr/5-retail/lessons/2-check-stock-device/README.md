# Vérifier le stock à partir d’un appareil IoT

![Aperçu de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-20.0211df9551a8abb3.webp)

> Sketchnote par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

## Quiz avant le cours

[Quiz avant le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Introduction

Dans la leçon précédente, vous avez découvert les différentes utilisations de la détection d’objets dans le commerce de détail. Vous avez également appris à entraîner un détecteur d’objets à reconnaître les produits en stock. Dans cette leçon, vous apprendrez à utiliser votre détecteur d’objets depuis votre appareil IoT pour compter les produits en stock.

Dans cette leçon, nous aborderons les sujets suivants :

* [Comptage du stock](#stock-counting)
* [Appeler votre détecteur d’objets depuis votre appareil IoT](#call-your-object-detector-from-your-iot-device)
* [Boîtes englobantes](#bounding-boxes)
* [Réentraîner le modèle](#retrain-the-model)
* [Compter le stock](#count-stock)

> 🗑 Il s’agit de la dernière leçon de ce projet. Après avoir terminé cette leçon et le devoir, n’oubliez donc pas de supprimer vos services cloud. Vous aurez besoin de ces services pour faire le devoir ; veillez donc à le terminer d’abord.
>
> Consultez [le guide de nettoyage de votre projet](../../../clean-up.md) si nécessaire pour savoir comment procéder.

## Comptage du stock

Les détecteurs d’objets peuvent servir à vérifier le stock, soit en le comptant, soit en s’assurant que les produits se trouvent à l’endroit prévu. Des appareils IoT équipés de caméras peuvent être déployés partout dans le magasin afin de surveiller le stock, en commençant par les zones prioritaires où le réapprovisionnement est important, comme les espaces où sont stockées de petites quantités de produits de grande valeur.

Par exemple, si une caméra est orientée vers un ensemble d’étagères pouvant contenir 8 boîtes de concentré de tomate et qu’un détecteur d’objets n’en détecte que 7, il en manque une et il faut réapprovisionner le stock.

![7 boîtes de concentré de tomate sur une étagère, 4 sur la rangée du haut et 3 en dessous](../../../../../translated_images/fr/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Sur l’image ci-dessus, un détecteur d’objets a repéré 7 boîtes de concentré de tomate sur une étagère pouvant en contenir 8. L’appareil IoT peut non seulement envoyer une notification indiquant qu’il faut réapprovisionner le stock, mais aussi signaler l’emplacement de l’article manquant. Cette information est importante si vous utilisez des robots pour réapprovisionner les étagères.

> 💁 Selon le magasin et la popularité de l’article, le réapprovisionnement n’aurait probablement pas lieu s’il ne manquait qu’une seule boîte. Vous devrez créer un algorithme qui détermine à quel moment réapprovisionner le stock en fonction de vos produits, de vos clients et d’autres critères.

✅ Dans quels autres scénarios pourriez-vous associer la détection d’objets et des robots ?

Il arrive parfois que des produits inappropriés se trouvent sur les étagères. Cela peut être dû à une erreur humaine lors du réapprovisionnement, ou à des clients qui changent d’avis et reposent un article dans le premier espace disponible. Pour un produit non périssable comme une conserve, c’est simplement gênant. Mais s’il s’agit d’un produit périssable, comme un produit surgelé ou réfrigéré, il risque de ne plus pouvoir être vendu, car il peut être impossible de savoir depuis combien de temps il se trouve hors du congélateur.

La détection d’objets peut servir à repérer les articles inattendus et à avertir un humain ou un robot afin qu’il remette l’article à sa place dès qu’il est détecté.

![Une boîte de maïs miniature égarée sur l’étagère du concentré de tomate](../../../../../translated_images/fr/stock-rogue-corn.be1f3ada8c457854.webp)

Sur l’image ci-dessus, une boîte de maïs miniature a été placée sur l’étagère, à côté du concentré de tomate. Le détecteur d’objets l’a repérée, ce qui permet à l’appareil IoT d’avertir un humain ou un robot pour qu’il remette la boîte à son emplacement correct.

## Appeler votre détecteur d’objets depuis votre appareil IoT

Vous pouvez appeler depuis votre appareil IoT le détecteur d’objets que vous avez entraîné lors de la leçon précédente.

### Tâche : publier une itération de votre détecteur d’objets

Les itérations sont publiées depuis le portail Custom Vision.

1. Ouvrez le portail Custom Vision à l’adresse [CustomVision.ai](https://customvision.ai) et connectez-vous si ce n’est pas déjà fait. Ouvrez ensuite votre `stock-detector` projet.

1. Sélectionnez l’onglet **Performances** parmi les options en haut de la page

1. Sélectionnez la dernière itération dans la liste *Itérations* sur le côté

1. Sélectionnez le bouton **Publier** de l’itération

    ![Le bouton Publier](../../../../../translated_images/fr/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. Dans la boîte de dialogue *Publier le modèle* , définissez la *ressource de prédiction* sur la `stock-detector-prediction` ressource que vous avez créée lors de la leçon précédente. Conservez le nom `Iteration2`, puis sélectionnez le bouton **Publier** .

1. Une fois la publication terminée, sélectionnez le bouton **URL de prédiction** . Les détails de l’API de prédiction s’afficheront ; vous en aurez besoin pour appeler le modèle depuis votre appareil IoT. La section inférieure porte l’intitulé *Si vous disposez d’un fichier image*, et ce sont ces détails dont vous avez besoin. Copiez l’URL affichée, qui ressemble à ceci :

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Où `<location>` correspond à l’emplacement que vous avez utilisé lors de la création de votre ressource Custom Vision, et `<id>` correspond à un long identifiant composé de lettres et de chiffres.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/fr/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Lorsqu’une nouvelle itération est publiée, elle porte un nom différent. À votre avis, comment pourriez-vous modifier l’itération utilisée par un appareil IoT ?

### Tâche : appeler votre détecteur d’objets depuis votre appareil IoT

Suivez le guide approprié ci-dessous pour utiliser le détecteur d’objets depuis votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [Ordinateur monocarte - Raspberry Pi/Appareil virtuel](single-board-computer-object-detector.md)

## Boîtes englobantes

Lorsque vous utilisez le détecteur d’objets, vous récupérez non seulement les objets détectés avec leurs étiquettes et leurs probabilités, mais aussi leurs boîtes englobantes. Celles-ci indiquent où le détecteur d’objets a repéré l’objet avec la probabilité donnée.

> 💁 Une boîte englobante délimite la zone qui contient l’objet détecté ; elle définit les contours de l’objet.

Les résultats d’une prédiction dans l’onglet **Prédictions** de Custom Vision affichent les boîtes englobantes dessinées sur l’image envoyée pour la prédiction.

![4 boîtes de concentré de tomate sur une étagère, avec les prédictions pour les 4 détections : 35,8 %, 33,5 %, 25,7 % et 16,6 %](../../../../../translated_images/fr/custom-vision-stock-prediction.942266ab1bcca341.webp)

Sur l’image ci-dessus, 4 boîtes de concentré de tomate ont été détectées. Dans les résultats, un carré rouge est superposé à chaque objet détecté dans l’image, indiquant sa boîte englobante.

✅ Ouvrez les prédictions dans Custom Vision et examinez les boîtes englobantes.

Les boîtes englobantes sont définies par 4 valeurs : haut, gauche, hauteur et largeur. Ces valeurs sont comprises entre 0 et 1 et représentent les positions en pourcentage de la taille de l’image. L’origine (la position 0,0) se trouve en haut à gauche de l’image. La valeur du haut correspond donc à la distance depuis le haut, et le bas de la boîte englobante se trouve à la position haut plus hauteur.

![Une boîte englobante autour d’une boîte de concentré de tomate](../../../../../translated_images/fr/bounding-box.1420a7ea0d3d15f7.webp)

L’image ci-dessus mesure 600 pixels de large et 800 pixels de haut. La boîte englobante commence à 320 pixels du haut, ce qui donne une coordonnée haut de 0,4 (800 x 0,4 = 320). Depuis la gauche, la boîte englobante commence à 240 pixels, ce qui donne une coordonnée gauche de 0,4 (600 x 0,4 = 240). La boîte englobante mesure 240 pixels de haut, ce qui donne une valeur de hauteur de 0,3 (800 x 0,3 = 240). La boîte englobante mesure 120 pixels de large, ce qui donne une valeur de largeur de 0,2 (600 x 0,2 = 120).

| Coordonnée | Valeur |
| ---------- | ----: |
| Haut        | 0.4   |
| Gauche       | 0.4   |
| Hauteur     | 0.3   |
| Largeur      | 0.2   |

L’utilisation de valeurs en pourcentage comprises entre 0 et 1 signifie que, quelle que soit la taille à laquelle l’image est redimensionnée, la boîte englobante commence à 0,4 de la largeur et de la hauteur, et mesure 0,3 de la hauteur et 0,2 de la largeur.

Vous pouvez utiliser les boîtes englobantes avec les probabilités pour évaluer la précision d’une détection. Par exemple, un détecteur d’objets peut détecter plusieurs objets qui se chevauchent, comme une boîte à l’intérieur d’une autre. Votre code pourrait examiner les boîtes englobantes, comprendre que cela est impossible et ignorer les objets qui chevauchent considérablement d’autres objets.

![Deux boîtes englobantes qui se chevauchent sur une boîte de concentré de tomate](../../../../../translated_images/fr/overlap-object-detection.d431e03cae75072a.webp)

Dans l’exemple ci-dessus, une boîte englobante indique qu’une boîte de concentré de tomate a été prédite avec une probabilité de 78,3 %. Une deuxième boîte englobante, légèrement plus petite, se trouve à l’intérieur de la première, avec une probabilité de 64,3 %. Votre code peut vérifier les boîtes englobantes, constater qu’elles se chevauchent entièrement et ignorer celle dont la probabilité est la plus faible, puisqu’une boîte ne peut pas se trouver à l’intérieur d’une autre.

✅ Pouvez-vous imaginer une situation où il est valide de détecter un objet à l’intérieur d’un autre ?

## Réentraîner le modèle

Comme pour le classificateur d’images, vous pouvez réentraîner votre modèle à l’aide des données capturées par votre appareil IoT. L’utilisation de ces données du monde réel permettra de garantir le bon fonctionnement du modèle sur votre appareil IoT.

Contrairement au classificateur d’images, vous ne pouvez pas simplement étiqueter une image. Vous devez plutôt examiner chaque boîte englobante détectée par le modèle. Si la boîte entoure le mauvais élément, il faut la supprimer ; si elle se trouve au mauvais endroit, il faut l’ajuster.

### Tâche : réentraîner le modèle

1. Assurez-vous d’avoir capturé une série d’images avec votre appareil IoT.

1. Dans l’onglet **Prédictions** , sélectionnez une image. Des boîtes rouges indiquant les boîtes englobantes des objets détectés apparaîtront.

1. Examinez chaque boîte englobante. Sélectionnez-la d’abord pour afficher une fenêtre contextuelle avec son étiquette. Si nécessaire, utilisez les poignées dans les coins de la boîte englobante pour ajuster sa taille. Si l’étiquette est incorrecte, supprimez-la avec le bouton **X** et ajoutez la bonne étiquette. Si la boîte englobante ne contient aucun objet, supprimez-la avec le bouton de la corbeille.

1. Lorsque vous avez terminé, fermez l’éditeur et l’image passera de l’onglet **Prédictions** à l’onglet **Images d’entraînement** . Répétez le processus pour toutes les prédictions.

1. Utilisez le bouton **Entraîner** pour réentraîner votre modèle. Une fois l’entraînement terminé, publiez l’itération et configurez votre appareil IoT pour utiliser l’URL de la nouvelle itération.

1. Redéployez votre code et testez votre appareil IoT.

## Compter le stock

En combinant le nombre d’objets détectés et les boîtes englobantes, vous pouvez compter les articles en stock sur une étagère.

### Tâche : compter le stock

Suivez le guide approprié ci-dessous pour compter les articles en stock à l’aide des résultats du détecteur d’objets de votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [Ordinateur monocarte - Raspberry Pi/Appareil virtuel](single-board-computer-count-stock.md)

---

## 🚀 Défi

Pouvez-vous détecter les articles incorrects en stock ? Entraînez votre modèle à reconnaître plusieurs objets, puis mettez à jour votre application pour qu’elle vous avertisse si un article incorrect est détecté.

Vous pourriez même aller plus loin et détecter les articles côte à côte sur la même étagère, puis déterminer si un article a été placé au mauvais endroit en définissant des limites pour les boîtes englobantes.

## Quiz après le cours

[Quiz après le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Révision et étude personnelle

* Découvrez comment concevoir une solution complète de détection du stock dans le guide de modèle [Détection des ruptures de stock à la périphérie sur Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Découvrez d’autres façons de créer des solutions complètes pour le commerce de détail en associant différents services IoT et cloud en regardant cette [Solution de vente au détail : les coulisses - Démonstration pratique! vidéo sur YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Devoir

[Utilisez votre détecteur d’objets à la périphérie](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->