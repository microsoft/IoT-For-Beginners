# इन्टरनेटमार्फत आफ्नो नाइटलाइट नियन्त्रण गर्नुहोस् - Wio Terminal

यस पाठको भागमा, तपाईंले आफ्नो Wio Terminal बाट प्रकाशको स्तरसम्बन्धी टेलिमेट्री MQTT ब्रोकरमा पठाउनुहुनेछ।

## JSON Arduino लाइब्रेरीहरू स्थापना गर्नुहोस्

MQTT मार्फत सन्देश पठाउने एउटा लोकप्रिय तरिका JSON प्रयोग गर्नु हो। JSON का लागि एउटा Arduino लाइब्रेरी छ, जसले JSON कागजातहरू पढ्न र लेख्न सजिलो बनाउँछ।

### कार्य

Arduino JSON लाइब्रेरी स्थापना गर्नुहोस्।

1. VS Code मा नाइटलाइट परियोजना खोल्नुहोस्।

1. निम्नलाई थप पङ्क्तिका रूपमा यस `lib_deps` सूचीमा `platformio.ini` फाइलमा थप्नुहोस्:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    यसले आयात गर्छ [ArduinoJson](https://arduinojson.org), Arduino JSON लाइब्रेरी।

## टेलिमेट्री प्रकाशित गर्नुहोस्

अर्को चरण भनेको टेलिमेट्रीसहितको JSON कागजात सिर्जना गरेर MQTT ब्रोकरमा पठाउनु हो।

### कार्य - टेलिमेट्री प्रकाशित गर्नुहोस्

MQTT ब्रोकरमा टेलिमेट्री प्रकाशित गर्नुहोस्।

1. निम्न कोड `config.h` फाइलको अन्त्यमा थपेर MQTT ब्रोकरका लागि टेलिमेट्री टपिकको नाम परिभाषित गर्नुहोस्:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    यो `CLIENT_TELEMETRY_TOPIC` यन्त्रले प्रकाशको स्तर प्रकाशित गर्ने टपिक हो।

1. खोल्नुहोस् `main.cpp` फाइल

1. निम्न `#include` निर्देशन फाइलको माथि थप्नुहोस्:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. निम्न कोड `loop` प्रकार्यभित्र, ठीक अघि थप्नुहोस् `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    यो कोडले प्रकाशको स्तर पढ्छ र ArduinoJson प्रयोग गरेर यो स्तर समावेश भएको JSON कागजात सिर्जना गर्छ। त्यसपछि यसलाई स्ट्रिङमा रूपान्तरण गरी MQTT क्लाइन्टले टेलिमेट्री MQTT टपिकमा प्रकाशित गर्छ।

1. कोड आफ्नो Wio Terminal मा अपलोड गर्नुहोस् र MQTT ब्रोकरमा पठाइँदै गरेका प्रकाशका स्तरहरू हेर्न Serial Monitor प्रयोग गर्नुहोस्।

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 तपाईंले यो कोड यहाँ फेला पार्न सक्नुहुन्छ: [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) फोल्डर।

😀 तपाईंले आफ्नो यन्त्रबाट टेलिमेट्री सफलतापूर्वक पठाउनुभयो।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->