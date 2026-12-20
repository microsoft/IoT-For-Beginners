# Contrôlez votre veilleuse sur Internet - Matériel IoT virtuel et Raspberry Pi

Dans cette partie de la leçon, vous allez vous abonner aux commandes envoyées par un broker MQTT à votre Raspberry Pi ou à votre appareil IoT virtuel.

## S’abonner aux commandes

L’étape suivante consiste à s’abonner aux commandes envoyées par le broker MQTT et à y répondre.

### Tâche

Abonnez-vous aux commandes.

1. Ouvrez le projet de veilleuse dans VS Code.

1. Si vous utilisez un appareil IoT virtuel, assurez-vous que le terminal exécute l’environnement virtuel. Si vous utilisez un Raspberry Pi, vous n’utiliserez pas d’environnement virtuel.

1. Ajoutez le code suivant après les définitions de `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Le `server_command_topic` est le sujet MQTT auquel l’appareil s’abonnera pour recevoir les commandes de la LED.

1. Ajoutez le code suivant juste avant la boucle principale, après la ligne `mqtt_client.loop_start()` :

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    Ce code définit une fonction, `handle_command`, qui lit un message sous forme de document JSON et recherche la valeur de la propriété `led_on` . Si elle est définie sur `True` , la LED s’allume, sinon elle s’éteint.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Exécutez le code de la même manière que celui de la partie précédente du devoir. Si vous utilisez un appareil IoT virtuel, assurez-vous que l’application CounterFit est en cours d’exécution et que le capteur de luminosité et la LED ont été créés sur les bonnes broches.

1. Faites varier les niveaux de luminosité détectés par votre appareil physique ou virtuel. Les messages reçus et les commandes envoyées s’afficheront dans le terminal. La LED s’allumera et s’éteindra également en fonction du niveau de luminosité.

> 💁 Vous trouverez ce code dans le dossier [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) ou dans le dossier [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Vous avez réussi à programmer votre appareil pour qu’il réponde aux commandes d’un broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->