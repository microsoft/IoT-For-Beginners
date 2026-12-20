# Leggere i dati GPS - Wio Terminal

In questa parte della lezione aggiungerai un sensore GPS al tuo Wio Terminal e ne leggerai i valori.

## Hardware

Il Wio Terminal necessita di un sensore GPS.

Il sensore che userai è un [sensore Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Questo sensore può connettersi a più sistemi GPS per ottenere rapidamente una posizione precisa. Il sensore è composto da 2 parti: l'elettronica principale del sensore e un'antenna esterna collegata tramite un filo sottile, che capta le onde radio dei satelliti.

È un sensore UART, quindi invia i dati GPS tramite UART.

### Collegare il sensore GPS

Il sensore GPS Grove può essere collegato al Wio Terminal.

#### Attività - collegare il sensore GPS

Collega il sensore GPS.

![Un sensore GPS Grove](../../../../../translated_images/it/grove-gps-sensor.247943bf69b03f0d.webp)

1. Inserisci un'estremità di un cavo Grove nella presa del sensore GPS. Può essere inserita in un solo verso.

1. Con il Wio Terminal scollegato dal computer o da un'altra fonte di alimentazione, collega l'altra estremità del cavo Grove alla presa Grove sul lato sinistro del Wio Terminal, guardando lo schermo. È la presa più vicina al pulsante di accensione.

    ![Il sensore GPS Grove collegato alla presa di sinistra](../../../../../translated_images/it/wio-gps-sensor.19fd52b81ce58095.webp)

1. Posiziona il sensore GPS in modo che l'antenna collegata abbia una visuale libera del cielo, idealmente vicino a una finestra aperta o all'esterno. Il segnale sarà più nitido se nulla ostacola l'antenna.

1. Ora puoi collegare il Wio Terminal al computer.

1. Il sensore GPS ha 2 LED: un LED blu che lampeggia quando vengono trasmessi dati e un LED verde che lampeggia ogni secondo quando riceve dati dai satelliti. Assicurati che il LED blu lampeggi quando accendi il Wio Terminal. Dopo alcuni minuti il LED verde lampeggerà; in caso contrario, potrebbe essere necessario riposizionare l'antenna.

## Programmare il sensore GPS

Ora è possibile programmare il Wio Terminal per utilizzare il sensore GPS collegato.

### Attività - programmare il sensore GPS

Programma il dispositivo.

1. Crea un nuovo progetto Wio Terminal con PlatformIO. Chiama questo progetto `gps-sensor`. Aggiungi il codice nella `setup` funzione per configurare la porta seriale.

1. Aggiungi la seguente direttiva include all'inizio del `main.cpp` file. Questa include un file header con funzioni per configurare la porta Grove di sinistra per UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Qui sotto, aggiungi la seguente riga di codice per dichiarare una connessione seriale alla porta UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Devi aggiungere del codice per reindirizzare alcuni gestori interni dei segnali a questa porta seriale. Aggiungi il seguente codice sotto la `Serial3` dichiarazione:

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. Nella `setup` funzione sotto, dove la `Serial` porta è configurata, configura la porta seriale UART con il seguente codice:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Sotto questo codice, nella `setup` funzione, aggiungi il seguente codice per collegare il pin Grove alla porta seriale:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Aggiungi la seguente funzione prima della `loop` funzione per inviare i dati GPS al monitor seriale:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Nella `loop` funzione, aggiungi il seguente codice per leggere dalla porta seriale UART e stampare l'output sul monitor seriale:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Questo codice legge dalla porta seriale UART. La `readStringUntil` funzione legge fino a un carattere terminatore, in questo caso un carattere di nuova riga. In questo modo viene letta un'intera frase NMEA (Le frasi NMEA terminano con un carattere di nuova riga). Finché è possibile leggere dati dalla porta seriale UART, questi vengono letti e inviati al monitor seriale tramite la `printGPSData` funzione. Quando non è più possibile leggere altri dati, la `loop` attende 1 secondo (1.000 ms).

1. Compila e carica il codice sul Wio Terminal.

1. Una volta caricato, puoi monitorare i dati GPS usando il monitor seriale.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 Puoi trovare questo codice nella cartella [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Il programma del sensore GPS è stato eseguito correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->