# Kuchanganua data ya GPS - Vifaa vya Virtual IoT na Raspberry Pi

Katika sehemu hii ya somo, utachanganua ujumbe wa NMEA uliosomwa kutoka kwa kihisi cha GPS na Raspberry Pi au Kifaa cha Virtual IoT, na kutoa latitudo na longitudo.

## Kuchanganua data ya GPS

Baada ya data ghafi ya NMEA kusomwa kutoka kwenye mlango wa serial, inaweza kuchanganuliwa kwa kutumia maktaba huria ya NMEA.

### Kazi - kuchanganua data ya GPS

Panga kifaa kuchanganua data ya GPS.

1. Fungua `gps-sensor` mradi wa programu ikiwa bado haujafunguliwa

1. Sakinisha `pynmea2` kifurushi cha Pip. Kifurushi hiki kina msimbo wa kuchanganua ujumbe wa NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Ongeza msimbo ufuatao kwenye maagizo ya import katika faili ya `app.py` ili kuingiza `pynmea2` moduli:

    ```python
    import pynmea2
    ```

1. Badilisha yaliyomo ndani ya `print_gps_data` kazi kwa yafuatayo:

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

    Msimbo huu utatumia maktaba ya `pynmea2` kuchanganua mstari uliosomwa kutoka kwenye mlango wa serial wa UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Endesha msimbo. Ikiwa unatumia kifaa cha Virtual IoT, hakikisha programu ya CounterFit inaendeshwa na data ya GPS inatumwa.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Unaweza kupata msimbo huu katika folda ya [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) folda, au katika folda ya [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) folda.

😀 Programu yako ya kihisi cha GPS yenye uchanganuzi wa data imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->