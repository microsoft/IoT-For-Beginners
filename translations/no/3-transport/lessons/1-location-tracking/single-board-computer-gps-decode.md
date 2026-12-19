# Dekode GPS-data – virtuell IoT-maskinvare og Raspberry Pi

I denne delen av leksjonen skal du dekode NMEA-meldingene som Raspberry Pi eller den virtuelle IoT-enheten leser fra GPS-sensoren, og hente ut breddegrad og lengdegrad.

## Dekode GPS-data

Når rå NMEA-data er lest fra serieporten, kan de dekodes ved hjelp av et NMEA-bibliotek med åpen kildekode.

### Oppgave – dekode GPS-data

Programmer enheten til å dekode GPS-dataene.

1. Åpne `gps-sensor` app-prosjektet hvis det ikke allerede er åpent

1. Installer `pynmea2` Pip-pakken. Denne pakken inneholder kode for dekoding av NMEA-meldinger.

    ```sh
    pip3 install pynmea2
    ```

1. Legg til følgende kode i importene i `app.py` filen for å importere `pynmea2` modulen:

    ```python
    import pynmea2
    ```

1. Erstatt innholdet i `print_gps_data` funksjonen med følgende:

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

    Denne koden bruker `pynmea2` biblioteket til å analysere linjen som ble lest fra UART-serieporten.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Kjør koden. Hvis du bruker en virtuell IoT-enhet, må du sørge for at CounterFit-appen kjører, og at GPS-dataene sendes.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Du finner denne koden i [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) mappen, eller i mappen [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 GPS-sensorprogrammet ditt dekodet dataene som det skulle!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->