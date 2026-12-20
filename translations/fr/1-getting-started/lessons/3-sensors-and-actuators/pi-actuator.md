# Créer une veilleuse - Raspberry Pi

Dans cette partie de la leçon, vous allez ajouter une LED à votre Raspberry Pi et l'utiliser pour créer une veilleuse.

## Matériel

La veilleuse a maintenant besoin d'un actionneur.

L'actionneur est une **LED**, diode [diode électroluminescente](https://wikipedia.org/wiki/Light-emitting_diode) qui émet de la lumière lorsque le courant la traverse. Il s'agit d'un actionneur numérique qui a 2 états : allumé et éteint. Envoyer la valeur 1 allume la LED, et envoyer 0 l'éteint. La LED est un actionneur Grove externe qui doit être connecté au Grove Base Hat du Raspberry Pi.

La logique de la veilleuse en pseudo-code est la suivante :

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Connecter la LED

La LED Grove se présente sous la forme d'un module avec plusieurs LED au choix, ce qui vous permet de sélectionner la couleur.

#### Tâche - connecter la LED

Connectez la LED.

![Une LED Grove](../../../../../translated_images/fr/grove-led.6c853be93f473cf2.webp)

1. Choisissez votre LED préférée et insérez ses pattes dans les deux trous du module LED.

    Les LED sont des diodes électroluminescentes, et les diodes sont des composants électroniques qui ne laissent passer le courant que dans un seul sens. Cela signifie que la LED doit être connectée dans le bon sens, sinon elle ne fonctionnera pas.

    L'une des pattes de la LED est la broche positive, l'autre est la broche négative. La LED n'est pas parfaitement ronde et est légèrement aplatie d'un côté. Le côté légèrement aplati correspond à la broche négative. Lorsque vous connectez la LED au module, veillez à ce que la broche du côté arrondi soit connectée à la prise marquée **+** sur le bord extérieur du module, et que le côté aplati soit connecté à la prise plus proche du centre du module.

1. Le module LED possède un bouton rotatif qui permet de régler la luminosité. Pour commencer, réglez-la au maximum en tournant le bouton dans le sens inverse des aiguilles d'une montre jusqu'à la butée, à l'aide d'un petit tournevis cruciforme.

1. Insérez une extrémité d'un câble Grove dans la prise du module LED. Il ne peut être inséré que dans un seul sens.

1. Lorsque le Raspberry Pi est éteint, connectez l'autre extrémité du câble Grove à la prise numérique marquée **D5** sur le Grove Base Hat fixé au Pi. Cette prise est la deuxième en partant de la gauche, sur la rangée de prises située à côté des broches GPIO.

![La LED Grove connectée à la prise D5](../../../../../translated_images/fr/pi-led.97f1d474981dc35d.webp)

## Programmer la veilleuse

Vous pouvez maintenant programmer la veilleuse à l'aide du capteur de luminosité Grove et de la LED Grove.

### Tâche - programmer la veilleuse

Programmez la veilleuse.

1. Mettez le Pi sous tension et attendez qu'il démarre.

1. Ouvrez dans VS Code le projet de veilleuse que vous avez créé dans la partie précédente de ce devoir, soit directement sur le Pi, soit en vous y connectant à l'aide de l'extension Remote SSH.

1. Ajoutez le code suivant dans le `app.py` pour importer une bibliothèque nécessaire. Cette ligne doit être ajoutée en haut, sous les autres `import` lignes.

    ```python
    from grove.grove_led import GroveLed
    ```

    L'instruction `from grove.grove_led import GroveLed` importe la bibliothèque `GroveLed` des bibliothèques Python Grove. Cette bibliothèque contient du code permettant d'interagir avec une LED Grove.

1. Ajoutez le code suivant après la `light_sensor` déclaration pour créer une instance de la classe qui gère la LED :

    ```python
    led = GroveLed(5)
    ```

    La ligne `led = GroveLed(5)` crée une instance de la `GroveLed` classe connectée à la broche **D5** - la broche Grove numérique à laquelle la LED est connectée.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Ajoutez une vérification dans la `while` boucle, avant le `time.sleep` pour vérifier le niveau de luminosité et allumer ou éteindre la LED :

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Ce code vérifie la valeur de `light` . Si cette valeur est inférieure à 300, il appelle la méthode `on` de la classe `GroveLed` qui envoie la valeur numérique 1 à la LED pour l'allumer. Si la valeur de luminosité est supérieure ou égale à 300, il appelle la méthode `off` pour envoyer la valeur numérique 0 à la LED et l'éteindre.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Dans le terminal de VS Code, exécutez la commande suivante pour lancer votre application Python :

    ```sh
    python3 app.py
    ```

    Les valeurs de luminosité s'afficheront dans la console.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Couvrez puis découvrez le capteur de luminosité. Observez que la LED s'allume lorsque le niveau de luminosité est inférieur ou égal à 300, puis s'éteint lorsque le niveau de luminosité est supérieur à 300.

    > 💁 Si la LED ne s'allume pas, vérifiez qu'elle est connectée dans le bon sens et que le bouton rotatif est réglé au maximum.

![La LED connectée au Pi s'allume et s'éteint lorsque le niveau de luminosité change](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Vous trouverez ce code dans le dossier [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 Votre programme de veilleuse a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->