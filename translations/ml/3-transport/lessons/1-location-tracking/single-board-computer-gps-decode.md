# GPS ഡാറ്റ ഡീകോഡ് ചെയ്യുക - Virtual IoT Hardware and Raspberry Pi

ഈ പാഠഭാഗത്തിൽ, Raspberry Pi അല്ലെങ്കിൽ Virtual IoT Device GPS സെൻസറിൽ നിന്ന് വായിക്കുന്ന NMEA സന്ദേശങ്ങൾ നിങ്ങൾ ഡീകോഡ് ചെയ്ത് അക്ഷാംശവും രേഖാംശവും വേർതിരിച്ചെടുക്കും.

## GPS ഡാറ്റ ഡീകോഡ് ചെയ്യുക

സീരിയൽ പോർട്ടിൽ നിന്ന് റോ NMEA ഡാറ്റ വായിച്ചുകഴിഞ്ഞാൽ, ഒരു ഓപ്പൺ സോഴ്‌സ് NMEA ലൈബ്രറി ഉപയോഗിച്ച് അത് ഡീകോഡ് ചെയ്യാം.

### ടാസ്‌ക് - GPS ഡാറ്റ ഡീകോഡ് ചെയ്യുക

GPS ഡാറ്റ ഡീകോഡ് ചെയ്യാൻ ഉപകരണം പ്രോഗ്രാം ചെയ്യുക.

1. തുറക്കുക `gps-sensor` ആപ്പ് പ്രോജക്റ്റ് ഇതിനകം തുറന്നിട്ടില്ലെങ്കിൽ

1. ഇൻസ്റ്റാൾ ചെയ്യുക `pynmea2` Pip പാക്കേജ്. NMEA സന്ദേശങ്ങൾ ഡീകോഡ് ചെയ്യുന്നതിനുള്ള കോഡ് ഈ പാക്കേജിലുണ്ട്.

    ```sh
    pip3 install pynmea2
    ```

1. ഇനിപ്പറയുന്ന കോഡ് ഇമ്പോർട്ടുകളിലേക്ക് ചേർക്കുക `app.py` ഫയലിൽ നിന്ന് `pynmea2` മൊഡ്യൂൾ ഇമ്പോർട്ട് ചെയ്യാൻ:

    ```python
    import pynmea2
    ```

1. ഉള്ളടക്കം മാറ്റിസ്ഥാപിക്കുക `print_gps_data` ഫംഗ്ഷനിൽ ഇനിപ്പറയുന്നവ ചേർക്കുക:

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

    ഈ കോഡ് `pynmea2` ലൈബ്രറി ഉപയോഗിച്ച് UART സീരിയൽ പോർട്ടിൽ നിന്ന് വായിച്ച വരി പാഴ്സ് ചെയ്യും.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. കോഡ് പ്രവർത്തിപ്പിക്കുക. നിങ്ങൾ ഒരു വെർച്വൽ IoT ഉപകരണമാണ് ഉപയോഗിക്കുന്നതെങ്കിൽ, CounterFit ആപ്പ് പ്രവർത്തിക്കുന്നുണ്ടെന്നും GPS ഡാറ്റ അയയ്ക്കുന്നുണ്ടെന്നും ഉറപ്പാക്കുക.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 ഈ കോഡ് കണ്ടെത്താനാകുന്നത് [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) ഫോൾഡറിലോ [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) ഫോൾഡറിലോ ആണ്.

😀 ഡാറ്റ ഡീകോഡിംഗോടുകൂടിയ നിങ്ങളുടെ GPS സെൻസർ പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->