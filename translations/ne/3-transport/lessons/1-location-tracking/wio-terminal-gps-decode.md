# GPS डाटा डिकोड गर्नुहोस् - Wio Terminal

यस पाठको यस भागमा, Wio Terminal ले GPS सेन्सरबाट पढेका NMEA सन्देशहरू डिकोड गरी अक्षांश र देशान्तर निकाल्नुहुनेछ।

## GPS डाटा डिकोड गर्नुहोस्

सिरियल पोर्टबाट कच्चा NMEA डाटा पढिसकेपछि, खुला स्रोतको NMEA लाइब्रेरी प्रयोग गरेर यसलाई डिकोड गर्न सकिन्छ।

### कार्य - GPS डाटा डिकोड गर्नुहोस्

GPS डाटा डिकोड गर्न उपकरणलाई प्रोग्राम गर्नुहोस्।

1. खोल्नुहोस् `gps-sensor` एप परियोजना, यदि यो पहिले नै खुला छैन भने

1. लाइब्रेरी निर्भरता थप्नुहोस् [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) लाइब्रेरीलाई परियोजनाको `platformio.ini` फाइलमा। यस लाइब्रेरीमा NMEA डाटा डिकोड गर्ने कोड छ।

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. मा `main.cpp`, TinyGPSPlus लाइब्रेरीका लागि include निर्देशन थप्नुहोस्:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. को घोषणा मुनि `Serial3`, NMEA वाक्यहरू प्रशोधन गर्न TinyGPSPlus वस्तु घोषणा गर्नुहोस्:

    ```cpp
    TinyGPSPlus gps;
    ```

1. को सामग्री `printGPSData` फङ्सनलाई निम्नानुसार परिवर्तन गर्नुहोस्:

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

    यो कोडले UART सिरियल पोर्टबाट अर्को अक्षर पढेर `gps` NMEA डिकोडरमा राख्छ। प्रत्येक अक्षरपछि, डिकोडरले मान्य वाक्य पढेको छ कि छैन भनेर जाँच गर्छ, त्यसपछि मान्य स्थान पढेको छ कि छैन भनेर जाँच गर्छ। स्थान मान्य भएमा, यसले त्यो स्थानलाई सिरियल मनिटरमा पठाउँछ, साथै यो स्थान निर्धारणमा योगदान गर्ने उपग्रहहरूको संख्या पनि पठाउँछ।

1. Wio Terminal मा कोड बिल्ड गरेर अपलोड गर्नुहोस्।

1. अपलोड भएपछि, सिरियल मनिटर प्रयोग गरेर GPS स्थानको डाटा हेर्न सक्नुहुन्छ।

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 यो कोड तपाईंले [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 डाटा डिकोड गर्ने तपाईंको GPS सेन्सर प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->