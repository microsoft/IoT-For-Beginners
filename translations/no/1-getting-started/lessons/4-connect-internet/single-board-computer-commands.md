# Styr nattlyset ditt via Internett – virtuell IoT-maskinvare og Raspberry Pi

I denne delen av leksjonen skal du abonnere på kommandoer som sendes fra en MQTT-megler til Raspberry Pi-en din eller den virtuelle IoT-enheten din.

## Abonner på kommandoer

Neste trinn er å abonnere på kommandoene som sendes fra MQTT-megleren, og reagere på dem.

### Oppgave

Abonner på kommandoer.

1. Åpne nattlysprosjektet i VS Code.

1. Hvis du bruker en virtuell IoT-enhet, må du sørge for at terminalen kjører det virtuelle miljøet. Hvis du bruker en Raspberry Pi, skal du ikke bruke et virtuelt miljø.

1. Legg til følgende kode etter definisjonene av `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Denne `server_command_topic` er MQTT-emnet enheten abonnerer på for å motta LED-kommandoer.

1. Legg til følgende kode rett over hovedløkken, etter `mqtt_client.loop_start()` linjen:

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

    Denne koden definerer en funksjon, `handle_command`, som leser en melding som et JSON-dokument og ser etter verdien til `led_on` egenskapen. Hvis den er satt til `True` slås LED-en på, ellers slås den av.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Kjør koden på samme måte som du kjørte koden fra forrige del av oppgaven. Hvis du bruker en virtuell IoT-enhet, må du sørge for at CounterFit-appen kjører, og at lyssensoren og LED-en er opprettet på de riktige pinnene.

1. Juster lysnivåene som den fysiske eller virtuelle enheten registrerer. Meldinger som mottas og kommandoer som sendes, skrives ut i terminalen. LED-en slås også av og på avhengig av lysnivået.

> 💁 Du finner denne koden i mappen [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) eller i mappen [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Du har programmert enheten din til å reagere på kommandoer fra en MQTT-megler.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->