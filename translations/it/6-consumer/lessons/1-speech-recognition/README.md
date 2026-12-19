# Riconoscere il parlato con un dispositivo IoT

![Una panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-21.e34de51354d6606f.webp)

> Schema illustrato di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull’immagine per ingrandirla.

Questo video offre una panoramica del servizio Voce di Azure, un argomento che verrà trattato in questa lezione:

[![Come iniziare a usare la risorsa Voce di Cognitive Services dal canale YouTube di Microsoft Azure](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Fai clic sull’immagine qui sopra per guardare un video

## Quiz prima della lezione

[Quiz prima della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Introduzione

«Alexa, imposta un timer di 12 minuti»

«Alexa, stato del timer»

«Alexa, imposta un timer di 8 minuti chiamato broccoli al vapore»

I dispositivi intelligenti sono sempre più diffusi. Non solo sotto forma di altoparlanti intelligenti come HomePod, Echo e Google Home, ma anche integrati nei nostri telefoni, orologi e persino nelle lampade e nei termostati.

> 💁 A casa mia ho almeno 19 dispositivi con assistenti vocali, e sono solo quelli di cui sono a conoscenza!

Il controllo vocale migliora l’accessibilità, consentendo alle persone con mobilità ridotta di interagire con i dispositivi. Che si tratti di una disabilità permanente, come essere nati senza braccia, o temporanea, come avere le braccia rotte, oppure di avere le mani occupate con la spesa o con bambini piccoli, poter controllare la casa con la voce invece che con le mani apre nuove possibilità di accesso. Gridare «Ehi Siri, chiudi la porta del garage» mentre si cambia un neonato e si tiene a bada un bambino turbolento può essere un piccolo ma efficace miglioramento della vita quotidiana.

Una delle funzioni più usate degli assistenti vocali è impostare timer, soprattutto in cucina. Poter impostare più timer usando solo la voce è di grande aiuto in cucina: non serve smettere di impastare, mescolare la zuppa o pulirsi le mani dal ripieno dei ravioli per usare un timer fisico.

In questa lezione imparerai a integrare il riconoscimento vocale nei dispositivi IoT. Imparerai a conoscere i microfoni come sensori, a acquisire l’audio da un microfono collegato a un dispositivo IoT e a usare l’IA per convertire in testo ciò che viene ascoltato. Nel resto di questo progetto costruirai un timer da cucina intelligente, in grado di impostare timer con la voce in più lingue.

In questa lezione tratteremo:

* [Microfoni](#microphones)
* [Acquisire audio dal dispositivo IoT](#capture-audio-from-your-iot-device)
* [Da parlato a testo](#speech-to-text)
* [Convertire il parlato in testo](#convert-speech-to-text)

## Microfoni

I microfoni sono sensori analogici che convertono le onde sonore in segnali elettrici. Le vibrazioni dell’aria fanno muovere di pochissimo i componenti del microfono, causando piccole variazioni nei segnali elettrici. Queste variazioni vengono poi amplificate per generare un’uscita elettrica.

### Tipi di microfono

Esistono diversi tipi di microfono:

* Dinamici: i microfoni dinamici hanno un magnete collegato a una membrana mobile che si sposta in una bobina di filo, creando una corrente elettrica. Il funzionamento è opposto a quello della maggior parte degli altoparlanti, che usano una corrente elettrica per muovere un magnete in una bobina di filo, facendo vibrare una membrana e producendo così il suono. Per questo gli altoparlanti possono essere usati come microfoni dinamici e i microfoni dinamici possono essere usati come altoparlanti. Nei dispositivi come i citofoni, in cui l’utente ascolta oppure parla, ma non fa entrambe le cose contemporaneamente, un singolo dispositivo può fungere sia da altoparlante sia da microfono.

    I microfoni dinamici non hanno bisogno di alimentazione per funzionare: il segnale elettrico viene generato interamente dal microfono.

    ![Patti Smith canta usando un Shure SM58 (microfono cardioide dinamico) tipo](../../../../../translated_images/it/dynamic-mic.8babac890a2d80df.webp)

* A nastro: i microfoni a nastro sono simili a quelli dinamici, ma al posto di una membrana hanno un nastro metallico. Questo nastro si muove in un campo magnetico, generando una corrente elettrica. Come i microfoni dinamici, quelli a nastro non hanno bisogno di alimentazione per funzionare.

    ![Edmund Lowe, attore americano, in piedi davanti a un microfono radiofonico (con l’etichetta (NBC) Blue Network), tiene in mano un copione, 1942](../../../../../translated_images/it/ribbon-mic.eacc8e092c7441ca.webp)

* A condensatore: i microfoni a condensatore hanno una sottile membrana metallica e una piastra posteriore metallica fissa. A entrambe viene applicata elettricità e, mentre la membrana vibra, la carica statica tra le piastre cambia generando un segnale. I microfoni a condensatore hanno bisogno di alimentazione per funzionare, detta *alimentazione phantom*.

    ![Microfono a condensatore a diaframma piccolo C451B di AKG Acoustics](../../../../../translated_images/it/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS: i microfoni MEMS (sistemi microelettromeccanici) sono microfoni integrati in un chip. Hanno una membrana sensibile alla pressione, incisa su un chip di silicio, e funzionano in modo simile a un microfono a condensatore. Possono essere molto piccoli e integrati nei circuiti.

    ![Un microfono MEMS su una scheda elettronica](../../../../../translated_images/it/mems-microphone.80574019e1f5e4d9.webp)

    Nell’immagine qui sopra, il chip contrassegnato con **LEFT** è un microfono MEMS, con una membrana minuscola larga meno di un millimetro.

✅ Fai qualche ricerca: quali microfoni hai intorno a te, nel computer, nel telefono, nelle cuffie o in altri dispositivi? Di che tipo sono?

### Audio digitale

L’audio è un segnale analogico che contiene informazioni molto dettagliate. Per convertire questo segnale in digitale, è necessario campionare l’audio molte migliaia di volte al secondo.

> 🎓 Il campionamento consiste nel convertire il segnale audio in un valore digitale che rappresenta il segnale in un determinato istante.

![Grafico a linee che mostra un segnale con punti discreti a intervalli regolari](../../../../../translated_images/it/sampling.6f4fadb3f2d9dfe7.webp)

L’audio digitale viene campionato usando la modulazione a codifica di impulsi, o PCM. La PCM consiste nel leggere la tensione del segnale e selezionare il valore discreto più vicino a quella tensione, in base a una dimensione definita.

> 💁 Puoi pensare alla PCM come alla versione per i sensori della modulazione di larghezza di impulso, o PWM (La PWM è stata trattata nella [lezione 3 del progetto introduttivo](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). La PCM converte un segnale analogico in digitale, mentre la PWM converte un segnale digitale in analogico.

Per esempio, la maggior parte dei servizi di streaming musicale offre audio a 16 o 24 bit. Ciò significa che convertono la tensione in un valore che rientra in un intero a 16 o 24 bit. L’audio a 16 bit rappresenta il valore con un numero compreso tra -32.768 e 32.767; quello a 24 bit, tra −8.388.608 e 8.388.607. Più bit ci sono, più il campione si avvicina a ciò che le nostre orecchie sentono davvero.

> 💁 Forse hai sentito parlare dell’audio a 8 bit, spesso chiamato LoFi. Si tratta di audio campionato usando solo 8 bit, quindi con valori da -128 a 127. A causa dei limiti hardware, i primi computer potevano riprodurre audio solo a 8 bit, perciò questo formato è spesso usato nei videogiochi retrò.

Questi campioni vengono acquisiti molte migliaia di volte al secondo, usando frequenze di campionamento ben definite e misurate in KHz (migliaia di letture al secondo). I servizi di streaming musicale usano 48 KHz per la maggior parte dell’audio, ma alcuni contenuti audio «senza perdita» arrivano fino a 96 KHz o persino 192 KHz. Più alta è la frequenza di campionamento, più l’audio si avvicina all’originale, fino a un certo limite. Si discute se gli esseri umani riescano a percepire la differenza sopra i 48 KHz.

✅ Fai qualche ricerca: se usi un servizio di streaming musicale, quale frequenza e dimensione di campionamento usa? Se usi i CD, quali sono la frequenza e la dimensione di campionamento dell’audio su CD?

Esistono diversi formati per i dati audio. Probabilmente conosci i file mp3: dati audio compressi per ridurne le dimensioni senza perdere qualità. L’audio non compresso viene spesso salvato come file WAV, che contiene 44 byte di informazioni di intestazione seguiti dai dati audio grezzi. L’intestazione contiene informazioni come la frequenza di campionamento (per esempio, 16000 per 16 KHz) e la dimensione del campione (16 per 16 bit), oltre al numero di canali. Dopo l’intestazione, il file WAV contiene i dati audio grezzi.

> 🎓 Il termine canali indica quanti flussi audio distinti compongono l’audio. Per esempio, l’audio stereo con canale sinistro e destro ha 2 canali. L’audio surround 7.1 per un impianto home theater ne ha 8.

### Dimensione dei dati audio

I dati audio sono relativamente voluminosi. Per esempio, acquisire audio non compresso a 16 bit e 16 KHz (una frequenza adeguata per un modello di conversione da parlato a testo)richiede 32 KB di dati per ogni secondo di audio:

* 16 bit equivalgono a 2 byte per campione (1 byte è composto da 8 bit).
* 16 KHz corrispondono a 16.000 campioni al secondo.
* 16.000 x 2 byte = 32.000 byte al secondo.

Può sembrare una piccola quantità di dati, ma se usi un microcontrollore con memoria limitata può essere molto. Per esempio, il Wio Terminal ha 192 KB di memoria, che devono contenere anche il codice del programma e le variabili. Anche se il codice del programma fosse minuscolo, non potresti acquisire più di 5 secondi di audio.

I microcontrollori possono accedere a memoria aggiuntiva, per esempio schede SD o memoria flash. Quando costruisci un dispositivo IoT che acquisisce audio, devi assicurarti non solo di avere memoria aggiuntiva, ma anche che il codice scriva l’audio acquisito dal microfono direttamente su tale memoria e, quando lo invia al cloud, lo trasmetta dalla memoria alla richiesta web. In questo modo eviti di esaurire la memoria cercando di conservare in una sola volta l’intero blocco di dati audio.

## Acquisire audio dal dispositivo IoT

Il dispositivo IoT può essere collegato a un microfono per acquisire audio, pronto per essere convertito in testo. Può anche essere collegato ad altoparlanti per riprodurre audio. Nelle lezioni successive questi serviranno per fornire riscontri audio, ma è utile configurare gli altoparlanti fin da ora per provare il microfono.

### Attività: configurare il microfono e gli altoparlanti

Segui la guida pertinente per configurare il microfono e gli altoparlanti del tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-microphone.md)
* [Computer a scheda singola - Raspberry Pi](pi-microphone.md)
* [Computer a scheda singola - dispositivo virtuale](virtual-device-microphone.md)

### Attività: acquisire audio

Segui la guida pertinente per acquisire audio sul tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-audio.md)
* [Computer a scheda singola - Raspberry Pi](pi-audio.md)
* [Computer a scheda singola - dispositivo virtuale](virtual-device-audio.md)

## Da parlato a testo

La conversione da parlato a testo, o riconoscimento vocale, consiste nell’usare l’IA per convertire in testo le parole contenute in un segnale audio.

### Modelli di riconoscimento vocale

Per convertire il parlato in testo, i campioni del segnale audio vengono raggruppati e forniti a un modello di apprendimento automatico basato su una rete neurale ricorrente (RNN). Si tratta di un tipo di modello di apprendimento automatico che può usare i dati precedenti per prendere decisioni sui dati in ingresso. Per esempio, la RNN potrebbe riconoscere un blocco di campioni audio come il suono «Hel» e, quando riceve un altro blocco che identifica come il suono «lo», combinarlo con il suono precedente, rilevare che «Hello» è una parola valida e selezionarla come risultato.

I modelli di apprendimento automatico accettano sempre dati della stessa dimensione. Il classificatore di immagini che hai realizzato in una lezione precedente ridimensiona le immagini a una dimensione fissa e le elabora. Lo stesso vale per i modelli vocali, che devono elaborare blocchi audio di dimensioni fisse. I modelli vocali devono poter combinare i risultati di più previsioni per ottenere la risposta e distinguere, per esempio, tra «Hi» e «Highway» o tra «flock» e «floccinaucinihilipilification».

I modelli vocali sono anche abbastanza avanzati da comprendere il contesto e correggere le parole riconosciute man mano che vengono elaborati altri suoni. Per esempio, se dici «I went to the shops to get two bananas and an apple too», userai tre parole che suonano allo stesso modo ma si scrivono diversamente: to, two e too. I modelli vocali sono in grado di comprendere il contesto e scegliere la grafia appropriata.

> 💁 Alcuni servizi vocali consentono personalizzazioni per funzionare meglio in ambienti rumorosi come le fabbriche o con termini specifici di un settore, come i nomi delle sostanze chimiche. Queste personalizzazioni vengono addestrate fornendo campioni audio e una trascrizione e funzionano tramite transfer learning, come quando hai addestrato un classificatore di immagini usando solo poche immagini in una lezione precedente.

### Privacy

Quando si usa la conversione da parlato a testo in un dispositivo IoT di consumo, la privacy è estremamente importante. Questi dispositivi ascoltano continuamente l’audio, quindi un utente non vuole che tutto ciò che dice venga inviato al cloud e convertito in testo. Oltre a consumare molta larghezza di banda Internet, ciò comporta notevoli implicazioni per la privacy, soprattutto quando alcuni produttori di dispositivi intelligenti selezionano casualmente audio da sottoporre a [persone che lo verificano confrontandolo con il testo generato, per contribuire a migliorare il modello](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Vuoi che il tuo dispositivo intelligente invii audio al cloud per l’elaborazione solo quando lo usi, non quando rileva suoni in casa, che potrebbero includere riunioni private o momenti intimi. La maggior parte dei dispositivi intelligenti funziona usando una *parola di attivazione*, una frase chiave come «Alexa», «Ehi Siri» o «OK Google», che attiva il dispositivo e lo porta ad ascoltare ciò che dici fino a quando rileva una pausa nel tuo discorso, segnalando che hai finito di parlare con il dispositivo.

> 🎓 Il rilevamento della parola di attivazione è anche chiamato *rilevamento delle parole chiave* o *riconoscimento delle parole chiave*.

Queste parole di attivazione vengono rilevate sul dispositivo, non nel cloud. Questi dispositivi intelligenti hanno piccoli modelli di IA che vengono eseguiti sul dispositivo e ascoltano la parola di attivazione; quando viene rilevata, iniziano a trasmettere l'audio al cloud per il riconoscimento. Questi modelli sono molto specializzati e ascoltano soltanto la parola di attivazione.

> 💁 Alcune aziende tecnologiche stanno aggiungendo più privacy ai propri dispositivi ed eseguono parte della conversione da parlato a testo sul dispositivo. Apple ha annunciato che, con gli aggiornamenti di iOS e macOS del 2021, supporterà la conversione da parlato a testo sul dispositivo e sarà in grado di gestire molte richieste senza dover usare il cloud. Questo è possibile grazie ai potenti processori dei suoi dispositivi, in grado di eseguire modelli di ML.

✅ Quali pensi siano le implicazioni in termini di privacy ed etica della memorizzazione dell'audio inviato al cloud? Questo audio dovrebbe essere memorizzato e, in caso affermativo, in che modo? Pensi che l'uso delle registrazioni da parte delle forze dell'ordine sia un compromesso accettabile rispetto alla perdita di privacy?

Il rilevamento delle parole di attivazione utilizza solitamente una tecnica nota come TinyML, che consiste nel convertire i modelli di ML in modo da poterli eseguire su microcontrollori. Questi modelli sono di dimensioni ridotte e consumano pochissima energia durante l'esecuzione.

Per evitare la complessità di addestrare e usare un modello per il rilevamento delle parole di attivazione, il timer intelligente che realizzerai in questa lezione userà un pulsante per avviare il riconoscimento vocale.

> 💁 Se vuoi provare a creare un modello per il rilevamento delle parole di attivazione da eseguire su Wio Terminal o Raspberry Pi, dai un'occhiata a questo [tutorial di Edge Impulse su come rispondere alla tua voce](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Se vuoi usare il tuo computer per farlo, puoi provare la guida rapida [per iniziare con Custom Keyword nella documentazione Microsoft](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Convertire il parlato in testo

![Logo dei servizi vocali](../../../../../translated_images/it/azure-speech-logo.a1f08c4befb0159f.webp)

Proprio come per la classificazione delle immagini in un progetto precedente, esistono servizi di IA predefiniti in grado di prendere un file audio contenente parlato e convertirlo in testo. Uno di questi è Speech Service, parte di Cognitive Services: servizi di IA predefiniti che puoi usare nelle tue app.

### Attività: configurare una risorsa di IA per il riconoscimento vocale

1. Crea un gruppo di risorse per questo progetto chiamato `smart-timer`

1. Usa il comando seguente per creare una risorsa vocale gratuita:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Sostituisci `<location>` con la località che hai usato quando hai creato il gruppo di risorse.

1. Ti servirà una chiave API per accedere alla risorsa vocale dal tuo codice. Esegui il comando seguente per ottenere la chiave:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Fai una copia di una delle chiavi.

### Attività: convertire il parlato in testo

Segui la guida pertinente per convertire il parlato in testo sul tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-speech-to-text.md)
* [Computer a scheda singola - Raspberry Pi](pi-speech-to-text.md)
* [Computer a scheda singola - dispositivo virtuale](virtual-device-speech-to-text.md)

---

## 🚀 Sfida

Il riconoscimento vocale esiste da molto tempo ed è in continuo miglioramento. Cerca informazioni sulle sue capacità attuali e confronta come si sono evolute nel tempo, anche considerando la precisione delle trascrizioni automatiche rispetto a quelle umane.

Cosa pensi che riservi il futuro al riconoscimento vocale?

## Quiz post-lezione

[Quiz post-lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Ripasso e studio autonomo

* Leggi i diversi tipi di microfono e il loro funzionamento nell'articolo [sulla differenza tra microfoni dinamici e a condensatore su Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Approfondisci Speech Service di Cognitive Services nella [documentazione di Speech Service su Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Leggi il rilevamento delle parole chiave nella [documentazione sul riconoscimento delle parole chiave su Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Compito

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->