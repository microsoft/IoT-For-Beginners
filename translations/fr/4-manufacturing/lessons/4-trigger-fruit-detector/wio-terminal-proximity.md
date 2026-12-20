# Détecter la proximité - Wio Terminal

Dans cette partie de la leçon, vous allez ajouter un capteur de proximité à votre Wio Terminal et en lire la distance.

## Matériel

Le Wio Terminal nécessite un capteur de proximité.

Le capteur que vous allez utiliser est un [capteur de distance Grove à temps de vol](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Ce capteur utilise un module de télémétrie laser pour détecter les distances. Sa portée est de 10 mm à 2 000 mm (1 cm - 2 m), et il renvoie des valeurs assez précises dans cette plage, les distances supérieures à 1 000 mm étant indiquées comme 8 109 mm.

Le télémètre laser se trouve à l’arrière du capteur, du côté opposé à la prise Grove.

Il s’agit d’un capteur I<sup>2</sup>C.

### Connecter le capteur à temps de vol

Le capteur Grove à temps de vol peut être connecté au Wio Terminal.

#### Tâche - connecter le capteur à temps de vol

Connectez le capteur à temps de vol.

![Un capteur Grove à temps de vol](../../../../../translated_images/fr/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Insérez une extrémité d’un câble Grove dans la prise du capteur à temps de vol. Le câble ne peut être inséré que dans un seul sens.

1. Lorsque le Wio Terminal est déconnecté de votre ordinateur ou de toute autre alimentation, connectez l’autre extrémité du câble Grove à la prise Grove de gauche du Wio Terminal, lorsque vous regardez l’écran. Il s’agit de la prise la plus proche du bouton d’alimentation. Cette prise combine les interfaces numériques et I<sup>2</sup>C.

![Le capteur Grove à temps de vol connecté à la prise de gauche](../../../../../translated_images/fr/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Vous pouvez maintenant connecter le Wio Terminal à votre ordinateur.

## Programmer le capteur à temps de vol

Le Wio Terminal peut maintenant être programmé pour utiliser le capteur à temps de vol qui y est connecté.

### Tâche - programmer le capteur à temps de vol

1. Créez un nouveau projet Wio Terminal avec PlatformIO. Nommez ce projet `distance-sensor`. Ajoutez du code dans la `setup` fonction pour configurer le port série.

1. Ajoutez une dépendance de bibliothèque pour la bibliothèque du capteur de distance Seeed Grove à temps de vol au fichier de configuration du projet `platformio.ini` :

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. Dans `main.cpp`, ajoutez le code suivant après les directives include existantes pour déclarer une instance de la `Seeed_vl53l0x` classe permettant d’interagir avec le capteur à temps de vol :

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Ajoutez le code suivant à la fin de la `setup` fonction pour initialiser le capteur :

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Dans la `loop` fonction, lisez une valeur du capteur :

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Ce code initialise une structure de données pour y lire des données, puis la transmet à la méthode `PerformSingleRangingMeasurement` où elle sera remplie avec la mesure de distance.

1. En dessous, affichez la mesure de distance, puis attendez 1 seconde :

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Compilez, téléversez et exécutez ce code. Vous pourrez voir les mesures de distance dans le moniteur série. Placez des objets près du capteur pour voir la mesure de distance :

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Le télémètre se trouve à l’arrière du capteur ; veillez donc à utiliser le bon côté pour mesurer la distance.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/fr/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Vous trouverez ce code dans le dossier [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Votre programme de capteur de proximité a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->