# इन्टरनेटमार्फत आफ्नो नाइटलाइट नियन्त्रण गर्नुहोस् - Wio Terminal

IoT उपकरणलाई सञ्चार गर्नका लागि कोड लेख्नुपर्छ *test.mosquitto.org* लाइट सेन्सरले पढेको मानसहितका टेलिमेट्री मानहरू MQTT प्रयोग गरेर पठाउन र LED नियन्त्रण गर्ने आदेशहरू प्राप्त गर्न।

यस पाठको यस भागमा, तपाईं आफ्नो Wio Terminal लाई MQTT ब्रोकरसँग जडान गर्नुहुनेछ।

## WiFi र MQTT Arduino लाइब्रेरीहरू स्थापना गर्नुहोस्

MQTT ब्रोकरसँग सञ्चार गर्न, Wio Terminal मा रहेको WiFi चिप प्रयोग गर्न र MQTT सँग सञ्चार गर्न तपाईंले केही Arduino लाइब्रेरीहरू स्थापना गर्नुपर्छ। Arduino उपकरणहरूका लागि विकास गर्दा, खुला स्रोत कोड समावेश गर्ने र धेरै प्रकारका क्षमता उपलब्ध गराउने विभिन्न लाइब्रेरीहरू प्रयोग गर्न सक्नुहुन्छ। Seeed ले Wio Terminal का लागि WiFi मार्फत सञ्चार गर्न दिने लाइब्रेरीहरू प्रकाशित गर्छ। अन्य विकासकर्ताहरूले MQTT ब्रोकरहरूसँग सञ्चार गर्ने लाइब्रेरीहरू प्रकाशित गरेका छन्, र तपाईंले आफ्नो उपकरणमा यी लाइब्रेरीहरू प्रयोग गर्नुहुनेछ।

यी लाइब्रेरीहरू स्रोत कोडका रूपमा उपलब्ध छन्, जसलाई PlatformIO मा स्वतः आयात गरी तपाईंको उपकरणका लागि कम्पाइल गर्न सकिन्छ। यसरी, त्यस लाइब्रेरीलाई आवश्यक पर्ने विशिष्ट हार्डवेयर उपकरणमा उपलब्ध भएको अवस्थामा, Arduino फ्रेमवर्कलाई समर्थन गर्ने जुनसुकै उपकरणमा Arduino लाइब्रेरीहरू चल्नेछन्। Seeed WiFi लाइब्रेरीहरूजस्ता केही लाइब्रेरीहरू निश्चित हार्डवेयरका लागि मात्र हुन्।

लाइब्रेरीहरू विश्वव्यापी रूपमा स्थापना गरेर आवश्यक पर्दा कम्पाइल गर्न सकिन्छ, वा कुनै खास परियोजनामा स्थापना गर्न सकिन्छ। यस अभ्यासका लागि, लाइब्रेरीहरू परियोजनामै स्थापना गरिनेछन्।

✅ लाइब्रेरी व्यवस्थापन गर्ने र लाइब्रेरीहरू खोज्ने तथा स्थापना गर्ने तरिकाबारे थप जानकारी [PlatformIO लाइब्रेरीसम्बन्धी कागजात](https://docs.platformio.org/en/latest/librarymanager/index.html).

### कार्य - WiFi र MQTT Arduino लाइब्रेरीहरू स्थापना गर्नुहोस्

Arduino लाइब्रेरीहरू स्थापना गर्नुहोस्।

1. VS Code मा nightlight परियोजना खोल्नुहोस्।

1. यसको अन्त्यमा निम्न कुरा थप्नुहोस् `platformio.ini` फाइल:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    यसले Seeed WiFi लाइब्रेरीहरू आयात गर्छ। `@ <number>` सिन्ट्याक्सले लाइब्रेरीको खास संस्करण नम्बर जनाउँछ।

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. निम्न कुरा थप्नुहोस् `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    यसले आयात गर्छ [PubSubClient](https://github.com/knolleary/pubsubclient)Arduino MQTT क्लाइन्ट,

## WiFi मा जडान गर्नुहोस्

अब Wio Terminal लाई WiFi मा जडान गर्न सकिन्छ।

### कार्य - WiFi मा जडान गर्नुहोस्

Wio Terminal लाई WiFi मा जडान गर्नुहोस्।

1. मा नयाँ फाइल बनाउनुहोस् `src` फोल्डरमा `config.h`। तपाईंले `src` फोल्डर वा त्यस भित्रको `main.cpp` फाइल छानेर, एक्सप्लोररमा रहेको **नयाँ फाइल** बटन चयन गरेर यो गर्न सक्नुहुन्छ। यो बटन तपाईंको कर्सर एक्सप्लोररमाथि हुँदा मात्र देखिन्छ।

    ![नयाँ फाइल बटन](../../../../../translated_images/ne/vscode-new-file-button.182702340fe6723c.webp)

1. तपाईंको WiFi प्रमाणहरूका लागि स्थिर मानहरू परिभाषित गर्न यस फाइलमा निम्न कोड थप्नुहोस्:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    प्रतिस्थापन गर्नुहोस् `<SSID>` आफ्नो WiFi को SSID ले। प्रतिस्थापन गर्नुहोस् `<PASSWORD>` आफ्नो WiFi पासवर्डले।

1. खोल्नुहोस् `main.cpp` फाइल

1. निम्न `#include` निर्देशहरू फाइलको माथि थप्नुहोस्:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    यसले तपाईंले पहिले थपेका लाइब्रेरीहरूका हेडर फाइलहरू र कन्फिग हेडर फाइल समावेश गर्छ। PlatformIO लाई लाइब्रेरीहरूबाट कोड समावेश गर्न निर्देशन दिन यी हेडर फाइलहरू आवश्यक हुन्छन्। यी हेडर फाइलहरू स्पष्ट रूपमा समावेश नगरेमा, केही कोड कम्पाइल हुँदैन र कम्पाइलर त्रुटिहरू आउँछन्।

1. निम्न कोड यसको माथि थप्नुहोस् `setup` फङ्सन:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    यो कोडले उपकरण WiFi मा जडान नभएसम्म दोहोरिन्छ र कन्फिग हेडर फाइलमा रहेको SSID र पासवर्ड प्रयोग गरेर जडान गर्ने प्रयास गर्छ।

1. यस फङ्सनको तल यो फङ्सनलाई कल गर्नुहोस् `setup` पिनहरू कन्फिगर गरिसकेपछि।

    ```cpp
    connectWiFi();
    ```

1. WiFi जडानले काम गरिरहेको छ कि छैन जाँच्न यो कोड आफ्नो उपकरणमा अपलोड गर्नुहोस्। सिरियल मनिटरमा तपाईंले यो देख्नुपर्छ।

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTT मा जडान गर्नुहोस्

Wio Terminal WiFi मा जडान भएपछि, यो MQTT ब्रोकरसँग जडान हुन सक्छ।

### कार्य - MQTT मा जडान गर्नुहोस्

MQTT ब्रोकरसँग जडान गर्नुहोस्।

1. MQTT ब्रोकरका जडान विवरणहरू परिभाषित गर्न निम्न कोड यसको तल थप्नुहोस् `config.h` फाइलमा:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    प्रतिस्थापन गर्नुहोस् `<ID>` यो उपकरण क्लाइन्टको नामका रूपमा र पछि यस उपकरणले प्रकाशित गर्ने तथा सदस्यता लिने टपिकहरूका लागि प्रयोग गरिने अद्वितीय ID ले। *test.mosquitto.org* ब्रोकर सार्वजनिक हो र यस अभ्यासमा काम गरिरहेका अन्य विद्यार्थीहरूसहित धेरै मानिसहरूले प्रयोग गर्छन्। अद्वितीय MQTT क्लाइन्ट नाम र टपिक नाम राख्दा तपाईंको कोड अरू कसैको कोडसँग बाझिने छैन। यस अभ्यासको पछिल्लो भागमा सर्भर कोड बनाउँदा पनि तपाईंलाई यो ID आवश्यक पर्नेछ।

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. खोल्नुहोस् `main.cpp` फाइल, र निम्न कोड यसको तल थप्नुहोस् `connectWiFi` फङ्सन र यसको माथि `setup` फङ्सन:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    यो कोडले Wio Terminal WiFi लाइब्रेरीहरू प्रयोग गरेर WiFi क्लाइन्ट बनाउँछ र त्यसको प्रयोग गरी MQTT क्लाइन्ट बनाउँछ।

1. यो कोडको तल निम्न कुरा थप्नुहोस्:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    यो फङ्सनले MQTT ब्रोकरसँगको जडान जाँच्छ र जडान नभएको अवस्थामा पुनः जडान गर्छ। जडान नहुँदासम्म यो निरन्तर दोहोरिन्छ र कन्फिग हेडर फाइलमा परिभाषित अद्वितीय क्लाइन्ट नाम प्रयोग गरेर जडान गर्ने प्रयास गर्छ।

    If the connection fails, it retries after 5 seconds.

1. निम्न कोड यसको तल थप्नुहोस् `reconnectMQTTClient` फङ्सन:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    यो कोडले क्लाइन्टका लागि MQTT ब्रोकर सेट गर्छ र सन्देश प्राप्त हुँदा चल्ने कलब्याक पनि सेटअप गर्छ। त्यसपछि यसले ब्रोकरसँग जडान गर्ने प्रयास गर्छ।

1. कल गर्नुहोस् `createMQTTClient` फङ्सनलाई `setup` WiFi जडान भएपछि फङ्सनमा।

1. पूरै प्रतिस्थापन गर्नुहोस् `loop` फङ्सनलाई निम्नले:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    यो कोड MQTT ब्रोकरसँग पुनः जडान गरेर सुरु हुन्छ। यी जडानहरू सजिलै टुट्न सक्छन्, त्यसैले नियमित रूपमा जाँच गरेर आवश्यक परे पुनः जडान गर्नु उपयोगी हुन्छ। त्यसपछि यसले MQTT क्लाइन्टको `loop` विधि कल गरेर सदस्यता लिएको टपिकमा आइरहेका सन्देशहरू प्रशोधन गर्छ। यो एप एकल थ्रेडमा चल्छ, त्यसैले पृष्ठभूमि थ्रेडमा सन्देशहरू प्राप्त गर्न सकिँदैन। त्यसकारण, नेटवर्क जडानमा पर्खिरहेका सन्देशहरू प्रशोधन गर्न मुख्य थ्रेडको समय छुट्याउनुपर्छ।

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. कोड आफ्नो Wio Terminal मा अपलोड गर्नुहोस् र उपकरण WiFi तथा MQTT मा जडान भइरहेको हेर्न सिरियल मनिटर प्रयोग गर्नुहोस्।

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 तपाईं यो कोड यहाँ पाउन सक्नुहुन्छ [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) फोल्डरमा।

😀 तपाईंले आफ्नो उपकरणलाई MQTT ब्रोकरसँग सफलतापूर्वक जडान गर्नुभएको छ।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->