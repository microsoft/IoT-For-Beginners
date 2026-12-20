# Rilevare la prossimità - Hardware IoT virtuale

In questa parte della lezione aggiungerai un sensore di prossimità al tuo dispositivo IoT virtuale e ne leggerai la distanza.

## Hardware

Il dispositivo IoT virtuale userà un sensore di distanza simulato.

In un dispositivo IoT fisico useresti un sensore con un modulo di misurazione laser per rilevare la distanza.

### Aggiungere il sensore di distanza a CounterFit

Per usare un sensore di distanza virtuale, devi aggiungerne uno all'app CounterFit

#### Attività - aggiungere il sensore di distanza a CounterFit

Aggiungi il sensore di distanza all'app CounterFit.

1. Apri il `fruit-quality-detector` codice in VS Code e assicurati che l'ambiente virtuale sia attivato.

1. Installa un pacchetto Pip aggiuntivo per installare uno shim di CounterFit in grado di comunicare con i sensori di distanza simulando il pacchetto Pip [rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), un pacchetto Python che interagisce con [un sensore di distanza VL53L0X a tempo di volo](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Assicurati di installarlo da un terminale con l'ambiente virtuale attivato.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Assicurati che l'app web CounterFit sia in esecuzione

1. Crea un sensore di distanza:

    1. Nella *casella Crea sensore* nel riquadro *Sensori* apri il menu a discesa della *casella Tipo di sensore* e seleziona *Distanza*.

    1. Lascia *Unità* su `Millimeter`

    1. Questo sensore è un sensore I<sup>2</sup>C, quindi imposta l'indirizzo su `0x29`. Se usassi un sensore VL53L0X fisico, questo indirizzo sarebbe cablato.

    1. Seleziona il **pulsante Aggiungi** per creare il sensore di distanza

    ![Le impostazioni del sensore di distanza](../../../../../translated_images/it/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Il sensore di distanza verrà creato e apparirà nell'elenco dei sensori.

    ![Il sensore di distanza creato](../../../../../translated_images/it/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programmare il sensore di distanza

Ora è possibile programmare il dispositivo IoT virtuale per usare il sensore di distanza simulato.

### Attività - programmare il sensore a tempo di volo

1. Crea un nuovo file nel `fruit-quality-detector` progetto chiamato `distance-sensor.py`.

    > 💁 Un modo semplice per simulare più dispositivi IoT consiste nell'usare un file Python diverso per ciascuno e poi eseguirli contemporaneamente.

1. Avvia una connessione a CounterFit con il codice seguente:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Aggiungi il codice seguente qui sotto:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Questo importa lo shim della libreria del sensore per il sensore VL53L0X a tempo di volo.

1. Aggiungi il codice seguente qui sotto per accedere al sensore:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Questo codice dichiara un sensore di distanza e poi avvia il sensore.

1. Infine, aggiungi un ciclo infinito per leggere le distanze:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Questo codice attende che sia pronto un valore da leggere dal sensore, poi lo stampa nella console.

1. Esegui questo codice.

    > 💁 Non dimenticare che il file si chiama `distance-sensor.py`! Assicurati di eseguirlo con Python, non `app.py`.

1. Vedrai le misurazioni della distanza apparire nella console. Modifica il valore in CounterFit per vedere come cambia oppure usa valori casuali.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Puoi trovare questo codice nella cartella [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 Il programma del sensore di prossimità ha funzionato correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->