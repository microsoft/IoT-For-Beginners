# Migra la tua pianta al cloud

![Panoramica della lezione sotto forma di sketchnote](../../../../../translated_images/it/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull’immagine per una versione più grande.

Questa lezione è stata tenuta nell’ambito della serie [Progetto 2 di IoT for Beginners - Agricoltura digitale](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) di [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Connetti il tuo dispositivo al cloud con Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Quiz pre-lezione

[Quiz pre-lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Introduzione

Nella lezione precedente hai imparato a connettere la tua pianta a un broker MQTT e a controllare un relè da codice server eseguito localmente. Questo costituisce il nucleo del tipo di sistema automatico di irrigazione connesso a Internet usato per singole piante domestiche e nelle aziende agricole commerciali.

Il dispositivo IoT comunicava con un broker MQTT pubblico per illustrare i principi, ma non è il metodo più affidabile o sicuro. In questa lezione imparerai a conoscere il cloud e le funzionalità IoT offerte dai servizi cloud pubblici. Imparerai anche a migrare la tua pianta dal broker MQTT pubblico a uno di questi servizi cloud.

In questa lezione tratteremo:

* [Che cos’è il cloud?](#what-is-the-cloud)
* [Creare una sottoscrizione cloud](#create-a-cloud-subscription)
* [Servizi IoT cloud](#cloud-iot-services)
* [Creare un servizio IoT nel cloud](#create-an-iot-service-in-the-cloud)
* [Comunicare con IoT Hub](#communicate-with-iot-hub)
* [Connettere il dispositivo al servizio IoT](#connect-your-device-to-the-iot-service)

## Che cos’è il cloud?

Prima del cloud, quando un’azienda voleva fornire servizi ai propri dipendenti (come database o archiviazione di file), oppure al pubblico (come siti web), costruiva e gestiva un centro dati. Poteva trattarsi di una stanza con pochi computer o di un edificio con molti computer. L’azienda gestiva ogni aspetto, tra cui:

* Acquisto dei computer
* Manutenzione dell’hardware
* Alimentazione e raffreddamento
* Rete
* Sicurezza, compresa la protezione dell’edificio e del software sui computer
* Installazione e aggiornamento del software

Tutto questo poteva essere molto costoso, richiedere personale con competenze molto diverse ed essere molto lento da modificare quando necessario. Per esempio, se un negozio online avesse dovuto prepararsi per un’intensa stagione di festività, avrebbe dovuto pianificare con mesi di anticipo l’acquisto di altro hardware, configurarlo, installarlo e installare il software necessario per gestire le vendite. Al termine delle festività, quando le vendite fossero diminuite, si sarebbe ritrovato con computer già pagati ma inattivi fino alla stagione intensa successiva.

✅ Pensi che questo permetterebbe alle aziende di muoversi rapidamente? Se un negozio online di abbigliamento diventasse improvvisamente popolare perché una celebrità è stata vista indossare i suoi capi, riuscirebbe ad aumentare la propria capacità di calcolo abbastanza rapidamente da gestire l’improvviso aumento degli ordini?

### Il computer di qualcun altro

Il cloud viene spesso definito scherzosamente «il computer di qualcun altro». L’idea iniziale era semplice: invece di acquistare computer, si noleggia il computer di qualcun altro. Un’altra persona, un provider di cloud computing, gestirebbe enormi centri dati. Sarebbe responsabile dell’acquisto e dell’installazione dell’hardware, della gestione dell’alimentazione e del raffreddamento, della rete, della sicurezza degli edifici, degli aggiornamenti hardware e software: di tutto. In qualità di cliente, noleggeresti i computer di cui hai bisogno, aumentandone il numero quando la domanda cresce e riducendolo quando cala. Questi centri dati cloud si trovano in tutto il mondo.

![Un centro dati cloud Microsoft](../../../../../translated_images/it/azure-region-existing.73f704604f2aa6cb.webp)
![Espansione pianificata di un centro dati cloud Microsoft](../../../../../translated_images/it/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Questi centri dati possono estendersi per diversi chilometri quadrati. Le immagini qui sopra sono state scattate alcuni anni fa in un centro dati cloud Microsoft e mostrano le dimensioni iniziali e un’espansione pianificata. L’area disboscata per l’espansione supera i 5 chilometri quadrati.

> 💁 Questi centri dati richiedono così tanta energia che alcuni dispongono di centrali elettriche proprie. Date le loro dimensioni e gli ingenti investimenti dei provider cloud, di solito sono molto rispettosi dell’ambiente. Sono più efficienti di un gran numero di piccoli centri dati, funzionano perlopiù con energia rinnovabile e i provider cloud si impegnano a ridurre gli sprechi, limitare il consumo d’acqua e ripiantare foreste per compensare quelle abbattute per fare spazio alla costruzione dei centri dati. Puoi leggere ulteriori informazioni su come un provider cloud si impegna per la sostenibilità sul [sito sulla sostenibilità di Azure](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Fai qualche ricerca: informati sui principali cloud, come [Azure di Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) o [GCP di Google](https://cloud.google.com). Quanti centri dati hanno e dove si trovano nel mondo?

Usare il cloud riduce i costi per le aziende e permette loro di concentrarsi su ciò che sanno fare meglio, lasciando le competenze nel cloud computing al provider. Le aziende non devono più affittare o acquistare spazi nei centri dati, pagare diversi provider per la connettività e l’energia o assumere esperti. Possono invece pagare un’unica fattura mensile al provider cloud, che si occuperà di tutto.

Il provider cloud può quindi sfruttare le economie di scala per ridurre i costi: acquistare computer all’ingrosso a prezzi più bassi, investire in strumenti per ridurre il carico di lavoro della manutenzione e persino progettare e costruire hardware proprietario per migliorare la propria offerta cloud.

### Microsoft Azure

Azure è il cloud per sviluppatori di Microsoft ed è il cloud che userai per queste lezioni. Il video qui sotto offre una breve panoramica di Azure:

[![Video panoramico di Azure](../../../../../translated_images/it/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Creare una sottoscrizione cloud

Per usare i servizi cloud, dovrai registrarti a una sottoscrizione presso un provider cloud. Per questa lezione ti registrerai a una sottoscrizione Microsoft Azure. Se hai già una sottoscrizione Azure, puoi saltare questa attività. I dettagli della sottoscrizione descritti qui sono aggiornati alla data di redazione, ma potrebbero cambiare.

> 💁 Se segui queste lezioni tramite la tua scuola, potresti già avere a disposizione una sottoscrizione Azure. Verifica con il tuo insegnante.

Esistono due tipi diversi di sottoscrizione Azure gratuita a cui puoi registrarti:

* **Azure for Students** - È una sottoscrizione pensata per gli studenti dai 18 anni in su. Non serve una carta di credito per registrarsi e si usa l’indirizzo email della scuola per verificare di essere studenti. Al momento della registrazione riceverai 100$da spendere per le risorse cloud, oltre a servizi gratuiti, inclusa una versione gratuita di un servizio IoT. La sottoscrizione dura 12 mesi e puoi rinnovarla ogni anno in cui rimani studente.

* **Sottoscrizione gratuita Azure** - È una sottoscrizione per chi non è studente. Per registrarti alla sottoscrizione ti servirà una carta di credito, ma non ti verrà addebitato nulla: serve solo a verificare che tu sia una persona reale e non un bot. Riceverai un credito di $200 da utilizzare per qualsiasi servizio nei primi 30 giorni, oltre ai livelli gratuiti dei servizi Azure. Una volta esaurito il credito, non ti verrà addebitato nulla sulla carta, a meno che tu non passi a una sottoscrizione con pagamento a consumo.

> 💁 Microsoft offre anche una sottoscrizione Azure for Students Starter per gli studenti sotto i 18 anni, ma al momento della stesura non supporta alcun servizio IoT.

### Attività: registrarsi a una sottoscrizione cloud gratuita

Se sei uno studente dai 18 anni in su, puoi registrarti a una sottoscrizione Azure for Students. Dovrai verificare la tua identità con un indirizzo email scolastico. Puoi farlo in uno dei due modi seguenti:

* Registrati al pacchetto per studenti GitHub Student Developer Pack su [education.github.com/pack](https://education.github.com/pack). In questo modo avrai accesso a diversi strumenti e offerte, tra cui GitHub e Microsoft Azure. Dopo esserti registrato al pacchetto per sviluppatori, potrai attivare l’offerta Azure for Students.

* Registrati direttamente a un account Azure for Students su [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Se il tuo indirizzo email scolastico non viene riconosciuto, apri una [segnalazione in questo repo](https://github.com/Microsoft/IoT-For-Beginners/issues) e vedremo se è possibile aggiungerlo all’elenco degli indirizzi ammessi per Azure for Students.

Se non sei uno studente o non hai un indirizzo email scolastico valido, puoi registrarti a una sottoscrizione Azure Free.

* Registrati a una sottoscrizione Azure Free su [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Servizi IoT cloud

Il broker MQTT pubblico di test che hai usato è un ottimo strumento per imparare, ma presenta diversi svantaggi se usato in ambito commerciale:

* Affidabilità: è un servizio gratuito senza garanzie e può essere disattivato in qualsiasi momento
* Sicurezza: è pubblico, quindi chiunque potrebbe ascoltare i dati di telemetria o inviare comandi per controllare il tuo hardware
* Prestazioni: è progettato per pochi messaggi di test e non sarebbe in grado di gestire l’invio di un gran numero di messaggi
* Individuazione: non è possibile sapere quali dispositivi sono connessi

I servizi IoT nel cloud risolvono questi problemi. Sono gestiti da grandi provider cloud che investono molto nell’affidabilità e sono pronti a risolvere eventuali problemi. Integrano la sicurezza per impedire agli hacker di leggere i tuoi dati o inviare comandi non autorizzati. Offrono inoltre prestazioni elevate e possono gestire milioni di messaggi al giorno, sfruttando il cloud per adattarsi alla domanda.

> 💁 Sebbene questi vantaggi comportino un canone mensile, la maggior parte dei provider cloud offre una versione gratuita del proprio servizio IoT, con un numero limitato di messaggi al giorno o di dispositivi collegabili. Questa versione gratuita è in genere più che sufficiente per permettere a uno sviluppatore di imparare a usare il servizio. In questa lezione userai una versione gratuita.

I dispositivi IoT si connettono a un servizio cloud usando un SDK per dispositivi (una libreria che fornisce codice per usare le funzionalità del servizio), oppure direttamente tramite un protocollo di comunicazione come MQTT o HTTP. In genere, l’SDK per dispositivi è la soluzione più semplice, perché gestisce tutto al posto tuo, per esempio quali argomenti pubblicare o a cui iscriversi e come gestire la sicurezza.

![I dispositivi si connettono a un servizio tramite un SDK per dispositivi. Anche il codice del server si connette al servizio tramite un SDK](../../../../../translated_images/it/iot-service-connectivity.7e873847921a5d6f.webp)

Il tuo dispositivo comunica quindi con le altre parti dell’applicazione tramite questo servizio, in modo simile a quando hai inviato dati di telemetria e ricevuto comandi tramite MQTT. Di solito si usa un SDK del servizio o una libreria simile. I messaggi inviati dal dispositivo raggiungono il servizio, dove gli altri componenti dell’applicazione possono leggerli; è poi possibile inviare messaggi al dispositivo.

![I dispositivi senza una chiave segreta valida non possono connettersi al servizio IoT](../../../../../translated_images/it/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Questi servizi implementano la sicurezza tenendo traccia di tutti i dispositivi che possono connettersi e inviare dati. A tale scopo, possono preregistrare i dispositivi nel servizio oppure fornire loro chiavi segrete o certificati da usare per registrarsi al servizio la prima volta che si connettono. I dispositivi sconosciuti non possono connettersi: se ci provano, il servizio rifiuta la connessione e ignora i messaggi che inviano.

✅ Fai qualche ricerca: quali sono gli svantaggi di un servizio IoT aperto, a cui può connettersi qualsiasi dispositivo o codice? Riesci a trovare esempi specifici di hacker che ne hanno approfittato?

Anche altri componenti dell’applicazione possono connettersi al servizio IoT, scoprire tutti i dispositivi connessi o registrati e comunicare direttamente con loro, in gruppo o singolarmente.

> 💁 I servizi IoT offrono anche funzionalità aggiuntive e i provider cloud mettono a disposizione altri servizi e applicazioni che possono essere collegati al servizio. Per esempio, se vuoi archiviare in un database tutti i messaggi di telemetria inviati da tutti i dispositivi, di solito bastano pochi clic nello strumento di configurazione del provider cloud per collegare il servizio a un database e trasmettervi i dati.

## Creare un servizio IoT nel cloud

Ora che hai una sottoscrizione Azure, puoi registrarti a un servizio IoT. Il servizio IoT di Microsoft si chiama Azure IoT Hub.

![Logo di Azure IoT Hub](../../../../../translated_images/it/azure-iot-hub-logo.28a19de76d0a1932.webp)

Il video qui sotto offre una breve panoramica di Azure IoT Hub:

[![Video panoramico di Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Fai clic sull’immagine qui sopra per guardare un video

✅ Dedica un momento a fare qualche ricerca e leggi la panoramica di IoT Hub nella [documentazione di Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

I servizi cloud disponibili in Azure possono essere configurati tramite un portale web oppure un’interfaccia della riga di comando (CLI). Per questa attività userai la CLI.

### Attività: installare Azure CLI

Per usare Azure CLI, devi prima installarla sul tuo PC o Mac.

1. Segui le istruzioni nella [documentazione di Azure CLI](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) per installare la CLI.

1. Azure CLI supporta diverse estensioni che aggiungono funzionalità per gestire un’ampia gamma di servizi Azure. Installa l’estensione IoT eseguendo il comando seguente dalla riga di comando o dal terminale:

    ```sh
    az extension add --name azure-iot
    ```

1. Dalla riga di comando o dal terminale, esegui il comando seguente per accedere alla tua sottoscrizione Azure tramite Azure CLI.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Se hai più abbonamenti Azure, ad esempio uno fornito dalla scuola e il tuo abbonamento Azure for Students, dovrai selezionare quello che vuoi usare. Esegui il comando seguente per elencare tutti gli abbonamenti a cui hai accesso:

    ```sh
    az account list --output table
    ```

    Nell'output vedrai il nome di ogni abbonamento insieme al relativo `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Per selezionare l'abbonamento che vuoi usare, esegui il comando seguente:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Sostituisci `<SubscriptionId>` con l'ID dell'abbonamento che vuoi usare. Dopo aver eseguito questo comando, esegui di nuovo il comando per elencare i tuoi account. Vedrai che la colonna `IsDefault` sarà contrassegnata come `True` per l'abbonamento che hai appena impostato.

### Attività: creare un gruppo di risorse

I servizi Azure, come le istanze di IoT Hub, le macchine virtuali, i database o i servizi di intelligenza artificiale, sono chiamati **risorse**. Ogni risorsa deve trovarsi all'interno di un **gruppo di risorse**, un raggruppamento logico di una o più risorse.

> 💁 I gruppi di risorse ti consentono di gestire più servizi contemporaneamente. Ad esempio, una volta completate tutte le lezioni di questo progetto, puoi eliminare il gruppo di risorse e tutte le risorse al suo interno verranno eliminate automaticamente.

1. Nel mondo sono presenti diversi data center Azure, suddivisi in aree geografiche. Quando crei una risorsa Azure o un gruppo di risorse, devi specificare dove vuoi che venga creato. Esegui il comando seguente per ottenere l'elenco delle località:

    ```sh
    az account list-locations --output table
    ```

    Vedrai un elenco di località. L'elenco sarà lungo.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Annota il valore della colonna `Name` relativo all'area geografica più vicina a te. Puoi trovare le aree geografiche su una mappa nella pagina [Aree geografiche Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Esegui il comando seguente per creare un gruppo di risorse denominato `soil-moisture-sensor`. I nomi dei gruppi di risorse devono essere univoci all'interno del tuo abbonamento.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Sostituisci `<location>` con la località che hai selezionato nel passaggio precedente.

### Attività: creare un IoT Hub

Ora puoi creare una risorsa IoT Hub nel tuo gruppo di risorse.

1. Usa il comando seguente per creare la risorsa IoT Hub:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Sostituisci `<hub_name>` con un nome per il tuo hub. Il nome deve essere univoco a livello globale, ovvero nessun altro IoT Hub creato da altri può avere lo stesso nome. Questo nome viene usato in un URL che punta all'hub, quindi deve essere univoco. Usa qualcosa come `soil-moisture-sensor-` e aggiungi alla fine un identificatore univoco, ad esempio alcune parole casuali o il tuo nome.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

L'IoT Hub verrà creato. L'operazione potrebbe richiedere circa un minuto.

## Comunicare con IoT Hub

Nella lezione precedente hai usato MQTT e inviato messaggi avanti e indietro su argomenti diversi, ognuno con una funzione specifica. Invece di inviare messaggi su argomenti diversi, IoT Hub offre diversi metodi definiti per consentire al dispositivo di comunicare con l'hub oppure all'hub di comunicare con il dispositivo.

> 💁 Dietro le quinte, questa comunicazione tra IoT Hub e il dispositivo può usare MQTT, HTTPS o AMQP.

* Da dispositivo a cloud (D2C) messaggi: sono messaggi inviati da un dispositivo a IoT Hub, ad esempio dati di telemetria. Il codice dell'applicazione può quindi leggerli da IoT Hub.

    > 🎓 Dietro le quinte, IoT Hub usa un servizio Azure chiamato [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Quando scrivi codice per leggere i messaggi inviati all'hub, spesso questi vengono chiamati eventi.

* Da cloud a dispositivo (C2D) messaggi: sono messaggi inviati dal codice dell'applicazione, tramite un IoT Hub, a un dispositivo IoT

* Richieste di metodi diretti: sono messaggi inviati dal codice dell'applicazione tramite un IoT Hub a un dispositivo IoT per chiedergli di eseguire un'azione, ad esempio controllare un attuatore. Questi messaggi richiedono una risposta, in modo che il codice dell'applicazione possa verificare se sono stati elaborati correttamente.

* Gemelli del dispositivo: sono documenti JSON mantenuti sincronizzati tra il dispositivo e IoT Hub e usati per memorizzare impostazioni o altre proprietà segnalate dal dispositivo oppure da impostare sul dispositivo (note come desiderate) da IoT Hub.

IoT Hub può archiviare messaggi e richieste di metodi diretti per un periodo configurabile (che per impostazione predefinita è di un giorno), quindi se un dispositivo o il codice dell'applicazione perde la connessione, potrà comunque recuperare i messaggi inviati mentre era offline dopo essersi riconnesso. I gemelli del dispositivo vengono mantenuti permanentemente in IoT Hub, così un dispositivo può riconnettersi in qualsiasi momento e ottenere il gemello del dispositivo più aggiornato.

✅ Fai una ricerca: scopri di più su questi tipi di messaggi nelle linee guida [sulle comunicazioni da dispositivo a cloud](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)e nelle linee guida [sulle comunicazioni da cloud a dispositivo](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) nella documentazione di IoT Hub.

## Connettere il dispositivo al servizio IoT

Una volta creato l'hub, il dispositivo IoT può connettersi a esso. Solo i dispositivi registrati possono connettersi a un servizio, quindi dovrai prima registrare il tuo dispositivo. Al momento della registrazione riceverai una stringa di connessione che il dispositivo potrà usare per connettersi. Questa stringa è specifica del dispositivo e contiene informazioni su IoT Hub e sul dispositivo, oltre a una chiave segreta che consentirà a questo dispositivo di connettersi.

> 🎓 Stringa di connessione è un termine generico che indica una porzione di testo contenente i dettagli necessari per stabilire una connessione. Queste stringhe vengono usate per connettersi a IoT Hub, database e molti altri servizi. Di solito sono composte da un identificatore del servizio, ad esempio un URL, e da informazioni di sicurezza, come una chiave segreta. Vengono passate agli SDK per connettersi al servizio.

> ⚠️ Le stringhe di connessione devono essere mantenute al sicuro! La sicurezza sarà trattata più dettagliatamente in una lezione futura.

### Attività: registrare il dispositivo IoT

Il dispositivo IoT può essere registrato in IoT Hub usando l'interfaccia della riga di comando di Azure.

1. Esegui il comando seguente per registrare un dispositivo:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Sostituisci `<hub_name>` con il nome che hai usato per IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Quando il dispositivo IoT si connette a IoT Hub usando l'SDK, deve usare una stringa di connessione che fornisca l'URL dell'hub e una chiave segreta. Esegui il comando seguente per ottenere la stringa di connessione:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Sostituisci `<hub_name>` con il nome che hai usato per IoT Hub.

1. Salva la stringa di connessione mostrata nell'output, perché ti servirà più avanti.

### Attività: connettere il dispositivo IoT al cloud

Segui la guida pertinente per connettere il dispositivo IoT al cloud:

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [Computer a scheda singola - Raspberry Pi/Dispositivo IoT virtuale](single-board-computer-connect-hub.md)

### Attività: monitorare gli eventi

Per ora non aggiornerai il codice del server. Puoi invece usare l'interfaccia della riga di comando di Azure per monitorare gli eventi del dispositivo IoT.

1. Assicurati che il dispositivo IoT sia in esecuzione e invii valori di telemetria relativi all'umidità del terreno

1. Esegui il comando seguente nel prompt dei comandi o nel terminale per monitorare i messaggi inviati a IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Sostituisci `<hub_name>` con il nome che hai usato per IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Il contenuto di `payload` corrisponderà al messaggio inviato dal dispositivo IoT.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. A questi messaggi vengono aggiunte automaticamente diverse proprietà, ad esempio l'ora di invio. Queste sono note come *annotazioni*. Per visualizzare tutte le annotazioni dei messaggi, esegui il comando seguente:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Sostituisci `<hub_name>` con il nome che hai usato per IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    I valori temporali nelle annotazioni sono espressi in [tempo Unix](https://wikipedia.org/wiki/Unix_time), che rappresenta il numero di secondi trascorsi dalla mezzanotte del 1<sup>°</sup> gennaio 1970.

    Exit the event monitor when you are done.

### Attività: controllare il dispositivo IoT

Puoi anche usare l'interfaccia della riga di comando di Azure per richiamare metodi diretti sul dispositivo IoT.

1. Esegui il comando seguente nel prompt dei comandi o nel terminale per richiamare il metodo `relay_on` sul dispositivo IoT:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Sostituisci `<hub_name>` con il nome che hai usato per IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Ripeti il passaggio precedente, ma imposta `--method-name` su `relay_off`. Vedrai il relè spegnersi e l'output corrispondente dal dispositivo IoT.

---

## 🚀 Sfida

Il piano gratuito di IoT Hub consente 8.000 messaggi al giorno. Il codice che hai scritto invia messaggi di telemetria ogni 10 secondi. Quanti messaggi al giorno corrispondono a un messaggio ogni 10 secondi?

Rifletti sulla frequenza con cui dovrebbero essere inviate le misurazioni dell'umidità del terreno. Come puoi modificare il codice per rimanere entro i limiti del piano gratuito e controllare con la frequenza necessaria, ma non troppo spesso? E se volessi aggiungere un secondo dispositivo?

## Quiz al termine della lezione

[Quiz al termine della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Ripasso e studio autonomo

L'SDK di IoT Hub è open source sia per Arduino che per Python. Nei repository di codice su GitHub sono disponibili diversi esempi che mostrano come usare le varie funzionalità di IoT Hub.

* Se usi un Wio Terminal, consulta gli [esempi Arduino su GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Se usi un Raspberry Pi o un dispositivo virtuale, consulta gli [esempi Python su GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Compito

[Scopri i servizi cloud](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->