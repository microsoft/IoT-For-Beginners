# Détecter la proximité - Raspberry Pi

Dans cette partie de la leçon, vous allez ajouter un capteur de proximité à votre Raspberry Pi et en lire la distance.

## Matériel

Le Raspberry Pi a besoin d'un capteur de proximité.

Le capteur que vous allez utiliser est un [capteur de distance Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Ce capteur utilise un module de télémétrie laser pour détecter la distance. Sa portée va de 10 mm à 2 000 mm (1 cm - 2 m), et il indique les valeurs de cette plage avec une bonne précision, les distances supérieures à 1 000 mm étant indiquées comme 8 109 mm.

Le télémètre laser se trouve à l'arrière du capteur, du côté opposé à la prise Grove.

Il s'agit d'un capteur I<sup>2</sup>C.

### Connecter le capteur Time of Flight

Le capteur Grove Time of Flight peut être connecté au Raspberry Pi.

#### Tâche - connecter le capteur Time of Flight

Connectez le capteur Time of Flight.

![Un capteur Grove Time of Flight](../../../../../translated_images/fr/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Insérez une extrémité d'un câble Grove dans la prise du capteur Time of Flight. Il ne peut être inséré que dans un seul sens.

1. Lorsque le Raspberry Pi est éteint, connectez l'autre extrémité du câble Grove à l'une des prises I<sup>2</sup>C marquées **I<sup>2</sup>C** sur la carte Grove Base HAT fixée au Pi. Ces prises se trouvent sur la rangée du bas, à l'opposé des broches GPIO et à côté de l'emplacement pour le câble de la caméra.

![Le capteur Grove Time of Flight connecté à la prise I²C](../../../../../translated_images/fr/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Programmer le capteur Time of Flight

Le Raspberry Pi peut maintenant être programmé pour utiliser le capteur Time of Flight connecté.

### Tâche - programmer le capteur Time of Flight

Programmez l'appareil.

1. Allumez le Pi et attendez qu'il démarre.

1. Ouvrez le `fruit-quality-detector` code dans VS Code, soit directement sur le Pi, soit en vous connectant à l'aide de l'extension Remote SSH.

1. Installez le package Pip rpi-vl53l0x, un package Python qui interagit avec un capteur de distance Time of Flight VL53L0X. Installez-le à l'aide de cette commande pip

    ```sh
    pip install rpi-vl53l0x
    ```

1. Créez un nouveau fichier dans ce projet appelé `distance-sensor.py`.

    > 💁 Une façon simple de simuler plusieurs appareils IoT consiste à en exécuter chacun dans un fichier Python distinct, puis à les lancer en même temps.

1. Ajoutez le code suivant à ce fichier :

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Cela importe la bibliothèque du bus I<sup>2</sup>C de Grove, ainsi qu'une bibliothèque de capteurs pour le matériel du capteur principal intégré au capteur Grove Time of Flight.

1. Ajoutez ensuite le code suivant pour accéder au capteur :

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Ce code déclare un capteur de distance utilisant le bus I<sup>2</sup>C de Grove, puis démarre le capteur.

1. Enfin, ajoutez une boucle infinie pour lire les distances :

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Ce code attend qu'une valeur soit prête à être lue par le capteur, puis l'affiche dans la console.

1. Exécutez ce code.

    > 💁 N'oubliez pas que ce fichier s'appelle `distance-sensor.py`! Veillez à l'exécuter avec Python, et non avec `app.py`.

1. Vous verrez les mesures de distance apparaître dans la console. Placez des objets près du capteur pour voir la mesure de distance :

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Le télémètre se trouve à l'arrière du capteur ; veillez donc à utiliser le bon côté pour mesurer la distance.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/fr/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Vous trouverez ce code dans le dossier [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Le programme de votre capteur de proximité a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->