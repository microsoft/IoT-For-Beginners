# GPS-Daten decodieren – virtuelle IoT-Hardware und Raspberry Pi

In diesem Teil der Lektion decodieren Sie die NMEA-Nachrichten, die der Raspberry Pi oder das virtuelle IoT-Gerät vom GPS-Sensor ausliest, und extrahieren den Breiten- und Längengrad.

## GPS-Daten decodieren

Sobald die rohen NMEA-Daten vom seriellen Port ausgelesen wurden, können sie mithilfe einer Open-Source-NMEA-Bibliothek decodiert werden.

### Aufgabe – GPS-Daten decodieren

Programmieren Sie das Gerät so, dass es die GPS-Daten decodiert.

1. Öffnen Sie das `gps-sensor` App-Projekt, falls es nicht bereits geöffnet ist

1. Installieren Sie das `pynmea2` Pip-Paket. Dieses Paket enthält Code zum Decodieren von NMEA-Nachrichten.

    ```sh
    pip3 install pynmea2
    ```

1. Fügen Sie den folgenden Code in den Importbereich der `app.py` Datei ein, um das `pynmea2` Modul zu importieren:

    ```python
    import pynmea2
    ```

1. Ersetzen Sie den Inhalt der `print_gps_data` Funktion durch Folgendes:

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

    Dieser Code verwendet die `pynmea2` Bibliothek, um die über den seriellen UART-Port gelesene Zeile zu analysieren.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Führen Sie den Code aus. Wenn Sie ein virtuelles IoT-Gerät verwenden, vergewissern Sie sich, dass die CounterFit-App ausgeführt wird und die GPS-Daten gesendet werden.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Diesen Code finden Sie im [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) Ordner oder im [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) Ordner.

😀 Ihr GPS-Sensorprogramm mit Daten-Decodierung war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->