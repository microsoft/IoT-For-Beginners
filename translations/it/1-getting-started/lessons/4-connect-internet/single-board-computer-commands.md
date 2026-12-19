# Controlla la tua luce notturna tramite Internet - Hardware IoT virtuale e Raspberry Pi

In questa parte della lezione ti iscriverai ai comandi inviati da un broker MQTT al tuo Raspberry Pi o dispositivo IoT virtuale.

## Iscriversi ai comandi

Il passaggio successivo consiste nell'iscriversi ai comandi inviati dal broker MQTT e rispondere a essi.

### Attività

Iscriviti ai comandi.

1. Apri il progetto della luce notturna in VS Code.

1. Se usi un dispositivo IoT virtuale, assicurati che il terminale stia eseguendo l'ambiente virtuale. Se usi un Raspberry Pi, non utilizzerai un ambiente virtuale.

1. Aggiungi il codice seguente dopo le definizioni di `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Il `server_command_topic` è l'argomento MQTT a cui il dispositivo si iscriverà per ricevere i comandi del LED.

1. Aggiungi il codice seguente subito prima del ciclo principale, dopo la `mqtt_client.loop_start()` riga:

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

    Questo codice definisce una funzione, `handle_command`, che legge un messaggio come documento JSON e cerca il valore della proprietà `led_on` . Se è impostata su `True` il LED si accende, altrimenti si spegne.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Esegui il codice come hai fatto con quello della parte precedente dell'esercizio. Se usi un dispositivo IoT virtuale, assicurati che l'app CounterFit sia in esecuzione e che il sensore di luce e il LED siano stati creati sui pin corretti.

1. Regola i livelli di luce rilevati dal tuo dispositivo fisico o virtuale. I messaggi ricevuti e i comandi inviati verranno visualizzati nel terminale. Il LED si accenderà e spegnerà in base al livello di luce.

> 💁 Puoi trovare questo codice nella cartella [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) oppure nella cartella [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Hai programmato correttamente il tuo dispositivo affinché risponda ai comandi di un broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->