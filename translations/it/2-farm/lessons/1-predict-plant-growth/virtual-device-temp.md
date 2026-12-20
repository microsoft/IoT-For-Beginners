# Misurare la temperatura - Hardware IoT virtuale

In questa parte della lezione aggiungerai un sensore di temperatura al tuo dispositivo IoT virtuale.

## Hardware virtuale

Il dispositivo IoT virtuale userà un sensore Grove digitale di umidità e temperatura simulato. In questo modo, il laboratorio rimane uguale a quello svolto con un Raspberry Pi e un sensore Grove DHT11 fisico.

Il sensore combina un **sensore di temperatura** con un **sensore di umidità**, ma in questo laboratorio ti interessa solo il componente del sensore di temperatura. In un dispositivo IoT fisico, il sensore di temperatura sarebbe un [termistore](https://wikipedia.org/wiki/Thermistor) che misura la temperatura rilevando una variazione della resistenza al variare della temperatura. I sensori di temperatura sono solitamente sensori digitali che convertono internamente la resistenza misurata in una temperatura in gradi Celsius (o Kelvin o Fahrenheit).

### Aggiungere i sensori a CounterFit

Per usare un sensore virtuale di umidità e temperatura, devi aggiungere i due sensori all'app CounterFit

#### Attività - aggiungere i sensori a CounterFit

Aggiungi i sensori di umidità e temperatura all'app CounterFit.

1. Crea una nuova app Python sul computer in una cartella chiamata `temperature-sensor` con un singolo file chiamato `app.py` e un ambiente virtuale Python, e aggiungi i pacchetti pip di CounterFit.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per creare e configurare un progetto Python CounterFit nella lezione 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installa un pacchetto Pip aggiuntivo per installare uno shim CounterFit per il sensore DHT11. Assicurati di eseguire l'installazione da un terminale con l'ambiente virtuale attivato.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Assicurati che l'app Web CounterFit sia in esecuzione

1. Crea un sensore di umidità:

    1. Nella *casella Crea sensore* nel riquadro *Sensori* apri il menu a discesa della casella *Tipo di sensore* e seleziona *Umidità*.

    1. Lascia *Unità* impostato su *Percentuale*

    1. Assicurati che il *Pin* sia impostato su *5*

    1. Seleziona il pulsante **Aggiungi** per creare il sensore di umidità sul Pin 5

    ![Impostazioni del sensore di umidità](../../../../../translated_images/it/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Il sensore di umidità verrà creato e comparirà nell'elenco dei sensori.

    ![Sensore di umidità creato](../../../../../translated_images/it/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Crea un sensore di temperatura:

    1. Nella *casella Crea sensore* nel riquadro *Sensori* apri il menu a discesa della casella *Tipo di sensore* e seleziona *Temperatura*.

    1. Lascia *Unità* impostato su *Celsius*

    1. Assicurati che il *Pin* sia impostato su *6*

    1. Seleziona il pulsante **Aggiungi** per creare il sensore di temperatura sul Pin 6

    ![Impostazioni del sensore di temperatura](../../../../../translated_images/it/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Il sensore di temperatura verrà creato e comparirà nell'elenco dei sensori.

    ![Sensore di temperatura creato](../../../../../translated_images/it/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Programmare l'app del sensore di temperatura

Ora è possibile programmare l'app del sensore di temperatura usando i sensori CounterFit.

### Attività - programmare l'app del sensore di temperatura

Programma l'app del sensore di temperatura.

1. Assicurati che l'app `temperature-sensor` sia aperta in VS Code

1. Apri il file `app.py` file

1. Aggiungi il seguente codice all'inizio di `app.py` per connettere l'app a CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Aggiungi il seguente codice al `app.py` file per importare le librerie necessarie:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    L'istruzione `from seeed_dht import DHT` importa la `DHT` classe del sensore per interagire con un sensore di temperatura Grove virtuale usando uno shim del `counterfit_shims_seeed_python_dht` modulo.

1. Aggiungi il seguente codice dopo quello precedente per creare un'istanza della classe che gestisce il sensore virtuale di umidità e temperatura:

    ```python
    sensor = DHT("11", 5)
    ```

    Questo dichiara un'istanza della `DHT` classe che gestisce il sensore virtuale **D**igitale **H**umidità e **T**emperatura. Il primo parametro indica al codice che il sensore in uso è un sensore virtuale *DHT11* . Il secondo parametro indica al codice che il sensore è collegato alla porta `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Aggiungi un ciclo infinito dopo il codice precedente per leggere il valore del sensore di temperatura e stamparlo nella console:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    La chiamata a `sensor.read()` restituisce una tupla con umidità e temperatura. Ti serve solo il valore della temperatura, quindi l'umidità viene ignorata. Il valore della temperatura viene quindi stampato nella console.

1. Aggiungi una breve pausa di dieci secondi alla fine del `loop` poiché non è necessario controllare continuamente i livelli di temperatura. Una pausa riduce il consumo energetico del dispositivo.

    ```python
    time.sleep(10)
    ```

1. Dal terminale di VS Code, con un ambiente virtuale attivato, esegui quanto segue per avviare l'app Python:

    ```sh
    python app.py
    ```

1. Nell'app CounterFit, modifica il valore del sensore di temperatura che verrà letto dall'app. Puoi farlo in due modi:

    * Inserisci un numero nella casella *Valore* del sensore di temperatura, quindi seleziona il pulsante **Imposta** . Il numero inserito sarà il valore restituito dal sensore.

    * Seleziona la casella di controllo *Casuale* e inserisci un valore *Min* e un valore *Max* , quindi seleziona il pulsante **Imposta** . Ogni volta che il sensore legge un valore, ne leggerà uno casuale compreso tra *Min* e *Max*.

    Dovresti vedere i valori impostati comparire nella console. Modifica le impostazioni *Valore* o *Casuale* per vedere cambiare il valore.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Puoi trovare questo codice nella cartella [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Il programma del sensore di temperatura funziona correttamente!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->