# Dekódování dat GPS – virtuální hardware IoT a Raspberry Pi

V této části lekce dekódujete zprávy NMEA načtené ze senzoru GPS zařízením Raspberry Pi nebo virtuálním zařízením IoT a získáte z nich zeměpisnou šířku a délku.

## Dekódování dat GPS

Jakmile jsou nezpracovaná data NMEA načtena ze sériového portu, lze je dekódovat pomocí open-source knihovny NMEA.

### Úloha – dekódování dat GPS

Naprogramujte zařízení tak, aby dekódovalo data GPS.

1. Otevřete `gps-sensor` projekt aplikace, pokud ještě není otevřený

1. Nainstalujte `pynmea2` balíček Pip. Tento balíček obsahuje kód pro dekódování zpráv NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Přidejte následující kód mezi importy v souboru `app.py` a importujte `pynmea2` modul:

    ```python
    import pynmea2
    ```

1. Nahraďte obsah `print_gps_data` funkce následujícím kódem:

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

    Tento kód použije `pynmea2` knihovnu k analýze řádku načteného ze sériového portu UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Spusťte kód. Pokud používáte virtuální zařízení IoT, zkontrolujte, zda je spuštěná aplikace CounterFit a zda se odesílají data GPS.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Tento kód najdete ve složce [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) složce nebo ve složce [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) složce.

😀 Program senzoru GPS s dekódováním dat funguje správně!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->