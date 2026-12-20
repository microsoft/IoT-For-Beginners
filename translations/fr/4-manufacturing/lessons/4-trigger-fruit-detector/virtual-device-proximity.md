# Détecter la proximité - Matériel IoT virtuel

Dans cette partie de la leçon, vous allez ajouter un capteur de proximité à votre appareil IoT virtuel et en mesurer la distance.

## Matériel

L’appareil IoT virtuel utilisera un capteur de distance simulé.

Sur un appareil IoT physique, vous utiliseriez un capteur doté d’un module de télémétrie laser pour détecter la distance.

### Ajouter le capteur de distance à CounterFit

Pour utiliser un capteur de distance virtuel, vous devez en ajouter un à l’application CounterFit

#### Tâche - ajouter le capteur de distance à CounterFit

Ajoutez le capteur de distance à l’application CounterFit.

1. Ouvrez le `fruit-quality-detector` code dans VS Code et assurez-vous que l’environnement virtuel est activé.

1. Installez un package Pip supplémentaire pour installer un shim CounterFit capable de communiquer avec les capteurs de distance en simulant le [package Pip rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), un package Python qui interagit avec [un capteur de distance à temps de vol VL53L0X](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Assurez-vous de l’installer depuis un terminal où l’environnement virtuel est activé.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Assurez-vous que l’application web CounterFit est en cours d’exécution

1. Créez un capteur de distance :

    1. Dans la *boîte « Créer un capteur »* du volet *Capteurs* , ouvrez la liste déroulante de la *boîte « Type de capteur »* et sélectionnez *« Distance »*.

    1. Laissez les *unités* sur `Millimeter`

    1. Ce capteur est un capteur I<sup>2</sup>C, définissez donc l’adresse sur `0x29`. Si vous utilisiez un capteur VL53L0X physique, cette adresse serait codée en dur.

    1. Sélectionnez le **bouton « Ajouter »** pour créer le capteur de distance

    ![Paramètres du capteur de distance](../../../../../translated_images/fr/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Le capteur de distance sera créé et apparaîtra dans la liste des capteurs.

    ![Le capteur de distance créé](../../../../../translated_images/fr/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programmer le capteur de distance

L’appareil IoT virtuel peut maintenant être programmé pour utiliser le capteur de distance simulé.

### Tâche - programmer le capteur à temps de vol

1. Créez un nouveau fichier dans le `fruit-quality-detector` projet appelé `distance-sensor.py`.

    > 💁 Une façon simple de simuler plusieurs appareils IoT consiste à placer chacun d’eux dans un fichier Python différent, puis à les exécuter en même temps.

1. Démarrez une connexion à CounterFit avec le code suivant :

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Ajoutez le code suivant ci-dessous :

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Cela importe le shim de la bibliothèque du capteur pour le capteur à temps de vol VL53L0X.

1. Ajoutez le code suivant ci-dessous pour accéder au capteur :

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Ce code déclare un capteur de distance, puis démarre le capteur.

1. Enfin, ajoutez une boucle infinie pour lire les distances :

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Ce code attend qu’une valeur soit disponible à la lecture depuis le capteur, puis l’affiche dans la console.

1. Exécutez ce code.

    > 💁 N’oubliez pas que ce fichier s’appelle `distance-sensor.py`! Veillez à l’exécuter avec Python, et non avec `app.py`.

1. Vous verrez les mesures de distance apparaître dans la console. Modifiez la valeur dans CounterFit pour voir cette valeur changer, ou utilisez des valeurs aléatoires.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Vous trouverez ce code dans le dossier [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) dossier.

😀 Votre programme de capteur de proximité a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->