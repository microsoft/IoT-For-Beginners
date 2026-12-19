# GPS डेटा डिकोड करें - Wio Terminal

इस पाठ के इस भाग में, आप Wio Terminal द्वारा GPS सेंसर से पढ़े गए NMEA संदेशों को डिकोड करेंगे और अक्षांश तथा देशांतर निकालेंगे।

## GPS डेटा डिकोड करें

सीरियल पोर्ट से कच्चा NMEA डेटा पढ़ लेने के बाद, इसे ओपन सोर्स NMEA लाइब्रेरी का उपयोग करके डिकोड किया जा सकता है।

### कार्य - GPS डेटा डिकोड करें

GPS डेटा डिकोड करने के लिए डिवाइस को प्रोग्राम करें।

1. खोलें `gps-sensor` ऐप प्रोजेक्ट, यदि वह पहले से खुला न हो

1. की लाइब्रेरी के लिए निर्भरता जोड़ें [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) लाइब्रेरी को प्रोजेक्ट की `platformio.ini` फ़ाइल। इस लाइब्रेरी में NMEA डेटा डिकोड करने के लिए कोड मौजूद है।

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. में `main.cpp`, TinyGPSPlus लाइब्रेरी के लिए include निर्देश जोड़ें:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. की घोषणा के नीचे `Serial3`, NMEA वाक्यों को संसाधित करने के लिए TinyGPSPlus ऑब्जेक्ट घोषित करें:

    ```cpp
    TinyGPSPlus gps;
    ```

1. की सामग्री बदलें `printGPSData` फ़ंक्शन को निम्नलिखित से बदलें:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    यह कोड UART सीरियल पोर्ट से अगला वर्ण पढ़कर `gps` NMEA डिकोडर में डालता है। हर वर्ण के बाद, यह जाँचता है कि डिकोडर ने कोई मान्य वाक्य पढ़ा है या नहीं, फिर यह जाँचता है कि उसने कोई मान्य स्थान पढ़ा है या नहीं। यदि स्थान मान्य है, तो यह उसे सीरियल मॉनिटर पर भेजता है, साथ ही इस स्थिति निर्धारण में योगदान देने वाले उपग्रहों की संख्या भी भेजता है।

1. कोड को बिल्ड करके Wio Terminal पर अपलोड करें।

1. अपलोड हो जाने के बाद, आप सीरियल मॉनिटर का उपयोग करके GPS स्थान डेटा देख सकते हैं।

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 यह कोड आपको [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) फ़ोल्डर में मिल सकता है।

😀 डेटा डिकोड करने वाला आपका GPS सेंसर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->