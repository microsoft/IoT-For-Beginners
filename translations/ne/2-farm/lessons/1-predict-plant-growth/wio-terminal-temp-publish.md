# तापक्रम प्रकाशित गर्नुहोस् - Wio Terminal

यस पाठको यस भागमा, तपाईं Wio Terminal ले पत्ता लगाएका तापक्रमका मानहरू MQTT मार्फत प्रकाशित गर्नुहुनेछ, ताकि तिनलाई पछि GDD गणना गर्न प्रयोग गर्न सकियोस्।

## तापक्रम प्रकाशित गर्नुहोस्

तापक्रम पढिसकेपछि, यसलाई MQTT मार्फत मानहरू पढ्ने र GDD गणनाका लागि तयार राख्न भण्डारण गर्ने कुनै ‘सर्भर’ कोडमा प्रकाशित गर्न सकिन्छ। माइक्रोकन्ट्रोलरहरूले इन्टरनेटबाट समय पढ्दैनन् र पूर्वनिर्धारित रूपमा वास्तविक-समय घडी प्रयोग गरेर समयको हिसाब राख्दैनन्। आवश्यक हार्डवेयर भएको मान्दै, यसो गर्न उपकरणलाई प्रोग्राम गर्नुपर्छ।

यस पाठलाई सरल बनाउन, सेन्सरको डेटासँगै समय पठाइने छैन। यसको सट्टा, सन्देशहरू प्राप्त भएपछि सर्भर कोडले पछि समय थप्न सक्छ।

### कार्य

तापक्रमको डेटा प्रकाशित गर्न उपकरणलाई प्रोग्राम गर्नुहोस्।

1. खोल्नुहोस् `temperature-sensor` Wio Terminal परियोजना

1. MQTT मा जडान गर्न र टेलिमेट्री पठाउन पाठ 4 मा गरेका चरणहरू दोहोर्याउनुहोस्। तपाईंले उही सार्वजनिक Mosquitto ब्रोकर प्रयोग गर्नुहुनेछ।

    यसका चरणहरू यी हुन्:

    - Seeed WiFi र MQTT लाइब्रेरीहरू थप्नुहोस् `.ini` फाइलमा
    - WiFi मा जडान हुन कन्फिगरेसन फाइल र कोड थप्नुहोस्
    - MQTT ब्रोकरमा जडान हुन कोड थप्नुहोस्
    - टेलिमेट्री प्रकाशित गर्न कोड थप्नुहोस्

    > ⚠️ आवश्यक परेमा पाठ 4 का [MQTT मा जडान गर्ने निर्देशनहरू](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) र [टेलिमेट्री पठाउने निर्देशनहरू](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) हेर्नुहोस्।

1. यो सुनिश्चित गर्नुहोस् कि `CLIENT_NAME` मा रहेको `config.h` हेडर फाइलले यस परियोजनालाई जनाउँछ:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. टेलिमेट्रीका लागि, प्रकाशको मान पठाउनुको सट्टा, DHT सेन्सरबाट पढिएको तापक्रमको मान JSON कागजातमा `temperature` भन्ने नामको गुणमा पठाउनुहोस्। यसका लागि `loop` प्रकार्यलाई परिवर्तन गर्नुहोस् `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. तापक्रमको मान धेरै पटक पढ्न आवश्यक छैन—छोटो समयमा यसमा खासै परिवर्तन हुँदैन, त्यसैले `delay` मा रहेको `loop` प्रकार्यमा १० मिनेट सेट गर्नुहोस्:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` प्रकार्यले समय मिलिसेकेन्डमा लिन्छ, त्यसैले मान पढ्न सजिलो बनाउन यसलाई गणनाको परिणामका रूपमा दिइएको छ। एक सेकेन्डमा 1,000ms र एक मिनेटमा 60s हुन्छन्, त्यसैले 10 × (एक मिनेटमा 60s) × (एक सेकेन्डमा 1000ms) गर्दा १० मिनेटको ढिलाइ हुन्छ।

1. यो तपाईंको Wio Terminal मा अपलोड गर्नुहोस् र MQTT ब्रोकरमा पठाइँदै गरेको तापक्रम हेर्न सिरियल मनिटर प्रयोग गर्नुहोस्।

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 तपाईंले यो कोड [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंले आफ्नो उपकरणबाट तापक्रमलाई टेलिमेट्रीका रूपमा सफलतापूर्वक प्रकाशित गर्नुभएको छ।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->