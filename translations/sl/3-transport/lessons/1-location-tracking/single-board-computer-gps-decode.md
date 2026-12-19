# Dekodiranje podatkov GPS – navidezna strojna oprema IoT in Raspberry Pi

V tem delu lekcije boste dekodirali sporočila NMEA, ki jih senzor GPS pošlje Raspberry Pi ali navidezni napravi IoT, in izluščili zemljepisno širino in dolžino.

## Dekodiranje podatkov GPS

Ko so neobdelani podatki NMEA prebrani iz serijskih vrat, jih je mogoče dekodirati z odprtokodno knjižnico NMEA.

### Naloga – dekodiranje podatkov GPS

Programirajte napravo za dekodiranje podatkov GPS.

1. Odprite `gps-sensor` projekt aplikacije, če še ni odprt

1. Namestite paket `pynmea2` za Pip. Ta paket vsebuje kodo za dekodiranje sporočil NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Dodajte naslednjo kodo med uvoze v datoteki `app.py` , da uvozite `pynmea2` modul:

    ```python
    import pynmea2
    ```

1. Zamenjajte vsebino `print_gps_data` funkcije z naslednjim:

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

    Ta koda bo uporabila `pynmea2` knjižnico za razčlenitev vrstice, prebrane iz serijskih vrat UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Zaženite kodo. Če uporabljate navidezno napravo IoT, se prepričajte, da se aplikacija CounterFit izvaja in da se pošiljajo podatki GPS.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 To kodo najdete v [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) mapi ali v [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) mapi.

😀 Vaš program za senzor GPS z dekodiranjem podatkov je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->