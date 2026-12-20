# GPS ਡਾਟਾ ਡੀਕੋਡ ਕਰੋ - Virtual IoT Hardware ਅਤੇ Raspberry Pi

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ Raspberry Pi ਜਾਂ Virtual IoT Device ਵੱਲੋਂ GPS ਸੈਂਸਰ ਤੋਂ ਪੜ੍ਹੇ NMEA ਸੁਨੇਹਿਆਂ ਨੂੰ ਡੀਕੋਡ ਕਰੋਗੇ ਅਤੇ ਅਕਸ਼ਾਂਸ਼ ਤੇ ਦੇਸ਼ਾਂਤਰ ਕੱਢੋਗੇ।

## GPS ਡਾਟਾ ਡੀਕੋਡ ਕਰੋ

ਸੀਰੀਅਲ ਪੋਰਟ ਤੋਂ ਕੱਚਾ NMEA ਡਾਟਾ ਪੜ੍ਹ ਲੈਣ ਤੋਂ ਬਾਅਦ, ਇਸਨੂੰ ਓਪਨ-ਸੋਰਸ NMEA ਲਾਇਬ੍ਰੇਰੀ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਡੀਕੋਡ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

### ਕੰਮ - GPS ਡਾਟਾ ਡੀਕੋਡ ਕਰੋ

GPS ਡਾਟਾ ਡੀਕੋਡ ਕਰਨ ਲਈ ਡਿਵਾਈਸ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ।

1. ਖੋਲ੍ਹੋ `gps-sensor` ਐਪ ਪ੍ਰੋਜੈਕਟ, ਜੇ ਇਹ ਪਹਿਲਾਂ ਤੋਂ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ

1. ਇੰਸਟਾਲ ਕਰੋ `pynmea2` Pip ਪੈਕੇਜ। ਇਸ ਪੈਕੇਜ ਵਿੱਚ NMEA ਸੁਨੇਹਿਆਂ ਨੂੰ ਡੀਕੋਡ ਕਰਨ ਲਈ ਕੋਡ ਹੈ।

    ```sh
    pip3 install pynmea2
    ```

1. ਇੰਪੋਰਟਾਂ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ `app.py` ਫਾਈਲ ਵਿੱਚ, ਤਾਂ ਜੋ `pynmea2` ਮੋਡੀਊਲ ਇੰਪੋਰਟ ਹੋਵੇ:

    ```python
    import pynmea2
    ```

1. ਦੀ ਸਮੱਗਰੀ ਬਦਲੋ `print_gps_data` ਫੰਕਸ਼ਨ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਨਾਲ:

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

    ਇਹ ਕੋਡ `pynmea2` ਲਾਇਬ੍ਰੇਰੀ ਦੀ ਵਰਤੋਂ UART ਸੀਰੀਅਲ ਪੋਰਟ ਤੋਂ ਪੜ੍ਹੀ ਗਈ ਲਾਈਨ ਨੂੰ ਪਾਰਸ ਕਰਨ ਲਈ ਕਰੇਗਾ।

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. ਕੋਡ ਚਲਾਓ। ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ CounterFit ਐਪ ਚੱਲ ਰਹੀ ਹੈ ਅਤੇ GPS ਡਾਟਾ ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ।

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) ਫੋਲਡਰ ਵਿੱਚ, ਜਾਂ [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) ਫੋਲਡਰ ਵਿੱਚ।

😀 ਡਾਟਾ ਡੀਕੋਡ ਕਰਨ ਵਾਲਾ ਤੁਹਾਡਾ GPS ਸੈਂਸਰ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->