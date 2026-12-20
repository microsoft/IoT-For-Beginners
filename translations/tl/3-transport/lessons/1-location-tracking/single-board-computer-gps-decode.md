# I-decode ang datos ng GPS - Virtual IoT Hardware at Raspberry Pi

Sa bahaging ito ng aralin, ide-decode mo ang mga mensaheng NMEA na binasa mula sa sensor ng GPS ng Raspberry Pi o Virtual IoT Device, at kukunin mo ang latitude at longitude.

## I-decode ang datos ng GPS

Kapag nabasa na mula sa serial port ang hilaw na datos ng NMEA, maaari itong i-decode gamit ang isang open source na library ng NMEA.

### Gawain - i-decode ang datos ng GPS

I-program ang device para i-decode ang datos ng GPS.

1. Buksan ang `gps-sensor` proyekto ng app kung hindi pa ito nakabukas

1. I-install ang `pynmea2` Pip package. May code ang package na ito para sa pag-decode ng mga mensaheng NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Idagdag ang sumusunod na code sa mga import sa `app.py` file para i-import ang `pynmea2` module:

    ```python
    import pynmea2
    ```

1. Palitan ang nilalaman ng `print_gps_data` function ng sumusunod:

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

    Gagamitin ng code na ito ang `pynmea2` library para i-parse ang linyang binasa mula sa UART serial port.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Patakbuhin ang code. Kung gumagamit ka ng virtual IoT device, tiyaking tumatakbo ang CounterFit app at ipinapadala ang datos ng GPS.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Makikita mo ang code na ito sa [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) folder, o sa [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) folder.

😀 Tagumpay ang programa mo para sa sensor ng GPS na may pag-decode ng datos!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->