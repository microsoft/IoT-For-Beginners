# GPS डेटा डीकोड करा - Virtual IoT हार्डवेअर आणि Raspberry Pi

या धड्याच्या भागात, तुम्ही Raspberry Pi किंवा Virtual IoT Device द्वारे GPS सेन्सरमधून वाचलेले NMEA संदेश डीकोड कराल आणि अक्षांश व रेखांश मिळवाल.

## GPS डेटा डीकोड करा

सिरियल पोर्टमधून कच्चा NMEA डेटा वाचल्यानंतर, ओपन सोर्स NMEA लायब्ररी वापरून तो डीकोड करता येतो.

### कार्य - GPS डेटा डीकोड करा

GPS डेटा डीकोड करण्यासाठी डिव्हाइसला प्रोग्राम करा.

1. उघडा `gps-sensor` ॲप प्रकल्प, तो आधीच उघडलेला नसल्यास

1. स्थापित करा `pynmea2` Pip पॅकेज. या पॅकेजमध्ये NMEA संदेश डीकोड करण्यासाठीचा कोड आहे.

    ```sh
    pip3 install pynmea2
    ```

1. मध्ये imports विभागात पुढील कोड जोडा `app.py` फाइलमध्ये, `pynmea2` मॉड्यूल आयात करण्यासाठी:

    ```python
    import pynmea2
    ```

1. च्या `print_gps_data` फंक्शनची सामग्री पुढील कोडने बदला:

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

    हा कोड `pynmea2` लायब्ररीचा वापर करून UART सिरियल पोर्टवरून वाचलेली ओळ पार्स करेल.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. कोड चालवा. तुम्ही virtual IoT device वापरत असल्यास, CounterFit ॲप चालू आहे आणि GPS डेटा पाठवला जात आहे याची खात्री करा.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 हा कोड तुम्हाला या [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) फोल्डरमध्ये, किंवा या [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) फोल्डरमध्ये मिळेल.

😀 डेटा डीकोडिंगसह तुमचा GPS सेन्सर प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->