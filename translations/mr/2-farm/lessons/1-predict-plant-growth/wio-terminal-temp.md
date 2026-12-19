# तापमान मोजा - Wio Terminal

या धड्याच्या भागात, तुम्ही तुमच्या Wio Terminal मध्ये तापमान सेन्सर जोडाल आणि त्याद्वारे तापमानाची मूल्ये वाचाल.

## हार्डवेअर

Wio Terminal साठी तापमान सेन्सर आवश्यक आहे.

तुम्ही वापरणार असलेला सेन्सर आहे [DHT11 आर्द्रता आणि तापमान सेन्सर](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), ज्यामध्ये एका पॅकेजमध्ये 2 सेन्सर एकत्र आहेत. हा सेन्सर बऱ्यापैकी लोकप्रिय आहे. बाजारात तापमान, आर्द्रता आणि कधीकधी वातावरणीय दाब मोजणारे अनेक सेन्सर उपलब्ध आहेत. तापमान सेन्सरचा घटक हा ऋण तापमान गुणांकाचा (NTC) थर्मिस्टर आहे. तापमान वाढल्यावर या थर्मिस्टरचा प्रतिरोध कमी होतो.

हा डिजिटल सेन्सर आहे, त्यामुळे त्यात अंगभूत ADC आहे. तो तापमान आणि आर्द्रतेची माहिती असलेला डिजिटल सिग्नल तयार करतो, जो मायक्रोकंट्रोलर वाचू शकतो.

### तापमान सेन्सर जोडा

Grove तापमान सेन्सर Wio Terminal च्या डिजिटल पोर्टला जोडता येतो.

#### कृती - तापमान सेन्सर जोडा

तापमान सेन्सर जोडा.

![Grove तापमान सेन्सर](../../../../../translated_images/mr/grove-dht11.07f8eafceee17004.webp)

1. Grove केबलचे एक टोक आर्द्रता आणि तापमान सेन्सरच्या सॉकेटमध्ये घाला. ते फक्त एका दिशेनेच जोडता येते.

1. Wio Terminal संगणकापासून किंवा इतर वीजपुरवठ्यापासून डिस्कनेक्ट केलेले असताना, Grove केबलचे दुसरे टोक स्क्रीनकडे पाहिल्यावर Wio Terminal च्या उजव्या बाजूच्या Grove सॉकेटला जोडा. हे सॉकेट पॉवर बटणापासून सर्वात दूर आहे.

![उजव्या बाजूच्या सॉकेटला जोडलेला Grove तापमान सेन्सर](../../../../../translated_images/mr/wio-temperature-sensor.2934928f38c7f79a.webp)

## तापमान सेन्सर प्रोग्राम करा

आता जोडलेल्या तापमान सेन्सरचा वापर करण्यासाठी Wio Terminal प्रोग्राम करता येईल.

### कृती - तापमान सेन्सर प्रोग्राम करा

डिव्हाइस प्रोग्राम करा.

1. PlatformIO वापरून एक नवीन Wio Terminal प्रोजेक्ट तयार करा. या प्रोजेक्टला हे नाव द्या `temperature-sensor`. त्यातील `setup` फंक्शनमध्ये सिरियल पोर्ट कॉन्फिगर करण्यासाठी कोड जोडा.

    > ⚠️ गरज असल्यास, तुम्ही [प्रोजेक्ट 1, धडा 1 मधील PlatformIO प्रोजेक्ट तयार करण्याच्या सूचना पाहू शकता](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. प्रोजेक्टच्या `platformio.ini` फाइलमध्ये Seeed Grove Humidity and Temperature सेन्सर लायब्ररीसाठी लायब्ररी डिपेंडन्सी जोडा:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ गरज असल्यास, तुम्ही [प्रोजेक्ट 1, धडा 4 मधील PlatformIO प्रोजेक्टमध्ये लायब्ररी जोडण्याच्या सूचना पाहू शकता](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. फाइलच्या सुरुवातीला, आधीपासून असलेल्या `#include` च्या खाली, पुढील डायरेक्टिव्ह्ज जोडा `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    यामुळे सेन्सरशी संवाद साधण्यासाठी आवश्यक फाइल्स इम्पोर्ट होतात. ही `DHT.h` हेडर फाइलमध्ये सेन्सरसाठीचा कोड असतो आणि `SPI.h` हेडर जोडल्याने ॲप कंपाइल होताना सेन्सरशी संवाद साधण्यासाठी आवश्यक कोड लिंक केला जातो.

1. च्या आधी`setup` फंक्शनमध्ये DHT सेन्सर घोषित करा:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    यामुळे `DHT` क्लासचा एक इन्स्टन्स घोषित होतो, जो **D**igital **H**umidity and **T**emperature सेन्सरचे व्यवस्थापन करतो. हा पोर्टला जोडलेला आहे `D0`, जो Wio Terminal च्या उजव्या बाजूचा Grove सॉकेट आहे. दुसरा पॅरामीटर कोडला वापरला जाणारा सेन्सर प्रकार सांगतो; तो आहे *DHT11* सेन्सर - तुम्ही वापरत असलेली लायब्ररी या सेन्सरच्या इतर प्रकारांनाही सपोर्ट करते.

1. मधील `setup` फंक्शनमध्ये, सिरियल कनेक्शन सेट अप करण्यासाठी कोड जोडा:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. च्या शेवटी `setup` फंक्शनमध्ये, शेवटच्या `delay`नंतर, DHT सेन्सर सुरू करण्यासाठी कॉल जोडा:

    ```cpp
    dht.begin();
    ```

1. मधील `loop` फंक्शनमध्ये, सेन्सरला कॉल करून तापमान सिरियल पोर्टवर प्रिंट करण्यासाठी कोड जोडा:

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

    या कोडमध्ये 2 फ्लोट्सचा रिकामा अ‍ॅरे घोषित केला आहे आणि तो `readTempAndHumidity` वरील इन्स्टन्सच्या `DHT` कॉलला दिला आहे. हा कॉल अ‍ॅरेमध्ये 2 मूल्ये भरतो - आर्द्रतेचे मूल्य अ‍ॅरेमधील 0व्या घटकात जाते (लक्षात ठेवा, C++ मध्ये अ‍ॅरेची सुरुवात 0 पासून होते, त्यामुळे 0वा घटक हा अ‍ॅरेमधील 'पहिला' घटक असतो), आणि तापमानाचे मूल्य 1ल्या घटकात जाते.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. कोड बिल्ड करून Wio Terminal वर अपलोड करा.

    > ⚠️ गरज असल्यास, तुम्ही [प्रोजेक्ट 1, धडा 1 मधील PlatformIO प्रोजेक्ट तयार करण्याच्या सूचना पाहू शकता](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. अपलोड झाल्यानंतर, सिरियल मॉनिटर वापरून तापमान पाहू शकता:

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

> 💁 हा कोड तुम्हाला [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) फोल्डरमध्ये मिळेल.

😀 तुमचा तापमान सेन्सर प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->