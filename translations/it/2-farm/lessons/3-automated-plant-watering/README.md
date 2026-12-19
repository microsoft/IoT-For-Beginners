# Irrigazione automatizzata delle piante

![Panoramica della lezione sotto forma di sketchnote](../../../../../translated_images/it/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per visualizzarne una versione più grande.

Questa lezione è stata tenuta nell'ambito della serie [Progetto 2 di IoT for Beginners - Agricoltura digitale](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) di [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Irrigazione automatizzata delle piante basata sull'IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Quiz prima della lezione

[Quiz prima della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Introduzione

Nella lezione precedente hai imparato a monitorare l'umidità del suolo. In questa lezione imparerai a realizzare i componenti fondamentali di un sistema di irrigazione automatizzato che reagisce all'umidità del suolo. Imparerai anche a gestire le tempistiche: i sensori possono impiegare un po' di tempo per reagire ai cambiamenti e gli attuatori possono richiedere tempo per modificare le proprietà misurate dai sensori.

In questa lezione tratteremo:

* [Controllare dispositivi ad alta potenza da un dispositivo IoT a bassa potenza](#control-high-power-devices-from-a-low-power-iot-device)
* [Controllare un relè](#control-a-relay)
* [Controllare la pianta tramite MQTT](#control-a-relay)
* [Tempistiche di sensori e attuatori](#sensor-and-actuator-timing)
* [Aggiungere la gestione delle tempistiche al server di controllo della pianta](#add-timing-to-your-plant-control-server)

## Controllare dispositivi ad alta potenza da un dispositivo IoT a bassa potenza

I dispositivi IoT utilizzano una bassa tensione. Sebbene sia sufficiente per i sensori e gli attuatori a bassa potenza, come i LED, è troppo bassa per controllare hardware più grande, come una pompa dell'acqua per l'irrigazione. Anche le piccole pompe che potresti usare per le piante da appartamento assorbono troppa corrente per un kit di sviluppo IoT e brucerebbero la scheda.

> 🎓 La corrente, misurata in ampere (A), è la quantità di elettricità che attraversa un circuito. La tensione fornisce la spinta, mentre la corrente indica quanta elettricità viene spinta. Puoi approfondire la corrente nella pagina di Wikipedia sulla [corrente elettrica](https://wikipedia.org/wiki/Electric_current).

La soluzione consiste nel collegare la pompa a un alimentatore esterno e usare un attuatore per accenderla, proprio come si farebbe con una luce. Perché il dito possa azionare un interruttore basta una quantità minima di energia (sotto forma di energia del corpo) , collegando così la luce alla rete elettrica a 110 V/240 V.

![Un interruttore accende una luce](../../../../../translated_images/it/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [La corrente di rete](https://wikipedia.org/wiki/Mains_electricity) è l'elettricità fornita alle abitazioni e alle aziende tramite le infrastrutture nazionali in molte parti del mondo.

✅ I dispositivi IoT possono solitamente fornire 3,3 V o 5 V, con una corrente inferiore a 1 ampere (1 A) di corrente. Confronta questi valori con quelli della corrente di rete, che è solitamente di 230 V (120 V in Nord America e 100 V in Giappone), e può alimentare dispositivi che assorbono 30 A.

Esistono diversi attuatori in grado di farlo, inclusi dispositivi meccanici che si possono applicare agli interruttori esistenti e che simulano l'azione di un dito. Il più diffuso è il relè.

### Relè

Un relè è un interruttore elettromeccanico che converte un segnale elettrico in un movimento meccanico che aziona un interruttore. Il componente fondamentale di un relè è un elettromagnete.

> 🎓 [Gli elettromagneti](https://wikipedia.org/wiki/Electromagnet) sono magneti creati facendo passare elettricità attraverso una bobina di filo. Quando viene attivata la corrente, la bobina si magnetizza. Quando la corrente viene interrotta, la bobina perde il suo magnetismo.

![Quando è attivo, l'elettromagnete genera un campo magnetico che accende l'interruttore del circuito di uscita](../../../../../translated_images/it/relay-on.4db16a0fd6b66926.webp)

In un relè, un circuito di controllo alimenta l'elettromagnete. Quando l'elettromagnete è attivo, attira una leva che sposta un interruttore, chiudendo una coppia di contatti e completando un circuito di uscita.

![Quando è disattivato, l'elettromagnete non genera un campo magnetico e spegne l'interruttore del circuito di uscita](../../../../../translated_images/it/relay-off.c34a178a2960fecd.webp)

Quando il circuito di controllo è disattivato, l'elettromagnete si spegne, rilasciando la leva e aprendo i contatti; il circuito di uscita viene così interrotto. I relè sono attuatori digitali: un segnale alto li attiva, mentre un segnale basso li disattiva.

Il circuito di uscita può alimentare hardware aggiuntivo, come un sistema di irrigazione. Il dispositivo IoT può attivare il relè, completando il circuito di uscita che alimenta il sistema di irrigazione e annaffia le piante. Poi il dispositivo IoT può disattivare il relè, interrompendo l'alimentazione del sistema di irrigazione e fermando il flusso d'acqua.

![Un relè che si attiva e accende una pompa che invia acqua a una pianta](../../../../../images/strawberry-pump.gif)

Nel video qui sopra, il relè viene attivato. Un LED sul relè si accende per indicare che è attivo (alcune schede relè sono dotate di LED che indicano se il relè è attivo o disattivato), e la pompa viene alimentata, si accende e pompa acqua nella pianta.

> 💁 I relè possono anche essere usati per commutare tra due circuiti di uscita, invece di accenderne e spegnerne uno solo. Quando la leva si sposta, l'interruttore passa dal completare un circuito di uscita al completarne un altro, che di solito condivide un collegamento di alimentazione o di massa comune.

✅ Fai una ricerca: esistono diversi tipi di relè, che si distinguono, per esempio, per il fatto che il circuito di controllo attivi o disattivi il relè quando viene alimentato, oppure per il numero di circuiti di uscita. Scopri quali sono queste differenze.

Quando la leva si sposta, di solito si sente un clic ben distinto nel momento in cui entra in contatto con l'elettromagnete.

> 💁 È possibile cablare un relè in modo che la chiusura del circuito interrompa effettivamente l'alimentazione del relè, disattivandolo. In questo modo il relè invia di nuovo alimentazione a sé stesso, si riattiva e così via. Il relè fa clic a una velocità incredibile, producendo un ronzio. È così che funzionavano alcuni dei primi cicalini elettrici usati nei campanelli.

### Alimentazione del relè

Per attivarsi e tirare la leva, l'elettromagnete richiede poca potenza e può essere controllato usando l'uscita a 3,3 V o 5 V di un kit di sviluppo IoT. Il circuito di uscita può gestire molta più potenza, a seconda del relè, anche la tensione di rete o livelli di potenza superiori per uso industriale. In questo modo, un kit di sviluppo IoT può controllare un sistema di irrigazione, da una piccola pompa per una singola pianta fino a un enorme impianto industriale per un'intera azienda agricola.

![Un relè Grove con le indicazioni del circuito di controllo, del circuito di uscita e del relè](../../../../../translated_images/it/grove-relay-labelled.293e068f5c3c2a19.webp)

L'immagine qui sopra mostra un relè Grove. Il circuito di controllo si collega a un dispositivo IoT e attiva o disattiva il relè usando 3,3 V o 5 V. Il circuito di uscita ha due terminali, ognuno dei quali può essere collegato all'alimentazione o alla massa. Il circuito di uscita può gestire fino a 250 V a 10 A, una potenza sufficiente per diversi dispositivi alimentati dalla rete. Esistono relè in grado di gestire livelli di potenza ancora maggiori.

![Una pompa collegata tramite un relè](../../../../../translated_images/it/pump-wired-to-relay.66c5cfc0d8918990.webp)

Nell'immagine qui sopra, la pompa è alimentata tramite un relè. Un filo rosso collega il terminale +5 V di un alimentatore USB a un terminale del circuito di uscita del relè; un altro filo rosso collega l'altro terminale del circuito di uscita alla pompa. Un filo nero collega la pompa alla massa dell'alimentatore USB. Quando il relè si attiva, chiude il circuito, invia 5 V alla pompa e la accende.

## Controllare un relè

Puoi controllare un relè dal tuo kit di sviluppo IoT.

### Attività - controllare un relè

Segui la guida pertinente per controllare un relè usando il tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-relay.md)
* [Computer a scheda singola - Raspberry Pi](pi-relay.md)
* [Computer a scheda singola - dispositivo virtuale](virtual-device-relay.md)

## Controllare la pianta tramite MQTT

Finora il relè è controllato direttamente dal dispositivo IoT in base a una singola lettura dell'umidità del suolo. In un sistema di irrigazione commerciale, la logica di controllo è centralizzata: può decidere quando irrigare usando i dati di più sensori e permette di modificare tutte le configurazioni in un unico posto. Per simulare questo sistema, puoi controllare il relè tramite MQTT.

### Attività - controllare il relè tramite MQTT

1. Aggiungi le librerie MQTT pertinenti/i pacchetti pip e il codice al tuo `soil-moisture-sensor` progetto per connetterti a MQTT. Assegna all'ID client il nome `soilmoisturesensor_client` preceduto dal tuo ID.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per connettersi a MQTT nel progetto 1, lezione 4](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Aggiungi il codice pertinente al dispositivo per inviare la telemetria con le impostazioni dell'umidità del suolo. Per il messaggio di telemetria, assegna alla proprietà il nome `soil_moisture`.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per inviare la telemetria a MQTT nel progetto 1, lezione 4](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Crea del codice server locale per sottoscrivere la telemetria e inviare un comando per controllare il relè, in una cartella chiamata `soil-moisture-sensor-server`. Assegna alla proprietà del messaggio di comando il nome `relay_on`e imposta l'ID client come `soilmoisturesensor_server` preceduto dal tuo ID. Mantieni la stessa struttura del codice server scritto per il progetto 1, lezione 4, perché più avanti in questa lezione aggiungerai altro codice.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per inviare la telemetria a MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) e [per inviare comandi tramite MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) nel progetto 1, lezione 4.

1. Aggiungi il codice pertinente al dispositivo per controllare il relè con i comandi ricevuti, usando la `relay_on` proprietà del messaggio. Invia true se `relay_on` è `soil_moisture` maggiore di 450; altrimenti invia false, come nella logica che hai aggiunto prima per il dispositivo IoT.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per rispondere ai comandi da MQTT nel progetto 1, lezione 4](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Puoi trovare questo codice nella cartella [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Assicurati che il codice sia in esecuzione sul dispositivo e sul server locale, quindi provalo modificando i livelli di umidità del suolo: puoi cambiare i valori inviati dal sensore virtuale oppure modificare l'umidità del terreno aggiungendo acqua o rimuovendo il sensore dal suolo.

## Tempistiche di sensori e attuatori

Nella lezione 3 hai realizzato una luce notturna: un LED che si accende non appena un sensore rileva un livello di luce basso. Il sensore di luce rilevava immediatamente i cambiamenti del livello di luminosità e il dispositivo poteva reagire rapidamente, limitato soltanto dalla durata del ritardo nella funzione `loop` o nel `while True:` . In qualità di sviluppatore IoT, non puoi sempre contare su un ciclo di retroazione così rapido.

### Tempistiche dell'umidità del suolo

Se nella lezione precedente hai lavorato sull'umidità del suolo con un sensore fisico, avrai notato che dopo aver annaffiato la pianta la lettura dell'umidità impiegava alcuni secondi a diminuire. Non è perché il sensore sia lento, ma perché l'acqua impiega tempo a filtrare nel terreno.

> 💁 Se hai annaffiato troppo vicino al sensore, potresti aver visto la lettura diminuire rapidamente per poi risalire: succede perché l'acqua vicino al sensore si diffonde nel resto del terreno, riducendo l'umidità del suolo rilevata dal sensore.

![La misurazione dell'umidità del suolo pari a 658 non cambia durante l'annaffiatura: scende a 320 solo dopo che l'acqua è filtrata nel terreno](../../../../../translated_images/it/soil-moisture-travel.a0e31af222cf1438.webp)

Nel diagramma qui sopra, la lettura dell'umidità del suolo è 658. La pianta viene annaffiata, ma la lettura non cambia subito perché l'acqua non ha ancora raggiunto il sensore. L'annaffiatura può persino terminare prima che l'acqua raggiunga il sensore e che il valore diminuisca per riflettere il nuovo livello di umidità.

Se scrivessi codice per controllare un sistema di irrigazione tramite un relè in base ai livelli di umidità del suolo, dovresti tenere conto di questo ritardo e integrare una gestione delle tempistiche più intelligente nel tuo dispositivo IoT.

✅ Fermati un momento a pensare a come potresti farlo.

### Gestire le tempistiche di sensori e attuatori

Immagina che ti sia stato affidato il compito di realizzare un sistema di irrigazione per un'azienda agricola. In base al tipo di suolo, è stato stabilito che il livello ideale di umidità del terreno per le piante coltivate corrisponde a una lettura della tensione analogica compresa tra 400 e 450.

Potresti programmare il dispositivo come la luce notturna: ogni volta che il sensore legge un valore superiore a 450, attivare un relè per accendere una pompa. Il problema è che l'acqua impiega tempo per arrivare dalla pompa al sensore attraverso il terreno. Il sensore interromperà il flusso d'acqua quando rileva un valore di 450, ma il livello continuerà a diminuire mentre l'acqua pompata filtra nel terreno. Il risultato è uno spreco d'acqua e il rischio di danneggiare le radici.

✅ Ricorda: troppa acqua può essere dannosa per le piante quanto troppo poca e comporta lo spreco di una risorsa preziosa.

La soluzione migliore è capire che c'è un ritardo tra l'accensione dell'attuatore e il cambiamento della proprietà rilevata dal sensore. Ciò significa che non solo il sensore deve aspettare un po' prima di misurare di nuovo il valore, ma anche l'attuatore deve restare spento per un po' prima che venga effettuata la misurazione successiva del sensore.

Per quanto tempo deve restare acceso il relè ogni volta? È meglio peccare per eccesso di prudenza e accendere il relè solo per poco tempo, poi aspettare che l'acqua penetri nel terreno e infine controllare di nuovo il livello di umidità. Dopotutto, puoi sempre riaccenderlo per aggiungere altra acqua, ma non puoi rimuoverla dal terreno.

> 💁 Questo tipo di controllo temporizzato dipende strettamente dal dispositivo IoT che stai realizzando, dalla proprietà che stai misurando e dai sensori e attuatori utilizzati.

![Una pianta di fragole collegata a una fonte d'acqua tramite una pompa, a sua volta collegata a un relè. Il relè e un sensore di umidità del suolo nella pianta sono entrambi collegati a un Raspberry Pi](../../../../../translated_images/it/strawberry-with-pump.b410fc72ac6aabad.webp)

Per esempio, ho una pianta di fragole con un sensore di umidità del suolo e una pompa controllata da un relè. Ho osservato che, quando aggiungo acqua, la lettura dell'umidità del suolo impiega circa 20 secondi a stabilizzarsi. Ciò significa che devo spegnere il relè e aspettare 20 secondi prima di controllare il livello di umidità. Preferisco avere troppa poca acqua piuttosto che troppa: posso sempre riaccendere la pompa, ma non posso togliere l'acqua dalla pianta.

![Passaggio 1: rileva una misura. Passaggio 2: aggiungi acqua. Passaggio 3: aspetta che l'acqua penetri nel terreno. Passaggio 4: rileva di nuovo una misura](../../../../../translated_images/it/soil-moisture-delay.865f3fae206db01d.webp)

Ciò significa che il processo migliore sarebbe un ciclo di irrigazione simile a questo:

* Accendi la pompa per 5 secondi
* Aspetta 20 secondi
* Controlla l'umidità del suolo
* Se il livello è ancora superiore a quello desiderato, ripeti i passaggi precedenti

5 secondi potrebbero essere troppi per la pompa, soprattutto se il livello di umidità supera di poco quello richiesto. Il modo migliore per capire quale intervallo usare è provare e poi regolarlo in base ai dati del sensore, mantenendo un ciclo di feedback costante. Questo può portare a intervalli ancora più precisi, per esempio accendere la pompa per 1 s ogni 100 unità oltre il livello di umidità del suolo richiesto, invece di usare un intervallo fisso di 5 secondi.

✅ Fai qualche ricerca: ci sono altre considerazioni temporali? La pianta può essere annaffiata ogni volta che l'umidità del suolo è troppo bassa oppure ci sono momenti della giornata più o meno adatti per annaffiare le piante?

> 💁 Quando si controllano sistemi di irrigazione automatizzati per coltivazioni all'aperto, si possono tenere in considerazione anche le previsioni meteorologiche. Se è prevista pioggia, l'irrigazione può essere sospesa fino a quando non smette di piovere. A quel punto il terreno potrebbe essere abbastanza umido da non aver bisogno di essere annaffiato: è molto più efficiente che sprecare acqua irrigando poco prima della pioggia.

## Aggiungere il controllo dei tempi al server di controllo della pianta

Il codice del server può essere modificato per controllare i tempi del ciclo di irrigazione e attendere che il livello di umidità del suolo cambi. La logica del server per controllare i tempi del relè è:

1. Ricevi un messaggio di telemetria
1. Controlla il livello di umidità del suolo
1. Se è adeguato, non fare nulla. Se la lettura è troppo alta (cioè se l'umidità del suolo è troppo bassa) allora:
    1. Invia un comando per accendere il relè
    1. Aspetta 5 secondi
    1. Invia un comando per spegnere il relè
    1. Aspetta 20 secondi che il livello di umidità del suolo si stabilizzi

Il ciclo di irrigazione, cioè il processo che va dalla ricezione del messaggio di telemetria fino a quando si è pronti a elaborare di nuovo i livelli di umidità del suolo, dura circa 25 secondi. Inviamo i livelli di umidità del suolo ogni 10 secondi, quindi c'è una sovrapposizione: viene ricevuto un messaggio mentre il server aspetta che il livello di umidità del suolo si stabilizzi, e questo potrebbe avviare un altro ciclo di irrigazione.

Ci sono due modi per gestire questo problema:

* Modificare il codice del dispositivo IoT in modo che invii la telemetria solo ogni minuto: così il ciclo di irrigazione sarà completato prima dell'invio del messaggio successivo
* Annullare l'iscrizione alla telemetria durante il ciclo di irrigazione

La prima opzione non è sempre una buona soluzione per le grandi aziende agricole. L'agricoltore potrebbe voler acquisire i livelli di umidità del suolo mentre il terreno viene irrigato, per analizzarli in seguito, per esempio per conoscere il flusso dell'acqua nelle diverse aree dell'azienda e pianificare un'irrigazione più mirata. La seconda opzione è migliore: il codice semplicemente ignora la telemetria quando non può utilizzarla, ma questa rimane disponibile per gli altri servizi che potrebbero esservi iscritti.

> 💁 I dati IoT non vengono inviati da un solo dispositivo a un solo servizio: molti dispositivi possono inviare dati a un broker e molti servizi possono ascoltare i dati ricevuti dal broker. Per esempio, un servizio potrebbe ascoltare i dati sull'umidità del suolo e salvarli in un database per analizzarli in seguito. Un altro servizio può ascoltare gli stessi dati di telemetria per controllare un sistema di irrigazione.

### Attività: aggiungere il controllo dei tempi al server di controllo della pianta

Aggiorna il codice del server per azionare il relè per 5 secondi, quindi aspettare 20 secondi.

1. Apri la cartella `soil-moisture-sensor-server` in VS Code, se non è già aperta. Assicurati che l'ambiente virtuale sia attivato.

1. Apri il file `app.py` file

1. Aggiungi il codice seguente al file `app.py` sotto le importazioni esistenti:

    ```python
    import threading
    ```

    Questa istruzione importa `threading` dalle librerie Python; threading consente a Python di eseguire altro codice durante l'attesa.

1. Aggiungi il codice seguente prima della funzione `handle_telemetry` che gestisce i messaggi di telemetria ricevuti dal codice del server:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Definisce per quanto tempo azionare il relè (`water_time`), e quanto aspettare prima di controllare l'umidità del suolo (`wait_time`).

1. Sotto questo codice, aggiungi quanto segue:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Questo codice definisce una funzione chiamata `send_relay_command` che invia un comando tramite MQTT per controllare il relè. La telemetria viene creata come dizionario e poi convertita in una stringa JSON. Il valore passato a `state` determina se il relè deve essere acceso o spento.

1. Dopo la funzione `send_relay_code` aggiungi il codice seguente:

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Questo codice definisce una funzione per controllare il relè in base ai tempi richiesti. Inizia annullando l'iscrizione alla telemetria, in modo che i messaggi sull'umidità del suolo non vengano elaborati durante l'irrigazione. Poi invia un comando per accendere il relè. Attende quindi il `water_time` prima di inviare un comando per spegnere il relè. Infine, attende che il livello di umidità del suolo si stabilizzi per `wait_time` secondi. Poi si iscrive di nuovo alla telemetria.

1. Modifica la funzione `handle_telemetry` come segue:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Questo codice controlla il livello di umidità del suolo. Se è superiore a 450, il terreno deve essere irrigato, quindi viene chiamata la funzione `control_relay` Questa funzione viene eseguita in un thread separato, in background.

1. Assicurati che il tuo dispositivo IoT sia in esecuzione, poi esegui questo codice. Modifica i livelli di umidità del suolo e osserva cosa succede al relè: dovrebbe accendersi per 5 secondi, poi restare spento per almeno 20 secondi e riaccendersi solo se l'umidità del suolo non è sufficiente.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Un buon modo per provare questo sistema di irrigazione simulato è usare terreno asciutto, quindi versare l'acqua manualmente mentre il relè è acceso e smettere di versarla quando il relè si spegne.

> 💁 Puoi trovare questo codice nella cartella [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Se vuoi usare una pompa per realizzare un vero sistema di irrigazione, puoi usare una pompa dell'acqua da [6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) con un alimentatore con terminale [USB](https://www.adafruit.com/product/3628). Assicurati che l'alimentazione della pompa sia collegata tramite il relè.

---

## 🚀 Sfida

Ti vengono in mente altri dispositivi IoT o elettrici che presentano un problema simile, in cui i risultati dell'azione dell'attuatore impiegano un po' di tempo a raggiungere il sensore? Probabilmente ne hai un paio in casa o a scuola.

* Quali proprietà misurano?
* Quanto tempo impiega la proprietà a cambiare dopo l'uso di un attuatore?
* Va bene che la proprietà superi il valore richiesto?
* Come si può riportarla al valore richiesto, se necessario?

## Quiz dopo la lezione

[Quiz dopo la lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Ripasso e studio autonomo

* Leggi di più sui relè, compreso il loro uso storico nelle centrali telefoniche, alla [pagina Wikipedia sui relè](https://wikipedia.org/wiki/Relay).

## Compito

[Realizza un ciclo di irrigazione più efficiente](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->