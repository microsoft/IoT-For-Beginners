# निकटता पत्ता लगाउनुहोस् - Raspberry Pi

यस पाठको यस भागमा, तपाईं Raspberry Pi मा निकटता सेन्सर थप्नुहुनेछ र त्यसबाट दूरी पढ्नुहुनेछ।

## हार्डवेयर

Raspberry Pi लाई निकटता सेन्सर चाहिन्छ।

तपाईंले प्रयोग गर्ने सेन्सर [Grove Time of Flight distance sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)हो। यो सेन्सरले दूरी पत्ता लगाउन लेजर रेन्जिङ मोड्युल प्रयोग गर्छ। यसको दायरा १० मिमीदेखि २००० मिमीसम्म हुन्छ (१ सेमी - २ मिटर)र यसले त्यो दायराभित्रका मानहरू निकै शुद्धताका साथ देखाउँछ। १००० मिमिभन्दा बढी दूरीलाई ८१०९ मिमिका रूपमा देखाइन्छ।

लेजर रेन्जफाइन्डर सेन्सरको पछाडिपट्टि, Grove सकेटको विपरीत दिशामा छ।

यो I<sup>2</sup>C सेन्सर हो।

### time of flight सेन्सर जडान गर्नुहोस्

Grove time of flight सेन्सर Raspberry Pi मा जडान गर्न सकिन्छ।

#### कार्य - time of flight सेन्सर जडान गर्नुहोस्

time of flight सेन्सर जडान गर्नुहोस्।

![Grove time of flight सेन्सर](../../../../../translated_images/ne/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove केबलको एउटा छेउ time of flight सेन्सरको सकेटमा हाल्नुहोस्। यो एकै दिशामा मात्र पस्छ।

1. Raspberry Pi बन्द गरेर, Grove केबलको अर्को छेउलाई I<sup>2</sup>C लेखिएका सकेटहरूमध्ये एउटामा जडान गर्नुहोस् **I<sup>2</sup>C** जुन Pi मा जोडिएको Grove Base hat मा छन्। यी सकेटहरू तलको पङ्क्तिमा, GPI पिनहरूको विपरीत छेउमा र क्यामेरा केबलको स्लटको छेउमा छन्।

![Grove time of flight सेन्सर I²C सकेटमा जडान गरिएको](../../../../../translated_images/ne/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## time of flight सेन्सर प्रोग्राम गर्नुहोस्

अब जडान गरिएको time of flight सेन्सर प्रयोग गर्न Raspberry Pi लाई प्रोग्राम गर्न सकिन्छ।

### कार्य - time of flight सेन्सर प्रोग्राम गर्नुहोस्

यन्त्र प्रोग्राम गर्नुहोस्।

1. Pi लाई पावर दिनुहोस् र बुट हुन पर्खनुहोस्।

1. खोल्नुहोस् `fruit-quality-detector` VS Code मा कोड, Pi मै वा Remote SSH extension मार्फत जडान गरेर।

1. rpi-vl53l0x Pip प्याकेज स्थापना गर्नुहोस्। यो VL53L0X time-of-flight दूरी सेन्सरसँग काम गर्ने Python प्याकेज हो। यसलाई यो pip आदेश प्रयोग गरेर स्थापना गर्नुहोस्

    ```sh
    pip install rpi-vl53l0x
    ```

1. यस परियोजनामा नयाँ फाइल सिर्जना गर्नुहोस्, जसको नाम `distance-sensor.py`.

    > 💁 धेरै IoT यन्त्रहरूको नक्कल गर्ने सजिलो तरिका भनेको प्रत्येकलाई फरक Python फाइलमा राखेर एकै समयमा चलाउनु हो।

1. यस फाइलमा निम्न कोड थप्नुहोस्:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    यसले Grove I<sup>2</sup>C बस लाइब्रेरी र Grove time of flight सेन्सरमा रहेको मुख्य सेन्सर हार्डवेयरका लागि सेन्सर लाइब्रेरी आयात गर्छ।

1. यसको तल, सेन्सर प्रयोग गर्न निम्न कोड थप्नुहोस्:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    यो कोडले Grove I<sup>2</sup>C बस प्रयोग गरेर दूरी सेन्सर घोषणा गर्छ, त्यसपछि सेन्सर सुरु गर्छ।

1. अन्त्यमा, दूरी पढ्न अनन्त लूप थप्नुहोस्:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    यो कोडले सेन्सरबाट मान पढ्न तयार नहुन्जेल पर्खन्छ, त्यसपछि त्यसलाई कन्सोलमा प्रिन्ट गर्छ।

1. यो कोड चलाउनुहोस्।

    > 💁 यो फाइलको नाम `distance-sensor.py`! यसलाई Python मार्फत चलाउनुहोस्, `app.py`.

1. तपाईंले कन्सोलमा दूरीका मापनहरू देख्नुहुनेछ। सेन्सरनजिक वस्तुहरू राख्नुहोस् र दूरीको मापन देख्नुहुनेछ:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    रेन्जफाइन्डर सेन्सरको पछाडिपट्टि छ, त्यसैले दूरी मापन गर्दा सही दिशा प्रयोग गर्न नबिर्सनुहोस्।

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ne/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 यो कोड तपाईंले [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 तपाईंको निकटता सेन्सर प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->