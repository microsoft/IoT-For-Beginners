# Dekodiranje GPS podataka – virtualni IoT hardver i Raspberry Pi

U ovom dijelu lekcije dekodirat ćete NMEA poruke koje Raspberry Pi ili virtualni IoT uređaj čitaju s GPS senzora te izdvojiti zemljopisnu širinu i dužinu.

## Dekodiranje GPS podataka

Nakon što se sirovi NMEA podaci pročitaju sa serijskog priključka, mogu se dekodirati pomoću NMEA biblioteke otvorenog koda.

### Zadatak – dekodiranje GPS podataka

Programirajte uređaj da dekodira GPS podatke.

1. Otvorite `gps-sensor` projekt aplikacije ako već nije otvoren

1. Instalirajte `pynmea2` Pip paket. Ovaj paket sadrži kod za dekodiranje NMEA poruka.

    ```sh
    pip3 install pynmea2
    ```

1. Dodajte sljedeći kod među uvoze u `app.py` kako biste uvezli `pynmea2` modul:

    ```python
    import pynmea2
    ```

1. Zamijenite sadržaj funkcije `print_gps_data` sljedećim:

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

    Ovaj će kod koristiti biblioteku `pynmea2` za analizu retka pročitanog s UART serijskog priključka.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Pokrenite kod. Ako upotrebljavate virtualni IoT uređaj, provjerite je li aplikacija CounterFit pokrenuta i šalju li se GPS podaci.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Ovaj kod možete pronaći u mapi [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) ili u mapi [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 Program za GPS senzor s dekodiranjem podataka uspješno je izrađen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->