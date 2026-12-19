# GPS-gegevens decoderen - Virtuele IoT-hardware en Raspberry Pi

In dit deel van de les decodeer je de NMEA-berichten die door de Raspberry Pi of het virtuele IoT-apparaat van de GPS-sensor zijn gelezen, en haal je de breedtegraad en lengtegraad eruit.

## GPS-gegevens decoderen

Zodra de ruwe NMEA-gegevens van de seriële poort zijn gelezen, kunnen ze worden gedecodeerd met een open source NMEA-bibliotheek.

### Taak - GPS-gegevens decoderen

Programmeer het apparaat om de GPS-gegevens te decoderen.

1. Open het `gps-sensor` app-project als het nog niet is geopend

1. Installeer het `pynmea2` Pip-pakket. Dit pakket bevat code voor het decoderen van NMEA-berichten.

    ```sh
    pip3 install pynmea2
    ```

1. Voeg de volgende code toe aan de imports in het `app.py` bestand om de `pynmea2` module te importeren:

    ```python
    import pynmea2
    ```

1. Vervang de inhoud van de `print_gps_data` functie door het volgende:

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

    Deze code gebruikt de `pynmea2` bibliotheek om de regel te parseren die via de UART-seriële poort is gelezen.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Voer de code uit. Als je een virtueel IoT-apparaat gebruikt, zorg er dan voor dat de CounterFit-app actief is en dat de GPS-gegevens worden verzonden.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Je vindt deze code in de [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) map, of in de [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) map.

😀 Je GPS-sensorprogramma met gegevensdecodering is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->