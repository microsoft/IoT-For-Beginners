# इंटरनेट पर अपनी नाइटलाइट नियंत्रित करें - Wio Terminal

IoT डिवाइस को संचार करने के लिए कोड करना होगा *test.mosquitto.org* MQTT का उपयोग करके लाइट सेंसर की रीडिंग वाले टेलीमेट्री मान भेजने और LED को नियंत्रित करने वाले कमांड प्राप्त करने के लिए।

इस पाठ के इस भाग में, आप अपने Wio Terminal को MQTT ब्रोकर से कनेक्ट करेंगे।

## WiFi और MQTT Arduino लाइब्रेरी इंस्टॉल करें

MQTT ब्रोकर से संचार करने के लिए, आपको Wio Terminal में WiFi चिप का उपयोग करने और MQTT से संचार करने के लिए कुछ Arduino लाइब्रेरी इंस्टॉल करनी होंगी। Arduino डिवाइसों के लिए विकसित करते समय, आप ओपन-सोर्स कोड वाली और कई तरह की क्षमताएँ प्रदान करने वाली लाइब्रेरी की विस्तृत श्रृंखला का उपयोग कर सकते हैं। Seeed, Wio Terminal के लिए ऐसी लाइब्रेरी प्रकाशित करता है जो इसे WiFi के माध्यम से संचार करने देती हैं। अन्य डेवलपरों ने MQTT ब्रोकरों से संचार करने के लिए लाइब्रेरी प्रकाशित की हैं, और आप इन्हें अपने डिवाइस के साथ उपयोग करेंगे।

ये लाइब्रेरी सोर्स कोड के रूप में उपलब्ध हैं, जिन्हें PlatformIO में अपने-आप इंपोर्ट किया जा सकता है और आपके डिवाइस के लिए कंपाइल किया जा सकता है। इस तरह Arduino लाइब्रेरी Arduino फ्रेमवर्क का समर्थन करने वाले किसी भी डिवाइस पर काम करेंगी, बशर्ते उस लाइब्रेरी के लिए ज़रूरी कोई विशेष हार्डवेयर डिवाइस में मौजूद हो। कुछ लाइब्रेरी, जैसे Seeed WiFi लाइब्रेरी, खास हार्डवेयर के लिए होती हैं।

लाइब्रेरी को वैश्विक रूप से इंस्टॉल करके ज़रूरत पड़ने पर कंपाइल किया जा सकता है, या किसी विशिष्ट प्रोजेक्ट में इंस्टॉल किया जा सकता है। इस असाइनमेंट के लिए, लाइब्रेरी प्रोजेक्ट में इंस्टॉल की जाएँगी।

✅ आप लाइब्रेरी प्रबंधन और लाइब्रेरी खोजने तथा इंस्टॉल करने के बारे में अधिक जानकारी यहाँ प्राप्त कर सकते हैं [PlatformIO लाइब्रेरी दस्तावेज़](https://docs.platformio.org/en/latest/librarymanager/index.html).

### कार्य - WiFi और MQTT Arduino लाइब्रेरी इंस्टॉल करें

Arduino लाइब्रेरी इंस्टॉल करें।

1. VS Code में nightlight प्रोजेक्ट खोलें।

1. इसके अंत में निम्नलिखित जोड़ें `platformio.ini` फ़ाइल:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    यह Seeed WiFi लाइब्रेरी इंपोर्ट करता है। `@ <number>` सिंटैक्स लाइब्रेरी के एक विशिष्ट संस्करण संख्या को दर्शाता है।

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. निम्नलिखित को इसमें जोड़ें `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    यह इंपोर्ट करता है [PubSubClient](https://github.com/knolleary/pubsubclient), एक Arduino MQTT क्लाइंट

## WiFi से कनेक्ट करें

अब Wio Terminal को WiFi से कनेक्ट किया जा सकता है।

### कार्य - WiFi से कनेक्ट करें

Wio Terminal को WiFi से कनेक्ट करें।

1. इसमें एक नई फ़ाइल बनाएँ `src` फ़ोल्डर, जिसका नाम है `config.h`आप यह चुनकर कर सकते हैं `src` फ़ोल्डर, या `main.cpp` उसके अंदर की फ़ाइल, और चुनकर **नई फ़ाइल** एक्सप्लोरर में मौजूद बटन। यह बटन तभी दिखाई देता है जब आपका कर्सर एक्सप्लोरर पर होता है।

    ![नई फ़ाइल का बटन](../../../../../translated_images/hi/vscode-new-file-button.182702340fe6723c.webp)

1. अपने WiFi क्रेडेंशियल के लिए कॉन्स्टेंट परिभाषित करने हेतु इस फ़ाइल में निम्नलिखित कोड जोड़ें:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    बदलें `<SSID>` को अपने WiFi के SSID से। बदलें `<PASSWORD>` को अपने WiFi पासवर्ड से।

1. खोलें `main.cpp` फ़ाइल

1. निम्नलिखित `#include` डायरेक्टिव फ़ाइल के शीर्ष पर जोड़ें:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    इसमें पहले जोड़ी गई लाइब्रेरी के लिए हेडर फ़ाइलें, साथ ही कॉन्फ़िगरेशन हेडर फ़ाइल शामिल हैं। PlatformIO को लाइब्रेरी से कोड शामिल करने का निर्देश देने के लिए इन हेडर फ़ाइलों की ज़रूरत होती है। यदि आप इन हेडर फ़ाइलों को स्पष्ट रूप से शामिल नहीं करते हैं, तो कुछ कोड कंपाइल नहीं होगा और आपको कंपाइलर त्रुटियाँ मिलेंगी।

1. निम्नलिखित कोड इसके ऊपर जोड़ें `setup` फ़ंक्शन:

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

    यह कोड तब तक चलता रहता है जब तक डिवाइस WiFi से कनेक्ट नहीं हो जाता, और कॉन्फ़िगरेशन हेडर फ़ाइल में मौजूद SSID और पासवर्ड का उपयोग करके कनेक्ट करने की कोशिश करता है।

1. इस फ़ंक्शन को इसके निचले हिस्से में कॉल करें `setup` फ़ंक्शन, पिन कॉन्फ़िगर होने के बाद।

    ```cpp
    connectWiFi();
    ```

1. WiFi कनेक्शन काम कर रहा है या नहीं, यह जाँचने के लिए इस कोड को अपने डिवाइस पर अपलोड करें। आपको यह Serial Monitor में दिखाई देना चाहिए।

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTT से कनेक्ट करें

Wio Terminal के WiFi से कनेक्ट हो जाने के बाद, यह MQTT ब्रोकर से कनेक्ट हो सकता है।

### कार्य - MQTT से कनेक्ट करें

MQTT ब्रोकर से कनेक्ट करें।

1. निम्नलिखित कोड इसके निचले हिस्से में जोड़ें `config.h` MQTT ब्रोकर के कनेक्शन विवरण परिभाषित करने के लिए फ़ाइल:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    बदलें `<ID>` एक विशिष्ट ID से, जिसका उपयोग इस डिवाइस क्लाइंट के नाम और बाद में इस डिवाइस द्वारा प्रकाशित तथा सब्सक्राइब किए जाने वाले टॉपिक के लिए किया जाएगा। *test.mosquitto.org* ब्रोकर सार्वजनिक है और इसका उपयोग कई लोग करते हैं, जिनमें इस असाइनमेंट पर काम कर रहे अन्य विद्यार्थी भी शामिल हैं। MQTT क्लाइंट और टॉपिक के लिए विशिष्ट नाम रखने से यह सुनिश्चित होता है कि आपका कोड किसी और के कोड से टकराएगा नहीं। इस असाइनमेंट में आगे सर्वर कोड बनाते समय भी आपको इस ID की ज़रूरत होगी।

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. खोलें `main.cpp` फ़ाइल, और निम्नलिखित कोड इसके नीचे जोड़ें `connectWiFi` फ़ंक्शन और इसके ऊपर `setup` फ़ंक्शन:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    यह कोड Wio Terminal की WiFI लाइब्रेरी का उपयोग करके WiFi क्लाइंट बनाता है और उससे MQTT क्लाइंट बनाता है।

1. इस कोड के नीचे, निम्नलिखित जोड़ें:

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

    यह फ़ंक्शन MQTT ब्रोकर से कनेक्शन की जाँच करता है और कनेक्ट न होने पर फिर से कनेक्ट करता है। कनेक्शन न होने पर यह लगातार चलता रहता है और कॉन्फ़िगरेशन हेडर फ़ाइल में परिभाषित विशिष्ट क्लाइंट नाम का उपयोग करके कनेक्ट करने की कोशिश करता है।

    If the connection fails, it retries after 5 seconds.

1. निम्नलिखित कोड इसके नीचे जोड़ें `reconnectMQTTClient` फ़ंक्शन:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    यह कोड क्लाइंट के लिए MQTT ब्रोकर सेट करता है और संदेश प्राप्त होने पर चलने वाला कॉलबैक भी सेट करता है। इसके बाद यह ब्रोकर से कनेक्ट करने की कोशिश करता है।

1. कॉल करें `createMQTTClient` फ़ंक्शन को `setup` WiFi कनेक्ट होने के बाद फ़ंक्शन में।

1. पूरे को बदलें `loop` फ़ंक्शन को निम्नलिखित से:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    यह कोड MQTT ब्रोकर से फिर से कनेक्ट करने से शुरू होता है। ये कनेक्शन आसानी से टूट सकते हैं, इसलिए नियमित रूप से जाँच करना और ज़रूरत पड़ने पर फिर से कनेक्ट करना उचित है। इसके बाद यह MQTT क्लाइंट पर `loop` मेथड को कॉल करता है, ताकि सब्सक्राइब किए गए टॉपिक पर आने वाले किसी भी संदेश को प्रोसेस किया जा सके। यह ऐप सिंगल-थ्रेडेड है, इसलिए बैकग्राउंड थ्रेड पर संदेश प्राप्त नहीं किए जा सकते। इसलिए नेटवर्क कनेक्शन पर प्रतीक्षा कर रहे संदेशों को प्रोसेस करने के लिए मुख्य थ्रेड पर समय देना ज़रूरी है।

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. कोड को अपने Wio Terminal पर अपलोड करें और Serial Monitor का उपयोग करके देखें कि डिवाइस WiFi और MQTT से कनेक्ट हो रहा है।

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

> 💁 आप यह कोड यहाँ पा सकते हैं [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) फ़ोल्डर।

😀 आपने अपने डिवाइस को MQTT ब्रोकर से सफलतापूर्वक कनेक्ट कर लिया है।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->