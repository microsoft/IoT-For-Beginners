# Decodificare i dati GPS - Wio Terminal

In questa parte della lezione decodificherai i messaggi NMEA letti dal sensore GPS tramite Wio Terminal ed estrarrai latitudine e longitudine.

## Decodificare i dati GPS

Dopo aver letto i dati NMEA grezzi dalla porta seriale, è possibile decodificarli usando una libreria NMEA open source.

### Attività: decodificare i dati GPS

Programma il dispositivo per decodificare i dati GPS.

1. Apri il `gps-sensor` progetto dell'app, se non è già aperto

1. Aggiungi una dipendenza per la libreria [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) libreria nel file `platformio.ini` del progetto. Questa libreria contiene codice per decodificare i dati NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. Nel file `main.cpp`, aggiungi una direttiva include per la libreria TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Sotto la dichiarazione di `Serial3`, dichiara un oggetto TinyGPSPlus per elaborare le frasi NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Modifica il contenuto della `printGPSData` funzione come segue:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    Questo codice legge il carattere successivo dalla porta seriale UART e lo inserisce nel `gps` decoder NMEA. Dopo ogni carattere, controlla se il decoder ha letto una frase valida e poi verifica se ha letto una posizione valida. Se la posizione è valida, la invia al monitor seriale insieme al numero di satelliti che hanno contribuito a determinare questa posizione.

1. Compila il codice e caricalo su Wio Terminal.

1. Una volta caricato, puoi monitorare i dati relativi alla posizione GPS usando il monitor seriale.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Puoi trovare questo codice nella cartella [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) .

😀 Il programma del sensore GPS con decodifica dei dati ha funzionato correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->