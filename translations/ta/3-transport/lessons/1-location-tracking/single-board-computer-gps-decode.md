# GPS தரவைப் பாகுபடுத்து - Virtual IoT Hardware மற்றும் Raspberry Pi

இந்தப் பாடத்தின் இந்தப் பகுதியில், Raspberry Pi அல்லது Virtual IoT Device மூலம் GPS உணரியிலிருந்து வாசிக்கப்பட்ட NMEA செய்திகளைப் பாகுபடுத்தி, அட்சரேகை மற்றும் தீர்க்கரேகையைப் பிரித்தெடுப்பீர்கள்.

## GPS தரவைப் பாகுபடுத்து

தொடர் துறைமுகத்திலிருந்து மூல NMEA தரவு வாசிக்கப்பட்டதும், திறந்த மூல NMEA நூலகத்தைப் பயன்படுத்தி அதை பாகுபடுத்தலாம்.

### பணி - GPS தரவைப் பாகுபடுத்து

GPS தரவைப் பாகுபடுத்தும் வகையில் சாதனத்தை நிரலாக்கவும்.

1. திறக்கவும் `gps-sensor` செயலி திட்டம் ஏற்கனவே திறக்கப்படவில்லை என்றால்

1. நிறுவவும் `pynmea2` Pip தொகுப்பு. இந்தத் தொகுப்பில் NMEA செய்திகளைப் பாகுபடுத்துவதற்கான குறியீடு உள்ளது.

    ```sh
    pip3 install pynmea2
    ```

1. பின்வரும் குறியீட்டை இறக்குமதிகளுக்குச் சேர்க்கவும் `app.py` கோப்பில், பின்வருவதை இறக்குமதி செய்ய `pynmea2` தொகுதி:

    ```python
    import pynmea2
    ```

1. இன் உள்ளடக்கத்தை `print_gps_data` செயல்பாட்டில் பின்வருவனவற்றைக் கொண்டு மாற்றவும்:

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

    இந்தக் குறியீடு `pynmea2` நூலகத்தைப் பயன்படுத்தி UART தொடர் துறைமுகத்திலிருந்து வாசிக்கப்பட்ட வரியைப் பாகுபடுத்தும்.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. குறியீட்டை இயக்கவும். நீங்கள் மெய்நிகர் IoT சாதனத்தைப் பயன்படுத்தினால், CounterFit செயலி இயங்கிக்கொண்டிருப்பதையும் GPS தரவு அனுப்பப்படுவதையும் உறுதிசெய்யவும்.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 இந்தக் குறியீட்டை இங்கே காணலாம் [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) கோப்புறை அல்லது [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) கோப்புறையில்.

😀 தரவைப் பாகுபடுத்தும் உங்கள் GPS உணரி நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->