# Connetti il tuo dispositivo IoT al cloud - Hardware IoT virtuale e Raspberry Pi

In questa parte della lezione, connetterai il tuo dispositivo IoT virtuale o Raspberry Pi all'hub IoT, per inviare dati di telemetria e ricevere comandi.

## Connetti il dispositivo all'hub IoT

Il passo successivo consiste nel connettere il dispositivo all'hub IoT.

### Attività - connettersi all'hub IoT

1. Apri la `soil-moisture-sensor` cartella in VS Code. Se usi un dispositivo IoT virtuale, assicurati che l'ambiente virtuale sia attivo nel terminale.

1. Installa alcuni pacchetti Pip aggiuntivi:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` è una libreria per comunicare con l'hub IoT.

1. Aggiungi le seguenti importazioni all'inizio del `app.py` file, sotto le importazioni esistenti:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Questo codice importa l'SDK per comunicare con l'hub IoT.

1. Rimuovi la `import paho.mqtt.client as mqtt` riga, poiché questa libreria non è più necessaria. Rimuovi tutto il codice MQTT, compresi i nomi degli argomenti, e tutto il codice che usa `mqtt_client` e `handle_command`. Mantieni il `while True:` ciclo, elimina solo la riga `mqtt_client.publish` da questo ciclo.

1. Aggiungi il seguente codice sotto le istruzioni di importazione:

    ```python
    connection_string = "<connection string>"
    ```

    Sostituisci `<connection string>` con la stringa di connessione che hai recuperato per il dispositivo all'inizio di questa lezione.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Sotto questo codice, aggiungi quanto segue per creare un oggetto client del dispositivo in grado di comunicare con l'hub IoT e connetterlo:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Esegui questo codice. Vedrai che il dispositivo si connette.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Inviare dati di telemetria

Ora che il dispositivo è connesso, puoi inviare dati di telemetria all'hub IoT invece che al broker MQTT.

### Attività - inviare dati di telemetria

1. Aggiungi il seguente codice all'interno del `while True` ciclo, subito prima dell'istruzione sleep:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Questo codice crea un messaggio dell'hub IoT `Message` che contiene la lettura dell'umidità del suolo come stringa JSON, quindi lo invia all'hub IoT come messaggio dal dispositivo al cloud.

## Gestire i comandi

Il dispositivo deve gestire un comando proveniente dal codice del server per controllare il relè. Il comando viene inviato come richiesta di metodo diretto.

## Attività - gestire una richiesta di metodo diretto

1. Aggiungi il seguente codice prima del `while True` ciclo:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Questo definisce un metodo, `handle_method_request`, che verrà chiamato quando l'hub IoT invoca un metodo diretto. Ogni metodo diretto ha un nome e questo codice si aspetta un metodo chiamato `relay_on` per accendere il relè e `relay_off` per spegnere il relè.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. I metodi diretti richiedono una risposta che informi il codice chiamante che sono stati gestiti. Aggiungi il seguente codice alla fine della funzione `handle_method_request` per creare una risposta alla richiesta:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Questo codice invia una risposta alla richiesta di metodo diretto con un codice di stato HTTP 200 e la rimanda all'hub IoT.

1. Aggiungi il seguente codice sotto la definizione di questa funzione:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Questo codice indica al client dell'hub IoT di chiamare la funzione `handle_method_request` quando viene invocato un metodo diretto.

> 💁 Puoi trovare questo codice nei percorsi [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) oppure [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) delle cartelle.

😀 Il programma del sensore di umidità del suolo è connesso all'hub IoT!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->