# इंटरनेट पर अपनी नाइटलाइट नियंत्रित करें - Wio Terminal

इस पाठ के इस भाग में, आप अपने Wio Terminal से प्रकाश के स्तर वाली टेलीमेट्री MQTT ब्रोकर को भेजेंगे।

## JSON Arduino लाइब्रेरी इंस्टॉल करें

MQTT पर संदेश भेजने का एक लोकप्रिय तरीका JSON का उपयोग करना है। JSON के लिए Arduino लाइब्रेरी उपलब्ध है, जिससे JSON दस्तावेज़ों को पढ़ना और लिखना आसान हो जाता है।

### कार्य

Arduino JSON लाइब्रेरी इंस्टॉल करें।

1. VS Code में नाइटलाइट प्रोजेक्ट खोलें।

1. निम्नलिखित को `lib_deps` सूची में एक अतिरिक्त पंक्ति के रूप में `platformio.ini` फ़ाइल में जोड़ें:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    यह आयात करता है [ArduinoJson](https://arduinojson.org), जो Arduino के लिए JSON लाइब्रेरी है।

## टेलीमेट्री प्रकाशित करें

अगला चरण टेलीमेट्री वाला JSON दस्तावेज़ बनाकर उसे MQTT ब्रोकर को भेजना है।

### कार्य - टेलीमेट्री प्रकाशित करें

MQTT ब्रोकर को टेलीमेट्री प्रकाशित करें।

1. निम्नलिखित कोड को `config.h` फ़ाइल के अंत में जोड़ें, ताकि MQTT ब्रोकर के लिए टेलीमेट्री विषय का नाम तय हो सके:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    यह `CLIENT_TELEMETRY_TOPIC` वह विषय है जिस पर डिवाइस प्रकाश के स्तर प्रकाशित करेगा।

1. खोलें `main.cpp` फ़ाइल

1. निम्नलिखित जोड़ें `#include` निर्देश को फ़ाइल की शुरुआत में:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. निम्नलिखित कोड को `loop` फ़ंक्शन के अंदर, ठीक `delay`:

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

    यह कोड प्रकाश का स्तर पढ़ता है और ArduinoJson का उपयोग करके इस स्तर वाला JSON दस्तावेज़ बनाता है। फिर इसे एक स्ट्रिंग में क्रमबद्ध किया जाता है और MQTT क्लाइंट द्वारा टेलीमेट्री MQTT विषय पर प्रकाशित किया जाता है।

1. कोड को अपने Wio Terminal पर अपलोड करें और MQTT ब्रोकर को भेजे जा रहे प्रकाश के स्तर देखने के लिए Serial Monitor का उपयोग करें।

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 आपको यह कोड यहाँ मिल सकता है: [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) फ़ोल्डर।

😀 आपने अपने डिवाइस से टेलीमेट्री सफलतापूर्वक भेज दी है।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->