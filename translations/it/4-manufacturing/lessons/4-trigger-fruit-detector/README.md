# Attivare il rilevamento della qualità della frutta tramite un sensore

![Una panoramica di questa lezione in forma di sketchnote](../../../../../translated_images/it/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per visualizzarne una versione più grande.

## Quiz prima della lezione

[Quiz prima della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Introduzione

Un'applicazione IoT non consiste solo in un singolo dispositivo che acquisisce dati e li invia al cloud: nella maggior parte dei casi è composta da più dispositivi che collaborano per acquisire dati dal mondo fisico tramite sensori, prendere decisioni sulla base di quei dati e interagire di nuovo con il mondo fisico tramite attuatori o visualizzazioni.

In questa lezione imparerai di più sulla progettazione di applicazioni IoT complesse, che integrano più sensori e più servizi cloud per analizzare e archiviare i dati, oltre a mostrare una risposta tramite un attuatore. Imparerai a progettare un prototipo di sistema per il controllo della qualità della frutta, anche utilizzando sensori di prossimità per attivare l'applicazione IoT e scoprendo quale potrebbe essere l'architettura del prototipo.

In questa lezione tratteremo:

* [Progettare applicazioni IoT complesse](#architect-complex-iot-applications)
* [Progettare un sistema per il controllo della qualità della frutta](#design-a-fruit-quality-control-system)
* [Attivare il controllo della qualità della frutta tramite un sensore](#trigger-fruit-quality-checking-from-a-sensor)
* [Dati utilizzati per un rilevatore della qualità della frutta](#data-used-for-a-fruit-quality-detector)
* [Usare dispositivi per sviluppatori per simulare più dispositivi IoT](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Passare alla produzione](#moving-to-production)

> 🗑 Questa è l'ultima lezione di questo progetto: dopo averla completata e aver svolto il compito, non dimenticare di eliminare i servizi cloud. Ti serviranno per completare il compito, quindi assicurati di farlo prima.
>
> Se necessario, consulta [la guida per eliminare il progetto](../../../clean-up.md) per scoprire come procedere.

## Progettare applicazioni IoT complesse

Le applicazioni IoT sono composte da molti elementi, tra cui una varietà di dispositivi e di servizi Internet.

Le applicazioni IoT possono essere descritte come *oggetti* (dispositivi) che inviano dati da cui si ricavano *informazioni utili*. Queste *informazioni utili* generano *azioni* per migliorare un'attività o un processo. Un esempio è un motore (l'oggetto) che invia dati sulla temperatura. Questi dati vengono utilizzati per valutare se il motore funziona come previsto (l'informazione utile). L'informazione utile consente di definire in modo proattivo le priorità del programma di manutenzione del motore (l'azione).

* Oggetti diversi raccolgono dati diversi.
* I servizi IoT ricavano informazioni utili da quei dati, a volte arricchendoli con dati provenienti da fonti aggiuntive.
* Queste informazioni utili guidano le azioni, che possono includere il controllo degli attuatori nei dispositivi o la visualizzazione dei dati.

### Architettura IoT di riferimento

![Un'architettura IoT di riferimento](../../../../../translated_images/it/iot-reference-architecture.2278b98b55c6d4e8.webp)

Il diagramma qui sopra mostra un'architettura IoT di riferimento.

> 🎓 Un' *architettura di riferimento* è un esempio di architettura che puoi usare come riferimento durante la progettazione di nuovi sistemi. In questo caso, se stessi realizzando un nuovo sistema IoT, potresti seguire l'architettura di riferimento sostituendo, dove opportuno, i tuoi dispositivi e servizi.

* **Oggetti** sono dispositivi che raccolgono dati dai sensori e possono interagire con servizi edge per interpretarli, ad esempio classificatori di immagini per interpretare i dati delle immagini. I dati dei dispositivi vengono inviati a un servizio IoT.
* **Le informazioni utili** provengono da applicazioni serverless o da analisi eseguite sui dati archiviati.
* **Le azioni** possono consistere in comandi inviati ai dispositivi o nella visualizzazione dei dati che permette alle persone di prendere decisioni.

![Un'architettura IoT di riferimento](../../../../../translated_images/it/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Il diagramma qui sopra mostra alcuni dei componenti e dei servizi trattati finora in queste lezioni e il modo in cui si collegano in un'architettura IoT di riferimento.

* **Oggetti** - hai scritto codice per i dispositivi per acquisire dati dai sensori e analizzare immagini con Custom Vision, eseguito sia nel cloud sia su un dispositivo edge. Questi dati sono stati inviati a IoT Hub.
* **Informazioni utili** - hai usato Azure Functions per rispondere ai messaggi inviati a IoT Hub e hai archiviato dati in Azure Storage per analizzarli in seguito.
* **Azioni** - hai controllato gli attuatori in base alle decisioni prese nel cloud e ai comandi inviati ai dispositivi, e hai visualizzato i dati usando Azure Maps.


✅ Pensa ad altri dispositivi IoT che hai utilizzato, come gli elettrodomestici intelligenti. Quali oggetti, informazioni utili e azioni sono coinvolti nel dispositivo e nel relativo software?

Questo schema può essere ampliato quanto serve, aggiungendo altri dispositivi e servizi.

### Dati e sicurezza

Quando definisci l'architettura del tuo sistema, devi considerare costantemente i dati e la sicurezza.

* Quali dati invia e riceve il dispositivo?
* Come vanno protetti e messi al sicuro questi dati?
* Come va controllato l'accesso al dispositivo e al servizio cloud?

✅ Rifletti sulla sicurezza dei dati di un qualsiasi dispositivo IoT che possiedi. Quanti di quei dati sono personali e dovrebbero rimanere riservati, sia durante il trasferimento sia quando sono archiviati? Quali dati non dovrebbero essere archiviati?

## Progettare un sistema per il controllo della qualità della frutta

Ora applichiamo l'idea di oggetti, informazioni utili e azioni al nostro rilevatore della qualità della frutta, per progettare un'applicazione più ampia e completa.

Immagina che ti sia stato affidato il compito di realizzare un rilevatore della qualità della frutta per uno stabilimento di lavorazione. La frutta viaggia su un sistema di nastri trasportatori, dove attualmente i dipendenti la controllano a mano e rimuovono quella acerba man mano che arriva. Per ridurre i costi, il proprietario dello stabilimento vuole automatizzare il processo.

✅ Una delle tendenze legate alla crescita dell'IoT (e della tecnologia in generale) è la sostituzione dei lavori manuali con le macchine. Fai una ricerca: quanti posti di lavoro si stima che andranno persi a causa dell'IoT? Quanti nuovi posti di lavoro saranno creati per realizzare dispositivi IoT?

Devi realizzare un sistema che rilevi la frutta al suo arrivo sul nastro trasportatore, la fotografi e la controlli usando un modello di IA eseguito all'edge. I risultati vengono quindi inviati al cloud per essere archiviati e, se la frutta è acerba, viene inviata una notifica in modo che possa essere rimossa.

|   |   |
| - | - |
| **Oggetti** | Rilevatore della frutta in arrivo sul nastro trasportatore<br>Fotocamera per fotografare e classificare la frutta<br>Dispositivo edge su cui viene eseguito il classificatore<br>Dispositivo che segnala la presenza di frutta acerba |
| **Informazioni utili** | Decidere di controllare la maturazione della frutta<br>Archiviare i risultati della classificazione della maturazione<br>Determinare se è necessario segnalare la presenza di frutta acerba |
| **Azioni** | Inviare a un dispositivo un comando per fotografare la frutta e controllarla con un classificatore di immagini<br>Inviare a un dispositivo un comando per segnalare che la frutta è acerba |

### Prototipare l'applicazione

![Un'architettura IoT di riferimento per il controllo della qualità della frutta](../../../../../translated_images/it/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Il diagramma qui sopra mostra un'architettura di riferimento per questa applicazione prototipo.

* Un dispositivo IoT dotato di un sensore di prossimità rileva l'arrivo della frutta. Invia al cloud un messaggio per segnalare che è stata rilevata della frutta.
* Un'applicazione serverless nel cloud invia a un altro dispositivo un comando per scattare una fotografia e classificare l'immagine.
* Un dispositivo IoT dotato di fotocamera scatta una foto e la invia a un classificatore di immagini eseguito all'edge. I risultati vengono quindi inviati al cloud.
* Un'applicazione serverless nel cloud archivia queste informazioni per analizzarle in seguito e determinare quale percentuale della frutta è acerba. Se la frutta è acerba, invia un comando a un altro dispositivo IoT per avvisare gli addetti dello stabilimento della presenza di frutta acerba tramite un LED.

> 💁 Questa intera applicazione IoT potrebbe essere implementata su un unico dispositivo, dotato di tutta la logica necessaria per avviare la classificazione delle immagini e controllare il LED. Potrebbe usare IoT Hub solo per tenere traccia del numero di frutti acerbi rilevati e configurare il dispositivo. In questa lezione l'applicazione viene ampliata per illustrare i concetti relativi alle applicazioni IoT su larga scala.

Per il prototipo, implementerai tutto questo su un unico dispositivo. Se utilizzi un microcontrollore, userai un dispositivo edge separato per eseguire il classificatore di immagini. Hai già appreso la maggior parte delle nozioni necessarie per realizzarlo.

## Attivare il controllo della qualità della frutta tramite un sensore

Il dispositivo IoT ha bisogno di un qualche tipo di trigger che indichi quando la frutta è pronta per essere classificata. Un modo per attivarlo è misurare quando la frutta raggiunge la posizione corretta sul nastro trasportatore, misurando la distanza da un sensore.

![I sensori di prossimità inviano raggi laser verso oggetti come le banane e misurano il tempo necessario perché il raggio venga riflesso](../../../../../translated_images/it/proximity-sensor.f5cd752c77fb62fe.webp)

I sensori di prossimità possono essere usati per misurare la distanza tra il sensore e un oggetto. Di solito trasmettono un fascio di radiazioni elettromagnetiche, come un raggio laser o una luce infrarossa, e poi rilevano le radiazioni riflesse da un oggetto. Il tempo che intercorre tra l'emissione del raggio laser e la riflessione del segnale può essere usato per calcolare la distanza dal sensore.

> 💁 Probabilmente hai già usato sensori di prossimità senza saperlo. La maggior parte degli smartphone spegne lo schermo quando li avvicini all'orecchio, per evitare che il lobo interrompa accidentalmente una chiamata. Questo avviene grazie a un sensore di prossimità, che rileva un oggetto vicino allo schermo durante una chiamata e disattiva il touchscreen finché il telefono non si trova a una certa distanza.

### Attività - attivare il rilevamento della qualità della frutta con un sensore di distanza

Segui la guida pertinente per usare un sensore di prossimità con il tuo dispositivo IoT e rilevare un oggetto:

* [Arduino - Wio Terminal](wio-terminal-proximity.md)
* [Computer a scheda singola - Raspberry Pi](pi-proximity.md)
* [Computer a scheda singola - dispositivo virtuale](virtual-device-proximity.md)

## Dati utilizzati per un rilevatore della qualità della frutta

Il prototipo del rilevatore della frutta comprende più componenti che comunicano tra loro.

![I componenti che comunicano tra loro](../../../../../translated_images/it/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Un sensore di prossimità misura la distanza da un frutto e la invia a IoT Hub
* Il comando per controllare la fotocamera viene inviato da IoT Hub al dispositivo con la fotocamera
* I risultati della classificazione delle immagini vengono inviati a IoT Hub
* Il comando per controllare un LED e segnalare che la frutta è acerba viene inviato da IoT Hub al dispositivo con il LED

È buona norma definire in anticipo la struttura di questi messaggi, prima di sviluppare l'applicazione.

> 💁 Quasi tutti gli sviluppatori esperti, a un certo punto della loro carriera, hanno passato ore, giorni o persino settimane a cercare bug causati da differenze tra i dati inviati e quelli previsti.

Ad esempio, se invii informazioni sulla temperatura, come definiresti il JSON? Potresti avere un campo chiamato `temperature`oppure usare l'abbreviazione comune `temp`.

```json
{
    "temperature": 20.7
}
```

a confronto con:

```json
{
    "temp": 20.7
}
```

Devi anche considerare le unità: la temperatura è espressa in °C o in °F? Se misuri la temperatura usando un dispositivo per uso domestico e ne cambi le unità di visualizzazione, devi assicurarti che le unità inviate al cloud rimangano coerenti.

✅ Fai una ricerca: in che modo i problemi con le unità di misura hanno causato lo schianto della $sonda Mars Climate Orbiter da 125 milioni di dollari?

Pensa ai dati inviati dal rilevatore della qualità della frutta. Come definiresti ciascun messaggio? Dove analizzeresti i dati e decideresti quali dati inviare?

Ad esempio, per attivare la classificazione delle immagini tramite il sensore di prossimità: il dispositivo IoT misura la distanza, ma dove viene presa la decisione? È il dispositivo a decidere che la frutta è abbastanza vicina e a inviare un messaggio per chiedere a IoT Hub di avviare la classificazione? Oppure invia le misurazioni della prossimità e lascia che sia IoT Hub a decidere?

La risposta a domande come questa è: dipende. Ogni caso d'uso è diverso, ed è per questo che, come sviluppatore IoT, devi capire il sistema che stai realizzando, come verrà usato e quali dati vengono rilevati.

* Se la decisione viene presa da IoT Hub, devi inviare più misurazioni della distanza.
* Se invii troppi messaggi, aumentano i costi di IoT Hub e la quantità di larghezza di banda necessaria ai tuoi dispositivi IoT (soprattutto in uno stabilimento con milioni di dispositivi). Inoltre, il dispositivo potrebbe rallentare.
* Se prendi la decisione sul dispositivo, dovrai fornire un modo per configurarlo e regolare con precisione il macchinario.

## Usare dispositivi per sviluppatori per simulare più dispositivi IoT

Per realizzare il prototipo, dovrai usare il tuo kit di sviluppo IoT come se fosse costituito da più dispositivi, che inviano dati di telemetria e rispondono ai comandi.

### Simulare più dispositivi IoT su un Raspberry Pi o su hardware IoT virtuale

Quando usi un computer a scheda singola come Raspberry Pi, puoi eseguire più applicazioni contemporaneamente. Questo significa che puoi simulare più dispositivi IoT creando diverse applicazioni, una per ogni «dispositivo IoT». Ad esempio, puoi implementare ciascun dispositivo in un file Python separato ed eseguirli in sessioni di terminale diverse.

> 💁 Tieni presente che alcuni componenti hardware non funzionano se vi accedono più applicazioni in esecuzione simultanea.

### Simulare più dispositivi su un microcontrollore

Simulare più dispositivi con i microcontrollori è più complicato. A differenza dei computer a scheda singola, non puoi eseguire più applicazioni contemporaneamente: devi includere in una sola applicazione tutta la logica per ciascuno dei dispositivi IoT separati.

Ecco alcuni suggerimenti per semplificare questo processo:

* Crea una o più classi per ogni dispositivo IoT, ad esempio classi chiamate `DistanceSensor`, `ClassifierCamera`, `LEDController`. Ognuna può avere i propri `setup` e `loop` metodi chiamati dalla funzione principale `setup` e `loop` funzioni.
* Gestisci i comandi in un unico punto e indirizzali alla classe del dispositivo pertinente, secondo necessità.
* Nella `loop` funzione principale, dovrai considerare la tempistica di ogni dispositivo. Ad esempio, se hai una classe di dispositivo che deve elaborare i dati ogni 10 secondi e un'altra che deve farlo ogni secondo, allora nella `loop` funzione usa un ritardo di 1 secondo. Ogni `loop` chiamata attiva il codice pertinente per il dispositivo che deve elaborare i dati ogni secondo; usa un contatore per contare ogni ciclo ed elaborare l'altro dispositivo quando il contatore raggiunge 10 (azzerando poi il contatore).

## Passaggio alla produzione

Il prototipo costituirà la base del sistema di produzione finale. Alcune differenze nel passaggio alla produzione potrebbero essere:

* Componenti robusti: hardware progettato per resistere al rumore, al calore, alle vibrazioni e alle sollecitazioni di una fabbrica.
* Uso delle comunicazioni interne: alcuni componenti comunicherebbero direttamente, evitando il passaggio dal cloud e inviando al cloud solo i dati da archiviare. Le modalità dipendono dalla configurazione della fabbrica: si possono usare comunicazioni dirette oppure eseguire una parte del servizio IoT all'edge tramite un dispositivo gateway.
* Opzioni di configurazione: ogni fabbrica e caso d'uso è diverso, quindi l'hardware dovrebbe essere configurabile. Ad esempio, il sensore di prossimità potrebbe dover rilevare frutti diversi a distanze diverse. Invece di codificare direttamente la distanza alla quale attivare la classificazione, sarebbe meglio poterla configurare tramite il cloud, ad esempio usando un gemello del dispositivo
* Rimozione automatizzata della frutta: al posto di un LED che segnala la frutta acerba, dei dispositivi automatici la rimuoverebbero.

✅ Fai una ricerca: in quali altri modi i dispositivi di produzione sarebbero diversi dai kit per sviluppatori?

---

## 🚀 Sfida

In questa lezione hai imparato alcuni dei concetti necessari per progettare l'architettura di un sistema IoT. Ripensa ai progetti precedenti. Come si inserirebbero nell'architettura di riferimento mostrata sopra?

Scegli uno dei progetti realizzati finora e pensa a come progettare una soluzione più complessa, che riunisca più funzionalità rispetto a quelle trattate nei progetti. Disegna l'architettura e pensa a tutti i dispositivi e i servizi necessari.

Ad esempio, un dispositivo per il tracciamento dei veicoli che combina il GPS con sensori per monitorare elementi come la temperatura in un camion refrigerato, gli orari di accensione e spegnimento del motore e l'identità del conducente. Quali dispositivi e servizi sono coinvolti? Quali dati vengono trasmessi? Quali considerazioni occorre fare in materia di sicurezza e privacy?

## Quiz di fine lezione

[Quiz di fine lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Ripasso e studio autonomo

* Scopri di più sull'architettura IoT nella [documentazione sull'architettura di riferimento di Azure IoT su Microsoft Learn](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Scopri di più sui gemelli dei dispositivi nella documentazione [su come comprendere e usare i gemelli dei dispositivi in IoT Hub su Microsoft Learn](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Scopri di più su OPC-UA, un protocollo di comunicazione da macchina a macchina usato nell'automazione industriale, nella [pagina di Wikipedia dedicata a OPC-UA](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Compito

[Crea un rilevatore della qualità della frutta](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->