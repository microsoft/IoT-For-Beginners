# Contrôlez votre veilleuse sur Internet – matériel IoT virtuel et Raspberry Pi

Dans cette partie de la leçon, vous allez envoyer des données de télémétrie contenant les niveaux de luminosité de votre Raspberry Pi ou de votre appareil IoT virtuel vers un broker MQTT.

## Publier des données de télémétrie

L’étape suivante consiste à créer un document JSON contenant les données de télémétrie et à l’envoyer au broker MQTT.

### Tâche

Publiez les données de télémétrie sur le broker MQTT.

1. Ouvrez le projet de veilleuse dans VS Code.

1. Si vous utilisez un appareil IoT virtuel, assurez-vous que le terminal exécute l’environnement virtuel. Si vous utilisez un Raspberry Pi, vous n’utiliserez pas d’environnement virtuel.

1. Ajoutez l’importation suivante en haut du `app.py` fichier :

    ```python
    import json
    ```

    La `json` bibliothèque sert à encoder les données de télémétrie sous forme de document JSON.

1. Ajoutez ce qui suit après la `client_name` déclaration :

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Le `client_telemetry_topic` est le sujet MQTT sur lequel l’appareil publiera les niveaux de luminosité.

1. Remplacez le contenu de la `while True:` boucle à la fin du fichier par ce qui suit :

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Ce code regroupe le niveau de luminosité dans un document JSON et le publie sur le broker MQTT. Il met ensuite le programme en veille afin de réduire la fréquence d’envoi des messages.

1. Exécutez le code de la même manière que dans la partie précédente de l’exercice. Si vous utilisez un appareil IoT virtuel, assurez-vous que l’application CounterFit est en cours d’exécution et que le capteur de luminosité et la LED ont été créés sur les broches appropriées.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Vous trouverez ce code dans le dossier [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) ou dans le dossier [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Vous avez envoyé avec succès des données de télémétrie depuis votre appareil.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->