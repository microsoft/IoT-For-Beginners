# GPS-andmete dekodeerimine – virtuaalne IoT-riistvara ja Raspberry Pi

Selles tunni osas dekodeerid Raspberry Pi või virtuaalse IoT-seadme GPS-andurilt loetud NMEA-sõnumid ning eraldad neist laius- ja pikkuskraadi.

## GPS-andmete dekodeerimine

Kui töötlemata NMEA-andmed on jadapordist loetud, saab neid dekodeerida avatud lähtekoodiga NMEA-teegi abil.

### Ülesanne – GPS-andmete dekodeerimine

Programmi seade GPS-andmeid dekodeerima.

1. Ava `gps-sensor` rakenduse projekt, kui see pole veel avatud

1. Paigalda `pynmea2` Pip-pakett. See pakett sisaldab NMEA-sõnumite dekodeerimise koodi.

    ```sh
    pip3 install pynmea2
    ```

1. Lisa järgmine kood faili `app.py` impordilausete juurde, et importida `pynmea2` moodul:

    ```python
    import pynmea2
    ```

1. Asenda `print_gps_data` funktsiooni sisu järgmisega:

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

    See kood kasutab `pynmea2` teeki UART-jadapordist loetud rea parsimiseks.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Käivita kood. Kui kasutad virtuaalset IoT-seadet, veendu, et CounterFiti rakendus töötab ja GPS-andmeid saadetakse.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Selle koodi leiad kaustast [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) kaustast või [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) kaustast.

😀 Sinu GPS-anduri programm koos andmete dekodeerimisega töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->