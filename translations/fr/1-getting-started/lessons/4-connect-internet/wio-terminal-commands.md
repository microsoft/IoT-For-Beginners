# Contrôlez votre veilleuse sur Internet - Wio Terminal

Dans cette partie de la leçon, vous allez vous abonner aux commandes envoyées par un broker MQTT à votre Wio Terminal.

## S’abonner aux commandes

L’étape suivante consiste à s’abonner aux commandes envoyées par le broker MQTT et à y répondre.

### Tâche

Abonnez-vous aux commandes.

1. Ouvrez le projet de veilleuse dans VS Code.

1. Ajoutez le code suivant à la fin du `config.h` fichier pour définir le nom du topic des commandes :

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Le `SERVER_COMMAND_TOPIC` est le topic auquel l’appareil s’abonnera pour recevoir les commandes de la LED.

1. Ajoutez la ligne suivante à la fin de la `reconnectMQTTClient` fonction pour vous abonner au topic des commandes lorsque le client MQTT se reconnecte :

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Ajoutez le code suivant sous la `reconnectMQTTClient` fonction.

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    Cette fonction servira de fonction de rappel que le client MQTT appellera lorsqu’il recevra un message du serveur.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Ajoutez le code suivant à la `createMQTTClient` fonction :

    ```cpp
    client.setCallback(clientCallback);
    ```

    Ce code définit le `clientCallback` comme fonction de rappel à appeler lorsqu’un message est reçu du broker MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Téléversez le code sur votre Wio Terminal et utilisez le Serial Monitor pour voir les niveaux de luminosité envoyés au broker MQTT.

1. Modifiez les niveaux de luminosité détectés par votre appareil physique ou virtuel. Vous verrez les messages reçus et les commandes envoyées dans le terminal. Vous verrez également la LED s’allumer et s’éteindre en fonction du niveau de luminosité.

> 💁 Vous trouverez ce code dans le dossier [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) .

😀 Vous avez réussi à programmer votre appareil pour qu’il réponde aux commandes d’un broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->