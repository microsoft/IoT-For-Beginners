# Wio Terminal बाट GPS डेटा पढ्नुहोस्

यस पाठको भागमा, तपाईंले आफ्नो Wio Terminal मा GPS सेन्सर थप्नुहुनेछ र त्यसबाट मानहरू पढ्नुहुनेछ।

## हार्डवेयर

Wio Terminal लाई GPS सेन्सर चाहिन्छ।

तपाईंले प्रयोग गर्ने सेन्सर हो [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). यो सेन्सरले छिटो र सटीक स्थान निर्धारणका लागि धेरै GPS प्रणालीहरूसँग जडान गर्न सक्छ। सेन्सर २ भागबाट बनेको हुन्छ—सेन्सरको मुख्य इलेक्ट्रोनिक्स र उपग्रहबाट आउने रेडियो तरङ्गहरू टिप्न पातलो तारले जोडिएको बाह्य एन्टेना।

यो UART सेन्सर हो, त्यसैले यसले UART मार्फत GPS डेटा पठाउँछ।

### GPS सेन्सर जडान गर्नुहोस्

Grove GPS सेन्सरलाई Wio Terminal मा जडान गर्न सकिन्छ।

#### कार्य - GPS सेन्सर जडान गर्नुहोस्

GPS सेन्सर जडान गर्नुहोस्।

![Grove GPS सेन्सर](../../../../../translated_images/ne/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove केबलको एउटा छेउ GPS सेन्सरको सकेटमा घुसाउनुहोस्। यो एउटा दिशामा मात्र घुस्छ।

1. Wio Terminal लाई आफ्नो कम्प्युटर वा अन्य विद्युत् स्रोतबाट विच्छेद गरी, स्क्रिनतर्फ हेर्दा बायाँपट्टि पर्ने Grove सकेटमा Grove केबलको अर्को छेउ जडान गर्नुहोस्। यो पावर बटनको सबैभन्दा नजिकको सकेट हो।

    ![बायाँपट्टिको सकेटमा जडान गरिएको Grove GPS सेन्सर](../../../../../translated_images/ne/wio-gps-sensor.19fd52b81ce58095.webp)

1. GPS सेन्सरलाई यसरी राख्नुहोस् कि त्यसमा जोडिएको एन्टेनाले आकाश देख्न सकोस्—आदर्श रूपमा खुला झ्यालछेउमा वा बाहिर। एन्टेनाको बाटोमा केही नभएमा स्पष्ट सिग्नल पाउन सजिलो हुन्छ।

1. अब तपाईं Wio Terminal लाई आफ्नो कम्प्युटरमा जडान गर्न सक्नुहुन्छ।

1. GPS सेन्सरमा २ वटा LED छन्—डेटा प्रसारण हुँदा झिम्किने नीलो LED र उपग्रहबाट डेटा प्राप्त गर्दा प्रत्येक सेकेन्डमा झिम्किने हरियो LED। Wio Terminal लाई पावर दिँदा नीलो LED झिम्किरहेको छ भनी सुनिश्चित गर्नुहोस्। केही मिनेटपछि हरियो LED झिम्किनेछ—यदि झिम्किएन भने, एन्टेनाको स्थान परिवर्तन गर्नुपर्ने हुन सक्छ।

## GPS सेन्सर प्रोग्राम गर्नुहोस्

अब जोडिएको GPS सेन्सर प्रयोग गर्न Wio Terminal लाई प्रोग्राम गर्न सकिन्छ।

### कार्य - GPS सेन्सर प्रोग्राम गर्नुहोस्

यन्त्र प्रोग्राम गर्नुहोस्।

1. PlatformIO प्रयोग गरेर नयाँ Wio Terminal परियोजना सिर्जना गर्नुहोस्। यो परियोजनाको नाम राख्नुहोस् `gps-sensor`. `setup` सिरियल पोर्ट कन्फिगर गर्न function मा कोड थप्नुहोस्।

1. निम्न include निर्देशनको सुरुमा थप्नुहोस् `main.cpp` फाइल। यसले UART का लागि बायाँपट्टिको Grove पोर्ट कन्फिगर गर्ने function हरू भएको header फाइल समावेश गर्छ।

    ```cpp
    #include <wiring_private.h>
    ```

1. यसको तल UART पोर्टमा सिरियल पोर्ट जडान घोषणा गर्न कोडको निम्न लाइन थप्नुहोस्:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. केही आन्तरिक सिग्नल ह्यान्डलरलाई यो सिरियल पोर्टमा पुनर्निर्देशित गर्न केही कोड थप्नुपर्छ। निम्न कोडलाई `Serial3` घोषणाको तल थप्नुहोस्:

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. को `setup` function मा, जहाँ `Serial` पोर्ट कन्फिगर गरिएको छ, निम्न कोडले UART सिरियल पोर्ट कन्फिगर गर्नुहोस्:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. यो कोडको तल `setup` function मा Grove पिनलाई सिरियल पोर्टमा जडान गर्न निम्न कोड थप्नुहोस्:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. निम्न function भन्दा अघि `loop` GPS डेटा सिरियल मनिटरमा पठाउन function थप्नुहोस्:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. को `loop` function मा UART सिरियल पोर्टबाट पढ्न र आउटपुट सिरियल मनिटरमा प्रिन्ट गर्न निम्न कोड थप्नुहोस्:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    यो कोडले UART सिरियल पोर्टबाट पढ्छ। `readStringUntil` function ले अन्त्यक चरसम्म पढ्छ, यस अवस्थामा नयाँ लाइनसम्म। यसले पूरै NMEA वाक्य पढ्छ (NMEA वाक्यहरू नयाँ लाइन चरसँग समाप्त हुन्छन्). UART सिरियल पोर्टबाट डेटा पढ्न सकिँदासम्म, यसलाई पढेर `printGPSData` function मार्फत सिरियल मनिटरमा पठाइन्छ। थप डेटा पढ्न नसकिने भएपछि, `loop` ले १ सेकेन्ड पर्खन्छ (१,००० मिलिसेकेन्ड).

1. Wio Terminal मा कोड बिल्ड गरेर अपलोड गर्नुहोस्।

1. अपलोड भएपछि, सिरियल मनिटर प्रयोग गरेर GPS डेटा निगरानी गर्न सक्नुहुन्छ।

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 यो कोड तपाईंले [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 तपाईंको GPS सेन्सर प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->