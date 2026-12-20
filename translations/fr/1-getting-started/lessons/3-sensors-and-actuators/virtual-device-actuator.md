# Créer une veilleuse - Matériel IoT virtuel

Dans cette partie de la leçon, vous ajouterez une LED à votre appareil IoT virtuel et l’utiliserez pour créer une veilleuse.

## Matériel virtuel

La veilleuse nécessite un actionneur, créé dans l’application CounterFit.

L’actionneur est une **LED**. Dans un appareil IoT physique, il s’agirait d’une [diode électroluminescente](https://wikipedia.org/wiki/Light-emitting_diode) qui émet de la lumière lorsque le courant la traverse. Il s’agit d’un actionneur numérique qui possède 2 états : allumé et éteint. L’envoi de la valeur 1 allume la LED, et la valeur 0 l’éteint.

La logique de la veilleuse en pseudo-code est la suivante :

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Ajouter l’actionneur à CounterFit

Pour utiliser une LED virtuelle, vous devez l’ajouter à l’application CounterFit

#### Tâche - ajouter l’actionneur à CounterFit

Ajoutez la LED à l’application CounterFit.

1. Assurez-vous que l’application web CounterFit est en cours d’exécution depuis la partie précédente de ce devoir. Si ce n’est pas le cas, démarrez-la et ajoutez à nouveau le capteur de lumière.

1. Créer une LED :

    1. Dans la zone *Créer un actionneur* de la section *Actionneur* , ouvrez la liste déroulante de la zone *Type d’actionneur* et sélectionnez *LED*.

    1. Réglez la *Broche* sur *5*

    1. Sélectionnez le bouton **Ajouter** pour créer la LED sur la broche 5

    ![Paramètres de la LED](../../../../../translated_images/fr/counterfit-create-led.ba9db1c9b8c622a6.webp)

    La LED sera créée et apparaîtra dans la liste des actionneurs.

    ![La LED créée](../../../../../translated_images/fr/counterfit-led.c0ab02de6d256ad8.webp)

    Une fois la LED créée, vous pouvez en modifier la couleur à l’aide du *sélecteur de* couleur. Sélectionnez le bouton **Définir** pour modifier la couleur après l’avoir sélectionnée.

### Programmer la veilleuse

La veilleuse peut maintenant être programmée à l’aide du capteur de lumière et de la LED de CounterFit.

#### Tâche - programmer la veilleuse

Programmez la veilleuse.

1. Ouvrez dans VS Code le projet de veilleuse que vous avez créé dans la partie précédente de ce devoir. Si nécessaire, fermez puis recréez le terminal pour vous assurer qu’il utilise l’environnement virtuel.

1. Ouvrez le `app.py` fichier

1. Ajoutez le code suivant au `app.py` fichier pour importer une bibliothèque requise. Ce code doit être ajouté en haut, sous les autres `import` lignes.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    L’instruction `from counterfit_shims_grove.grove_led import GroveLed` importe le `GroveLed` depuis les bibliothèques Python CounterFit Grove shim. Cette bibliothèque contient du code permettant d’interagir avec une LED créée dans l’application CounterFit.

1. Ajoutez le code suivant après la `light_sensor` déclaration pour créer une instance de la classe qui gère la LED :

    ```python
    led = GroveLed(5)
    ```

    La ligne `led = GroveLed(5)` crée une instance de la classe `GroveLed` connectée à la broche **5** - la broche Grove de CounterFit à laquelle la LED est connectée.

1. Ajoutez une vérification dans la boucle `while` , avant `time.sleep` pour vérifier le niveau de lumière et allumer ou éteindre la LED :

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Ce code vérifie la valeur `light` . Si elle est inférieure à 300, il appelle la méthode `on` de la classe `GroveLed` qui envoie la valeur numérique 1 à la LED pour l’allumer. Si la valeur de lumière est supérieure ou égale à 300, il appelle la méthode `off` et envoie la valeur numérique 0 à la LED pour l’éteindre.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Dans le terminal de VS Code, exécutez la commande suivante pour lancer votre application Python :

    ```sh
    python3 app.py
    ```

    Les valeurs de lumière s’afficheront dans la console.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Modifiez le *Value* ou les paramètres *Random* pour faire varier le niveau de lumière au-dessus et au-dessous de 300. La LED s’allumera et s’éteindra.

![La LED dans l’application CounterFit qui s’allume et s’éteint lorsque le niveau de lumière change](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Vous trouverez ce code dans le dossier [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Votre programme de veilleuse a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->