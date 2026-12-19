# Connetti il tuo dispositivo a Internet

![Una panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-4.7344e074ea68fa54.webp)

> Illustrazione della lezione di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull’immagine per visualizzarla ingrandita.

Questa lezione è stata tenuta nell’ambito della serie [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) di [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). La lezione è stata presentata in 2 video: una lezione di un’ora e un’ora di sessione di approfondimento, dedicata a esaminare più in dettaglio alcune parti della lezione e a rispondere alle domande.

[![Lezione 4: connetti il tuo dispositivo a Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lezione 4: connetti il tuo dispositivo a Internet - sessione di approfondimento](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Fai clic sulle immagini qui sopra per guardare i video

## Quiz prima della lezione

[Quiz prima della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Introduzione

La **I** in IoT sta per **Internet** : la connettività e i servizi cloud che abilitano molte delle funzionalità dei dispositivi IoT, dalla raccolta delle misurazioni dei sensori collegati al dispositivo all’invio di messaggi per controllare gli attuatori. In genere, i dispositivi IoT si connettono a un singolo servizio IoT cloud usando un protocollo di comunicazione standard; quel servizio è a sua volta collegato al resto dell’applicazione IoT, dai servizi di IA per prendere decisioni intelligenti sui dati alle app Web per il controllo o la creazione di report.

> 🎓 I dati raccolti dai sensori e inviati al cloud sono chiamati telemetria.

I dispositivi IoT possono ricevere messaggi dal cloud. Spesso i messaggi contengono comandi, ovvero istruzioni per eseguire un’azione, internamente (ad esempio riavviare il dispositivo o aggiornare il firmware), oppure tramite un attuatore (ad esempio accendendo una luce).

Questa lezione introduce alcuni dei protocolli di comunicazione che i dispositivi IoT possono usare per connettersi al cloud e i tipi di dati che possono inviare o ricevere. Inoltre, potrai sperimentare direttamente entrambe le cose, aggiungendo il controllo via Internet alla tua luce notturna e spostando la logica di controllo del LED nel codice del «server» eseguito localmente.

In questa lezione parleremo di:

* [Protocolli di comunicazione](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetria](#telemetry)
* [Comandi](#commands)

## Protocolli di comunicazione

Esistono diversi protocolli di comunicazione diffusi che i dispositivi IoT usano per comunicare con Internet. I più diffusi si basano sulla messaggistica di pubblicazione//sottoscrizione tramite una sorta di broker. I dispositivi IoT si connettono al broker, pubblicano dati di telemetria e si iscrivono ai comandi. Anche i servizi cloud si connettono al broker, si iscrivono a tutti i messaggi di telemetria e pubblicano comandi destinati a dispositivi specifici o a gruppi di dispositivi.

![I dispositivi IoT si connettono a un broker, pubblicano dati di telemetria e si iscrivono ai comandi. I servizi cloud si connettono al broker, si iscrivono a tutti i dati di telemetria e inviano comandi a dispositivi specifici.](../../../../../translated_images/it/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT è il protocollo di comunicazione più diffuso per i dispositivi IoT ed è trattato in questa lezione. Tra gli altri protocolli figurano AMQP e HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) è un protocollo di messaggistica leggero e aperto, in grado di inviare messaggi tra dispositivi. È stato progettato nel 1999 per monitorare gli oleodotti e, 15 anni dopo, IBM lo ha reso disponibile come standard aperto.

MQTT prevede un singolo broker e più client. Tutti i client si connettono al broker, che instrada i messaggi ai client pertinenti. I messaggi vengono instradati usando argomenti denominati, anziché essere inviati direttamente a un singolo client. Un client può pubblicare su un argomento e tutti i client che si sono iscritti a quell’argomento riceveranno il messaggio.

![Dispositivo IoT che pubblica dati di telemetria sull’argomento /telemetry e servizio cloud che si iscrive a tale argomento](../../../../../translated_images/it/mqtt.cbf7f21d9adc3e17.webp)

✅ Fai una ricerca. Se hai molti dispositivi IoT, come puoi assicurarti che il broker MQTT sia in grado di gestire tutti i messaggi?

### Connetti il tuo dispositivo IoT a MQTT

Il primo passo per aggiungere il controllo via Internet alla tua luce notturna è connetterla a un broker MQTT.

#### Attività

Connetti il tuo dispositivo a un broker MQTT.

In questa parte della lezione, connetterai la tua luce notturna IoT a Internet per poterla controllare da remoto. Più avanti in questa lezione, il tuo dispositivo IoT invierà tramite MQTT un messaggio di telemetria con il livello di luminosità a un broker MQTT pubblico; un codice server che scriverai tu lo riceverà. Questo codice controllerà il livello di luminosità e invierà al dispositivo un messaggio di comando che gli dirà di accendere o spegnere il LED.

Un possibile caso d’uso reale di questa configurazione potrebbe essere raccogliere i dati da più sensori di luminosità prima di decidere se accendere le luci in un luogo con molte luci, come uno stadio. In questo modo, le luci non verrebbero accese se una nuvola o un uccello oscurasse un solo sensore, mentre gli altri rilevassero una quantità sufficiente di luce.

✅ In quali altre situazioni sarebbe necessario valutare i dati di più sensori prima di inviare comandi?

Invece di affrontare la complessità di configurare un broker MQTT nell’ambito di questo compito, puoi usare un server di test pubblico che esegue [Eclipse Mosquitto](https://www.mosquitto.org), un broker MQTT open source. Questo broker di test è disponibile pubblicamente all’indirizzo [test.mosquitto.org](https://test.mosquitto.org)e non richiede la creazione di un account, il che lo rende un ottimo strumento per testare client e server MQTT.

> 💁 Questo broker di test è pubblico e non protetto. Chiunque potrebbe ascoltare ciò che pubblichi, quindi non va usato con dati che devono rimanere privati

![Diagramma di flusso del compito: vengono letti e controllati i livelli di luminosità e il LED viene controllato](../../../../../translated_images/it/assignment-1-internet-flow.3256feab5f052fd2.webp)

Segui il passaggio pertinente qui sotto per connettere il tuo dispositivo al broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Computer a scheda singola - Raspberry Pi/Dispositivo IoT virtuale](single-board-computer-mqtt.md)

### Approfondimento su MQTT

Gli argomenti possono essere organizzati in una gerarchia e i client possono iscriversi a diversi livelli della gerarchia usando caratteri jolly. Ad esempio, puoi inviare messaggi di telemetria relativi alla temperatura all’argomento `/telemetry/temperature` e messaggi relativi all’umidità all’argomento `/telemetry/humidity` ; quindi, nella tua app cloud, iscriverti all’argomento `/telemetry/*` per ricevere sia i messaggi di telemetria relativi alla temperatura sia quelli relativi all’umidità.

I messaggi possono essere inviati con un livello di qualità del servizio (QoS), che determina il livello di garanzia di ricezione del messaggio.

* Al massimo una volta: il messaggio viene inviato una sola volta e il client e il broker non fanno altro per confermarne la consegna (invio senza conferma).
* Almeno una volta: il mittente invia nuovamente il messaggio più volte finché non riceve una conferma (consegna confermata).
* Esattamente una volta: mittente e destinatario effettuano un handshake in due fasi per garantire che venga ricevuta una sola copia del messaggio (consegna garantita).

✅ In quali situazioni potrebbe essere necessaria una consegna garantita anziché un invio senza conferma?

Sebbene il nome sia Message Queueing (le iniziali di MQTT), in realtà il protocollo non supporta le code di messaggi. Ciò significa che, se un client si disconnette e poi si riconnette, non riceverà i messaggi inviati durante la disconnessione, tranne quelli che aveva già iniziato a elaborare usando il processo QoS. È possibile impostare un flag retained sui messaggi. Se è impostato, il broker MQTT memorizza l’ultimo messaggio inviato su un argomento con questo flag e lo invia ai client che in seguito si iscrivono all’argomento. In questo modo, i client riceveranno sempre il messaggio più recente.

MQTT supporta anche una funzione keep alive, che controlla se la connessione è ancora attiva durante le pause prolungate tra i messaggi.

> 🦟 [Mosquitto della Eclipse Foundation](https://mosquitto.org) offre un broker MQTT gratuito che puoi eseguire autonomamente per sperimentare con MQTT, oltre a un broker MQTT pubblico per testare il tuo codice, ospitato all’indirizzo [test.mosquitto.org](https://test.mosquitto.org).

Le connessioni MQTT possono essere pubbliche e aperte oppure crittografate e protette con nomi utente e password o certificati.

> 💁 MQTT comunica tramite TCP/IP, lo stesso protocollo di rete sottostante usato da HTTP, ma su una porta diversa. Puoi anche usare MQTT tramite WebSocket per comunicare con app Web eseguite in un browser o nei casi in cui firewall o altre regole di rete bloccano le connessioni MQTT standard.

## Telemetria

La parola telemetria deriva da radici greche che significano «misurare a distanza». La telemetria consiste nel raccogliere dati dai sensori e inviarli al cloud.

> 💁 Uno dei primi dispositivi di telemetria fu inventato in Francia nel 1874 e inviava in tempo reale a Parigi dati meteorologici e misurazioni dell’altezza della neve dal Monte Bianco. Usava cavi fisici, poiché all’epoca le tecnologie wireless non erano disponibili.

Riprendiamo l’esempio del termostato intelligente della lezione 1.

![Un termostato connesso a Internet che usa più sensori in diverse stanze](../../../../../translated_images/it/telemetry.21e5d8b97649d2eb.webp)

Il termostato è dotato di sensori di temperatura per raccogliere dati di telemetria. Probabilmente avrà un sensore di temperatura integrato e potrebbe connettersi a più sensori di temperatura esterni tramite un protocollo wireless come [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Ecco un esempio dei dati di telemetria che potrebbe inviare:

| Nome | Valore | Descrizione |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | La temperatura misurata dal sensore di temperatura integrato nel termostato |
| `livingroom_temperature` | 19 °C | La temperatura misurata da un sensore di temperatura remoto, a cui è stato assegnato il nome `livingroom` per identificare la stanza in cui si trova |
| `bedroom_temperature` | 21 °C | La temperatura misurata da un sensore di temperatura remoto, a cui è stato assegnato il nome `bedroom` per identificare la stanza in cui si trova |

Il servizio cloud può quindi usare questi dati di telemetria per decidere quali comandi inviare per controllare il riscaldamento.

### Invia dati di telemetria dal tuo dispositivo IoT

Il passo successivo per aggiungere il controllo via Internet alla tua luce notturna è inviare al broker MQTT i dati di telemetria del livello di luminosità, su un argomento dedicato alla telemetria.

#### Attività: invia dati di telemetria dal tuo dispositivo IoT

Invia al broker MQTT i dati di telemetria del livello di luminosità.

I dati vengono inviati codificati in JSON, abbreviazione di JavaScript Object Notation, uno standard per codificare i dati in testo usando coppie/chiave-valore.

✅ Se non conosci JSON, puoi saperne di più consultando la [documentazione di JSON.org](https://www.json.org/).

Segui il passaggio pertinente qui sotto per inviare i dati di telemetria dal tuo dispositivo al broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Computer a scheda singola - Raspberry Pi/Dispositivo IoT virtuale](single-board-computer-telemetry.md)

### Ricevi dati di telemetria dal broker MQTT

Inviare dati di telemetria non serve a nulla se non c’è nessuno dall’altra parte ad ascoltarli. È necessario che qualcosa ascolti i dati di telemetria del livello di luminosità per elaborarli. Questo codice «server» è il tipo di codice che distribuirai su un servizio cloud nell’ambito di un’applicazione IoT più ampia, ma qui lo eseguirai localmente sul tuo computer (oppure sul tuo Pi, se programmi direttamente lì). Il codice server consiste in un’app Python che ascolta tramite MQTT i messaggi di telemetria relativi ai livelli di luminosità. Più avanti in questa lezione, la modificherai affinché risponda con un messaggio di comando che istruisce il dispositivo ad accendere o spegnere il LED.

✅ Fai una ricerca: cosa succede ai messaggi MQTT se non c’è nessuno in ascolto?

#### Installa Python e VS Code

Se Python e VS Code non sono installati localmente, dovrai installarli entrambi per scrivere il codice del server. Se usi un dispositivo IoT virtuale o lavori sul tuo Raspberry Pi, puoi saltare questo passaggio, perché dovrebbero essere già installati e configurati.

##### Attività: installa Python e VS Code

Installa Python e VS Code.

1. Installa Python. Consulta la [pagina dei download di Python](https://www.python.org/downloads/) per le istruzioni su come installare la versione più recente di Python.

1. Installa Visual Studio Code (VS Code). Questo è l’editor che userai per scrivere in Python il codice del dispositivo virtuale. Consulta la [documentazione di VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) per le istruzioni su come installare VS Code.

    > 💁 Se preferisci usare un altro strumento, puoi usare qualsiasi IDE o editor Python per queste lezioni, ma le istruzioni faranno riferimento a VS Code.

1. Installa l’estensione Pylance per VS Code. Si tratta di un’estensione per VS Code che fornisce il supporto per il linguaggio Python. Consulta la [documentazione dell’estensione Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) per le istruzioni su come installare questa estensione in VS Code.

#### Configura un ambiente virtuale Python

Una delle potenti funzionalità di Python è la possibilità di installare [pacchetti pip](https://pypi.org) : pacchetti di codice scritti da altre persone e pubblicati su Internet. Puoi installare un pacchetto pip sul tuo computer con un solo comando e poi usarlo nel tuo codice. Userai pip per installare un pacchetto che consente di comunicare tramite MQTT.

Per impostazione predefinita, quando installi un pacchetto è disponibile ovunque sul computer e questo può causare problemi con le versioni dei pacchetti, ad esempio se un'applicazione dipende da una versione di un pacchetto che smette di funzionare quando installi una nuova versione per un'altra applicazione. Per aggirare questo problema, puoi usare un [ambiente virtuale Python](https://docs.python.org/3/library/venv.html), essenzialmente una copia di Python in una cartella dedicata. Quando installi pacchetti pip, questi vengono installati solo in quella cartella.

##### Attività - configurare un ambiente virtuale Python

Configura un ambiente virtuale Python e installa i pacchetti MQTT pip.

1. Dal terminale o dalla riga di comando, esegui quanto segue in una posizione a tua scelta per creare e aprire una nuova directory:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Ora esegui quanto segue per creare un ambiente virtuale nella cartella `.venv` cartella

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Devi richiamare esplicitamente `python3` per creare l'ambiente virtuale, nel caso in cui oltre a Python 3 sia installato anche Python 2 (la versione più recente). Se hai installato Python2, richiamando `python` verrà usato Python 2 invece di Python 3

1. Attiva l'ambiente virtuale:

    * Su Windows:
        * Se usi il Prompt dei comandi o il Prompt dei comandi tramite Windows Terminal, esegui:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Se usi PowerShell, esegui:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Su macOS o Linux, esegui:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Questi comandi devono essere eseguiti dalla stessa posizione in cui hai eseguito il comando per creare l'ambiente virtuale. Non dovrai mai spostarti nella cartella `.venv` , dovresti sempre eseguire il comando di attivazione e qualsiasi comando per installare pacchetti o eseguire codice dalla cartella in cui ti trovavi quando hai creato l'ambiente virtuale.

1. Una volta attivato l'ambiente virtuale, il comando `python` predefinito eseguirà la versione di Python usata per creare l'ambiente virtuale. Esegui quanto segue per ottenere la versione:

    ```sh
    python --version
    ```

    L'output sarà simile al seguente:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Usa una versione di Python attualmente supportata. Paho-MQTT 2 richiede Python 3.7 o versione successiva. Se la tua versione di Python è troppo vecchia, installa una versione supportata e ricrea questo ambiente virtuale.

1. Esegui i seguenti comandi per installare il pacchetto pip per [Paho-MQTT](https://pypi.org/project/paho-mqtt/), una popolare libreria MQTT.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Questo pacchetto pip verrà installato solo nell'ambiente virtuale e non sarà disponibile al di fuori di esso.

#### Scrivere il codice del server

Ora è possibile scrivere il codice del server in Python.

##### Attività - scrivere il codice del server

Scrivi il codice del server.

1. Dal terminale o dalla riga di comando, esegui quanto segue nell'ambiente virtuale per creare un file Python chiamato `app.py`:

    * Su Windows, esegui:

        ```cmd
        type nul > app.py
        ```

    * Su macOS o Linux, esegui:

        ```cmd
        touch app.py
        ```

1. Apri la cartella corrente in VS Code:

    ```sh
    code .
    ```

1. All'avvio di VS Code, verrà attivato l'ambiente virtuale Python. L'attivazione sarà indicata nella barra di stato in basso:

    ![VS Code con l'ambiente virtuale selezionato](../../../../../translated_images/it/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Se il Terminale di VS Code è già in esecuzione all'avvio di VS Code, l'ambiente virtuale non sarà attivato. La soluzione più semplice è terminare il terminale usando il pulsante **Termina l'istanza del terminale attiva** :

    ![Pulsante Termina l'istanza del terminale attiva di VS Code](../../../../../translated_images/it/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Avvia un nuovo Terminale di VS Code selezionando *Terminale -> Nuovo terminale oppure premendo `` CTRL+` ``. Il nuovo terminale caricherà l'ambiente virtuale e la chiamata per attivarlo apparirà nel terminale. Il nome dell'ambiente virtuale (`.venv`) apparirà anche nel prompt:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Apri il file `app.py` dall'esplora risorse di VS Code e aggiungi il seguente codice:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Sostituisci `<ID>` alla riga 6 con l'ID univoco che hai usato durante la creazione del codice del dispositivo.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Dal terminale di VS Code, esegui quanto segue per avviare la tua app Python:

    ```sh
    python app.py
    ```

    L'app inizierà ad ascoltare i messaggi provenienti dal dispositivo IoT.

1. Assicurati che il dispositivo sia in esecuzione e stia inviando messaggi di telemetria. Modifica i livelli di luce rilevati dal tuo dispositivo fisico o virtuale. I messaggi ricevuti verranno stampati nel terminale.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Il file app.py nell'ambiente virtuale nightlight deve essere in esecuzione affinché il file app.py nell'ambiente virtuale nightlight-server possa ricevere i messaggi inviati.

> 💁 Puoi trovare questo codice nella cartella [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Con quale frequenza deve essere inviata la telemetria?

Una considerazione importante riguardo alla telemetria è quanto spesso misurare e inviare i dati. La risposta è: dipende. Se misuri spesso, puoi reagire più rapidamente ai cambiamenti delle misurazioni, ma consumi più energia, usi più larghezza di banda, generi più dati e hai bisogno di più risorse cloud per elaborarli. Devi misurare con una frequenza sufficiente, ma non troppo spesso.

Per un termostato, misurare ogni pochi minuti è probabilmente più che sufficiente, poiché la temperatura non cambia così spesso. Se misuri solo una volta al giorno, potresti finire per riscaldare casa con le temperature notturne nel bel mezzo di una giornata soleggiata; se invece misuri ogni secondo, avrai migliaia di misurazioni della temperatura duplicate e inutili, che consumeranno la velocità e la larghezza di banda Internet degli utenti (un problema per chi ha piani con larghezza di banda limitata), consumeranno più energia, il che può essere un problema per dispositivi a batteria come i sensori remoti, e aumenteranno i costi delle risorse di cloud computing del provider per elaborare e archiviare i dati.

Se monitori i dati di un macchinario in una fabbrica il cui guasto potrebbe causare danni catastrofici e milioni di dollari di mancati ricavi, potrebbe essere necessario misurare più volte al secondo. È meglio sprecare larghezza di banda che perdere dati di telemetria che indicano che una macchina deve essere fermata e riparata prima che si rompa.

> 💁 In questa situazione, potresti valutare l'uso di un dispositivo edge per elaborare prima la telemetria e ridurre la dipendenza da Internet.

### Perdita di connettività

Le connessioni Internet possono essere inaffidabili e le interruzioni sono frequenti. Cosa dovrebbe fare un dispositivo IoT in queste circostanze: perdere i dati oppure conservarli fino al ripristino della connettività? Anche in questo caso, la risposta è: dipende.

Per un termostato, probabilmente i dati possono essere eliminati non appena viene effettuata una nuova misurazione della temperatura. Al sistema di riscaldamento non importa che 20 minuti fa ci fossero 20,5 °C se ora la temperatura è di 19 °C: è la temperatura attuale a determinare se il riscaldamento debba essere acceso o spento.

Per i macchinari potresti voler conservare i dati, soprattutto se vengono usati per individuare tendenze. Esistono modelli di apprendimento automatico in grado di rilevare anomalie nei flussi di dati analizzando i dati di un periodo definito (ad esempio l'ultima ora) e individuando i dati anomali. Questa tecnica viene spesso usata per la manutenzione predittiva, per cercare segnali che indicano che qualcosa potrebbe rompersi a breve, così da poterlo riparare o sostituire prima che accada. Potresti voler inviare ogni singolo dato di telemetria di una macchina, affinché possa essere elaborato per rilevare anomalie; così, quando il dispositivo IoT potrà riconnettersi, invierà tutti i dati di telemetria generati durante l'interruzione di Internet.

Chi progetta dispositivi IoT dovrebbe anche valutare se questi possano essere usati durante un'interruzione di Internet o in caso di perdita del segnale dovuta alla posizione. Un termostato intelligente dovrebbe essere in grado di prendere alcune decisioni limitate per controllare il riscaldamento se non può inviare telemetria al cloud a causa di un'interruzione.

[![Questa Ferrari è rimasta bloccata perché qualcuno ha provato ad aggiornarla sottoterra, dove non c'è copertura cellulare](../../../../../translated_images/it/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Per gestire una perdita di connettività tramite MQTT, il codice del dispositivo e quello del server dovranno garantire la consegna dei messaggi, se necessario, ad esempio richiedendo che tutti i messaggi inviati ricevano una risposta tramite messaggi aggiuntivi su un topic di risposta e, in caso contrario, accodandoli manualmente per inviarli di nuovo in seguito.

## Comandi

I comandi sono messaggi inviati dal cloud a un dispositivo per istruirlo a fare qualcosa. Nella maggior parte dei casi comportano l'invio di un qualche tipo di output tramite un attuatore, ma possono anche essere istruzioni rivolte al dispositivo stesso, ad esempio riavviarsi o raccogliere ulteriore telemetria e restituirla come risposta al comando.

![Un termostato connesso a Internet che riceve un comando per accendere il riscaldamento](../../../../../translated_images/it/commands.d6c06bbbb3a02cce.webp)

Un termostato potrebbe ricevere dal cloud un comando per accendere il riscaldamento. In base ai dati di telemetria di tutti i sensori, se il servizio cloud decide che il riscaldamento deve essere acceso, invia il comando pertinente.

### Inviare comandi al broker MQTT

Il passo successivo per la nostra luce notturna controllata via Internet consiste nel far sì che il codice del server invii un comando al dispositivo IoT per controllare la luce in base ai livelli di luminosità rilevati.

1. Apri il codice del server in VS Code

1. Aggiungi la riga seguente dopo la dichiarazione di `client_telemetry_topic` per definire il topic a cui inviare i comandi:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Aggiungi il seguente codice alla fine della funzione `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Questo invia un messaggio JSON al topic dei comandi con il valore di `led_on` impostato su true o false a seconda che la luminosità sia inferiore a 300. Se la luminosità è inferiore a 300, viene inviato true per indicare al dispositivo di accendere il LED.

1. Esegui il codice come prima

1. Modifica i livelli di luce rilevati dal tuo dispositivo fisico o virtuale. I messaggi ricevuti e i comandi inviati verranno visualizzati nel terminale:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 La telemetria e i comandi vengono inviati ciascuno su un unico topic. Ciò significa che la telemetria di più dispositivi apparirà sullo stesso topic della telemetria e i comandi per più dispositivi appariranno sullo stesso topic dei comandi. Se volessi inviare un comando a un dispositivo specifico, potresti usare più topic, denominati con un ID dispositivo univoco, ad esempio `/commands/device1`, `/commands/device2`. In questo modo, un dispositivo può ascoltare solo i messaggi destinati a quel dispositivo.

> 💁 Puoi trovare questo codice nella cartella [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Gestire i comandi sul dispositivo IoT

Ora che il server invia i comandi, puoi aggiungere codice al dispositivo IoT per gestirli e controllare il LED.

Segui il passaggio pertinente qui sotto per ascoltare i comandi provenienti dal broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Computer a scheda singola - Raspberry Pi/Dispositivo IoT virtuale](single-board-computer-commands.md)

Dopo aver scritto ed eseguito questo codice, prova a modificare i livelli di luce. Osserva l'output del server e del dispositivo e il LED mentre cambi i livelli di luce.

### Perdita di connettività

Cosa dovrebbe fare un servizio cloud se deve inviare un comando a un dispositivo IoT non connesso? Anche in questo caso, la risposta è: dipende.

Se il comando più recente sostituisce uno precedente, probabilmente i comandi precedenti possono essere ignorati. Se un servizio cloud invia un comando per accendere il riscaldamento e poi ne invia uno per spegnerlo, il comando di accensione può essere ignorato e non inviato nuovamente.

Se i comandi devono essere elaborati in sequenza, ad esempio alzare il braccio di un robot e poi chiudere una pinza, devono essere inviati nell'ordine corretto una volta ripristinata la connettività.

✅ Se necessario, come potrebbe il codice del dispositivo o del server garantire che i comandi vengano sempre inviati ed elaborati nell'ordine corretto tramite MQTT?

---

## 🚀 Sfida

La sfida delle ultime tre lezioni consisteva nell'elencare quanti più dispositivi IoT possibile presenti a casa, a scuola o sul posto di lavoro e stabilire se fossero basati su microcontrollori, su computer a scheda singola o persino su una combinazione di entrambi, oltre a riflettere sui sensori e sugli attuatori che utilizzano.

Per questi dispositivi, pensa a quali messaggi potrebbero inviare o ricevere. Quali dati di telemetria inviano? Quali messaggi o comandi potrebbero ricevere? Pensi che siano sicuri?

## Quiz post-lezione

[Quiz post-lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Ripasso e studio autonomo

Scopri di più su MQTT nella [pagina di Wikipedia su MQTT](https://wikipedia.org/wiki/MQTT).

Prova a eseguire autonomamente un broker MQTT usando [Mosquitto](https://www.mosquitto.org) e connettiti a esso dal tuo dispositivo IoT e dal codice del server.

> 💁 Suggerimento: per impostazione predefinita, Mosquitto non consente connessioni anonime (ovvero connessioni senza nome utente e password), e non consente connessioni dall'esterno del computer su cui è in esecuzione.
> Puoi risolvere il problema con un [`mosquitto.conf` file di configurazione](https://www.mosquitto.org/man/mosquitto-conf-5.html) che contenga quanto segue:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Attività

[Confronta MQTT con altri protocolli di comunicazione, mettendone in evidenza analogie e differenze](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->