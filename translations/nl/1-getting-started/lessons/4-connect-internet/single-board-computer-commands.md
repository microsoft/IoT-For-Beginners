# Bedien je nachtlampje via internet - virtuele IoT-hardware en Raspberry Pi

In dit deel van de les abonneer je je op opdrachten die van een MQTT-broker naar je Raspberry Pi of virtuele IoT-apparaat worden verzonden.

## Abonneren op opdrachten

De volgende stap is je abonneren op de opdrachten die vanaf de MQTT-broker worden verzonden en erop reageren.

### Taak

Abonneer je op opdrachten.

1. Open het nachtlampjesproject in VS Code.

1. Als je een virtueel IoT-apparaat gebruikt, zorg er dan voor dat de terminal de virtuele omgeving uitvoert. Als je een Raspberry Pi gebruikt, gebruik je geen virtuele omgeving.

1. Voeg de volgende code toe na de definities van de `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    De `server_command_topic` is het MQTT-onderwerp waarop het apparaat zich abonneert om LED-opdrachten te ontvangen.

1. Voeg de volgende code toe net boven de hoofdlus, na de `mqtt_client.loop_start()` regel:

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

    Deze code definieert een functie, `handle_command`, die een bericht als JSON-document leest en zoekt naar de waarde van de `led_on` eigenschap. Als deze is ingesteld op `True` wordt de LED ingeschakeld; anders wordt deze uitgeschakeld.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Voer de code uit op dezelfde manier als de code uit het vorige deel van de opdracht. Als je een virtueel IoT-apparaat gebruikt, zorg er dan voor dat de CounterFit-app actief is en dat de lichtsensor en LED op de juiste pinnen zijn aangemaakt.

1. Pas de lichtniveaus aan die door je fysieke of virtuele apparaat worden gedetecteerd. Berichten die worden ontvangen en opdrachten die worden verzonden, worden naar de terminal geschreven. De LED wordt ook in- en uitgeschakeld, afhankelijk van het lichtniveau.

> Je vindt deze code in de map [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) of in de map [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Je hebt je apparaat succesvol geprogrammeerd om te reageren op opdrachten van een MQTT-broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->