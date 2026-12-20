# तापक्रम मापन - Wio Terminal

यस पाठको यस भागमा, तपाईंले आफ्नो Wio Terminal मा तापक्रम सेन्सर थप्नुहुनेछ र त्यसबाट तापक्रमका मानहरू पढ्नुहुनेछ।

## हार्डवेयर

Wio Terminal लाई तापक्रम सेन्सर चाहिन्छ।

तपाईंले प्रयोग गर्ने सेन्सर [DHT11 आर्द्रता र तापक्रम सेन्सर](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)हो, जसमा एउटै प्याकेजमा २ वटा सेन्सर छन्। यो निकै लोकप्रिय छ, र व्यावसायिक रूपमा उपलब्ध धेरै सेन्सरहरूमा तापक्रम, आर्द्रता र कहिलेकाहीँ वायुमण्डलीय चाप मापन गर्ने सेन्सरहरू एकसाथ हुन्छन्। तापक्रम सेन्सरको भाग ऋणात्मक तापक्रम गुणांक भएको (NTC) थर्मिस्टर हो; तापक्रम बढ्दै जाँदा यसको प्रतिरोध घट्छ।

यो डिजिटल सेन्सर हो, त्यसैले यसमा तापक्रम र आर्द्रताको डेटा समावेश भएको डिजिटल सङ्केत बनाउनका लागि अनबोर्ड ADC हुन्छ, जसलाई माइक्रोकन्ट्रोलरले पढ्न सक्छ।

### तापक्रम सेन्सर जडान गर्नुहोस्

Grove तापक्रम सेन्सरलाई Wio Terminal को डिजिटल पोर्टमा जडान गर्न सकिन्छ।

#### कार्य - तापक्रम सेन्सर जडान गर्नुहोस्

तापक्रम सेन्सर जडान गर्नुहोस्।

![Grove तापक्रम सेन्सर](../../../../../translated_images/ne/grove-dht11.07f8eafceee17004.webp)

1. Grove केबलको एउटा छेउ आर्द्रता र तापक्रम सेन्सरको सकेटमा घुसाउनुहोस्। यो एकै दिशामा मात्र घुस्छ।

1. Wio Terminal लाई कम्प्युटर वा अन्य विद्युत् स्रोतबाट विच्छेद गरेपछि, Grove केबलको अर्को छेउलाई स्क्रिनतर्फ हेर्दा Wio Terminal को दायाँपट्टिको Grove सकेटमा जडान गर्नुहोस्। यो पावर बटनबाट सबैभन्दा टाढाको सकेट हो।

![दायाँपट्टिको सकेटमा जडान गरिएको Grove तापक्रम सेन्सर](../../../../../translated_images/ne/wio-temperature-sensor.2934928f38c7f79a.webp)

## तापक्रम सेन्सर प्रोग्राम गर्नुहोस्

अब जोडिएको तापक्रम सेन्सर प्रयोग गर्न Wio Terminal लाई प्रोग्राम गर्न सकिन्छ।

### कार्य: तापक्रम सेन्सर प्रोग्राम गर्नुहोस्

उपकरण प्रोग्राम गर्नुहोस्।

1. PlatformIO प्रयोग गरेर नयाँ Wio Terminal प्रोजेक्ट बनाउनुहोस्। यस प्रोजेक्टको नाम `temperature-sensor`राख्नुहोस्। `setup` सिरियल पोर्ट कन्फिगर गर्न फङ्सनमा कोड थप्नुहोस्।

    > ⚠️ आवश्यक परेमा, [प्रोजेक्ट १, पाठ १ मा PlatformIO प्रोजेक्ट बनाउने निर्देशनहरू](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. लाई सन्दर्भका रूपमा लिन सक्नुहुन्छ। Seeed Grove Humidity and Temperature sensor library का लागि लाइब्रेरी निर्भरता प्रोजेक्टको `platformio.ini` फाइलमा थप्नुहोस्:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ आवश्यक परेमा, [प्रोजेक्ट १, पाठ ४ मा PlatformIO प्रोजेक्टमा लाइब्रेरीहरू थप्ने निर्देशनहरू](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. लाई सन्दर्भका रूपमा लिन सक्नुहुन्छ। निम्न `#include` निर्देशनहरू फाइलको माथिल्लो भागमा, पहिले नै भएका निर्देशनहरूका तल थप्नुहोस् `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    यसले सेन्सरसँग अन्तरक्रिया गर्न आवश्यक फाइलहरू आयात गर्छ। `DHT.h` हेडर फाइलमा सेन्सरकै कोड हुन्छ, र `SPI.h` हेडर थप्दा एप कम्पाइल हुने बेलामा सेन्सरसँग सञ्चार गर्न आवश्यक कोड पनि समावेश हुन्छ।

1. फङ्सनभन्दा अघि`setup` DHT सेन्सर घोषणा गर्नुहोस्:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    यसले `DHT` क्लासको एउटा इन्स्ट्यान्स घोषणा गर्छ, जसले **डि**जिटल **आ**र्द्रता र **त**ापक्रम `D0`सेन्सरको व्यवस्थापन गर्छ। यो *DHT11* सेन्सरमा जडान गरिएको छ। तपाईंले प्रयोग गरिरहनुभएको लाइब्रेरीले यस सेन्सरका अन्य संस्करणहरूलाई पनि समर्थन गर्छ।

1. फङ्सनमा `setup` सिरियल जडान सेटअप गर्न कोड थप्नुहोस्:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. फङ्सनको अन्त्यमा, `setup` अन्तिम `delay`पछि DHT सेन्सर सुरु गर्न कल थप्नुहोस्:

    ```cpp
    dht.begin();
    ```

1. फङ्सनमा `loop` सेन्सरलाई कल गरेर तापक्रम सिरियल पोर्टमा प्रिन्ट गर्न कोड थप्नुहोस्:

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

    यो कोडले २ वटा फ्लोटको खाली एरे घोषणा गर्छ र यसलाई `readTempAndHumidity` मा गरिएको कलमा पास गर्छ, जुन `DHT` इन्स्ट्यान्समा हुन्छ। यो कलले एरेमा २ वटा मान भर्छ—आर्द्रता एरेको ०औँ स्थानमा जान्छ (याद गर्नुहोस्, C++ मा एरेको गणना ० बाट सुरु हुन्छ, त्यसैले ०औँ स्थान नै एरेको ‘पहिलो’ स्थान हो)र तापक्रम १औँ स्थानमा जान्छ।

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. कोड बिल्ड गरेर Wio Terminal मा अपलोड गर्नुहोस्।

    > ⚠️ आवश्यक परेमा, [प्रोजेक्ट १, पाठ १ मा PlatformIO प्रोजेक्ट बनाउने निर्देशनहरू](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. लाई सन्दर्भका रूपमा लिन सक्नुहुन्छ। अपलोड भएपछि, सिरियल मोनिटर प्रयोग गरेर तापक्रम हेर्न सक्नुहुन्छ:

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

> 💁 यो कोड [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंको तापक्रम सेन्सर प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->