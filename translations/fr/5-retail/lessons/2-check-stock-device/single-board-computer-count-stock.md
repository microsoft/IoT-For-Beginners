# Compter le stock depuis votre appareil IoT – matériel IoT virtuel et Raspberry Pi

Une combinaison des prédictions et de leurs boîtes englobantes peut servir à compter le stock dans une image

## Afficher les boîtes englobantes

Pour faciliter le débogage, vous pouvez non seulement afficher les boîtes englobantes, mais aussi les dessiner sur l’image enregistrée sur le disque lors de la capture.

### Tâche – afficher les boîtes englobantes

1. Vérifiez que le `stock-counter` projet est ouvert dans VS Code et que l’environnement virtuel est activé si vous utilisez un appareil IoT virtuel.

1. Modifiez l’ `print` instruction dans la `for` boucle comme suit afin d’afficher les boîtes englobantes dans la console :

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Exécutez l’application en pointant la caméra vers du stock sur une étagère. Les boîtes englobantes s’afficheront dans la console, avec les valeurs de gauche, du haut, de largeur et de hauteur comprises entre 0 et 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Tâche – dessiner les boîtes englobantes sur l’image

1. Le package Pip [Pillow](https://pypi.org/project/Pillow/) permet de dessiner sur des images. Installez-le à l’aide de la commande suivante :

    ```sh
    pip3 install pillow
    ```

    Si vous utilisez un appareil IoT virtuel, veillez à exécuter cette commande depuis l’environnement virtuel activé.

1. Ajoutez l’instruction d’importation suivante en haut du fichier `app.py` :

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Cela importe le code nécessaire pour modifier l’image.

1. Ajoutez le code suivant à la fin du fichier `app.py` :

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    Ce code ouvre l’image enregistrée précédemment afin de la modifier. Il parcourt ensuite les prédictions pour récupérer les boîtes englobantes et calcule la coordonnée en bas à droite à l’aide des valeurs des boîtes englobantes comprises entre 0 et 1. Ces valeurs sont ensuite converties en coordonnées de l’image en les multipliant par la dimension correspondante de l’image. Par exemple, si la valeur de gauche était de 0,5 dans une image de 600 pixels de largeur, elle serait convertie en 300 (0,5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Exécutez l’application en pointant la caméra vers du stock sur une étagère. Vous verrez le fichier `image.jpg` dans l’explorateur de VS Code, et vous pourrez le sélectionner pour voir les boîtes englobantes.

    ![4 boîtes de concentré de tomate, chacune entourée d’une boîte englobante](../../../../../translated_images/fr/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Compter le stock

Dans l’image ci-dessus, les boîtes englobantes se chevauchent légèrement. Si ce chevauchement était beaucoup plus important, les boîtes englobantes pourraient désigner le même objet. Pour compter correctement les objets, vous devez ignorer les boîtes qui présentent un chevauchement important.

### Tâche – compter le stock en ignorant les chevauchements

1. Le package Pip [Shapely](https://pypi.org/project/Shapely/) permet de calculer l’intersection. Si vous utilisez un Raspberry Pi, vous devrez d’abord installer une dépendance de bibliothèque :

    ```sh
    sudo apt install libgeos-dev
    ```

1. Installez le package Pip Shapely :

    ```sh
    pip3 install shapely
    ```

    Si vous utilisez un appareil IoT virtuel, veillez à exécuter cette commande depuis l’environnement virtuel activé.

1. Ajoutez l’instruction d’importation suivante en haut du fichier `app.py` :

    ```python
    from shapely.geometry import Polygon
    ```

    Cela importe le code nécessaire pour créer des polygones et calculer les chevauchements.

1. Ajoutez le code suivant au-dessus du code qui dessine les boîtes englobantes :

    ```python
    overlap_threshold = 0.20
    ```

    Cela définit le pourcentage de chevauchement autorisé avant que les boîtes englobantes ne soient considérées comme désignant le même objet. 0.20 correspond à un chevauchement de 20 %.

1. Pour calculer le chevauchement avec Shapely, les boîtes englobantes doivent être converties en polygones Shapely. Ajoutez la fonction suivante pour effectuer cette conversion :

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Cela crée un polygone à partir de la boîte englobante d’une prédiction.

1. La logique permettant de supprimer les objets qui se chevauchent consiste à comparer toutes les boîtes englobantes et à supprimer l’une des prédictions si une paire de prédictions comporte des boîtes englobantes dont le chevauchement dépasse le seuil. Pour comparer toutes les prédictions, vous comparez la prédiction 1 à la 2, à la 3, à la 4, etc., puis la 2 à la 3, à la 4, etc. Le code suivant effectue cette opération :

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    Le chevauchement est calculé à l’aide de la méthode de Shapely `Polygon.intersection` qui renvoie un polygone correspondant au chevauchement. L’aire est ensuite calculée à partir de ce polygone. Ce seuil de chevauchement n’est pas une valeur absolue, mais doit être exprimé en pourcentage de la boîte englobante. On détermine donc la plus petite boîte englobante, puis on utilise le seuil de chevauchement pour calculer l’aire maximale du chevauchement afin de ne pas dépasser le pourcentage seuil de la plus petite boîte englobante. Si le chevauchement dépasse cette valeur, la prédiction est marquée pour suppression.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Exécutez l’application en pointant la caméra vers du stock sur une étagère. Le résultat indiquera le nombre de boîtes englobantes sans chevauchement dépassant le seuil. Essayez de modifier la valeur `overlap_threshold` pour voir quelles prédictions sont ignorées.

> 💁 Vous trouverez ce code dans le dossier [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) ou [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Votre programme de comptage du stock a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->