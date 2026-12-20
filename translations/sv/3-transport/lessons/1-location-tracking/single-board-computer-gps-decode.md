# Avkoda GPS-data – virtuell IoT-maskinvara och Raspberry Pi

I den här delen av lektionen avkodar du NMEA-meddelandena som lästs från GPS-sensorn av Raspberry Pi eller den virtuella IoT-enheten och hämtar latitud och longitud.

## Avkoda GPS-data

När råa NMEA-data har lästs från serieporten kan de avkodas med hjälp av ett NMEA-bibliotek med öppen källkod.

### Uppgift – avkoda GPS-data

Programmera enheten så att den avkodar GPS-data.

1. Öppna `gps-sensor` app-projektet om det inte redan är öppet

1. Installera `pynmea2` Pip-paketet. Det här paketet innehåller kod för att avkoda NMEA-meddelanden.

    ```sh
    pip3 install pynmea2
    ```

1. Lägg till följande kod bland importer i `app.py` filen för att importera `pynmea2` modulen:

    ```python
    import pynmea2
    ```

1. Ersätt innehållet i `print_gps_data` funktionen med följande:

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

    Den här koden använder `pynmea2` biblioteket för att tolka raden som lästs från UART-serieporten.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Kör koden. Om du använder en virtuell IoT-enhet ska du se till att CounterFit-appen körs och att GPS-data skickas.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Du hittar den här koden i [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) mappen eller i [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) mappen.

😀 Ditt GPS-sensorprogram med dataavkodning fungerade!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->