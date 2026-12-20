# Misurare l’umidità del terreno - Wio Terminal

In questa parte della lezione aggiungerai un sensore capacitivo di umidità del terreno al tuo Wio Terminal e ne leggerai i valori.

## Hardware

Per il Wio Terminal è necessario un sensore capacitivo di umidità del terreno.

Il sensore che userai è un [sensore capacitivo di umidità del terreno](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), che misura l’umidità del terreno rilevandone la capacità, una proprietà che cambia al variare dell’umidità. Quando l’umidità del terreno aumenta, la tensione diminuisce.

È un sensore analogico, quindi si collega ai pin analogici del Wio Terminal, che usa un ADC integrato per convertire il segnale in un valore compreso tra 0 e 1.023.

### Collegare il sensore di umidità del terreno

Il sensore di umidità del terreno Grove può essere collegato alla porta analogica configurabile/digitale del Wio Terminal.

#### Attività: collegare il sensore di umidità del terreno

Collega il sensore di umidità del terreno.

![Un sensore Grove di umidità del terreno](../../../../../translated_images/it/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Inserisci un’estremità di un cavo Grove nella presa del sensore di umidità del terreno. Può essere inserita in un solo verso.

1. Con il Wio Terminal scollegato dal computer o da un’altra fonte di alimentazione, collega l’altra estremità del cavo Grove alla presa Grove sul lato destro del Wio Terminal, guardando lo schermo. È la presa più lontana dal pulsante di accensione.

![Il sensore Grove di umidità del terreno collegato alla presa sul lato destro](../../../../../translated_images/it/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Inserisci il sensore di umidità del terreno nel terreno. È presente una «linea di inserimento massima»: una linea bianca che attraversa il sensore. Inserisci il sensore fino a questa linea, senza superarla.

![Il sensore Grove di umidità del terreno nel terreno](../../../../../translated_images/it/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Ora puoi collegare il Wio Terminal al computer.

## Programmare il sensore di umidità del terreno

Ora puoi programmare il Wio Terminal per usare il sensore di umidità del terreno collegato.

### Attività: programmare il sensore di umidità del terreno

Programma il dispositivo.

1. Crea un nuovo progetto Wio Terminal con PlatformIO. Chiama questo progetto `soil-moisture-sensor`. Aggiungi il codice nella `setup` funzione per configurare la porta seriale.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per creare un progetto PlatformIO nel progetto 1, lezione 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Non esiste una libreria per questo sensore; puoi invece leggere dal pin analogico usando la funzione Arduino integrata [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) funzione. Inizia configurando il pin analogico come ingresso, in modo da poterne leggere i valori, aggiungendo il codice seguente alla `setup` funzione.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Questo configura il pin `A0` , il pin analogico/digitale combinato, come pin di ingresso da cui è possibile leggere la tensione.

1. Aggiungi il codice seguente alla `loop` funzione per leggere la tensione da questo pin:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Sotto questo codice, aggiungi il codice seguente per stampare il valore sulla porta seriale:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Infine, aggiungi un ritardo di 10 secondi alla fine:

    ```cpp
    delay(10000);
    ```

1. Compila e carica il codice sul Wio Terminal.

    > ⚠️ Puoi consultare [le istruzioni per creare un progetto PlatformIO nel progetto 1, lezione 1, se necessario](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Dopo aver caricato il codice, puoi monitorare l’umidità del terreno tramite il monitor seriale. Aggiungi dell’acqua al terreno oppure estrai il sensore e osserva come cambia il valore.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    Nell’esempio di output qui sopra, puoi vedere che la tensione diminuisce quando viene aggiunta acqua.

> 💁 Puoi trovare questo codice nella [cartella/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Il programma per il sensore di umidità del terreno ha funzionato correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->