# Decodifica dei dati GPS - Hardware IoT virtuale e Raspberry Pi

In questa parte della lezione decodificherai i messaggi NMEA letti dal sensore GPS dal Raspberry Pi o dal dispositivo IoT virtuale ed estrarrai latitudine e longitudine.

## Decodifica dei dati GPS

Una volta letti i dati NMEA grezzi dalla porta seriale, è possibile decodificarli utilizzando una libreria NMEA open source.

### Attività - decodificare i dati GPS

Programma il dispositivo per decodificare i dati GPS.

1. Apri il `gps-sensor` progetto dell'app se non è già aperto

1. Installa il `pynmea2` pacchetto Pip. Questo pacchetto contiene codice per decodificare i messaggi NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Aggiungi il seguente codice alle istruzioni di importazione nel `app.py` file per importare il `pynmea2` modulo:

    ```python
    import pynmea2
    ```

1. Sostituisci il contenuto della `print_gps_data` funzione con quanto segue:

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    Questo codice utilizzerà la `pynmea2` libreria per analizzare la riga letta dalla porta seriale UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Esegui il codice. Se utilizzi un dispositivo IoT virtuale, assicurati che l'app CounterFit sia in esecuzione e che i dati GPS vengano inviati.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Puoi trovare questo codice nella [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) cartella, oppure nella [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) cartella.

😀 Il programma del sensore GPS con decodifica dei dati è stato completato correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->