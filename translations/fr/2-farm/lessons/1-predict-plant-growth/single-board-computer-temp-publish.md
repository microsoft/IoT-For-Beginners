# Publier la température - matériel IoT virtuel et Raspberry Pi

Dans cette partie de la leçon, vous allez publier via MQTT les valeurs de température détectées par le Raspberry Pi ou l’appareil IoT virtuel afin qu’elles puissent être utilisées ultérieurement pour calculer les degrés-jours de croissance (GDD).

## Publier la température

Une fois la température relevée, elle peut être publiée via MQTT à du code « serveur » qui lira les valeurs et les stockera afin qu’elles soient prêtes à être utilisées pour calculer les GDD.

### Tâche - publier la température

Programmez l’appareil pour publier les données de température.

1. Ouvrez le `temperature-sensor` projet de l’application, s’il n’est pas déjà ouvert

1. Répétez les étapes suivies dans la leçon 4 pour vous connecter à MQTT et envoyer de la télémétrie. Vous utiliserez le même broker Mosquitto public.

    Voici les étapes à suivre :

    - Ajoutez le paquet pip MQTT
    - Ajoutez le code pour vous connecter au broker MQTT
    - Ajoutez le code pour publier la télémétrie

    > ⚠️ Consultez [les instructions pour se connecter à MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) et [les instructions pour envoyer de la télémétrie](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) de la leçon 4 si nécessaire.

1. Assurez-vous que le `client_name` reflète le nom de ce projet :

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Pour la télémétrie, au lieu d’envoyer une valeur de luminosité, envoyez la valeur de température relevée par le capteur DHT dans une propriété du document JSON appelée `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Il n’est pas nécessaire de relever la température très souvent : elle ne changera pas beaucoup sur une courte période. Réglez donc le `time.sleep` sur 10 minutes :

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 La fonction `sleep` prend le temps en secondes. Pour faciliter la lecture de la valeur, celle-ci est donc transmise comme résultat d’un calcul. Il y a 60 s dans une minute, donc 10 x (60 s dans une minute) donne un délai de 10 minutes.

1. Exécutez le code de la même manière que celui de la partie précédente du devoir. Si vous utilisez un appareil IoT virtuel, assurez-vous que l’application CounterFit est en cours d’exécution et que les capteurs d’humidité et de température ont été créés sur les broches appropriées.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Vous trouverez ce code dans le dossier [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) ou dans le dossier [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Vous avez publié avec succès la température de votre appareil sous forme de télémétrie.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->