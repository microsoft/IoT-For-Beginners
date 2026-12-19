# Interagire con il mondo fisico tramite sensori e attuatori

![Una panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-3.cc3b7b4cd646de59.webp)

> Illustrazione di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull’immagine per ingrandirla.

Questa lezione è stata tenuta nell’ambito della [serie Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) di [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). La lezione è stata tenuta in 2 video: una lezione di 1 ora e un’ora di ricevimento per approfondire alcuni argomenti e rispondere alle domande.

[![Lezione 3: interagire con il mondo fisico tramite sensori e attuatori](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Lezione 3: interagire con il mondo fisico tramite sensori e attuatori - Ora di ricevimento](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Fai clic sulle immagini qui sopra per guardare i video

## Quiz prima della lezione

[Quiz prima della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Introduzione

In questa lezione introdurremo due concetti importanti per il tuo dispositivo IoT: sensori e attuatori. Potrai anche metterli entrambi in pratica, aggiungendo un sensore di luce al tuo progetto IoT e poi un LED controllato dai livelli di luminosità, per realizzare una luce notturna.

In questa lezione tratteremo:

* [Cosa sono i sensori?](#what-are-sensors)
* [Usare un sensore](#use-a-sensor)
* [Tipi di sensori](#sensor-types)
* [Cosa sono gli attuatori?](#what-are-actuators)
* [Usare un attuatore](#use-an-actuator)
* [Tipi di attuatori](#actuator-types)

## Cosa sono i sensori?

I sensori sono dispositivi hardware che rilevano il mondo fisico, ovvero misurano una o più proprietà dell’ambiente circostante e inviano queste informazioni a un dispositivo IoT. Esiste un’enorme varietà di sensori, perché si possono misurare moltissime cose: dalle proprietà naturali, come la temperatura dell’aria, alle interazioni fisiche, come il movimento.

Alcuni sensori comuni sono:

* Sensori di temperatura: rilevano la temperatura dell’aria o quella del mezzo in cui sono immersi. Per gli hobbisti e gli sviluppatori, spesso questi sensori combinano in un unico dispositivo la misurazione della pressione atmosferica e dell’umidità.
* Pulsanti: rilevano quando vengono premuti.
* Sensori di luce: rilevano i livelli di luminosità e possono essere progettati per rilevare colori specifici, luce UV, luce IR o la luce visibile in generale.
* Fotocamere: rilevano una rappresentazione visiva del mondo scattando fotografie o trasmettendo video in streaming.
* Accelerometri: rilevano il movimento in più direzioni.
* Microfoni: rilevano i suoni, sia il livello sonoro generale sia i suoni provenienti da una direzione specifica.

✅ Fai qualche ricerca. Quali sensori ha il tuo telefono?

Tutti i sensori hanno una cosa in comune: convertono ciò che rilevano in un segnale elettrico che può essere interpretato da un dispositivo IoT. Il modo in cui viene interpretato questo segnale elettrico dipende dal sensore e dal protocollo di comunicazione utilizzato per comunicare con il dispositivo IoT.

## Usare un sensore

Segui la guida pertinente qui sotto per aggiungere un sensore al tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-sensor.md)
* [Computer a scheda singola - Raspberry Pi](pi-sensor.md)
* [Computer a scheda singola - dispositivo virtuale](virtual-device-sensor.md)

## Tipi di sensori

I sensori sono analogici o digitali.

### Sensori analogici

Alcuni dei sensori più semplici sono quelli analogici. Questi sensori ricevono una tensione dal dispositivo IoT; i componenti del sensore modificano questa tensione e la tensione restituita dal sensore viene misurata per determinarne il valore.

> 🎓 La tensione misura quanta forza è disponibile per spostare l’elettricità da un punto a un altro, per esempio dal polo positivo al polo negativo di una batteria. Una comune batteria AA, per esempio, è da 1,5 V (V è il simbolo dei volt) e può spingere l’elettricità con una forza di 1,5 V dal polo positivo a quello negativo. I diversi componenti elettrici richiedono tensioni diverse per funzionare: per esempio, un LED può illuminarsi con una tensione compresa tra 2 e 3 V, mentre una lampadina a incandescenza da 100 W richiede 240 V. Puoi approfondire l’argomento della tensione nella [pagina di Wikipedia sulla tensione](https://wikipedia.org/wiki/Voltage).

Un esempio è il potenziometro. È una manopola che puoi ruotare tra due posizioni e il sensore ne misura la rotazione.

![Un potenziometro impostato a metà: riceve 5 volt e restituisce 3,8 volt](../../../../../translated_images/it/potentiometer.35a348b9ce22f6ec.webp)

Il dispositivo IoT invia al potenziometro un segnale elettrico con una tensione, per esempio di (5 V). Quando si regola il potenziometro, cambia la tensione che esce dall’altro lato. Immagina un potenziometro con una manopola graduata da 0 a [11](https://wikipedia.org/wiki/Up_to_eleven), come la manopola del volume di un amplificatore. Quando il potenziometro è completamente spento, (0) quindi 0 V (0 volt) saranno restituiti. Quando è completamente acceso, (11), 5 V (5 volt) saranno restituiti.

> 🎓 Questa è una spiegazione semplificata. Puoi approfondire i potenziometri e le resistenze variabili nella [pagina di Wikipedia sul potenziometro](https://wikipedia.org/wiki/Potentiometer).

La tensione in uscita dal sensore viene quindi letta dal dispositivo IoT, che può reagire di conseguenza. A seconda del sensore, questa tensione può essere un valore arbitrario oppure corrispondere a un’unità di misura standard. Per esempio, un sensore analogico di temperatura basato su un [termistore](https://wikipedia.org/wiki/Thermistor) modifica la propria resistenza in base alla temperatura. La tensione in uscita può quindi essere convertita in una temperatura in kelvin e, di conseguenza, in °C o °F, tramite calcoli nel codice.

✅ Cosa pensi che succeda se il sensore restituisce una tensione più alta di quella inviata (per esempio, se proviene da un alimentatore esterno)? ⛔️ NON fare questa prova.

#### Conversione da analogico a digitale

I dispositivi IoT sono digitali: non possono lavorare con valori analogici, ma solo con 0 e 1. Ciò significa che i valori dei sensori analogici devono essere convertiti in un segnale digitale prima di poter essere elaborati. Molti dispositivi IoT sono dotati di convertitori analogico-digitali (ADC) per convertire gli ingressi analogici in rappresentazioni digitali del loro valore. I sensori possono utilizzare gli ADC anche tramite una scheda di collegamento. Per esempio, nell’ecosistema Seeed Grove con un Raspberry Pi, i sensori analogici si collegano a porte specifiche di una scheda aggiuntiva («hat») montata sul Pi e collegata ai pin GPIO del Pi; questa scheda include un ADC che converte la tensione in un segnale digitale che può essere inviato tramite i pin GPIO del Pi.

Immagina di avere un sensore di luce analogico collegato a un dispositivo IoT che usa 3,3 V e restituisce un valore di 1 V. Questo valore di 1 V non ha significato nel mondo digitale, quindi deve essere convertito. La tensione viene convertita in un valore analogico usando una scala che dipende dal dispositivo e dal sensore. Un esempio è il sensore di luce Seeed Grove, che restituisce valori da 0 a 1.023. Con questo sensore alimentato a 3,3 V, un’uscita di 1 V corrisponderebbe al valore 300. Un dispositivo IoT non può gestire 300 come valore analogico, quindi il valore verrebbe convertito in `0000000100101100`, la rappresentazione binaria di 300 dalla scheda Grove. Il dispositivo IoT elaborerebbe quindi questo valore.

✅ Se non conosci il sistema binario, fai qualche ricerca per imparare come vengono rappresentati i numeri con 0 e 1. La [lezione introduttiva sul sistema binario di BBC Bitesize](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) è un ottimo punto di partenza.

Dal punto di vista della programmazione, di solito tutto questo viene gestito dalle librerie fornite con i sensori, quindi non devi preoccuparti personalmente di questa conversione. Per il sensore di luce Grove, useresti la libreria Python e richiameresti la `light` proprietà, oppure useresti la libreria Arduino e richiameresti `analogRead` per ottenere un valore di 300.

### Sensori digitali

Come quelli analogici, i sensori digitali rilevano il mondo circostante tramite variazioni della tensione elettrica. La differenza è che restituiscono un segnale digitale, misurando solo due stati oppure utilizzando un ADC integrato. I sensori digitali sono sempre più diffusi perché evitano la necessità di usare un ADC, sia in una scheda di collegamento sia nel dispositivo IoT stesso.

Il sensore digitale più semplice è un pulsante o un interruttore. È un sensore con due stati: acceso o spento.

![Al pulsante vengono inviati 5 volt. Quando non è premuto, restituisce 0 volt; quando è premuto, restituisce 5 volt](../../../../../translated_images/it/button.eadb560b77ac45e5.webp)

I pin dei dispositivi IoT, come i pin GPIO, possono misurare direttamente questo segnale come 0 o 1. Se la tensione inviata è uguale a quella restituita, il valore letto è 1; altrimenti, è 0. Non occorre convertire il segnale: può essere solo 1 o 0.

> 💁 Le tensioni non sono mai esatte, soprattutto perché i componenti di un sensore presentano una certa resistenza; di solito è quindi prevista una tolleranza. Per esempio, i pin GPIO di un Raspberry Pi funzionano a 3,3 V e leggono come 1 un segnale restituito superiore a 1,8 V e come 0 uno inferiore a 1,8 V.

* Al pulsante arrivano 3,3 V. Il pulsante è spento, quindi ne escono 0 V e il valore risultante è 0
* Al pulsante arrivano 3,3 V. Il pulsante è acceso, quindi ne escono 3,3 V e il valore risultante è 1

I sensori digitali più avanzati leggono valori analogici, poi li convertono in segnali digitali utilizzando ADC integrati. Per esempio, un sensore digitale di temperatura continua a usare una termocoppia, proprio come un sensore analogico, e misura comunque la variazione di tensione causata dalla resistenza della termocoppia alla temperatura corrente. Invece di restituire un valore analogico e affidarsi al dispositivo o alla scheda di collegamento per convertirlo in un segnale digitale, un ADC integrato nel sensore converte il valore e lo invia al dispositivo IoT come una sequenza di 0 e 1. Questi 0 e 1 vengono inviati allo stesso modo del segnale digitale di un pulsante: 1 corrisponde alla tensione massima e 0 a 0 V.

![Un sensore digitale di temperatura converte una lettura analogica in dati binari, con 0 corrispondente a 0 volt e 1 a 5 volt, prima di inviarli a un dispositivo IoT](../../../../../translated_images/it/temperature-as-digital.85004491b977bae1.webp)

L’invio di dati digitali permette ai sensori di diventare più complessi e di trasmettere dati più dettagliati, persino dati crittografati per i sensori sicuri. Un esempio è la fotocamera: questo sensore acquisisce un’immagine e la invia al dispositivo IoT come dati digitali che la contengono, solitamente in un formato compresso come JPEG. Può persino trasmettere video in streaming, acquisendo immagini e inviando fotogrammi completi oppure un flusso video compresso.

## Cosa sono gli attuatori?

Gli attuatori sono l’opposto dei sensori: convertono un segnale elettrico proveniente dal dispositivo IoT in un’interazione con il mondo fisico, per esempio emettendo luce o suono oppure azionando un motore.

Alcuni attuatori comuni sono:

* LED: emettono luce quando vengono accesi
* Altoparlante: emette suoni in base al segnale ricevuto, da un semplice cicalino a un altoparlante in grado di riprodurre musica
* Motore passo-passo: converte un segnale in una rotazione di entità definita, per esempio ruotando una manopola di 90°
* Relè: sono interruttori che possono essere accesi o spenti tramite un segnale elettrico. Permettono a una bassa tensione proveniente da un dispositivo IoT di attivare tensioni più elevate.
* Schermi: sono attuatori più complessi che mostrano informazioni su un display a più segmenti. Gli schermi vanno dai semplici display a LED ai monitor video ad alta risoluzione.

✅ Fai qualche ricerca. Quali attuatori ha il tuo telefono?

## Usare un attuatore

Segui la guida pertinente qui sotto per aggiungere al tuo dispositivo IoT un attuatore controllato dal sensore e realizzare una luce notturna IoT. Il dispositivo rileverà i livelli di luminosità tramite il sensore di luce e userà un LED come attuatore per emettere luce quando il livello rilevato è troppo basso.

![Un diagramma di flusso dell’attività che mostra la lettura e il controllo dei livelli di luminosità e l’attivazione del LED](../../../../../translated_images/it/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino - Wio Terminal](wio-terminal-actuator.md)
* [Computer a scheda singola - Raspberry Pi](pi-actuator.md)
* [Computer a scheda singola - dispositivo virtuale](virtual-device-actuator.md)

## Tipi di attuatori

Come i sensori, gli attuatori sono analogici o digitali.

### Attuatori analogici

Gli attuatori analogici ricevono un segnale analogico e lo convertono in un qualche tipo di interazione, che varia in base alla tensione fornita.

Un esempio è una luce regolabile, come quelle che potresti avere in casa. La quantità di tensione fornita alla luce ne determina la luminosità.

![Una luce attenuata con una tensione bassa e più luminosa con una tensione più alta](../../../../../translated_images/it/dimmable-light.9ceffeb195dec1a8.webp)

Come nel caso dei sensori, il dispositivo IoT vero e proprio funziona con segnali digitali, non analogici. Ciò significa che, per inviare un segnale analogico, il dispositivo IoT ha bisogno di un convertitore digitale-analogico (DAC), integrato direttamente nel dispositivo IoT oppure su una scheda di connessione. Questo convertirà gli 0 e gli 1 del dispositivo IoT in una tensione analogica che l'attuatore può utilizzare.

✅ Cosa pensi che succeda se il dispositivo IoT invia una tensione più alta di quella che l'attuatore può gestire?
⛔️ NON provare a verificarlo.

#### Modulazione di larghezza d'impulso

Un'altra opzione per convertire i segnali digitali di un dispositivo IoT in un segnale analogico è la modulazione di larghezza d'impulso. Consiste nell'inviare molti brevi impulsi digitali che agiscono come se fossero un segnale analogico.

Ad esempio, puoi usare la PWM per controllare la velocità di un motore.

Immagina di controllare un motore alimentato a 5V. Invii un breve impulso al motore, portando la tensione a un livello alto (5V) per due centesimi di secondo (0.02s). In quel lasso di tempo il motore può compiere un decimo di giro, ovvero 36°. Il segnale si interrompe quindi per due centesimi di secondo (0.02s), inviando un segnale basso (0V). Ogni ciclo di accensione e spegnimento dura 0.04s. Il ciclo si ripete quindi.

![Rotazione di un motore a 150 RPM con la modulazione di larghezza d'impulso](../../../../../translated_images/it/pwm-motor-150rpm.83347ac04ca38482.webp)

Ciò significa che in un secondo hai 25 impulsi da 5V della durata di 0.02s che fanno ruotare il motore, ciascuno seguito da una pausa di 0.02s a 0V, durante la quale il motore non ruota. Ogni impulso fa ruotare il motore di un decimo di giro, quindi il motore completa 2.5 giri al secondo, ovvero 150 [giri al minuto](https://wikipedia.org/wiki/Revolutions_per_minute) (un'unità di misura non standard della velocità di rotazione).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Quando un segnale PWM è attivo per metà del tempo e inattivo per l'altra metà, si parla di [ciclo di lavoro del 50%](https://wikipedia.org/wiki/Duty_cycle). I cicli di lavoro si misurano come percentuale del tempo in cui il segnale è nello stato attivo rispetto allo stato inattivo.

![Rotazione di un motore a 75 RPM con la modulazione di larghezza d'impulso](../../../../../translated_images/it/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Puoi modificare la velocità del motore cambiando la durata degli impulsi. Ad esempio, con lo stesso motore puoi mantenere la durata del ciclo di 0.04s, dimezzando l'impulso attivo a 0.01s e portando quello inattivo a 0.03s. Hai lo stesso numero di impulsi al secondo (25), ma ogni impulso attivo dura la metà. Un impulso di durata dimezzata fa ruotare il motore di un ventesimo di giro e, con 25 impulsi al secondo, il motore completerà 1.25 giri al secondo, ovvero 75rpm. Modificando la velocità degli impulsi di un segnale digitale, hai dimezzato la velocità di un motore analogico.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Come faresti a mantenere fluida la rotazione del motore, soprattutto a basse velocità? Useresti pochi impulsi lunghi con pause lunghe oppure tanti impulsi molto brevi con pause molto brevi?

> 💁 Anche alcuni sensori usano la PWM per convertire i segnali analogici in segnali digitali.

> 🎓 Puoi leggere altro sulla modulazione di larghezza d'impulso nella [pagina sulla modulazione di larghezza d'impulso di Wikipedia](https://wikipedia.org/wiki/Pulse-width_modulation).

### Attuatori digitali

Gli attuatori digitali, come i sensori digitali, hanno due stati controllati da una tensione alta o bassa oppure hanno un DAC integrato, che consente loro di convertire un segnale digitale in uno analogico.

Un semplice attuatore digitale è un LED. Quando un dispositivo invia un segnale digitale pari a 1, viene inviata una tensione alta che accende il LED. Quando viene inviato un segnale digitale pari a 0, la tensione scende a 0V e il LED si spegne.

![Un LED è spento a 0 volt e acceso a 5V](../../../../../translated_images/it/led.ec6d94f66676a174.webp)

✅ A quali altri semplici attuatori a 2 stati riesci a pensare? Un esempio è un solenoide, un elettromagnete che può essere attivato per fare cose come spostare il chiavistello di una porta, bloccando/o sbloccando una porta.

Gli attuatori digitali più avanzati, come gli schermi, richiedono che i dati digitali vengano inviati in formati specifici. Di solito sono dotati di librerie che facilitano l'invio dei dati corretti per controllarli.

---

## 🚀 Sfida

La sfida delle ultime due lezioni consisteva nell'elencare quanti più dispositivi IoT possibile presenti in casa, a scuola o sul posto di lavoro e decidere se fossero basati su microcontrollori, su computer a scheda singola o persino su una combinazione di entrambi.

Per ciascun dispositivo elencato, a quali sensori e attuatori è collegato? Qual è lo scopo di ciascun sensore e attuatore collegato a questi dispositivi?

## Quiz dopo la lezione

[Quiz dopo la lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Ripasso e studio individuale

* Approfondisci l'elettricità e i circuiti su [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Leggi i diversi tipi di sensori di temperatura nella [guida ai sensori di temperatura di Seeed Studios](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Leggi informazioni sui LED nella [pagina di Wikipedia sui LED](https://wikipedia.org/wiki/Light-emitting_diode)

## Compito

[Fai una ricerca sui sensori e sugli attuatori](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->