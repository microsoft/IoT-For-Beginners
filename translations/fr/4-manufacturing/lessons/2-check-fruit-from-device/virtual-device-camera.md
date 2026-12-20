# Capturer une image – Matériel IoT virtuel

Dans cette partie de la leçon, vous ajouterez un capteur de caméra à votre appareil IoT virtuel et lirez des images depuis celui-ci.

## Matériel

L’appareil IoT virtuel utilisera une caméra simulée qui envoie des images provenant de fichiers ou de votre webcam.

### Ajouter la caméra à CounterFit

Pour utiliser une caméra virtuelle, vous devez en ajouter une à l’application CounterFit

#### Tâche – ajouter la caméra à CounterFit

Ajoutez la caméra à l’application CounterFit.

1. Créez une nouvelle application Python sur votre ordinateur dans un dossier nommé `fruit-quality-detector` avec un seul fichier nommé `app.py` et un environnement virtuel Python, puis ajoutez les packages pip CounterFit.

    > ⚠️ Vous pouvez consulter [les instructions de création et de configuration d’un projet Python CounterFit dans la leçon 1, si nécessaire](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installez un package Pip supplémentaire pour installer un shim CounterFit capable de communiquer avec les capteurs de caméra en simulant une partie du [package Pip Picamera](https://pypi.org/project/picamera/). Assurez-vous de l’installer depuis un terminal où l’environnement virtuel est activé.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Assurez-vous que l’application web CounterFit est en cours d’exécution

1. Créez une caméra :

    1. Dans la *boîte Créer un capteur* du volet *Capteurs* , déroulez la boîte *Type de capteur* et sélectionnez *Caméra*.

    1. Définissez le *Nom* sur `Picamera`

    1. Sélectionnez le bouton **Ajouter** pour créer la caméra

    ![Paramètres de la caméra](../../../../../translated_images/fr/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    La caméra sera créée et apparaîtra dans la liste des capteurs.

    ![La caméra créée](../../../../../translated_images/fr/counterfit-camera.001ec52194c8ee5d.webp)

## Programmer la caméra

L’appareil IoT virtuel peut maintenant être programmé pour utiliser la caméra virtuelle.

### Tâche – programmer la caméra

Programmez l’appareil.

1. Assurez-vous que l’application `fruit-quality-detector` est ouverte dans VS Code

1. Ouvrez le `app.py` fichier

1. Ajoutez le code suivant en haut de `app.py` pour connecter l’application à CounterFit :

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Ajoutez le code suivant à votre `app.py` fichier :

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Ce code importe certaines bibliothèques nécessaires, notamment la `PiCamera` classe de la bibliothèque counterfit_shims_picamera .

1. Ajoutez le code suivant ci-dessous pour initialiser la caméra :

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Ce code crée un objet PiCamera et définit la résolution sur 640x480. Bien que des résolutions supérieures soient prises en charge, le classificateur d’images fonctionne avec des images beaucoup plus petites (227x227) il n’est donc pas nécessaire de capturer et d’envoyer des images plus grandes.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Ajoutez le code suivant ci-dessous pour capturer l’image sous forme de données binaires :

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Ce code crée un `BytesIO` objet pour stocker des données binaires. L’image est lue depuis la caméra sous forme de fichier JPEG et stockée dans cet objet. Cet objet possède un indicateur de position qui permet de savoir où il se trouve dans les données, afin que d’autres données puissent être écrites à la fin si nécessaire. La ligne `image.seek(0)` déplace donc cette position au début afin que toutes les données puissent être lues ultérieurement.

1. Ci-dessous, ajoutez ce qui suit pour enregistrer l’image dans un fichier :

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Ce code ouvre un fichier nommé `image.jpg` en écriture, puis lit toutes les données de l’objet `BytesIO` et les écrit dans le fichier.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Configurez l’image que la caméra de CounterFit va capturer. Vous pouvez soit définir la *Source* sur *Fichier*, puis téléverser un fichier image, soit définir la *Source* sur *Webcam*, et les images seront capturées avec votre webcam. Veillez à sélectionner le bouton **Définir** après avoir sélectionné une image ou votre webcam.

    ![CounterFit avec un fichier défini comme source de l’image et une webcam configurée affichant l’aperçu d’une personne tenant une banane](../../../../../translated_images/fr/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Une image sera capturée et enregistrée sous `image.jpg` dans le dossier actuel. Vous verrez ce fichier dans l’explorateur VS Code. Sélectionnez le fichier pour afficher l’image. Si elle doit être pivotée, modifiez la ligne `camera.rotation = 0` selon les besoins et prenez une autre photo.

> 💁 Vous trouverez ce code dans le dossier [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Votre programme de caméra a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->