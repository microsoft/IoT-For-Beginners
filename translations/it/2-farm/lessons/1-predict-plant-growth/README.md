# Prevedere la crescita delle piante con l'IoT

![Panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-5.42b234299279d263.webp)

> Appunti illustrati di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per visualizzarne una versione più grande.

## Quiz pre-lezione

[Quiz pre-lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Introduzione

Le piante hanno bisogno di alcune cose per crescere: acqua, anidride carbonica, sostanze nutritive, luce e calore. In questa lezione imparerai a calcolare i tassi di crescita e maturazione delle piante misurando la temperatura dell'aria.

In questa lezione tratteremo:

* [Agricoltura digitale](#digital-agriculture)
* [Perché la temperatura è importante in agricoltura?](#why-is-temperature-important-when-farming)
* [Misurare la temperatura ambiente](#measure-ambient-temperature)
* [Gradi giorno di crescita (GDC)](#growing-degree-days)
* [Calcolare i GDC usando i dati del sensore di temperatura](#calculate-gdd-using-temperature-sensor-data)

## Agricoltura digitale

L'agricoltura digitale sta trasformando il modo in cui coltiviamo, grazie a strumenti che raccolgono, archiviano e analizzano i dati agricoli. Attualmente ci troviamo in un periodo che il World Economic Forum definisce «Quarta rivoluzione industriale»; la diffusione dell'agricoltura digitale è stata definita «Quarta rivoluzione agricola», o «Agricoltura 4.0».

> 🎓 Il termine agricoltura digitale comprende anche l'intera «filiera agricola», ovvero tutto il percorso dal campo alla tavola. Include il monitoraggio della qualità dei prodotti durante la spedizione e la lavorazione degli alimenti, i sistemi di magazzino e di commercio elettronico e persino le app per il noleggio di trattori!

Questi cambiamenti consentono agli agricoltori di aumentare i raccolti, usare meno fertilizzanti e pesticidi e gestire l'acqua in modo più efficiente. Sebbene siano usati soprattutto nei paesi più ricchi, sensori e altri dispositivi stanno diventando gradualmente meno costosi e quindi più accessibili nei paesi in via di sviluppo.

Alcune tecniche rese possibili dall'agricoltura digitale sono:

* Misurazione della temperatura: misurare la temperatura permette agli agricoltori di prevedere la crescita e la maturazione delle piante.
* Irrigazione automatizzata: misurare l'umidità del terreno e attivare i sistemi di irrigazione quando il terreno è troppo secco, invece di irrigare a orari prestabiliti. L'irrigazione programmata può lasciare le colture con poca acqua durante un periodo caldo e secco, oppure irrigarle eccessivamente quando piove. Irrigando solo quando il terreno ne ha bisogno, gli agricoltori possono ottimizzare l'uso dell'acqua.
* Controllo dei parassiti: gli agricoltori possono usare telecamere montate su robot automatizzati o droni per individuare i parassiti e poi applicare pesticidi solo dove servono, riducendone l'uso e il deflusso nelle riserve idriche locali.

✅ Fai qualche ricerca. Quali altre tecniche si usano per aumentare i raccolti?

> 🎓 Il termine «agricoltura di precisione» indica l'osservazione, la misurazione e la gestione delle colture su base parcellare, o persino in singole parti di un campo. Include la misurazione dei livelli di acqua, nutrienti e parassiti e interventi mirati, come irrigare solo una piccola parte del campo.

## Perché la temperatura è importante in agricoltura?

Quando si studiano le piante, alla maggior parte degli studenti viene insegnata l'importanza dell'acqua, della luce, dell'anidride carbonica (CO<sub>2</sub>) e delle sostanze nutritive. Le piante hanno bisogno anche di calore per crescere: per questo fioriscono in primavera quando la temperatura aumenta, per questo bucaneve e narcisi possono spuntare presto dopo un breve periodo caldo e per questo serre e serre riscaldate favoriscono così tanto la crescita delle piante.

> 🎓 Le serre riscaldate e quelle tradizionali svolgono funzioni simili, ma presentano una differenza importante. Le serre riscaldate vengono riscaldate artificialmente e permettono agli agricoltori di controllare la temperatura con maggiore precisione; quelle tradizionali sfruttano il calore del sole e di solito l'unico controllo consiste in finestre o altre aperture per far uscire il calore.

Le piante hanno una temperatura di base o minima, una temperatura ottimale e una temperatura massima, tutte basate sulle temperature medie giornaliere.

* Temperatura di base: è la temperatura media giornaliera minima necessaria affinché una pianta cresca.
* Temperatura ottimale: è la temperatura media giornaliera migliore per ottenere la massima crescita.
* Temperatura massima: è la temperatura massima che una pianta può sopportare. Al di sopra di questa soglia la pianta interrompe la crescita nel tentativo di conservare acqua e sopravvivere.

> 💁 Si tratta di temperature medie calcolate sulla media delle temperature diurne e notturne. Le piante hanno anche bisogno di temperature diverse di giorno e di notte per fotosintetizzare in modo più efficiente e risparmiare energia durante la notte.

Ogni specie vegetale ha valori diversi di temperatura di base, ottimale e massima. Ecco perché alcune piante prosperano nei paesi caldi e altre in quelli più freddi.

✅ Fai qualche ricerca. Per le piante che hai in giardino, a scuola o nel parco locale, cerca di scoprire la temperatura di base.

![Un grafico che mostra il tasso di crescita aumentare con l'aumentare della temperatura, per poi diminuire quando la temperatura diventa troppo alta](../../../../../translated_images/it/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Il grafico qui sopra mostra un esempio di relazione tra tasso di crescita e temperatura. Al di sotto della temperatura di base non si verifica alcuna crescita. Il tasso di crescita aumenta fino alla temperatura ottimale, poi diminuisce dopo aver raggiunto il picco. Alla temperatura massima la crescita si arresta.

La forma di questo grafico varia da una specie vegetale all'altra. Per alcune il calo oltre la temperatura ottimale è più netto, mentre per altre l'aumento dalla temperatura di base a quella ottimale è più graduale.

> 💁 Per ottenere la crescita migliore, un agricoltore deve conoscere i tre valori di temperatura e capire la forma dei grafici relativi alle piante che coltiva.

Se un agricoltore può controllare la temperatura, ad esempio in una serra riscaldata commerciale, può ottimizzarla per le proprie piante. Per esempio, in una serra commerciale che coltiva pomodori, la temperatura verrà impostata intorno ai 25 °C di giorno e ai 20 °C di notte per ottenere la crescita più rapida.

> 🍅 Combinando queste temperature con illuminazione artificiale, fertilizzanti e livelli controllati di CO<sub>2</sub> è possibile coltivare e raccogliere tutto l'anno.

## Misurare la temperatura ambiente

I sensori di temperatura possono essere usati con dispositivi IoT per misurare la temperatura ambiente.

### Attività: misurare la temperatura

Segui la guida pertinente per monitorare la temperatura usando il tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Computer a scheda singola - Raspberry Pi](pi-temp.md)
* [Computer a scheda singola - dispositivo virtuale](virtual-device-temp.md)

## Gradi giorno di crescita

I gradi giorno di crescita (noti anche come unità termiche di crescita,) sono un modo per misurare la crescita delle piante in base alla temperatura. Supponendo che una pianta abbia acqua, sostanze nutritive e CO<sub>2</sub>, la temperatura determina il tasso di crescita.

I gradi giorno di crescita, o GDC, si calcolano ogni giorno come la temperatura media in gradi Celsius di un giorno, quando supera la temperatura di base della pianta. Ogni pianta ha bisogno di un certo numero di GDC per crescere, fiorire o produrre e portare a maturazione un raccolto. Più GDC accumula ogni giorno, più rapidamente crescerà.

> 🇺🇸 Per gli americani, i gradi giorno di crescita si possono calcolare anche usando i gradi Fahrenheit. 5 GDC<sup>C</sup> (gradi giorno di crescita in gradi Celsius) equivalgono a 9 GDC<sup>F</sup> (gradi giorno di crescita in gradi Fahrenheit).

La formula completa dei GDC è un po' complicata, ma spesso si usa un'equazione semplificata che fornisce una buona approssimazione:

![GDC = T max + T min diviso 2, il tutto meno T base](../../../../../translated_images/it/gdd-calculation.79b3660f9c5757aa.webp)

* **GDC** - è il numero di gradi giorno di crescita
* **T<sub>max</sub>** - è la temperatura massima giornaliera in gradi Celsius
* **T<sub>min</sub>** - è la temperatura minima giornaliera in gradi Celsius
* **T<sub>base</sub>** - è la temperatura di base della pianta in gradi Celsius

> 💁 Esistono varianti che considerano T<sub>max</sub> superiore a 30 °C o T<sub>min</sub> inferiore a T<sub>base</sub>, ma per ora le ignoreremo.

### Esempio: mais/Mais 🌽

A seconda della varietà, il mais (o granturco) ha bisogno di un numero compreso tra 800 e 2.700 GDC per maturare, con una temperatura di base di 10 °C.

Il primo giorno in cui la temperatura ha superato la temperatura di base, sono state misurate le seguenti temperature:

| Misurazione | Temperatura °C |
| :---------- | :-----: |
| Massima     | 16      |
| Minima     | 12      |

Inserendo questi numeri nel calcolo:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Si ottiene il seguente calcolo:

![GDC = 16 + 12 diviso 2, il tutto meno 10, con un risultato pari a 4](../../../../../translated_images/it/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Quel giorno il mais ha accumulato 4 GDC. Supponendo che la varietà di mais richieda 800 GDC per maturare, ne serviranno altri 796 per raggiungere la maturazione.

✅ Fai qualche ricerca. Per le piante che hai in giardino, a scuola o nel parco locale, cerca di scoprire quanti GDC servono per raggiungere la maturazione o produrre un raccolto.

## Calcolare i GDC usando i dati del sensore di temperatura

Le piante non crescono secondo date prestabilite: per esempio, non puoi piantare un seme e sapere che la pianta darà frutti esattamente 100 giorni dopo. Invece, un agricoltore può farsi un'idea approssimativa del tempo necessario alla crescita di una pianta, per poi controllare ogni giorno quando le colture sono pronte.

In una grande azienda agricola questo comporta un notevole impiego di manodopera e il rischio che l'agricoltore non si accorga in tempo delle colture pronte prima del previsto. Misurando le temperature, l'agricoltore può calcolare i GDC accumulati da una pianta e controllare le colture solo quando si avvicina il momento previsto per la maturazione.

Raccogliendo i dati sulla temperatura con un dispositivo IoT, un agricoltore può ricevere automaticamente una notifica quando le piante si avvicinano alla maturazione. Un'architettura tipica prevede che i dispositivi IoT misurino la temperatura e pubblichino i dati di telemetria su Internet usando un protocollo come MQTT. Il codice sul server si mette in ascolto di questi dati e li salva in un archivio, ad esempio un database. In questo modo i dati possono essere analizzati in seguito, per esempio tramite un processo notturno che calcola i GDC del giorno, somma i GDC accumulati finora per ogni coltura e invia un avviso se una pianta è vicina alla maturazione.

![I dati di telemetria vengono inviati a un server e poi salvati in un database](../../../../../translated_images/it/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Il codice sul server può anche arricchire i dati aggiungendo ulteriori informazioni. Per esempio, il dispositivo IoT può pubblicare un identificativo che indica di quale dispositivo si tratta; il codice sul server può usarlo per cercare la posizione del dispositivo e le colture che monitora. Può anche aggiungere dati di base, come l'ora corrente, perché alcuni dispositivi IoT non dispongono dell'hardware necessario per tenere traccia dell'ora con precisione o richiedono codice aggiuntivo per leggere l'ora corrente da Internet.

✅ Perché pensi che campi diversi possano avere temperature diverse?

### Attività: pubblicare informazioni sulla temperatura

Segui la guida pertinente per pubblicare i dati sulla temperatura tramite MQTT usando il tuo dispositivo IoT, in modo da poterli analizzare in seguito:

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Computer a scheda singola - Raspberry Pi/Dispositivo IoT virtuale](single-board-computer-temp-publish.md)

### Attività: acquisire e archiviare i dati sulla temperatura

Una volta che il dispositivo IoT pubblica i dati di telemetria, è possibile scrivere il codice sul server per sottoscrivere questi dati e archiviarli. Invece di salvarli in un database, il codice sul server li salverà in un file di valori separati da virgole, (CSV) I file CSV archiviano i dati come righe di valori testuali, con ogni valore separato da una virgola e ogni record su una nuova riga. Sono un formato pratico, leggibile dagli esseri umani e ampiamente supportato per salvare i dati in un file.

Il file CSV avrà due colonne: *data* e *temperatura*. La colonna *data* viene impostata con la data e l'ora correnti in cui il server ha ricevuto il messaggio; la *temperatura* proviene dal messaggio di telemetria.

1. Ripeti i passaggi della lezione 4 per creare il codice sul server che sottoscrive i dati di telemetria. Non è necessario aggiungere codice per pubblicare comandi.

    I passaggi sono:

    * Configurare e attivare un ambiente virtuale Python

    * Installare il pacchetto pip paho-mqtt

    * Scrivere il codice per ascoltare i messaggi MQTT pubblicati sull'argomento di telemetria

      > ⚠️ Se necessario, puoi consultare [le istruzioni della lezione 4 per creare un'app Python che riceva i dati di telemetria](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Assegna alla cartella di questo progetto il nome `temperature-sensor-server`.

1. Assicurati che il `client_name` sia pertinente a questo progetto:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Aggiungi le seguenti istruzioni di importazione all'inizio del file, sotto quelle già presenti:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Questo importa una libreria per leggere file, una libreria per interagire con i file CSV e una libreria per gestire date e orari.

1. Aggiungi il seguente codice prima della `handle_telemetry` funzione:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Questo codice dichiara alcune costanti per il nome del file in cui scrivere e per i nomi delle intestazioni di colonna del file CSV. Tradizionalmente, la prima riga di un file CSV contiene le intestazioni delle colonne separate da virgole.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Aggiungi il seguente codice alla fine della `handle_telemetry` funzione:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Questo codice apre il file CSV, quindi aggiunge una nuova riga alla fine. La riga contiene la data e l'ora correnti formattate in un formato leggibile, seguite dalla temperatura ricevuta dal dispositivo IoT. I dati vengono memorizzati in [formato ISO 8601](https://wikipedia.org/wiki/ISO_8601) con il fuso orario, ma senza microsecondi.

1. Esegui questo codice come prima, assicurandoti che il tuo dispositivo IoT stia inviando dati. Un file CSV chiamato `temperature.csv` verrà creato nella stessa cartella. Se lo visualizzi, vedrai date/e orari e misurazioni della temperatura:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Esegui questo codice per un po' di tempo per acquisire dati. Idealmente, dovresti eseguirlo per un'intera giornata, così da raccogliere dati sufficienti per i calcoli GDD.

    > 💁 Se usi Virtual IoT Device, seleziona la casella di controllo casuale e imposta un intervallo per evitare di ottenere sempre la stessa temperatura quando viene restituito il valore della temperatura.
    ![Seleziona la casella di controllo casuale e imposta un intervallo](../../../../../translated_images/it/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Se vuoi eseguire questo codice per un'intera giornata, devi assicurarti che il computer su cui viene eseguito il codice del server non entri in sospensione, modificando le impostazioni di alimentazione oppure eseguendo qualcosa come [questo script Python per mantenere attivo il sistema](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Puoi trovare questo codice nella cartella [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Attività: calcolare il GDD usando i dati memorizzati

Una volta che il server ha acquisito i dati sulla temperatura, è possibile calcolare il GDD di una pianta.

I passaggi per farlo manualmente sono:

1. Trova la temperatura di base della pianta. Per esempio, per le fragole la temperatura di base è 10 °C.

1. Dal `temperature.csv`, trova le temperature massima e minima della giornata

1. Usa il calcolo GDD illustrato in precedenza per calcolare il GDD

Per esempio, se la temperatura massima della giornata è 25 °C e quella minima è 12 °C:

![GDD = 25 più 12 diviso 2, quindi sottrai 10 dal risultato ottenendo 8.5](../../../../../translated_images/it/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Pertanto, le fragole hanno accumulato **8.5** GDD. Le fragole hanno bisogno di circa 250 GDD per dare frutti, quindi ci vorrà ancora un po' di tempo.

---

## 🚀 Sfida

Per crescere, le piante hanno bisogno di più del calore. Di cos'altro hanno bisogno?

Per ciascuno di questi fattori, scopri se esistono sensori in grado di misurarli. E gli attuatori per controllarne i livelli? Come metteresti insieme uno o più dispositivi IoT per ottimizzare la crescita delle piante?

## Quiz di fine lezione

[Quiz di fine lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Ripasso e studio autonomo

* Leggi altro sull'agricoltura digitale nella [pagina di Wikipedia sull'agricoltura digitale](https://wikipedia.org/wiki/Digital_agriculture). Leggi anche altro sull'agricoltura di precisione nella [pagina di Wikipedia sull'agricoltura di precisione](https://wikipedia.org/wiki/Precision_agriculture).
* Il calcolo completo dei gradi giorno di crescita è più complesso di quello semplificato presentato qui. Leggi di più sull'equazione più complessa e su come gestire le temperature inferiori alla soglia di base nella [pagina di Wikipedia sui gradi giorno di crescita](https://wikipedia.org/wiki/Growing_degree-day).
* In futuro il cibo potrebbe scarseggiare anche se continuiamo a usare gli stessi metodi di coltivazione. Scopri di più sulle tecniche agricole ad alta tecnologia in questo [video su YouTube sulle fattorie hi-tech del futuro](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Compito

[Visualizza i dati GDD usando un Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->