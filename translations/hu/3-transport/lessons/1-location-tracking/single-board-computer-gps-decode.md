# GPS-adatok dekódolása – Virtuális IoT-hardver és Raspberry Pi

A lecke ezen részében dekódolod a Raspberry Pi vagy a virtuális IoT-eszköz által a GPS-érzékelőről beolvasott NMEA-üzeneteket, és kinyered belőlük a szélességi és hosszúsági koordinátákat.

## GPS-adatok dekódolása

Miután a nyers NMEA-adatokat beolvastad a soros portról, egy nyílt forráskódú NMEA-könyvtárral dekódolhatod őket.

### Feladat – GPS-adatok dekódolása

Programozd be az eszközt a GPS-adatok dekódolására.

1. Nyisd meg a `gps-sensor` alkalmazásprojektet, ha még nincs megnyitva

1. Telepítsd a `pynmea2` Pip-csomagot. Ez a csomag az NMEA-üzenetek dekódolásához szükséges kódot tartalmazza.

    ```sh
    pip3 install pynmea2
    ```

1. Add hozzá a következő kódot az importokhoz a `app.py` fájlban, hogy importáld a(z) `pynmea2` modult:

    ```python
    import pynmea2
    ```

1. Cseréld le a(z) `print_gps_data` függvény tartalmát a következőre:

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

    Ez a kód a `pynmea2` könyvtárat használja a UART soros portról beolvasott sor feldolgozásához.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Futtasd a kódot. Ha virtuális IoT-eszközt használsz, ellenőrizd, hogy fut-e a CounterFit alkalmazás, és érkeznek-e a GPS-adatok.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Ezt a kódot a(z) [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) mappában, vagy a(z) [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) mappában találod.

😀 Sikeresen megírtad a GPS-érzékelő adatdekódolást végző programját!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->