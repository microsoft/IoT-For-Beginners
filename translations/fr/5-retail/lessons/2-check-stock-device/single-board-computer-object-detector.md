# Appeler votre détecteur d’objets depuis votre appareil IoT - matériel IoT virtuel et Raspberry Pi

Une fois votre détecteur d’objets publié, vous pouvez l’utiliser depuis votre appareil IoT.

## Copier le projet de classificateur d’images

La majeure partie de votre détecteur de stock est identique au classificateur d’images que vous avez créé dans une leçon précédente.

### Tâche - copier le projet de classificateur d’images

1. Créez un dossier appelé `stock-counter` sur votre ordinateur si vous utilisez un appareil IoT virtuel, ou sur votre Raspberry Pi. Si vous utilisez un appareil IoT virtuel, veillez à configurer un environnement virtuel.

1. Configurez le matériel de la caméra.

    * Si vous utilisez un Raspberry Pi, vous devrez installer la PiCamera. Vous pouvez également fixer la caméra dans une position unique, par exemple en suspendant le câble au-dessus d’une boîte ou d’une conserve, ou en fixant la caméra à une boîte avec du ruban adhésif double face.
    * Si vous utilisez un appareil IoT virtuel, vous devrez installer CounterFit et le module d’adaptation CounterFit PyCamera. Si vous comptez utiliser des images fixes, capturez quelques images que votre détecteur d’objets n’a pas encore vues. Si vous comptez utiliser votre webcam, veillez à la positionner de manière à ce qu’elle puisse voir le stock que vous détectez.

1. Reproduisez les étapes de la [leçon 2 du projet de fabrication](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) pour capturer des images avec la caméra.

1. Reproduisez les étapes de la [leçon 2 du projet de fabrication](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) pour appeler le classificateur d’images. La majeure partie de ce code sera réutilisée pour détecter des objets.

## Remplacer le classificateur par un détecteur d’images

Le code utilisé pour classer les images est très similaire à celui qui permet de détecter des objets. La principale différence réside dans la méthode appelée dans le SDK Custom Vision et dans les résultats de l’appel.

### Tâche - remplacer le classificateur par un détecteur d’images

1. Supprimez les trois lignes de code qui classent l’image et traitent les prédictions :

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Supprimez ces trois lignes.

1. Ajoutez le code suivant pour détecter les objets dans l’image :

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Ce code appelle la `detect_image` méthode sur le prédicteur pour lancer le détecteur d’objets. Il récupère ensuite toutes les prédictions dont la probabilité dépasse un seuil et les affiche dans la console.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Exécutez ce code : il capturera une image, l’enverra au détecteur d’objets et affichera les objets détectés. Si vous utilisez un appareil IoT virtuel, vérifiez qu’une image appropriée est définie dans CounterFit ou que votre webcam est sélectionnée. Si vous utilisez un Raspberry Pi, assurez-vous que votre caméra est orientée vers des objets sur une étagère.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Vous devrez peut-être ajuster le `threshold` à une valeur appropriée pour vos images.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/fr/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Vous trouverez ce code dans le dossier [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) ou dans le dossier [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Votre programme de comptage du stock a fonctionné avec succès!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->