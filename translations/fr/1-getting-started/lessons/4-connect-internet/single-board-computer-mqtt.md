# Contrôlez votre veilleuse sur Internet - matériel IoT virtuel et Raspberry Pi

L’appareil IoT doit être programmé pour communiquer avec *test.mosquitto.org* à l’aide de MQTT, afin d’envoyer des valeurs de télémétrie correspondant à la mesure du capteur de luminosité et de recevoir des commandes pour contrôler la LED.

Dans cette partie de la leçon, vous allez connecter votre Raspberry Pi ou votre appareil IoT virtuel à un broker MQTT.

## Installer le package client MQTT

Pour communiquer avec le broker MQTT, vous devez installer un package de bibliothèque MQTT avec pip, soit sur votre Pi, soit dans votre environnement virtuel si vous utilisez un appareil virtuel.

### Tâche

Installer le package pip

1. Ouvrez le projet nightlight dans VS Code.

1. Si vous utilisez un appareil IoT virtuel, assurez-vous que le terminal utilise l’environnement virtuel. Si vous utilisez un Raspberry Pi, vous n’utiliserez pas d’environnement virtuel.

1. Exécutez la commande suivante pour installer le package MQTT avec pip :

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Programmer l’appareil

L’appareil est prêt à être programmé.

### Tâche

Écrivez le code de l’appareil.

1. Ajoutez l’importation suivante en haut du `app.py` fichier :

    ```python
    import paho.mqtt.client as mqtt
    ```

    La `paho.mqtt.client` bibliothèque permet à votre application de communiquer via MQTT.

1. Ajoutez le code suivant après les définitions du capteur de luminosité et de la LED :

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Remplacez `<ID>` par un identifiant unique qui servira de nom au client de cet appareil, et qui sera utilisé plus tard pour les sujets auxquels cet appareil publie des messages et auxquels il s’abonne. Le *test.mosquitto.org* broker est public et utilisé par de nombreuses personnes, notamment d’autres élèves qui réalisent ce devoir. Un nom de client MQTT et des noms de sujets uniques garantissent que votre code n’entrera pas en conflit avec celui des autres. Vous aurez également besoin de cet identifiant lorsque vous créerez le code du serveur plus tard dans ce devoir.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Ajoutez le code suivant sous ce nouveau code pour créer un objet client MQTT et le connecter au broker MQTT :

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Ce code crée l’objet client à l’aide de l’API de rappel de la version 2 de Paho, avec `client_id` défini sur le nom unique de votre client. Il se connecte au broker MQTT public et démarre une boucle de traitement qui s’exécute dans un thread d’arrière-plan et écoute les messages sur les sujets auxquels l’appareil est abonné. Paho 2 nécessite Python 3.7 ou une version ultérieure ; utilisez une version de Python actuellement prise en charge.

1. Exécutez le code de la même façon que celui de la partie précédente du devoir. Si vous utilisez un appareil IoT virtuel, assurez-vous que l’application CounterFit est en cours d’exécution et que le capteur de luminosité et la LED ont été créés sur les bonnes broches.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> Vous trouverez ce code dans le dossier [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) ou dans le dossier [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

Vous avez réussi à connecter votre appareil à un broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->