# GPS duomenų dekodavimas – virtualioji IoT aparatinė įranga ir Raspberry Pi

Šioje pamokos dalyje iškoduosite NMEA pranešimus, kuriuos GPS jutiklis siunčia Raspberry Pi arba virtualiajam IoT įrenginiui, ir ištrauksite platumos bei ilgumos koordinates.

## GPS duomenų dekodavimas

Nuskaičius neapdorotus NMEA duomenis iš nuosekliojo prievado, juos galima iškoduoti naudojant atvirojo kodo NMEA biblioteką.

### Užduotis – iškoduoti GPS duomenis

Suprogramuokite įrenginį taip, kad jis iškoduotų GPS duomenis.

1. Atidarykite `gps-sensor` programos projektą, jei jis dar neatidarytas

1. Įdiekite `pynmea2` Pip paketą. Šiame pakete yra kodas, skirtas NMEA pranešimams dekoduoti.

    ```sh
    pip3 install pynmea2
    ```

1. Pridėkite toliau pateiktą kodą prie `app.py` failo importų, kad importuotumėte `pynmea2` modulį:

    ```python
    import pynmea2
    ```

1. Pakeiskite `print_gps_data` funkcijos turinį šiuo kodu:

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

    Šis kodas naudos `pynmea2` biblioteką UART nuosekliojo prievado nuskaitytai eilutei analizuoti.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Paleiskite kodą. Jei naudojate virtualųjį IoT įrenginį, įsitikinkite, kad veikia CounterFit programa ir siunčiami GPS duomenys.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Šį kodą rasite [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) aplanke arba [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) aplanke.

😀 Jūsų GPS jutiklio programa su duomenų dekodavimu sėkmingai veikia!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->