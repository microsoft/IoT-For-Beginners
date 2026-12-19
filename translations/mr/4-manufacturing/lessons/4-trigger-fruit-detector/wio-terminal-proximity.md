# जवळीक ओळखा - Wio Terminal

या धड्याच्या भागात, तुम्ही तुमच्या Wio Terminal ला जवळीक सेन्सर जोडाल आणि त्यावरून अंतर वाचाल.

## हार्डवेअर

Wio Terminal ला जवळीक सेन्सरची आवश्यकता आहे.

तुम्ही वापरणार असलेला सेन्सर हा [Grove Time of Flight अंतर सेन्सर](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)आहे. हा सेन्सर अंतर ओळखण्यासाठी लेझर रेंजिंग मॉड्यूल वापरतो. या सेन्सरची मर्यादा 10mm ते 2000mm आहे (1cm - 2m)आणि या मर्यादेतील मूल्ये तो बऱ्यापैकी अचूकपणे नोंदवतो; 1000mm पेक्षा जास्त अंतरासाठी तो 8109mm नोंदवतो.

लेझर रेंजफाइंडर सेन्सरच्या मागील बाजूस, Grove सॉकेटच्या विरुद्ध बाजूला आहे.

हा I<sup>2</sup>C सेन्सर आहे.

### Time of Flight सेन्सर जोडा

Grove Time of Flight सेन्सर Wio Terminal ला जोडता येतो.

#### कार्य - Time of Flight सेन्सर जोडा

Time of Flight सेन्सर जोडा.

![एक Grove Time of Flight सेन्सर](../../../../../translated_images/mr/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove केबलचे एक टोक Time of Flight सेन्सरवरील सॉकेटमध्ये घाला. ते फक्त एका दिशेनेच बसते.

1. Wio Terminal तुमच्या संगणकापासून किंवा इतर वीजपुरवठ्यापासून डिस्कनेक्ट केलेले असताना, Grove केबलचे दुसरे टोक स्क्रीनकडे पाहताना Wio Terminal च्या डाव्या बाजूच्या Grove सॉकेटला जोडा. हे पॉवर बटणाच्या सर्वात जवळचे सॉकेट आहे. हे संयुक्त डिजिटल आणि I<sup>2</sup>C सॉकेट आहे.

![डाव्या बाजूच्या सॉकेटला जोडलेला Grove Time of Flight सेन्सर](../../../../../translated_images/mr/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. आता तुम्ही Wio Terminal तुमच्या संगणकाला जोडू शकता.

## Time of Flight सेन्सर प्रोग्राम करा

आता जोडलेल्या Time of Flight सेन्सरचा वापर करण्यासाठी Wio Terminal प्रोग्राम करता येईल.

### कार्य - Time of Flight सेन्सर प्रोग्राम करा

1. PlatformIO वापरून एक अगदी नवीन Wio Terminal प्रकल्प तयार करा. या प्रकल्पाला `distance-sensor`. कोड जोडा `setup` फंक्शनमध्ये सिरीयल पोर्ट कॉन्फिगर करण्यासाठी.

1. तुमच्या प्रकल्पाच्या `platformio.ini` फाइलमध्ये:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. मध्ये `main.cpp`अस्तित्वात असलेल्या include निर्देशांनंतर खालील कोड जोडा, जेणेकरून Time of Flight सेन्सरशी संवाद साधण्यासाठी `Seeed_vl53l0x` क्लासचा एक इन्स्टन्स घोषित होईल:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. खालील कोड `setup` फंक्शनच्या शेवटी जोडा, जेणेकरून सेन्सर सुरू होईल:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. मध्ये `loop` फंक्शनमध्ये, सेन्सरकडून एक मूल्य वाचा:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    हा कोड डेटा वाचण्यासाठी डेटा स्ट्रक्चर सुरू करतो, त्यानंतर ते `PerformSingleRangingMeasurement` मेथडला देतो; या मेथडमध्ये अंतराचे मोजमाप भरले जाईल.

1. यानंतर, अंतराचे मोजमाप लिहा आणि मग 1 सेकंद थांबा:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. हा कोड बिल्ड करा, अपलोड करा आणि चालवा. सिरीयल मॉनिटरमध्ये तुम्हाला अंतराची मोजमापे दिसतील. सेन्सरजवळ वस्तू ठेवा आणि तुम्हाला अंतराचे मोजमाप दिसेल:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    रेंजफाइंडर सेन्सरच्या मागील बाजूस आहे, त्यामुळे अंतर मोजताना योग्य बाजू वापरत असल्याची खात्री करा.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/mr/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 हा कोड तुम्हाला [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) फोल्डरमध्ये मिळेल.

😀 तुमचा जवळीक सेन्सर प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->