# Afkod GPS-data – virtuel IoT-hardware og Raspberry Pi

I denne del af lektionen afkoder du NMEA-meddelelserne, der læses fra GPS-sensoren af Raspberry Pi eller den virtuelle IoT-enhed, og udtrækker bredde- og længdegraden.

## Afkod GPS-data

Når de rå NMEA-data er læst fra den serielle port, kan de afkodes ved hjælp af et open source-NMEA-bibliotek.

### Opgave – afkod GPS-data

Programmer enheden til at afkode GPS-dataene.

1. Åbn `gps-sensor` app-projektet, hvis det ikke allerede er åbent

1. Installer `pynmea2` Pip-pakken. Denne pakke indeholder kode til afkodning af NMEA-meddelelser.

    ```sh
    pip3 install pynmea2
    ```

1. Tilføj følgende kode til importerne i `app.py` filen for at importere `pynmea2` modulet:

    ```python
    import pynmea2
    ```

1. Erstat indholdet af `print_gps_data` funktionen med følgende:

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

    Denne kode bruger `pynmea2` biblioteket til at fortolke linjen, der læses fra UART-serieporten.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Kør koden. Hvis du bruger en virtuel IoT-enhed, skal du sørge for, at CounterFit-appen kører, og at GPS-dataene sendes.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Du kan finde denne kode i mappen [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) , eller i mappen [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 Dit GPS-sensorprogram med dataafkodning fungerede!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->