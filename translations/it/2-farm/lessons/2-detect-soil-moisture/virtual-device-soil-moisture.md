# Misurare l'umidità del suolo - Hardware IoT virtuale

In questa parte della lezione aggiungerai un sensore capacitivo di umidità del suolo al tuo dispositivo IoT virtuale e ne leggerai i valori.

## Hardware virtuale

Il dispositivo IoT virtuale userà un sensore capacitivo di umidità del suolo Grove simulato. In questo modo il laboratorio sarà uguale a quello eseguito con un Raspberry Pi e un sensore capacitivo di umidità del suolo Grove fisico.

In un dispositivo IoT fisico, il sensore di umidità del suolo sarebbe un sensore capacitivo che misura l'umidità rilevando la capacità del suolo, una proprietà che cambia al variare dell'umidità del suolo. All'aumentare dell'umidità del suolo, la tensione diminuisce.

È un sensore analogico, quindi usa un ADC simulato a 10 bit per restituire un valore compreso tra 1 e 1.023.

### Aggiungere il sensore di umidità del suolo a CounterFit

Per usare un sensore virtuale di umidità del suolo, devi aggiungerlo all'app CounterFit

#### Attività - Aggiungere il sensore di umidità del suolo a CounterFit

Aggiungi il sensore di umidità del suolo all'app CounterFit.

1. Crea una nuova app Python sul computer in una cartella denominata `soil-moisture-sensor` con un singolo file denominato `app.py` e un ambiente virtuale Python, quindi aggiungi i pacchetti pip di CounterFit.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per creare e configurare un progetto Python CounterFit nella lezione 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Assicurati che l'app Web CounterFit sia in esecuzione

1. Crea un sensore di umidità del suolo:

    1. Nella *Crea sensore* casella del riquadro *Sensori* seleziona dal menu a discesa la casella *Tipo di sensore* e scegli *Umidità del suolo*.

    1. Lascia *Unità* impostato su *NoUnits*

    1. Assicurati che *Pin* sia impostato su *0*

    1. Seleziona il pulsante **Aggiungi** per creare il sensore *Umidità del suolo* sul pin 0

    ![Impostazioni del sensore di umidità del suolo](../../../../../translated_images/it/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Il sensore di umidità del suolo verrà creato e comparirà nell'elenco dei sensori.

    ![Sensore di umidità del suolo creato](../../../../../translated_images/it/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programmare l'app del sensore di umidità del suolo

Ora è possibile programmare l'app del sensore di umidità del suolo usando i sensori CounterFit.

### Attività - Programmare l'app del sensore di umidità del suolo

Programma l'app del sensore di umidità del suolo.

1. Assicurati che l'app `soil-moisture-sensor` sia aperta in VS Code

1. Apri il file `app.py` file

1. Aggiungi il codice seguente all'inizio di `app.py` per connettere l'app a CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Aggiungi il codice seguente al `app.py` file per importare alcune librerie necessarie:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    L'istruzione `import time` importa la `time` modulo che verrà usato più avanti in questo esercizio.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Aggiungi il codice seguente sotto questo punto per creare un'istanza della `ADC` classe:

    ```python
    adc = ADC()
    ```

1. Aggiungi un ciclo infinito che legga da questo ADC sul pin 0 e scriva il risultato nella console. Tra una lettura e l'altra, il ciclo può attendere 10 secondi.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Nell'app CounterFit, modifica il valore del sensore di umidità del suolo che verrà letto dall'app. Puoi farlo in due modi:

    * Inserisci un numero nella casella *Valore* del sensore di umidità del suolo, quindi seleziona il pulsante **Imposta** Il numero inserito sarà il valore restituito dal sensore.

    * Seleziona la casella di controllo *Casuale* e inserisci un valore *Min* e un valore *Max* quindi seleziona il pulsante **Imposta** Ogni volta che il sensore legge un valore, ne leggerà uno casuale compreso tra *Min* e *Max*.

1. Esegui l'app Python. Le misurazioni dell'umidità del suolo verranno visualizzate nella console. Modifica le impostazioni *Valore* o *Casuale* per vedere cambiare il valore.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Puoi trovare questo codice nella cartella [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Il programma del sensore di umidità del suolo è stato completato correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->