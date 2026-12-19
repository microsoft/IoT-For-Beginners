# Prevedere la crescita delle piante con l'IoT

![Panoramica della lezione in forma di sketchnote](../../../../../translated_images/it/lesson-5.42b234299279d263.webp)

> Sketchnote di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per visualizzarla ingrandita.

## Quiz prima della lezione

[Quiz prima della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Introduzione

Le piante hanno bisogno di alcune cose per crescere: acqua, anidride carbonica, sostanze nutritive, luce e calore. In questa lezione imparerai a calcolare i tassi di crescita e maturazione delle piante misurando la temperatura dell'aria.

In questa lezione tratteremo:

* [Agricoltura digitale](#digital-agriculture)
* [Perché la temperatura è importante in agricoltura?](#why-is-temperature-important-when-farming)
* [Misurare la temperatura ambiente](#measure-ambient-temperature)
* [Gradi giorno di crescita (GDD)](#growing-degree-days)
* [Calcolare i GDD usando i dati di un sensore di temperatura](#calculate-gdd-using-temperature-sensor-data)

## Agricoltura digitale

L'agricoltura digitale sta trasformando il modo in cui coltiviamo, usando strumenti per raccogliere, archiviare e analizzare i dati agricoli. Ci troviamo attualmente in un periodo che il World Economic Forum definisce «Quarta rivoluzione industriale» e l'avvento dell'agricoltura digitale è stato denominato «Quarta rivoluzione agricola», o «Agricoltura 4.0».

> 🎓 Il termine Agricoltura digitale comprende anche l'intera «filiera agricola», ovvero tutto il percorso dal campo alla tavola. Include il monitoraggio della qualità dei prodotti durante la spedizione e la lavorazione degli alimenti, i sistemi di magazzino e di commercio elettronico e persino le app per il noleggio dei trattori!

Questi cambiamenti consentono agli agricoltori di aumentare le rese, usare meno fertilizzanti e pesticidi e gestire l'irrigazione in modo più efficiente. Sebbene siano utilizzati soprattutto nei paesi più ricchi, i sensori e altri dispositivi stanno diventando gradualmente meno costosi e quindi più accessibili nei paesi in via di sviluppo.

Alcune tecniche rese possibili dall'agricoltura digitale sono:

* Misurazione della temperatura: misurare la temperatura consente agli agricoltori di prevedere la crescita e la maturazione delle piante.
* Irrigazione automatizzata: misurare l'umidità del suolo e attivare i sistemi di irrigazione quando il terreno è troppo asciutto, invece di irrigare a orari prestabiliti. L'irrigazione a orari fissi può far sì che le colture ricevano poca acqua durante un periodo caldo e secco o troppa acqua quando piove. Irrigando solo quando il terreno ne ha bisogno, gli agricoltori possono ottimizzare l'uso dell'acqua.
* Controllo dei parassiti: gli agricoltori possono usare telecamere installate su robot o droni automatizzati per individuare i parassiti e applicare i pesticidi solo dove necessario, riducendone l'uso e il dilavamento nelle riserve idriche locali.

✅ Fai qualche ricerca. Quali altre tecniche vengono utilizzate per migliorare le rese agricole?

> 🎓 Il termine «Agricoltura di precisione» indica l'osservazione, la misurazione e la gestione delle colture per singolo campo o persino per singole aree di un campo. Ciò comprende la misurazione dei livelli di acqua, sostanze nutritive e parassiti e interventi mirati, come irrigare solo una piccola parte di un campo.

## Perché la temperatura è importante in agricoltura?

Quando si studiano le piante, alla maggior parte degli studenti viene insegnata l'importanza dell'acqua, della luce, dell'anidride carbonica (CO<sub>2</sub>) e delle sostanze nutritive. Le piante hanno anche bisogno di calore per crescere: per questo fioriscono in primavera quando la temperatura aumenta, bucaneve e narcisi possono spuntare presto dopo un breve periodo di caldo e le serre riscaldate e le serre sono così efficaci nel far crescere le piante.

> 🎓 Le serre riscaldate e le serre svolgono funzioni simili, ma presentano una differenza importante. Le serre riscaldate sono riscaldate artificialmente e consentono agli agricoltori di controllare la temperatura con maggiore precisione; le serre sfruttano il calore del sole e di solito l'unico controllo consiste in finestre o altre aperture per far uscire il calore.

Le piante hanno una temperatura di base o minima, una temperatura ottimale e una temperatura massima, tutte basate sulle temperature medie giornaliere.

* Temperatura di base: è la temperatura media giornaliera minima necessaria perché una pianta cresca.
* Temperatura ottimale: è la temperatura media giornaliera migliore per ottenere la massima crescita.
* Temperatura massima: è la temperatura massima che una pianta può tollerare. Al di sopra di essa, la pianta interrompe la crescita nel tentativo di conservare l'acqua e sopravvivere.

> 💁 Si tratta di temperature medie calcolate considerando le temperature diurne e notturne. Inoltre, le piante hanno bisogno di temperature diverse di giorno e di notte per fotosintetizzare in modo più efficiente e risparmiare energia durante la notte.

Ogni specie vegetale ha valori diversi per la temperatura di base, quella ottimale e quella massima. Per questo alcune piante prosperano nei paesi caldi e altre in quelli più freddi.

✅ Fai qualche ricerca. Per le piante che hai in giardino, a scuola o nel parco vicino, prova a scoprire la temperatura di base.

![Un grafico che mostra il tasso di crescita aumentare con l'aumento della temperatura, per poi diminuire quando la temperatura diventa troppo elevata](../../../../../translated_images/it/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Il grafico qui sopra mostra un esempio di relazione tra tasso di crescita e temperatura. Al di sotto della temperatura di base non si ha crescita. Il tasso di crescita aumenta fino alla temperatura ottimale, poi diminuisce dopo aver raggiunto il picco. Alla temperatura massima la crescita si arresta.

La forma di questo grafico varia a seconda della specie vegetale. In alcune specie il calo al di sopra della temperatura ottimale è più netto, mentre in altre l'aumento dalla temperatura di base a quella ottimale è più graduale.

> 💁 Per ottenere la crescita migliore, un agricoltore deve conoscere i tre valori di temperatura e capire la forma dei grafici relativi alle piante che coltiva.

Se un agricoltore può controllare la temperatura, per esempio in una serra riscaldata commerciale, può ottimizzarla per le proprie piante. Una serra commerciale che coltiva pomodori, ad esempio, avrà una temperatura impostata intorno ai 25 °C di giorno e ai 20 °C di notte per ottenere la crescita più rapida.

> 🍅 Combinando queste temperature con luci artificiali, fertilizzanti e livelli controllati di CO<sub>2</sub> , i coltivatori commerciali possono coltivare e raccogliere tutto l'anno.

## Misurare la temperatura ambiente

I sensori di temperatura possono essere utilizzati con dispositivi IoT per misurare la temperatura ambiente.

### Attività: misurare la temperatura

Segui la guida pertinente per monitorare la temperatura usando il tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Computer a scheda singola - Raspberry Pi](pi-temp.md)
* [Computer a scheda singola - dispositivo virtuale](virtual-device-temp.md)

## Gradi giorno di crescita

I gradi giorno di crescita (noti anche come unità termiche di crescita) sono un modo per misurare la crescita delle piante in base alla temperatura. Supponendo che una pianta abbia acqua, sostanze nutritive e CO<sub>2</sub>, la temperatura determina il tasso di crescita.

I gradi giorno di crescita, o GDD, si calcolano ogni giorno come la temperatura media giornaliera in gradi Celsius al di sopra della temperatura di base della pianta. Ogni pianta ha bisogno di un determinato numero di GDD per crescere, fiorire o produrre e maturare un raccolto. Più GDD si accumulano ogni giorno, più rapidamente crescerà la pianta.

> 🇺🇸 Per gli americani, i gradi giorno di crescita si possono calcolare anche usando i gradi Fahrenheit. 5 GDD<sup>C</sup> (gradi giorno di crescita in Celsius) equivalgono a 9 GDD<sup>F</sup> (gradi giorno di crescita in Fahrenheit).

La formula completa per calcolare i GDD è un po' complicata, ma spesso si usa un'equazione semplificata che fornisce una buona approssimazione:

![GDD = T max + T min diviso 2, il tutto meno T base](../../../../../translated_images/it/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** - è il numero di gradi giorno di crescita
* **T<sub>max</sub>** - è la temperatura massima giornaliera in gradi Celsius
* **T<sub>min</sub>** - è la temperatura minima giornaliera in gradi Celsius
* **T<sub>base</sub>** - è la temperatura di base della pianta in gradi Celsius

> 💁 Esistono varianti che tengono conto di T<sub>max</sub> superiore a 30 °C o di T<sub>min</sub> inferiore a T<sub>base</sub>, ma per ora le ignoreremo.

### Esempio: mais/Granturco 🌽

A seconda della varietà, il mais (o granturco) ha bisogno di un valore compreso tra 800 e 2.700 GDD per maturare, con una temperatura di base di 10 °C.

Nel primo giorno in cui la temperatura ha superato la temperatura di base, sono state misurate le seguenti temperature:

| Misurazione | Temperatura °C |
| :---------- | :-----: |
| Massima     | 16      |
| Minima     | 12      |

Inserendo questi numeri nel calcolo:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Si ottiene il seguente calcolo:

![GDD = 16 + 12 diviso 2, il tutto meno 10, con un risultato pari a 4](../../../../../translated_images/it/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Quel giorno il mais ha accumulato 4 GDD. Supponendo una varietà di mais che abbia bisogno di 800 GDD per maturare, ne serviranno altri 796 per raggiungere la maturità.

✅ Fai qualche ricerca. Per le piante che hai in giardino, a scuola o nel parco vicino, prova a scoprire quanti GDD occorrono per raggiungere la maturità o produrre un raccolto.

## Calcolare i GDD usando i dati di un sensore di temperatura

Le piante non crescono secondo scadenze fisse: per esempio, non puoi piantare un seme e sapere che darà frutti esattamente 100 giorni dopo. Un agricoltore può invece farsi un'idea approssimativa di quanto impieghi una pianta a crescere, per poi controllare ogni giorno quando il raccolto è pronto.

In una grande azienda agricola questo comporta un enorme impiego di manodopera e il rischio che l'agricoltore non si accorga che il raccolto è pronto prima del previsto. Misurando le temperature, l'agricoltore può calcolare i GDD accumulati da una pianta e controllare il raccolto solo quando si avvicina il periodo previsto per la maturazione.

Raccogliendo i dati sulla temperatura con un dispositivo IoT, un agricoltore può ricevere automaticamente una notifica quando le piante sono prossime alla maturazione. Un'architettura tipica prevede che i dispositivi IoT misurino la temperatura e pubblichino i dati di telemetria su Internet usando, per esempio, MQTT. Il codice del server si mette in ascolto di questi dati e li salva in un luogo, come un database. In questo modo i dati possono essere analizzati in seguito, per esempio tramite un processo notturno che calcola i GDD del giorno, somma i GDD accumulati fino a quel momento per ogni coltura e invia un avviso se una pianta è prossima alla maturazione.

![I dati di telemetria vengono inviati a un server e poi salvati in un database](../../../../../translated_images/it/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Il codice del server può anche arricchire i dati aggiungendo altre informazioni. Per esempio, il dispositivo IoT può pubblicare un identificativo che indica di quale dispositivo si tratta; il codice del server può usarlo per recuperare la posizione del dispositivo e le colture che sta monitorando. Può anche aggiungere dati di base, come l'ora corrente, perché alcuni dispositivi IoT non dispongono dell'hardware necessario per tenere traccia dell'ora esatta o richiedono codice aggiuntivo per leggerla da Internet.

✅ Perché pensi che la temperatura possa essere diversa da un campo all'altro?

### Attività: pubblicare informazioni sulla temperatura

Segui la guida pertinente per pubblicare i dati della temperatura tramite MQTT usando il tuo dispositivo IoT, così da poterli analizzare in seguito:

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Computer a scheda singola - Raspberry Pi/Dispositivo IoT virtuale](single-board-computer-temp-publish.md)

### Attività: acquisire e archiviare le informazioni sulla temperatura

Quando il dispositivo IoT pubblica dati di telemetria, si può scrivere il codice del server per sottoscrivere questi dati e archiviarli. Invece di salvarli in un database, il codice del server li salverà in un file di valori separati da virgole (CSV) . I file CSV archiviano i dati come righe di valori testuali, separando ogni valore con una virgola e disponendo ogni record su una nuova riga. Sono un formato pratico, leggibile dalle persone e ampiamente supportato per salvare i dati in un file.

Il file CSV avrà due colonne: *data* e *temperatura*. La colonna *data* sarà impostata sulla data e sull'ora correnti in cui il messaggio è stato ricevuto dal server; la *temperatura* proviene dal messaggio di telemetria.

1. Ripeti i passaggi della lezione 4 per creare il codice del server che sottoscrive i dati di telemetria. Non è necessario aggiungere codice per pubblicare comandi.

    I passaggi sono:

    * Configurare e attivare un ambiente virtuale Python

    * Installare il pacchetto pip paho-mqtt

    * Scrivere il codice per mettersi in ascolto dei messaggi MQTT pubblicati sull'argomento di telemetria

      > ⚠️ Se necessario, puoi consultare [le istruzioni della lezione 4 per creare un'app Python che riceva dati di telemetria](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Assegna un nome alla cartella di questo progetto `temperature-sensor-server`.

1. Assicurati che `client_name` faccia riferimento a questo progetto:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Aggiungi le seguenti importazioni all'inizio del file, dopo quelle già presenti:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Questo importa una libreria per leggere i file, una libreria per interagire con i file CSV e una libreria che aiuta a gestire date e orari.

1. Aggiungi il seguente codice prima della `handle_telemetry` funzione:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Questo codice dichiara alcune costanti per il nome del file in cui scrivere e per i nomi delle intestazioni delle colonne del file CSV. Tradizionalmente, la prima riga di un file CSV contiene le intestazioni delle colonne separate da virgole.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Aggiungi il seguente codice alla fine della `handle_telemetry` funzione:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Questo codice apre il file CSV e aggiunge una nuova riga in fondo. La riga contiene la data e l’ora attuali in un formato leggibile, seguite dalla temperatura ricevuta dal dispositivo IoT. I dati sono memorizzati in [formato ISO 8601](https://wikipedia.org/wiki/ISO_8601) con il fuso orario, ma senza microsecondi.

1. Esegui questo codice come prima, assicurandoti che il dispositivo IoT stia inviando dati. Verrà creato un file CSV chiamato `temperature.csv` nella stessa cartella. Se lo visualizzi, vedrai la data/ora e le misurazioni della temperatura:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Esegui questo codice per un po’ di tempo per acquisire dati. Idealmente, dovresti eseguirlo per un’intera giornata, così da raccogliere dati sufficienti per i calcoli dei GDD.

    > 💁 Se usi Virtual IoT Device, seleziona la casella di controllo casuale e imposta un intervallo per evitare di ottenere ogni volta la stessa temperatura quando viene restituito il valore della temperatura.
    ![Seleziona la casella di controllo casuale e imposta un intervallo](../../../../../translated_images/it/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Se vuoi eseguire questo codice per un’intera giornata, assicurati che il computer su cui è in esecuzione il codice del server non entri in modalità sospensione. Puoi farlo modificando le impostazioni di alimentazione oppure eseguendo qualcosa come [questo script Python per mantenere attivo il sistema](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Puoi trovare questo codice nella cartella [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Attività: calcolare i GDD usando i dati memorizzati

Dopo che il server ha acquisito i dati sulla temperatura, è possibile calcolare i GDD di una pianta.

Per farlo manualmente, segui questi passaggi:

1. Trova la temperatura di base della pianta. Per esempio, per le fragole la temperatura di base è 10 °C.

1. Nel `temperature.csv`, trova le temperature massime e minime della giornata

1. Usa il calcolo dei GDD illustrato in precedenza per calcolare i GDD

Per esempio, se la temperatura massima della giornata è 25 °C e quella minima è 12 °C:

![GDD = 25 più 12 diviso 2, poi sottrai 10 dal risultato per ottenere 8,5](../../../../../translated_images/it/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Pertanto, le fragole hanno accumulato **8.5** GDD. Alle fragole servono circa 250 GDD per produrre frutti, quindi ci vorrà ancora un po’ di tempo.

---

## 🚀 Sfida

Per crescere, le piante hanno bisogno di più del calore. Di cos’altro hanno bisogno?

Per ciascuno di questi fattori, verifica se esistono sensori in grado di misurarlo. E che dire degli attuatori per controllarne i livelli? Come potresti combinare uno o più dispositivi IoT per ottimizzare la crescita delle piante?

## Quiz dopo la lezione

[Quiz dopo la lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Ripasso e studio individuale

* Leggi di più sull’agricoltura digitale nella [pagina di Wikipedia sull’agricoltura digitale](https://wikipedia.org/wiki/Digital_agriculture). Leggi anche di più sull’agricoltura di precisione nella [pagina di Wikipedia sull’agricoltura di precisione](https://wikipedia.org/wiki/Precision_agriculture).
* Il calcolo completo dei gradi giorno di crescita è più complesso di quello semplificato presentato qui. Leggi di più sull’equazione più complessa e su come gestire le temperature inferiori alla soglia di base nella [pagina di Wikipedia sui gradi giorno di crescita](https://wikipedia.org/wiki/Growing_degree-day).
* In futuro il cibo potrebbe scarseggiare, anche se continuiamo a usare gli stessi metodi di coltivazione. Scopri di più sulle tecniche agricole hi-tech in questo [video YouTube sulle fattorie hi-tech del futuro](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Compito

[Visualizzare i dati GDD usando un Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->