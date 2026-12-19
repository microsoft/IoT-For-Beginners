# GPS डेटा डीकोड करा - Wio Terminal

या धड्याच्या भागात, Wio Terminal GPS सेन्सरमधून वाचलेले NMEA संदेश डीकोड करेल आणि अक्षांश व रेखांश मिळवेल.

## GPS डेटा डीकोड करा

एकदा सिरियल पोर्टवरून रॉ NMEA डेटा वाचला की, ओपन सोर्स NMEA लायब्ररी वापरून तो डीकोड करता येतो.

### कार्य - GPS डेटा डीकोड करा

GPS डेटा डीकोड करण्यासाठी डिव्हाइस प्रोग्राम करा.

1. उघडा `gps-sensor` अॅप प्रकल्प, तो आधीच उघडलेला नसल्यास

1. यासाठी [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) लायब्ररीचे अवलंबित्व प्रकल्पाच्या `platformio.ini` फाइलमध्ये जोडा. या लायब्ररीमध्ये NMEA डेटा डीकोड करण्यासाठी कोड आहे.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. मध्ये `main.cpp`, TinyGPSPlus लायब्ररीसाठी include निर्देश जोडा:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. ची घोषणा केल्यानंतर `Serial3`, NMEA वाक्यांवर प्रक्रिया करण्यासाठी TinyGPSPlus ऑब्जेक्ट घोषित करा:

    ```cpp
    TinyGPSPlus gps;
    ```

1. बदला `printGPSData` फंक्शनची सामग्री पुढीलप्रमाणे:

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

    हा कोड UART सिरियल पोर्टवरून पुढील अक्षर `gps` NMEA डीकोडरमध्ये वाचतो. प्रत्येक अक्षरानंतर, डीकोडरने वैध वाक्य वाचले आहे का ते तपासतो आणि नंतर वैध स्थान वाचले आहे का ते पाहतो. स्थान वैध असल्यास, त्या स्थानासाठी वापरलेल्या उपग्रहांच्या संख्येसह ते सिरियल मॉनिटरवर पाठवतो.

1. कोड बिल्ड करून Wio Terminal वर अपलोड करा.

1. अपलोड केल्यानंतर, सिरियल मॉनिटर वापरून तुम्ही GPS स्थानाचा डेटा पाहू शकता.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 हा कोड तुम्हाला [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) फोल्डरमध्ये सापडेल.

😀 डेटा डीकोडिंगसह तुमचा GPS सेन्सर प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->