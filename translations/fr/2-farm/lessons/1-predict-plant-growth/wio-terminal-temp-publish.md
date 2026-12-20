# Publier la température - Wio Terminal

Dans cette partie de la leçon, vous allez publier via MQTT les valeurs de température détectées par le Wio Terminal afin de pouvoir les utiliser plus tard pour calculer les degrés-jours de croissance (GDD).

## Publier la température

Une fois la température relevée, elle peut être publiée via MQTT vers du code sur un « serveur » qui lira les valeurs et les stockera afin qu'elles soient prêtes à être utilisées pour un calcul des GDD. Par défaut, les microcontrôleurs ne récupèrent pas l'heure sur Internet et ne la suivent pas à l'aide d'une horloge temps réel ; l'appareil doit être programmé pour le faire, à condition de disposer du matériel nécessaire.

Pour simplifier les choses dans cette leçon, l'heure ne sera pas envoyée avec les données du capteur ; elle pourra être ajoutée ultérieurement par le code du serveur à la réception des messages.

### Tâche

Programmez l'appareil pour qu'il publie les données de température.

1. Ouvrez le `temperature-sensor` projet Wio Terminal

1. Répétez les étapes de la leçon 4 pour vous connecter à MQTT et envoyer la télémétrie. Vous utiliserez le même broker public Mosquitto.

    Voici les étapes à suivre :

    - Ajoutez les bibliothèques Seeed WiFi et MQTT au `.ini` fichier
    - Ajoutez le fichier de configuration et le code permettant de se connecter au WiFi
    - Ajoutez le code permettant de se connecter au broker MQTT
    - Ajoutez le code permettant de publier la télémétrie

    > ⚠️ Reportez-vous aux [instructions pour se connecter à MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) et aux [instructions pour envoyer la télémétrie](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) de la leçon 4, si nécessaire.

1. Assurez-vous que le `CLIENT_NAME` dans le `config.h` fichier d'en-tête reflète ce projet :

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Pour la télémétrie, au lieu d'envoyer une valeur de luminosité, envoyez la valeur de température relevée par le capteur DHT dans une propriété du document JSON appelée `temperature` en modifiant la fonction `loop` dans `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Il n'est pas nécessaire de relever la température très souvent : elle ne changera pas beaucoup sur une courte période. Définissez donc `delay` dans la `loop` fonction sur 10 minutes :

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 La fonction `delay` prend le temps en millisecondes. Pour faciliter la lecture, la valeur est donc passée sous forme de résultat d'un calcul. Il y a 1 000 ms dans une seconde et 60 s dans une minute, donc 10 x (60 s dans une minute) x (1 000 ms dans une seconde) ce qui donne un délai de 10 minutes.

1. Téléversez ce code sur votre Wio Terminal et utilisez le moniteur série pour voir la température envoyée au broker MQTT.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Vous trouverez ce code dans le dossier [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Vous avez publié avec succès la température sous forme de télémétrie depuis votre appareil.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->