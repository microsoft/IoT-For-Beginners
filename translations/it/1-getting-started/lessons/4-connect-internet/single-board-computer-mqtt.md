# Controlla la tua luce notturna su Internet - Hardware IoT virtuale e Raspberry Pi

Il dispositivo IoT deve essere programmato per comunicare con *test.mosquitto.org* usando MQTT per inviare valori di telemetria con la lettura del sensore di luminosità e ricevere comandi per controllare il LED.

In questa parte della lezione collegherai il tuo Raspberry Pi o dispositivo IoT virtuale a un broker MQTT.

## Installa il pacchetto client MQTT

Per comunicare con il broker MQTT, devi installare una libreria MQTT come pacchetto pip sul tuo Pi oppure nel tuo ambiente virtuale, se stai usando un dispositivo virtuale.

### Attività

Installa il pacchetto pip

1. Apri il progetto della luce notturna in VS Code.

1. Se stai usando un dispositivo IoT virtuale, assicurati che il terminale stia eseguendo l'ambiente virtuale. Se stai usando un Raspberry Pi, non userai un ambiente virtuale.

1. Esegui il seguente comando per installare il pacchetto MQTT tramite pip:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Programma il dispositivo

Il dispositivo è pronto per essere programmato.

### Attività

Scrivi il codice del dispositivo.

1. Aggiungi la seguente istruzione di importazione all'inizio del `app.py` file:

    ```python
    import paho.mqtt.client as mqtt
    ```

    La `paho.mqtt.client` libreria consente alla tua app di comunicare tramite MQTT.

1. Aggiungi il seguente codice dopo le definizioni del sensore di luminosità e del LED:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Sostituisci `<ID>` con un ID univoco che verrà usato come nome di questo client del dispositivo e, in seguito, per gli argomenti a cui il dispositivo si iscrive e su cui pubblica. Il *test.mosquitto.org* broker è pubblico e viene usato da molte persone, inclusi altri studenti che stanno svolgendo questa esercitazione. Usare un nome client MQTT e nomi degli argomenti univoci garantisce che il tuo codice non entri in conflitto con quello di nessun altro. Ti servirà anche questo ID quando creerai il codice del server più avanti in questa esercitazione.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Aggiungi il seguente codice sotto a quello appena inserito per creare un oggetto client MQTT e connetterti al broker MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Questo codice crea l'oggetto client usando l'API di callback versione 2 di Paho, con `client_id` impostato sul tuo nome client univoco. Si connette al broker MQTT pubblico e avvia un ciclo di elaborazione in esecuzione in un thread in background, in ascolto dei messaggi su tutti gli argomenti a cui è iscritto. Paho 2 richiede Python 3.7 o versioni successive; usa una versione di Python attualmente supportata.

1. Esegui il codice nello stesso modo in cui hai eseguito quello della parte precedente dell'esercitazione. Se stai usando un dispositivo IoT virtuale, assicurati che l'app CounterFit sia in esecuzione e che il sensore di luminosità e il LED siano stati creati sui pin corretti.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Puoi trovare questo codice nella cartella [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) oppure nella cartella [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Hai collegato correttamente il tuo dispositivo a un broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->