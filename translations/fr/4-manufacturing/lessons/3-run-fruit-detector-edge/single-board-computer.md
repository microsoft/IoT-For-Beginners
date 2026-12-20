# Classer une image à l’aide d’un classificateur d’images basé sur IoT Edge - Matériel IoT virtuel et Raspberry Pi

Dans cette partie de la leçon, vous utiliserez le classificateur d’images exécuté sur l’appareil IoT Edge.

## Utiliser le classificateur IoT Edge

L’appareil IoT peut être redirigé pour utiliser le classificateur d’images IoT Edge. L’URL du classificateur d’images est `http://<IP address or name>/image`, en remplaçant `<IP address or name>` par l’adresse IP ou le nom d’hôte de l’ordinateur exécutant IoT Edge.

La bibliothèque Python pour Custom Vision ne fonctionne qu’avec des modèles hébergés dans le cloud, et non avec des modèles hébergés sur IoT Edge. Vous devrez donc utiliser l’API REST pour appeler le classificateur.

### Tâche - utiliser le classificateur IoT Edge

1. Ouvrez le `fruit-quality-detector` projet dans VS Code s’il n’est pas déjà ouvert. Si vous utilisez un appareil IoT virtuel, assurez-vous que l’environnement virtuel est activé.

1. Ouvrez le `app.py` fichier, puis supprimez les instructions d’importation de `azure.cognitiveservices.vision.customvision.prediction` et `msrest.authentication`.

1. Ajoutez l’importation suivante en haut du fichier :

    ```python
    import requests
    ```

1. Supprimez tout le code après l’enregistrement de l’image dans un fichier, à partir de `image_file.write(image.read())` jusqu’à la fin du fichier.

1. Ajoutez le code suivant à la fin du fichier :

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Remplacez `<URL>` par l’URL de votre classificateur.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Exécutez votre code en pointant votre caméra vers des fruits, un ensemble d’images approprié ou des fruits visibles par votre webcam si vous utilisez du matériel IoT virtuel. Les résultats s’afficheront dans la console :

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> Vous trouverez ce code dans le dossier [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) ou [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) dossier.

😀 Votre programme de classification de la qualité des fruits a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->