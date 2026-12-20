# Compter le stock depuis votre appareil IoT - Wio Terminal

La combinaison des prédictions et de leurs boîtes englobantes peut servir à compter les articles en stock dans une image.

## Compter le stock

![4 boîtes de concentré de tomates, chacune entourée d’une boîte englobante](../../../../../translated_images/fr/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Dans l’image ci-dessus, les boîtes englobantes se chevauchent légèrement. Si ce chevauchement était beaucoup plus important, les boîtes pourraient désigner le même objet. Pour compter correctement les objets, vous devez ignorer les boîtes qui se chevauchent de manière importante.

### Tâche - compter le stock en ignorant les chevauchements

1. Ouvrez votre `stock-counter` projet s’il n’est pas déjà ouvert.

1. Au-dessus de la `processPredictions` fonction, ajoutez le code suivant :

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Cela définit le pourcentage de chevauchement autorisé avant que les boîtes englobantes soient considérées comme désignant le même objet. 0.20 définit un chevauchement de 20 %.

1. En dessous de cela, et au-dessus de la `processPredictions` fonction, ajoutez le code suivant pour calculer le chevauchement entre deux rectangles :

    ```cpp
    struct Point {
        float x, y;
    };

    struct Rect {
        Point topLeft, bottomRight;
    };

    float area(Rect rect)
    {
        return abs(rect.bottomRight.x - rect.topLeft.x) * abs(rect.bottomRight.y - rect.topLeft.y);
    }
     
    float overlappingArea(Rect rect1, Rect rect2)
    {
        float left = max(rect1.topLeft.x, rect2.topLeft.x);
        float right = min(rect1.bottomRight.x, rect2.bottomRight.x);
        float top = max(rect1.topLeft.y, rect2.topLeft.y);
        float bottom = min(rect1.bottomRight.y, rect2.bottomRight.y);
    
    
        if ( right > left && bottom > top )
        {
            return (right-left)*(bottom-top);
        }
        
        return 0.0f;
    }
    ```

    Ce code définit une `Point` structure pour stocker les points de l’image, et une `Rect` structure pour définir un rectangle à l’aide des coordonnées du coin supérieur gauche et du coin inférieur droit. Il définit ensuite une `area` fonction qui calcule l’aire d’un rectangle à partir des coordonnées du coin supérieur gauche et du coin inférieur droit.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. En dessous de la `overlappingArea` fonction, déclarez une fonction pour convertir une boîte englobante en `Rect`:

    ```cpp
    Rect rectFromBoundingBox(JsonVariant prediction)
    {
        JsonObject bounding_box = prediction["boundingBox"].as<JsonObject>();
    
        float left = bounding_box["left"].as<float>();
        float top = bounding_box["top"].as<float>();
        float width = bounding_box["width"].as<float>();
        float height = bounding_box["height"].as<float>();
    
        Point topLeft = {left, top};
        Point bottomRight = {left + width, top + height};
    
        return {topLeft, bottomRight};
    }
    ```

    Cette opération prend une prédiction du détecteur d’objets, en extrait la boîte englobante et utilise ses valeurs pour définir un rectangle. Le côté droit est calculé en additionnant la gauche et la largeur. Le bas est calculé en additionnant le haut et la hauteur.

1. Les prédictions doivent être comparées entre elles et, si deux prédictions se chevauchent au-delà du seuil, l’une d’elles doit être supprimée. Le seuil de chevauchement est un pourcentage ; il faut donc le multiplier par l’aire de la plus petite boîte englobante pour vérifier que le chevauchement dépasse le pourcentage indiqué de cette boîte, et non le pourcentage indiqué de l’image entière. Commencez par supprimer le contenu de la `processPredictions` fonction.

1. Ajoutez le code suivant à la fonction vide `processPredictions` fonction :

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for (int i = 0; i < predictions.size(); ++i)
    {
        Rect prediction_1_rect = rectFromBoundingBox(predictions[i]);
        float prediction_1_area = area(prediction_1_rect);
        bool passed = true;

        for (int j = i + 1; j < predictions.size(); ++j)
        {
            Rect prediction_2_rect = rectFromBoundingBox(predictions[j]);
            float prediction_2_area = area(prediction_2_rect);

            float overlap = overlappingArea(prediction_1_rect, prediction_2_rect);
            float smallest_area = min(prediction_1_area, prediction_2_area);

            if (overlap > (overlap_threshold * smallest_area))
            {
                passed = false;
                break;
            }
        }

        if (passed)
        {
            passed_predictions.push_back(predictions[i]);
        }
    }
    ```

    Ce code déclare un vecteur pour stocker les prédictions qui ne se chevauchent pas. Il parcourt ensuite toutes les prédictions et crée un `Rect` à partir de la boîte englobante.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Ensuite, ajoutez le code suivant pour envoyer les détails des prédictions retenues au moniteur série :

    ```cpp
    for(JsonVariant prediction : passed_predictions)
    {
        String boundingBox = prediction["boundingBox"].as<String>();
        String tag = prediction["tagName"].as<String>();
        float probability = prediction["probability"].as<float>();

        char buff[32];
        sprintf(buff, "%s:\t%.2f%%\t%s", tag.c_str(), probability * 100.0, boundingBox.c_str());
        Serial.println(buff);
    }
    ```

    Ce code parcourt les prédictions retenues et affiche leurs détails sur le moniteur série.

1. En dessous, ajoutez du code pour afficher le nombre d’éléments comptés sur le moniteur série :

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Ces données pourraient ensuite être envoyées à un service IoT afin de signaler que les niveaux de stock sont bas.

1. Téléversez et exécutez votre code. Pointez la caméra vers des objets sur une étagère et appuyez sur le bouton C. Essayez de modifier la valeur `overlap_threshold` pour voir les prédictions ignorées.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%  {"left":0.395631,"top":0.215897,"width":0.180768,"height":0.359364}
    tomato paste:   35.87%  {"left":0.378554,"top":0.583012,"width":0.14824,"height":0.359382}
    tomato paste:   34.11%  {"left":0.699024,"top":0.592617,"width":0.124411,"height":0.350456}
    tomato paste:   35.16%  {"left":0.513006,"top":0.647853,"width":0.187472,"height":0.325817}
    Counted 4 stock items.
    ```

> 💁 Vous trouverez ce code dans le dossier [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Votre programme de comptage du stock fonctionne parfaitement!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->