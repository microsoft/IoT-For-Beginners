# Construire une veilleuse - Matériel IoT virtuel

Dans cette partie de la leçon, vous ajouterez un capteur de lumière à votre appareil IoT virtuel.

## Matériel virtuel

La veilleuse a besoin d’un capteur, créé dans l’application CounterFit.

Le capteur est un **capteur de lumière**. Dans un appareil IoT physique, il s’agirait d’une [photodiode](https://wikipedia.org/wiki/Photodiode) qui convertit la lumière en signal électrique. Les capteurs de lumière sont des capteurs analogiques qui envoient une valeur entière indiquant une quantité relative de lumière, sans correspondre à une unité de mesure standard telle que le [lux](https://wikipedia.org/wiki/Lux).

### Ajouter les capteurs à CounterFit

Pour utiliser un capteur de lumière virtuel, vous devez l’ajouter à l’application CounterFit.

#### Tâche - ajouter les capteurs à CounterFit

Ajoutez le capteur de lumière à l’application CounterFit.

1. Assurez-vous que l’application web CounterFit est toujours en cours d’exécution depuis la partie précédente de ce devoir. Sinon, démarrez-la.

1. Créez un capteur de lumière :

    1. Dans la zone *Créer un capteur* du volet *Capteurs* , déroulez la liste *Type de capteur* et sélectionnez *Lumière*.

    1. Laissez les *unités* définies sur *NoUnits*

    1. Vérifiez que la *broche* est définie sur *0*

    1. Sélectionnez le bouton **Ajouter** pour créer le capteur de lumière sur la broche 0

    ![Paramètres du capteur de lumière](../../../../../translated_images/fr/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Le capteur de lumière sera créé et apparaîtra dans la liste des capteurs.

    ![Capteur de lumière créé](../../../../../translated_images/fr/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programmer le capteur de lumière

L’appareil peut maintenant être programmé pour utiliser le capteur de lumière intégré.

### Tâche - programmer le capteur de lumière

Programmez l’appareil.

1. Ouvrez dans VS Code le projet de veilleuse que vous avez créé dans la partie précédente de ce devoir. Si nécessaire, fermez puis recréez le terminal pour vous assurer qu’il s’exécute dans l’environnement virtuel.

1. Ouvrez le `app.py` fichier

1. Ajoutez le code suivant en haut du `app.py` fichier, avec le reste des `import` instructions d’importation, pour importer certaines bibliothèques nécessaires :

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    L’ `import time` instruction importe le module Python `time` qui sera utilisé plus tard dans ce devoir.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Ajoutez le code suivant en bas du fichier pour créer des instances de classes qui gèrent le capteur de lumière :

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    La ligne `light_sensor = GroveLightSensor(0)` crée une instance de la classe `GroveLightSensor` connectée à la broche **0** - la broche Grove CounterFit à laquelle le capteur de lumière est connecté.

1. Ajoutez une boucle infinie après le code ci-dessus afin de lire la valeur du capteur de lumière et de l’afficher dans la console :

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Cela lira le niveau de lumière actuel à l’aide de la propriété `light` de la classe `GroveLightSensor` . Cette propriété lit la valeur analogique de la broche. Cette valeur est ensuite affichée dans la console.

1. Ajoutez une courte pause d’une seconde à la fin de la boucle `while` car il n’est pas nécessaire de vérifier continuellement les niveaux de lumière. Une pause réduit la consommation électrique de l’appareil.

    ```python
    time.sleep(1)
    ```

1. Dans le terminal de VS Code, exécutez la commande suivante pour lancer votre application Python :

    ```sh
    python3 app.py
    ```

    Les valeurs de luminosité s’afficheront dans la console. Au départ, cette valeur sera égale à 0.

1. Dans l’application CounterFit, modifiez la valeur du capteur de lumière qui sera lue par l’application. Vous pouvez le faire de deux façons :

    * Saisissez un nombre dans la zone *Valeur* du capteur de lumière, puis sélectionnez le bouton **Définir** . Le nombre saisi sera la valeur renvoyée par le capteur.

    * Cochez la case *Aléatoire* et saisissez une valeur *Min* et une valeur *Max* , puis sélectionnez le bouton **Définir** . Chaque fois que le capteur lit une valeur, il lira un nombre aléatoire compris entre *Min* et *Max*.

    Les valeurs que vous définissez s’afficheront dans la console. Modifiez les paramètres *Valeur* ou *Aléatoire* pour faire varier la valeur.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Vous trouverez ce code dans le dossier [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Le programme de votre veilleuse a fonctionné avec succès!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->