# Memorizzare i dati sulla posizione

![Panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-12.ca7f53039712a3ec.webp)

> Illustrazione di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per ingrandirla.

## Quiz prima della lezione

[Quiz prima della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Introduzione

Nella lezione precedente hai imparato a usare un sensore GPS per acquisire dati sulla posizione. Per usare questi dati per visualizzare la posizione di un camion carico di cibo e il suo percorso, occorre inviarli a un servizio IoT nel cloud e poi archiviarli da qualche parte.

In questa lezione scoprirai i diversi modi per archiviare i dati IoT e imparerai a salvare i dati del tuo servizio IoT usando codice serverless.

In questa lezione tratteremo:

* [Dati strutturati e non strutturati](#structured-and-unstructured-data)
* [Inviare dati GPS a un hub IoT](#send-gps-data-to-an-iot-hub)
* [Percorsi hot, warm e cold](#hot-warm-and-cold-paths)
* [Gestire eventi GPS con codice serverless](#handle-gps-events-using-serverless-code)
* [Account di archiviazione di Azure](#azure-storage-accounts)
* [Connettere il codice serverless all'archiviazione](#connect-your-serverless-code-to-storage)

## Dati strutturati e non strutturati

I sistemi informatici gestiscono dati, che possono presentarsi in forme e dimensioni molto diverse. Si va da singoli numeri a grandi quantità di testo, video e immagini, fino ai dati IoT. In genere i dati si possono suddividere in due categorie: *strutturati* e dati *non strutturati* .

* **I dati strutturati** sono dati caratterizzati da una struttura ben definita e rigida, che non cambia e che in genere corrisponde a tabelle di dati correlate tra loro. Un esempio sono i dati anagrafici di una persona, come il nome, la data di nascita e l'indirizzo.

* **I dati non strutturati** sono dati privi di una struttura ben definita e rigida, inclusi quelli la cui struttura può cambiare frequentemente. Un esempio sono documenti come testi o fogli di calcolo.

✅ Fai una ricerca: ti vengono in mente altri esempi di dati strutturati e non strutturati?

> 💁 Esistono anche dati semistrutturati: sono strutturati, ma non si adattano a tabelle di dati fisse

I dati IoT sono generalmente considerati dati non strutturati.

Immagina di aggiungere dispositivi IoT a una flotta di veicoli di una grande azienda agricola. Potresti voler usare dispositivi diversi per tipi diversi di veicoli. Per esempio:

* Per i veicoli agricoli, come i trattori, vorresti usare i dati GPS per assicurarti che lavorino nei campi corretti
* Per i camion per le consegne che trasportano cibo ai magazzini, vorresti usare i dati GPS, oltre ai dati sulla velocità e sull'accelerazione, per assicurarti che il conducente guidi in sicurezza, e i dati sull'identità del conducente e sull'inizio della/sosta, per garantire il rispetto delle leggi locali sull'orario di lavoro
* Per i camion refrigerati vorresti anche i dati sulla temperatura, per assicurarti che il cibo non diventi troppo caldo o troppo freddo e si deteriori durante il trasporto

Questi dati possono cambiare continuamente. Per esempio, se il dispositivo IoT si trova nella cabina di un camion, i dati che invia potrebbero variare quando cambia il rimorchio: potrebbe, ad esempio, inviare dati sulla temperatura solo quando viene usato un rimorchio refrigerato.

✅ Quali altri dati IoT potrebbero essere acquisiti? Pensa ai tipi di carichi che i camion possono trasportare, oltre ai dati di manutenzione.

I dati variano da un veicolo all'altro, ma vengono tutti inviati allo stesso servizio IoT per essere elaborati. Il servizio IoT deve poter elaborare questi dati non strutturati e archiviarli in modo che sia possibile cercarli o analizzarli, pur supportandone le diverse strutture.

### Archiviazione SQL e NoSQL

I database sono servizi che consentono di archiviare e interrogare i dati. Esistono due tipi di database: SQL e NoSQL

#### Database SQL

I primi database erano sistemi di gestione di database relazionali (RDBMS), o database relazionali. Sono anche noti come database SQL, dal nome del linguaggio Structured Query Language (SQL) usato per interagire con essi e aggiungere, rimuovere, aggiornare o interrogare i dati. Questi database sono costituiti da uno schema, ovvero un insieme ben definito di tabelle di dati, simile a un foglio di calcolo. Ogni tabella contiene più colonne con un nome. Quando inserisci dei dati, aggiungi una riga alla tabella e inserisci i valori nelle varie colonne. I dati sono così mantenuti in una struttura molto rigida: puoi lasciare vuote alcune colonne, ma se vuoi aggiungerne una devi intervenire sul database e compilare i valori per le righe esistenti. Questi database sono relazionali, perché una tabella può essere correlata a un'altra.

![Un database relazionale in cui l'ID della tabella Users è correlato alla colonna dell'ID utente della tabella purchases e l'ID della tabella products è correlato all'ID prodotto della tabella purchases](../../../../../translated_images/it/sql-database.be160f12bfccefd3.webp)

Per esempio, se archiviassi i dati personali degli utenti in una tabella, assegneresti a ciascun utente un ID univoco interno, usato in una riga della tabella contenente il nome e l'indirizzo dell'utente. Se poi volessi archiviare altri dati relativi a quell'utente, come i suoi acquisti, in un'altra tabella, inseriresti nella nuova tabella una colonna con l'ID dell'utente. Quando cerchi un utente, puoi usare il suo ID per ottenere i suoi dati personali da una tabella e i suoi acquisti da un'altra.

I database SQL sono ideali per archiviare dati strutturati e quando vuoi assicurarti che i dati corrispondano al tuo schema.

✅ Se non hai mai usato SQL, prenditi un momento per approfondire l'argomento sulla pagina [di SQL su Wikipedia](https://wikipedia.org/wiki/SQL).

Alcuni database SQL noti sono Microsoft SQL Server, MySQL e PostgreSQL.

✅ Fai una ricerca: scopri di più su alcuni di questi database SQL e sulle loro funzionalità.

#### Database NoSQL

I database NoSQL si chiamano così perché non hanno la stessa struttura rigida dei database SQL. Sono anche noti come database documentali, perché possono archiviare dati non strutturati come i documenti.

> 💁 Nonostante il nome, alcuni database NoSQL consentono di usare SQL per interrogare i dati.

![Documenti in cartelle di un database NoSQL](../../../../../translated_images/it/noqsl-database.62d24ccf5b73f60d.webp)

I database NoSQL non hanno uno schema predefinito che limiti il modo in cui vengono archiviati i dati; puoi invece inserire qualsiasi dato non strutturato, in genere usando documenti JSON. Questi documenti possono essere organizzati in cartelle, proprio come i file sul tuo computer. Ogni documento può contenere campi diversi da quelli degli altri documenti. Per esempio, se archiviassi i dati IoT dei veicoli agricoli, alcuni potrebbero contenere campi relativi all'accelerometro e alla velocità, mentre altri potrebbero contenere campi relativi alla temperatura del rimorchio. Se aggiungessi un nuovo tipo di camion, ad esempio uno dotato di bilance integrate per tenere traccia del peso dei prodotti trasportati, il dispositivo IoT potrebbe aggiungere questo nuovo campo, che verrebbe archiviato senza dover apportare modifiche al database.

Tra i database NoSQL più noti ci sono Azure CosmosDB, MongoDB e CouchDB.

✅ Fai una ricerca: scopri di più su alcuni di questi database NoSQL e sulle loro funzionalità.

In questa lezione userai l'archiviazione NoSQL per salvare i dati IoT.

## Inviare dati GPS a un hub IoT

Nella lezione precedente hai acquisito dati GPS da un sensore GPS collegato al tuo dispositivo IoT. Per archiviare questi dati IoT nel cloud, devi inviarli a un servizio IoT. Anche in questo caso userai Azure IoT Hub, lo stesso servizio IoT cloud che hai usato nel progetto precedente.

![Invio della telemetria GPS da un dispositivo IoT a IoT Hub](../../../../../translated_images/it/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Attività: inviare dati GPS a un hub IoT

1. Crea un nuovo hub IoT usando il piano gratuito.

    > ⚠️ Puoi consultare le [istruzioni per creare un hub IoT del progetto 2, lezione 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) se necessario.

    Ricordati di creare un nuovo gruppo di risorse. Assegna al nuovo gruppo di risorse il nome `gps-sensor`, e assegna al nuovo hub IoT un nome univoco basato su `gps-sensor`ad esempio `gps-sensor-<your name>`.

    > 💁 Se hai ancora l'hub IoT del progetto precedente, puoi riutilizzarlo. Quando crei gli altri servizi, ricordati di usare il nome di questo hub IoT e del gruppo di risorse a cui appartiene.

1. Aggiungi un nuovo dispositivo all'hub IoT. Chiama il dispositivo `gps-sensor`. Recupera la stringa di connessione del dispositivo.

1. Aggiorna il codice del dispositivo per inviare i dati GPS al nuovo hub IoT usando la stringa di connessione del dispositivo del passaggio precedente.

    > ⚠️ Puoi consultare le [istruzioni per connettere il dispositivo a un servizio IoT del progetto 2, lezione 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) se necessario.

1. Quando invii i dati GPS, usa il formato JSON seguente:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Invia i dati GPS ogni minuto, così non esaurirai la quota giornaliera di messaggi.

Se usi il Wio Terminal, ricordati di aggiungere tutte le librerie necessarie e di impostare l'ora usando un server NTP. Il codice dovrà anche assicurarsi di aver letto tutti i dati dalla porta seriale prima di inviare la posizione GPS, usando il codice esistente della lezione precedente. Usa il codice seguente per creare il documento JSON:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Se usi un dispositivo IoT virtuale, ricordati di installare tutte le librerie necessarie usando un ambiente virtuale.

Per il Raspberry Pi e il dispositivo IoT virtuale, usa il codice esistente della lezione precedente per ottenere i valori di latitudine e longitudine, quindi inviali nel formato JSON corretto con il codice seguente:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Puoi trovare questo codice nella cartella [del codice/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [del codice/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) oppure [del codice/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Esegui il codice del dispositivo e verifica che i messaggi vengano inviati a IoT Hub usando il comando `az iot hub monitor-events` CLI.

## Percorsi hot, warm e cold

I dati che passano da un dispositivo IoT al cloud non vengono sempre elaborati in tempo reale. Alcuni dati richiedono un'elaborazione in tempo reale, altri possono essere elaborati poco dopo e altri ancora molto più tardi. Il flusso di dati verso servizi diversi, che li elaborano in momenti diversi, viene definito percorso hot, warm o cold.

### Percorso hot

Il percorso hot riguarda i dati che devono essere elaborati in tempo reale o quasi. Si usano i dati del percorso hot per gli avvisi, per esempio per ricevere una notifica quando un veicolo si avvicina a un deposito o quando la temperatura di un camion refrigerato è troppo alta.

Per usare i dati del percorso hot, il codice risponde agli eventi non appena vengono ricevuti dai servizi cloud.

### Percorso warm

Il percorso warm riguarda i dati che possono essere elaborati poco dopo la ricezione, ad esempio per la reportistica o per analisi a breve termine. Si usano i dati del percorso warm per i rapporti giornalieri sul chilometraggio dei veicoli, basati sui dati raccolti il giorno precedente.

Dopo la ricezione, i dati del percorso warm vengono archiviati dal servizio cloud in un sistema di archiviazione a cui è possibile accedere rapidamente.

### Percorso cold

Il percorso cold riguarda i dati storici, archiviati a lungo termine per essere elaborati quando necessario. Per esempio, potresti usare il percorso cold per ottenere rapporti annuali sul chilometraggio dei veicoli o analizzare i percorsi per individuare quello più efficiente e ridurre i costi del carburante.

I dati del percorso cold vengono archiviati in data warehouse, ovvero database progettati per conservare grandi quantità di dati che non cambieranno mai e che possono essere interrogati in modo semplice e rapido. In genere, nell'applicazione cloud si pianifica un'attività regolare che, a un'ora prestabilita ogni giorno, settimana o mese, trasferisce i dati dall'archiviazione del percorso warm al data warehouse.

✅ Rifletti sui dati che hai acquisito finora in queste lezioni. Appartengono al percorso hot, warm o cold?

## Gestire eventi GPS con codice serverless

Una volta che i dati arrivano a IoT Hub, puoi scrivere codice serverless per ascoltare gli eventi pubblicati sull'endpoint compatibile con Event Hub. Questo è il percorso warm: i dati verranno archiviati e usati nella lezione successiva per creare un rapporto sul viaggio.

![Invio della telemetria GPS da un dispositivo IoT a IoT Hub, quindi ad Azure Functions tramite un trigger di Event Hub](../../../../../translated_images/it/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Attività: gestire eventi GPS con codice serverless

1. Crea un'app Azure Functions usando la CLI di Azure Functions. Usa il runtime Python e creala in una cartella chiamata `gps-trigger`, usando lo stesso nome per il progetto dell'app Functions. Assicurati di creare un ambiente virtuale da usare per questo.

    > ⚠️ Puoi consultare le [istruzioni per creare un progetto Azure Functions del progetto 2, lezione 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) se necessario.

1. Aggiungi un trigger di eventi di IoT Hub che usi l'endpoint compatibile con Event Hub di IoT Hub.

    > ⚠️ Puoi consultare le [istruzioni per creare un trigger di eventi di IoT Hub del progetto 2, lezione 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) se necessario.

1. Imposta la stringa di connessione dell'endpoint compatibile con Event Hub nel file `local.settings.json` , e usa la chiave di quella voce nel file `function.json` .

1. Usa l'app Azurite come emulatore di archiviazione locale

1. Esegui l'app Functions per verificare che riceva gli eventi dal tuo dispositivo GPS. Assicurati che anche il dispositivo IoT sia in esecuzione e invii dati GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Account di archiviazione di Azure

![Il logo di Azure Storage](../../../../../translated_images/it/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage è un servizio di archiviazione per uso generico che può archiviare dati in diversi modi. Puoi archiviare i dati come BLOB, in code, in tabelle o come file, anche contemporaneamente.

### Archiviazione BLOB

La parola *BLOB* significa oggetti binari di grandi dimensioni, ma è diventata il termine usato per qualsiasi dato non strutturato. Puoi archiviare qualsiasi dato nell'archiviazione BLOB, dai documenti JSON contenenti dati IoT ai file di immagini e filmati. L'archiviazione BLOB si basa su *contenitori*, chiamati anche bucket, in cui è possibile archiviare i dati, in modo simile alle tabelle di un database relazionale. Questi contenitori possono avere una o più cartelle per archiviare i BLOB e ogni cartella può contenerne altre, in modo simile all'organizzazione dei file sul disco rigido del computer.

In questa lezione userai l'archiviazione BLOB per archiviare dati IoT.

✅ Fai una ricerca: leggi informazioni su [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Archiviazione di tabelle

L'archiviazione di tabelle consente di archiviare dati semistrutturati. In realtà, si tratta di un database NoSQL, quindi non è necessario definire in anticipo un insieme di tabelle, ma è progettata per archiviare dati in una o più tabelle, con chiavi univoche che identificano ogni riga.

✅ Fai una ricerca: leggi informazioni su [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Archiviazione di code

L'archiviazione di code consente di archiviare in una coda messaggi fino a 64 KB. Puoi aggiungere messaggi in fondo alla coda e leggerli dalla testa. Le code conservano i messaggi a tempo indeterminato, purché ci sia ancora spazio di archiviazione disponibile; questo consente di conservare i messaggi a lungo termine e leggerli quando necessario. Ad esempio, se volessi eseguire un processo mensile per elaborare dati GPS, potresti aggiungere ogni giorno i dati a una coda per un mese e, alla fine del mese, elaborare tutti i messaggi presenti nella coda.

✅ Fai una ricerca: leggi informazioni su [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Archiviazione di file

L'archiviazione di file consiste nell'archiviazione di file nel cloud. Qualsiasi app o dispositivo può connettersi utilizzando protocolli standard del settore. Puoi scrivere file nell'archiviazione di file e poi montarla come unità sul tuo PC o Mac.

✅ Fai una ricerca: leggi informazioni su [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Connetti il codice serverless all'archiviazione

Ora l'app per le funzioni deve connettersi all'archiviazione BLOB per archiviare i messaggi di IoT Hub. Ci sono due modi per farlo:

* Nel codice della funzione, connettiti all'archiviazione BLOB usando l'SDK Python per l'archiviazione BLOB e scrivi i dati come BLOB
* Usa un'associazione di output della funzione per associare il valore restituito dalla funzione all'archiviazione BLOB e fare in modo che il BLOB venga salvato automaticamente

In questa lezione userai l'SDK Python per vedere come interagire con l'archiviazione BLOB.

![Invio di dati di telemetria GPS da un dispositivo IoT a IoT Hub, quindi ad Azure Functions tramite un trigger dell'hub eventi e infine salvataggio nell'archiviazione BLOB](../../../../../translated_images/it/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

I dati verranno salvati come BLOB JSON nel formato seguente:

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### Attività - connettere il codice serverless all'archiviazione

1. Crea un account di archiviazione di Azure. Assegnagli un nome simile a `gps<your name>`.

    > ⚠️ Se necessario, puoi consultare le [istruzioni per creare un account di archiviazione nel progetto 2, lezione 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  .

    Se hai ancora un account di archiviazione del progetto precedente, puoi riutilizzarlo.

    > 💁 Potrai usare lo stesso account di archiviazione per distribuire l'app Azure Functions più avanti in questa lezione.

1. Esegui il comando seguente per ottenere la stringa di connessione dell'account di archiviazione:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Sostituisci `<storage_name>` con il nome dell'account di archiviazione che hai creato nel passaggio precedente.

1. Aggiungi una nuova voce al `local.settings.json` file per la stringa di connessione dell'account di archiviazione, usando il valore del passaggio precedente. Assegnale il nome `STORAGE_CONNECTION_STRING`

1. Aggiungi quanto segue al `requirements.txt` file per installare i pacchetti Pip di Azure Storage:

    ```sh
    azure-storage-blob
    ```

    Installa i pacchetti di questo file nell'ambiente virtuale.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Nel `__init__.py` file relativo a `iot-hub-trigger`, aggiungi le seguenti istruzioni di importazione:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Il `json` modulo system verrà usato per leggere e scrivere JSON, il `os` modulo system verrà usato per leggere la stringa di connessione, il `uuid` modulo system verrà usato per generare un ID univoco per la lettura GPS.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Prima del metodo `main` , aggiungi la seguente funzione di supporto:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    L'SDK Python per i BLOB non dispone di un metodo di supporto per creare un contenitore se non esiste già. Questo codice caricherà la stringa di connessione dal `local.settings.json` file (oppure da Application Settings dopo la distribuzione nel cloud), quindi creerà un oggetto della classe `BlobServiceClient` per interagire con l'account di archiviazione BLOB. Poi scorre tutti i contenitori dell'account di archiviazione BLOB, cercando quello con il nome specificato. Se lo trova, restituisce una `ContainerClient` classe in grado di interagire con il contenitore per creare BLOB. Se non lo trova, il contenitore viene creato e viene restituito il client del nuovo contenitore.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. A differenza di quanto fatto con l'umidità del suolo, con questo codice vogliamo archiviare ogni evento, quindi aggiungi il codice seguente all'interno del ciclo `for event in events:` nel `main` funzione, sotto l'istruzione `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Questo codice recupera l'ID del dispositivo dai metadati dell'evento, quindi lo usa per creare un nome per il BLOB. I BLOB possono essere archiviati in cartelle e l'ID del dispositivo verrà usato come nome della cartella, così ogni dispositivo avrà tutti i propri eventi GPS in un'unica cartella. Il nome del BLOB è composto da questa cartella seguita dal nome di un documento, separati da barre, come nei percorsi di Linux e macOS (e anche di Windows, anche se Windows usa barre rovesciate). Il nome del documento è un ID univoco generato usando il `uuid` modulo Python, con il tipo di file `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Aggiungi il codice seguente sotto questo:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Questo codice recupera il client del contenitore usando la `get_or_create_container` classe di supporto, quindi ottiene un oggetto client BLOB usando il nome del BLOB. Questi client BLOB possono fare riferimento a BLOB esistenti o, come in questo caso, a un nuovo BLOB.

1. Aggiungi il codice seguente dopo questo:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Questo crea il corpo del BLOB che verrà scritto nell'archiviazione BLOB. Si tratta di un documento JSON contenente l'ID del dispositivo, l'ora in cui i dati di telemetria sono stati inviati a IoT Hub e le coordinate GPS contenute nei dati di telemetria.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Aggiungi quanto segue sotto questo codice:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Questo codice registra che un BLOB sta per essere scritto, insieme ai relativi dettagli, quindi carica il corpo del BLOB come contenuto del nuovo BLOB.

1. Esegui l'app Functions. Nell'output vedrai i BLOB scritti per tutti gli eventi GPS:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Assicurati di non eseguire contemporaneamente il monitoraggio degli eventi di IoT Hub.

> 💁 Puoi trovare questo codice nella cartella [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Attività - verificare i BLOB caricati

1. Per visualizzare i BLOB creati, puoi usare [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), uno strumento gratuito che consente di visualizzare e gestire gli account di archiviazione, oppure la CLI.

    1. Per usare la CLI, devi prima disporre di una chiave dell'account. Esegui il comando seguente per ottenere questa chiave:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Sostituisci `<storage_name>` con il nome dell'account di archiviazione.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Sostituisci `<storage_name>` con il nome dell'account di archiviazione e `<key1>` con il valore di `key1` che hai copiato nel passaggio precedente.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Scarica uno dei BLOB usando il comando seguente:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Sostituisci `<storage_name>` con il nome dell'account di archiviazione e `<key1>` con il valore di `key1` che hai copiato nel passaggio precedente.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Attività - distribuire l'app Functions nel cloud

Ora che l'app per le funzioni è operativa, puoi distribuirla nel cloud.

1. Crea una nuova app Azure Functions usando l'account di archiviazione che hai creato in precedenza. Assegnale un nome simile a `gps-sensor-` e aggiungi alla fine un identificatore univoco, ad esempio alcune parole casuali o il tuo nome.

    > ⚠️ Se necessario, puoi consultare le [istruzioni per creare un'app Functions nel progetto 2, lezione 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) .

1. Carica i valori di `IOT_HUB_CONNECTION_STRING` e `STORAGE_CONNECTION_STRING` in Application Settings

    > ⚠️ Se necessario, puoi consultare le [istruzioni per caricare Application Settings nel progetto 2, lezione 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) .

1. Distribuisci nel cloud l'app Functions locale.

    > ⚠️ Se necessario, puoi consultare le [istruzioni per distribuire l'app Functions nel progetto 2, lezione 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) .

---

## 🚀 Sfida

I dati GPS non sono perfettamente precisi e le posizioni rilevate possono essere sbagliate di alcuni metri, o anche di più, soprattutto nei tunnel e nelle zone con edifici alti.

Pensa a come la navigazione satellitare potrebbe superare questo problema. Di quali dati dispone il tuo navigatore satellitare che gli consentono di fare previsioni più accurate sulla tua posizione?

## Quiz di fine lezione

[Quiz di fine lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Ripasso e studio autonomo

* Leggi le informazioni sui dati strutturati nella [pagina sui modelli di dati di Wikipedia](https://wikipedia.org/wiki/Data_model)
* Leggi le informazioni sui dati semistrutturati nella [pagina sui dati semistrutturati di Wikipedia](https://wikipedia.org/wiki/Semi-structured_data)
* Leggi le informazioni sui dati non strutturati nella [pagina sui dati non strutturati di Wikipedia](https://wikipedia.org/wiki/Unstructured_data)
* Approfondisci Azure Storage e i diversi tipi di archiviazione nella [documentazione di Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Compito

[Esamina le associazioni delle funzioni](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->