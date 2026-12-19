# एक सेंसर जोड़ें - Wio Terminal

इस पाठ के इस भाग में, आप अपने Wio Terminal पर लगे प्रकाश सेंसर का उपयोग करेंगे।

## हार्डवेयर

इस पाठ के लिए सेंसर एक **प्रकाश सेंसर** है, जो एक [फोटोडायोड](https://wikipedia.org/wiki/Photodiode) का उपयोग करके प्रकाश को विद्युत संकेत में बदलता है। यह एक एनालॉग सेंसर है, जो 0 से 1,023 तक का पूर्णांक मान भेजता है। यह मान प्रकाश की सापेक्ष मात्रा दर्शाता है और मापन की किसी मानक इकाई—जैसे [लक्स](https://wikipedia.org/wiki/Lux).

से मेल नहीं खाता। प्रकाश सेंसर Wio Terminal में ही लगा हुआ है और पीछे की ओर लगी पारदर्शी प्लास्टिक की खिड़की से दिखाई देता है।

![Wio Terminal के पीछे लगा प्रकाश सेंसर](../../../../../translated_images/hi/wio-light-sensor.b1f529f3c95f5165.webp)

## प्रकाश सेंसर को प्रोग्राम करें

अब डिवाइस को अंतर्निर्मित प्रकाश सेंसर का उपयोग करने के लिए प्रोग्राम किया जा सकता है।

### कार्य

डिवाइस को प्रोग्राम करें।

1. इस असाइनमेंट के पिछले भाग में बनाया गया nightlight प्रोजेक्ट VS Code में खोलें

1. नीचे दी गई पंक्ति `setup` फ़ंक्शन के अंत में जोड़ें:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    यह पंक्ति सेंसर हार्डवेयर से संचार करने के लिए उपयोग किए जाने वाले पिन कॉन्फ़िगर करती है।

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. की सामग्री हटाएँ `loop` फ़ंक्शन।

1. अब खाली पड़े `loop` फ़ंक्शन में निम्नलिखित कोड जोड़ें।

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    यह कोड `WIO_LIGHT` पिन से एक एनालॉग मान पढ़ता है। इससे ऑन-बोर्ड प्रकाश सेंसर से 0 से 1,023 तक का मान पढ़ा जाता है। फिर यह मान सीरियल पोर्ट पर भेजा जाता है, ताकि इस कोड के चलने पर आप इसे Serial Monitor में पढ़ सकें। `Serial.print` पंक्ति के अंत में नई पंक्ति जोड़े बिना टेक्स्ट लिखता है, इसलिए हर पंक्ति की शुरुआत `Light value:` से होगी और अंत में वास्तविक प्रकाश मान होगा।

1. एक सेकंड का छोटा विलंब जोड़ें (1,000ms) के अंत में `loop` क्योंकि प्रकाश के स्तरों को लगातार जाँचने की आवश्यकता नहीं है। विलंब से डिवाइस की बिजली खपत कम होती है।

    ```cpp
    delay(1000);
    ```

1. Wio Terminal को अपने कंप्यूटर से फिर से कनेक्ट करें और नया कोड पहले की तरह अपलोड करें।

1. Serial Monitor कनेक्ट करें। प्रकाश के मान टर्मिनल पर दिखाई देंगे। Wio Terminal के पीछे लगे प्रकाश सेंसर को ढकें और फिर खोलें; मान बदल जाएँगे।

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

> 💁 यह कोड आपको [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) फ़ोल्डर में मिलेगा।

😀 आपके nightlight प्रोग्राम में सेंसर जोड़ना सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->