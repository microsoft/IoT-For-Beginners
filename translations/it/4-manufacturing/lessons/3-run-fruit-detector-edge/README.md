# Esegui il rilevatore di frutta all'edge

![Una panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-17.bc333c3c35ba8e42.webp)

> Illustrazione di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per visualizzarne una versione più grande.

Questo video offre una panoramica sull'esecuzione di classificatori di immagini su dispositivi IoT, l'argomento trattato in questa lezione.

[![Custom Vision AI su Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Quiz pre-lezione

[Quiz pre-lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Introduzione

Nell'ultima lezione hai usato il classificatore di immagini per classificare la frutta matura e quella acerba, inviando tramite Internet a un servizio cloud un'immagine acquisita dalla fotocamera del dispositivo IoT. Queste chiamate richiedono tempo, costano denaro e, a seconda del tipo di dati immagine utilizzati, possono comportare implicazioni per la privacy.

In questa lezione imparerai a eseguire modelli di apprendimento automatico (ML) all'edge, ovvero su dispositivi IoT connessi alla tua rete anziché nel cloud. Scoprirai i vantaggi e gli svantaggi dell'edge computing rispetto al cloud computing, come distribuire il modello di IA all'edge e come accedervi dal dispositivo IoT.

In questa lezione tratteremo:

* [Edge computing](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Registrare un dispositivo IoT Edge](#register-an-iot-edge-device)
* [Configurare un dispositivo IoT Edge](#set-up-an-iot-edge-device)
* [Esportare il modello](#export-your-model)
* [Preparare il container per la distribuzione](#prepare-your-container-for-deployment)
* [Distribuire il container](#deploy-your-container)
* [Usare il dispositivo IoT Edge](#use-your-iot-edge-device)

## Edge computing

L'edge computing consiste nell'elaborare i dati IoT il più vicino possibile al punto in cui vengono generati. Invece di eseguire questa elaborazione nel cloud, la si sposta al margine del cloud, ovvero nella rete interna.

![Diagramma dell'architettura che mostra i servizi Internet nel cloud e i dispositivi IoT in una rete locale](../../../../../translated_images/it/cloud-without-edge.b4da641f6022c95e.webp)

Nelle lezioni finora svolte, hai usato dispositivi che raccolgono dati e li inviano al cloud per l'analisi, l'esecuzione di funzioni serverless o l'elaborazione tramite modelli di IA.

![Diagramma dell'architettura che mostra i dispositivi IoT connessi a dispositivi edge in una rete locale e questi ultimi connessi al cloud](../../../../../translated_images/it/cloud-with-edge.1e26462c62c126fe.webp)

L'edge computing consiste nello spostare alcuni servizi cloud fuori dal cloud e su computer che operano sulla stessa rete dei dispositivi IoT, comunicando con il cloud solo quando necessario. Ad esempio, puoi eseguire modelli di IA su dispositivi edge per analizzare la maturazione della frutta e inviare al cloud solo i dati analitici, come il numero di frutti maturi rispetto a quelli acerbi.

✅ Rifletti sulle applicazioni IoT che hai creato finora. Quali parti potrebbero essere spostate all'edge?

### Vantaggi

I vantaggi dell'edge computing sono:

1. **Velocità** - L'edge computing è ideale per i dati sensibili al fattore tempo, perché le azioni vengono eseguite sulla stessa rete del dispositivo, anziché effettuare chiamate tramite Internet. Questo consente velocità maggiori, poiché le reti interne possono essere notevolmente più rapide delle connessioni Internet e i dati devono percorrere una distanza molto più breve.

    > 💁 Anche se i cavi in fibra ottica utilizzati per le connessioni Internet permettono ai dati di viaggiare alla velocità della luce, questi possono impiegare tempo per raggiungere i provider cloud dall'altra parte del mondo. Ad esempio, se invii dati dall'Europa a servizi cloud negli Stati Uniti, occorrono almeno 28 ms perché attraversino l'Atlantico in un cavo in fibra ottica. Questo senza considerare il tempo necessario per raggiungere il cavo transatlantico, convertire i segnali elettrici in segnali luminosi e viceversa dall'altra parte, e passare infine dal cavo in fibra ottica al provider cloud.

    L'edge computing richiede anche meno traffico di rete, riducendo il rischio che i dati rallentino a causa della congestione sulla larghezza di banda limitata disponibile per una connessione Internet.

1. **Accessibilità da remoto** - L'edge computing è efficace quando la connettività è limitata o assente, oppure è troppo costosa per essere utilizzata continuamente. Ad esempio, quando si opera in aree colpite da catastrofi umanitarie, dove le infrastrutture sono limitate, o nei paesi in via di sviluppo.

1. **Costi inferiori** - Raccogliere, archiviare e analizzare i dati e attivare azioni sul dispositivo edge riduce l'utilizzo dei servizi cloud e può diminuire il costo complessivo dell'applicazione IoT. Di recente sono aumentati i dispositivi progettati per l'edge computing, come le schede di accelerazione IA, ad esempio [Jetson Nano di NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), che può eseguire carichi di lavoro IA usando hardware basato su GPU su dispositivi che costano meno di 100 dollari statunitensi.$100.

1. **Privacy e sicurezza** - Con l'edge computing, i dati rimangono sulla rete e non vengono caricati nel cloud. Questa soluzione è spesso preferibile per le informazioni sensibili e i dati personali identificabili, soprattutto perché non è necessario conservare i dati dopo averli analizzati, riducendo notevolmente il rischio di fughe di dati. Ne sono un esempio i dati medici e le riprese delle telecamere di sicurezza.

1. **Gestione dei dispositivi non sicuri** - Se hai dispositivi con vulnerabilità di sicurezza note che non vuoi connettere direttamente alla rete o a Internet, puoi collegarli a una rete separata con un dispositivo IoT Edge gateway. Questo dispositivo edge può anche essere connesso alla rete più ampia o a Internet e gestire il flusso di dati in entrambe le direzioni.

1. **Supporto per dispositivi incompatibili** - Se hai dispositivi che non possono connettersi a IoT Hub, ad esempio dispositivi che possono connettersi solo tramite HTTP o che dispongono solo di Bluetooth per la connessione, puoi usare un dispositivo IoT Edge come gateway, inoltrando i messaggi a IoT Hub.

✅ Fai una ricerca: quali altri vantaggi potrebbe offrire l'edge computing?

### Svantaggi

L'edge computing presenta anche degli svantaggi; in alcuni casi il cloud può essere la scelta preferibile:

1. **Scalabilità e flessibilità** - Il cloud computing può adattarsi in tempo reale alle esigenze di rete e di dati aggiungendo o riducendo server e altre risorse. Per aggiungere altri computer edge è necessario installare manualmente altri dispositivi.

1. **Affidabilità e resilienza** - Il cloud computing offre più server, spesso distribuiti in più località, per garantire ridondanza e ripristino in caso di emergenza. Per ottenere lo stesso livello di ridondanza all'edge occorrono ingenti investimenti e molto lavoro di configurazione.

1. **Manutenzione** - I provider di servizi cloud provvedono alla manutenzione e agli aggiornamenti del sistema.

✅ Fai una ricerca: quali altri svantaggi potrebbe avere l'edge computing?

Gli svantaggi sono essenzialmente l'opposto dei vantaggi dell'uso del cloud: devi creare e gestire questi dispositivi autonomamente, anziché affidarti all'esperienza e alla capacità operativa dei provider cloud.

Alcuni rischi sono mitigati dalla natura stessa dell'edge computing. Ad esempio, se un dispositivo edge in una fabbrica raccoglie dati dai macchinari, non devi preoccuparti di alcuni scenari di ripristino in caso di emergenza. Se la fabbrica rimane senza corrente, non serve un dispositivo edge di riserva, perché anche i macchinari che generano i dati elaborati dal dispositivo edge saranno senza alimentazione.

Nei sistemi IoT, spesso è preferibile combinare cloud ed edge computing, sfruttando ciascun servizio in base alle esigenze del sistema, dei suoi clienti e di chi lo gestisce.

## Azure IoT Edge

![Il logo di Azure IoT Edge](../../../../../translated_images/it/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge è un servizio che consente di spostare i carichi di lavoro dal cloud all'edge. Configuri un dispositivo come dispositivo edge e dal cloud puoi distribuirvi del codice. Questo ti permette di combinare le funzionalità del cloud e dell'edge.

> 🎓 *Carichi di lavoro* è un termine che indica qualsiasi servizio che svolge un'attività, come i modelli di IA, le applicazioni o le funzioni serverless.

Ad esempio, puoi addestrare un classificatore di immagini nel cloud e poi distribuirlo dal cloud a un dispositivo edge. Il dispositivo IoT invia quindi le immagini al dispositivo edge per classificarle, anziché inviarle tramite Internet. Se devi distribuire una nuova versione del modello, puoi addestrarla nel cloud e usare IoT Edge per aggiornare il modello sul dispositivo edge con la nuova versione.

> 🎓 Il software distribuito in IoT Edge è detto *moduli*. Per impostazione predefinita, IoT Edge esegue moduli che comunicano con IoT Hub, come i moduli `edgeAgent` e `edgeHub` . Quando distribuisci un classificatore di immagini, questo viene distribuito come modulo aggiuntivo.

IoT Edge è integrato in IoT Hub, quindi puoi gestire i dispositivi edge con lo stesso servizio che useresti per gestire i dispositivi IoT, con lo stesso livello di sicurezza.

IoT Edge esegue codice da *container* - applicazioni autonome eseguite in isolamento rispetto alle altre applicazioni del computer. Quando esegui un container, questo si comporta come un computer separato all'interno del tuo, con software, servizi e applicazioni propri. Nella maggior parte dei casi, i container non possono accedere a nulla sul computer, a meno che tu non scelga di condividere elementi come una cartella. Il container rende quindi disponibili i servizi tramite una porta aperta, a cui puoi connetterti o che puoi esporre alla rete.

![Una richiesta Web reindirizzata a un container](../../../../../translated_images/it/container-web-browser.4ee81dd4f0d8838c.webp)

Ad esempio, puoi avere un container con un sito Web in esecuzione sulla porta 80, la porta HTTP predefinita, e puoi esporlo dal computer usando anch'esso la porta 80.

✅ Fai una ricerca: approfondisci i container e servizi come Docker o Moby.

Puoi usare Custom Vision per scaricare classificatori di immagini e distribuirli come container, eseguiti direttamente su un dispositivo oppure distribuiti tramite IoT Edge. Una volta avviati in un container, è possibile accedervi usando la stessa API REST della versione cloud, ma con l'endpoint che punta al dispositivo Edge su cui è in esecuzione il container.

## Registrare un dispositivo IoT Edge

Per usare un dispositivo IoT Edge, è necessario registrarlo in IoT Hub.

### Attività - registrare un dispositivo IoT Edge

1. Crea un hub IoT nel gruppo di risorse `fruit-quality-detector` . Assegnagli un nome univoco basato su `fruit-quality-detector`.

1. Registra un dispositivo IoT Edge chiamato `fruit-quality-detector-edge` nel tuo IoT Hub. Il comando per farlo è simile a quello usato per registrare un dispositivo non edge, ma è necessario specificare il flag `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Sostituisci `<hub_name>` con il nome del tuo IoT Hub.

1. Ottieni la stringa di connessione del dispositivo con il comando seguente:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Sostituisci `<hub_name>` con il nome del tuo IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Configurare un dispositivo IoT Edge

Dopo aver creato la registrazione del dispositivo edge in IoT Hub, puoi configurare il dispositivo edge.

### Attività - installare e avviare IoT Edge Runtime

**IoT Edge Runtime esegue solo container Linux.** Può essere eseguito su Linux oppure su Windows usando macchine virtuali Linux.

* Se usi un Raspberry Pi come dispositivo IoT, questo esegue una versione supportata di Linux e può ospitare IoT Edge Runtime. Segui la guida [Installare Azure IoT Edge per Linux nella documentazione Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) per installare IoT Edge e impostare la stringa di connessione.

    > 💁 Ricorda: Raspberry Pi OS è una variante di Debian Linux.

* Se non usi un Raspberry Pi, ma hai un computer Linux, puoi eseguire IoT Edge Runtime. Segui la guida [Installare Azure IoT Edge per Linux nella documentazione Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) per installare IoT Edge e impostare la stringa di connessione.

* Se usi Windows, puoi installare IoT Edge Runtime in una macchina virtuale Linux seguendo la sezione [Installare e avviare IoT Edge Runtime della guida introduttiva sulla distribuzione del primo modulo IoT Edge in un dispositivo Windows, nella documentazione Microsoft](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Puoi interrompere la procedura quando arrivi alla sezione *Distribuire un modulo* .

* Se usi macOS, puoi creare una macchina virtuale (VM) nel cloud da usare come dispositivo IoT Edge. Si tratta di computer che puoi creare nel cloud e raggiungere tramite Internet. Puoi creare una VM Linux con IoT Edge già installato. Segui la guida [Creare una macchina virtuale con IoT Edge](vm-iotedge.md) per le istruzioni.

## Esportare il modello

Per eseguire il classificatore all'edge, è necessario esportarlo da Custom Vision. Custom Vision può generare due tipi di modelli: standard e compatti. I modelli compatti usano diverse tecniche per ridurre le dimensioni del modello, rendendolo abbastanza piccolo da poter essere scaricato e distribuito sui dispositivi IoT.

Quando hai creato il classificatore di immagini, hai usato il dominio *Food* , una versione del modello ottimizzata per l'addestramento su immagini di cibo. In Custom Vision puoi modificare il dominio del progetto e usare i dati di addestramento per addestrare un nuovo modello con il nuovo dominio. Tutti i domini supportati da Custom Vision sono disponibili in versione standard e compatta.

### Attività - addestrare il modello usando il dominio Food (compatto) -

1. Apri il portale Custom Vision all'indirizzo [CustomVision.ai](https://customvision.ai) e accedi se non lo hai già aperto. Quindi apri il tuo `fruit-quality-detector` progetto.

1. Seleziona il pulsante **Impostazioni** , ovvero (l'icona ⚙)

1. Nell'elenco *Domini* , seleziona *Food (compatto.)*

1. In *Esporta funzionalità*, assicurati che *Piattaforme di base (Tensorflow, CoreML, ONNX, ...)* sia selezionato.

1. In fondo alla pagina Impostazioni, seleziona **Salva modifiche**.

1. Riaddestra il modello con il pulsante **Addestra** selezionando *Addestramento rapido*.

### Attività - esportare il modello

Una volta addestrato, il modello deve essere esportato come contenitore.

1. Seleziona la scheda **Prestazioni** e trova l'ultima iterazione addestrata usando il dominio compatto.

1. Seleziona il pulsante **Esporta** in alto.

1. Seleziona **DockerFile**, e scegli una versione compatibile con il tuo dispositivo edge:

    * Se esegui IoT Edge su un computer Linux, un computer Windows o una macchina virtuale, seleziona la versione *Linux* .
    * Se esegui IoT Edge su un Raspberry Pi, seleziona la versione *ARM (Raspberry Pi 3)* .

    > 🎓 Docker è uno degli strumenti più diffusi per la gestione dei contenitori e un DockerFile è un insieme di istruzioni per configurare il contenitore.

1. Seleziona **Esporta** per fare in modo che Custom Vision crei i file pertinenti, quindi **Scarica** per scaricarli in un file zip.

1. Salva i file sul computer, quindi decomprimi la cartella.

## Preparare il contenitore per la distribuzione

![I contenitori vengono creati e poi caricati in un registro di contenitori, da cui vengono distribuiti a un dispositivo edge tramite IoT Edge](../../../../../translated_images/it/container-edge-flow.c246050dd60ceefd.webp)

Dopo aver scaricato il modello, è necessario integrarlo in un contenitore e poi caricarlo in un registro di contenitori, ovvero una posizione online in cui archiviare i contenitori. IoT Edge può quindi scaricare il contenitore dal registro e trasferirlo al dispositivo.

![Il logo di Azure Container Registry](../../../../../translated_images/it/azure-container-registry-logo.09494206991d4b29.webp)

Il registro di contenitori che userai in questa lezione è Azure Container Registry. Non è un servizio gratuito, quindi per risparmiare assicurati di [eliminare il progetto](../../../clean-up.md) al termine.

> 💁 Puoi consultare i costi di utilizzo di Azure Container Registry nella [pagina dei prezzi di Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Attività - installare Docker

Per creare e distribuire il classificatore, potrebbe essere necessario installare [Docker](https://www.docker.com/).

Dovrai farlo solo se prevedi di creare il contenitore su un dispositivo diverso da quello su cui hai installato IoT Edge. Docker viene installato durante l'installazione di IoT Edge.

1. Se crei il contenitore Docker su un dispositivo diverso dal dispositivo IoT Edge, segui le istruzioni di installazione di Docker nella [pagina di installazione di Docker](https://www.docker.com/products/docker-desktop) per installare Docker Desktop o il motore Docker. Assicurati che sia in esecuzione dopo l'installazione.

### Attività - creare una risorsa del registro di contenitori

1. Esegui il comando seguente dal Terminale o dal prompt dei comandi per creare una risorsa Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Sostituisci `<Container registry name>` con un nome univoco per il registro di contenitori, usando solo lettere e numeri. Puoi basarlo su `fruitqualitydetector`. Questo nome diventa parte dell'URL per accedere al registro di contenitori e deve quindi essere univoco a livello globale.

1. Accedi ad Azure Container Registry con il comando seguente:

    ```sh
    az acr login --name <Container registry name>
    ```

    Sostituisci `<Container registry name>` con il nome scelto per il registro di contenitori.

1. Imposta il registro di contenitori in modalità amministratore, così da poter generare una password con il comando seguente:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Sostituisci `<Container registry name>` con il nome scelto per il registro di contenitori.

1. Genera le password per il registro di contenitori con il comando seguente:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Sostituisci `<Container registry name>` con il nome scelto per il registro di contenitori.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Attività - creare il contenitore

Ciò che hai scaricato da Custom Vision era un DockerFile contenente le istruzioni per creare il contenitore, oltre al codice dell'applicazione che verrà eseguito al suo interno per ospitare il modello Custom Vision e un'API REST per richiamarlo. Puoi usare Docker per creare un contenitore con tag a partire dal DockerFile e poi caricarlo nel registro di contenitori.

> 🎓 Ai contenitori viene assegnato un tag che ne definisce il nome e la versione. Quando devi aggiornare un contenitore, puoi crearlo con lo stesso tag ma con una versione più recente.

1. Apri il terminale o il prompt dei comandi e raggiungi la cartella del modello scaricato da Custom Vision ed estratto.

1. Esegui il comando seguente per creare e contrassegnare l'immagine:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Sostituisci `<platform>` con la piattaforma su cui verrà eseguito questo contenitore. Se IoT Edge è in esecuzione su un Raspberry Pi, impostalo su `linux/armhf`, altrimenti impostalo su `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### Attività - caricare il contenitore nel registro di contenitori

1. Usa il comando seguente per caricare il contenitore nel registro di contenitori:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Sostituisci `<Container registry name>` con il nome scelto per il registro di contenitori.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. Per verificare il caricamento, puoi elencare i contenitori nel registro con il comando seguente:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Sostituisci `<Container registry name>` con il nome scelto per il registro di contenitori.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Nell'output vedrai il classificatore elencato.

## Distribuire il contenitore

Ora puoi distribuire il contenitore al dispositivo IoT Edge. Per farlo, devi definire un manifesto di distribuzione, ovvero un documento JSON che elenca i moduli da distribuire al dispositivo edge.

### Attività - creare il manifesto di distribuzione

1. Crea un nuovo file chiamato `deployment.json` in una posizione qualsiasi del computer.

1. Aggiungi il testo seguente a questo file:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 Puoi trovare questo file nella cartella [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Dalla cartella che contiene il manifesto di distribuzione, esegui il comando seguente:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Sostituisci `<hub_name>` con il nome dell'hub IoT.

    The image classifier module will be deployed to your edge device.

### Attività - verificare che il classificatore sia in esecuzione

1. Connettiti al dispositivo IoT Edge:

    * Se usi un Raspberry Pi per eseguire IoT Edge, connettiti tramite SSH dal terminale oppure tramite una sessione SSH remota in VS Code
    * Se esegui IoT Edge in un contenitore Linux su Windows, segui i passaggi della guida [Verificare la corretta configurazione](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) per connetterti al dispositivo IoT Edge.
    * Se esegui IoT Edge in una macchina virtuale, puoi connetterti alla macchina tramite SSH usando `adminUsername` e `password` che hai impostato durante la creazione della macchina virtuale, e usando l'indirizzo IP o il nome DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Oppure:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Quando richiesto, inserisci la password

1. Dopo esserti connesso, esegui il comando seguente per ottenere l'elenco dei moduli IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 Potrebbe essere necessario eseguire questo comando con `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Controlla i log del modulo Image classifier con il comando seguente:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Potrebbe essere necessario eseguire questo comando con `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### Attività - testare il classificatore di immagini

1. Puoi usare CURL per testare il classificatore di immagini usando l'indirizzo IP o il nome host del computer che esegue l'agente IoT Edge. Trova l'indirizzo IP:

    * Se ti trovi sullo stesso computer su cui è in esecuzione IoT Edge, puoi usare `localhost` come nome host.
    * Se usi una macchina virtuale, puoi usare l'indirizzo IP o il nome DNS della macchina virtuale
    * Altrimenti puoi recuperare l'indirizzo IP del computer che esegue IoT Edge:
      * Su Windows 10, segui la guida [Trovare il proprio indirizzo IP](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * Su macOS, segui la guida [Come trovare il proprio indirizzo IP su un Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Su Linux, segui la sezione sulla ricerca dell'indirizzo IP privato nella guida [Come trovare il proprio indirizzo IP in Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Puoi testare il contenitore con un file locale eseguendo il comando curl seguente:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Sostituisci `<IP address or name>` con l'indirizzo IP o il nome host del computer che esegue IoT Edge. Sostituisci `<file_Name>` con il nome del file da testare.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 Non è necessario specificare una chiave di previsione, perché non si tratta di una risorsa Azure. La sicurezza verrebbe invece configurata sulla rete interna in base alle relative esigenze, anziché affidarsi a un endpoint pubblico e a una chiave API.

## Usare il dispositivo IoT Edge

Ora che il classificatore di immagini è stato distribuito su un dispositivo IoT Edge, puoi usarlo dal tuo dispositivo IoT.

### Attività - usare il dispositivo IoT Edge

Segui la guida pertinente per classificare le immagini usando il classificatore IoT Edge:

* [Arduino - Wio Terminal](wio-terminal.md)
* [Computer a scheda singola - Raspberry Pi/Dispositivo IoT virtuale](single-board-computer.md)

### Riaddestramento del modello

Uno degli svantaggi dell'esecuzione dei classificatori di immagini su IoT Edge è che non sono connessi al progetto Custom Vision. Se apri la scheda **Previsioni** in Custom Vision, non vedrai le immagini classificate usando il classificatore basato su Edge.

Questo è il comportamento previsto: le immagini non vengono inviate al cloud per la classificazione, quindi non saranno disponibili nel cloud. Uno dei vantaggi dell'uso di IoT Edge è la privacy, che garantisce che le immagini non lascino la rete; un altro è la possibilità di lavorare offline, senza dover caricare le immagini quando il dispositivo non dispone di una connessione Internet. Lo svantaggio riguarda il miglioramento del modello: dovresti implementare un altro metodo per archiviare le immagini, così da poterle riclassificare manualmente e migliorare e riaddestrare il classificatore di immagini.

✅ Rifletti sui metodi per caricare le immagini e riaddestrare il classificatore.

---

## 🚀 Sfida

L'esecuzione di modelli di IA sui dispositivi edge può essere più veloce che nel cloud, perché il percorso di rete è più breve. Può anche essere più lenta, poiché l'hardware che esegue il modello potrebbe non essere potente quanto quello del cloud.

Effettua alcune misurazioni e confronta se la chiamata al dispositivo edge è più veloce o più lenta di quella al cloud. Rifletti sui motivi che possono spiegare la differenza, o la sua assenza. Cerca informazioni sui modi per eseguire più velocemente i modelli di IA sull'edge usando hardware specializzato.

## Quiz di fine lezione

[Quiz di fine lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Ripasso e studio autonomo

* Scopri di più sui contenitori nella [pagina sulla virtualizzazione a livello di sistema operativo su Wikipedia](https://wikipedia.org/wiki/OS-level_virtualization)
* Scopri di più sull'edge computing, con particolare attenzione a come il 5G può contribuire alla sua espansione, nell'articolo [Che cos'è l'edge computing e perché è importante? su NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Scopri di più sull'esecuzione di servizi di IA in IoT Edge guardando l'episodio [Scopri come usare Azure IoT Edge con un servizio di IA predefinito su Edge per il rilevamento della lingua, su Learn Live di Microsoft Channel9](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Compito

[Eseguire altri servizi sull'edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->