# Mesurer la température - Raspberry Pi

Dans cette partie de la leçon, vous allez ajouter un capteur de température à votre Raspberry Pi.

## Matériel

Le capteur que vous allez utiliser est un [capteur d’humidité et de température DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), qui combine 2 capteurs dans un seul boîtier. Ce type de capteur est assez courant : plusieurs capteurs disponibles dans le commerce combinent la température, l’humidité et parfois la pression atmosphérique. Le composant de détection de la température est une thermistance à coefficient de température négatif (NTC) , une thermistance dont la résistance diminue lorsque la température augmente.

Il s’agit d’un capteur numérique : il est donc doté d’un convertisseur analogique-numérique intégré qui produit un signal numérique contenant les données de température et d’humidité que le microcontrôleur peut lire.

### Connecter le capteur de température

Le capteur de température Grove peut être connecté au Raspberry Pi.

#### Tâche

Connecter le capteur de température

![Un capteur de température Grove](../../../../../translated_images/fr/grove-dht11.07f8eafceee17004.webp)

1. Insérez une extrémité d’un câble Grove dans la prise du capteur d’humidité et de température. Il ne peut être inséré que dans un seul sens.

1. Lorsque le Raspberry Pi est éteint, connectez l’autre extrémité du câble Grove à la prise numérique marquée **D5** sur le Grove Base Hat fixé au Pi. Cette prise est la deuxième en partant de la gauche, sur la rangée de prises située à côté des broches GPIO.

![Le capteur de température Grove connecté à la prise A0](../../../../../translated_images/fr/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Programmer le capteur de température

L’appareil peut maintenant être programmé pour utiliser le capteur de température connecté.

### Tâche

Programmer l’appareil.

1. Allumez le Pi et attendez qu’il démarre

1. Lancez VS Code, directement sur le Pi ou en vous y connectant à l’aide de l’extension Remote SSH.

    > ⚠️ Vous pouvez consulter [les instructions pour installer et lancer VS Code dans la leçon 1, si nécessaire](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Dans le terminal, créez un nouveau dossier dans le `pi` répertoire personnel de l’utilisateur, nommé `temperature-sensor`. Créez dans ce dossier un fichier nommé `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Ouvrez ce dossier dans VS Code

1. Pour utiliser le capteur de température et d’humidité, il faut installer un package Pip supplémentaire. Dans le terminal de VS Code, exécutez la commande suivante pour installer ce package Pip sur le Pi :

    ```sh
    pip3 install seeed-python-dht
    ```

1. Ajoutez le code suivant au `app.py` fichier pour importer les bibliothèques nécessaires :

    ```python
    import time
    from seeed_dht import DHT
    ```

    L’ `from seeed_dht import DHT` instruction importe la `DHT` classe du capteur permettant d’interagir avec un capteur de température Grove depuis le `seeed_dht` module.

1. Ajoutez le code suivant après le code ci-dessus pour créer une instance de la classe qui gère le capteur de température :

    ```python
    sensor = DHT("11", 5)
    ```

    Cela déclare une instance de la `DHT` classe qui gère le capteur **D**(numérique), **H**(humidité) et **T**(température). Le premier paramètre indique au code que le capteur utilisé est le *DHT11* - la bibliothèque utilisée prend en charge d’autres variantes de ce capteur. Le deuxième paramètre indique au code que le capteur est connecté au port numérique `D5` sur le Grove Base Hat.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Ajoutez une boucle infinie après le code ci-dessus pour interroger la valeur du capteur de température et l’afficher dans la console :

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    L’appel à `sensor.read()` renvoie un tuple contenant l’humidité et la température. Seule la température vous intéresse ; l’humidité est donc ignorée. La valeur de température est ensuite affichée dans la console.

1. Ajoutez une courte pause de dix secondes à la fin de la `loop` car il n’est pas nécessaire de vérifier la température en permanence. Une pause réduit la consommation électrique de l’appareil.

    ```python
    time.sleep(10)
    ```

1. Dans le terminal de VS Code, exécutez la commande suivante pour lancer votre application Python :

    ```sh
    python3 app.py
    ```

    Vous devriez voir les valeurs de température s’afficher dans la console. Réchauffez le capteur, par exemple en posant votre pouce dessus ou en utilisant un ventilateur, pour voir les valeurs changer :

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Vous trouverez ce code dans le dossier [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Votre programme de capteur de température a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->