# GPS ڈیٹا ڈی کوڈ کریں - ورچوئل IoT ہارڈویئر اور Raspberry Pi

اس سبق کے اس حصے میں، آپ Raspberry Pi یا ورچوئل IoT ڈیوائس کے GPS سینسر سے پڑھے گئے NMEA پیغامات کو ڈی کوڈ کریں گے اور عرض بلد اور طول بلد حاصل کریں گے۔

## GPS ڈیٹا ڈی کوڈ کریں

سیریل پورٹ سے خام NMEA ڈیٹا پڑھ لینے کے بعد، اسے اوپن سورس NMEA لائبریری کے ذریعے ڈی کوڈ کیا جا سکتا ہے۔

### کام - GPS ڈیٹا ڈی کوڈ کریں

ڈیوائس کو GPS ڈیٹا ڈی کوڈ کرنے کے لیے پروگرام کریں۔

1. کھولیں `gps-sensor` ایپ پروجیکٹ، اگر یہ پہلے سے کھلا نہ ہو

1. انسٹال کریں `pynmea2` Pip پیکیج۔ اس پیکیج میں NMEA پیغامات ڈی کوڈ کرنے کا کوڈ موجود ہے۔

    ```sh
    pip3 install pynmea2
    ```

1. درج ذیل کو imports میں شامل کریں `app.py` فائل میں، تاکہ `pynmea2` ماڈیول درآمد ہو:

    ```python
    import pynmea2
    ```

1. کے مواد کی جگہ یہ کوڈ رکھیں `print_gps_data` فنکشن میں درج ذیل کوڈ:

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

    یہ کوڈ `pynmea2` لائبریری استعمال کرکے UART سیریل پورٹ سے پڑھی گئی سطر کو پارس کرے گا۔

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. کوڈ چلائیں۔ اگر آپ ورچوئل IoT ڈیوائس استعمال کر رہے ہیں، تو یقینی بنائیں کہ CounterFit ایپ چل رہی ہے اور GPS ڈیٹا بھیجا جا رہا ہے۔

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 آپ یہ کوڈ اس [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) فولڈر میں، یا اس [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) فولڈر میں تلاش کر سکتے ہیں۔

😀 ڈیٹا ڈی کوڈ کرنے والا آپ کا GPS سینسر پروگرام کامیابی سے چل گیا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->