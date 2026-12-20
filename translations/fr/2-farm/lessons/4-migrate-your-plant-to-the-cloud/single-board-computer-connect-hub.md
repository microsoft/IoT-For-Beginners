# Connecter votre appareil IoT au cloud - Matériel IoT virtuel et Raspberry Pi

Dans cette partie de la leçon, vous allez connecter votre appareil IoT virtuel ou votre Raspberry Pi à votre IoT Hub pour envoyer des données de télémétrie et recevoir des commandes.

## Connecter votre appareil à IoT Hub

L’étape suivante consiste à connecter votre appareil à IoT Hub.

### Tâche - se connecter à IoT Hub

1. Ouvrez le `soil-moisture-sensor` dossier dans VS Code. Si vous utilisez un appareil IoT virtuel, vérifiez que l’environnement virtuel est actif dans le terminal.

1. Installez des packages Pip supplémentaires :

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` est une bibliothèque permettant de communiquer avec votre IoT Hub.

1. Ajoutez les imports suivants en haut du fichier `app.py` , sous les imports existants :

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Ce code importe le SDK permettant de communiquer avec votre IoT Hub.

1. Supprimez la `import paho.mqtt.client as mqtt` ligne, car cette bibliothèque n’est plus nécessaire. Supprimez tout le code MQTT, y compris les noms des rubriques, ainsi que tout le code qui utilise `mqtt_client` et le `handle_command`. Conservez la `while True:` boucle, supprimez simplement la `mqtt_client.publish` ligne de cette boucle.

1. Ajoutez le code suivant sous les instructions d’importation :

    ```python
    connection_string = "<connection string>"
    ```

    Remplacez `<connection string>` par la chaîne de connexion que vous avez récupérée pour l’appareil plus tôt dans cette leçon.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Sous ce code, ajoutez ce qui suit pour créer un objet client d’appareil capable de communiquer avec IoT Hub et établir la connexion :

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Exécutez ce code. Vous verrez votre appareil se connecter.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Envoyer des données de télémétrie

Maintenant que votre appareil est connecté, vous pouvez envoyer des données de télémétrie à IoT Hub plutôt qu’au broker MQTT.

### Tâche - envoyer des données de télémétrie

1. Ajoutez le code suivant dans la boucle `while True` , juste avant la pause :

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Ce code crée un objet IoT Hub `Message` contenant la mesure de l’humidité du sol sous la forme d’une chaîne JSON, puis l’envoie à IoT Hub comme message de l’appareil vers le cloud.

## Gérer les commandes

Votre appareil doit gérer une commande du code serveur pour contrôler le relais. Celle-ci est envoyée sous forme de requête de méthode directe.

## Tâche - gérer une requête de méthode directe

1. Ajoutez le code suivant avant la boucle `while True` :

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Cela définit une méthode, `handle_method_request`, qui sera appelée lorsqu’IoT Hub invoquera une méthode directe. Chaque méthode directe possède un nom, et ce code attend une méthode appelée `relay_on` pour activer le relais, et `relay_off` pour désactiver le relais.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Les méthodes directes nécessitent une réponse pour indiquer au code appelant qu’elles ont été prises en charge. Ajoutez le code suivant à la fin de la fonction `handle_method_request` pour créer une réponse à la requête :

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Ce code envoie à IoT Hub une réponse à la requête de méthode directe avec le code d’état HTTP 200.

1. Ajoutez le code suivant sous la définition de cette fonction :

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Ce code indique au client IoT Hub d’appeler la fonction `handle_method_request` lorsqu’une méthode directe est invoquée.

> 💁 Vous trouverez ce code dans le dossier [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) ou [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 Le programme de votre capteur d’humidité du sol est connecté à votre IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->