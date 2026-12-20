# Tracciamento della posizione

![Panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-11.9fddbac4b664c6d5.webp)

> Illustrazione di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull’immagine per visualizzarne una versione più grande.

## Quiz pre-lezione

[Quiz pre-lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Introduzione

Il processo principale per portare il cibo da un agricoltore a un consumatore consiste nel caricare cassette di prodotti agricoli su camion, navi, aerei o altri veicoli commerciali per il trasporto e nel consegnare il cibo a destinazione, direttamente a un cliente oppure a un centro di smistamento o a un magazzino per la lavorazione. L’intero processo, dall’azienda agricola al consumatore, fa parte di un processo chiamato *catena di approvvigionamento*. Il video qui sotto, della W. P. Carey School of Business dell’Arizona State University, approfondisce il concetto di catena di approvvigionamento e la sua gestione.

[![Che cos’è la gestione della catena di approvvigionamento? Un video della W. P. Carey School of Business dell’Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Fai clic sull’immagine qui sopra per guardare un video

L’aggiunta di dispositivi IoT può migliorare notevolmente la catena di approvvigionamento, consentendo di gestire la posizione degli articoli, pianificare meglio il trasporto e la movimentazione delle merci e reagire più rapidamente ai problemi.

Quando si gestisce una flotta di veicoli, come i camion, è utile sapere dove si trova ciascun veicolo in un dato momento. I veicoli possono essere dotati di sensori GPS che inviano la loro posizione ai sistemi IoT, consentendo ai proprietari di individuarli, vedere il percorso effettuato e sapere quando arriveranno a destinazione. La maggior parte dei veicoli opera al di fuori della copertura Wi-Fi, quindi utilizza le reti cellulari per inviare questo tipo di dati. A volte il sensore GPS è integrato in dispositivi IoT più complessi, come i registri elettronici di bordo. Questi dispositivi rilevano da quanto tempo un camion è in viaggio per assicurarsi che gli autisti rispettino le leggi locali sugli orari di lavoro.

In questa lezione imparerai a tracciare la posizione di un veicolo utilizzando un sensore del sistema di posizionamento globale (GPS) .

In questa lezione vedremo:

* [Veicoli connessi](#connected-vehicles)
* [Coordinate geospaziali](#geospatial-coordinates)
* [Sistemi di posizionamento globale (GPS)](#global-positioning-systems-gps)
* [Leggere i dati del sensore GPS](#read-gps-sensor-data)
* [Dati GPS NMEA](#nmea-gps-data)
* [Decodificare i dati del sensore GPS](#decode-gps-sensor-data)

## Veicoli connessi

L’IoT sta trasformando il modo in cui vengono trasportate le merci, creando flotte di *veicoli connessi*. Questi veicoli sono collegati a sistemi IT centrali a cui inviano informazioni sulla loro posizione e altri dati dei sensori. Una flotta di veicoli connessi offre numerosi vantaggi:

* Tracciamento della posizione: è possibile individuare un veicolo in qualsiasi momento, per:

  * Ricevere avvisi quando un veicolo sta per arrivare a destinazione, così da preparare una squadra per lo scarico
  * Rintracciare i veicoli rubati
  * Combinare i dati sulla posizione e sul percorso con le informazioni sul traffico per ricalcolare il percorso dei veicoli durante il viaggio
  * Rispettare le normative fiscali. In alcuni paesi i veicoli pagano in base ai chilometri percorsi sulle strade pubbliche (come [il sistema RUC della Nuova Zelanda](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), quindi sapere quando un veicolo circola su strade pubbliche anziché private semplifica il calcolo delle imposte dovute.
  * Sapere dove inviare le squadre di manutenzione in caso di guasto

* Telemetria del conducente: permette di verificare che i conducenti rispettino i limiti di velocità, affrontino le curve a velocità adeguate, frenino in anticipo e in modo efficiente e guidino in sicurezza. I veicoli connessi possono anche essere dotati di telecamere per registrare gli incidenti. Queste informazioni possono essere collegate all’assicurazione, consentendo ai conducenti più prudenti di ottenere tariffe ridotte.

* Rispetto dei limiti di orario di guida: garantisce che i conducenti guidino solo per le ore consentite dalla legge, in base agli orari di accensione e spegnimento del motore.

Questi vantaggi possono essere combinati: per esempio, si può abbinare il rispetto dei limiti di orario di guida al tracciamento della posizione, così da ricalcolare il percorso dei conducenti se non possono raggiungere la destinazione entro le ore di guida consentite. È possibile integrare anche altri dati telemetrici specifici del veicolo, come la temperatura rilevata sui camion refrigerati, per ricalcolare il percorso qualora quello attuale non permettesse di mantenere la temperatura richiesta per le merci.

> 🎓 La logistica è il processo di trasporto delle merci da un luogo a un altro, per esempio da un’azienda agricola a un supermercato, passando per uno o più magazzini. Un agricoltore confeziona cassette di pomodori, che vengono caricate su un camion e consegnate a un magazzino centrale; qui vengono caricate su un secondo camion, che può contenere vari tipi di prodotti agricoli, poi consegnati a un supermercato.

Il componente fondamentale del tracciamento dei veicoli è il GPS: sensori in grado di individuare la propria posizione in qualsiasi punto della Terra. In questa lezione imparerai a usare un sensore GPS, iniziando da come definire una posizione sulla Terra.

## Coordinate geospaziali

Le coordinate geospaziali servono a definire punti sulla superficie terrestre, proprio come si possono usare le coordinate per disegnare un pixel sullo schermo di un computer o posizionare punti in un ricamo a punto croce. Un singolo punto è definito da una coppia di coordinate. Per esempio, il campus Microsoft a Redmond, nello stato di Washington, negli Stati Uniti, si trova a 47.6423109, -122.1390293.

### Latitudine e longitudine

La Terra è una sfera, cioè un cerchio tridimensionale. Per questo motivo, i punti vengono definiti suddividendola in 360 gradi, come avviene per la geometria dei cerchi. La latitudine misura i gradi da nord a sud, mentre la longitudine misura i gradi da est a ovest.

> 💁 Nessuno sa davvero perché i cerchi siano stati suddivisi in 360 gradi. La pagina Wikipedia sugli [angoli (in gradi) gradi](https://wikipedia.org/wiki/Degree_(angle)) illustra alcune delle possibili ragioni.

![Linee di latitudine: 90° al Polo Nord, 45° a metà strada tra il Polo Nord e l’equatore, 0° all’equatore, -45° a metà strada tra l’equatore e il Polo Sud e -90° al Polo Sud](../../../../../translated_images/it/latitude-lines.11d8d91dfb2014a5.webp)

La latitudine si misura usando linee che circondano la Terra e corrono parallele all’equatore, dividendo gli emisferi settentrionale e meridionale in due parti di 90° ciascuna. L’equatore si trova a 0°, il Polo Nord a 90°, detto anche 90° Nord, e il Polo Sud a -90°, ovvero 90° Sud.

La longitudine si misura in gradi verso est e verso ovest. Il meridiano di origine a 0° di longitudine è chiamato *meridiano fondamentale*, e fu definito nel 1884 come una linea che va dal Polo Nord al Polo Sud e passa per il [Royal Observatory di Greenwich, in Inghilterra](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Linee di longitudine: da -180° a ovest del meridiano fondamentale, a 0° sul meridiano fondamentale, fino a 180° a est del meridiano fondamentale](../../../../../translated_images/it/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Un meridiano è una linea retta immaginaria che va dal Polo Nord al Polo Sud e forma un semicerchio.

Per misurare la longitudine di un punto, si contano i gradi lungo l’equatore dal meridiano fondamentale al meridiano che passa per quel punto. La longitudine va da -180°, ovvero 180° Ovest, passa per 0° sul meridiano fondamentale e arriva a 180°, ovvero 180° Est. 180° e -180° si riferiscono allo stesso punto, l’antimeridiano o meridiano 180. Si tratta del meridiano sul lato opposto della Terra rispetto al meridiano fondamentale.

> 💁 L’antimeridiano non va confuso con la Linea internazionale del cambio di data, che si trova più o meno nella stessa posizione, ma non è una linea retta e varia per adattarsi ai confini geopolitici.

✅ Fai una ricerca: prova a trovare la latitudine e la longitudine della tua posizione attuale.

### Gradi, minuti e secondi oppure gradi decimali

Tradizionalmente, le misurazioni della latitudine e della longitudine si eseguivano con la numerazione sessagesimale, o in base 60, un sistema numerico usato dagli antichi Babilonesi, che furono i primi a misurare e registrare il tempo e le distanze. Probabilmente usi il sistema sessagesimale ogni giorno senza nemmeno accorgertene: le ore sono divise in 60 minuti e i minuti in 60 secondi.

La longitudine e la latitudine si misurano in gradi, minuti e secondi; un minuto equivale a 1/60 di grado e un secondo equivale a 1/60 di minuto.

Per esempio, all’equatore:

* 1° di latitudine equivale a **111,3 chilometri**
* 1 minuto di latitudine equivale a 111,3/60 = **1,855 chilometri**
* 1 secondo di latitudine equivale a 1,855/60 = **0,031 chilometri**

Il simbolo del minuto è un apostrofo, mentre quello del secondo è una doppia virgoletta. Per esempio, 2 gradi, 17 minuti e 43 secondi si scrivono 2°17'43". Le frazioni di secondo si esprimono con i decimali: per esempio, mezzo secondo si scrive 0°0'0.5".

I computer non usano la base 60, quindi nella maggior parte dei sistemi informatici le coordinate GPS sono espresse in gradi decimali. Per esempio, 2°17'43" corrisponde a 2,295277. Di solito il simbolo dei gradi viene omesso.

Le coordinate di un punto sono sempre indicate come `latitude, longitude`, quindi l’esempio precedente del campus Microsoft a 47.6423109,-122.117198 presenta:

* Una latitudine di 47.6423109 (47.6423109 gradi a nord dell’equatore)
* Una longitudine di -122.1390293 (122.1390293 gradi a ovest del meridiano fondamentale).

![Il campus Microsoft a 47.6423109,-122.117198](../../../../../translated_images/it/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Sistemi di posizionamento globale (GPS)

I sistemi GPS usano più satelliti in orbita attorno alla Terra per localizzare la tua posizione. Probabilmente hai già usato sistemi GPS senza nemmeno saperlo: per trovare la tua posizione in un’app di mappe sul telefono, come Apple Maps o Google Maps; per vedere dove si trova la tua auto in un’app di ride-hailing, come Uber o Lyft; oppure quando usi il navigatore satellitare (navigatore satellitare) della tua auto.

> 🎓 I satelliti del «navigatore satellitare» sono satelliti GPS!

I sistemi GPS funzionano grazie a una serie di satelliti, ognuno dei quali invia un segnale con la propria posizione attuale e un’indicazione temporale precisa. I segnali vengono trasmessi tramite onde radio e rilevati da un’antenna nel sensore GPS. Il sensore GPS rileva questi segnali e, usando l’ora corrente, misura quanto tempo impiega il segnale a raggiungerlo dal satellite. Poiché la velocità delle onde radio è costante, il sensore GPS può usare l’indicazione temporale trasmessa per calcolare la distanza tra il sensore e il satellite. Combinando i dati e le posizioni trasmesse da almeno 3 satelliti, il sensore GPS è in grado di individuare la propria posizione sulla Terra.

> 💁 I sensori GPS hanno bisogno di antenne per rilevare le onde radio. Le antenne integrate nei camion e nelle automobili dotati di GPS di bordo sono posizionate in modo da ricevere un buon segnale, di solito sul parabrezza o sul tetto. Se usi un sistema GPS separato, come uno smartphone o un dispositivo IoT, devi assicurarti che l’antenna integrata nel sistema GPS o nel telefono abbia una visuale libera del cielo, per esempio montandola sul parabrezza.

![Conoscendo la distanza tra il sensore e più satelliti, è possibile calcolare la posizione](../../../../../translated_images/it/gps-satellites.04acf1148fe25fbf.webp)

I satelliti GPS orbitano attorno alla Terra e non si trovano in un punto fisso sopra il sensore; perciò, i dati sulla posizione includono l’altitudine sul livello del mare, oltre alla latitudine e alla longitudine.

In passato, l’esercito statunitense imponeva limiti alla precisione del GPS, restringendola a circa 5 metri. Questo limite è stato rimosso nel 2000, consentendo una precisione di 30 centimetri. Non sempre è possibile raggiungere tale precisione a causa delle interferenze con i segnali.

✅ Se hai uno smartphone, apri l’app di mappe e controlla quanto è precisa la tua posizione. Il telefono potrebbe impiegare un po’ di tempo per rilevare più satelliti e determinare la posizione con maggiore precisione.

> 💁 I satelliti contengono orologi atomici incredibilmente precisi, ma rispetto agli orologi atomici sulla Terra accumulano uno scarto di 38 microsecondi (0,0000038 secondi) al giorno, perché il tempo rallenta all’aumentare della velocità, come previsto dalle teorie della relatività ristretta e generale di Einstein. I satelliti viaggiano più velocemente della rotazione terrestre. Questo scarto è stato usato per dimostrare le previsioni della relatività ristretta e generale e deve essere compensato nella progettazione dei sistemi GPS. In effetti, il tempo scorre più lentamente su un satellite GPS.

I sistemi GPS sono stati sviluppati e messi in funzione da vari paesi e unioni politiche, tra cui Stati Uniti, Russia, Giappone, India, Unione Europea e Cina. I moderni sensori GPS possono collegarsi alla maggior parte di questi sistemi per ottenere posizioni precise più rapidamente.

> 🎓 I gruppi di satelliti di ciascun sistema vengono chiamati costellazioni.

## Leggere i dati del sensore GPS

La maggior parte dei sensori GPS invia dati GPS tramite UART.

> ⚠️ UART è stato trattato nel [progetto 2, lezione 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Se necessario, consulta di nuovo quella lezione.

Puoi usare un sensore GPS sul tuo dispositivo IoT per ottenere dati GPS.

### Attività: collegare un sensore GPS e leggere i dati GPS

Segui la guida pertinente per leggere i dati GPS usando il tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-gps-sensor.md)
* [Computer a scheda singola - Raspberry Pi](pi-gps-sensor.md)
* [Computer a scheda singola - dispositivo virtuale](virtual-device-gps-sensor.md)

## Dati GPS NMEA

Quando hai eseguito il codice, nell'output potresti aver visto quello che sembrava un insieme di caratteri senza senso. In realtà si tratta di dati GPS standard, e ogni elemento ha un significato.

I sensori GPS inviano dati usando messaggi NMEA, secondo lo standard NMEA 0183. NMEA è l'acronimo di [National Marine Electronics Association](https://www.nmea.org), un'organizzazione commerciale con sede negli Stati Uniti che definisce gli standard di comunicazione tra dispositivi elettronici marini.

> 💁 Questo standard è proprietario e viene venduto a un prezzo di almeno US$2,000, ma sono disponibili al pubblico informazioni sufficienti su di esso: gran parte dello standard è stata sottoposta a reverse engineering e può essere usata nel software open source e in altro codice non commerciale.

Questi messaggi sono basati su testo. Ogni messaggio è costituito da una *frase* che inizia con un `$` carattere, seguito da 2 caratteri che indicano la sorgente del messaggio (ad es. GP per il sistema GPS statunitense, GN per GLONASS, il sistema GPS russo), e 3 caratteri che indicano il tipo di messaggio. Il resto del messaggio è composto da campi separati da virgole e termina con un carattere di nuova riga.

Alcuni dei tipi di messaggi che si possono ricevere sono:

| Tipo | Descrizione |
| ---- | ----------- |
| GGA | Dati di posizione GPS, tra cui latitudine, longitudine e altitudine del sensore GPS, insieme al numero di satelliti visibili usati per calcolare questa posizione. |
| ZDA | Data e ora correnti, incluso il fuso orario locale |
| GSV | Dettagli dei satelliti visibili: definiti come i satelliti dai quali il sensore GPS può rilevare segnali |

> 💁 I dati GPS includono indicazioni orarie, quindi, se necessario, il dispositivo IoT può ricavare l'ora da un sensore GPS invece di affidarsi a un server NTP o a un orologio in tempo reale interno.

Il messaggio GGA include la posizione corrente usando il `(dd)dmm.mmmm` formato, insieme a un singolo carattere per indicare la direzione. Il `d` nel formato indica i gradi, mentre il `m` indica i minuti, con i secondi espressi come frazioni decimali di minuto. Ad esempio, 2°17'43" corrisponderebbe a 217.716666667: 2 gradi e 17.716666667 minuti.

Il carattere che indica la direzione può essere `N` oppure `S` per la latitudine, per indicare nord o sud, e `E` oppure `W` per la longitudine, per indicare est o ovest. Ad esempio, una latitudine di 2°17'43" avrebbe come carattere di direzione `N`, mentre -2°17'43" avrebbe come carattere di direzione `S`.

Ad esempio, la frase NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* La parte della latitudine è `4738.538654,N`, che convertita corrisponde a 47.6423109 gradi decimali. `4738.538654` è 47.6423109 e la direzione è `N` (nord), quindi la latitudine è positiva.

* La parte della longitudine è `12208.341758,W`, che convertita corrisponde a -122.1390293 gradi decimali. `12208.341758` è 122.1390293° e la direzione è `W` (ovest), quindi la longitudine è negativa.

## Decodificare i dati del sensore GPS

Invece di usare i dati NMEA grezzi, è meglio decodificarli in un formato più utile. Esistono diverse librerie open source che puoi usare per estrarre dati utili dai messaggi NMEA grezzi.

### Attività: decodificare i dati del sensore GPS

Segui la guida pertinente per decodificare i dati del sensore GPS usando il tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-gps-decode.md)
* [Computer a scheda singola - Raspberry Pi/Dispositivo IoT virtuale](single-board-computer-gps-decode.md)

---

## 🚀 Sfida

Scrivi un tuo decoder NMEA! Invece di affidarti a librerie di terze parti per decodificare le frasi NMEA, riesci a scrivere un tuo decoder per estrarre latitudine e longitudine dalle frasi NMEA?

## Quiz di fine lezione

[Quiz di fine lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Ripasso e studio autonomo

* Leggi di più sulle coordinate geospaziali nella [pagina Wikipedia sul sistema di coordinate geografiche](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Approfondisci i meridiani primi su altri corpi celesti oltre alla Terra nella [pagina Wikipedia sul meridiano primo](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Fai ricerche sui diversi sistemi GPS sviluppati da vari governi e unioni politiche nel mondo, come l'UE, il Giappone, la Russia, l'India e gli Stati Uniti.

## Compito

[Esplora altri dati GPS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->