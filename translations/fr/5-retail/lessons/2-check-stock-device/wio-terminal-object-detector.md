# Appelez votre détecteur d’objets depuis votre appareil IoT - Wio Terminal

Une fois votre détecteur d’objets publié, vous pouvez l’utiliser depuis votre appareil IoT.

## Copier le projet de classification d’images

La majeure partie de votre détecteur de stock est identique au classificateur d’images que vous avez créé dans une leçon précédente.

### Tâche - copier le projet de classification d’images

1. Connectez votre ArduCam à votre Wio Terminal en suivant les étapes de la [leçon 2 du projet de fabrication](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Vous pouvez également fixer la caméra dans une position unique, par exemple en faisant passer le câble au-dessus d’une boîte ou d’une boîte de conserve, ou en fixant la caméra à une boîte avec du ruban adhésif double face.

1. Créez un nouveau projet Wio Terminal avec PlatformIO. Appelez ce projet `stock-counter`.

1. Reproduisez les étapes de la [leçon 2 du projet de fabrication](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) pour capturer des images avec la caméra.

1. Reproduisez les étapes de la [leçon 2 du projet de fabrication](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) pour appeler le classificateur d’images. La majeure partie de ce code sera réutilisée pour détecter des objets.

## Modifier le code d’un classificateur pour en faire un détecteur d’images

Le code utilisé pour classer les images est très similaire à celui utilisé pour détecter des objets. La principale différence concerne l’URL appelée, que vous avez obtenue de Custom Vision, ainsi que les résultats de l’appel.

### Tâche - modifier le code d’un classificateur pour en faire un détecteur d’images

1. Ajoutez la directive include suivante en haut du `main.cpp` fichier :

    ```cpp
    #include <vector>
    ```

1. Renommez la `classifyImage` fonction en `detectStock`, à la fois le nom de la fonction et l’appel dans la `buttonPressed` fonction.

1. Au-dessus de la `detectStock` fonction, déclarez un seuil pour filtrer les détections dont la probabilité est faible :

    ```cpp
    const float threshold = 0.3f;
    ```

    Contrairement à un classificateur d’images qui ne renvoie qu’un seul résultat par étiquette, le détecteur d’objets renvoie plusieurs résultats. Il faut donc filtrer ceux dont la probabilité est faible.

1. Au-dessus de la `detectStock` fonction, déclarez une fonction pour traiter les prédictions :

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    Elle prend une liste de prédictions et les affiche dans le moniteur série.

1. Dans la `detectStock` fonction, remplacez le contenu de la `for` boucle qui parcourt les prédictions par ce qui suit :

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    Cette boucle parcourt les prédictions et compare leur probabilité au seuil. Toutes les prédictions dont la probabilité dépasse le seuil sont ajoutées à un `list` et transmises à la `processPredictions` fonction.

1. Téléversez et exécutez votre code. Dirigez la caméra vers des objets sur une étagère et appuyez sur le bouton C. Le résultat s’affichera dans le moniteur série :

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 Vous devrez peut-être ajuster le `threshold` à une valeur adaptée à vos images.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/fr/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Vous trouverez ce code dans le dossier [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Votre programme de comptage des stocks a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->