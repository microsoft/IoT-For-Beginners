# Classer une image - Matériel IoT virtuel et Raspberry Pi

Dans cette partie de la leçon, vous allez envoyer l’image capturée par la caméra au service Custom Vision pour la classer.

## Envoyer des images à Custom Vision

Le service Custom Vision dispose d’un SDK Python que vous pouvez utiliser pour classer des images.

### Tâche - envoyer des images à Custom Vision

1. Ouvrez le `fruit-quality-detector` dans VS Code. Si vous utilisez un appareil IoT virtuel, assurez-vous que l’environnement virtuel est actif dans le terminal.

1. Le SDK Python permettant d’envoyer des images à Custom Vision est disponible sous forme de paquet Pip. Installez-le avec la commande suivante :

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Ajoutez les instructions d’importation suivantes en haut du fichier `app.py` :

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Cela importe certains modules des bibliothèques Custom Vision : l’un pour s’authentifier avec la clé de prédiction et l’autre pour fournir une classe de client de prédiction qui peut appeler Custom Vision.

1. Ajoutez le code suivant à la fin du fichier :

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Remplacez `<prediction_url>` par l’URL que vous avez copiée dans la boîte de dialogue « *URL de prédiction* » plus tôt dans cette leçon. Remplacez `<prediction key>` par la clé de prédiction que vous avez copiée dans la même boîte de dialogue.

1. L’URL de prédiction fournie par la boîte de dialogue *URL de prédiction* est conçue pour être utilisée lors de l’appel direct du point de terminaison REST. Le SDK Python utilise différentes parties de l’URL à différents endroits. Ajoutez le code suivant pour séparer cette URL en ses différentes parties :

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Cela divise l’URL et extrait le point de terminaison de `https://<location>.api.cognitive.microsoft.com`, l’ID du projet et le nom de l’itération publiée.

1. Créez un objet prédicteur pour effectuer la prédiction à l’aide du code suivant :

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Les `prediction_credentials` encapsulent la clé de prédiction. Ils servent ensuite à créer un objet client de prédiction pointant vers le point de terminaison.

1. Envoyez l’image à Custom Vision à l’aide du code suivant :

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Cela rembobine l’image jusqu’au début, puis l’envoie au client de prédiction.

1. Enfin, affichez les résultats à l’aide du code suivant :

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Cela parcourt toutes les prédictions renvoyées et les affiche dans le terminal. Les probabilités renvoyées sont des nombres à virgule flottante compris entre 0 et 1 : 0 correspond à 0 % de chances que l’image corresponde à l’étiquette, et 1 à 100 % de chances.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Exécutez votre code en orientant votre caméra vers des fruits, un jeu d’images approprié ou des fruits visibles par votre webcam si vous utilisez du matériel IoT virtuel. Le résultat s’affichera dans la console :

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Vous pourrez voir l’image capturée, ainsi que ces valeurs dans l’onglet **Prédictions** de Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/fr/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Vous trouverez ce code dans le dossier [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) ou [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Votre programme de classification de la qualité des fruits a fonctionné avec succès!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->