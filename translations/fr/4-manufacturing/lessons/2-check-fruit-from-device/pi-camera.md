# Capturer une image - Raspberry Pi

Dans cette partie de la leçon, vous allez ajouter un capteur de caméra à votre Raspberry Pi et en lire les images.

## Matériel

Le Raspberry Pi a besoin d’une caméra.

La caméra que vous allez utiliser est une [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Cette caméra est conçue pour fonctionner avec le Raspberry Pi et se connecte à un connecteur dédié sur le Pi.

> 💁 Cette caméra utilise le [Camera Serial Interface, un protocole de la Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), connu sous le nom de MIPI-CSI. Il s’agit d’un protocole dédié à l’envoi d’images

## Connecter la caméra

La caméra peut être connectée au Raspberry Pi à l’aide d’un câble ruban.

### Tâche - connecter la caméra

![Une caméra Raspberry Pi](../../../../../translated_images/fr/pi-camera-module.4278753c31bd6e75.webp)

1. Éteignez le Pi.

1. Connectez à la caméra le câble ruban fourni avec celle-ci. Pour ce faire, tirez doucement sur le clip en plastique noir du support afin de le faire légèrement sortir, puis faites glisser le câble dans la prise, avec le côté bleu tourné à l’opposé de l’objectif et les bandes de broches métalliques tournées vers l’objectif. Une fois le câble inséré jusqu’au bout, remettez le clip en plastique noir en place.

    Vous trouverez une animation montrant comment ouvrir le clip et insérer le câble dans la documentation [Raspberry Pi Getting Started with the Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Le câble ruban inséré dans le module caméra](../../../../../translated_images/fr/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Retirez le Grove Base Hat du Pi.

1. Faites passer le câble ruban dans la fente pour caméra du Grove Base Hat. Assurez-vous que le côté bleu du câble est orienté vers les ports analogiques portant les étiquettes **A0**, **A1** etc.

    ![Le câble ruban passant à travers le Grove Base Hat](../../../../../translated_images/fr/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Insérez le câble ruban dans le port de la caméra du Pi. Une fois encore, tirez le clip en plastique noir vers le haut, insérez le câble, puis repoussez le clip. Le côté bleu du câble doit être orienté vers les ports USB et Ethernet.

    ![Le câble ruban connecté à la prise de la caméra sur le Pi](../../../../../translated_images/fr/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Remettez le Grove Base Hat en place

## Programmer la caméra

Vous pouvez maintenant programmer le Raspberry Pi pour utiliser la caméra à l’aide de la bibliothèque Python [PiCamera](https://pypi.org/project/picamera/) .

### Tâche - activer le mode caméra hérité

Malheureusement, avec la sortie de Raspberry Pi OS Bullseye, le logiciel de caméra fourni avec le système d’exploitation a changé, ce qui signifie que PiCamera ne fonctionne plus par défaut. Un remplacement est en cours de développement, appelé PiCamera2, mais il n’est pas encore prêt à être utilisé.

Pour l’instant, vous pouvez passer votre Pi en mode caméra hérité afin de permettre à PiCamera de fonctionner. La prise de la caméra est également désactivée par défaut, mais l’activation de l’ancien logiciel de caméra active automatiquement la prise.

1. Allumez le Pi et attendez qu’il démarre.

1. Lancez VS Code, directement sur le Pi ou en vous y connectant avec l’extension Remote SSH.

1. Exécutez les commandes suivantes dans votre terminal :

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Cette opération modifiera un paramètre pour activer l’ancien logiciel de caméra, puis redémarrera le Pi afin que le changement soit pris en compte.

1. Attendez que le Pi redémarre, puis relancez VS Code.

### Tâche - programmer la caméra

Programmez l’appareil.

1. Dans le terminal, créez un nouveau dossier dans le `pi` répertoire personnel de l’utilisateur, nommé `fruit-quality-detector`. Créez un fichier dans ce dossier nommé `app.py`.

1. Ouvrez ce dossier dans VS Code

1. Pour interagir avec la caméra, vous pouvez utiliser la bibliothèque Python PiCamera. Installez le paquet Pip correspondant avec la commande suivante :

    ```sh
    pip3 install picamera
    ```

1. Ajoutez le code suivant à votre `app.py` fichier :

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Ce code importe certaines bibliothèques nécessaires, notamment la bibliothèque `PiCamera` .

1. Ajoutez le code suivant ci-dessous pour initialiser la caméra :

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Ce code crée un objet PiCamera et définit la résolution sur 640x480. Bien que des résolutions supérieures soient prises en charge (jusqu’à 3280x2464), le classificateur d’images fonctionne avec des images beaucoup plus petites, de (227x227) ; il n’est donc pas nécessaire de capturer et d’envoyer des images plus grandes.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/fr/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    La caméra met quelques secondes à démarrer, d’où le `time.sleep(2)`

1. Ajoutez le code suivant ci-dessous pour capturer l’image sous forme de données binaires :

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Ce code crée un objet `BytesIO` pour stocker les données binaires. L’image est lue depuis la caméra sous forme de fichier JPEG et stockée dans cet objet. Cet objet possède un indicateur de position qui permet de savoir où l’on se trouve dans les données afin que d’autres données puissent être ajoutées à la fin si nécessaire. La ligne `image.seek(0)` ramène cette position au début afin que toutes les données puissent être lues plus tard.

1. Ajoutez ensuite le code suivant pour enregistrer l’image dans un fichier :

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Ce code ouvre un fichier nommé `image.jpg` en écriture, puis lit toutes les données de l’objet `BytesIO` et les écrit dans le fichier.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Pointez la caméra vers quelque chose et exécutez ce code.

1. Une image sera capturée et enregistrée sous le nom `image.jpg` dans le dossier actuel. Vous verrez ce fichier dans l’explorateur de VS Code. Sélectionnez le fichier pour afficher l’image. Si elle doit être pivotée, modifiez la ligne `camera.rotation = 0` si nécessaire et prenez une autre photo.

> 💁 Vous trouverez ce code dans le dossier [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Votre programme de caméra a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->