# Styr din natlampe via internettet – virtuel IoT-hardware og Raspberry Pi

I denne del af lektionen abonnerer du på kommandoer, der sendes fra en MQTT-mægler til din Raspberry Pi eller virtuelle IoT-enhed.

## Abonnér på kommandoer

Det næste trin er at abonnere på kommandoerne, der sendes fra MQTT-mægleren, og reagere på dem.

### Opgave

Abonnér på kommandoer.

1. Åbn natlampeprojektet i VS Code.

1. Hvis du bruger en virtuel IoT-enhed, skal du sikre dig, at terminalen kører det virtuelle miljø. Hvis du bruger en Raspberry Pi, skal du ikke bruge et virtuelt miljø.

1. Tilføj følgende kode efter definitionerne af `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Det `server_command_topic` er det MQTT-emne, enheden abonnerer på for at modtage LED-kommandoer.

1. Tilføj følgende kode lige over hovedløkken, efter `mqtt_client.loop_start()` linjen:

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

    Denne kode definerer en funktion, `handle_command`, som læser en meddelelse som et JSON-dokument og søger efter værdien af `led_on` egenskaben. Hvis den er indstillet til `True` tændes LED'en, ellers slukkes den.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Kør koden på samme måde, som du kørte koden fra den foregående del af opgaven. Hvis du bruger en virtuel IoT-enhed, skal du sørge for, at CounterFit-appen kører, og at lyssensoren og LED'en er oprettet på de korrekte ben.

1. Juster lysniveauerne, som din fysiske eller virtuelle enhed registrerer. Meddelelser, der modtages, og kommandoer, der sendes, vises i terminalen. LED'en tændes og slukkes også afhængigt af lysniveauet.

> 💁 Du kan finde denne kode i mappen [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) eller i mappen [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Du har nu programmeret din enhed til at reagere på kommandoer fra en MQTT-mægler.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->