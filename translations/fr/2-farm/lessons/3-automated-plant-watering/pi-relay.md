# Contrôler un relais - Raspberry Pi

Dans cette partie de la leçon, vous allez ajouter un relais à votre Raspberry Pi, en plus du capteur d'humidité du sol, et le contrôler en fonction du niveau d'humidité du sol.

## Matériel

Le Raspberry Pi a besoin d'un relais.

Le relais que vous allez utiliser est un [relais Grove](https://www.seeedstudio.com/Grove-Relay.html), un relais normalement ouvert (ce qui signifie que le circuit de sortie est ouvert, ou déconnecté, lorsqu'aucun signal n'est envoyé au relais) et qui peut gérer des circuits de sortie jusqu'à 250 V et 10 A.

Il s'agit d'un actionneur numérique, qui se connecte donc à une broche numérique du Grove Base Hat.

### Connecter le relais

Le relais Grove peut être connecté au Raspberry Pi.

#### Tâche

Connectez le relais.

![Un relais Grove](../../../../../translated_images/fr/grove-relay.d426958ca210fbd0.webp)

1. Insérez une extrémité d'un câble Grove dans la prise du relais. Il ne peut être inséré que dans un seul sens.

1. Le Raspberry Pi étant éteint, connectez l'autre extrémité du câble Grove à la prise numérique marquée **D5** sur le Grove Base Hat fixé au Pi. Cette prise est la deuxième en partant de la gauche, sur la rangée de prises à côté des broches GPIO. Laissez le capteur d'humidité du sol connecté à la prise **A0** .

![Le relais Grove connecté à la prise D5 et le capteur d'humidité du sol connecté à la prise A0](../../../../../translated_images/fr/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Insérez le capteur d'humidité du sol dans la terre, si ce n'est pas déjà fait depuis la leçon précédente.

## Programmer le relais

Le Raspberry Pi peut maintenant être programmé pour utiliser le relais connecté.

### Tâche

Programmez l'appareil.

1. Allumez le Pi et attendez qu'il démarre

1. Ouvrez le `soil-moisture-sensor` projet de la leçon précédente dans VS Code, s'il n'est pas déjà ouvert. Vous allez compléter ce projet.

1. Ajoutez le code suivant au fichier `app.py` ci-dessous, après les imports existants :

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Cette instruction importe `GroveRelay` depuis les bibliothèques Python Grove, afin d'interagir avec le relais Grove.

1. Ajoutez le code suivant après la déclaration de la `ADC` pour créer une instance de `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Cela crée un relais utilisant la broche **D5**, , la broche numérique à laquelle vous avez connecté le relais.

1. Pour vérifier que le relais fonctionne, ajoutez ce qui suit à la `while True:` :

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Le code active le relais, attend 0,5 seconde, puis le désactive.

1. Exécutez l'application Python. Le relais s'activera et se désactivera toutes les 10 secondes, avec un délai d'une demi-seconde entre son activation et sa désactivation. Vous entendrez le relais s'enclencher, puis se déclencher. Une LED sur la carte Grove s'allumera lorsque le relais sera activé, puis s'éteindra lorsqu'il sera désactivé.

    ![Le relais qui s'active et se désactive](../../../../../images/relay-turn-on-off.gif)

## Contrôler le relais à partir de l'humidité du sol

Maintenant que le relais fonctionne, il peut être contrôlé en fonction des relevés d'humidité du sol.

### Tâche

Contrôlez le relais.

1. Supprimez les 3 lignes de code que vous avez ajoutées pour tester le relais. Remplacez-les par le code suivant :

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Ce code vérifie le niveau d'humidité du sol mesuré par le capteur. S'il dépasse 450, il active le relais et le désactive lorsque le niveau passe sous 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Exécutez l'application Python. Vous verrez le relais s'activer ou se désactiver en fonction du niveau d'humidité du sol. Faites un essai dans de la terre sèche, puis ajoutez de l'eau.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Vous trouverez ce code dans le dossier [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Votre programme qui contrôle un relais à l'aide du capteur d'humidité du sol a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->