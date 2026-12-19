# Decode GPS data - Virtual IoT Hardware and Raspberry Pi

For this part of the lesson, you go decode the NMEA messages wey Raspberry Pi or Virtual IoT Device read from the GPS sensor, and extract the latitude and longitude.

## Decode GPS data

Once e don read the raw NMEA data from the serial port, you fit decode am with open source NMEA library.

### Task - decode GPS data

Program the device make e decode the GPS data.

1. Open the `gps-sensor` app project if e never open already

1. Install the `pynmea2` Pip package. This package get code wey dey decode NMEA messages.

    ```sh
    pip3 install pynmea2
    ```

1. Add this code to the imports inside the `app.py` file to import the `pynmea2` module:

    ```python
    import pynmea2
    ```

1. Replace wetin dey inside the `print_gps_data` function with this:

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

    This code go use the `pynmea2` library to parse the line wey e read from the UART serial port.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Run the code. If you dey use virtual IoT device, make sure say the CounterFit app dey run and dem dey send the GPS data.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 You fit find this code inside the [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) folder, or inside the [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) folder.

😀 Your GPS sensor program don decode data successfully!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->