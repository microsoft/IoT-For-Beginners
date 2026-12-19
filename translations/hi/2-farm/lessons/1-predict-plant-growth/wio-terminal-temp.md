# तापमान मापें - Wio Terminal

इस पाठ के इस भाग में, आप अपने Wio Terminal में तापमान सेंसर जोड़ेंगे और उससे तापमान के मान पढ़ेंगे।

## हार्डवेयर

Wio Terminal के लिए तापमान सेंसर आवश्यक है।

आप जिस सेंसर का उपयोग करेंगे, वह है [DHT11 आर्द्रता और तापमान सेंसर](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), जिसमें एक पैकेज में 2 सेंसर शामिल हैं। यह काफी लोकप्रिय है; बाज़ार में ऐसे कई सेंसर उपलब्ध हैं जिनमें तापमान, आर्द्रता और कभी-कभी वायुमंडलीय दबाव मापने की सुविधा होती है। तापमान सेंसर का घटक ऋणात्मक तापमान गुणांक वाला (NTC) थर्मिस्टर है—ऐसा थर्मिस्टर जिसका प्रतिरोध तापमान बढ़ने पर घटता है।

यह एक डिजिटल सेंसर है, इसलिए इसमें तापमान और आर्द्रता का डेटा वाला डिजिटल सिग्नल बनाने के लिए ऑनबोर्ड ADC होता है, जिसे माइक्रोकंट्रोलर पढ़ सकता है।

### तापमान सेंसर कनेक्ट करें

Grove तापमान सेंसर को Wio Terminal के डिजिटल पोर्ट से जोड़ा जा सकता है।

#### कार्य - तापमान सेंसर कनेक्ट करें

तापमान सेंसर कनेक्ट करें।

![एक Grove तापमान सेंसर](../../../../../translated_images/hi/grove-dht11.07f8eafceee17004.webp)

1. Grove केबल का एक सिरा आर्द्रता और तापमान सेंसर के सॉकेट में लगाएँ। यह केवल एक ही दिशा में लगेगा।

1. Wio Terminal को अपने कंप्यूटर या किसी अन्य पावर सप्लाई से डिस्कनेक्ट करने के बाद, Grove केबल का दूसरा सिरा Wio Terminal के दाईं ओर वाले Grove सॉकेट से जोड़ें, जब आप स्क्रीन की ओर देख रहे हों। यह पावर बटन से सबसे दूर वाला सॉकेट है।

![दाएँ सॉकेट से जुड़ा Grove तापमान सेंसर](../../../../../translated_images/hi/wio-temperature-sensor.2934928f38c7f79a.webp)

## तापमान सेंसर प्रोग्राम करें

अब Wio Terminal को जुड़े हुए तापमान सेंसर का उपयोग करने के लिए प्रोग्राम किया जा सकता है।

### कार्य: तापमान सेंसर प्रोग्राम करें

डिवाइस को प्रोग्राम करें।

1. PlatformIO का उपयोग करके एक नया Wio Terminal प्रोजेक्ट बनाएँ। इस प्रोजेक्ट का नाम रखें `temperature-sensor`. इसमें कोड जोड़ें `setup` फ़ंक्शन में, ताकि सीरियल पोर्ट कॉन्फ़िगर हो जाए।

    > ⚠️ यदि ज़रूरत हो, तो आप देख सकते हैं [प्रोजेक्ट 1, पाठ 1 में PlatformIO प्रोजेक्ट बनाने के निर्देश](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Seeed Grove Humidity and Temperature सेंसर लाइब्रेरी की लाइब्रेरी निर्भरता प्रोजेक्ट की `platformio.ini` फ़ाइल में जोड़ें:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ आप देख सकते हैं [यदि ज़रूरत हो, तो प्रोजेक्ट 1, पाठ 4 में PlatformIO प्रोजेक्ट में लाइब्रेरी जोड़ने के निर्देश](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. निम्नलिखित `#include` निर्देशों को फ़ाइल के सबसे ऊपर, मौजूदा निर्देशों के नीचे जोड़ें `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    इससे सेंसर के साथ इंटरैक्ट करने के लिए आवश्यक फ़ाइलें इंपोर्ट होती हैं। `DHT.h` हेडर फ़ाइल में स्वयं सेंसर का कोड होता है, और `SPI.h` हेडर जोड़ने से यह सुनिश्चित होता है कि ऐप संकलित होने पर सेंसर से संचार करने के लिए आवश्यक कोड लिंक हो जाए।

1. से पहले`setup` फ़ंक्शन में, DHT सेंसर घोषित करें:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    इससे `DHT` क्लास का एक इंस्टेंस घोषित होता है, जो **D**igital **H**umidity और **T**emperature सेंसर को प्रबंधित करता है। यह पोर्ट `D0`से जुड़ा है, जो Wio Terminal के दाईं ओर वाला Grove सॉकेट है। दूसरा पैरामीटर कोड को बताता है कि उपयोग किया जा रहा सेंसर *DHT11* सेंसर है—आप जिस लाइब्रेरी का उपयोग कर रहे हैं, वह इस सेंसर के अन्य वेरिएंट का भी समर्थन करती है।

1. फ़ंक्शन में `setup` सीरियल कनेक्शन सेट अप करने के लिए कोड जोड़ें:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. फ़ंक्शन के अंत में, `setup` आखिरी `delay`के बाद, DHT सेंसर को शुरू करने के लिए एक कॉल जोड़ें:

    ```cpp
    dht.begin();
    ```

1. फ़ंक्शन में `loop` सेंसर को कॉल करने और तापमान को सीरियल पोर्ट पर प्रिंट करने के लिए कोड जोड़ें:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    यह कोड 2 फ्लोट का एक खाली ऐरे घोषित करता है और इसे `readTempAndHumidity` के कॉल में, `DHT` इंस्टेंस पर पास करता है। यह कॉल ऐरे में 2 मान भरती है—आर्द्रता ऐरे के 0वें आइटम में जाती है (याद रखें कि C++ में ऐरे 0 से शुरू होते हैं, इसलिए 0वाँ आइटम ऐरे का 'पहला' आइटम होता है), और तापमान पहले आइटम में जाता है।

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. कोड को बिल्ड करके Wio Terminal पर अपलोड करें।

    > ⚠️ यदि ज़रूरत हो, तो आप देख सकते हैं [प्रोजेक्ट 1, पाठ 1 में PlatformIO प्रोजेक्ट बनाने के निर्देश](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. अपलोड हो जाने के बाद, आप सीरियल मॉनिटर का उपयोग करके तापमान देख सकते हैं:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 यह कोड आपको यहाँ मिलेगा: [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) फ़ोल्डर।

😀 आपका तापमान सेंसर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->