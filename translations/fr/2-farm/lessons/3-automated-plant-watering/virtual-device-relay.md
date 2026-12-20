# Commander un relais - Matériel IoT virtuel

Dans cette partie de la leçon, vous allez ajouter un relais à votre appareil IoT virtuel, en plus du capteur d’humidité du sol, et le commander en fonction du niveau d’humidité du sol.

## Matériel virtuel

L’appareil IoT virtuel utilisera un relais Grove simulé. Cela permet à ce laboratoire de fonctionner comme avec un Raspberry Pi équipé d’un relais Grove physique.

Dans un appareil IoT physique, le relais serait un relais normalement ouvert (ce qui signifie que le circuit de sortie est ouvert, ou déconnecté, lorsqu’aucun signal n’est envoyé au relais). Un relais de ce type peut gérer des circuits de sortie jusqu’à 250 V et 10 A.

### Ajouter le relais à CounterFit

Pour utiliser un relais virtuel, vous devez l’ajouter à l’application CounterFit

#### Tâche

Ajoutez le relais à l’application CounterFit.

1. Ouvrez le `soil-moisture-sensor` projet de la leçon précédente dans VS Code s’il n’est pas déjà ouvert. Vous allez ajouter des éléments à ce projet.

1. Assurez-vous que l’application web CounterFit est en cours d’exécution

1. Créez un relais :

    1. Dans la boîte *Créer un actionneur* du volet *Actionneurs* , déroulez la boîte *Type d’actionneur* et sélectionnez *Relais*.

    1. Définissez la *broche* sur *5*

    1. Sélectionnez le bouton **Ajouter** pour créer le relais sur la broche 5

    ![Les paramètres du relais](../../../../../translated_images/fr/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Le relais sera créé et apparaîtra dans la liste des actionneurs.

    ![Le relais créé](../../../../../translated_images/fr/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programmer le relais

L’application du capteur d’humidité du sol peut maintenant être programmée pour utiliser le relais virtuel.

### Tâche

Programmez l’appareil virtuel.

1. Ouvrez le `soil-moisture-sensor` projet de la leçon précédente dans VS Code s’il n’est pas déjà ouvert. Vous allez ajouter des éléments à ce projet.

1. Ajoutez le code suivant au `app.py` fichier, sous les imports existants :

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Cette instruction importe le `GroveRelay` des bibliothèques Grove Python shim pour interagir avec le relais Grove virtuel.

1. Ajoutez le code suivant sous la déclaration de la `ADC` classe pour créer une instance de `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Cela crée un relais utilisant la broche **5**, , la broche à laquelle vous avez connecté le relais.

1. Pour vérifier que le relais fonctionne, ajoutez le code suivant à la `while True:` boucle :

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Le code active le relais, attend 0,5 seconde, puis le désactive.

1. Exécutez l’application Python. Le relais s’activera et se désactivera toutes les 10 secondes, avec un délai d’une demi-seconde entre l’activation et la désactivation. Vous verrez le relais virtuel de l’application CounterFit se fermer et s’ouvrir lorsqu’il s’active et se désactive.

    ![Le relais virtuel qui s’active et se désactive](../../../../../images/virtual-relay-turn-on-off.gif)

## Commander le relais en fonction de l’humidité du sol

Maintenant que le relais fonctionne, il peut être commandé en fonction des relevés d’humidité du sol.

### Tâche

Commandez le relais.

1. Supprimez les 3 lignes de code que vous avez ajoutées pour tester le relais. Remplacez-les par le code suivant :

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Ce code vérifie le niveau d’humidité du sol mesuré par le capteur. S’il est supérieur à 450, il active le relais, puis le désactive s’il passe sous 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Exécutez l’application Python. Vous verrez le relais s’activer ou se désactiver selon le niveau d’humidité du sol. Modifiez le *Valeur* ou les paramètres *Aléatoire* du capteur d’humidité du sol pour voir la valeur changer.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Vous trouverez ce code dans le dossier [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Votre programme de capteur virtuel d’humidité du sol commandant un relais a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->