# Introduzione all'IoT

![Panoramica della lezione in forma di sketchnote](../../../../../translated_images/it/lesson-1.2606670fa61ee904.webp)

> Sketchnote di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per visualizzarne una versione più grande.

Questa lezione è stata tenuta nell'ambito della serie [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) di [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). La lezione è stata presentata in 2 video: una lezione di 1 ora e un'ora di sessione di approfondimento dedicata ad alcuni argomenti della lezione e alle risposte alle domande.

[![Lezione 1: Introduzione all'IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Lezione 1: Introduzione all'IoT - Sessione di approfondimento](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Fai clic sulle immagini qui sopra per guardare i video

## Quiz preliminare

[Quiz preliminare](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Introduzione

Questa lezione tratta alcuni argomenti introduttivi sull'Internet of Things e ti guida nella configurazione dell'hardware.

In questa lezione tratteremo:

* [Che cos'è l'Internet of Things?](#what-is-the-internet-of-things)
* [Dispositivi IoT](#iot-devices)
* [Configurare il dispositivo](#set-up-your-device)
* [Applicazioni dell'IoT](#applications-of-iot)
* [Esempi di dispositivi IoT che potresti avere intorno a te](#examples-of-iot-devices-you-may-have-around-you)

## Che cos'è l'Internet of Things?

Il termine 'Internet of Things' è stato coniato da [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) nel 1999 per indicare la connessione di Internet al mondo fisico tramite sensori. Da allora, il termine è stato usato per descrivere qualsiasi dispositivo che interagisca con il mondo fisico circostante, raccogliendo dati dai sensori oppure fornendo interazioni con il mondo reale tramite attuatori (dispositivi che svolgono un'azione, ad esempio attivare un interruttore o accendere un LED), generalmente connessi ad altri dispositivi o a Internet.

> **I sensori** raccolgono informazioni dal mondo, ad esempio misurando velocità, temperatura o posizione.
>
> **Gli attuatori** trasformano i segnali elettrici in interazioni con il mondo reale, ad esempio azionando un interruttore, accendendo le luci, producendo suoni o inviando segnali di controllo ad altro hardware, per esempio per attivare una presa elettrica.

L'IoT come ambito tecnologico non riguarda solo i dispositivi: include servizi basati sul cloud in grado di elaborare i dati dei sensori o inviare richieste agli attuatori collegati ai dispositivi IoT. Include anche dispositivi che non dispongono di connettività Internet o non ne hanno bisogno, spesso chiamati dispositivi edge. Questi dispositivi possono elaborare i dati dei sensori e rispondere autonomamente, di solito usando modelli di IA addestrati nel cloud.

L'IoT è un settore tecnologico in rapida crescita. Si stima che entro la fine del 2020 fossero stati distribuiti e connessi a Internet 30 miliardi di dispositivi IoT. Guardando al futuro, si stima che entro il 2025 i dispositivi IoT raccoglieranno quasi 80 zettabyte di dati, ovvero 80 mila miliardi di gigabyte. È una quantità enorme di dati!

![Un grafico mostra il numero di dispositivi IoT attivi nel tempo, con una crescita da meno di 5 miliardi nel 2015 a oltre 30 miliardi nel 2025](../../../../../images/connected-iot-devices.svg)

✅ Fai una piccola ricerca: quanta parte dei dati generati dai dispositivi IoT viene effettivamente utilizzata e quanta viene sprecata? Perché così tanti dati vengono ignorati?

Questi dati sono fondamentali per il successo dell'IoT. Per diventare uno sviluppatore IoT di successo, devi capire quali dati raccogliere, come raccoglierli, come prendere decisioni in base a essi e come usare tali decisioni per interagire con il mondo fisico, se necessario.

## Dispositivi IoT

La **T** in IoT sta per **Things** - dispositivi che interagiscono con il mondo fisico circostante, raccogliendo dati dai sensori o fornendo interazioni con il mondo reale tramite attuatori.

I dispositivi destinati alla produzione o all'uso commerciale, come i fitness tracker per i consumatori o i controller di macchine industriali, sono solitamente realizzati su misura. Usano circuiti stampati personalizzati, e a volte persino processori personalizzati, progettati per soddisfare le esigenze di un'attività specifica, che si tratti di essere abbastanza piccoli da stare al polso o abbastanza robusti da funzionare in un ambiente di fabbrica con temperature, sollecitazioni o vibrazioni elevate.

Se sei uno sviluppatore che sta imparando l'IoT o creando un prototipo di dispositivo, dovrai iniziare con un kit di sviluppo. Si tratta di dispositivi IoT generici progettati per gli sviluppatori, spesso dotati di funzioni che non troveresti in un dispositivo destinato alla produzione, come una serie di pin esterni a cui collegare sensori o attuatori, hardware di supporto al debug o risorse aggiuntive che aumenterebbero inutilmente i costi nella produzione su larga scala.

Questi kit di sviluppo rientrano generalmente in due categorie: microcontrollori e computer a scheda singola. Li presenteremo qui e li approfondiremo nella prossima lezione.

> 💁 Anche il tuo telefono può essere considerato un dispositivo IoT generico, con sensori e attuatori integrati e diverse app che li usano in modi diversi con vari servizi cloud. Esistono persino tutorial sull'IoT che usano un'app per telefono come dispositivo IoT.

### Microcontrollori

Un microcontrollore (chiamato anche MCU, abbreviazione di microcontroller unit) è un piccolo computer composto da:

🧠 Una o più unità di elaborazione centrale (CPU) - il «cervello» del microcontrollore che esegue il programma

💾 Memoria (RAM e memoria del programma) - dove vengono archiviati il programma, i dati e le variabili

🔌 Connessioni di ingresso/uscita (I/O) programmabili, per comunicare con le periferiche esterne (dispositivi collegati) come sensori e attuatori

I microcontrollori sono in genere dispositivi di calcolo a basso costo: il prezzo medio di quelli usati nell'hardware personalizzato è sceso a circa$0,50 USD, e alcuni dispositivi costano appena$0,03 USD. I kit di sviluppo possono costare anche solo$4 USD, con prezzi che aumentano man mano che si aggiungono funzioni. Il [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), un kit di sviluppo con microcontrollore di [Seeed studios](https://www.seeedstudio.com) dotato di sensori, attuatori, Wi-Fi e schermo costa circa$30.

![Un Wio Terminal](../../../../../translated_images/it/wio-terminal.b8299ee16587db9a.webp)

> 💁 Quando cerchi informazioni sui microcontrollori su Internet, fai attenzione a cercare il termine **MCU** perché troverai molti risultati sull'universo cinematografico Marvel, non sui microcontrollori.

I microcontrollori sono progettati per essere programmati per svolgere un numero limitato di attività molto specifiche, anziché fungere da computer generici come i PC o i Mac. Tranne in casi molto particolari, non è possibile collegare un monitor, una tastiera e un mouse e usarli per attività generiche.

I kit di sviluppo per microcontrollori sono in genere dotati di sensori e attuatori aggiuntivi integrati. La maggior parte delle schede ha uno o più LED programmabili e altri dispositivi, come connettori standard per aggiungere sensori o attuatori tramite gli ecosistemi di vari produttori, oppure sensori integrati (di solito quelli più diffusi, come i sensori di temperatura). Alcuni microcontrollori dispongono di connettività wireless integrata, come Bluetooth o Wi-Fi, oppure hanno sulla scheda microcontrollori aggiuntivi che forniscono questa connettività.

> 💁 I microcontrollori sono solitamente programmati in C/C++.

### Computer a scheda singola

Un computer a scheda singola è un piccolo dispositivo di calcolo che integra tutti gli elementi di un computer completo su un'unica scheda di dimensioni ridotte. Questi dispositivi hanno caratteristiche simili a quelle di un PC o Mac desktop o portatile, eseguono un sistema operativo completo, ma sono più piccoli, consumano meno energia e costano molto meno.

![Un Raspberry Pi 4](../../../../../translated_images/it/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi è uno dei computer a scheda singola più diffusi.

Come i microcontrollori, i computer a scheda singola hanno una CPU, memoria e pin di ingresso/uscita, ma dispongono anche di funzioni aggiuntive, come un chip grafico che consente di collegare monitor, uscite audio e porte USB a cui collegare tastiere, mouse e altri dispositivi USB standard, come webcam o unità di archiviazione esterne. I programmi vengono archiviati su schede SD o dischi rigidi insieme a un sistema operativo, anziché su un chip di memoria integrato nella scheda.

> 🎓 Puoi pensare a un computer a scheda singola come a una versione più piccola ed economica del PC o Mac su cui stai leggendo questo testo, con in più pin GPIO (di ingresso generico/uscita) per interagire con sensori e attuatori.

I computer a scheda singola sono computer completi e possono quindi essere programmati in qualsiasi linguaggio. I dispositivi IoT vengono programmati in genere in Python.

### Scelta dell'hardware per le lezioni successive

Tutte le lezioni successive includono esercitazioni che prevedono l'uso di un dispositivo IoT per interagire con il mondo fisico e comunicare con il cloud. Ogni lezione supporta 3 opzioni di dispositivi: Arduino (usando un Wio Terminal di Seeed Studios), oppure un computer a scheda singola, fisico (un Raspberry Pi 4) o virtuale, in esecuzione sul tuo PC o Mac.

Puoi consultare la [guida all'hardware](../../../hardware.md).

> 💁 Non è necessario acquistare hardware IoT per completare le esercitazioni: puoi fare tutto usando un computer a scheda singola virtuale.

La scelta dell'hardware dipende da te: da ciò che hai a disposizione a casa o a scuola e dal linguaggio di programmazione che conosci o che intendi imparare. Entrambe le varianti hardware usano lo stesso ecosistema di sensori, quindi, se inizi con una, puoi passare all'altra senza dover sostituire la maggior parte del kit. Il computer a scheda singola virtuale equivale a imparare con un Raspberry Pi e, se in seguito ne acquisti uno con i relativi sensori, potrai trasferirvi la maggior parte del codice.

### Kit di sviluppo Arduino

Se ti interessa imparare a sviluppare per microcontrollori, puoi svolgere le esercitazioni usando un dispositivo Arduino. Ti servirà una conoscenza di base della programmazione in C/C++; le lezioni insegneranno solo il codice pertinente al framework Arduino, ai sensori e agli attuatori utilizzati e alle librerie che comunicano con il cloud.

Le esercitazioni useranno [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) con l'estensione [PlatformIO per lo sviluppo di microcontrollori](https://platformio.org). Se hai già esperienza con questo strumento, puoi usare anche l'IDE Arduino, ma non saranno fornite istruzioni.

### Kit di sviluppo per computer a scheda singola

Se ti interessa imparare a sviluppare soluzioni IoT usando computer a scheda singola, puoi svolgere le esercitazioni con un Raspberry Pi o con un dispositivo virtuale in esecuzione sul tuo PC o Mac.

Ti servirà una conoscenza di base della programmazione in Python, perché le lezioni insegneranno solo il codice pertinente ai sensori e agli attuatori utilizzati e alle librerie che comunicano con il cloud.

> 💁 Se vuoi imparare a programmare in Python, guarda le seguenti due serie di video:
>
> * [Python per principianti](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Ancora Python per principianti](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Le esercitazioni useranno [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Se usi un Raspberry Pi, puoi eseguirlo con la versione desktop completa di Raspberry Pi OS e scrivere tutto il codice direttamente sul Pi usando [la versione di VS Code per Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), oppure usare il Pi in modalità headless e programmare dal tuo PC o Mac con VS Code e l'estensione [Remote SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) che ti consente di connetterti al Pi e modificare, eseguire il debug e avviare il codice come se stessi lavorando direttamente sul dispositivo.

Se scegli l'opzione del dispositivo virtuale, programmerai direttamente sul tuo computer. Anziché accedere a sensori e attuatori, userai uno strumento che simula questo hardware, fornendo valori dei sensori che puoi definire e mostrando sullo schermo i risultati prodotti dagli attuatori.

## Configurare il dispositivo

Prima di iniziare a programmare il tuo dispositivo IoT, dovrai eseguire una breve configurazione. Segui le istruzioni pertinenti qui sotto in base al dispositivo che userai.

> 💁 Se non hai ancora un dispositivo, consulta la [guida all'hardware](../../../hardware.md) per decidere quale dispositivo usare e quali componenti hardware aggiuntivi acquistare. Non è necessario acquistare hardware, perché tutti i progetti possono essere eseguiti con hardware virtuale.

Queste istruzioni includono collegamenti a siti web di terze parti, forniti dai creatori dell'hardware o degli strumenti che userai. In questo modo potrai consultare sempre le istruzioni più aggiornate per i vari strumenti e componenti hardware.

Segui la guida pertinente per configurare il dispositivo e completare un progetto «Hello World». Questo sarà il primo passo per creare una luce notturna IoT nelle 4 lezioni di questa sezione introduttiva.

* [Arduino - Wio Terminal](wio-terminal.md)
* [Computer a scheda singola - Raspberry Pi](pi.md)
* [Computer a scheda singola - Dispositivo virtuale](virtual-device.md)

✅ Userai VS Code sia per Arduino sia per i computer a scheda singola. Se non lo hai mai usato, puoi saperne di più sul [sito di VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Applicazioni dell'IoT

L'IoT copre un'enorme varietà di casi d'uso, suddivisi in alcune categorie generali:

* IoT per i consumatori
* IoT commerciale
* IoT industriale
* IoT per le infrastrutture

✅ Fai una piccola ricerca: per ciascuna delle aree descritte di seguito, trova un esempio concreto che non sia già presente nel testo.

### IoT consumer

L’IoT consumer si riferisce ai dispositivi IoT che i consumatori acquistano e usano in casa. Alcuni di questi dispositivi sono incredibilmente utili, come gli altoparlanti intelligenti, i sistemi di riscaldamento intelligenti e i robot aspirapolvere. L’utilità di altri è discutibile, come i rubinetti a comando vocale, che poi non si riescono a chiudere perché il comando vocale non riesce a sentire la voce mentre scorre l’acqua.

I dispositivi IoT consumer consentono alle persone di fare di più nell’ambiente che le circonda, in particolare a 1 miliardo di persone con disabilità. I robot aspirapolvere possono garantire pavimenti puliti alle persone con difficoltà motorie che non riescono a passare l’aspirapolvere da sole; i forni a comando vocale permettono alle persone con problemi di vista o di controllo motorio di riscaldare i forni usando solo la voce; i dispositivi di monitoraggio della salute consentono ai pazienti di seguire autonomamente le patologie croniche, con aggiornamenti più frequenti e dettagliati sulle proprie condizioni. Questi dispositivi stanno diventando così onnipresenti che persino i bambini piccoli li usano nella vita quotidiana: per esempio, gli studenti che seguivano le lezioni a distanza durante la pandemia di COVID impostavano timer sui dispositivi domestici intelligenti per tenere traccia dei compiti o sveglie per ricordarsi delle lezioni imminenti.

✅ Quali dispositivi IoT consumer hai addosso o in casa?

### IoT commerciale

L’IoT commerciale riguarda l’uso dell’IoT sul posto di lavoro. In un ufficio potrebbero esserci sensori di presenza e rilevatori di movimento per gestire l’illuminazione e il riscaldamento, tenendo luci e riscaldamento spenti quando non servono e riducendo così i costi e le emissioni di carbonio. In una fabbrica, i dispositivi IoT possono rilevare i rischi per la sicurezza, per esempio se i lavoratori non indossano il casco o se il rumore raggiunge livelli pericolosi. Nel commercio al dettaglio, i dispositivi IoT possono misurare la temperatura delle celle frigorifere e avvisare il negoziante se un frigorifero o un congelatore esce dall’intervallo di temperatura richiesto; oppure possono monitorare i prodotti sugli scaffali e indicare ai dipendenti quali rifornire. Il settore dei trasporti si affida sempre più all’IoT per monitorare la posizione dei veicoli, rilevare i chilometri percorsi su strada ai fini dei pedaggi, verificare il rispetto delle ore di guida e delle pause oppure avvisare il personale quando un veicolo si avvicina a un deposito, così da prepararsi al carico o allo scarico.

✅ Quali dispositivi IoT commerciali ci sono nella tua scuola o sul tuo posto di lavoro?

### IoT industriale (IIoT)

L’IoT industriale, o IIoT, consiste nell’uso di dispositivi IoT per controllare e gestire macchinari su larga scala. Comprende numerosi casi d’uso, dalle fabbriche all’agricoltura digitale.

Le fabbriche usano i dispositivi IoT in molti modi diversi. I macchinari possono essere monitorati con più sensori per rilevare parametri come la temperatura, le vibrazioni e la velocità di rotazione. Questi dati possono poi essere monitorati per fermare la macchina se supera determinate soglie: per esempio, se si surriscalda, viene spenta. I dati possono anche essere raccolti e analizzati nel tempo per effettuare la manutenzione predittiva: i modelli di IA esaminano i dati che precedono un guasto e li usano per prevedere altri guasti prima che si verifichino.

L’agricoltura digitale è importante perché il pianeta possa nutrire una popolazione in crescita, soprattutto i 2 miliardi di persone appartenenti a 500 milioni di famiglie che vivono di [agricoltura di sussistenza](https://wikipedia.org/wiki/Subsistence_agriculture). L’agricoltura digitale può spaziare da pochi sensori dal costo di pochi dollari a enormi impianti commerciali. Un agricoltore può iniziare monitorando le temperature e usando i [gradi giorno di crescita](https://wikipedia.org/wiki/Growing_degree-day) per prevedere quando un raccolto sarà pronto. Può collegare il monitoraggio dell’umidità del suolo a sistemi di irrigazione automatizzati, per fornire alle piante tutta l’acqua necessaria, ma non di più, evitando che le colture si secchino senza sprecarne. Gli agricoltori si spingono ancora oltre e usano droni, dati satellitari e IA per monitorare la crescita delle colture, le malattie e la qualità del suolo su vaste aree agricole.

✅ Quali altri dispositivi IoT potrebbero aiutare gli agricoltori?

### IoT per le infrastrutture

L’IoT per le infrastrutture consiste nel monitorare e controllare le infrastrutture locali e globali che le persone usano ogni giorno.

[Le città intelligenti](https://wikipedia.org/wiki/Smart_city) sono aree urbane che usano dispositivi IoT per raccogliere dati sulla città e utilizzarli per migliorarne il funzionamento. Queste città sono solitamente gestite grazie alla collaborazione tra amministrazioni locali, università e imprese del territorio, e monitorano e gestiscono aspetti che vanno dai trasporti ai parcheggi e all’inquinamento. Per esempio, a Copenaghen, in Danimarca, l’inquinamento atmosferico è importante per i residenti: viene quindi misurato e i dati vengono usati per indicare i percorsi più puliti per andare in bicicletta o fare jogging.

[Le reti elettriche intelligenti](https://wikipedia.org/wiki/Smart_grid) consentono di analizzare meglio la domanda di energia raccogliendo dati sui consumi a livello delle singole abitazioni. Questi dati possono orientare le decisioni a livello nazionale, per esempio su dove costruire nuove centrali elettriche, e a livello personale, offrendo agli utenti informazioni sulla quantità di energia che consumano, sui momenti in cui la usano e persino suggerimenti per ridurre i costi, come ricaricare le auto elettriche di notte.

✅ Se potessi aggiungere dispositivi IoT per misurare qualsiasi cosa nel luogo in cui vivi, che cosa sceglieresti?

## Esempi di dispositivi IoT che potresti avere intorno a te

Ti sorprenderà scoprire quanti dispositivi IoT hai intorno. Sto scrivendo da casa e ho i seguenti dispositivi connessi a Internet e dotati di funzioni intelligenti, come il controllo tramite app o voce oppure la possibilità di inviarmi dati sul telefono:

* Diversi altoparlanti intelligenti
* Frigorifero, lavastoviglie, forno e microonde
* Monitor dell’elettricità per i pannelli solari
* Prese intelligenti
* Videocitofono e telecamere di sicurezza
* Termostato intelligente con diversi sensori intelligenti per le stanze
* Apriporta del garage
* Sistemi di intrattenimento domestico e televisori a comando vocale
* Luci
* Dispositivi indossabili per il fitness e il monitoraggio della salute

Tutti questi tipi di dispositivi sono dotati di sensori e/o attuatori e comunicano con Internet. Dal telefono posso vedere se la porta del garage è aperta e chiedere al mio altoparlante intelligente di chiuderla. Posso anche impostare un timer, così se di notte è ancora aperta, si chiuderà automaticamente. Quando suona il campanello, posso vedere dal telefono chi c’è, ovunque mi trovi nel mondo, e parlare con quella persona tramite l’altoparlante e il microfono integrati nel campanello. Posso monitorare la glicemia, la frequenza cardiaca e il sonno, cercando schemi nei dati per migliorare la mia salute. Posso controllare le luci tramite il cloud e restare al buio quando la connessione Internet si interrompe.

---

## 🚀 Sfida

Elenca quanti più dispositivi IoT possibile presenti a casa, a scuola o sul posto di lavoro: potrebbero essere più di quanto immagini!

## Quiz post-lezione

[Quiz post-lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Ripasso e studio autonomo

Informati sui vantaggi e sui fallimenti dei progetti di IoT consumer. Cerca sui siti di notizie articoli su casi in cui qualcosa è andato storto, per esempio problemi di privacy, guasti hardware o problemi dovuti alla mancanza di connettività.

Alcuni esempi:

* Dai un’occhiata all’account Twitter **[Internet of Sh*t](https://twitter.com/internetofshit)** *(avviso: linguaggio volgare)* per alcuni buoni esempi di fallimenti dell’IoT consumer.
* [c|net - Il mio Apple Watch mi ha salvato la vita: 5 persone raccontano la loro storia](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net - Un tecnico ADT si dichiara colpevole di aver spiato per anni i filmati delle telecamere dei clienti](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(avviso sui contenuti: voyeurismo senza consenso)*

## Compito

[Esamina un progetto IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->