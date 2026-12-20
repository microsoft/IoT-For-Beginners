# IoT Edge आधारित इमेज क्लासिफ़ायर से छवि का वर्गीकरण करें - Wio Terminal

इस पाठ के इस भाग में, आप IoT Edge डिवाइस पर चल रहे इमेज क्लासिफ़ायर का उपयोग करेंगे।

## IoT Edge क्लासिफ़ायर का उपयोग करें

IoT डिवाइस को IoT Edge इमेज क्लासिफ़ायर का उपयोग करने के लिए पुनर्निर्देशित किया जा सकता है। इमेज क्लासिफ़ायर का URL है `http://<IP address or name>/image`, इसकी जगह `<IP address or name>` IoT Edge चलाने वाले कंप्यूटर का IP पता या होस्ट नाम इस्तेमाल करें।

### कार्य - IoT Edge क्लासिफ़ायर का उपयोग करें

1. खोलें `fruit-quality-detector` ऐप प्रोजेक्ट, यदि वह पहले से खुला न हो।

1. इमेज क्लासिफ़ायर HTTPS के बजाय HTTP का उपयोग करके REST API के रूप में चल रहा है, इसलिए कॉल के लिए ऐसे WiFi क्लाइंट का उपयोग करना होगा जो केवल HTTP कॉल के साथ काम करता है। इसका अर्थ है कि प्रमाणपत्र की आवश्यकता नहीं है। हटाएँ `CERTIFICATE` को `config.h` फ़ाइल से।

1. में मौजूद प्रेडिक्शन URL `config.h` फ़ाइल को नए URL पर अपडेट करना होगा। आप इसे भी हटा सकते हैं `PREDICTION_KEY` क्योंकि इसकी आवश्यकता नहीं है।

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    बदलें `<URL>` अपने क्लासिफ़ायर के URL से।

1. में `main.cpp`, WiFi Client Secure के लिए include directive को बदलकर मानक HTTP संस्करण इंपोर्ट करें:

    ```cpp
    #include <WiFiClient.h>
    ```

1. की घोषणा को बदलकर `WiFiClient` HTTP संस्करण वाला करें:

    ```cpp
    WiFiClient client;
    ```

1. वह पंक्ति चुनें जो WiFi क्लाइंट पर प्रमाणपत्र सेट करती है। पंक्ति हटाएँ `client.setCACert(CERTIFICATE);` फ़ंक्शन से। `connectWiFi` फ़ंक्शन।

1. में `classifyImage` फ़ंक्शन में, वह `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` पंक्ति हटाएँ जो हेडर में prediction key सेट करती है।

1. अपना कोड अपलोड करके चलाएँ। कैमरे को किसी फल की ओर करें और C बटन दबाएँ। आपको सीरियल मॉनिटर में आउटपुट दिखाई देगा:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 यह कोड आपको [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) फ़ोल्डर में मिल सकता है।

😀 आपका फल गुणवत्ता क्लासिफ़ायर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->