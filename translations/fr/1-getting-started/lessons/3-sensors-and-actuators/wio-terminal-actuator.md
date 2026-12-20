# Créer une veilleuse - Wio Terminal

Dans cette partie de la leçon, vous allez ajouter une LED à votre Wio Terminal et l’utiliser pour créer une veilleuse.

## Matériel

La veilleuse a maintenant besoin d’un actionneur.

L’actionneur est une **LED**, une [diode électroluminescente](https://wikipedia.org/wiki/Light-emitting_diode) qui émet de la lumière lorsque le courant la traverse. Il s’agit d’un actionneur numérique qui possède 2 états : allumé et éteint. L’envoi de la valeur 1 allume la LED, et celui de la valeur 0 l’éteint. Il s’agit d’un actionneur Grove externe qui doit être connecté au Wio Terminal.

La logique de la veilleuse en pseudo-code est la suivante :

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Connecter la LED

La LED Grove se présente sous la forme d’un module avec plusieurs LED au choix, ce qui vous permet de choisir la couleur.

#### Tâche - connecter la LED

Connectez la LED.

![Une LED Grove](../../../../../translated_images/fr/grove-led.6c853be93f473cf2.webp)

1. Choisissez votre LED préférée et insérez ses pattes dans les deux trous du module LED.

    Les LED sont des diodes électroluminescentes, et les diodes sont des composants électroniques qui ne peuvent laisser passer le courant que dans un seul sens. Cela signifie que la LED doit être connectée dans le bon sens, sinon elle ne fonctionnera pas.

    L’une des pattes de la LED est la broche positive, l’autre est la broche négative. La LED n’est pas parfaitement ronde et est légèrement plus plate d’un côté. Le côté légèrement plus plat correspond à la broche négative. Lorsque vous connectez la LED au module, assurez-vous que la patte du côté arrondi est connectée à la prise marquée **+** à l’extérieur du module, et que le côté plus plat est connecté à la prise la plus proche du milieu du module.

1. Le module LED possède un bouton rotatif qui vous permet de régler la luminosité. Pour commencer, réglez-la au maximum en tournant le bouton dans le sens inverse des aiguilles d’une montre jusqu’à la butée, à l’aide d’un petit tournevis cruciforme.

1. Insérez une extrémité d’un câble Grove dans la prise du module LED. Il ne peut être inséré que dans un seul sens.

1. Après avoir déconnecté le Wio Terminal de votre ordinateur ou de toute autre source d’alimentation, connectez l’autre extrémité du câble Grove à la prise Grove située à droite du Wio Terminal lorsque vous regardez l’écran. Il s’agit de la prise la plus éloignée du bouton d’alimentation.

    > 💁 La prise Grove de droite peut être utilisée avec des capteurs et des actionneurs analogiques ou numériques. La prise de gauche est réservée aux capteurs et actionneurs I<sup>2</sup>C et numériques. I<sup>2</sup>C sera abordé dans une prochaine leçon.

![La LED Grove connectée à la prise de droite](../../../../../translated_images/fr/wio-led.265a1897e72d7f21.webp)

## Programmer la veilleuse

La veilleuse peut maintenant être programmée à l’aide du capteur de luminosité intégré et de la LED Grove.

### Tâche - programmer la veilleuse

Programmez la veilleuse.

1. Ouvrez dans VS Code le projet de veilleuse que vous avez créé dans la partie précédente de ce devoir.

1. Ajoutez la ligne suivante à la fin de la fonction `setup` :

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Cette ligne configure la broche utilisée pour communiquer avec la LED via le port Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Ajoutez le code suivant immédiatement avant `delay` dans la fonction loop :

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Ce code vérifie la valeur de `light` . Si celle-ci est inférieure à 300, il envoie une valeur `HIGH` à la broche numérique `D0` . Cette valeur `HIGH` est égale à 1 et allume la LED. Si la luminosité est supérieure ou égale à 300, une valeur `LOW` égale à 0 est envoyée à la broche, ce qui éteint la LED.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Reconnectez le Wio Terminal à votre ordinateur et téléversez le nouveau code comme précédemment.

1. Connectez le Moniteur série. Les valeurs de luminosité s’afficheront dans le terminal.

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

1. Couvrez puis découvrez le capteur de luminosité. Remarquez que la LED s’allume lorsque le niveau de luminosité est inférieur ou égal à 300 et s’éteint lorsque le niveau dépasse 300.

![La LED connectée au Wio s’allume et s’éteint en fonction du niveau de luminosité](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Vous trouverez ce code dans le dossier [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Votre programme de veilleuse a fonctionné avec succès!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->