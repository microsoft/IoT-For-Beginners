# इंटरनेटवरून तुमच्या नाइटलाइटचे नियंत्रण करा - Wio Terminal

या धड्याच्या भागात, तुम्ही तुमच्या Wio Terminal मधून प्रकाशाच्या पातळीची टेलिमेट्री MQTT ब्रोकरकडे पाठवाल.

## JSON Arduino लायब्ररी स्थापित करा

MQTT वर संदेश पाठवण्याचा एक लोकप्रिय मार्ग म्हणजे JSON वापरणे. JSON दस्तऐवज वाचणे आणि लिहिणे सोपे करणारी Arduino लायब्ररी उपलब्ध आहे.

### कार्य

Arduino JSON लायब्ररी स्थापित करा.

1. VS Code मध्ये नाइटलाइट प्रकल्प उघडा.

1. खालील ओळ `lib_deps` यादीमध्ये `platformio.ini` फाइलमध्ये जोडा:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    यामुळे [ArduinoJson](https://arduinojson.org), ही Arduino साठीची JSON लायब्ररी आयात होते.

## टेलिमेट्री प्रकाशित करा

पुढील पायरी म्हणजे टेलिमेट्रीसह JSON दस्तऐवज तयार करून तो MQTT ब्रोकरकडे पाठवणे.

### कार्य - टेलिमेट्री प्रकाशित करा

MQTT ब्रोकरकडे टेलिमेट्री प्रकाशित करा.

1. खालील कोड `config.h` फाइलच्या शेवटी MQTT ब्रोकरसाठी टेलिमेट्री विषयाचे नाव परिभाषित करण्यासाठी जोडा:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    हा `CLIENT_TELEMETRY_TOPIC` तो विषय आहे ज्यावर डिव्हाइस प्रकाशाची पातळी प्रकाशित करेल.

1. उघडा `main.cpp` फाइल

1. खालील `#include` डायरेक्टिव्ह फाइलच्या सुरुवातीला जोडा:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. खालील कोड `loop` फंक्शनच्या आत, याच्या अगदी आधी जोडा `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    हा कोड प्रकाशाची पातळी वाचतो आणि ArduinoJson वापरून या पातळीसह JSON दस्तऐवज तयार करतो. त्यानंतर त्याचे स्ट्रिंगमध्ये रूपांतर केले जाते आणि MQTT क्लायंटद्वारे टेलिमेट्री MQTT विषयावर प्रकाशित केले जाते.

1. कोड तुमच्या Wio Terminal वर अपलोड करा आणि MQTT ब्रोकरकडे पाठवल्या जाणाऱ्या प्रकाशाच्या पातळी पाहण्यासाठी Serial Monitor वापरा.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 तुम्हाला हा कोड येथे सापडेल: [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) फोल्डरमध्ये.

😀 तुम्ही तुमच्या डिव्हाइसवरून टेलिमेट्री यशस्वीपणे पाठवली आहे.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->