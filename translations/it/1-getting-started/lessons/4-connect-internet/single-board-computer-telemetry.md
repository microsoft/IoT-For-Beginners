# Controlla la tua lampada notturna tramite Internet - Hardware IoT virtuale e Raspberry Pi

In questa parte della lezione invierai dati di telemetria con i livelli di luminosità dal tuo Raspberry Pi o dispositivo IoT virtuale a un broker MQTT.

## Pubblicare dati di telemetria

Il passaggio successivo consiste nel creare un documento JSON con i dati di telemetria e inviarlo al broker MQTT.

### Attività

Pubblica i dati di telemetria sul broker MQTT.

1. Apri il progetto della lampada notturna in VS Code.

1. Se usi un dispositivo IoT virtuale, assicurati che il terminale stia eseguendo l'ambiente virtuale. Se usi un Raspberry Pi, non userai un ambiente virtuale.

1. Aggiungi la seguente importazione all'inizio del `app.py` file:

    ```python
    import json
    ```

    La `json` libreria viene usata per codificare i dati di telemetria come documento JSON.

1. Aggiungi quanto segue dopo la `client_name` dichiarazione:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Il `client_telemetry_topic` è l'argomento MQTT su cui il dispositivo pubblicherà i livelli di luminosità.

1. Sostituisci il contenuto del `while True:` ciclo alla fine del file con quanto segue:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Questo codice inserisce il livello di luminosità in un documento JSON e lo pubblica sul broker MQTT. Poi attende per ridurre la frequenza di invio dei messaggi.

1. Esegui il codice nello stesso modo in cui hai eseguito quello della parte precedente dell'attività. Se usi un dispositivo IoT virtuale, assicurati che l'app CounterFit sia in esecuzione e che il sensore di luminosità e il LED siano stati creati sui pin corretti.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Puoi trovare questo codice nella [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) cartella oppure nella [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) cartella.

😀 Hai inviato correttamente i dati di telemetria dal tuo dispositivo.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->