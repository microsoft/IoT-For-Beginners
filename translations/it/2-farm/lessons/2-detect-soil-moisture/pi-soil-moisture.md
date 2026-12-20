# Misurare l'umidità del terreno - Raspberry Pi

In questa parte della lezione aggiungerai un sensore capacitivo di umidità del terreno al tuo Raspberry Pi e ne leggerai i valori.

## Hardware

Il Raspberry Pi ha bisogno di un sensore capacitivo di umidità del terreno.

Il sensore che userai è un [sensore capacitivo di umidità del terreno](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), che misura l'umidità del terreno rilevandone la capacità, una proprietà che cambia al variare dell'umidità del terreno. All'aumentare dell'umidità del terreno, la tensione diminuisce.

È un sensore analogico, quindi usa un pin analogico e l'ADC a 10 bit del Grove Base Hat sul Pi per convertire la tensione in un segnale digitale da 1 a 1.023. Questo viene poi inviato tramite I<sup>2</sup>C attraverso i pin GPIO del Pi.

### Collegare il sensore di umidità del terreno

Il sensore di umidità del terreno Grove può essere collegato al Raspberry Pi.

#### Attività - collegare il sensore di umidità del terreno

Collega il sensore di umidità del terreno.

![Un sensore di umidità del terreno Grove](../../../../../translated_images/it/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Inserisci un'estremità di un cavo Grove nella presa del sensore di umidità del terreno. Può essere inserita in un solo verso.

1. Con il Raspberry Pi spento, collega l'altra estremità del cavo Grove alla presa analogica contrassegnata **A0** sul Grove Base Hat collegato al Pi. Questa presa è la seconda da destra, nella fila di prese accanto ai pin GPIO.

![Il sensore di umidità del terreno Grove collegato alla presa A0](../../../../../translated_images/it/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Inserisci il sensore di umidità del terreno nel terreno. Ha una «linea di inserimento massimo»: una linea bianca che attraversa il sensore. Inserisci il sensore fino a questa linea, ma non oltre.

![Il sensore di umidità del terreno Grove nel terreno](../../../../../translated_images/it/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programmare il sensore di umidità del terreno

Ora è possibile programmare il Raspberry Pi per usare il sensore di umidità del terreno collegato.

### Attività - programmare il sensore di umidità del terreno

Programma il dispositivo.

1. Accendi il Pi e attendi che si avvii

1. Avvia VS Code direttamente sul Pi oppure connettiti tramite l'estensione Remote SSH.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per configurare e avviare VS Code in nightlight - lezione 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Dal terminale, crea una nuova cartella nella `pi` directory home dell'utente, chiamata `soil-moisture-sensor`. Crea in questa cartella un file chiamato `app.py`.

1. Apri questa cartella in VS Code

1. Aggiungi il seguente codice al file `app.py` per importare alcune librerie necessarie:

    ```python
    import time
    from grove.adc import ADC
    ```

    L'istruzione `import time` importa il `time` modulo che verrà usato più avanti in questo esercizio.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Aggiungi il seguente codice qui sotto per creare un'istanza della classe `ADC` :

    ```python
    adc = ADC()
    ```

1. Aggiungi un ciclo infinito che legga i dati da questo ADC sul pin A0 e scriva il risultato nella console. Tra una lettura e l'altra, il ciclo può quindi attendere 10 secondi.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Esegui l'app Python. Vedrai le misurazioni dell'umidità del terreno visualizzate nella console. Aggiungi dell'acqua al terreno oppure estrai il sensore dal terreno e osserva come cambia il valore.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Nell'esempio di output qui sopra, puoi vedere che la tensione diminuisce quando si aggiunge acqua.

> 💁 Puoi trovare questo codice nella cartella [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 Il programma del sensore di umidità del terreno è stato eseguito correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->