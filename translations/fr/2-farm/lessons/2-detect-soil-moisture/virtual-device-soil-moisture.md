# Mesurer l’humidité du sol - Matériel IoT virtuel

Dans cette partie de la leçon, vous allez ajouter un capteur capacitif d’humidité du sol à votre appareil IoT virtuel et en lire les valeurs.

## Matériel virtuel

L’appareil IoT virtuel utilisera un capteur capacitif Grove simulé d’humidité du sol. Cela permet de conserver le même laboratoire que si vous utilisiez un Raspberry Pi avec un capteur capacitif Grove physique d’humidité du sol.

Dans un appareil IoT physique, le capteur d’humidité du sol serait un capteur capacitif qui mesure l’humidité du sol en détectant sa capacité, une propriété qui change avec le taux d’humidité du sol. À mesure que l’humidité du sol augmente, la tension diminue.

Il s’agit d’un capteur analogique, qui utilise donc un convertisseur analogique-numérique (CAN) simulé de 10 bits pour renvoyer une valeur comprise entre 1 et 1 023.

### Ajouter le capteur d’humidité du sol à CounterFit

Pour utiliser un capteur virtuel d’humidité du sol, vous devez l’ajouter à l’application CounterFit.

#### Tâche - Ajouter le capteur d’humidité du sol à CounterFit

Ajoutez le capteur d’humidité du sol à l’application CounterFit.

1. Créez une nouvelle application Python sur votre ordinateur, dans un dossier appelé `soil-moisture-sensor` avec un seul fichier appelé `app.py` et un environnement virtuel Python, puis ajoutez les packages pip de CounterFit.

    > ⚠️ Vous pouvez consulter [les instructions de création et de configuration d’un projet Python CounterFit dans la leçon 1 si nécessaire](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Assurez-vous que l’application Web CounterFit est en cours d’exécution

1. Créez un capteur d’humidité du sol :

    1. Dans la zone *Créer un capteur* du volet *Capteurs* déroulez la zone *Type de capteur* et sélectionnez *Humidité du sol*.

    1. Laissez les *unités* réglées sur *NoUnits*

    1. Vérifiez que la *broche* est réglée sur *0*

    1. Sélectionnez le bouton **Ajouter** pour créer le capteur *Humidité du sol* sur la broche 0

    ![Paramètres du capteur d’humidité du sol](../../../../../translated_images/fr/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Le capteur d’humidité du sol sera créé et apparaîtra dans la liste des capteurs.

    ![Capteur d’humidité du sol créé](../../../../../translated_images/fr/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programmer l’application du capteur d’humidité du sol

L’application du capteur d’humidité du sol peut maintenant être programmée à l’aide des capteurs CounterFit.

### Tâche - Programmer l’application du capteur d’humidité du sol

Programmez l’application du capteur d’humidité du sol.

1. Assurez-vous que l’application `soil-moisture-sensor` est ouverte dans VS Code

1. Ouvrez le fichier `app.py` fichier

1. Ajoutez le code suivant en haut de `app.py` pour connecter l’application à CounterFit :

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Ajoutez le code suivant au fichier `app.py` pour importer certaines bibliothèques nécessaires :

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    L’instruction `import time` importe le module `time` qui sera utilisé plus loin dans cet exercice.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Ajoutez le code suivant ci-dessous pour créer une instance de la classe `ADC` :

    ```python
    adc = ADC()
    ```

1. Ajoutez une boucle infinie qui lit les données de ce convertisseur analogique-numérique sur la broche 0 et affiche le résultat dans la console. Cette boucle peut ensuite attendre 10 secondes entre chaque lecture.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Dans l’application CounterFit, modifiez la valeur du capteur d’humidité du sol qui sera lue par l’application. Vous pouvez procéder de l’une de ces deux façons :

    * Saisissez un nombre dans la zone *Valeur* du capteur d’humidité du sol, puis sélectionnez le bouton **Définir** . Le nombre saisi sera la valeur renvoyée par le capteur.

    * Cochez la case *Aléatoire* et saisissez une valeur *Min* et une valeur *Max* , puis sélectionnez le bouton **Définir** . À chaque lecture du capteur, une valeur aléatoire comprise entre *Min* et *Max*.

1. Exécutez l’application Python. Les mesures d’humidité du sol s’afficheront dans la console. Modifiez les paramètres *Valeur* ou *Aléatoire* pour voir la valeur changer.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Vous trouverez ce code dans le dossier [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Votre programme de capteur d’humidité du sol a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->