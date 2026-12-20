# सेन्सर थप्नुहोस् - Wio Terminal

यस पाठको यस भागमा, तपाईं आफ्नो Wio Terminal मा रहेको प्रकाश सेन्सर प्रयोग गर्नुहुनेछ।

## हार्डवेयर

यस पाठका लागि सेन्सर एउटा **प्रकाश सेन्सर** हो, जसले [फोटोडायोड](https://wikipedia.org/wiki/Photodiode) प्रयोग गरेर प्रकाशलाई विद्युतीय सङ्केतमा रूपान्तरण गर्छ। यो एउटा एनालग सेन्सर हो, जसले प्रकाशको सापेक्षिक मात्रा जनाउने ० देखि १,०२३ सम्मको पूर्णाङ्क मान पठाउँछ। यो मान [लक्स](https://wikipedia.org/wiki/Lux).

जस्ता कुनै पनि मानक मापन एकाइसँग मेल खाँदैन। प्रकाश सेन्सर Wio Terminal भित्र जडित छ र पछाडिको पारदर्शी प्लास्टिकको झ्यालबाट देखिन्छ।

![Wio Terminal को पछाडिपट्टिको प्रकाश सेन्सर](../../../../../translated_images/ne/wio-light-sensor.b1f529f3c95f5165.webp)

## प्रकाश सेन्सर प्रोग्राम गर्नुहोस्

अब यन्त्रलाई भित्रै जडित प्रकाश सेन्सर प्रयोग गर्ने गरी प्रोग्राम गर्न सकिन्छ।

### कार्य

यन्त्रलाई प्रोग्राम गर्नुहोस्।

1. यस असाइनमेन्टको अघिल्लो भागमा तपाईंले बनाएको nightlight परियोजना VS Code मा खोल्नुहोस्

1. तलको `setup` फङ्सनको अन्त्यमा निम्न लाइन थप्नुहोस्:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    यो लाइनले सेन्सर हार्डवेयरसँग सञ्चार गर्न प्रयोग हुने पिनहरू कन्फिगर गर्छ।

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. को सामग्री मेटाउनुहोस् `loop` फङ्सन।

1. अब खाली भएको `loop` फङ्सनमा निम्न कोड थप्नुहोस्।

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    यो कोडले एनालग मान पढ्छ `WIO_LIGHT` पिनबाट। यसले बोर्डमा जडित प्रकाश सेन्सरबाट ०–१,०२३ सम्मको मान पढ्छ। त्यसपछि यो मान सिरियल पोर्टमा पठाइन्छ, ताकि यो कोड चलिरहेको बेला तपाईंले Serial Monitor मा यसलाई पढ्न सक्नुहोस्। `Serial.print` ले अन्त्यमा नयाँ लाइन नथपी पाठ लेख्छ, त्यसैले प्रत्येक लाइन `Light value:` बाट सुरु भएर वास्तविक प्रकाश मानमा अन्त्य हुनेछ।

1. एक सेकेन्डको छोटो ढिलाइ थप्नुहोस् (1,000ms) को अन्त्यमा `loop` किनकि प्रकाशको स्तर निरन्तर जाँचिरहनु पर्दैन। ढिलाइले यन्त्रको ऊर्जा खपत घटाउँछ।

    ```cpp
    delay(1000);
    ```

1. Wio Terminal लाई आफ्नो कम्प्युटरमा फेरि जडान गर्नुहोस् र पहिले गरेझैँ नयाँ कोड अपलोड गर्नुहोस्।

1. Serial Monitor जडान गर्नुहोस्। प्रकाशका मानहरू टर्मिनलमा देखिनेछन्। Wio Terminal को पछाडिपट्टिको प्रकाश सेन्सरलाई छोप्नुहोस् र फेरि खुला गर्नुहोस्; मानहरू परिवर्तन हुनेछन्।

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> तपाईंले यो कोड [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 तपाईंको nightlight प्रोग्राममा सेन्सर थप्ने काम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->