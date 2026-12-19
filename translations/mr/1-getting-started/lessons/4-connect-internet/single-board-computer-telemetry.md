# इंटरनेटवरून तुमच्या नाइटलाइटवर नियंत्रण ठेवा - आभासी IoT हार्डवेअर आणि Raspberry Pi

या धड्याच्या भागात, तुम्ही तुमच्या Raspberry Pi किंवा आभासी IoT डिव्हाइसवरील प्रकाशाच्या पातळीची टेलीमेट्री MQTT ब्रोकरकडे पाठवाल.

## टेलीमेट्री प्रकाशित करा

पुढील पायरी म्हणजे टेलीमेट्रीसह JSON दस्तऐवज तयार करून तो MQTT ब्रोकरकडे पाठवणे.

### कार्य

MQTT ब्रोकरकडे टेलीमेट्री प्रकाशित करा.

1. VS Code मध्ये नाइटलाइट प्रोजेक्ट उघडा.

1. तुम्ही आभासी IoT डिव्हाइस वापरत असल्यास, टर्मिनलमध्ये आभासी वातावरण चालू असल्याची खात्री करा. Raspberry Pi वापरत असल्यास, तुम्ही आभासी वातावरण वापरणार नाही.

1. खालील import `app.py` फाइलच्या सुरुवातीला जोडा:

    ```python
    import json
    ```

    ही `json` लायब्ररी टेलीमेट्रीला JSON दस्तऐवज म्हणून एन्कोड करण्यासाठी वापरली जाते.

1. खालील कोड `client_name` घोषणेनंतर जोडा:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    हा `client_telemetry_topic` MQTT विषय आहे, ज्यावर डिव्हाइस प्रकाशाची पातळी प्रकाशित करेल.

1. फाइलच्या शेवटी असलेल्या `while True:` लूपमधील मजकूर खालील कोडने बदला:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    हा कोड प्रकाशाची पातळी JSON दस्तऐवजात समाविष्ट करून ती MQTT ब्रोकरकडे प्रकाशित करतो. त्यानंतर संदेश पाठवण्याची वारंवारता कमी करण्यासाठी तो थोडा वेळ थांबतो.

1. मागील असाइनमेंटच्या भागातील कोड चालवला होता त्याच पद्धतीने हा कोड चालवा. तुम्ही आभासी IoT डिव्हाइस वापरत असल्यास, CounterFit अॅप चालू आहे आणि प्रकाश संवेदक व LED योग्य पिनवर तयार केले आहेत याची खात्री करा.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> हा कोड तुम्हाला [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) फोल्डरमध्ये किंवा [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) फोल्डरमध्ये मिळेल.

😀 तुम्ही तुमच्या डिव्हाइसवरून टेलीमेट्री यशस्वीपणे पाठवली आहे.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->