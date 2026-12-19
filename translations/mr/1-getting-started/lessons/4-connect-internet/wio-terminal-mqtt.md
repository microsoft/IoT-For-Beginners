# तुमची नाइटलाइट इंटरनेटवरून नियंत्रित करा - Wio Terminal

IoT डिव्हाइसला संवाद साधता यावा यासाठी त्याचे प्रोग्रामिंग करणे आवश्यक आहे *test.mosquitto.org* प्रकाश सेन्सरचे रीडिंग असलेली टेलिमेट्री मूल्ये पाठवण्यासाठी आणि LED नियंत्रित करणाऱ्या कमांड्स प्राप्त करण्यासाठी MQTT वापरून.

या धड्याच्या भागात, तुम्ही तुमचे Wio Terminal MQTT ब्रोकरशी जोडाल.

## WiFi आणि MQTT Arduino लायब्ररी इन्स्टॉल करा

MQTT ब्रोकरशी संवाद साधण्यासाठी, Wio Terminal मधील WiFi चिप वापरण्यासाठी आणि MQTT शी संवाद साधण्यासाठी तुम्हाला काही Arduino लायब्ररी इन्स्टॉल कराव्या लागतील. Arduino डिव्हाइससाठी विकसित करताना, मुक्त-स्रोत कोड असलेल्या आणि अनेक प्रकारच्या क्षमता पुरवणाऱ्या विविध लायब्ररींचा वापर करता येतो. Seeed Wio Terminal साठी अशा लायब्ररी प्रकाशित करते, ज्यामुळे ते WiFi द्वारे संवाद साधू शकते. इतर विकासकांनी MQTT ब्रोकरशी संवाद साधण्यासाठी लायब्ररी प्रकाशित केल्या आहेत; तुम्ही या लायब्ररी तुमच्या डिव्हाइससह वापरणार आहात.

या लायब्ररी स्रोत कोडच्या स्वरूपात दिल्या जातात. त्या PlatformIO मध्ये आपोआप आयात करून तुमच्या डिव्हाइससाठी संकलित करता येतात. अशा प्रकारे, Arduino लायब्ररी Arduino फ्रेमवर्कला समर्थन देणाऱ्या कोणत्याही डिव्हाइसवर कार्य करतील, अर्थात त्या लायब्ररीसाठी आवश्यक असलेले विशिष्ट हार्डवेअर डिव्हाइसमध्ये असणे गरजेचे आहे. Seeed WiFi लायब्ररींसारख्या काही लायब्ररी विशिष्ट हार्डवेअरसाठीच असतात.

लायब्ररी जागतिक पातळीवर इन्स्टॉल करून आवश्यकतेनुसार संकलित करता येतात किंवा विशिष्ट प्रकल्पात इन्स्टॉल करता येतात. या असाइनमेंटसाठी लायब्ररी प्रकल्पात इन्स्टॉल केल्या जातील.

✅ लायब्ररी व्यवस्थापनाबद्दल तसेच लायब्ररी कशा शोधायच्या आणि इन्स्टॉल करायच्या याबद्दल अधिक जाणून घेण्यासाठी [PlatformIO लायब्ररी दस्तऐवजीकरण](https://docs.platformio.org/en/latest/librarymanager/index.html).

### कार्य - WiFi आणि MQTT Arduino लायब्ररी इन्स्टॉल करा

Arduino लायब्ररी इन्स्टॉल करा.

1. VS Code मध्ये नाइटलाइट प्रकल्प उघडा.

1. खालील मजकूराच्या शेवटी जोडा `platformio.ini` फाइल:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    यामुळे Seeed WiFi लायब्ररी आयात होतात. येथे दिलेली `@ <number>` सिंटॅक्स लायब्ररीची विशिष्ट आवृत्ती दर्शवते.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. खालील मजकूर जोडा `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    यामुळे आयात होते [PubSubClient](https://github.com/knolleary/pubsubclient), एक Arduino MQTT क्लायंट

## WiFi शी कनेक्ट करा

आता Wio Terminal WiFi शी जोडता येईल.

### कार्य - WiFi शी कनेक्ट करा

Wio Terminal WiFi शी जोडा.

1. मध्ये एक नवीन फाइल तयार करा `src` फोल्डरमध्ये नावाची `config.h`. हे करण्यासाठी `src` फोल्डर किंवा त्यातील `main.cpp` फाइल निवडा आणि एक्सप्लोररमधील **New file** बटण निवडा. हे बटण फक्त तुमचा कर्सर एक्सप्लोररवर असताना दिसते.

    ![नवीन फाइलचे बटण](../../../../../translated_images/mr/vscode-new-file-button.182702340fe6723c.webp)

1. तुमच्या WiFi क्रेडेन्शियल्ससाठी कॉन्स्टंट्स परिभाषित करण्यासाठी या फाइलमध्ये पुढील कोड जोडा:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    बदला `<SSID>` तुमच्या WiFi च्या SSID ने. बदला `<PASSWORD>` तुमच्या WiFi पासवर्डने.

1. उघडा `main.cpp` फाइल

1. पुढील `#include` डायरेक्टिव्ह्ज फाइलच्या सुरुवातीला जोडा:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    यामुळे तुम्ही आधी जोडलेल्या लायब्ररींसाठीच्या हेडर फाइल्स तसेच कॉन्फिगरेशन हेडर फाइल समाविष्ट होतात. PlatformIO ला लायब्ररींमधील कोड आणण्यास सांगण्यासाठी या हेडर फाइल्स आवश्यक आहेत. या हेडर फाइल्स स्पष्टपणे समाविष्ट न केल्यास, काही कोड संकलित होणार नाही आणि कंपायलरच्या त्रुटी दिसतील.

1. खालील कोड याच्या वर जोडा `setup` फंक्शन:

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

    हे कोड डिव्हाइस WiFi शी जोडलेले नसताना लूपमध्ये चालते आणि कॉन्फिगरेशन हेडर फाइलमधील SSID व पासवर्ड वापरून कनेक्ट करण्याचा प्रयत्न करते.

1. या फंक्शनला कॉल जोडा `setup` फंक्शनच्या शेवटी, पिन कॉन्फिगर केल्यानंतर.

    ```cpp
    connectWiFi();
    ```

1. WiFi कनेक्शन कार्यरत आहे का हे तपासण्यासाठी हा कोड तुमच्या डिव्हाइसवर अपलोड करा. तुम्हाला सीरियल मॉनिटरमध्ये हे दिसले पाहिजे.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTT शी कनेक्ट करा

Wio Terminal WiFi शी जोडल्यानंतर, ते MQTT ब्रोकरशी कनेक्ट होऊ शकते.

### कार्य - MQTT शी कनेक्ट करा

MQTT ब्रोकरशी कनेक्ट करा.

1. MQTT ब्रोकरसाठी कनेक्शन तपशील परिभाषित करण्यासाठी खालील कोड फाइलच्या शेवटी जोडा `config.h` फाइलमध्ये:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    बदला `<ID>` या डिव्हाइस क्लायंटचे नाव आणि नंतर हे डिव्हाइस प्रकाशित व सदस्यता घेणार असलेल्या टॉपिक्ससाठी वापरल्या जाणाऱ्या एका अद्वितीय ID ने. हा *test.mosquitto.org* ब्रोकर सार्वजनिक आहे आणि या असाइनमेंटवर काम करणाऱ्या इतर विद्यार्थ्यांसह अनेक लोक तो वापरतात. MQTT क्लायंटचे नाव आणि टॉपिकची नावे अद्वितीय ठेवल्याने तुमचा कोड इतरांच्या कोडशी गोंधळणार नाही. या असाइनमेंटमध्ये पुढे सर्व्हर कोड तयार करताना तुम्हाला या ID चीही गरज लागेल.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. उघडा `main.cpp` फाइल, आणि खालील कोड याच्या खाली जोडा `connectWiFi` फंक्शन आणि याच्या वर `setup` फंक्शन:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    हा कोड Wio Terminal च्या WiFi लायब्ररी वापरून WiFi क्लायंट तयार करतो आणि त्याचा वापर MQTT क्लायंट तयार करण्यासाठी करतो.

1. या कोडच्या खाली पुढील मजकूर जोडा:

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

    हे फंक्शन MQTT ब्रोकरशी असलेले कनेक्शन तपासते आणि कनेक्शन नसल्यास पुन्हा जोडते. कनेक्शन नसताना ते सतत लूपमध्ये चालते आणि कॉन्फिगरेशन हेडर फाइलमध्ये परिभाषित केलेले अद्वितीय क्लायंट नाव वापरून कनेक्ट करण्याचा प्रयत्न करते.

    If the connection fails, it retries after 5 seconds.

1. खालील कोड याच्या खाली जोडा `reconnectMQTTClient` फंक्शन:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    हा कोड क्लायंटसाठी MQTT ब्रोकर सेट करतो आणि संदेश मिळाल्यावर चालणारा कॉलबॅकही सेट करतो. त्यानंतर तो ब्रोकरशी कनेक्ट होण्याचा प्रयत्न करतो.

1. कॉल करा `createMQTTClient` फंक्शनला `setup` फंक्शनमध्ये, WiFi शी कनेक्ट झाल्यानंतर.

1. संपूर्ण `loop` फंक्शन पुढील मजकुराने बदला:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    हा कोड MQTT ब्रोकरशी पुन्हा कनेक्ट होण्यापासून सुरू होतो. हे कनेक्शन सहज तुटू शकतात, त्यामुळे नियमितपणे तपासणे आणि गरज असल्यास पुन्हा कनेक्ट करणे योग्य ठरते. त्यानंतर तो `loop` MQTT क्लायंटवरील मेथड कॉल करून सदस्यता घेतलेल्या टॉपिकवर येणारे कोणतेही संदेश प्रक्रिया करतो. हे अॅप एकाच थ्रेडवर चालते, त्यामुळे पार्श्वभूमीतील थ्रेडवर संदेश प्राप्त करता येत नाहीत. म्हणून नेटवर्क कनेक्शनवर वाट पाहत असलेल्या संदेशांची प्रक्रिया करण्यासाठी मुख्य थ्रेडमधील वेळ द्यावा लागतो.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. कोड तुमच्या Wio Terminal वर अपलोड करा आणि डिव्हाइस WiFi व MQTT शी कनेक्ट होत असल्याचे पाहण्यासाठी Serial Monitor वापरा.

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

> 💁 हा कोड तुम्हाला येथे मिळेल [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) फोल्डरमध्ये.

😀 तुम्ही तुमचे डिव्हाइस MQTT ब्रोकरशी यशस्वीपणे कनेक्ट केले आहे.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->