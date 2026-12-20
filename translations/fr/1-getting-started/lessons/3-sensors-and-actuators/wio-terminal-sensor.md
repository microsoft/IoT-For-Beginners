# Ajouter un capteur - Wio Terminal

Dans cette partie de la leçon, vous utiliserez le capteur de lumière de votre Wio Terminal.

## Matériel

Le capteur utilisé dans cette leçon est un **capteur de lumière** qui utilise une [photodiode](https://wikipedia.org/wiki/Photodiode) pour convertir la lumière en signal électrique. Il s'agit d'un capteur analogique qui envoie une valeur entière comprise entre 0 et 1 023 indiquant une quantité relative de lumière, sans correspondre à aucune unité de mesure standard telle que [lux](https://wikipedia.org/wiki/Lux).

Le capteur de lumière est intégré au Wio Terminal et est visible à travers la fenêtre en plastique transparent à l'arrière.

![Le capteur de lumière à l'arrière du Wio Terminal](../../../../../translated_images/fr/wio-light-sensor.b1f529f3c95f5165.webp)

## Programmer le capteur de lumière

L'appareil peut maintenant être programmé pour utiliser le capteur de lumière intégré.

### Tâche

Programmez l'appareil.

1. Ouvrez dans VS Code le projet de veilleuse que vous avez créé dans la partie précédente de cette activité

1. Ajoutez la ligne suivante en bas de la `setup` fonction :

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Cette ligne configure les broches utilisées pour communiquer avec le matériel du capteur.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Supprimez le contenu de la `loop` fonction.

1. Ajoutez le code suivant à la `loop` fonction désormais vide.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Ce code lit une valeur analogique depuis la `WIO_LIGHT` broche. Il lit une valeur comprise entre 0 et 1 023 provenant du capteur de lumière intégré. Cette valeur est ensuite envoyée au port série afin que vous puissiez la lire dans le moniteur série pendant l'exécution de ce code. `Serial.print` écrit le texte sans saut de ligne à la fin : chaque ligne commencera donc par `Light value:` et se terminera par la valeur réelle de luminosité.

1. Ajoutez un court délai d'une seconde (1 000 ms) à la fin de la `loop` car il n'est pas nécessaire de vérifier les niveaux de luminosité en continu. Un délai réduit la consommation électrique de l'appareil.

    ```cpp
    delay(1000);
    ```

1. Reconnectez le Wio Terminal à votre ordinateur et téléversez le nouveau code comme précédemment.

1. Connectez le moniteur série. Les valeurs de luminosité s'afficheront dans le terminal. Couvrez puis découvrez le capteur de lumière à l'arrière du Wio Terminal : les valeurs changeront.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 Vous trouverez ce code dans le dossier [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 L'ajout d'un capteur à votre programme de veilleuse a réussi!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->