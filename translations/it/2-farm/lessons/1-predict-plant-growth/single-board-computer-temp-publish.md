# Pubblicare la temperatura - Hardware IoT virtuale e Raspberry Pi

In questa parte della lezione pubblicherai tramite MQTT i valori di temperatura rilevati dal Raspberry Pi o dal dispositivo IoT virtuale, in modo da poterli usare in seguito per calcolare i GDD.

## Pubblicare la temperatura

Una volta letta la temperatura, la si può pubblicare tramite MQTT a del codice sul «server» che leggerà i valori e li memorizzerà, pronti per essere usati nel calcolo dei GDD.

### Attività: pubblicare la temperatura

Programma il dispositivo in modo che pubblichi i dati sulla temperatura.

1. Apri il `temperature-sensor` progetto dell’app, se non è già aperto

1. Ripeti i passaggi della lezione 4 per connetterti a MQTT e inviare la telemetria. Userai lo stesso broker pubblico Mosquitto.

    I passaggi sono:

    - Aggiungi il pacchetto pip MQTT
    - Aggiungi il codice per connetterti al broker MQTT
    - Aggiungi il codice per pubblicare la telemetria

    > ⚠️ Se necessario, consulta le [istruzioni per connettersi a MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) e le [istruzioni per inviare la telemetria](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) della lezione 4.

1. Assicurati che il `client_name` rispecchi il nome di questo progetto:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Per la telemetria, invece di inviare un valore di luminosità, invia il valore della temperatura letto dal sensore DHT in una proprietà del documento JSON chiamata `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Non è necessario leggere spesso il valore della temperatura: non cambierà molto in poco tempo, quindi imposta il `time.sleep` su 10 minuti:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 La `sleep` funzione accetta il tempo in secondi, quindi, per rendere più semplice la lettura del valore, lo si passa come risultato di un calcolo. In un minuto ci sono 60 secondi, quindi 10 × (60 secondi in un minuto) dà un ritardo di 10 minuti.

1. Esegui il codice come hai fatto nella parte precedente dell’attività. Se usi un dispositivo IoT virtuale, assicurati che l’app CounterFit sia in esecuzione e che i sensori di umidità e temperatura siano stati creati sui pin corretti.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Puoi trovare questo codice nella cartella [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) oppure nella cartella [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Hai pubblicato correttamente la temperatura come telemetria dal tuo dispositivo.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->