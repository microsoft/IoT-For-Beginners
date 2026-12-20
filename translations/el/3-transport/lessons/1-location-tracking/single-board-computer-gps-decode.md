# Αποκωδικοποίηση δεδομένων GPS - Εικονικό υλικό IoT και Raspberry Pi

Σε αυτό το μέρος του μαθήματος, θα αποκωδικοποιήσετε τα μηνύματα NMEA που διαβάζει ο αισθητήρας GPS από το Raspberry Pi ή την εικονική συσκευή IoT και θα εξαγάγετε το γεωγραφικό πλάτος και μήκος.

## Αποκωδικοποίηση δεδομένων GPS

Αφού διαβαστούν τα ανεπεξέργαστα δεδομένα NMEA από τη σειριακή θύρα, μπορούν να αποκωδικοποιηθούν με τη χρήση μιας βιβλιοθήκης NMEA ανοικτού κώδικα.

### Εργασία - αποκωδικοποίηση δεδομένων GPS

Προγραμματίστε τη συσκευή ώστε να αποκωδικοποιεί τα δεδομένα GPS.

1. Ανοίξτε το `gps-sensor` έργο της εφαρμογής, αν δεν είναι ήδη ανοιχτό

1. Εγκαταστήστε το `pynmea2` πακέτο Pip. Αυτό το πακέτο περιέχει κώδικα για την αποκωδικοποίηση μηνυμάτων NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Προσθέστε τον ακόλουθο κώδικα στις εισαγωγές του `app.py` αρχείου, για να εισαγάγετε τη `pynmea2` μονάδα:

    ```python
    import pynmea2
    ```

1. Αντικαταστήστε τα περιεχόμενα της `print_gps_data` συνάρτησης με τα εξής:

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

    Αυτός ο κώδικας θα χρησιμοποιήσει τη `pynmea2` βιβλιοθήκη για να αναλύσει τη γραμμή που διαβάστηκε από τη σειριακή θύρα UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Εκτελέστε τον κώδικα. Αν χρησιμοποιείτε εικονική συσκευή IoT, βεβαιωθείτε ότι η εφαρμογή CounterFit εκτελείται και ότι αποστέλλονται τα δεδομένα GPS.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) ή στον φάκελο [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 Το πρόγραμμα του αισθητήρα GPS με αποκωδικοποίηση δεδομένων λειτούργησε με επιτυχία!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->