# Misurare la temperatura - Wio Terminal

In questa parte della lezione aggiungerai un sensore di temperatura al tuo Wio Terminal e ne leggerai i valori di temperatura.

## Hardware

Per il Wio Terminal è necessario un sensore di temperatura.

Il sensore che userai è un [sensore di umidità e temperatura DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), che combina 2 sensori in un unico componente. È piuttosto diffuso: esistono numerosi sensori disponibili in commercio che combinano temperatura, umidità e, talvolta, pressione atmosferica. Il componente del sensore di temperatura è un termistore a coefficiente di temperatura negativo (NTC) , ovvero un termistore la cui resistenza diminuisce all'aumentare della temperatura.

Si tratta di un sensore digitale, quindi dispone di un ADC integrato che genera un segnale digitale contenente i dati di temperatura e umidità, leggibili dal microcontrollore.

### Collegare il sensore di temperatura

Il sensore di temperatura Grove può essere collegato alla porta digitale del Wio Terminal.

#### Attività - collegare il sensore di temperatura

Collega il sensore di temperatura.

![Un sensore di temperatura Grove](../../../../../translated_images/it/grove-dht11.07f8eafceee17004.webp)

1. Inserisci un'estremità di un cavo Grove nella presa del sensore di umidità e temperatura. Può essere inserita in un solo verso.

1. Con il Wio Terminal scollegato dal computer o da un'altra fonte di alimentazione, collega l'altra estremità del cavo Grove alla presa Grove sul lato destro del Wio Terminal, guardando lo schermo. È la presa più lontana dal pulsante di accensione.

![Il sensore di temperatura Grove collegato alla presa destra](../../../../../translated_images/it/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programmare il sensore di temperatura

Ora è possibile programmare il Wio Terminal per usare il sensore di temperatura collegato.

### Attività: programmare il sensore di temperatura

Programma il dispositivo.

1. Crea un nuovo progetto Wio Terminal con PlatformIO. Assegna al progetto il nome `temperature-sensor`. Aggiungi del codice nella `setup` funzione per configurare la porta seriale.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per creare un progetto PlatformIO nel progetto 1, lezione 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Aggiungi una dipendenza dalla libreria Seeed Grove Humidity and Temperature al file `platformio.ini` del progetto:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Se necessario, puoi consultare [le istruzioni per aggiungere librerie a un progetto PlatformIO nel progetto 1, lezione 4](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Aggiungi le seguenti `#include` direttive all'inizio del file, sotto quelle già presenti `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Questo importa i file necessari per interagire con il sensore. Il file di intestazione `DHT.h` contiene il codice del sensore, mentre l'aggiunta del file di intestazione `SPI.h` assicura che il codice necessario per comunicare con il sensore venga collegato durante la compilazione dell'app.

1. Prima della`setup` funzione, dichiara il sensore DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Questa istruzione dichiara un'istanza della `DHT` classe che gestisce il sensore **D**igitale **H**umidità e **T**emperatura. È collegato alla porta `D0`, la presa Grove sul lato destro del Wio Terminal. Il secondo parametro indica al codice che il sensore utilizzato è il *DHT11* - la libreria utilizzata supporta anche altre varianti di questo sensore.

1. Nella `setup` funzione, aggiungi il codice per configurare la connessione seriale:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Alla fine della `setup` funzione, dopo l'ultima `delay`, aggiungi una chiamata per avviare il sensore DHT:

    ```cpp
    dht.begin();
    ```

1. Nella `loop` funzione, aggiungi il codice per leggere il sensore e stampare la temperatura sulla porta seriale:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Questo codice dichiara un array vuoto di 2 valori float e lo passa alla chiamata a `readTempAndHumidity` sull'istanza `DHT` . La chiamata riempie l'array con 2 valori: l'umidità viene memorizzata nell'elemento 0 dell'array (ricorda che in C++ gli array hanno indice a partire da 0, quindi l'elemento 0 è il «primo» elemento dell'array), mentre la temperatura viene memorizzata nell'elemento 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Compila e carica il codice sul Wio Terminal.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per creare un progetto PlatformIO nel progetto 1, lezione 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Dopo aver caricato il codice, puoi monitorare la temperatura tramite il monitor seriale:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Puoi trovare questo codice nella cartella [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Il programma per il sensore di temperatura è stato completato!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->