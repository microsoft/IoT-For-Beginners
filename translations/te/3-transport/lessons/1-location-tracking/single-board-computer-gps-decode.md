# GPS డేటాను డీకోడ్ చేయండి - వర్చువల్ IoT హార్డ్‌వేర్ మరియు Raspberry Pi

ఈ పాఠంలోని ఈ భాగంలో, Raspberry Pi లేదా వర్చువల్ IoT పరికరం GPS సెన్సర్ నుంచి చదివిన NMEA సందేశాలను డీకోడ్ చేసి, అక్షాంశం మరియు రేఖాంశాన్ని వెలికితీస్తారు.

## GPS డేటాను డీకోడ్ చేయండి

సీరియల్ పోర్ట్ నుంచి ముడి NMEA డేటాను చదివిన తర్వాత, ఓపెన్ సోర్స్ NMEA లైబ్రరీని ఉపయోగించి దాన్ని డీకోడ్ చేయవచ్చు.

### పని - GPS డేటాను డీకోడ్ చేయండి

GPS డేటాను డీకోడ్ చేసేలా పరికరానికి ప్రోగ్రామ్ రాయండి.

1. ఈ `gps-sensor` యాప్ ప్రాజెక్ట్ ఇప్పటికే తెరిచి లేకపోతే దాన్ని తెరవండి

1. ఈ `pynmea2` ప్యాకేజీని ఇన్‌స్టాల్ చేయండి. ఈ ప్యాకేజీలో NMEA సందేశాలను డీకోడ్ చేసే కోడ్ ఉంది.

    ```sh
    pip3 install pynmea2
    ```

1. క్రింది కోడ్‌ను `app.py` ఫైల్‌లోని imports విభాగానికి జోడించి `pynmea2` మాడ్యూల్‌ను దిగుమతి చేయండి:

    ```python
    import pynmea2
    ```

1. ఈ `print_gps_data` ఫంక్షన్‌లోని విషయాలను క్రింది కోడ్‌తో భర్తీ చేయండి:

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

    ఈ కోడ్ UART సీరియల్ పోర్ట్ నుంచి చదివిన లైన్‌ను విశ్లేషించడానికి `pynmea2` లైబ్రరీని ఉపయోగిస్తుంది.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. కోడ్‌ను నడపండి. మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తుంటే, CounterFit యాప్ నడుస్తోందని, GPS డేటా పంపబడుతోందని నిర్ధారించుకోండి.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 ఈ కోడ్‌ను [code-gps-decode/ఫోల్డర్‌లో కనుగొనవచ్చు, లేదా](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) ఫోల్డర్‌లోని [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 డేటా డీకోడింగ్‌తో కూడిన మీ GPS సెన్సర్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->