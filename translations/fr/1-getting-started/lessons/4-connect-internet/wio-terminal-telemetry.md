# Contrôler votre veilleuse via Internet - Wio Terminal

Dans cette partie de la leçon, vous allez envoyer au broker MQTT la télémétrie des niveaux de luminosité de votre Wio Terminal.

## Installer les bibliothèques JSON pour Arduino

Une méthode populaire pour envoyer des messages via MQTT consiste à utiliser JSON. Il existe une bibliothèque Arduino pour JSON qui facilite la lecture et l’écriture de documents JSON.

### Tâche

Installez la bibliothèque ArduinoJson.

1. Ouvrez le projet de veilleuse dans VS Code.

1. Ajoutez la ligne suivante en complément à la `lib_deps` liste du `platformio.ini` fichier :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Cela importe [ArduinoJson](https://arduinojson.org), une bibliothèque JSON pour Arduino.

## Publier la télémétrie

L’étape suivante consiste à créer un document JSON contenant la télémétrie et à l’envoyer au broker MQTT.

### Tâche - publier la télémétrie

Publiez la télémétrie sur le broker MQTT.

1. Ajoutez le code suivant à la fin du `config.h` fichier afin de définir le nom du sujet de télémétrie pour le broker MQTT :

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Le `CLIENT_TELEMETRY_TOPIC` est le sujet sur lequel l’appareil publiera les niveaux de luminosité.

1. Ouvrez `main.cpp` (le fichier)

1. Ajoutez la `#include` directive en haut du fichier :

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Ajoutez le code suivant dans la `loop` fonction, juste avant le `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    Ce code lit le niveau de luminosité et crée un document JSON contenant ce niveau à l’aide d’ArduinoJson. Le document est ensuite sérialisé en chaîne de caractères et publié sur le sujet MQTT de télémétrie par le client MQTT.

1. Téléversez le code sur votre Wio Terminal et utilisez le moniteur série pour voir les niveaux de luminosité envoyés au broker MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Vous trouverez ce code dans le [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) dossier.

😀 Vous avez envoyé avec succès la télémétrie de votre appareil.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->