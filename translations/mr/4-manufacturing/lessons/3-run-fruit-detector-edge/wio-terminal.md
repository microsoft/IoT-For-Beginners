# IoT Edge आधारित प्रतिमा वर्गीकारक वापरून प्रतिमेचे वर्गीकरण करा - Wio Terminal

या धड्याच्या भागात, तुम्ही IoT Edge डिव्हाइसवर चालणारा Image Classifier वापराल.

## IoT Edge वर्गीकारक वापरा

IoT डिव्हाइसला IoT Edge प्रतिमा वर्गीकारक वापरण्यासाठी पुनर्निर्देशित करता येते. Image Classifier साठीचा URL आहे `http://<IP address or name>/image`, याऐवजी वापरा `<IP address or name>` IoT Edge चालवणाऱ्या संगणकाचा IP पत्ता किंवा होस्टनाव.

### कार्य - IoT Edge वर्गीकारक वापरा

1. उघडा `fruit-quality-detector` अॅप प्रोजेक्ट, तो आधीच उघडलेला नसल्यास.

1. प्रतिमा वर्गीकारक HTTPS ऐवजी HTTP वापरणारे REST API म्हणून चालत आहे, त्यामुळे या कॉलसाठी फक्त HTTP कॉलना समर्थन देणारा WiFi क्लायंट वापरणे आवश्यक आहे. याचा अर्थ प्रमाणपत्राची गरज नाही. हटवा `CERTIFICATE` मधून `config.h` फाइल.

1. मधील अंदाज URL `config.h` फाइलमधील URL नवीन URL ने अद्ययावत करणे आवश्यक आहे. तुम्ही हे देखील हटवू शकता `PREDICTION_KEY` कारण याची गरज नाही.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    बदला `<URL>` तुमच्या वर्गीकारकाच्या URL ने.

1. मध्ये `main.cpp`, WiFi Client Secure साठीचा include निर्देश बदलून मानक HTTP आवृत्ती आयात करा:

    ```cpp
    #include <WiFiClient.h>
    ```

1. ची घोषणा `WiFiClient` HTTP आवृत्तीमध्ये बदला:

    ```cpp
    WiFiClient client;
    ```

1. WiFi क्लायंटवर प्रमाणपत्र सेट करणारी ओळ निवडा. ही ओळ काढून टाका `client.setCACert(CERTIFICATE);` मधून `connectWiFi` फंक्शन.

1. मधील `classifyImage` फंक्शनमध्ये, काढून टाका `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` हेडरमध्ये अंदाज की सेट करणारी ओळ.

1. तुमचा कोड अपलोड करून चालवा. कॅमेरा एखाद्या फळाकडे रोखा आणि C बटण दाबा. तुम्हाला सीरियल मॉनिटरमध्ये आउटपुट दिसेल:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 तुम्हाला हा कोड येथे मिळेल [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) फोल्डरमध्ये.

😀 तुमचा फळांच्या गुणवत्तेचे वर्गीकरण करणारा प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->