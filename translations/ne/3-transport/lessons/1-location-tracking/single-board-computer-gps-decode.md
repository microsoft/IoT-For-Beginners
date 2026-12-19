# GPS डेटा डिकोड गर्नुहोस् - Virtual IoT Hardware and Raspberry Pi

यस पाठको यस भागमा, तपाईं Raspberry Pi वा Virtual IoT Device द्वारा GPS सेन्सरबाट पढिएका NMEA सन्देशहरू डिकोड गर्नुहुनेछ र अक्षांश तथा देशान्तर निकाल्नुहुनेछ।

## GPS डेटा डिकोड गर्नुहोस्

सिरियल पोर्टबाट कच्चा NMEA डेटा पढिसकेपछि, खुला स्रोतको NMEA लाइब्रेरी प्रयोग गरेर यसलाई डिकोड गर्न सकिन्छ।

### कार्य - GPS डेटा डिकोड गर्नुहोस्

GPS डेटा डिकोड गर्न उपकरणलाई प्रोग्राम गर्नुहोस्।

1. खोल्नुहोस् `gps-sensor` एप परियोजना, यदि यो पहिले नै खुला छैन भने

1. स्थापना गर्नुहोस् `pynmea2` Pip प्याकेज। यस प्याकेजमा NMEA सन्देशहरू डिकोड गर्ने कोड छ।

    ```sh
    pip3 install pynmea2
    ```

1. आयातहरूमा निम्न कोड थप्नुहोस् `app.py` फाइलमा, आयात गर्न `pynmea2` मोड्युल:

    ```python
    import pynmea2
    ```

1. को सामग्रीलाई निम्नले बदल्नुहोस् `print_gps_data` फलन:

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

    यो कोडले `pynmea2` UART सिरियल पोर्टबाट पढिएको पङ्क्ति विश्लेषण गर्न लाइब्रेरी प्रयोग गर्नेछ।

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. कोड चलाउनुहोस्। यदि तपाईं भर्चुअल IoT उपकरण प्रयोग गर्दै हुनुहुन्छ भने, CounterFit एप चलिरहेको छ र GPS डेटा पठाइँदैछ भनी सुनिश्चित गर्नुहोस्।

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 तपाईंले यो कोड यसमा पाउन सक्नुहुन्छ [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) फोल्डरमा, वा [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) फोल्डरमा।

😀 डेटा डिकोड गर्ने तपाईंको GPS सेन्सर प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->