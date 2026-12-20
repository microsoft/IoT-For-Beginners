# GPS-datan purkaminen – virtuaalinen IoT-laitteisto ja Raspberry Pi

Tässä oppitunnin osassa purat Raspberry Pi:n tai virtuaalisen IoT-laitteen GPS-anturista lukemat NMEA-viestit ja poimit niistä leveys- ja pituusasteet.

## GPS-datan purkaminen

Kun raakamuotoinen NMEA-data on luettu sarjaportista, se voidaan purkaa avoimen lähdekoodin NMEA-kirjaston avulla.

### Tehtävä – GPS-datan purkaminen

Ohjelmoi laite purkamaan GPS-data.

1. Avaa `gps-sensor` sovellusprojekti, jos se ei ole jo avoinna

1. Asenna `pynmea2` Pip-paketti. Tämä paketti sisältää koodin NMEA-viestien purkamiseen.

    ```sh
    pip3 install pynmea2
    ```

1. Lisää seuraava koodi tiedoston `app.py` import-lauseisiin, jotta voit tuoda `pynmea2` moduulin:

    ```python
    import pynmea2
    ```

1. Korvaa `print_gps_data` funktion sisältö seuraavalla:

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

    Tämä koodi käyttää `pynmea2` kirjastoa UART-sarjaportista luetun rivin jäsentämiseen.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Suorita koodi. Jos käytät virtuaalista IoT-laitetta, varmista, että CounterFit-sovellus on käynnissä ja GPS-dataa lähetetään.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Löydät tämän koodin [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) kansiosta tai [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) kansiosta.

😀 GPS-sensoriohjelmasi, joka purkaa dataa, toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->