# माटोको आर्द्रता मापन गर्नुहोस् - Wio Terminal

यस पाठको भागमा, तपाईंले आफ्नो Wio Terminal मा क्यापेसिटिभ माटोको आर्द्रता सेन्सर थप्नुहुनेछ र यसबाट मानहरू पढ्नुहुनेछ।

## हार्डवेयर

Wio Terminal लाई क्यापेसिटिभ माटोको आर्द्रता सेन्सर चाहिन्छ।

तपाईंले प्रयोग गर्ने सेन्सर [क्यापेसिटिभ माटोको आर्द्रता सेन्सर](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)हो, जसले माटोको क्यापेसिटेन्स पत्ता लगाएर माटोको आर्द्रता मापन गर्छ। माटोको आर्द्रता परिवर्तन हुँदा यो गुण पनि परिवर्तन हुन्छ। माटोको आर्द्रता बढ्दै जाँदा भोल्टेज घट्छ।

यो एनालग सेन्सर हो, त्यसैले यसलाई Wio Terminal का एनालग पिनहरूमा जडान गरिन्छ र अनबोर्ड ADC प्रयोग गरेर ०–१,०२३ सम्मको मान बनाइन्छ।

### माटोको आर्द्रता सेन्सर जडान गर्नुहोस्

Grove माटोको आर्द्रता सेन्सरलाई Wio Terminal को कन्फिगर गर्न मिल्ने एनालग/डिजिटल पोर्टमा जडान गर्न सकिन्छ।

#### कार्य - माटोको आर्द्रता सेन्सर जडान गर्नुहोस्

माटोको आर्द्रता सेन्सर जडान गर्नुहोस्।

![Grove माटोको आर्द्रता सेन्सर](../../../../../translated_images/ne/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Grove केबलको एउटा छेउ माटोको आर्द्रता सेन्सरको सकेटमा घुसाउनुहोस्। यो एकै दिशाबाट मात्र घुस्छ।

1. Wio Terminal लाई कम्प्युटर वा अन्य पावर सप्लाइबाट छुट्याएर, Grove केबलको अर्को छेउ स्क्रिनतर्फ हेर्दा Wio Terminal को दायाँपट्टिको Grove सकेटमा जडान गर्नुहोस्। यो पावर बटनबाट सबैभन्दा टाढाको सकेट हो।

![दायाँपट्टिको सकेटमा जडान गरिएको Grove माटोको आर्द्रता सेन्सर](../../../../../translated_images/ne/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. माटोको आर्द्रता सेन्सरलाई माटोमा घुसाउनुहोस्। यसमा ‘उच्चतम स्थानको रेखा’ हुन्छ—सेन्सरभरि रहेको सेतो रेखा। सेन्सरलाई यो रेखासम्म घुसाउनुहोस्, तर रेखाभन्दा पर नघुसाउनुहोस्।

![माटोमा रहेको Grove माटोको आर्द्रता सेन्सर](../../../../../translated_images/ne/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. अब तपाईं Wio Terminal लाई आफ्नो कम्प्युटरमा जडान गर्न सक्नुहुन्छ।

## माटोको आर्द्रता सेन्सर प्रोग्राम गर्नुहोस्

अब जोडिएको माटोको आर्द्रता सेन्सर प्रयोग गर्न Wio Terminal लाई प्रोग्राम गर्न सकिन्छ।

### कार्य - माटोको आर्द्रता सेन्सर प्रोग्राम गर्नुहोस्

डिभाइसलाई प्रोग्राम गर्नुहोस्।

1. PlatformIO प्रयोग गरेर नयाँ Wio Terminal प्रोजेक्ट बनाउनुहोस्। यो प्रोजेक्टलाई नाम दिनुहोस् `soil-moisture-sensor`. `setup` सिरियल पोर्ट कन्फिगर गर्न function मा कोड थप्नुहोस्।

    > ⚠️ तपाईं सन्दर्भ लिन सक्नुहुन्छ [आवश्यक परेमा, प्रोजेक्ट १, पाठ १ मा PlatformIO प्रोजेक्ट बनाउने निर्देशनहरू](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. यो सेन्सरका लागि कुनै लाइब्रेरी छैन। यसको सट्टा, built-in Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) function प्रयोग गरेर एनालग पिनबाट पढ्न सक्नुहुन्छ। पिनबाट मानहरू पढ्न सकियोस् भनेर तलको कुरा `setup` function मा थपेर एनालग पिनलाई इनपुटका रूपमा कन्फिगर गरेर सुरु गर्नुहोस्।

    ```cpp
    pinMode(A0, INPUT);
    ```

    यसले `A0` पिनलाई, संयुक्त एनालग/डिजिटल पिनलाई, भोल्टेज पढ्न सकिने इनपुट पिनका रूपमा सेट गर्छ।

1. भोल्टेज पढ्नका लागि यो पिनबाट `loop` function मा तलको कुरा थप्नुहोस्:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. यो कोडको तल, सिरियल पोर्टमा मान प्रिन्ट गर्न निम्न कोड थप्नुहोस्:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. अन्त्यमा १० सेकेन्डको delay थप्नुहोस्:

    ```cpp
    delay(10000);
    ```

1. कोड build गरेर Wio Terminal मा upload गर्नुहोस्।

    > ⚠️ तपाईं सन्दर्भ लिन सक्नुहुन्छ [आवश्यक परेमा, प्रोजेक्ट १, पाठ १ मा PlatformIO प्रोजेक्ट बनाउने निर्देशनहरू](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. अपलोड भएपछि, सिरियल मोनिटर प्रयोग गरेर माटोको आर्द्रता निगरानी गर्न सक्नुहुन्छ। माटोमा केही पानी थप्नुहोस् वा सेन्सरलाई माटोबाट निकाल्नुहोस् र मान परिवर्तन भएको हेर्नुहोस्।

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    माथिको उदाहरण आउटपुटमा, पानी थपिँदै जाँदा भोल्टेज घटेको देख्न सक्नुहुन्छ।

> 💁 तपाईंले यो कोड [कोड/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंको माटोको आर्द्रता सेन्सर प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->