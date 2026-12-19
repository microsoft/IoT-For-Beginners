# निकटता का पता लगाएँ - Wio Terminal

इस पाठ के इस भाग में, आप अपने Wio Terminal में एक निकटता सेंसर जोड़ेंगे और उससे दूरी पढ़ेंगे।

## हार्डवेयर

Wio Terminal को एक निकटता सेंसर की आवश्यकता है।

आप जिस सेंसर का उपयोग करेंगे, वह है [Grove Time of Flight distance sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)। यह सेंसर दूरी का पता लगाने के लिए लेज़र रेंजिंग मॉड्यूल का उपयोग करता है। इसकी रेंज 10mm से 2000mm तक है (1cm - 2m)और यह इस रेंज में मानों की काफ़ी सटीक रिपोर्ट करता है। 1000mm से अधिक दूरी को 8109mm के रूप में रिपोर्ट किया जाता है।

लेज़र रेंजफ़ाइंडर सेंसर के पीछे है, यानी Grove सॉकेट के विपरीत वाली तरफ़।

यह एक I<sup>2</sup>C सेंसर है।

### Time of Flight सेंसर कनेक्ट करें

Grove Time of Flight सेंसर को Wio Terminal से कनेक्ट किया जा सकता है।

#### कार्य - Time of Flight सेंसर कनेक्ट करें

Time of Flight सेंसर कनेक्ट करें।

![एक Grove Time of Flight सेंसर](../../../../../translated_images/hi/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove केबल का एक सिरा Time of Flight सेंसर के सॉकेट में लगाएँ। यह केवल एक ही दिशा में लगेगा।

1. Wio Terminal को कंप्यूटर या किसी अन्य पावर सप्लाई से डिस्कनेक्ट करके, Grove केबल के दूसरे सिरे को Wio Terminal के बाईं ओर वाले Grove सॉकेट से कनेक्ट करें, जब आप स्क्रीन की ओर देख रहे हों। यह पावर बटन के सबसे पास वाला सॉकेट है। यह एक संयुक्त डिजिटल और I<sup>2</sup>C सॉकेट है।

![बाएँ सॉकेट से कनेक्ट किया गया Grove Time of Flight सेंसर](../../../../../translated_images/hi/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. अब आप Wio Terminal को अपने कंप्यूटर से कनेक्ट कर सकते हैं।

## Time of Flight सेंसर को प्रोग्राम करें

अब Wio Terminal को इससे जुड़े Time of Flight सेंसर का उपयोग करने के लिए प्रोग्राम किया जा सकता है।

### कार्य - Time of Flight सेंसर को प्रोग्राम करें

1. PlatformIO का उपयोग करके एक बिल्कुल नया Wio Terminal प्रोजेक्ट बनाएँ। इस प्रोजेक्ट का नाम रखें `distance-sensor`। `setup` फ़ंक्शन में सीरियल पोर्ट कॉन्फ़िगर करने के लिए कोड जोड़ें।

1. Seeed Grove Time of Flight दूरी सेंसर लाइब्रेरी के लिए लाइब्रेरी निर्भरता प्रोजेक्ट की `platformio.ini` फ़ाइल में जोड़ें:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. में `main.cpp`मौजूदा include निर्देशों के नीचे, Time of Flight सेंसर के साथ काम करने के लिए एक `Seeed_vl53l0x` क्लास का इंस्टेंस घोषित करने हेतु निम्नलिखित जोड़ें:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. के निचले हिस्से में निम्नलिखित जोड़ें `setup` सेंसर को प्रारंभ करने के लिए फ़ंक्शन:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. में `loop` फ़ंक्शन में, सेंसर से एक मान पढ़ें:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    यह कोड डेटा पढ़ने के लिए एक डेटा संरचना को प्रारंभ करता है, फिर उसे `PerformSingleRangingMeasurement` मेथड में पास करता है, जहाँ उसमें दूरी का माप भरा जाएगा।

1. इसके नीचे, दूरी का माप लिखें और फिर 1 सेकंड की देरी रखें:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. इस कोड को बनाएँ, अपलोड करें और चलाएँ। आप सीरियल मॉनिटर में दूरी के माप देख पाएँगे। सेंसर के पास वस्तुएँ रखें और आपको दूरी का माप दिखाई देगा:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    रेंजफ़ाइंडर सेंसर के पीछे है, इसलिए दूरी मापते समय सही तरफ़ का उपयोग करना सुनिश्चित करें।

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/hi/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 यह कोड आपको यहाँ मिल सकता है: [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) फ़ोल्डर।

😀 आपका निकटता सेंसर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->