# Uno sguardo più approfondito all'IoT

![Panoramica della lezione sotto forma di sketchnote](../../../../../translated_images/it/lesson-2.324b0580d620c25e.webp)

> Sketchnote di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per ingrandirla.

Questa lezione è stata tenuta nell'ambito della [serie Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) di [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). La lezione è stata suddivisa in 2 video: una lezione di 1 ora e un'ora di sessione di approfondimento, dedicata ad alcuni argomenti della lezione e alle risposte alle domande.

[![Lezione 2: Uno sguardo più approfondito all'IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Lezione 2: Uno sguardo più approfondito all'IoT - sessione di approfondimento](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Fai clic sulle immagini qui sopra per guardare i video

## Quiz prima della lezione

[Quiz prima della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Introduzione

Questa lezione approfondisce alcuni dei concetti trattati nella lezione precedente.

In questa lezione parleremo di:

* [Componenti di un'applicazione IoT](#components-of-an-iot-application)
* [Approfondimento sui microcontrollori](#deeper-dive-into-microcontrollers)
* [Approfondimento sui computer a scheda singola](#deeper-dive-into-single-board-computers)

## Componenti di un'applicazione IoT

I due componenti di un'applicazione IoT sono l' *Internet* e l' *oggetto*. Esaminiamo questi due componenti un po' più nel dettaglio.

### L'oggetto

![Un Raspberry Pi 4](../../../../../translated_images/it/raspberry-pi-4.fd4590d308c3d456.webp)

La componente **Thing** dell'IoT indica un dispositivo in grado di interagire con il mondo fisico. Di solito si tratta di computer piccoli ed economici, che funzionano a basse velocità e consumano poca energia: per esempio, semplici microcontrollori con kilobyte di RAM (anziché gigabyte come in un PC) che funzionano a poche centinaia di megahertz (anziché a gigahertz come in un PC), ma che a volte consumano così poca energia da poter funzionare a batterie per settimane, mesi o persino anni.

Questi dispositivi interagiscono con il mondo fisico usando sensori per raccogliere dati dall'ambiente circostante oppure controllando uscite o attuatori per apportare modifiche fisiche. Un esempio tipico è un termostato intelligente: un dispositivo dotato di un sensore di temperatura, di un sistema per impostare la temperatura desiderata, come una manopola o un touchscreen, e di un collegamento a un sistema di riscaldamento o raffreddamento che può essere acceso quando la temperatura rilevata è al di fuori dell'intervallo desiderato. Il sensore rileva che la stanza è troppo fredda e un attuatore accende il riscaldamento.

![Diagramma che mostra la temperatura e una manopola come ingressi di un dispositivo IoT e il controllo di un riscaldatore come uscita](../../../../../translated_images/it/basic-thermostat.a923217fd1f37e5a.webp)

Esistono moltissimi tipi di dispositivi che possono fungere da dispositivi IoT, dall'hardware dedicato alla rilevazione di un singolo dato ai dispositivi multiuso, persino il tuo smartphone! Uno smartphone può usare i sensori per rilevare ciò che lo circonda e gli attuatori per interagire con il mondo: per esempio, può usare un sensore GPS per rilevare la tua posizione e un altoparlante per fornirti indicazioni stradali verso una destinazione.

✅ Pensa ad altri sistemi che hai intorno e che leggono i dati di un sensore e li usano per prendere decisioni. Un esempio potrebbe essere il termostato di un forno. Te ne vengono in mente altri?

### Internet

Il lato **Internet** di un'applicazione IoT è costituito da applicazioni a cui il dispositivo IoT può connettersi per inviare e ricevere dati, nonché da altre applicazioni in grado di elaborare i dati provenienti dal dispositivo IoT e aiutare a decidere quali richieste inviare agli attuatori dei dispositivi IoT.

Una configurazione tipica prevede un servizio cloud a cui si connette il dispositivo IoT. Questo servizio cloud gestisce aspetti come la sicurezza, oltre a ricevere messaggi dal dispositivo IoT e inviargliene. Il servizio cloud si connette poi ad altre applicazioni, che possono elaborare o archiviare i dati dei sensori oppure combinarli con i dati provenienti da altri sistemi per prendere decisioni.

Inoltre, i dispositivi non si connettono sempre direttamente a Internet tramite Wi-Fi o connessioni cablate. Alcuni usano reti mesh per comunicare tra loro tramite tecnologie come Bluetooth, collegandosi attraverso un dispositivo hub connesso a Internet.

Nel caso di un termostato intelligente, questo si connetterebbe tramite il Wi-Fi domestico a un servizio cloud. Invierebbe i dati sulla temperatura al servizio cloud, che li registrerebbe in un database, consentendo al proprietario di controllare le temperature attuali e passate tramite un'app sul telefono. Un altro servizio nel cloud saprebbe quale temperatura desidera il proprietario e invierebbe messaggi al dispositivo IoT tramite il servizio cloud, per indicare al sistema di riscaldamento di accendersi o spegnersi.

![Diagramma che mostra la temperatura e una manopola come ingressi di un dispositivo IoT, il dispositivo IoT con comunicazione bidirezionale con il cloud, a sua volta connesso bidirezionalmente a un telefono, e il controllo di un riscaldatore come uscita del dispositivo IoT](../../../../../translated_images/it/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Una versione ancora più intelligente potrebbe usare l'IA nel cloud con i dati di altri sensori collegati ad altri dispositivi IoT, come i sensori di presenza che rilevano quali stanze sono occupate, oltre a dati come le previsioni meteorologiche e persino il tuo calendario, per decidere come impostare la temperatura in modo intelligente. Per esempio, potrebbe spegnere il riscaldamento se dal tuo calendario rileva che sei in vacanza oppure spegnerlo in singole stanze, a seconda di quali usi, imparando dai dati per diventare sempre più preciso nel tempo.

![Diagramma che mostra più sensori di temperatura e una manopola come ingressi di un dispositivo IoT, il dispositivo IoT con comunicazione bidirezionale con il cloud, a sua volta connesso bidirezionalmente a un telefono, a un calendario e a un servizio meteorologico, e il controllo di un riscaldatore come uscita del dispositivo IoT](../../../../../translated_images/it/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Quali altri dati potrebbero rendere più intelligente un termostato connesso a Internet?

### IoT all'edge

Sebbene la I di IoT stia per Internet, questi dispositivi non devono necessariamente connettersi a Internet. In alcuni casi, possono connettersi a dispositivi «edge», ovvero dispositivi gateway che funzionano sulla rete locale e permettono di elaborare i dati senza effettuare chiamate via Internet. Questa soluzione può essere più veloce quando si hanno molti dati o una connessione Internet lenta; consente di lavorare offline quando non è possibile connettersi a Internet, per esempio su una nave o in una zona colpita da una calamità durante una crisi umanitaria; inoltre, permette di mantenere privati i dati. Alcuni dispositivi includono codice di elaborazione creato con strumenti cloud ed eseguito localmente per raccogliere e gestire i dati senza usare una connessione Internet per prendere decisioni.

Un esempio è un dispositivo per la casa intelligente, come Apple HomePod, Amazon Alexa o Google Home, che ascolta la tua voce usando modelli di IA addestrati nel cloud, ma eseguiti localmente sul dispositivo. Questi dispositivi si «attivano» quando viene pronunciata una determinata parola o frase e solo allora inviano la tua voce su Internet per l'elaborazione. Il dispositivo smette di inviare la voce al momento opportuno, per esempio quando rileva una pausa nel tuo discorso. Tutto ciò che dici prima di attivare il dispositivo con la parola di attivazione e tutto ciò che dici dopo che il dispositivo ha smesso di ascoltare non viene inviato via Internet al fornitore del dispositivo e rimane quindi privato.

✅ Pensa ad altri scenari in cui la privacy è importante e l'elaborazione dei dati sarebbe quindi preferibile all'edge anziché nel cloud. Un suggerimento: pensa ai dispositivi IoT dotati di telecamere o altri sistemi di acquisizione delle immagini.

### Sicurezza dell'IoT

La sicurezza è un aspetto importante per ogni connessione a Internet. Una vecchia battuta dice che la S di IoT sta per Security (sicurezza): in IoT non c'è alcuna «S», a indicare che non è sicuro.

I dispositivi IoT si connettono a un servizio cloud e sono quindi sicuri solo quanto quel servizio: se il servizio cloud permette a qualsiasi dispositivo di connettersi, è possibile inviare dati dannosi o lanciare attacchi di virus. Questo può avere conseguenze concrete, perché i dispositivi IoT interagiscono con altri dispositivi e li controllano. Per esempio, il [worm Stuxnet](https://wikipedia.org/wiki/Stuxnet) ha manipolato le valvole delle centrifughe per danneggiarle. Gli hacker hanno anche approfittato della [scarsa sicurezza per accedere ai baby monitor](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) e ad altri dispositivi di sorveglianza domestica.

> 💁 A volte i dispositivi IoT e quelli edge funzionano su una rete completamente isolata da Internet per mantenere i dati privati e sicuri. Questa tecnica è nota come [air gap](https://wikipedia.org/wiki/Air_gap_(networking)).

## Approfondimento sui microcontrollori

Nella lezione precedente abbiamo introdotto i microcontrollori. Ora esaminiamoli più da vicino.

### CPU

La CPU è il «cervello» del microcontrollore. È il processore che esegue il codice e può inviare dati a qualsiasi dispositivo collegato e riceverli da esso. Le CPU possono avere uno o più core, ovvero una o più unità di elaborazione che possono collaborare per eseguire il codice.

Le CPU si affidano a un clock che genera milioni o miliardi di impulsi al secondo. Ogni impulso, o ciclo, sincronizza le azioni che la CPU può eseguire. A ogni impulso, la CPU può eseguire un'istruzione di un programma, per esempio recuperare dati da un dispositivo esterno o eseguire un calcolo matematico. Questo ciclo regolare consente di completare tutte le azioni prima di elaborare l'istruzione successiva.

Più è veloce il ciclo di clock, più istruzioni possono essere elaborate ogni secondo e quindi più veloce è la CPU. La velocità della CPU si misura in [hertz (Hz)](https://wikipedia.org/wiki/Hertz), un'unità di misura standard in cui 1 Hz equivale a un ciclo, o impulso di clock, al secondo.

> 🎓 La velocità della CPU è spesso indicata in MHz o GHz. 1 MHz equivale a 1 milione di Hz, mentre 1 GHz equivale a 1 miliardo di Hz.

> 💁 Le CPU eseguono i programmi usando il [ciclo fetch-decode-execute](https://wikipedia.org/wiki/Instruction_cycle). A ogni impulso di clock, la CPU recupera dalla memoria l'istruzione successiva, la decodifica e poi la esegue, per esempio usando un'unità aritmetico-logica (ALU) per sommare 2 numeri. Alcune operazioni richiedono più impulsi, quindi il ciclo successivo verrà eseguito al primo impulso dopo il completamento dell'istruzione.

![Cicli fetch-decode-execute: il recupero preleva un'istruzione dal programma archiviato nella RAM, che viene poi decodificata ed eseguita dalla CPU](../../../../../translated_images/it/fetch-decode-execute.2fd6f150f6280392.webp)

I microcontrollori hanno velocità di clock molto inferiori rispetto ai computer desktop o portatili e persino alla maggior parte degli smartphone. Per esempio, il Wio Terminal ha una CPU che funziona a 120 MHz, ovvero 120.000.000 di cicli al secondo.

✅ Un PC o Mac medio ha una CPU con più core che funzionano a diversi gigahertz, il che significa che il clock genera miliardi di impulsi al secondo. Cerca la velocità di clock del tuo computer e confronta quante volte è più veloce di quella del Wio Terminal.

Ogni ciclo di clock consuma energia e genera calore. Più frequenti sono gli impulsi, maggiore è il consumo di energia e il calore generato. I PC hanno dissipatori e ventole per rimuovere il calore; senza di essi si surriscalderebbero e si spegnerebbero in pochi secondi. Spesso i microcontrollori non hanno né l'uno né le altre, perché funzionano a temperature molto più basse e quindi a velocità molto inferiori. I PC funzionano con l'alimentazione di rete o con batterie grandi per alcune ore; i microcontrollori possono funzionare per giorni, mesi o persino anni con batterie piccole. I microcontrollori possono anche avere core che funzionano a velocità diverse e passare a core più lenti e a basso consumo quando la CPU è poco impegnata, per ridurre il consumo energetico.

> 💁 Alcuni PC e Mac adottano lo stesso approccio, combinando core veloci e ad alte prestazioni con core più lenti e a basso consumo, e alternandoli per risparmiare batteria. Per esempio, il chip M1 dei più recenti portatili Apple può alternare 4 core ad alte prestazioni e 4 core ad alta efficienza per ottimizzare la durata della batteria o la velocità, a seconda dell'attività svolta.

✅ Fai una piccola ricerca: leggi informazioni sulle CPU nell'articolo di Wikipedia dedicato alla [CPU](https://wikipedia.org/wiki/Central_processing_unit)

#### Attività

Esamina il Wio Terminal.

Se usi un Wio Terminal per queste lezioni, prova a individuare la CPU. Cerca la sezione *Panoramica dell'hardware* della [pagina del prodotto Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) per vedere un'immagine dei componenti interni e prova a individuare la CPU attraverso la finestra di plastica trasparente sul retro.

### Memoria

Di solito i microcontrollori hanno due tipi di memoria: la memoria del programma e la memoria ad accesso casuale (RAM).

La memoria del programma è non volatile, il che significa che i dati scritti al suo interno rimangono anche quando il dispositivo non è alimentato. Questa memoria contiene il codice del programma.

La RAM è la memoria usata dal programma durante l'esecuzione e contiene le variabili allocate dal programma e i dati raccolti dalle periferiche. La RAM è volatile: quando viene a mancare l'alimentazione, i suoi contenuti vengono persi e il programma viene di fatto reimpostato.

> 🎓 La memoria del programma contiene il codice e lo conserva anche quando manca l'alimentazione.

> 🎓 La RAM viene usata per eseguire il programma e viene azzerata quando manca l'alimentazione.

Come per la CPU, la memoria di un microcontrollore è di ordini di grandezza inferiore a quella di un PC o di un Mac. Un PC tipico potrebbe avere 8 Gigabyte (GB) di RAM, ovvero 8.000.000.000 byte, con ogni byte che può memorizzare una singola lettera o un numero da 0 a 255. Un microcontrollore avrebbe solo Kilobyte (KB) di RAM, dove un kilobyte equivale a 1.000 byte. Il terminale Wio menzionato sopra ha 192 KB di RAM, ovvero 192.000 byte: oltre 40.000 volte meno di un PC medio!

Il diagramma qui sotto mostra la differenza di dimensioni relativa tra 192 KB e 8 GB: il piccolo punto al centro rappresenta 192 KB.

![Confronto tra 192 KB e 8 GB: quest'ultimo è oltre 40.000 volte più grande](../../../../../translated_images/it/ram-comparison.6beb73541b42ac6f.webp)

Anche lo spazio di archiviazione dei programmi è inferiore a quello di un PC. Un PC tipico potrebbe avere un disco rigido da 500 GB per archiviare i programmi, mentre un microcontrollore potrebbe avere solo kilobyte o magari qualche megabyte (MB) di spazio di archiviazione (1 MB equivale a 1.000 KB, ovvero 1.000.000 byte). Il terminale Wio ha 4 MB di spazio di archiviazione per i programmi.

✅ Fai una piccola ricerca: quanta RAM e spazio di archiviazione ha il computer che stai usando per leggere questo testo? Come si confrontano con quelli di un microcontrollore?

### Ingresso/Uscita

I microcontrollori hanno bisogno di collegamenti di ingresso e uscita (I/O) per leggere i dati dai sensori e inviare segnali di controllo agli attuatori. Di solito contengono diversi pin di ingresso/uscita (GPIO) . Questi pin possono essere configurati nel software come ingressi (cioè ricevono un segnale), oppure come uscite (cioè inviano un segnale).

🧠⬅️ I pin di ingresso servono a leggere i valori dei sensori

🧠➡️ I pin di uscita inviano istruzioni agli attuatori

✅ Scoprirai di più in una lezione successiva.

#### Attività

Esamina il Wio Terminal.

Se usi un Wio Terminal per queste lezioni, individua i pin GPIO. Trova la sezione *Schema dei pin* della [pagina del prodotto Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) per scoprire a quali pin corrispondono. Il Wio Terminal è dotato di un adesivo da applicare sul retro che riporta i numeri dei pin: applicalo ora, se non l'hai già fatto.

### Dimensioni fisiche

I microcontrollori sono in genere piccoli; il più piccolo, un [MCU Freescale Kinetis KL03, è abbastanza piccolo da stare nell'incavo di una pallina da golf](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). La sola CPU di un PC può misurare 40 mm x 40 mm, senza contare i dissipatori e le ventole necessari a evitare che si surriscaldi dopo pochi secondi: è quindi molto più grande di un microcontrollore completo. Il kit di sviluppo Wio Terminal, con microcontrollore, custodia, schermo e una serie di connessioni e componenti, è poco più grande di una CPU Intel i9 senza componenti aggiuntivi e molto più piccolo della CPU con dissipatore e ventola!

| Dispositivo                          | Dimensioni                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm x 2 mm x 1 mm     |
| Wio Terminal                    | 72 mm x 57 mm x 12 mm    |
| CPU Intel i9, dissipatore e ventola | 136 mm x 145 mm x 103 mm |

### Framework e sistemi operativi

A causa della loro bassa velocità e della poca memoria, i microcontrollori non eseguono un sistema operativo (SO) nel senso che si dà al termine nel contesto dei computer desktop. Il sistema operativo che fa funzionare il tuo computer (Windows, Linux o macOS) richiede molta memoria e potenza di elaborazione per eseguire attività del tutto superflue per un microcontrollore. Ricorda che i microcontrollori vengono in genere programmati per svolgere una o più attività molto specifiche, a differenza di un computer generico come un PC o un Mac, che deve supportare un'interfaccia utente, riprodurre musica o film, fornire strumenti per scrivere documenti o codice, eseguire giochi o navigare in Internet.

Per programmare un microcontrollore senza un SO, servono strumenti che consentano di compilare il codice in modo che il microcontrollore possa eseguirlo, usando API in grado di comunicare con le periferiche. Ogni microcontrollore è diverso, quindi i produttori supportano normalmente framework standard che consentono di seguire una «ricetta» standard per compilare il codice ed eseguirlo su qualsiasi microcontrollore che supporti quel framework.

È possibile programmare i microcontrollori usando un SO, spesso chiamato sistema operativo in tempo reale (RTOS), progettato per gestire l'invio e la ricezione di dati dalle periferiche in tempo reale. Questi sistemi operativi sono molto leggeri e offrono funzionalità come:

* Multithreading, che consente al codice di eseguire più blocchi contemporaneamente, su più core oppure alternandoli su un solo core
* Rete, per consentire comunicazioni sicure via Internet
* Interfaccia utente grafica (GUI) componenti per creare interfacce utente (UI) sui dispositivi dotati di schermo.

✅ Scopri alcuni RTOS diversi: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Il logo Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) è probabilmente il framework per microcontrollori più diffuso, soprattutto tra studenti, appassionati e maker. Arduino è una piattaforma open source per l'elettronica che combina software e hardware. Puoi acquistare schede compatibili con Arduino direttamente da Arduino o da altri produttori e poi programmarle usando il framework Arduino.

Le schede Arduino si programmano in C o C++. Usare C/C++ consente di compilare il codice in dimensioni molto ridotte e di eseguirlo velocemente, una caratteristica necessaria su un dispositivo con risorse limitate come un microcontrollore. Il nucleo di un'applicazione Arduino è chiamato sketch ed è codice C/C++ con 2 funzioni: `setup` e `loop`. All'avvio della scheda, il codice del framework Arduino esegue la `setup` funzione una volta, poi esegue la `loop` funzione più e più volte, continuando senza interruzioni finché non viene tolta l'alimentazione.

Scriveresti il codice di configurazione nella `setup` funzione, ad esempio per connetterti al Wi-Fi e ai servizi cloud o inizializzare i pin di ingresso e uscita. Il codice del ciclo conterrà poi le istruzioni di elaborazione, ad esempio per leggere un sensore e inviare il valore al cloud. In genere si inserisce un ritardo a ogni ciclo: per esempio, se vuoi inviare i dati del sensore solo ogni 10 secondi, aggiungi un ritardo di 10 secondi alla fine del ciclo, così il microcontrollore può entrare in modalità di sospensione per risparmiare energia e poi eseguire di nuovo il ciclo, quando serve, 10 secondi dopo.

![Uno sketch Arduino che esegue prima setup e poi ripete loop continuamente](../../../../../translated_images/it/arduino-sketch.79590cb837ff7a7c.webp)

✅ Questa architettura di programma è nota come *ciclo degli eventi* o *ciclo dei messaggi*. Molte applicazioni la usano internamente ed è lo standard per la maggior parte delle applicazioni desktop che funzionano su sistemi operativi come Windows, macOS o Linux. Il `loop` ascolta i messaggi provenienti dai componenti dell'interfaccia utente, come i pulsanti, o da dispositivi come la tastiera, e vi risponde. Puoi approfondire in questo [articolo sul ciclo degli eventi](https://wikipedia.org/wiki/Event_loop).

Arduino fornisce librerie standard per interagire con i microcontrollori e i pin I/O, con implementazioni diverse al loro interno per funzionare su microcontrollori diversi. Per esempio, la [`delay` funzione](https://www.arduino.cc/reference/en/language/functions/time/delay/) mette in pausa il programma per un periodo di tempo specificato; la [`digitalRead` funzione](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) legge un valore `HIGH` o `LOW` dal pin indicato, indipendentemente dalla scheda su cui viene eseguito il codice. Grazie a queste librerie standard, il codice Arduino scritto per una scheda può essere ricompilato ed eseguito su qualsiasi altra scheda Arduino, purché i pin siano uguali e le schede supportino le stesse funzionalità.

Esiste un vasto ecosistema di librerie Arduino di terze parti che permettono di aggiungere funzionalità ai tuoi progetti, per esempio usando sensori e attuatori o collegandoti a servizi IoT cloud.

##### Attività

Esamina il Wio Terminal.

Se usi un Wio Terminal per queste lezioni, rileggi il codice scritto nella lezione precedente. Trova la `setup` e la `loop` funzione. Osserva l'output seriale e verifica che la funzione loop venga chiamata ripetutamente. Prova ad aggiungere del codice alla `setup` funzione per scrivere sulla porta seriale e osserva che questo codice viene chiamato una sola volta a ogni riavvio. Prova a riavviare il dispositivo usando l'interruttore di alimentazione laterale per verificare che venga chiamato a ogni riavvio del dispositivo.

## Approfondimento sui computer a scheda singola

Nella lezione precedente abbiamo introdotto i computer a scheda singola. Ora esaminiamoli più a fondo.

### Raspberry Pi

![Il logo Raspberry Pi](../../../../../translated_images/it/raspberry-pi-logo.4efaa16605cee054.webp)

La [Raspberry Pi Foundation](https://www.raspberrypi.org) è un ente benefico del Regno Unito, fondato nel 2009 per promuovere lo studio dell'informatica, soprattutto nelle scuole. Nell'ambito di questa missione, ha sviluppato un computer a scheda singola chiamato Raspberry Pi. Attualmente i Raspberry Pi sono disponibili in 3 varianti: una versione di dimensioni standard, il più piccolo Pi Zero e un modulo di calcolo che può essere integrato nel dispositivo IoT finale.

![Un Raspberry Pi 4](../../../../../translated_images/it/raspberry-pi-4.fd4590d308c3d456.webp)

L'ultima versione del Raspberry Pi di dimensioni standard è il Raspberry Pi 4B. È dotato di una CPU quad-core (a 4 core) con frequenza di 1,5 GHz, 2, 4 o 8 GB di RAM, Ethernet gigabit, Wi-Fi, 2 porte HDMI che supportano schermi 4K, un'uscita audio e video composita, porte USB (2 USB 2.0, 2 USB 3.0), 40 pin GPIO, un connettore per il modulo fotocamera Raspberry Pi e uno slot per schede SD. Tutto questo è montato su una scheda da 88 mm x 58 mm x 19,5 mm, alimentata da un alimentatore USB-C da 3 A. Il prezzo parte da 35 USD$, molto meno di un PC o di un Mac.

> 💁 Esiste anche Pi400, un computer all-in-one con un Pi4 integrato nella tastiera.

![Un Raspberry Pi Zero](../../../../../translated_images/it/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Il Pi Zero è molto più piccolo e consuma meno. Ha una CPU single-core da 1 GHz, 512 MB di RAM, Wi-Fi (nel modello Zero W), una sola porta HDMI, una porta micro-USB, 40 pin GPIO, un connettore per il modulo fotocamera Raspberry Pi e uno slot per schede SD. Misura 65 mm x 30 mm x 5 mm e consuma pochissima energia. Il prezzo del Zero parte da 5 USD$, mentre la versione W con Wi-Fi costa 10 USD.$10.

> 🎓 Le CPU di entrambi questi dispositivi sono processori ARM, a differenza dei processori Intel/AMD x86 o x64 presenti nella maggior parte dei PC e dei Mac. Sono simili alle CPU di alcuni microcontrollori e di quasi tutti i telefoni cellulari, Microsoft Surface X e i nuovi Mac Apple basati su Apple Silicon.

Tutte le varianti di Raspberry Pi eseguono una versione di Debian Linux chiamata Raspberry Pi OS. È disponibile in una versione Lite senza desktop, perfetta per i progetti «headless» che non richiedono uno schermo, oppure in una versione completa con ambiente desktop, browser web, applicazioni per l'ufficio, strumenti di programmazione e giochi. Poiché il SO è una versione di Debian Linux, puoi installare qualsiasi applicazione o strumento che funzioni su Debian e sia realizzato per il processore ARM presente nel Pi.

#### Attività

Esamina il Raspberry Pi.

Se usi un Raspberry Pi per queste lezioni, informati sui diversi componenti hardware presenti sulla scheda.

* Puoi trovare informazioni sui processori usati nella [pagina della documentazione hardware di Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Informati sul processore utilizzato nel Pi che stai usando.
* Individua i pin GPIO. Per saperne di più, consulta la [documentazione GPIO di Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Usa la [guida all'uso dei pin GPIO](https://www.raspberrypi.org/documentation/usage/gpio/README.md) per identificare i diversi pin del tuo Pi.

### Programmare i computer a scheda singola

I computer a scheda singola sono computer completi che eseguono un SO completo. Questo significa che puoi usare un'ampia gamma di linguaggi di programmazione, framework e strumenti per programmarli, a differenza dei microcontrollori, che dipendono dal supporto della scheda in framework come Arduino. La maggior parte dei linguaggi di programmazione dispone di librerie che permettono di accedere ai pin GPIO per inviare e ricevere dati da sensori e attuatori.

✅ Quali linguaggi di programmazione conosci? Sono supportati su Linux?

Il linguaggio di programmazione più usato per creare applicazioni IoT su Raspberry Pi è Python. Esiste un vasto ecosistema di hardware progettato per il Pi e quasi tutti questi componenti includono il codice necessario per usarli come librerie Python. Alcuni di questi ecosistemi si basano sui cosiddetti «hat», chiamati così perché si posizionano sopra il Pi come un cappello e si collegano ai 40 pin GPIO tramite un connettore grande. Questi hat offrono funzionalità aggiuntive, come schermi, sensori, auto telecomandate o adattatori che consentono di collegare sensori con cavi standardizzati

### Uso dei computer a scheda singola nelle implementazioni IoT professionali

I computer a scheda singola vengono usati nelle implementazioni IoT professionali, non solo come kit per sviluppatori. Possono offrire un modo efficace per controllare l'hardware ed eseguire attività complesse, come l'esecuzione di modelli di machine learning. Ad esempio, esiste un [modulo di calcolo Raspberry Pi 4](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) che offre tutta la potenza di un Raspberry Pi 4, ma in un formato compatto ed economico, privo della maggior parte delle porte e progettato per essere installato in hardware personalizzato.

---

## 🚀 Sfida

La sfida dell'ultima lezione consisteva nell'elencare quanti più dispositivi IoT possibile presenti a casa, a scuola o sul posto di lavoro. Per ciascun dispositivo dell'elenco, secondo te è basato su microcontrollori, su computer a scheda singola oppure su una combinazione di entrambi?

## Quiz dopo la lezione

[Quiz dopo la lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Ripasso e studio individuale

* Leggi la [guida introduttiva ad Arduino](https://www.arduino.cc/en/Guide/Introduction) per saperne di più sulla piattaforma Arduino.
* Leggi l' [introduzione a Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) per saperne di più sui Raspberry Pi.
* Scopri di più su alcuni concetti e acronimi nell' [articolo «What the FAQ are CPUs, MPUs, MCUs, and GPUs» dell'Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Usa queste guide, insieme ai costi indicati seguendo i link nella [guida hardware](../../../hardware.md) per decidere quale piattaforma hardware vuoi usare, oppure se preferisci usare un dispositivo virtuale.

## Compito

[Confronta e metti a confronto microcontrollori e computer a scheda singola](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->