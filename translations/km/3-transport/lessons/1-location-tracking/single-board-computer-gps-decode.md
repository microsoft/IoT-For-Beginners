# ឌិកូដទិន្នន័យ GPS - ឧបករណ៍ IoT និម្មិត និង Raspberry Pi

ក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងឌិកូដសារអំពី NMEA ដែល Raspberry Pi ឬឧបករណ៍ IoT និម្មិតបានអានពីឧបករណ៍ចាប់សញ្ញា GPS ហើយស្រង់រយៈទទឹង និងរយៈបណ្តោយចេញពីសារ។

## ឌិកូដទិន្នន័យ GPS

បន្ទាប់ពីអានទិន្នន័យ NMEA ដើមពីច្រកសៀរៀលរួចហើយ អាចឌិកូដវាដោយប្រើបណ្ណាល័យ NMEA ប្រភពបើកចំហ។

### កិច្ចការ - ឌិកូដទិន្នន័យ GPS

សរសេរកម្មវិធីឱ្យឧបករណ៍ឌិកូដទិន្នន័យ GPS។

1. បើក `gps-sensor` គម្រោងកម្មវិធី ប្រសិនបើវាមិនទាន់បើកទេ

1. ដំឡើង `pynmea2` កញ្ចប់ Pip។ កញ្ចប់នេះមានកូដសម្រាប់ឌិកូដសារ NMEA។

    ```sh
    pip3 install pynmea2
    ```

1. បន្ថែមកូដខាងក្រោមទៅក្នុងការនាំចូលនៅក្នុងឯកសារ `app.py` ដើម្បីនាំចូលម៉ូឌុល `pynmea2` ៖

    ```python
    import pynmea2
    ```

1. ជំនួសមាតិកានៃ `print_gps_data` មុខងារដោយកូដខាងក្រោម៖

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

    កូដនេះនឹងប្រើបណ្ណាល័យ `pynmea2` ដើម្បីញែកបន្ទាត់ដែលបានអានពីច្រកសៀរៀល UART។

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. ដំណើរការកូដ។ ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត សូមប្រាកដថាកម្មវិធី CounterFit កំពុងដំណើរការ ហើយទិន្នន័យ GPS កំពុងត្រូវបានផ្ញើ។

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុង [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) ថត ឬនៅក្នុងថត [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) ។

😀 កម្មវិធីឧបករណ៍ចាប់សញ្ញា GPS របស់អ្នកដែលមានការឌិកូដទិន្នន័យបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->