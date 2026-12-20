# Costruire una luce notturna - Hardware IoT virtuale

In questa parte della lezione aggiungerai un sensore di luce al tuo dispositivo IoT virtuale.

## Hardware virtuale

La luce notturna ha bisogno di un sensore, creato nell'app CounterFit.

Il sensore è un **sensore di luce**. In un dispositivo IoT fisico, sarebbe un [fotodiodo](https://wikipedia.org/wiki/Photodiode) che converte la luce in un segnale elettrico. I sensori di luce sono sensori analogici che inviano un valore intero indicante una quantità relativa di luce, che non corrisponde ad alcuna unità di misura standard come [lux](https://wikipedia.org/wiki/Lux).

### Aggiungere i sensori a CounterFit

Per usare un sensore di luce virtuale, devi aggiungerlo all'app CounterFit

#### Attività: aggiungere i sensori a CounterFit

Aggiungi il sensore di luce all'app CounterFit.

1. Assicurati che l'app Web CounterFit sia in esecuzione dalla parte precedente di questa attività. In caso contrario, avviala.

1. Crea un sensore di luce:

    1. Nella casella *Crea sensore* nel riquadro *Sensori* apri l'elenco a discesa della casella *Tipo di sensore* e seleziona *Luce*.

    1. Lascia *Unità* impostato su *NoUnits*

    1. Assicurati che *Pin* sia impostato su *0*

    1. Seleziona il pulsante **Aggiungi** per creare il sensore di luce sul Pin 0

    ![Impostazioni del sensore di luce](../../../../../translated_images/it/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Il sensore di luce verrà creato e comparirà nell'elenco dei sensori.

    ![Il sensore di luce creato](../../../../../translated_images/it/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programmare il sensore di luce

Ora è possibile programmare il dispositivo per usare il sensore di luce integrato.

### Attività: programmare il sensore di luce

Programma il dispositivo.

1. Apri in VS Code il progetto della luce notturna che hai creato nella parte precedente di questa attività. Se necessario, termina e ricrea il terminale per assicurarti che sia in esecuzione nell'ambiente virtuale.

1. Apri il file `app.py` file

1. Aggiungi il codice seguente all'inizio del file `app.py` file con le altre istruzioni `import` per importare le librerie necessarie:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    L'istruzione `import time` importa il modulo Python `time` che verrà usato più avanti in questa attività.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Aggiungi il codice seguente alla fine del file per creare istanze delle classi che gestiscono il sensore di luce:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    La riga `light_sensor = GroveLightSensor(0)` crea un'istanza della classe `GroveLightSensor` collegandola al pin **0** - il pin Grove di CounterFit a cui è collegato il sensore di luce.

1. Aggiungi un ciclo infinito dopo il codice precedente per leggere il valore del sensore di luce e stamparlo nella console:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Questo leggerà il livello di luce attuale usando la proprietà `light` della classe `GroveLightSensor` . Questa proprietà legge il valore analogico dal pin. Il valore viene quindi stampato nella console.

1. Aggiungi una breve pausa di un secondo alla fine del ciclo `while` poiché non è necessario controllare continuamente i livelli di luce. Una pausa riduce il consumo energetico del dispositivo.

    ```python
    time.sleep(1)
    ```

1. Nel terminale di VS Code, esegui il comando seguente per avviare l'app Python:

    ```sh
    python3 app.py
    ```

    I valori della luce verranno visualizzati nella console. Inizialmente il valore sarà 0.

1. Nell'app CounterFit, modifica il valore del sensore di luce che verrà letto dall'app. Puoi farlo in due modi:

    * Inserisci un numero nella casella *Valore* del sensore di luce, quindi seleziona il pulsante **Imposta** . Il numero inserito sarà il valore restituito dal sensore.

    * Seleziona la casella di controllo *Casuale* e inserisci un valore *Min* e un valore *Max* quindi seleziona il pulsante **Imposta** . Ogni volta che il sensore legge un valore, leggerà un numero casuale compreso tra *Min* e *Max*.

    I valori impostati verranno visualizzati nella console. Modifica le impostazioni *Valore* o *Casuale* per cambiare il valore.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Puoi trovare questo codice nella cartella [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Il programma della tua luce notturna è stato completato correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->