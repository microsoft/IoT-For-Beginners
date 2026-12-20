# Dekódovanie údajov GPS – virtuálny hardvér IoT a Raspberry Pi

V tejto časti lekcie dekódujete správy NMEA načítané zo snímača GPS zariadením Raspberry Pi alebo virtuálnym zariadením IoT a získate z nich zemepisnú šírku a dĺžku.

## Dekódovanie údajov GPS

Po načítaní nespracovaných údajov NMEA zo sériového portu ich možno dekódovať pomocou knižnice NMEA s otvoreným zdrojovým kódom.

### Úloha – dekódovanie údajov GPS

Naprogramujte zariadenie tak, aby dekódovalo údaje GPS.

1. Otvorte `gps-sensor` projekt aplikácie, ak ešte nie je otvorený

1. Nainštalujte `pynmea2` balík Pip. Tento balík obsahuje kód na dekódovanie správ NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Do importov v súbore `app.py` pridajte nasledujúci kód, aby ste importovali `pynmea2` modul:

    ```python
    import pynmea2
    ```

1. Nahraďte obsah funkcie `print_gps_data` nasledujúcim kódom:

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

    Tento kód použije `pynmea2` knižnicu na analýzu riadka načítaného zo sériového portu UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Spustite kód. Ak používate virtuálne zariadenie IoT, skontrolujte, či je spustená aplikácia CounterFit a či sa odosielajú údaje GPS.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Tento kód nájdete v priečinku [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) alebo v priečinku [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 Program snímača GPS s dekódovaním údajov funguje správne!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->