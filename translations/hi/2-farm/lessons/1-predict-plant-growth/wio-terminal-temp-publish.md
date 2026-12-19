# तापमान प्रकाशित करें - Wio Terminal

इस पाठ के इस भाग में, आप Wio Terminal द्वारा पता लगाए गए तापमान के मान MQTT पर प्रकाशित करेंगे, ताकि बाद में उनका उपयोग GDD की गणना के लिए किया जा सके।

## तापमान प्रकाशित करें

तापमान पढ़ लेने के बाद, इसे MQTT के ज़रिए कुछ 'सर्वर' कोड पर प्रकाशित किया जा सकता है, जो मानों को पढ़ेगा और GDD की गणना में उपयोग के लिए उन्हें संग्रहीत करेगा। माइक्रोकंट्रोलर डिफ़ॉल्ट रूप से इंटरनेट से समय नहीं पढ़ते और न ही रीयल-टाइम क्लॉक से समय का हिसाब रखते हैं। ऐसा करने के लिए डिवाइस को प्रोग्राम करना पड़ता है, यह मानकर कि उसमें आवश्यक हार्डवेयर मौजूद है।

इस पाठ को सरल बनाने के लिए, सेंसर डेटा के साथ समय नहीं भेजा जाएगा। इसके बजाय, संदेश प्राप्त होने पर सर्वर कोड उसे बाद में जोड़ सकता है।

### कार्य

तापमान डेटा प्रकाशित करने के लिए डिवाइस को प्रोग्राम करें।

1. खोलें `temperature-sensor` Wio Terminal प्रोजेक्ट

1. MQTT से कनेक्ट करने और टेलीमेट्री भेजने के लिए पाठ 4 में किए गए चरणों को दोहराएँ। आप उसी सार्वजनिक Mosquitto ब्रोकर का उपयोग करेंगे।

    इसके चरण हैं:

    - Seeed WiFi और MQTT लाइब्रेरीज़ को `.ini` फ़ाइल में जोड़ें
    - WiFi से कनेक्ट करने के लिए कॉन्फ़िगरेशन फ़ाइल और कोड जोड़ें
    - MQTT ब्रोकर से कनेक्ट करने के लिए कोड जोड़ें
    - टेलीमेट्री प्रकाशित करने के लिए कोड जोड़ें

    > ⚠️ ज़रूरत पड़ने पर पाठ 4 में दिए गए [MQTT से कनेक्ट करने के निर्देशों](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) और [टेलीमेट्री भेजने के निर्देशों](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) को देखें।

1. सुनिश्चित करें कि `CLIENT_NAME` में मौजूद `config.h` हेडर फ़ाइल इस प्रोजेक्ट के अनुसार है:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. टेलीमेट्री के लिए, लाइट का मान भेजने के बजाय, DHT सेंसर से पढ़ा गया तापमान मान JSON दस्तावेज़ की उस प्रॉपर्टी में भेजें जिसका नाम `temperature` को बदलकर `loop` फ़ंक्शन करें `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. तापमान का मान बहुत बार पढ़ने की ज़रूरत नहीं है—थोड़े समय में यह ज़्यादा नहीं बदलेगा। इसलिए `delay` को `loop` फ़ंक्शन में 10 मिनट पर सेट करें:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` फ़ंक्शन समय को मिलीसेकंड में लेता है, इसलिए मान को पढ़ना आसान बनाने के लिए इसे एक गणना के परिणाम के रूप में दिया गया है। एक सेकंड में 1,000ms और एक मिनट में 60s होते हैं, इसलिए 10 x (एक मिनट में 60s) x (एक सेकंड में 1000ms) से 10 मिनट की देरी होती है।

1. इसे अपने Wio Terminal पर अपलोड करें और सीरियल मॉनिटर का उपयोग करके देखें कि MQTT ब्रोकर को तापमान भेजा जा रहा है।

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

> 💁 यह कोड आपको [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) फ़ोल्डर में मिल सकता है।

😀 आपने अपने डिवाइस से तापमान को टेलीमेट्री के रूप में सफलतापूर्वक प्रकाशित कर दिया है।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->