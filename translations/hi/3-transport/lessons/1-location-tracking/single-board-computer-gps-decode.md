# GPS डेटा डिकोड करें - Virtual IoT Hardware और Raspberry Pi

इस पाठ के इस भाग में, आप Raspberry Pi या Virtual IoT Device द्वारा GPS सेंसर से पढ़े गए NMEA संदेशों को डिकोड करेंगे और अक्षांश तथा देशांतर निकालेंगे।

## GPS डेटा डिकोड करें

सीरियल पोर्ट से कच्चा NMEA डेटा पढ़े जाने के बाद, इसे ओपन सोर्स NMEA लाइब्रेरी का उपयोग करके डिकोड किया जा सकता है।

### कार्य - GPS डेटा डिकोड करें

GPS डेटा डिकोड करने के लिए डिवाइस को प्रोग्राम करें।

1. खोलें `gps-sensor` ऐप प्रोजेक्ट, यदि वह पहले से खुला न हो

1. इंस्टॉल करें `pynmea2` Pip पैकेज। इस पैकेज में NMEA संदेशों को डिकोड करने का कोड है।

    ```sh
    pip3 install pynmea2
    ```

1. आयातों में निम्नलिखित कोड जोड़ें `app.py` फ़ाइल, ताकि आयात किया जा सके `pynmea2` मॉड्यूल:

    ```python
    import pynmea2
    ```

1. की सामग्री को बदलें `print_gps_data` फ़ंक्शन को निम्नलिखित से:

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

    यह कोड UART सीरियल पोर्ट से पढ़ी गई पंक्ति को पार्स करने के लिए `pynmea2` लाइब्रेरी का उपयोग करेगा।

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. कोड चलाएँ। यदि आप वर्चुअल IoT डिवाइस का उपयोग कर रहे हैं, तो सुनिश्चित करें कि CounterFit ऐप चल रहा हो और GPS डेटा भेजा जा रहा हो।

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 आप यह कोड यहाँ पा सकते हैं: [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) फ़ोल्डर, या [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) फ़ोल्डर।

😀 डेटा डिकोडिंग वाला आपका GPS सेंसर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->