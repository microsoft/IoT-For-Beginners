# Utiliser le certificat X.509 dans le code de votre appareil - Matériel IoT virtuel et Raspberry Pi

Dans cette partie de la leçon, vous allez connecter votre appareil IoT virtuel ou votre Raspberry Pi à votre IoT Hub à l’aide du certificat X.509.

## Connecter votre appareil à IoT Hub

L’étape suivante consiste à connecter votre appareil à IoT Hub à l’aide des certificats X.509.

### Tâche : se connecter à IoT Hub

1. Copiez les fichiers de clé et de certificat dans le dossier contenant le code de votre appareil IoT. Si vous utilisez un Raspberry Pi via VS Code Remote SSH et avez créé les clés sur votre PC ou Mac, vous pouvez faire glisser les fichiers dans l’explorateur de VS Code pour les copier.

1. Ouvrez le `app.py` fichier

1. Pour vous connecter à l’aide d’un certificat X.509, vous aurez besoin du nom d’hôte de l’IoT Hub et du certificat X.509. Commencez par créer une variable contenant le nom d’hôte en ajoutant le code suivant avant la création du client de l’appareil :

    ```python
    host_name = "<host_name>"
    ```

    Remplacez `<host_name>` par le nom d’hôte de votre IoT Hub. Vous le trouverez dans la `HostName` section dans le `connection_string`. Il s’agira du nom de votre IoT Hub, se terminant par `.azure-devices.net`

1. En dessous, déclarez une variable avec l’ID de l’appareil :

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Vous aurez besoin d’une instance de la `X509` classe contenant les fichiers X.509. Ajoutez `X509` à la liste des classes importées depuis le `azure.iot.device` module :

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Créez une instance de la classe `X509` avec les fichiers de certificat et de clé en ajoutant ce code sous la ligne `host_name` de déclaration :

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Cela créera la classe `X509` à l’aide des fichiers `soil-moisture-sensor-x509-cert.pem` et `soil-moisture-sensor-x509-key.pem` créés précédemment.

1. Remplacez la ligne de code qui crée le `device_client` à partir d’une chaîne de connexion par le code suivant :

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Cela permettra de se connecter à l’aide du certificat X.509 plutôt que d’une chaîne de connexion.
    
1. Supprimez la ligne contenant la variable `connection_string` .

1. Exécutez votre code. Surveillez les messages envoyés à IoT Hub et envoyez des requêtes de méthode directe comme précédemment. Vous verrez l’appareil se connecter et envoyer des relevés d’humidité du sol, ainsi que recevoir des requêtes de méthode directe.

> 💁 Vous trouverez ce code dans le dossier [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) ou dans le dossier [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) .

😀 Le programme de votre capteur d’humidité du sol est connecté à votre IoT Hub à l’aide d’un certificat X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->