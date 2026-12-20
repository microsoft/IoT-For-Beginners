# Styr nattlampan via Internet – virtuell IoT-maskinvara och Raspberry Pi

I den här delen av lektionen prenumererar du på kommandon som skickas från en MQTT-broker till din Raspberry Pi eller virtuella IoT-enhet.

## Prenumerera på kommandon

Nästa steg är att prenumerera på kommandona som skickas från MQTT-brokern och reagera på dem.

### Uppgift

Prenumerera på kommandon.

1. Öppna nattlampsprojektet i VS Code.

1. Om du använder en virtuell IoT-enhet ska du se till att terminalen kör den virtuella miljön. Om du använder en Raspberry Pi använder du ingen virtuell miljö.

1. Lägg till följande kod efter definitionerna av `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Ämnet `server_command_topic` är MQTT-ämnet som enheten prenumererar på för att ta emot LED-kommandon.

1. Lägg till följande kod precis ovanför huvudloopen, efter `mqtt_client.loop_start()` raden:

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

    Den här koden definierar en funktion, `handle_command`, som läser ett meddelande som ett JSON-dokument och letar efter värdet på `led_on` egenskapen. Om den är inställd på `True` tänds lysdioden, annars släcks den.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Kör koden på samma sätt som du körde koden från föregående del av uppgiften. Om du använder en virtuell IoT-enhet ska du se till att CounterFit-appen körs och att ljussensorn och lysdioden har skapats på rätt stift.

1. Ändra ljusnivåerna som den fysiska eller virtuella enheten känner av. Meddelanden som tas emot och kommandon som skickas visas i terminalen. Lysdioden tänds och släcks också beroende på ljusnivån.

> 💁 Du hittar den här koden i mappen [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) eller i mappen [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) foldern.

😀 Du har nu programmerat enheten så att den reagerar på kommandon från en MQTT-broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->