# Commander un relais - Wio Terminal

Dans cette partie de la leçon, vous allez ajouter un relais à votre Wio Terminal, en plus du capteur d’humidité du sol, et le commander en fonction du niveau d’humidité du sol.

## Matériel

Le Wio Terminal nécessite un relais.

Le relais que vous allez utiliser est un [relais Grove](https://www.seeedstudio.com/Grove-Relay.html), un relais normalement ouvert (ce qui signifie que le circuit de sortie est ouvert, ou déconnecté, lorsqu’aucun signal n’est envoyé au relais) qui peut gérer des circuits de sortie jusqu’à 250 V et 10 A.

Il s’agit d’un actionneur numérique, il se connecte donc aux broches numériques du Wio Terminal. Le port combiné analogique/et numérique est déjà utilisé par le capteur d’humidité du sol ; branchez donc celui-ci sur l’autre port, qui est un port combiné I<sub>2</sub>C et numérique.

### Connecter le relais

Le relais Grove peut être connecté au port numérique du Wio Terminal.

#### Tâche

Connectez le relais.

![Un relais Grove](../../../../../translated_images/fr/grove-relay.d426958ca210fbd0.webp)

1. Insérez une extrémité d’un câble Grove dans la prise du relais. Il ne peut être inséré que dans un seul sens.

1. Débranchez le Wio Terminal de votre ordinateur ou de toute autre source d’alimentation, puis connectez l’autre extrémité du câble Grove à la prise Grove de gauche du Wio Terminal lorsque vous regardez l’écran. Laissez le capteur d’humidité du sol connecté à la prise de droite.

![Le relais Grove connecté à la prise de gauche et le capteur d’humidité du sol connecté à la prise de droite](../../../../../translated_images/fr/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Insérez le capteur d’humidité du sol dans la terre, s’il n’y est pas déjà depuis la leçon précédente.

## Programmer le relais

Le Wio Terminal peut maintenant être programmé pour utiliser le relais connecté.

### Tâche

Programmez l’appareil.

1. Ouvrez le `soil-moisture-sensor` projet de la leçon précédente dans VS Code s’il n’est pas déjà ouvert. Vous allez ajouter du code à ce projet.

2. Il n’existe pas de bibliothèque pour cet actionneur : il s’agit d’un actionneur numérique commandé par un signal haut ou bas. Pour l’allumer, envoyez un signal haut à la broche (3.3V), et pour l’éteindre, envoyez un signal bas (0V). Vous pouvez le faire à l’aide de la fonction Arduino intégrée [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) . Commencez par ajouter ce qui suit à la fin de la fonction `setup` pour configurer le port combiné I<sub>2</sub>C/numérique comme broche de sortie afin d’envoyer une tension au relais :

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` est le numéro du port combiné I<sub>2</sub>C/numérique.

1. Pour vérifier que le relais fonctionne, ajoutez ce qui suit à la fonction `loop` , après la dernière `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Le code envoie un signal haut à la broche à laquelle le relais est connecté pour l’activer, puis attend 500 ms ((une demi-seconde)), puis envoie un signal bas pour désactiver le relais.

1. Compilez et téléversez le code sur le Wio Terminal.

1. Une fois le code téléversé, le relais s’allumera et s’éteindra toutes les 10 secondes, avec un délai d’une demi-seconde entre son allumage et son extinction. Vous entendrez le relais s’enclencher, puis se déclencher. Une LED sur la carte Grove s’allumera lorsque le relais sera activé, puis s’éteindra lorsque le relais sera désactivé.

    ![Le relais qui s’allume et s’éteint](../../../../../images/relay-turn-on-off.gif)

## Commander le relais en fonction de l’humidité du sol

Maintenant que le relais fonctionne, il peut être commandé en fonction des mesures d’humidité du sol.

### Tâche

Commandez le relais.

1. Supprimez les 3 lignes de code ajoutées pour tester le relais. Remplacez-les par le code suivant :

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Ce code vérifie le niveau d’humidité du sol mesuré par le capteur. S’il est supérieur à 450, le relais s’allume ; il s’éteint lorsque le niveau passe sous 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Compilez et téléversez le code sur le Wio Terminal.

1. Surveillez l’appareil à l’aide du moniteur série. Vous verrez le relais s’allumer ou s’éteindre en fonction du niveau d’humidité du sol. Faites un essai dans de la terre sèche, puis ajoutez de l’eau.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Vous trouverez ce code dans le dossier [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Votre programme qui commande un relais à l’aide du capteur d’humidité du sol a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->