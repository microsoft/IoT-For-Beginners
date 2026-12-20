# मिट्टी की नमी मापें - Wio Terminal

इस पाठ के इस भाग में, आप अपने Wio Terminal में एक कैपेसिटिव मिट्टी-नमी सेंसर जोड़ेंगे और उससे मान पढ़ेंगे।

## हार्डवेयर

Wio Terminal के लिए एक कैपेसिटिव मिट्टी-नमी सेंसर चाहिए।

आप जिस सेंसर का उपयोग करेंगे, वह है [कैपेसिटिव मिट्टी-नमी सेंसर](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), जो मिट्टी की धारिता का पता लगाकर उसकी नमी मापता है। धारिता एक ऐसा गुण है जो मिट्टी की नमी के बदलने पर बदलता है। मिट्टी की नमी बढ़ने पर वोल्टेज घटता है।

यह एक एनालॉग सेंसर है, इसलिए इसे Wio Terminal के एनालॉग पिन से जोड़ा जाता है। इसका ऑनबोर्ड ADC 0–1,023 के बीच का मान बनाता है।

### मिट्टी-नमी सेंसर जोड़ें

Grove मिट्टी-नमी सेंसर को Wio Terminal के कॉन्फ़िगर करने योग्य एनालॉग/डिजिटल पोर्ट से जोड़ा जा सकता है।

#### कार्य - मिट्टी-नमी सेंसर जोड़ें

मिट्टी-नमी सेंसर जोड़ें।

![एक Grove मिट्टी-नमी सेंसर](../../../../../translated_images/hi/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Grove केबल का एक सिरा मिट्टी-नमी सेंसर के सॉकेट में लगाएँ। इसे केवल एक ही दिशा में लगाया जा सकता है।

1. Wio Terminal को अपने कंप्यूटर या किसी अन्य बिजली आपूर्ति से डिस्कनेक्ट करने के बाद, Grove केबल के दूसरे सिरे को स्क्रीन की ओर देखते समय Wio Terminal के दाईं ओर वाले Grove सॉकेट में लगाएँ। यह सॉकेट पावर बटन से सबसे दूर है।

![दाईं ओर के सॉकेट से जुड़ा Grove मिट्टी-नमी सेंसर](../../../../../translated_images/hi/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. मिट्टी-नमी सेंसर को मिट्टी में डालें। इस पर 'अधिकतम स्थिति रेखा' है—सेंसर पर बनी एक सफ़ेद रेखा। सेंसर को इस रेखा तक डालें, लेकिन इसके पार नहीं।

![मिट्टी में लगा Grove मिट्टी-नमी सेंसर](../../../../../translated_images/hi/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. अब आप Wio Terminal को अपने कंप्यूटर से जोड़ सकते हैं।

## मिट्टी-नमी सेंसर को प्रोग्राम करें

अब Wio Terminal को इससे जुड़े मिट्टी-नमी सेंसर का उपयोग करने के लिए प्रोग्राम किया जा सकता है।

### कार्य - मिट्टी-नमी सेंसर को प्रोग्राम करें

डिवाइस को प्रोग्राम करें।

1. PlatformIO का उपयोग करके एक नया Wio Terminal प्रोजेक्ट बनाएँ। इस प्रोजेक्ट का नाम रखें `soil-moisture-sensor`. में कोड जोड़ें `setup` फ़ंक्शन में सीरियल पोर्ट को कॉन्फ़िगर करने के लिए।

    > ⚠️ आप देख सकते हैं [यदि ज़रूरत हो, तो प्रोजेक्ट 1, पाठ 1 में PlatformIO प्रोजेक्ट बनाने के निर्देश](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. इस सेंसर के लिए कोई लाइब्रेरी नहीं है। इसके बजाय, अंतर्निहित Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) फ़ंक्शन का उपयोग करके आप एनालॉग पिन से पढ़ सकते हैं। सबसे पहले, पिन को इनपुट के रूप में कॉन्फ़िगर करें, ताकि उसमें से मान पढ़े जा सकें। इसके लिए निम्नलिखित को `setup` फ़ंक्शन में जोड़ें।

    ```cpp
    pinMode(A0, INPUT);
    ```

    इससे `A0` पिन सेट होता है, जो संयुक्त एनालॉग/डिजिटल पिन है और एक इनपुट पिन के रूप में काम करता है, जिससे वोल्टेज पढ़ा जा सकता है।

1. पिन से वोल्टेज पढ़ने के लिए निम्नलिखित को `loop` फ़ंक्शन में जोड़ें:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. इस कोड के नीचे, सीरियल पोर्ट पर मान प्रिंट करने के लिए निम्नलिखित कोड जोड़ें:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. अंत में, 10 सेकंड का विलंब जोड़ें:

    ```cpp
    delay(10000);
    ```

1. कोड बनाएँ और उसे Wio Terminal पर अपलोड करें।

    > ⚠️ आप देख सकते हैं [यदि ज़रूरत हो, तो प्रोजेक्ट 1, पाठ 1 में PlatformIO प्रोजेक्ट बनाने के निर्देश](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. अपलोड हो जाने के बाद, आप सीरियल मॉनिटर से मिट्टी की नमी पर नज़र रख सकते हैं। मिट्टी में थोड़ा पानी डालें या सेंसर को मिट्टी से निकालें और देखें कि मान कैसे बदलता है।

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

    ऊपर दिए गए उदाहरण के आउटपुट में, आप देख सकते हैं कि पानी डालने पर वोल्टेज गिरता है।

> 💁 आप यह कोड यहाँ पा सकते हैं [कोड/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) फ़ोल्डर में।

😀 आपका मिट्टी-नमी सेंसर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->