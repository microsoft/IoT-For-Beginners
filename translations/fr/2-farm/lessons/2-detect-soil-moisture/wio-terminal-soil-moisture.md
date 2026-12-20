# Mesurer l’humidité du sol - Wio Terminal

Dans cette partie de la leçon, vous allez ajouter un capteur capacitif d’humidité du sol à votre Wio Terminal et en lire les valeurs.

## Matériel

Le Wio Terminal nécessite un capteur capacitif d’humidité du sol.

Le capteur que vous allez utiliser est un [capteur capacitif d’humidité du sol](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), qui mesure l’humidité du sol en détectant sa capacité, une propriété qui varie avec l’humidité du sol. À mesure que l’humidité du sol augmente, la tension diminue.

Il s’agit d’un capteur analogique, qui se connecte donc aux broches analogiques du Wio Terminal, en utilisant un convertisseur analogique-numérique intégré pour produire une valeur comprise entre 0 et 1 023.

### Connecter le capteur d’humidité du sol

Le capteur d’humidité du sol Grove peut être connecté au port analogique configurable/numérique du Wio Terminal.

#### Tâche - connecter le capteur d’humidité du sol

Connectez le capteur d’humidité du sol.

![Un capteur d’humidité du sol Grove](../../../../../translated_images/fr/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Insérez une extrémité d’un câble Grove dans la prise du capteur d’humidité du sol. Il ne peut être inséré que dans un seul sens.

1. Le Wio Terminal étant déconnecté de votre ordinateur ou de toute autre source d’alimentation, connectez l’autre extrémité du câble Grove à la prise Grove située à droite du Wio Terminal lorsque vous regardez l’écran. C’est la prise la plus éloignée du bouton d’alimentation.

![Le capteur d’humidité du sol Grove connecté à la prise de droite](../../../../../translated_images/fr/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Insérez le capteur d’humidité du sol dans la terre. Il comporte une « ligne de position maximale » : une ligne blanche qui traverse le capteur. Insérez le capteur jusqu’à cette ligne, sans la dépasser.

![Le capteur d’humidité du sol Grove dans la terre](../../../../../translated_images/fr/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Vous pouvez maintenant connecter le Wio Terminal à votre ordinateur.

## Programmer le capteur d’humidité du sol

Le Wio Terminal peut maintenant être programmé pour utiliser le capteur d’humidité du sol qui y est connecté.

### Tâche - programmer le capteur d’humidité du sol

Programmez l’appareil.

1. Créez un tout nouveau projet Wio Terminal avec PlatformIO. Nommez ce projet `soil-moisture-sensor`. `setup` fonction pour configurer le port série.

    > ⚠️ Vous pouvez consulter [les instructions de création d’un projet PlatformIO dans le projet 1, leçon 1, si nécessaire](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Il n’existe pas de bibliothèque pour ce capteur ; vous pouvez plutôt lire la broche analogique à l’aide de la fonction Arduino intégrée [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) . Commencez par configurer la broche analogique en entrée afin de pouvoir y lire des valeurs, en ajoutant ce qui suit à la `setup` fonction.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Cela définit la `A0` broche, la broche analogique/numérique combinée, comme broche d’entrée permettant de lire la tension.

1. Ajoutez ce qui suit à la `loop` fonction pour lire la tension sur cette broche :

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Sous ce code, ajoutez le code suivant pour afficher la valeur sur le port série :

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Enfin, ajoutez un délai de 10 secondes à la fin :

    ```cpp
    delay(10000);
    ```

1. Compilez et téléversez le code sur le Wio Terminal.

    > ⚠️ Vous pouvez consulter [les instructions de création d’un projet PlatformIO dans le projet 1, leçon 1, si nécessaire](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Une fois le code téléversé, vous pouvez surveiller l’humidité du sol à l’aide du moniteur série. Ajoutez de l’eau à la terre ou retirez le capteur, et observez la variation de la valeur.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    Dans l’exemple de sortie ci-dessus, vous pouvez voir la tension diminuer à mesure que l’eau est ajoutée.

> 💁 Vous trouverez ce code dans le dossier [de code/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Votre programme de capteur d’humidité du sol a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->