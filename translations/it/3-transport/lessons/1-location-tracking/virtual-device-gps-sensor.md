# Leggere i dati GPS - Hardware IoT virtuale

In questa parte della lezione aggiungerai un sensore GPS al tuo dispositivo IoT virtuale e ne leggerai i valori.

## Hardware virtuale

Il dispositivo IoT virtuale userà un sensore GPS simulato, accessibile tramite UART attraverso una porta seriale.

Un sensore GPS fisico è dotato di un’antenna che capta le onde radio dei satelliti GPS e converte i segnali GPS in dati GPS. La versione virtuale simula questo funzionamento consentendoti di impostare una latitudine e una longitudine, inviare frasi NMEA grezze oppure caricare un file GPX con più posizioni, che possono essere restituite in sequenza.

> 🎓 Le frasi NMEA verranno trattate più avanti in questa lezione

### Aggiungere il sensore a CounterFit

Per usare un sensore GPS virtuale, devi aggiungerne uno all’app CounterFit

#### Attività - aggiungere il sensore a CounterFit

Aggiungi il sensore GPS all’app CounterFit.

1. Crea una nuova app Python sul tuo computer in una cartella chiamata `gps-sensor` con un solo file chiamato `app.py` e un ambiente virtuale Python, quindi aggiungi i pacchetti pip di CounterFit.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per creare e configurare un progetto Python CounterFit nella lezione 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installa un pacchetto Pip aggiuntivo per installare uno shim di CounterFit in grado di comunicare con i sensori basati su UART tramite una connessione seriale. Assicurati di installarlo da un terminale con l’ambiente virtuale attivato.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Assicurati che l’app Web CounterFit sia in esecuzione

1. Crea un sensore GPS:

    1. Nella casella *Crea sensore* del riquadro *Sensori* apri il menu a discesa della casella *Tipo di sensore* e seleziona *UART GPS*.

    1. Lascia *Porta* impostato su */dev/ttyAMA0*

    1. Seleziona il pulsante **Aggiungi** per creare il sensore GPS sulla porta `/dev/ttyAMA0`

    ![Le impostazioni del sensore GPS](../../../../../translated_images/it/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Il sensore GPS verrà creato e apparirà nell’elenco dei sensori.

    ![Il sensore GPS creato](../../../../../translated_images/it/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Programmare il sensore GPS

Ora è possibile programmare il dispositivo IoT virtuale per usare il sensore GPS virtuale.

### Attività - programmare il sensore GPS

Programma l’app del sensore GPS.

1. Assicurati che l’app `gps-sensor` sia aperta in VS Code

1. Apri il file `app.py` file

1. Aggiungi il codice seguente all’inizio di `app.py` per collegare l’app a CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Aggiungi il codice seguente qui sotto per importare alcune librerie necessarie, inclusa quella per la porta seriale di CounterFit:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Questo codice importa il modulo `serial` dal pacchetto `counterfit_shims_serial` Pip. Poi si connette alla porta seriale `/dev/ttyAMA0` : questo è l’indirizzo della porta seriale usata dal sensore GPS virtuale per la sua porta UART.

1. Aggiungi il codice seguente qui sotto per leggere dalla porta seriale e stampare i valori nella console:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Viene definita una funzione chiamata `print_gps_data` che stampa nella console la riga ricevuta come argomento.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Esegui questo codice, assicurandoti di usare un terminale diverso da quello in cui è in esecuzione l’app CounterFit, in modo che l’app CounterFit rimanga attiva.

1. Nell’app CounterFit, modifica il valore del sensore GPS. Puoi farlo in uno dei seguenti modi:

    * Imposta **Origine** su `Lat/Lon`e specifica una latitudine, una longitudine e il numero di satelliti usati per ottenere il fix GPS. Questo valore verrà inviato una sola volta, quindi seleziona la casella **Ripeti** per ripetere l’invio dei dati ogni secondo.

      ![Il sensore GPS con latitudine e longitudine selezionate](../../../../../translated_images/it/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Imposta **Origine** su `NMEA` e aggiungi alcune frasi NMEA nella casella di testo. Verranno inviati tutti questi valori, con un ritardo di 1 secondo prima che possa essere letta ogni nuova frase GGA di (fix di posizione) .

      ![Il sensore GPS con le frasi NMEA impostate](../../../../../translated_images/it/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Puoi usare uno strumento come [nmeagen.org](https://www.nmeagen.org) per generare queste frasi disegnando su una mappa. Questi valori verranno inviati una sola volta, quindi seleziona la casella **Ripeti** per ripetere l’invio dei dati un secondo dopo che sono stati tutti trasmessi.

    * Imposta **Origine** su file GPX e carica un file GPX con posizioni del percorso. Puoi scaricare file GPX da diversi siti popolari di mappe ed escursionismo, come [AllTrails](https://www.alltrails.com/). Questi file contengono più posizioni GPS lungo un percorso e il sensore GPS restituirà ogni nuova posizione a intervalli di 1 secondo.

      ![Il sensore GPS con un file GPX impostato](../../../../../translated_images/it/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Questi valori verranno inviati una sola volta, quindi seleziona la casella **Ripeti** per ripetere l’invio dei dati un secondo dopo che sono stati tutti trasmessi.

    Dopo aver configurato le impostazioni GPS, seleziona il pulsante **Imposta** per applicare questi valori al sensore.

1. Vedrai l’output grezzo del sensore GPS, simile al seguente:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Puoi trovare questo codice nella cartella [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Il programma del sensore GPS è stato eseguito correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->