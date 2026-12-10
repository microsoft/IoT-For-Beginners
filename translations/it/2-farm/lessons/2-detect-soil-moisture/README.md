# Rilevare l’umidità del suolo

![Una panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-6.3e493b60eee85adc.webp)

> Appunti illustrati di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull’immagine per visualizzarne una versione più grande.

Questa lezione è stata tenuta nell’ambito della [serie IoT per principianti, progetto 2 - Agricoltura digitale](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) di [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Sensori di umidità del suolo e agricoltura digitale](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Quiz prima della lezione

[Quiz prima della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Introduzione

Nell’ultima lezione abbiamo visto come misurare una proprietà ambientale e usarla per prevedere la crescita delle piante. La temperatura può essere controllata, ma farlo è costoso e richiede ambienti controllati. La proprietà ambientale più facile da controllare per le piante è l’acqua: qualcosa che viene gestito ogni giorno, dai sistemi di irrigazione su larga scala ai bambini piccoli che annaffiano i loro giardini con gli annaffiatoi.

![Un bambino che annaffia un giardino](../../../../../translated_images/it/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

In questa lezione imparerai a misurare l’umidità del suolo e, nella prossima, imparerai a controllare un sistema di irrigazione automatizzato. Questa lezione introduce un terzo sensore: hai già usato un sensore di luce e un sensore di temperatura, quindi in questa lezione imparerai anche di più su come sensori e attuatori comunicano con i dispositivi IoT, per capire meglio come un sensore di umidità del suolo può inviare dati a un dispositivo IoT.

In questa lezione tratteremo:

* [Umidità del suolo](#soil-moisture)
* [Come comunicano i sensori con i dispositivi IoT](#how-sensors-communicate-with-iot-devices)
* [Misurare i livelli di umidità del suolo](#measure-the-moisture-levels-in-soil)
* [Calibrazione dei sensori](#sensor-calibration)

## Umidità del suolo

Le piante hanno bisogno di acqua per crescere. Assorbono acqua attraverso tutta la pianta, ma la maggior parte viene assorbita dall’apparato radicale. L’acqua viene utilizzata dalla pianta per tre scopi:

* [Fotosintesi](https://wikipedia.org/wiki/Photosynthesis) - le piante producono una reazione chimica con acqua, anidride carbonica e luce per generare carboidrati e ossigeno.
* [Traspirazione](https://wikipedia.org/wiki/Transpiration) - le piante usano l’acqua per diffondere l’anidride carbonica dall’aria all’interno della pianta attraverso i pori delle foglie. Questo processo trasporta anche i nutrienti in tutta la pianta e la raffredda, in modo simile a come sudano gli esseri umani.
* Struttura - le piante hanno bisogno di acqua anche per mantenere la propria struttura: sono composte per il 90% d’acqua (rispetto agli esseri umani, che ne sono composti solo per il 60%) e quest’acqua mantiene rigide le cellule. Se una pianta non ha acqua a sufficienza, appassirà e alla fine morirà.

![L’acqua viene assorbita attraverso le radici delle piante e poi trasportata in tutta la pianta, dove viene usata per la fotosintesi e per la struttura della pianta](../../../../../translated_images/it/transpiration.b735aa34e4372e65.webp)

✅ Fai una ricerca: quanta acqua si perde attraverso la traspirazione?

L’apparato radicale ricava l’acqua dall’umidità del suolo in cui cresce la pianta. Se nel suolo c’è poca acqua, la pianta non riesce ad assorbirne abbastanza per crescere; se ce n’è troppa, le radici non riescono ad assorbire abbastanza ossigeno per funzionare. Questo porta alla morte delle radici e impedisce alla pianta di ottenere i nutrienti necessari per sopravvivere.

Per ottenere la crescita migliore delle piante, un agricoltore deve fare in modo che il suolo non sia né troppo bagnato né troppo asciutto. I dispositivi IoT possono aiutare misurando l’umidità del suolo, così l’agricoltore può annaffiare solo quando serve.

### Modi per misurare l’umidità del suolo

Esistono diversi tipi di sensori che puoi usare per misurare l’umidità del suolo:

* Resistivi - un sensore resistivo ha 2 sonde che vengono inserite nel suolo. Una corrente elettrica viene inviata a una sonda e ricevuta dall’altra. Il sensore misura quindi la resistenza del suolo, ovvero quanto diminuisce la corrente quando raggiunge la seconda sonda. L’acqua è un buon conduttore di elettricità, quindi maggiore è il contenuto d’acqua del suolo, minore è la resistenza.

    ![Un sensore resistivo di umidità del suolo](../../../../../translated_images/it/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Puoi costruire un sensore resistivo di umidità del suolo usando due pezzi di metallo, come dei chiodi, separati da un paio di centimetri, e misurando la resistenza tra loro con un multimetro.

* Capacitivi - un sensore capacitivo di umidità misura la quantità di carica elettrica che può essere immagazzinata tra una piastra elettrica positiva e una negativa, ovvero la [capacità](https://wikipedia.org/wiki/Capacitance). La capacità del suolo cambia al variare del livello di umidità e può essere convertita in una tensione misurabile da un dispositivo IoT. Più il suolo è bagnato, minore è la tensione in uscita.

    ![Un sensore capacitivo di umidità del suolo](../../../../../translated_images/it/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Sono entrambi sensori analogici, che restituiscono una tensione per indicare l’umidità del suolo. Come arriva quindi questa tensione al tuo codice? Prima di approfondire questi sensori, vediamo come comunicano sensori e attuatori con i dispositivi IoT.

## Come comunicano i sensori con i dispositivi IoT

Finora, in queste lezioni hai imparato a conoscere diversi sensori e attuatori, che hanno comunicato con il tuo kit di sviluppo IoT se hai svolto i laboratori con componenti fisici. Ma come funziona questa comunicazione? Come diventa un numero utilizzabile nel codice una misurazione della resistenza effettuata da un sensore di umidità del suolo?

Per comunicare con la maggior parte dei sensori e degli attuatori servono alcuni componenti hardware e un protocollo di comunicazione, cioè un metodo ben definito per inviare e ricevere dati. Prendiamo per esempio un sensore capacitivo di umidità del suolo:

* Come si collega questo sensore al dispositivo IoT?
* Se misura una tensione, cioè un segnale analogico, servirà un ADC per creare una rappresentazione digitale del valore; questo valore viene inviato come una tensione alternata per trasmettere 0 e 1, ma per quanto tempo viene inviato ciascun bit?
* Se il sensore restituisce un valore digitale, questo sarà una sequenza di 0 e 1: di nuovo, per quanto tempo viene inviato ciascun bit?
* Se la tensione è alta per 0.1s, si tratta di un singolo bit 1, di 2 bit 1 consecutivi o di 10?
* Da quale punto inizia il numero? `00001101` è 25 oppure i primi 5 bit sono la fine del valore precedente?

L’hardware fornisce la connettività fisica attraverso cui vengono inviati i dati, mentre i diversi protocolli di comunicazione assicurano che i dati vengano inviati o ricevuti nel modo corretto, così da poter essere interpretati.

### Pin General Purpose Input Output (GPIO)

GPIO è un insieme di pin che puoi usare per collegare componenti hardware al tuo dispositivo IoT e che sono spesso disponibili nei kit di sviluppo IoT come Raspberry Pi o Wio Terminal. Puoi usare i vari protocolli di comunicazione trattati in questa sezione attraverso i pin GPIO. Alcuni pin GPIO forniscono una tensione, solitamente 3.3V o 5V, alcuni sono collegati a massa e altri possono essere impostati via software per inviare una tensione (uscita) o riceverne una (ingresso).

> 💁 Un circuito elettrico deve collegare una tensione alla massa attraverso i componenti che stai usando. Puoi pensare alla tensione come al terminale positivo (+ve) di una batteria e alla massa come al terminale negativo (-ve).

Puoi usare direttamente i pin GPIO con alcuni sensori e attuatori digitali quando ti interessano solo i valori acceso o spento: acceso, detto alto, e spento, detto basso. Ecco alcuni esempi:

* Pulsante. Puoi collegare un pulsante tra un pin a 5V e un pin impostato come ingresso. Quando premi il pulsante, si chiude un circuito tra il pin a 5V e il pin di ingresso, passando attraverso il pulsante. Dal codice puoi leggere la tensione sul pin di ingresso: se è alta (5V), il pulsante è premuto; se è bassa (0v), il pulsante non è premuto. Ricorda che non viene letta la tensione effettiva: ottieni invece un segnale digitale di 1 o 0, a seconda che la tensione superi o meno una soglia.

    ![Al pulsante vengono inviati 5 volt. Quando non è premuto restituisce 0 volt, ovvero 0; quando è premuto restituisce 5 volt, ovvero 1](../../../../../translated_images/it/button-with-digital.3749edea8eb885af.webp)

* LED. Puoi collegare un LED tra un pin di uscita e un pin di massa (usando una resistenza, altrimenti brucerai il LED). Dal codice puoi impostare il pin di uscita su alto: invierà così 3.3V, chiudendo un circuito dal pin a 3.3V, attraverso il LED, fino al pin di massa. Il LED si accenderà.

    ![Al LED viene inviato un segnale di 0 (3.3V), che lo accende. Se viene inviato 0 (0v), il LED non si accende.](../../../../../translated_images/it/led-digital-control.13b9be14077ea49f.webp)

Per i sensori più avanzati puoi usare i pin GPIO per inviare e ricevere dati digitali direttamente con sensori e attuatori digitali, oppure tramite schede controller con ADC e DAC per comunicare con sensori e attuatori analogici.

> 💁 Se usi un Raspberry Pi per questi laboratori, il Grove Base Hat include componenti hardware che convertono i segnali dei sensori analogici in segnali digitali da inviare tramite GPIO.

✅ Se il tuo dispositivo IoT ha pin GPIO, individuane la posizione e cerca un diagramma che indichi quali pin sono di tensione, di massa o programmabili.

### Pin analogici

Alcuni dispositivi, come Arduino, forniscono pin analogici. Sono come i pin GPIO, ma invece di supportare solo un segnale digitale, dispongono di un ADC per convertire gli intervalli di tensione in valori numerici. Di solito l’ADC ha una risoluzione di 10 bit, cioè converte le tensioni in valori da 0 a 1,023.

Per esempio, su una scheda a 3.3V, se il sensore restituisce 3.3V, il valore ottenuto sarà 1,023. Se la tensione restituita è 1.65v, il valore ottenuto sarà 511.

![Un sensore di umidità del suolo che riceve 3.3V e restituisce 1.65v, ovvero una lettura di 511](../../../../../translated_images/it/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Tornando alla lezione 3 su nightlight, il sensore di luce restituiva un valore da 0 a 1,023. Se usi un Wio Terminal, il sensore era collegato a un pin analogico. Se usi un Raspberry Pi, il sensore era collegato a un pin analogico del base hat, che integra un ADC per comunicare tramite i pin GPIO. Il dispositivo virtuale era configurato per inviare un valore da 0 a 1,023 per simulare un pin analogico.

I sensori di umidità del suolo si basano sulle tensioni, quindi useranno pin analogici e restituiranno valori da 0 a 1,023.

### Inter-Integrated Circuit  (I<sup>2</sup>C)

I<sup>2</sup>C, pronunciato *I-squared-C*, è un protocollo multi-controller e multi-periferica, in cui qualsiasi dispositivo collegato può agire da controller o da periferica e comunicare tramite il bus I<sup>2</sup>C (il nome di un sistema di comunicazione che trasferisce dati). I dati vengono inviati in pacchetti indirizzati, ciascuno dei quali contiene l’indirizzo del dispositivo collegato a cui è destinato.

> 💁 Questo modello era indicato in precedenza con i termini master/slave, ma questa terminologia viene abbandonata per il suo legame con la schiavitù. La [Open Source Hardware Association ha adottato controller/periferica](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), anche se potresti ancora trovare riferimenti alla vecchia terminologia.

I dispositivi hanno un indirizzo che viene usato quando si collegano al bus I<sup>2</sup>C, solitamente codificato in modo permanente nel dispositivo. Per esempio, ogni tipo di sensore Grove di Seeed ha lo stesso indirizzo: tutti i sensori di luce hanno lo stesso indirizzo e tutti i pulsanti hanno un indirizzo uguale tra loro, ma diverso da quello dei sensori di luce. Alcuni dispositivi permettono di cambiare l’indirizzo modificando le impostazioni dei ponticelli o saldando insieme dei pin.

Il bus I<sup>2</sup>C è composto da 2 fili principali e 2 fili di alimentazione:

| Filo | Nome | Descrizione |
| ---- | --------- | ----------- |
| SDA | Dati seriali | Questo filo serve per inviare dati tra i dispositivi. |
| SCL | Clock seriale | Questo filo invia un segnale di clock a una frequenza stabilita dal controller. |
| VCC | Collettore comune di tensione | L’alimentazione dei dispositivi. È collegata ai fili SDA e SCL per fornire loro alimentazione tramite una resistenza di pull-up che disattiva il segnale quando nessun dispositivo funge da controller. |
| GND | Massa | Fornisce una massa comune per il circuito elettrico. |

![Bus I2C con 3 dispositivi collegati ai fili SDA e SCL e che condividono un filo di massa comune](../../../../../translated_images/it/i2c.83da845dde02256b.webp)

Per inviare dati, un dispositivo emette una condizione di avvio per indicare che è pronto a trasmetterli. Diventa quindi il controller. Il controller invia l’indirizzo del dispositivo con cui vuole comunicare e specifica se desidera leggere o scrivere i dati. Dopo la trasmissione dei dati, il controller invia una condizione di arresto per indicare che ha terminato. A quel punto un altro dispositivo può diventare il controller e inviare o ricevere dati.

I<sup>2</sup>C ha dei limiti di velocità e dispone di 3 modalità che funzionano a velocità fisse diverse. La più veloce è la modalità High Speed, con una velocità massima di 3.4Mbps (megabit al secondo), anche se pochissimi dispositivi supportano tale velocità. Per esempio, il Raspberry Pi è limitato alla modalità Fast, a 400Kbps (kilobit al secondo). La modalità Standard funziona a 100Kbps.

> 💁 Se utilizzi un Raspberry Pi con una scheda Grove Base hat come hardware IoT, potrai vedere sulla scheda diverse prese I<sup>2</sup>C che puoi usare per comunicare con i sensori I<sup>2</sup>C. Anche i sensori Grove analogici utilizzano I<sup>2</sup>C con un ADC per inviare valori analogici come dati digitali, quindi il sensore di luce che hai usato simulava un pin analogico, con il valore inviato tramite I<sup>2</sup>C, poiché il Raspberry Pi supporta solo pin digitali.

### Ricevitore-trasmettitore asincrono universale (UART)

UART utilizza circuiti fisici che consentono a due dispositivi di comunicare. Ogni dispositivo ha 2 pin di comunicazione: trasmissione (Tx) e ricezione (Rx). Il pin Tx del primo dispositivo è collegato al pin Rx del secondo, mentre il pin Tx del secondo è collegato al pin Rx del primo. Questo consente di inviare dati in entrambe le direzioni.

* Il dispositivo 1 trasmette i dati dal suo pin Tx, che vengono ricevuti dal dispositivo 2 sul suo pin Rx
* Il dispositivo 1 riceve i dati sul suo pin Rx, trasmessi dal dispositivo 2 dal suo pin Tx

![UART con il pin Tx di un chip collegato al pin Rx di un altro e viceversa](../../../../../translated_images/it/uart.d0dbd3fb9e3728c6.webp)

> 🎓 I dati vengono inviati un bit alla volta: questa modalità è nota come comunicazione *seriale*. La maggior parte dei sistemi operativi e dei microcontrollori dispone di *porte seriali*, ovvero connessioni che possono inviare e ricevere dati seriali e sono accessibili al tuo codice.

I dispositivi UART hanno una [velocità di baud](https://wikipedia.org/wiki/Symbol_rate) (nota anche come velocità di simbolo), ovvero la velocità con cui i dati vengono inviati e ricevuti in bit al secondo. Una velocità di baud comune è 9.600, il che significa che ogni secondo vengono inviati 9.600 bit (0 e 1) di dati.

UART utilizza bit di inizio e di fine: invia un bit di inizio per indicare che sta per inviare un byte (8 bit) di dati, quindi un bit di fine dopo aver inviato gli 8 bit.

La velocità UART dipende dall'hardware, ma anche le implementazioni più veloci non superano i 6,5 Mbps (megabit al secondo, ovvero milioni di bit, 0 o 1, inviati al secondo).

Puoi usare UART tramite i pin GPIO: puoi impostare un pin come Tx e un altro come Rx, quindi collegarli a un altro dispositivo.

> 💁 Se utilizzi un Raspberry Pi con una scheda Grove Base hat come hardware IoT, potrai vedere sulla scheda una presa UART che puoi usare per comunicare con i sensori che utilizzano il protocollo UART.

### Interfaccia periferica seriale (SPI)

SPI è progettata per comunicazioni a breve distanza, ad esempio quando un microcontrollore comunica con un dispositivo di archiviazione come una memoria flash. Si basa su un modello controller/periferica, in cui un singolo controller (di solito il processore del dispositivo IoT) interagisce con più periferiche. Il controller controlla tutto selezionando una periferica e inviando o richiedendo dati.

> 💁 Come per I<sup>2</sup>C, i termini controller e periferica sono stati introdotti di recente, quindi potresti trovare ancora i termini precedenti.

I controller SPI utilizzano 3 fili, più 1 filo aggiuntivo per ogni periferica. Le periferiche usano 4 fili. Questi fili sono:

| Filo | Nome | Descrizione |
| ---- | --------- | ----------- |
| COPI | Output del controller, input della periferica | Questo filo serve per inviare dati dal controller alla periferica. |
| CIPO | Input del controller, output della periferica | Questo filo serve per inviare dati dalla periferica al controller. |
| SCLK | Clock seriale | Questo filo invia un segnale di clock a una frequenza impostata dal controller. |
| CS   | Selezione del chip | Il controller ha più fili, uno per ogni periferica, e ciascun filo si collega al filo CS della periferica corrispondente. |

![SPI con un controller e due periferiche](../../../../../translated_images/it/spi.297431d6f98b386b.webp)

Il filo CS serve ad attivare una periferica alla volta, comunicando tramite i fili COPI e CIPO. Quando il controller deve cambiare periferica, disattiva il filo CS collegato alla periferica attualmente attiva, quindi attiva il filo collegato alla periferica con cui vuole comunicare.

SPI è *full-duplex*, ovvero il controller può inviare e ricevere dati contemporaneamente dalla stessa periferica usando i fili COPI e CIPO. SPI utilizza un segnale di clock sul filo SCLK per mantenere i dispositivi sincronizzati, quindi, a differenza dell'invio diretto tramite UART, non ha bisogno di bit di inizio e di fine.

SPI non ha limiti di velocità definiti e le sue implementazioni sono spesso in grado di trasmettere diversi megabyte di dati al secondo.

I kit di sviluppo IoT spesso supportano SPI su alcuni pin GPIO. Ad esempio, su un Raspberry Pi puoi usare i pin GPIO 19, 21, 23, 24 e 26 per SPI.

### Wireless

Alcuni sensori possono comunicare tramite protocolli wireless standard, come Bluetooth (principalmente Bluetooth Low Energy, o BLE), LoRaWAN (un protocollo di rete a basso consumo e **Lo**ng **Ra**nge) o WiFi. Questi protocolli consentono di utilizzare sensori remoti non collegati fisicamente a un dispositivo IoT.

Un esempio è rappresentato dai sensori commerciali di umidità del suolo. Misurano l'umidità del suolo in un campo, quindi inviano i dati tramite LoRaWan a un dispositivo hub, che li elabora o li invia su Internet. In questo modo il sensore può trovarsi lontano dal dispositivo IoT che gestisce i dati, riducendo il consumo energetico e la necessità di reti WiFi estese o cavi lunghi.

BLE è diffuso per sensori avanzati come i fitness tracker da polso. Questi combinano più sensori e inviano i dati dei sensori a un dispositivo IoT, come il tuo telefono, tramite BLE.

✅ Hai sensori Bluetooth con te, a casa o a scuola? Potrebbero essere sensori di temperatura, sensori di presenza, localizzatori di dispositivi o dispositivi per il fitness.

Un modo diffuso per connettere i dispositivi commerciali è Zigbee. Zigbee utilizza il WiFi per creare reti mesh tra i dispositivi, in cui ciascun dispositivo si connette al maggior numero possibile di dispositivi nelle vicinanze, formando un gran numero di connessioni come una ragnatela. Quando un dispositivo vuole inviare un messaggio a Internet, può inviarlo ai dispositivi più vicini, che lo inoltrano ad altri dispositivi vicini e così via, finché non raggiunge un coordinatore che può inviarlo a Internet.

> 🐝 Il nome Zigbee fa riferimento alla danza dell'addome delle api dopo il loro ritorno all'alveare.

## Misurare i livelli di umidità del suolo

Puoi misurare il livello di umidità del suolo usando un sensore di umidità del suolo, un dispositivo IoT e una pianta da appartamento o un appezzamento di terreno nelle vicinanze.

### Attività - misurare l'umidità del suolo

Segui la guida pertinente per misurare l'umidità del suolo usando il tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Computer a scheda singola - Raspberry Pi](pi-soil-moisture.md)
* [Computer a scheda singola - dispositivo virtuale](virtual-device-soil-moisture.md)

## Calibrazione dei sensori

I sensori si basano sulla misurazione di proprietà elettriche come la resistenza o la capacità.

> 🎓 La resistenza, misurata in ohm (Ω), indica quanto un materiale si oppone al passaggio della corrente elettrica. Quando viene applicata una tensione a un materiale, la quantità di corrente che lo attraversa dipende dalla resistenza del materiale. Puoi approfondire l'argomento nella [pagina sulla resistenza elettrica di Wikipedia](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 La capacità, misurata in farad (F), è la capacità di un componente o di un circuito di raccogliere e immagazzinare energia elettrica. Puoi approfondire l'argomento nella [pagina sulla capacità di Wikipedia](https://wikipedia.org/wiki/Capacitance).

Queste misurazioni non sono sempre utili: immagina un sensore di temperatura che ti restituisca una misurazione di 22,5 kΩ! Il valore misurato deve invece essere convertito in un'unità utile tramite la calibrazione, ovvero associando i valori misurati alla grandezza misurata, così da poter convertire le nuove misurazioni nell'unità corretta.

Alcuni sensori vengono forniti già calibrati. Ad esempio, il sensore di temperatura che hai usato nella lezione precedente era già calibrato, così da poter restituire una misurazione della temperatura in °C. In fabbrica, il primo sensore prodotto verrebbe esposto a una serie di temperature note, quindi ne verrebbe misurata la resistenza. In seguito, questo verrebbe usato per creare un calcolo che converte il valore misurato in Ω (l'unità di misura della resistenza) in °C.

> 💁 La formula per calcolare la resistenza a partire dalla temperatura si chiama [equazione di Steinhart–Hart](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Calibrazione del sensore di umidità del suolo

L'umidità del suolo si misura utilizzando il contenuto d'acqua gravimetrico o volumetrico.

* Il contenuto gravimetrico è il peso dell'acqua in un dato peso di suolo, misurato come numero di chilogrammi d'acqua per chilogrammo di suolo secco
* Il contenuto volumetrico è il volume d'acqua in un dato volume di suolo, misurato come numero di metri cubi d'acqua per metro cubo di suolo secco

> 🇺🇸 Per gli americani, data la coerenza delle unità, queste misure possono essere espresse in libbre anziché in chilogrammi o in piedi cubi anziché in metri cubi.

I sensori di umidità del suolo misurano la resistenza elettrica o la capacità, che variano non solo in base all'umidità del suolo, ma anche al tipo di suolo, poiché i suoi componenti possono modificarne le caratteristiche elettriche. Idealmente, i sensori dovrebbero essere calibrati, ovvero le letture del sensore dovrebbero essere raccolte e confrontate con misurazioni ottenute con un approccio più scientifico. Ad esempio, un laboratorio può calcolare l'umidità gravimetrica del suolo utilizzando campioni prelevati da un determinato campo alcune volte all'anno; questi valori possono quindi essere usati per calibrare il sensore, associando le letture del sensore all'umidità gravimetrica del suolo.

![Un grafico della tensione in funzione del contenuto di umidità del suolo](../../../../../translated_images/it/soil-moisture-to-voltage.df86d80cda158700.webp)

Il grafico qui sopra mostra come calibrare un sensore. La tensione viene rilevata per un campione di suolo, che viene poi misurato in laboratorio confrontando il peso umido con il peso secco (misurando il peso da umido, quindi asciugandolo in un forno e misurandolo da secco). Dopo aver raccolto alcune letture, è possibile riportarle su un grafico e tracciare una retta che le approssimi. Questa retta può quindi essere usata per convertire le letture del sensore di umidità del suolo rilevate da un dispositivo IoT in misurazioni effettive dell'umidità del suolo.

💁 Per i sensori resistivi di umidità del suolo, la tensione aumenta all'aumentare dell'umidità del suolo. Per i sensori capacitivi di umidità del suolo, la tensione diminuisce all'aumentare dell'umidità del suolo, quindi i relativi grafici avrebbero una pendenza discendente, non ascendente.

![Un valore di umidità del suolo interpolato dal grafico](../../../../../translated_images/it/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Il grafico qui sopra mostra una lettura di tensione di un sensore di umidità del suolo; seguendo la linea sul grafico, è possibile calcolare l'effettiva umidità del suolo.

Con questo approccio, all'agricoltore bastano alcune misurazioni di laboratorio per un campo, dopodiché può usare dispositivi IoT per misurare l'umidità del suolo, riducendo drasticamente il tempo necessario per effettuare le misurazioni.

---

## 🚀 Sfida

I sensori resistivi e capacitivi di umidità del suolo presentano diverse differenze. Quali sono queste differenze e quale tipo, se ce n'è uno, è più adatto a un agricoltore? La risposta cambia tra i paesi in via di sviluppo e quelli sviluppati?

## Quiz dopo la lezione

[Quiz dopo la lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Ripasso e studio autonomo

Approfondisci l'hardware e i protocolli usati dai sensori e dagli attuatori:

* [Pagina di Wikipedia su GPIO](https://wikipedia.org/wiki/General-purpose_input/output)
* [Pagina di Wikipedia su UART](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Pagina di Wikipedia su SPI](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Pagina di Wikipedia su I<sup>2</sup>C](https://wikipedia.org/wiki/I²C)
* [Pagina di Wikipedia su Zigbee](https://wikipedia.org/wiki/Zigbee)

## Compito

[Calibra il tuo sensore](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->