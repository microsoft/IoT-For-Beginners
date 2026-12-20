# Construire une veilleuse - Raspberry Pi

Dans cette partie de la leçon, vous allez ajouter un capteur de lumière à votre Raspberry Pi.

## Matériel

Le capteur utilisé dans cette leçon est un **capteur de lumière** qui utilise une [photodiode](https://wikipedia.org/wiki/Photodiode) pour convertir la lumière en signal électrique. Il s’agit d’un capteur analogique qui envoie une valeur entière comprise entre 0 et 1 000, indiquant une quantité relative de lumière, sans correspondre à une unité de mesure standard telle que le [lux](https://wikipedia.org/wiki/Lux).

Le capteur de lumière est un capteur Grove externe et doit être connecté au Grove Base Hat du Raspberry Pi.

### Connecter le capteur de lumière

Le capteur de lumière Grove utilisé pour détecter les niveaux de luminosité doit être connecté au Raspberry Pi.

#### Tâche - connecter le capteur de lumière

Connecter le capteur de lumière

![Un capteur de lumière Grove](../../../../../translated_images/fr/grove-light-sensor.b8127b7c434e632d.webp)

1. Insérez une extrémité d’un câble Grove dans la prise du module du capteur de lumière. Il ne peut être inséré que dans un seul sens.

1. Le Raspberry Pi étant éteint, connectez l’autre extrémité du câble Grove à la prise analogique marquée **A0** sur le Grove Base Hat fixé au Pi. Cette prise est la deuxième en partant de la droite, sur la rangée de prises située à côté des broches GPIO.

![Le capteur de lumière Grove connecté à la prise A0](../../../../../translated_images/fr/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Programmer le capteur de lumière

L’appareil peut maintenant être programmé à l’aide du capteur de lumière Grove.

### Tâche - programmer le capteur de lumière

Programmez l’appareil.

1. Allumez le Pi et attendez qu’il démarre.

1. Ouvrez dans VS Code le projet de veilleuse que vous avez créé dans la partie précédente de ce devoir, soit directement sur le Pi, soit en vous y connectant à l’aide de l’extension Remote SSH.

1. Ouvrez le `app.py` fichier et supprimez-en tout le code

1. Ajoutez le code suivant au `app.py` fichier pour importer certaines bibliothèques requises :

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    L’ `import time` est une instruction qui importe le `time` module qui sera utilisé plus loin dans ce devoir.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Ajoutez le code suivant après le code ci-dessus pour créer une instance de la classe qui gère le capteur de lumière :

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    La ligne `light_sensor = GroveLightSensor(0)` crée une instance de la `GroveLightSensor` classe en la connectant à la broche **A0** - la broche Grove analogique à laquelle le capteur de lumière est connecté.

1. Ajoutez une boucle infinie après le code ci-dessus pour interroger la valeur du capteur de lumière et l’afficher dans la console :

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Cela lira le niveau de luminosité actuel sur une échelle de 0 à 1 023 à l’aide de la `light` propriété de la `GroveLightSensor` classe. Cette propriété lit la valeur analogique de la broche. Cette valeur est ensuite affichée dans la console.

1. Ajoutez une courte pause d’une seconde à la fin de l’ `loop` car il n’est pas nécessaire de vérifier les niveaux de luminosité en continu. Une pause réduit la consommation électrique de l’appareil.

    ```python
    time.sleep(1)
    ```

1. Dans le terminal de VS Code, exécutez la commande suivante pour lancer votre application Python :

    ```sh
    python3 app.py
    ```

    Les valeurs de luminosité s’afficheront dans la console. Couvrez puis découvrez le capteur de lumière : les valeurs changeront.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Vous trouverez ce code dans le dossier [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 L’ajout d’un capteur à votre programme de veilleuse a été une réussite!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->