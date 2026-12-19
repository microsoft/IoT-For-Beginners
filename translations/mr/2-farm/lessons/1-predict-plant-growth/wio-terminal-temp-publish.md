# तापमान प्रकाशित करा - Wio Terminal

या धड्याच्या भागात, Wio Terminal ने शोधलेली तापमान मूल्ये MQTT द्वारे प्रकाशित कराल, जेणेकरून नंतर GDD मोजण्यासाठी त्यांचा वापर करता येईल.

## तापमान प्रकाशित करा

तापमान वाचल्यानंतर, ते MQTT द्वारे काही 'सर्व्हर' कोडला प्रकाशित करता येते. हा कोड मूल्ये वाचून GDD मोजण्यासाठी वापरता येतील अशा प्रकारे साठवेल. मायक्रोकंट्रोलर इंटरनेटवरून वेळ वाचत नाहीत आणि त्यांच्यात प्रत्यक्ष-वेळ घड्याळ आधीपासून वेळेचा मागोवा घेत नाही; हे करण्यासाठी डिव्हाइसमध्ये आवश्यक हार्डवेअर आहे असे गृहीत धरून, त्याला प्रोग्राम करणे आवश्यक आहे.

या धड्यात गोष्टी सोप्या ठेवण्यासाठी, सेन्सर डेटासोबत वेळ पाठवली जाणार नाही. त्याऐवजी, संदेश प्राप्त झाल्यावर सर्व्हर कोड ती नंतर जोडू शकतो.

### कार्य

तापमान डेटा प्रकाशित करण्यासाठी डिव्हाइस प्रोग्राम करा.

1. उघडा `temperature-sensor` Wio Terminal प्रकल्प

1. MQTT शी कनेक्ट होण्यासाठी आणि टेलिमेट्री पाठवण्यासाठी धडा 4 मध्ये केलेल्या पायऱ्या पुन्हा करा. तुम्ही तोच सार्वजनिक Mosquitto ब्रोकर वापरणार आहात.

    यासाठीच्या पायऱ्या अशा आहेत:

    - Seeed WiFi आणि MQTT लायब्ररी जोडा `.ini` फाइलमध्ये
    - WiFi शी कनेक्ट होण्यासाठी कॉन्फिगरेशन फाइल आणि कोड जोडा
    - MQTT ब्रोकरशी कनेक्ट होण्यासाठी कोड जोडा
    - टेलिमेट्री प्रकाशित करण्यासाठी कोड जोडा

    > ⚠️ गरज असल्यास, धडा 4 मधील [MQTT शी कनेक्ट होण्याच्या सूचना](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) आणि [टेलिमेट्री पाठवण्याच्या सूचना](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) पाहा.

1. खात्री करा की `CLIENT_NAME` मधील `config.h` हेडर फाइलमध्ये हा प्रकल्प प्रतिबिंबित होतो:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. टेलिमेट्रीसाठी, प्रकाशमूल्य पाठवण्याऐवजी, DHT सेन्सरमधून वाचलेले तापमान मूल्य JSON दस्तऐवजातील `temperature` बदलून `loop` मधील फंक्शन `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. तापमान मूल्य वारंवार वाचण्याची गरज नाही—थोड्या वेळात त्यात फारसा बदल होणार नाही, त्यामुळे `delay` मधील `loop` फंक्शन 10 मिनिटांसाठी सेट करा:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` फंक्शनमध्ये वेळ मिलिसेकंदमध्ये दिली जाते, त्यामुळे मूल्य वाचणे सोपे व्हावे म्हणून गणनेचा परिणाम पास केला आहे. एका सेकंदात 1,000ms, एका मिनिटात 60s, त्यामुळे 10 x (एका मिनिटात 60s) x (एका सेकंदात 1000ms) यामुळे 10 मिनिटांचा विलंब मिळतो.

1. हे तुमच्या Wio Terminal वर अपलोड करा आणि MQTT ब्रोकरकडे पाठवले जाणारे तापमान पाहण्यासाठी सीरियल मॉनिटर वापरा.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 तुम्हाला हा कोड [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) फोल्डरमध्ये मिळेल.

😀 तुम्ही तुमच्या डिव्हाइसवरून तापमान टेलिमेट्री म्हणून यशस्वीरित्या प्रकाशित केले आहे.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->