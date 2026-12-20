# Usare il certificato X.509 nel codice del dispositivo - Hardware IoT virtuale e Raspberry Pi

In questa parte della lezione, collegherai il tuo dispositivo IoT virtuale o Raspberry Pi all'IoT Hub usando il certificato X.509.

## Collega il dispositivo all'IoT Hub

Il prossimo passaggio consiste nel collegare il dispositivo all'IoT Hub usando i certificati X.509.

### Attività - collegarsi all'IoT Hub

1. Copia i file della chiave e del certificato nella cartella che contiene il codice del dispositivo IoT. Se usi un Raspberry Pi tramite VS Code Remote SSH e hai creato le chiavi sul tuo PC o Mac, puoi trascinare i file nell'explorer di VS Code per copiarli.

1. Apri il `app.py` file

1. Per connetterti usando un certificato X.509, ti serviranno il nome host dell'IoT Hub e il certificato X.509. Inizia creando una variabile contenente il nome host, aggiungendo il codice seguente prima di creare il client del dispositivo:

    ```python
    host_name = "<host_name>"
    ```

    Sostituisci `<host_name>` con il nome host del tuo IoT Hub. Puoi trovarlo nella sezione `HostName` della `connection_string`. Sarà il nome del tuo IoT Hub, seguito da `.azure-devices.net`

1. Sotto, dichiara una variabile con l'ID del dispositivo:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Avrai bisogno di un'istanza della `X509` classe che contenga i file X.509. Aggiungi `X509` all'elenco delle classi importate dal `azure.iot.device` modulo:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Crea un'istanza della classe `X509` usando i file del certificato e della chiave, aggiungendo questo codice sotto la dichiarazione `host_name` :

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    In questo modo verrà creata la classe `X509` usando i file `soil-moisture-sensor-x509-cert.pem` e `soil-moisture-sensor-x509-key.pem` creati in precedenza.

1. Sostituisci la riga di codice che crea il `device_client` da una stringa di connessione con il codice seguente:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    In questo modo ti connetterai usando il certificato X.509 invece di una stringa di connessione.
    
1. Elimina la riga con la variabile `connection_string` .

1. Esegui il codice. Monitora i messaggi inviati all'IoT Hub e invia richieste di metodi diretti come prima. Vedrai il dispositivo connettersi e inviare letture dell'umidità del suolo, oltre a ricevere richieste di metodi diretti.

> 💁 Puoi trovare questo codice in [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) oppure in [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) .

😀 Il programma del sensore di umidità del suolo è connesso all'IoT Hub usando un certificato X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->