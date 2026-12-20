# GPS ಡೇಟಾವನ್ನು ಡಿಕೋಡ್ ಮಾಡಿ - ವರ್ಚುವಲ್ IoT ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು Raspberry Pi

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, Raspberry Pi ಅಥವಾ ವರ್ಚುವಲ್ IoT ಸಾಧನವು GPS ಸಂವೇದಕದಿಂದ ಓದಿದ NMEA ಸಂದೇಶಗಳನ್ನು ಡಿಕೋಡ್ ಮಾಡಿ, ಅಕ್ಷಾಂಶ ಮತ್ತು ರೇಖಾಂಶವನ್ನು ಹೊರತೆಗೆಯುವಿರಿ.

## GPS ಡೇಟಾವನ್ನು ಡಿಕೋಡ್ ಮಾಡಿ

ಸೀರಿಯಲ್ ಪೋರ್ಟ್‌ನಿಂದ ಕಚ್ಚಾ NMEA ಡೇಟಾವನ್ನು ಓದಿದ ನಂತರ, ಅದನ್ನು ಓಪನ್ ಸೋರ್ಸ್ NMEA ಲೈಬ್ರರಿಯನ್ನು ಬಳಸಿಕೊಂಡು ಡಿಕೋಡ್ ಮಾಡಬಹುದು.

### ಕಾರ್ಯ - GPS ಡೇಟಾವನ್ನು ಡಿಕೋಡ್ ಮಾಡಿ

GPS ಡೇಟಾವನ್ನು ಡಿಕೋಡ್ ಮಾಡಲು ಸಾಧನವನ್ನು ಪ್ರೋಗ್ರಾಂ ಮಾಡಿ.

1. ತೆರೆಯಿರಿ `gps-sensor` ಅಪ್ಲಿಕೇಶನ್ ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು, ಅದು ಈಗಾಗಲೇ ತೆರೆಯದಿದ್ದರೆ

1. ಸ್ಥಾಪಿಸಿ `pynmea2` Pip ಪ್ಯಾಕೇಜ್. ಈ ಪ್ಯಾಕೇಜ್‌ನಲ್ಲಿ NMEA ಸಂದೇಶಗಳನ್ನು ಡಿಕೋಡ್ ಮಾಡುವ ಕೋಡ್ ಇದೆ.

    ```sh
    pip3 install pynmea2
    ```

1. ಆಮದುಗಳ ವಿಭಾಗಕ್ಕೆ ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಸೇರಿಸಿ `app.py` ಫೈಲ್‌ನಲ್ಲಿ, `pynmea2` ಮಾಡ್ಯೂಲ್ ಅನ್ನು ಆಮದು ಮಾಡಲು:

    ```python
    import pynmea2
    ```

1. ಇದರ ವಿಷಯಗಳನ್ನು ಬದಲಾಯಿಸಿ `print_gps_data` ಫಂಕ್ಷನ್‌ಗೆ ಕೆಳಗಿನ ಕೋಡ್ ಬಳಸಿ:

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

    ಈ ಕೋಡ್ `pynmea2` ಲೈಬ್ರರಿಯನ್ನು ಬಳಸಿಕೊಂಡು UART ಸೀರಿಯಲ್ ಪೋರ್ಟ್‌ನಿಂದ ಓದಿದ ಸಾಲನ್ನು ಪಾರ್ಸ್ ಮಾಡುತ್ತದೆ.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. ಕೋಡ್ ಅನ್ನು ರನ್ ಮಾಡಿ. ನೀವು ವರ್ಚುವಲ್ IoT ಸಾಧನವನ್ನು ಬಳಸುತ್ತಿದ್ದರೆ, CounterFit ಅಪ್ಲಿಕೇಶನ್ ಚಾಲನೆಯಲ್ಲಿದೆ ಮತ್ತು GPS ಡೇಟಾವನ್ನು ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ ಎಂಬುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ನೀವು [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಅಥವಾ [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ಡೇಟಾ ಡಿಕೋಡಿಂಗ್ ಸಹಿತ ನಿಮ್ಮ GPS ಸಂವೇದಕ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->