# Migrare la logica dell’applicazione nel cloud

![Panoramica della lezione sotto forma di sketchnote](../../../../../translated_images/it/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull’immagine per visualizzarne una versione più grande.


Questa lezione è stata tenuta nell’ambito della [serie IoT for Beginners, progetto 2 - Agricoltura digitale](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) di [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Controllare il dispositivo IoT con codice serverless](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Quiz preliminare

[Quiz preliminare](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Introduzione

Nella lezione precedente hai imparato a connettere il monitoraggio dell’umidità del terreno delle tue piante e il controllo del relè a un servizio IoT basato sul cloud. Il passo successivo consiste nello spostare nel cloud il codice server che controlla la temporizzazione del relè. In questa lezione imparerai a farlo usando funzioni serverless.

In questa lezione tratteremo:

* [Che cos’è il serverless?](#what-is-serverless)
* [Creare un’applicazione serverless](#create-a-serverless-application)
* [Creare un trigger di eventi di IoT Hub](#create-an-iot-hub-event-trigger)
* [Inviare richieste di metodo diretto dal codice serverless](#send-direct-method-requests-from-serverless-code)
* [Distribuire il codice serverless nel cloud](#deploy-your-serverless-code-to-the-cloud)

## Che cos’è il serverless?

Il serverless, o elaborazione serverless, consiste nel creare piccoli blocchi di codice eseguiti nel cloud in risposta a diversi tipi di eventi. Quando si verifica l’evento, viene eseguito il codice, a cui vengono passati i dati relativi all’evento. Questi eventi possono derivare da molte cose diverse, tra cui richieste web, messaggi inseriti in una coda, modifiche ai dati di un database o messaggi inviati a un servizio IoT da dispositivi IoT.

![Eventi inviati da un servizio IoT a un servizio serverless, tutti elaborati simultaneamente da più funzioni in esecuzione](../../../../../translated_images/it/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Se hai già usato i trigger di database, puoi pensare a questa soluzione come alla stessa cosa: codice attivato da un evento, ad esempio l’inserimento di una riga.

![Quando vengono inviati molti eventi contemporaneamente, il servizio serverless aumenta la propria capacità per eseguirli tutti nello stesso momento](../../../../../translated_images/it/serverless-scaling.f8c769adf0413fd1.webp)

Il codice viene eseguito solo quando si verifica l’evento; negli altri momenti non c’è nulla che lo mantenga attivo. Quando si verifica l’evento, il codice viene caricato ed eseguito. Questo rende il serverless molto scalabile: se si verificano molti eventi contemporaneamente, il provider cloud può eseguire la funzione tutte le volte necessarie nello stesso momento, su qualunque server abbia a disposizione. Lo svantaggio è che, se devi condividere informazioni tra gli eventi, devi salvarle da qualche parte, ad esempio in un database, invece di conservarle in memoria.

Il codice viene scritto come una funzione che riceve i dettagli dell’evento come parametro. Puoi usare un’ampia gamma di linguaggi di programmazione per scrivere queste funzioni serverless.

> 🎓 Il serverless è anche noto come Functions as a Service (FaaS) poiché ogni trigger di evento viene implementato come una funzione nel codice.

Nonostante il nome, il serverless usa effettivamente dei server. Il nome deriva dal fatto che, in qualità di sviluppatore, non devi preoccuparti dei server necessari per eseguire il codice: ti interessa soltanto che il codice venga eseguito in risposta a un evento. Il provider cloud mette a disposizione un *runtime* serverless che gestisce l’allocazione dei server, la rete, l’archiviazione, la CPU, la memoria e tutto il resto di cui il codice ha bisogno per essere eseguito. Con questo modello non puoi pagare per server, perché non c’è un server dedicato. Paghi invece per il tempo di esecuzione del codice e per la quantità di memoria utilizzata.

> 💰 Il serverless è uno dei modi più economici per eseguire codice nel cloud. Per esempio, al momento della stesura, un provider cloud consente a tutte le tue funzioni serverless di essere eseguite complessivamente 1.000.000 di volte al mese prima di iniziare ad addebitarti i costi; superata questa soglia, applica una tariffa di$0.20 USD per ogni 1.000.000 di esecuzioni. Quando il codice non è in esecuzione, non paghi.

Per chi sviluppa soluzioni IoT, il modello serverless è ideale. Puoi scrivere una funzione richiamata in risposta ai messaggi inviati da qualsiasi dispositivo IoT connesso al servizio IoT ospitato nel cloud. Il codice gestirà tutti i messaggi inviati, ma sarà in esecuzione solo quando necessario.

✅ Ripensa al codice che hai scritto come codice server in ascolto dei messaggi tramite MQTT. Come potrebbe essere eseguito nel cloud usando il serverless? Come pensi che si potrebbe modificare il codice per supportare l’elaborazione serverless?

> 💁 Il modello serverless si sta estendendo ad altri servizi cloud, oltre all’esecuzione del codice. Per esempio, nel cloud sono disponibili database serverless con un modello tariffario serverless, in cui si paga per ogni richiesta al database, come una query o un inserimento; di solito il costo dipende dalla quantità di lavoro necessaria per soddisfare la richiesta. Per esempio, una singola selezione di una riga tramite chiave primaria costa meno di un’operazione complessa che unisce molte tabelle e restituisce migliaia di righe.

## Creare un’applicazione serverless

Il servizio di elaborazione serverless di Microsoft si chiama Azure Functions.

![Il logo di Azure Functions](../../../../../translated_images/it/azure-functions-logo.1cfc8e3204c9c44a.webp)

Il breve video qui sotto offre una panoramica di Azure Functions

[![Video introduttivo ad Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Fai clic sull’immagine qui sopra per guardare un video

✅ Dedica un momento a fare qualche ricerca e a leggere la panoramica di Azure Functions nella [documentazione di Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Per scrivere funzioni Azure, si parte da un’app Azure Functions nel linguaggio che si preferisce. Azure Functions supporta immediatamente Python, JavaScript, TypeScript, C#, F#, Java e Powershell. In questa lezione imparerai a scrivere un’app Azure Functions in Python.

> 💁 Azure Functions supporta anche gestori personalizzati, così puoi scrivere le tue funzioni in qualsiasi linguaggio che supporti le richieste HTTP, compresi linguaggi meno recenti come COBOL.

Le app Functions sono costituite da uno o più *trigger* - funzioni che rispondono agli eventi. Puoi avere più trigger in un’unica app Functions, tutti con una configurazione comune. Per esempio, nel file di configurazione dell’app Functions puoi specificare i dettagli di connessione del tuo IoT Hub, e tutte le funzioni dell’app possono usarli per connettersi e rimanere in ascolto degli eventi.

### Attività - installare gli strumenti di Azure Functions

> Al momento della stesura, gli strumenti per il codice di Azure Functions non funzionano ancora completamente sui Mac con Apple Silicon per i progetti Python. Dovrai usare un Mac con processore Intel, un PC Windows o un PC Linux.

Una grande caratteristica di Azure Functions è che puoi eseguirle localmente. Lo stesso runtime usato nel cloud può essere eseguito sul tuo computer, consentendoti di scrivere codice che risponde ai messaggi IoT e di eseguirlo localmente. Puoi persino eseguire il debug del codice mentre vengono gestiti gli eventi. Quando sarai soddisfatto del codice, potrai distribuirlo nel cloud.

Gli strumenti di Azure Functions sono disponibili come CLI, nota come Azure Functions Core Tools.

1. Installa gli strumenti di base di Azure Functions seguendo le istruzioni nella [documentazione di Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Installa l’estensione Azure Functions per VS Code. Questa estensione offre supporto per la creazione, il debug e la distribuzione di funzioni Azure. Consulta la [documentazione dell’estensione Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) per istruzioni su come installare questa estensione in VS Code.

Quando distribuisci l’app Azure Functions nel cloud, deve usare una piccola quantità di archiviazione cloud per conservare elementi come i file dell’applicazione e i file di log. Quando esegui localmente l’app Functions, devi comunque connetterti all’archiviazione cloud, ma invece di usare quella effettiva puoi utilizzare un emulatore di archiviazione chiamato [Azurite](https://github.com/Azure/Azurite). Questo viene eseguito localmente, ma si comporta come l’archiviazione cloud.

> 🎓 In Azure, l’archiviazione usata da Azure Functions è un account di archiviazione di Azure. Questi account possono archiviare file, BLOB, dati in tabelle o dati in code. Puoi condividere un account di archiviazione tra più app, ad esempio un’app Functions e un’app web.

1. Azurite è un’app Node.js, quindi dovrai installare Node.js. Puoi trovare le istruzioni per il download e l’installazione sul [sito web di Node.js](https://nodejs.org/). Se usi un Mac, puoi anche installarlo da [Homebrew](https://formulae.brew.sh/formula/node).

1. Installa Azurite con il comando seguente (`npm` è uno strumento che viene installato insieme a Node.js):

    ```sh
    npm install -g azurite
    ```

1. Crea una cartella chiamata `azurite` da usare con Azurite per archiviare i dati:

    ```sh
    mkdir azurite
    ```

1. Esegui Azurite, passandogli questa nuova cartella:

    ```sh
    azurite --location azurite
    ```

    L’emulatore di archiviazione Azurite si avvierà e sarà pronto per connettersi al runtime locale di Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Attività - creare un progetto Azure Functions

La CLI di Azure Functions può essere usata per creare una nuova app Functions.

1. Crea una cartella per l’app Functions e spostati al suo interno. Chiamala `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Crea un ambiente virtuale Python all’interno di questa cartella:

    ```sh
    python3 -m venv .venv
    ```

1. Attiva l’ambiente virtuale:

    * In Windows:
        * Se usi il Prompt dei comandi o il Prompt dei comandi tramite Windows Terminal, esegui:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Se usi PowerShell, esegui:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * In macOS o Linux, esegui:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Questi comandi devono essere eseguiti dalla stessa posizione in cui hai eseguito il comando per creare l’ambiente virtuale. Non dovrai mai spostarti nella cartella `.venv` : dovresti sempre eseguire il comando di attivazione e qualsiasi comando per installare pacchetti o eseguire codice dalla cartella in cui ti trovavi quando hai creato l’ambiente virtuale.

1. Esegui il comando seguente per creare un’app Functions in questa cartella:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Verranno creati tre file all’interno della cartella corrente:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Il file `local.settings.json` contiene un’impostazione per l’account di archiviazione che userà l’app Functions. Per impostazione predefinita, il valore è vuoto e deve quindi essere impostato. Per connetterti all’emulatore di archiviazione locale Azurite, imposta questo valore come segue:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Installa i pacchetti Pip necessari usando il file requirements:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 I pacchetti Pip necessari devono essere elencati in questo file, affinché, quando l’app Functions viene distribuita nel cloud, il runtime possa installare i pacchetti corretti.

1. Per verificare che tutto funzioni correttamente, puoi avviare il runtime di Functions. Per farlo, esegui il comando seguente:

    ```sh
    func start
    ```

    Vedrai avviarsi il runtime, che segnalerà di non aver trovato funzioni trigger (di processi).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Se ricevi una notifica del firewall, concedi l’accesso, poiché l’applicazione `func` deve poter leggere e scrivere nella rete.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Puoi ignorare questi avvisi, purché l’app Functions si avvii correttamente e mostri le funzioni in esecuzione. Come indicato in [questa domanda e risposta su Microsoft Docs](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) puoi ignorarlo.

1. Arresta l’app Functions premendo `ctrl+c`.

1. Apri la cartella corrente in VS Code: puoi avviare VS Code e poi aprire questa cartella, oppure eseguire il comando seguente:

    ```sh
    code .
    ```

    VS Code rileverà il progetto Functions e mostrerà una notifica con il messaggio:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![La notifica](../../../../../translated_images/it/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Assicurati che l'ambiente virtuale Python sia attivo nel terminale di VS Code. Se necessario, arrestalo e riavvialo.

## Creare un trigger per gli eventi di IoT Hub

L'app Functions è l'involucro del tuo codice serverless. Per rispondere agli eventi di IoT Hub, puoi aggiungere a questa app un trigger di IoT Hub. Questo trigger deve connettersi al flusso di messaggi inviati a IoT Hub e rispondere a tali messaggi. Per ottenere questo flusso di messaggi, il trigger deve connettersi agli *endpoint compatibile con Event Hubs*.

IoT Hub si basa su un altro servizio di Azure chiamato Azure Event Hubs. Event Hubs è un servizio che consente di inviare e ricevere messaggi; IoT Hub lo estende aggiungendo funzionalità per i dispositivi IoT. Il modo in cui ci si connette per leggere i messaggi da IoT Hub è lo stesso che si userebbe con Event Hubs.

✅ Fai una ricerca: leggi la panoramica di Event Hubs nella [documentazione di Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). In che modo le funzionalità di base si confrontano con IoT Hub?

Per connettersi a IoT Hub, un dispositivo IoT deve usare una chiave segreta che garantisca che possano connettersi solo i dispositivi autorizzati. Lo stesso vale quando ci si connette per leggere i messaggi: il codice dovrà usare una stringa di connessione che contenga una chiave segreta e i dettagli di IoT Hub.

> 💁 La stringa di connessione predefinita che ottieni dispone delle autorizzazioni **iothubowner** , che concedono al codice che la usa autorizzazioni complete su IoT Hub. Idealmente, dovresti connetterti con il livello di autorizzazioni minimo necessario. Questo argomento sarà trattato nella prossima lezione.

Una volta stabilita la connessione del trigger, il codice all'interno della funzione verrà chiamato per ogni messaggio inviato a IoT Hub, indipendentemente dal dispositivo che lo ha inviato. Il messaggio verrà passato al trigger come parametro.

### Attività: ottenere la stringa di connessione dell'endpoint compatibile con Event Hubs

1. Nel terminale di VS Code, esegui il comando seguente per ottenere la stringa di connessione dell'endpoint compatibile con Event Hubs di IoT Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Sostituisci `<hub_name>` con il nome che hai usato per IoT Hub.

1. In VS Code, apri il file `local.settings.json` . Aggiungi il seguente valore aggiuntivo all'interno della sezione `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Sostituisci `<connection string>` con il valore del passaggio precedente. Per rendere valido il JSON, dovrai aggiungere una virgola dopo la riga precedente.

### Attività: creare un trigger di eventi

Ora sei pronto per creare il trigger di eventi.

1. Nel terminale di VS Code, esegui il comando seguente all'interno della cartella `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Viene creata una nuova Function denominata `iot-hub-trigger`. Il trigger si connetterà all'endpoint compatibile con Event Hubs di IoT Hub, quindi puoi usare un trigger di Event Hubs. Non esiste un trigger specifico per IoT Hub.

Verrà creata una cartella all'interno della cartella `soil-moisture-trigger` denominata `iot-hub-trigger` che contiene questa funzione. Al suo interno saranno presenti i seguenti file:

* `__init__.py` - questo è il file di codice Python che contiene il trigger e usa la convenzione standard per i nomi dei file Python per trasformare questa cartella in un modulo Python.

    Questo file conterrà il codice seguente:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Il nucleo del trigger è la funzione `main` . È questa funzione a essere chiamata con gli eventi di IoT Hub. La funzione ha un parametro denominato `event` che contiene un `EventHubEvent`. Ogni volta che viene inviato un messaggio a IoT Hub, la funzione viene chiamata e riceve quel messaggio come `event`, insieme alle proprietà corrispondenti alle annotazioni viste nella lezione precedente.

    The core of this function logs the event.

* `function.json` - contiene la configurazione del trigger. La configurazione principale si trova in una sezione denominata `bindings`. Un binding è il termine usato per indicare una connessione tra Azure Functions e altri servizi di Azure. Questa funzione ha un binding di input per un event hub: si connette a un event hub e riceve dati.

    > 💁 Puoi anche avere binding di output, in modo che l'output di una funzione venga inviato a un altro servizio. Ad esempio, potresti aggiungere un binding di output a un database e restituire dalla funzione l'evento di IoT Hub: verrà inserito automaticamente nel database.

    ✅ Fai una ricerca: approfondisci i binding nella documentazione sui concetti di [trigger e binding di Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    La sezione `bindings` include la configurazione del binding. I valori di interesse sono:

  * `"type": "eventHubTrigger"` - indica alla funzione che deve ascoltare gli eventi provenienti da un event hub
  * `"name": "events"` - è il nome del parametro da usare per gli eventi di Event Hubs. Corrisponde al nome del parametro della funzione `main` nel codice Python.
  * `"direction": "in"` - è un binding di input: i dati provenienti dall'event hub vengono passati alla funzione
  * `"connection": ""` - definisce il nome dell'impostazione da cui leggere la stringa di connessione. Quando l'app viene eseguita in locale, questa impostazione viene letta dal file `local.settings.json` .

    > 💁 La stringa di connessione non può essere memorizzata nel file `function.json` : deve essere letta dalle impostazioni. In questo modo si evita di esporre accidentalmente la stringa di connessione.

1. A causa di [un bug nel modello di Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), il campo `function.json` contiene un valore errato per il campo `cardinality` . Modifica questo campo da `many` a `one`:

    ```json
    "cardinality": "one",
    ```

1. Aggiorna il valore di `"connection"` nel file `function.json` in modo che punti al nuovo valore aggiunto al file `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Ricorda: deve puntare all'impostazione, non contenere la stringa di connessione effettiva.

1. La stringa di connessione contiene il valore `eventHubName` , quindi il valore corrispondente nel file `function.json` deve essere cancellato. Impostalo su una stringa vuota:

    ```json
    "eventHubName": "",
    ```

### Attività: eseguire il trigger di eventi

1. Assicurati di non eseguire il monitor degli eventi di IoT Hub. Se è in esecuzione contemporaneamente all'app Functions, quest'ultima non potrà connettersi e acquisire gli eventi.

    > 💁 Più app possono connettersi agli endpoint di IoT Hub usando diversi *gruppi di consumer*. . L'argomento sarà trattato in una lezione successiva.

1. Per eseguire l'app Functions, lancia il comando seguente dal terminale di VS Code

    ```sh
    func start
    ```

    L'app Functions verrà avviata e individuerà la funzione `iot-hub-trigger` . Elaborerà quindi tutti gli eventi inviati a IoT Hub nel corso dell'ultimo giorno.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    Ogni chiamata alla funzione sarà racchiusa in un blocco `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` nell'output, così potrai vedere quanti messaggi sono stati elaborati a ogni chiamata della funzione.

1. Assicurati che il tuo dispositivo IoT sia in esecuzione. Nell'app Functions vedrai comparire nuovi messaggi sull'umidità del suolo.

1. Arresta e riavvia l'app Functions. Vedrai che non elaborerà di nuovo i messaggi precedenti, ma solo quelli nuovi.

> 💁 VS Code supporta anche il debug delle tue Functions. Puoi impostare punti di interruzione facendo clic sul margine accanto all'inizio di ogni riga di codice oppure posizionando il cursore su una riga e selezionando *Esegui -> Attiva/disattiva punto di interruzione*, oppure premendo `F9`. Puoi avviare il debugger selezionando *Esegui -> Avvia debug*, premendo `F5`oppure selezionando il riquadro *Esegui e debug* e facendo clic sul pulsante **Avvia debug** . In questo modo puoi visualizzare i dettagli degli eventi in fase di elaborazione.

#### Risoluzione dei problemi

* Se ricevi l'errore seguente:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Verifica che Azurite sia in esecuzione e di aver impostato `AzureWebJobsStorage` nel file `local.settings.json` su `UseDevelopmentStorage=true`.

* Se ricevi l'errore seguente:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Verifica di aver impostato `cardinality` nel file `function.json` su `one`.

* Se ricevi l'errore seguente:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Verifica di aver impostato `eventHubName` nel file `function.json` su una stringa vuota.

## Inviare richieste di metodi diretti dal codice serverless

Finora l'app Functions è rimasta in ascolto dei messaggi di IoT Hub usando l'endpoint compatibile con Event Hubs. Ora devi inviare comandi al dispositivo IoT. A questo scopo si usa una connessione diversa a IoT Hub, tramite il *Registry Manager*. Registry Manager è uno strumento che consente di vedere quali dispositivi sono registrati con IoT Hub e di comunicare con essi inviando messaggi dal cloud al dispositivo, richieste di metodi diretti o aggiornamenti del gemello del dispositivo. Puoi anche usarlo per registrare, aggiornare o eliminare dispositivi IoT da IoT Hub.

Per connetterti a Registry Manager, ti serve una stringa di connessione.

### Attività: ottenere la stringa di connessione di Registry Manager

1. Per ottenere la stringa di connessione, esegui il comando seguente:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Sostituisci `<hub_name>` con il nome che hai usato per IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. In VS Code, apri il file `local.settings.json` . Aggiungi il seguente valore aggiuntivo all'interno della sezione `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Sostituisci `<connection string>` con il valore del passaggio precedente. Per rendere valido il JSON, dovrai aggiungere una virgola dopo la riga precedente.

### Attività: inviare una richiesta di metodo diretto a un dispositivo

1. L'SDK per Registry Manager è disponibile tramite un pacchetto Pip. Aggiungi la riga seguente al file `requirements.txt` per aggiungere la dipendenza da questo pacchetto:

    ```sh
    azure-iot-hub
    ```

1. Assicurati che l'ambiente virtuale sia attivato nel terminale di VS Code, quindi esegui il comando seguente per installare i pacchetti Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Aggiungi le seguenti istruzioni di importazione al file `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Queste istruzioni importano alcune librerie di sistema, oltre alle librerie necessarie per interagire con Registry Manager e inviare richieste di metodi diretti.

1. Rimuovi il codice contenuto nel metodo `main` , ma lascia il metodo stesso.

1. Nel metodo `main` , aggiungi il codice seguente:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Questo codice estrae il corpo dell'evento, che contiene il messaggio JSON inviato dal dispositivo IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Aggiungi sotto il codice seguente:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Questo codice estrae l'umidità del suolo dal messaggio. Verifica quindi il valore e, in base a esso, crea una classe helper per la richiesta di metodo diretto per il `relay_on` o per il metodo diretto `relay_off` . La richiesta del metodo non richiede un payload, quindi viene inviato un documento JSON vuoto.

1. Aggiungi sotto il codice seguente:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Questo codice carica il file `REGISTRY_MANAGER_CONNECTION_STRING` dal file `local.settings.json` . I valori contenuti in questo file sono resi disponibili come variabili di ambiente e possono essere letti usando la funzione `os.environ` , che restituisce un dizionario contenente tutte le variabili di ambiente.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Aggiungi sotto il seguente codice:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Questo codice indica al gestore del registro di inviare la richiesta del metodo diretto al dispositivo che ha inviato i dati di telemetria.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Esegui l'app Functions e assicurati che il tuo dispositivo IoT stia inviando dati. Vedrai i messaggi in fase di elaborazione e le richieste del metodo diretto in fase di invio. Sposta il sensore di umidità del suolo dentro e fuori dal terreno per osservare i valori cambiare e il relè accendersi e spegnersi

> 💁 Puoi trovare questo codice nella [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) cartella.

## Distribuire il codice serverless nel cloud

Il codice ora funziona in locale, quindi il passaggio successivo consiste nel distribuire l'app Functions nel cloud.

### Attività: creare le risorse cloud

L'app Functions deve essere distribuita in una risorsa Functions App in Azure, all'interno del gruppo di risorse che hai creato per l'hub IoT. Dovrai anche creare un account di archiviazione in Azure per sostituire quello emulato che stai eseguendo in locale.

1. Esegui il comando seguente per creare un account di archiviazione:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Sostituisci `<storage_name>` con un nome per il tuo account di archiviazione. Dovrà essere univoco a livello globale, perché farà parte dell'URL usato per accedere all'account di archiviazione. Per questo nome puoi usare solo lettere minuscole e numeri, nessun altro carattere, e la lunghezza è limitata a 24 caratteri. Usa un nome come `sms` e aggiungi alla fine un identificatore univoco, ad esempio alcune parole casuali o il tuo nome.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Esegui il comando seguente per creare una Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Sostituisci `<location>` con la località che hai usato per creare il gruppo di risorse nella lezione precedente.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Attività: caricare le impostazioni dell'applicazione

Durante lo sviluppo dell'app Functions, hai salvato alcune impostazioni nel file `local.settings.json` per le stringhe di connessione dell'hub IoT. Devono essere inserite nelle impostazioni dell'applicazione della tua Function App in Azure, in modo che il codice possa utilizzarle.

> 🎓 Il file `local.settings.json` è destinato solo alle impostazioni di sviluppo locale e non deve essere aggiunto al controllo del codice sorgente, ad esempio su GitHub. Quando l'app viene distribuita nel cloud, si usano le impostazioni dell'applicazione. Le impostazioni dell'applicazione sono coppie chiave/valore ospitate nel cloud e vengono lette dalle variabili di ambiente, nel codice o dal runtime quando connette il codice all'hub IoT.

1. Esegui il comando seguente per impostare l'impostazione `IOT_HUB_CONNECTION_STRING` nelle impostazioni dell'applicazione della Function App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Sostituisci `<functions_app_name>` con il nome che hai usato per la tua Function App.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Ripeti il passaggio precedente, ma imposta il valore di `REGISTRY_MANAGER_CONNECTION_STRING` sul valore corrispondente del tuo file `local.settings.json` .

Quando esegui questi comandi, verrà anche visualizzato un elenco di tutte le impostazioni dell'applicazione della Function App. Puoi usarlo per verificare che i valori siano impostati correttamente.

> 💁 Vedrai che per `AzureWebJobsStorage`è già impostato un valore. Nel tuo file `local.settings.json` , questo era impostato su un valore che usa l'emulatore di archiviazione locale. Quando hai creato la Function App, hai passato l'account di archiviazione come parametro e questo valore viene impostato automaticamente in questa impostazione.

### Attività: distribuire la Function App nel cloud

Ora che la Function App è pronta, puoi distribuire il codice.

1. Esegui il comando seguente dal terminale di VS Code per pubblicare la Function App:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Sostituisci `<functions_app_name>` con il nome che hai usato per la tua Function App.

Il codice verrà inserito in un pacchetto e inviato alla Function App, dove verrà distribuito e avviato. Verrà visualizzato molto output nella console, che terminerà con la conferma della distribuzione e un elenco delle funzioni distribuite. In questo caso, l'elenco conterrà solo il trigger.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Assicurati che il tuo dispositivo IoT sia in funzione. Modifica i livelli di umidità regolando l'umidità del suolo o spostando il sensore dentro e fuori dal terreno. Vedrai il relè accendersi e spegnersi al variare dell'umidità del suolo.

---

## 🚀 Sfida

Nella lezione precedente, hai gestito i tempi del relè annullando l'iscrizione ai messaggi MQTT mentre il relè era acceso e per un breve periodo dopo il suo spegnimento. Qui non puoi usare questo metodo: non puoi annullare l'iscrizione al trigger dell'hub IoT.

Pensa a diversi modi per gestire questa situazione nella tua app Functions.

## Quiz di fine lezione

[Quiz di fine lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Ripasso e studio individuale

* Approfondisci il calcolo serverless sulla [pagina di Wikipedia sul calcolo serverless](https://wikipedia.org/wiki/Serverless_computing)
* Leggi come usare il serverless in Azure, con altri esempi, nel [articolo del blog di Azure Go serverless for your IoT needs](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Scopri di più su Azure Functions sul [canale YouTube di Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Compito

[Aggiungi il controllo manuale del relè](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->