# Mesurer la température - Matériel IoT virtuel

Dans cette partie de la leçon, vous allez ajouter un capteur de température à votre appareil IoT virtuel.

## Matériel virtuel

L'appareil IoT virtuel utilisera un capteur Grove numérique simulé d'humidité et de température. Ainsi, ce laboratoire sera identique à celui réalisé avec un Raspberry Pi et un capteur Grove DHT11 physique.

Le capteur combine un **capteur de température** avec un **capteur d'humidité**, mais, dans ce laboratoire, vous ne vous intéressez qu'au composant capteur de température. Dans un appareil IoT physique, le capteur de température serait une [thermistance](https://wikipedia.org/wiki/Thermistor) qui mesure la température en détectant une variation de résistance lorsque la température change. Les capteurs de température sont généralement des capteurs numériques qui convertissent en interne la résistance mesurée en une température en degrés Celsius (ou Kelvin, ou Fahrenheit).

### Ajouter les capteurs à CounterFit

Pour utiliser un capteur virtuel d'humidité et de température, vous devez ajouter les deux capteurs à l'application CounterFit

#### Tâche - ajouter les capteurs à CounterFit

Ajoutez les capteurs d'humidité et de température à l'application CounterFit.

1. Créez une nouvelle application Python sur votre ordinateur dans un dossier appelé `temperature-sensor` avec un seul fichier appelé `app.py` et un environnement virtuel Python, puis ajoutez les packages pip de CounterFit.

    > ⚠️ Si nécessaire, vous pouvez consulter [les instructions de création et de configuration d'un projet Python CounterFit dans la leçon 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installez un package Pip supplémentaire pour installer un shim CounterFit pour le capteur DHT11. Veillez à l'installer depuis un terminal où l'environnement virtuel est activé.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Assurez-vous que l'application web CounterFit est en cours d'exécution

1. Créez un capteur d'humidité :

    1. Dans la zone *Créer un capteur* du volet *Capteurs* , déroulez la liste de la zone *Type de capteur* et sélectionnez *Humidité*.

    1. Laissez les *Unités* définies sur *Pourcentage*

    1. Vérifiez que la *Broche* est définie sur *5*

    1. Sélectionnez le bouton **Ajouter** pour créer le capteur d'humidité sur la broche 5

    ![Paramètres du capteur d'humidité](../../../../../translated_images/fr/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Le capteur d'humidité sera créé et apparaîtra dans la liste des capteurs.

    ![Capteur d'humidité créé](../../../../../translated_images/fr/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Créez un capteur de température :

    1. Dans la zone *Créer un capteur* du volet *Capteurs* , déroulez la liste de la zone *Type de capteur* et sélectionnez *Température*.

    1. Laissez les *Unités* définies sur *Celsius*

    1. Vérifiez que la *Broche* est définie sur *6*

    1. Sélectionnez le bouton **Ajouter** pour créer le capteur de température sur la broche 6

    ![Paramètres du capteur de température](../../../../../translated_images/fr/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Le capteur de température sera créé et apparaîtra dans la liste des capteurs.

    ![Capteur de température créé](../../../../../translated_images/fr/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Programmer l'application du capteur de température

L'application du capteur de température peut maintenant être programmée à l'aide des capteurs CounterFit.

### Tâche - programmer l'application du capteur de température

Programmez l'application du capteur de température.

1. Assurez-vous que l'application `temperature-sensor` est ouverte dans VS Code

1. Ouvrez le fichier `app.py` fichier

1. Ajoutez le code suivant au début de `app.py` pour connecter l'application à CounterFit :

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Ajoutez le code suivant au fichier `app.py` pour importer les bibliothèques requises :

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    L'instruction `from seeed_dht import DHT` importe la classe `DHT` de capteur pour interagir avec un capteur de température Grove virtuel à l'aide d'un shim du `counterfit_shims_seeed_python_dht` module.

1. Ajoutez le code suivant après le code ci-dessus pour créer une instance de la classe qui gère le capteur virtuel d'humidité et de température :

    ```python
    sensor = DHT("11", 5)
    ```

    Cela déclare une instance de la classe `DHT` qui gère le capteur virtuel **D**igital **H**umidity and **T**emperature. Le premier paramètre indique au code que le capteur utilisé est un capteur virtuel *DHT11* . Le deuxième paramètre indique au code que le capteur est connecté au port `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Ajoutez une boucle infinie après le code ci-dessus pour interroger la valeur du capteur de température et l'afficher dans la console :

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    L'appel à `sensor.read()` renvoie un tuple contenant l'humidité et la température. Vous n'avez besoin que de la valeur de température ; l'humidité est donc ignorée. La valeur de température est ensuite affichée dans la console.

1. Ajoutez une courte pause de dix secondes à la fin de `loop` car il n'est pas nécessaire de vérifier les niveaux de température en continu. Une pause réduit la consommation électrique de l'appareil.

    ```python
    time.sleep(10)
    ```

1. Dans le terminal de VS Code, avec l'environnement virtuel activé, exécutez la commande suivante pour lancer votre application Python :

    ```sh
    python app.py
    ```

1. Dans l'application CounterFit, modifiez la valeur du capteur de température qui sera lue par l'application. Vous pouvez le faire de deux façons :

    * Saisissez un nombre dans la zone *Valeur* du capteur de température, puis sélectionnez le bouton **Définir** . Le nombre saisi sera la valeur renvoyée par le capteur.

    * Cochez la case *Aléatoire* et saisissez une valeur *Min* et une valeur *Max* , puis sélectionnez le bouton **Définir** . À chaque lecture du capteur, une valeur aléatoire comprise entre *Min* et *Max*.

    Vous devriez voir les valeurs que vous avez définies apparaître dans la console. Modifiez les paramètres *Valeur* ou *Aléatoire* pour voir la valeur changer.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Vous trouverez ce code dans le dossier [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Votre programme de capteur de température a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->