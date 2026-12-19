# निकटता पत्ता लगाउनुहोस् - Wio Terminal

यस पाठको यस भागमा, तपाईंले आफ्नो Wio Terminal मा निकटता सेन्सर थप्नुहुनेछ र त्यसबाट दूरी पढ्नुहुनेछ।

## हार्डवेयर

Wio Terminal लाई निकटता सेन्सर चाहिन्छ।

तपाईंले प्रयोग गर्ने सेन्सर [Grove Time of Flight दूरी सेन्सर](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). यो सेन्सरले दूरी पत्ता लगाउन लेजर रेन्जिङ मोड्युल प्रयोग गर्छ। यसको दायरा 10mm देखि 2000mm सम्म हुन्छ ((1cm - 2m)), र यसले त्यो दायराभित्रका मानहरू निकै सटीक रूपमा रिपोर्ट गर्छ। 1000mm भन्दा बढी दूरीलाई 8109mm भनेर रिपोर्ट गर्छ।

लेजर रेन्जफाइन्डर सेन्सरको पछाडिपट्टि हुन्छ, Grove सकेटको विपरीतपट्टि।

यो एउटा I<sup>2</sup>C सेन्सर हो।

### समय-अन्तराल सेन्सर जडान गर्नुहोस्

Grove समय-अन्तराल सेन्सरलाई Wio Terminal मा जडान गर्न सकिन्छ।

#### कार्य - समय-अन्तराल सेन्सर जडान गर्नुहोस्

समय-अन्तराल सेन्सर जडान गर्नुहोस्।

![एउटा Grove समय-अन्तराल सेन्सर](../../../../../translated_images/ne/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove केबलको एउटा छेउ समय-अन्तराल सेन्सरको सकेटमा घुसाउनुहोस्। यो एकतर्फी मात्र घुस्छ।

1. Wio Terminal लाई आफ्नो कम्प्युटर वा अन्य कुनै पावर स्रोतबाट विच्छेद गरेर, Grove केबलको अर्को छेउ Wio Terminal को स्क्रिन हेर्दा बायाँपट्टि रहेको Grove सकेटमा जडान गर्नुहोस्। यो पावर बटनको सबैभन्दा नजिकको सकेट हो। यो डिजिटल र I<sup>2</sup>C दुवैको संयुक्त सकेट हो।

![बायाँपट्टिको सकेटमा जडान गरिएको Grove समय-अन्तराल सेन्सर](../../../../../translated_images/ne/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. अब तपाईं Wio Terminal लाई आफ्नो कम्प्युटरमा जडान गर्न सक्नुहुन्छ।

## समय-अन्तराल सेन्सर प्रोग्राम गर्नुहोस्

अब जडान गरिएको समय-अन्तराल सेन्सर प्रयोग गर्न Wio Terminal लाई प्रोग्राम गर्न सकिन्छ।

### कार्य - समय-अन्तराल सेन्सर प्रोग्राम गर्नुहोस्

1. PlatformIO प्रयोग गरेर नयाँ Wio Terminal परियोजना बनाउनुहोस्। यस परियोजनाको नाम `distance-sensor`. सिरियल पोर्ट कन्फिगर गर्न कोड थप्नुहोस् `setup` फङ्सनमा।

1. परियोजनाको `platformio.ini` फाइलमा Seeed Grove समय-अन्तराल दूरी सेन्सर लाइब्रेरीको लाइब्रेरी निर्भरता थप्नुहोस्:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. भित्र `main.cpp`, समय-अन्तराल सेन्सरसँग अन्तरक्रिया गर्नको लागि `Seeed_vl53l0x` क्लासको एउटा इन्स्ट्यान्स घोषणा गर्न, पहिलेका include निर्देशनहरूपछि तलको कोड थप्नुहोस्:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. को तल `setup` फङ्सनमा सेन्सर सुरु गर्न निम्न कोड थप्नुहोस्:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. को `loop` फङ्सनमा, सेन्सरबाट एउटा मान पढ्नुहोस्:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    यो कोडले डेटा पढ्नका लागि डेटा संरचना सुरु गर्छ, त्यसपछि त्यसलाई `PerformSingleRangingMeasurement` विधिमा पठाउँछ, जहाँ दूरीको मापन भरिन्छ।

1. यसको तल दूरीको मापन लेख्नुहोस्, त्यसपछि 1 सेकेन्ड पर्खनुहोस्:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. यो कोड बिल्ड, अपलोड र चलाउनुहोस्। सिरियल मोनिटरमा दूरीका मापनहरू देख्न सक्नुहुनेछ। सेन्सरनजिक वस्तुहरू राख्दा दूरीको मापन देख्नुहुनेछ:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    रेन्जफाइन्डर सेन्सरको पछाडिपट्टि हुन्छ, त्यसैले दूरी मापन गर्दा सही पट्टि प्रयोग गरेको सुनिश्चित गर्नुहोस्।

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ne/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 तपाईंले यो कोड [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 तपाईंको निकटता सेन्सर प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->